import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import test from 'node:test';

// All records and byte contents below are synthetic. No live service is invoked.
const source = readFileSync(new URL('./Code.gs', import.meta.url), 'utf8');
function service() {
  let now = Date.UTC(2030, 0, 1), serial = 0, locked = false;
  const records = new Map([['ready', 'true'],['ownerAccountEmail','owner@example.invalid']]), mail = [], reads = [];
  const file = (key, company) => records.set(`file:${key}`, JSON.stringify({key, company, fileId:`synthetic-${key}`, name:`${key}.pdf`, label:`Synthetic ${key}`}));
  file('one', 'ibm'); file('two', 'ibm'); file('foreign', 'infosys');
  const context = vm.createContext({
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } static now() { return now; } },
    Session:{getActiveUser:()=>({getEmail:()=>''})},
    PropertiesService: {getScriptProperties: () => ({getProperty:k=>records.get(k)??null,setProperty:(k,v)=>records.set(k,v),deleteProperty:k=>records.delete(k),getProperties:()=>Object.fromEntries(records)})},
    LockService:{getScriptLock:()=>({waitLock(){assert.equal(locked,false);locked=true;},releaseLock(){locked=false;}})},
    Utilities:{newBlob:value=>({getBytes:()=>[...Buffer.from(value,'utf8')]}),getUuid:()=>String(++serial).padStart(32,'0'),DigestAlgorithm:{SHA_256:'sha256'},computeDigest:(_,v)=>[...createHash('sha256').update(v).digest()],base64Encode:b=>Buffer.from(b).toString('base64')},
    MailApp:{getRemainingDailyQuota:()=>1000,sendEmail:(...args)=>mail.push(typeof args[0]==='object'?args[0]:{to:args[0],subject:args[1],body:args[2]})},
    ScriptApp:{getProjectTriggers:()=>[],getService:()=>({getUrl:()=> 'https://synthetic.invalid/exec'})},
    DriveApp:{getFileById:id=>({getBlob:()=>{reads.push(id);return {getBytes:()=>[1,2,3],getContentType:()=> 'application/pdf'};}})},
    HtmlService:{createHtmlOutput:html=>({html,setTitle(){return this;}})},
  });
  vm.runInContext(source, context);
  const input=(extra={})=>({name:'Synthetic Recruiter',email:'reviewer@example.invalid',organization:'Synthetic Org',purpose:'Employment verification for a synthetic hiring process.',company:'ibm',documents:'Experience letter',consent:true,website:'',started:now-4000,...extra});
  const link=message=>{const u=new URL(message.body.match(/https:\/\/synthetic\.invalid\/exec\?\S+/)[0]);return [u.searchParams.get('id'),u.searchParams.get('token')];};
  const create=()=>{context.submitRequest(input());return link(mail.at(-1));};
  const verify=()=>{const initial=create();context.verifyRequest(...initial);return {initial,review:link(mail.at(-1))};};
  const approve=()=>{const state=verify();context.decideRequest(...state.review,'approve',['one']);return {...state,access:link(mail.at(-1))};};
  return {context,records,mail,reads,input,create,verify,approve,link,advance:ms=>now+=ms,now:()=>now};
}

test('verification gates owner review and GET does not mutate state',()=>{
 const s=service(), initial=s.create();assert.equal(s.mail.length,1);
 const before=s.records.get(`request:${initial[0]}`);
 assert.match(s.context.doGet({parameter:{action:'verify',id:initial[0],token:initial[1]}}).html,/Verify email and submit/);
 assert.equal(s.records.get(`request:${initial[0]}`),before);
 assert.throws(()=>s.context.decideRequest(...initial,'approve',['one']),/invalid/);
 s.context.verifyRequest(...initial);assert.equal(s.mail.length,2);
 assert.throws(()=>s.context.verifyRequest(...initial),/already used/);
});
test('approval exposes selected same-company bytes only; every download rechecks authorization',()=>{
 const s=service(), {review}=s.verify();
 assert.throws(()=>s.context.decideRequest(...review,'approve',['foreign']),/unapproved/);
 assert.throws(()=>s.context.decideRequest(...review,'approve',[]),/at least one/);
 s.context.decideRequest(...review,'approve',['one']);const access=s.link(s.mail.at(-1));
 assert.equal(s.context.downloadDocument(...access,'one').data,'AQID');
 assert.throws(()=>s.context.downloadDocument(...access,'two'),/not approved/);
 assert.throws(()=>s.context.downloadDocument(...access,'foreign'),/not approved/);
 assert.throws(()=>s.context.downloadDocument(access[0],'0'.repeat(64),'one'),/invalid/);
 assert.throws(()=>s.context.decideRequest(...review,'approve',['two']),/already handled/);
 assert.deepEqual(s.reads,['synthetic-one']);
});
test('server expires access at exactly 24h, including a stale access page',()=>{
 const s=service(),{access}=s.approve();
 assert.match(s.context.doGet({parameter:{action:'access',id:access[0],token:access[1]}}).html,/Download one.pdf/);
 s.advance(86400000-1);assert.equal(s.context.downloadDocument(...access,'one').data,'AQID');
 s.advance(1);assert.throws(()=>s.context.downloadDocument(...access,'one'),/expired/);
 assert.match(s.context.doGet({parameter:{action:'access',id:access[0],token:access[1]}}).html,/Access expired/);
});
test('revocation invalidates already rendered access links immediately',()=>{
 const s=service(),{review,access}=s.approve();s.context.decideRequest(...review,'revoke',[]);
 assert.throws(()=>s.context.downloadDocument(...access,'one'),/invalid|revoked/);
 assert.throws(()=>s.context.decideRequest(...review,'approve',['one']),/already handled/);
});
test('decline and malformed email never grant access; personal rate limit enforced',()=>{
 const s=service();assert.throws(()=>s.context.submitRequest(s.input({email:'bad@example.invalid\nBcc:other@example.invalid'})),/Complete all fields/);
 assert.equal(s.mail.length,0);const {review}=s.verify();s.context.decideRequest(...review,'decline',[]);
 assert.equal(JSON.parse(s.records.get(`request:${review[0]}`)).state,'declined');
 s.create();assert.throws(()=>s.create(),/Request limit/);
});
test('expired verification and mismatched request bearer fail without sending owner email',()=>{
 const s=service(),initial=s.create();assert.throws(()=>s.context.verifyRequest(initial[0],'f'.repeat(64)),/invalid/);
 s.advance(86400001);assert.throws(()=>s.context.verifyRequest(...initial),/expired/);assert.equal(s.mail.length,1);
});
test('all storage/setup utilities remain private RPC names and no public Drive sharing exists',()=>{
 assert.match(source,/function setupPortfolio_\(/);assert.match(source,/function cleanupPortfolio_\(/);
 assert.doesNotMatch(source,/Access\.(ANYONE|ANYONE_WITH_LINK|DOMAIN)/);
 assert.match(source,/file\.setSharing\(DriveApp\.Access\.PRIVATE/);
});

test('rendered RPC bridge preserves arguments and success/failure handlers through apply',()=>{
 const s=service();const html=s.context.doGet({parameter:{}}).html;
 const script=html.match(/<script>(var started=.*?)<\/script>/s)[1];
 let received, success, failure;
 const buttons=[{disabled:false}], forms=[{hidden:false}], status={};
 const runner={withSuccessHandler(fn){success=fn;return this;},withFailureHandler(fn){failure=fn;return this;},submitRequest(...args){received=args;}};
 const browser=vm.createContext({Date,document:{querySelectorAll:selector=>selector==='button'?buttons:forms,getElementById:()=>status},google:{script:{run:runner}}});
 vm.runInContext(script,browser);const payload={synthetic:true};browser.call('submitRequest',[payload]);
 assert.equal(received[0],payload);assert.equal(buttons[0].disabled,true);
 failure({message:'Synthetic failure'});assert.equal(status.textContent,'Synthetic failure');assert.equal(buttons[0].disabled,false);
 success('Synthetic success');assert.equal(status.textContent,'Synthetic success');assert.equal(forms[0].hidden,true);
});

test('missing and nonfinite form timestamps cannot bypass minimum dwell time',()=>{
 const s=service();for(const started of [undefined,'not-a-number',NaN,Infinity,s.now(),s.now()+1]){
 assert.throws(()=>s.context.submitRequest(s.input({started})),/reload/);
 }assert.equal(s.mail.length,0);
});
test('late approval remains revocable after original review deadline',()=>{
 const s=service(),{review}=s.verify();s.advance(7*86400000-1);
 s.context.decideRequest(...review,'approve',['one']);const access=s.link(s.mail.at(-1));s.advance(2);
 assert.equal(s.context.downloadDocument(...access,'one').data,'AQID');
 assert.match(s.context.doGet({parameter:{action:'review',id:review[0],token:review[1]}}).html,/Revoke access now/);
 s.context.decideRequest(...review,'revoke',[]);assert.throws(()=>s.context.downloadDocument(...access,'one'),/invalid|revoked/);
});
test('setup ready guard prevents duplicate private imports',()=>{
 const s=service();assert.throws(()=>s.context.setupPortfolio_(),/Already configured/);
});
test('verification expires at exact deadline',()=>{
 const s=service(),initial=s.create();s.advance(86400000);
 assert.throws(()=>s.context.verifyRequest(...initial),/expired/);
});

test('failed access notification rolls approval back without issuing a usable bearer',()=>{
 const s=service(),{review}=s.verify();s.context.MailApp.sendEmail=()=>{throw Error('Synthetic transport failure');};
 assert.throws(()=>s.context.decideRequest(...review,'approve',['one']),/Access email failed/);
 const record=JSON.parse(s.records.get(`request:${review[0]}`));assert.equal(record.state,'pending');assert.equal(record.accessHash,'');assert.deepEqual(record.allowed,[]);
});
test('failed verification email removes the unusable request record',()=>{
 const s=service();s.context.MailApp.sendEmail=()=>{throw Error('Synthetic transport failure');};
 assert.throws(()=>s.create(),/Verification email could not/);
 assert.equal([...s.records.keys()].filter(k=>k.startsWith('request:')).length,0);
});

test('multibyte UTF8 budget rejects oversized submissions before persistence or mail',()=>{
 const s=service();assert.throws(()=>s.context.submitRequest(s.input({purpose:'漢'.repeat(1800),documents:'漢'.repeat(600)})),/shorten/);
 assert.equal(s.mail.length,0);assert.equal([...s.records.keys()].some(k=>k.startsWith('request:')),false);
 s.context.submitRequest(s.input({purpose:'漢'.repeat(800)}));assert.equal(s.mail.length,1);
});
test('save byte guard preserves existing record when oversized',()=>{
 const s=service(),initial=s.create(),key=`request:${initial[0]}`,before=s.records.get(key);
 const r=JSON.parse(before);r.purpose='漢'.repeat(3000);
 assert.throws(()=>s.context.save_(r),/too long/);assert.equal(s.records.get(key),before);
});
test('approval cannot exceed fifty selected files',()=>{
 const s=service(),{review}=s.verify();assert.throws(()=>s.context.decideRequest(...review,'approve',Array(51).fill('one')),/Select at least/);
 assert.equal(JSON.parse(s.records.get(`request:${review[0]}`)).state,'pending');
});
test('unconfigured endpoint refuses submissions and sends no emails',()=>{
 const s=service();s.records.delete('ready');assert.throws(()=>s.context.submitRequest(s.input()),/being configured/);
 assert.equal(s.mail.length,0);assert.equal([...s.records.keys()].some(k=>k.startsWith('request:')),false);
});

test('initialization requires active owner identity; anonymous and other RPC users fail',()=>{
 const s=service();assert.throws(()=>s.context.initializePortfolio(),/Only the owner/);
 s.context.Session.getActiveUser=()=>({getEmail:()=> 'someone@example.invalid'});
 assert.throws(()=>s.context.initializePortfolio(),/Only the owner/);
 const owner='owner@example.invalid';
 s.context.Session.getActiveUser=()=>({getEmail:()=> owner});
 assert.throws(()=>s.context.initializePortfolio(),/Already configured/);
 assert.doesNotMatch(source,/getEffectiveUser\(/);
});

test('owner importer uses private VIEW sharing, creates catalogue, readiness and daily cleanup',()=>{
 const s=service();s.records.clear();s.records.set('ownerAccountEmail','owner@example.invalid');const shares=[],files=[],triggers=[];
 const owner='owner@example.invalid';s.context.Session.getActiveUser=()=>({getEmail:()=>owner});
 const blobs=['Code Expert/Experience.pdf','Infosys/record.png','Infosys/template.pdf','Other/unmapped.pdf','Infosys/script.js'].map(name=>({getName:()=>name}));
 let zipRead=false;
 s.context.DriveApp={Access:{PRIVATE:'PRIVATE'},Permission:{VIEW:'VIEW'},getFilesByName:name=>{assert.equal(name,'Portfolio career documents - private setup.zip');return {hasNext:()=>!zipRead,next:()=>{zipRead=true;return {getBlob:()=>({syntheticZip:true})};}};},createFolder:()=>({setSharing:(access,permission)=>{assert.equal(access,'PRIVATE');assert.equal(permission,'VIEW');shares.push('folder');},getId:()=> 'synthetic-folder',createFile:blob=>{let name=blob.getName();const id=`synthetic-file-${files.length}`;files.push(id);return {setName(value){name=value;return this;},setSharing(access,permission){assert.equal(access,'PRIVATE');assert.equal(permission,'VIEW');shares.push(id);},getId:()=>id,getName:()=>name};}})};
 s.context.Utilities.unzip=blob=>{assert.equal(blob.syntheticZip,true);return blobs;};
 s.context.ScriptApp.newTrigger=name=>({timeBased:()=>({everyDays:days=>({create:()=>triggers.push({name,days})})})});
 assert.match(s.context.initializePortfolio(),/2 documents/);
 assert.equal(s.records.get('ready'),'true');assert.equal(s.records.get('rootFolderId'),'synthetic-folder');
 const catalogue=[...s.records].filter(([key])=>key.startsWith('file:')).map(([,value])=>JSON.parse(value));
 assert.deepEqual(catalogue.map(f=>f.company),['code-experts','infosys']);assert.equal(shares.length,3);
 assert.deepEqual(triggers,[{name:'cleanupPortfolio_',days:1}]);
 assert.throws(()=>s.context.initializePortfolio(),/Already configured/);
});

test('requests-only activation is owner protected, idempotent and never touches Drive',()=>{
 const s=service();s.records.clear();assert.throws(()=>s.context.activateRequests(),/Only the owner/);
 s.records.set('ownerAccountEmail','owner@example.invalid');s.context.Session.getActiveUser=()=>({getEmail:()=>'owner@example.invalid'});
 let registered=false,created=0;s.context.ScriptApp.getProjectTriggers=()=>registered?[{getHandlerFunction:()=> 'cleanupPortfolio_'}]:[];
 s.context.ScriptApp.newTrigger=()=>({timeBased:()=>({everyDays:()=>({create:()=>{registered=true;created++;}})})});
 s.context.activateRequests();s.context.activateRequests();assert.equal(created,1);assert.equal(s.records.get('requestsReady'),'true');assert.equal(s.records.has('ready'),false);
 const {review}=s.verify();const html=s.context.doGet({parameter:{action:'review',id:review[0],token:review[1]}}).html;
 assert.match(html,/No records imported yet/);assert.doesNotMatch(html,/value="approve"/);assert.match(html,/value="decline"/);
 assert.throws(()=>s.context.decideRequest(...review,'approve',['one']),/Import private records|unapproved/);assert.equal(s.reads.length,0);assert.equal(s.mail.length,2);
});
test('failed cleanup registration never activates requests',()=>{
 const s=service();s.records.clear();s.records.set('ownerAccountEmail','owner@example.invalid');s.context.Session.getActiveUser=()=>({getEmail:()=>'owner@example.invalid'});
 s.context.ScriptApp.newTrigger=()=>{throw Error('Synthetic trigger failure');};
 assert.throws(()=>s.context.activateRequests(),/trigger failure/);assert.equal(s.records.has('requestsReady'),false);assert.equal(s.records.has('ready'),false);
});
test('request count and total storage caps reject before sending mail',()=>{
 for(const mode of ['count','bytes']){const s=service();if(mode==='count')for(let n=0;n<100;n++)s.records.set(`request:synthetic-${n}`,'{}');else s.records.set('synthetic-large','漢'.repeat(120000));
 assert.throws(()=>s.create(),/storage is full/);assert.equal(s.mail.length,0);}
});

test('decline and revoke retention ends at exactly seven days after closure',()=>{
 for(const decision of ['decline','revoke']){
  const s=service(),state=decision==='revoke'?s.approve():s.verify();s.advance(12345);
  s.context.decideRequest(...state.review,decision,[]);const key=`request:${state.review[0]}`;
  assert.equal(JSON.parse(s.records.get(key)).closedAt,s.now());
  s.advance(7*86400000-1);s.context.cleanupPortfolio_();assert.equal(s.records.has(key),true);
  s.advance(1);s.context.cleanupPortfolio_();assert.equal(s.records.has(key),false);
 }
});
test('older closed records without closedAt use created time for safe cleanup',()=>{
 const s=service();for(const state of ['declined','revoked'])s.records.set(`request:synthetic-${state}`,JSON.stringify({state,created:s.now()-7*86400000,reviewExpires:s.now()+7*86400000}));
 s.context.cleanupPortfolio_();assert.equal([...s.records.keys()].some(k=>k.startsWith('request:')),false);
});
test('approved records retain expiry-based cleanup and live access expires independently',()=>{
 const s=service(),state=s.approve(),key=`request:${state.review[0]}`;
 s.advance(86400000);assert.throws(()=>s.context.downloadDocument(...state.access,'one'),/expired/);s.context.cleanupPortfolio_();assert.equal(s.records.has(key),true);
 s.advance(7*86400000);s.context.cleanupPortfolio_();assert.equal(s.records.has(key),false);
});

test('German form, verification email and owner review preserve language and submitted details',()=>{
 const s=service();const form=s.context.doGet({parameter:{lang:'de'}}).html;
 assert.match(form,/<html lang="de">/);assert.match(form,/Ihr vollständiger Name/);assert.match(form,/Bestätigungs-E-Mail senden/);assert.match(form,/v.language="de"/);assert.match(form,/placeholder="z. B. Arbeitszeugnis/);
 assert.doesNotMatch(form,/>Your full name|>Send verification email/);
 const submitted=s.input({language:'de',name:'Purpose',organization:'Organization',documents:'Name',purpose:'Keep this exact English purpose text: Name & Status <internal>.'});
 assert.match(s.context.submitRequest(submitted),/Prüfen Sie Ihr E-Mail-Postfach/);
 const initial=s.link(s.mail.at(-1));assert.match(s.mail.at(-1).subject,/Bestätigen Sie/);assert.match(s.mail.at(-1).body,/&lang=de/);
 assert.equal(JSON.parse(s.records.get(`request:${initial[0]}`)).language,'de');
 const verify=s.context.doGet({parameter:{action:'verify',id:initial[0],token:initial[1]}}).html;assert.match(verify,/Bestätigen Sie, dass/);assert.match(verify,/E-Mail bestätigen und zur Prüfung/);
 assert.match(s.context.verifyRequest(...initial),/Ihre E-Mail-Adresse wurde bestätigt/);
 const review=s.link(s.mail.at(-1));assert.match(s.mail.at(-1).subject,/Dokumentenfreigabe angefragt/);assert.match(s.mail.at(-1).body,/&lang=de/);assert.match(s.mail.at(-1).body,/Keep this exact English purpose text: Name & Status <internal>\./);
 const html=s.context.doGet({parameter:{action:'review',id:review[0],token:review[1]}}).html;
 assert.match(html,/Anfrage prüfen/);assert.match(html,/Ausgewählte Dateien für 24 Stunden freigeben/);
 assert.match(html,/<dd>Purpose<\/dd>/);assert.match(html,/<dd>Organization<\/dd>/);assert.match(html,/<dd>Name<\/dd>/);
 assert.match(html,/Keep this exact English purpose text: Name &amp; Status &lt;internal&gt;\./);
 assert.match(s.context.decideRequest(...review,'decline',[]),/Die Anfrage wurde abgelehnt/);assert.match(s.mail.at(-1).subject,/Aktualisierung Ihrer Dokumentenanfrage/);assert.match(s.mail.at(-1).body,/nicht genehmigt/);
});
test('German access approval, denied files, expiry and revocation retain all security checks',()=>{
 const s=service();s.context.submitRequest(s.input({language:'de'}));const initial=s.link(s.mail.at(-1));s.context.verifyRequest(...initial);const review=s.link(s.mail.at(-1));
 assert.throws(()=>s.context.decideRequest(...review,'approve',['foreign']),/nicht zulässige Datei/);
 assert.match(s.context.decideRequest(...review,'approve',['one']),/Genehmigt/);const access=s.link(s.mail.at(-1));assert.match(s.mail.at(-1).subject,/Dokumentenzugriff genehmigt/);assert.match(s.mail.at(-1).body,/24 Stunden/);assert.match(s.mail.at(-1).body,/&lang=de/);
 const html=s.context.doGet({parameter:{action:'access',id:access[0],token:access[1]}}).html;assert.match(html,/Freigegeben für/);assert.match(html,/Herunterladen: one.pdf/);
 assert.equal(s.context.downloadDocument(...access,'one').data,'AQID');assert.throws(()=>s.context.downloadDocument(...access,'two'),/nicht freigegeben/);
 s.advance(86400000);assert.throws(()=>s.context.downloadDocument(...access,'one'),/abgelaufen/);assert.match(s.context.doGet({parameter:{action:'access',id:access[0],token:access[1]}}).html,/Der Zugriff ist abgelaufen/);
 assert.match(s.context.decideRequest(...review,'revoke',[]),/sofortiger Wirkung/);assert.throws(()=>s.context.downloadDocument(...access,'one'),/ungültig/);
});
test('German invalid input and invalid-link pages are localized; unknown language defaults to English',()=>{
 const s=service();assert.throws(()=>s.context.submitRequest(s.input({language:'de',email:'invalid'})),/alle Felder/);
 const html=s.context.doGet({parameter:{lang:'de',action:'access',id:'invalid',token:'invalid'}}).html;assert.match(html,/Ungültige Anfrage/);assert.match(html,/Zurück zu den Dokumentenanfragen/);assert.match(html,/https:\/\/gokul-raja.com\/de\/documents\//);
 assert.match(s.context.doGet({parameter:{lang:'fr'}}).html,/<html lang="en">/);
});

function contactInput(s,extra={}) {return {journey:'hiring',name:'Synthetic Hiring Team',email:'hiring@example.invalid',company:'Synthetic Company',position:'Platform Engineer',employmentType:'permanent',location:'Berlin',arrangement:'hybrid',teamContext:'Synthetic platform team context',jobDescription:'Synthetic job description for a test only',language:'en',consent:true,website:'',started:s.now()-4000,...extra};}
function contactReady(s){s.records.set('contactsReady','true');}
function contactLink(s){const u=new URL(s.mail.at(-1).body.match(/https:\/\/synthetic\.invalid\/exec\?\S+/)[0]);return [u.searchParams.get('id'),u.searchParams.get('token')];}
test('contact requires separate readiness, validates every hiring field and rejects injection and consent bypass',()=>{
 const s=service();assert.throws(()=>s.context.submitContact(contactInput(s)),/not available/);contactReady(s);
 for(const field of ['company','position','employmentType','location','arrangement','teamContext','jobDescription'])assert.throws(()=>s.context.submitContact(contactInput(s,{[field]:''})),/check all/);
 for(const extra of [{email:'bad\r\nBcc: other@example.invalid'},{name:'name\nBcc: bad'},{company:'x'.repeat(301)},{consent:'true'},{employmentType:'unknown'},{arrangement:'unknown'},{journey:'review'},{token:'injected'},{website:'bot'},{started:s.now()}])assert.throws(()=>s.context.submitContact(contactInput(s,extra)));
 assert.equal(s.mail.length,0);assert.equal(s.reads.length,0);
});
test('all three contact journeys validate independently; optional budget may be blank',()=>{
 const s=service();contactReady(s);const shared={name:'Synthetic Founder',email:'founder@example.invalid',language:'de',consent:true,website:'',started:s.now()-4000};
 s.context.submitContact({...shared,journey:'founder',productIdea:'Synthetic product idea',technicalChallenge:'Synthetic technical challenge',objective:'Synthetic collaboration objective'});
 assert.match(s.mail.at(-1).subject,/Bestätigen/);
 s.context.submitContact({...shared,email:'client@example.invalid',journey:'consulting',company:'Synthetic Startup',problem:'Synthetic business problem',stack:'Python / AWS',service:'Architecture review',scope:'Synthetic delivery scope',timeline:'To be agreed',budget:''});
 assert.equal(s.mail.length,2);assert.equal([...s.records].filter(([key])=>key.startsWith('request:')).length,0);
});
test('contact GET is nonmutating; verified delivery is one-use and cannot cross document namespaces',()=>{
 const s=service();contactReady(s);s.context.submitContact(contactInput(s));const args=contactLink(s);assert.equal(s.mail.length,1);
 assert.match(s.context.doGet({parameter:{action:'contact-verify',id:args[0],token:args[1]}}).html,/Confirm your email/);assert.equal(s.mail.length,1);
 assert.throws(()=>s.context.verifyRequest(...args));assert.throws(()=>s.context.decideRequest(...args,'approve',['one']));assert.throws(()=>s.context.downloadDocument(...args,'one'));
 assert.match(s.context.verifyContact(...args),/sent to Gokul/);assert.equal(s.mail.at(-1).to,'contact@gokul-raja.com');assert.equal(s.mail.at(-1).replyTo,'hiring@example.invalid');
 assert.throws(()=>s.context.verifyContact(...args),/already used/);assert.equal(s.mail.length,2);assert.equal(s.reads.length,0);
 const doc=s.create();assert.throws(()=>s.context.verifyContact(...doc),/Invalid contact/);
});
test('contact expiry, rate, byte limits and cleanup remain independent of private documents',()=>{
 const s=service();contactReady(s);s.context.submitContact(contactInput(s));const args=contactLink(s);s.advance(86400000);assert.throws(()=>s.context.verifyContact(...args),/expired/);
 s.advance(7*86400000);s.context.cleanupPortfolio_();assert.equal(s.records.has('contact:'+args[0]),false);assert.equal(s.records.get('ready'),'true');
 const rate=service();contactReady(rate);rate.context.submitContact(contactInput(rate));rate.context.submitContact(contactInput(rate));assert.throws(()=>rate.context.submitContact(contactInput(rate)),/limit reached/);assert.equal(rate.records.has('rate:'+new Date(rate.now()).toISOString().slice(0,10)),false);
 const bytes=service();contactReady(bytes);assert.throws(()=>bytes.context.submitContact(contactInput(bytes,{teamContext:'漢'.repeat(1800),jobDescription:'漢'.repeat(1800)})),/check all/);assert.equal(bytes.mail.length,0);
});
test('contact mail failure rolls back submission and retains retryable verification without granting access',()=>{
 const s=service();contactReady(s);s.context.MailApp.sendEmail=()=>{throw Error('Synthetic mail failure');};assert.throws(()=>s.context.submitContact(contactInput(s)),/could not be sent/);assert.equal([...s.records.keys()].some(key=>key.startsWith('contact:')),false);
 const retry=service();contactReady(retry);retry.context.submitContact(contactInput(retry));const args=contactLink(retry);retry.context.MailApp.sendEmail=()=>{throw Error('Synthetic mail failure');};assert.throws(()=>retry.context.verifyContact(...args),/could not be delivered/);assert.equal(JSON.parse(retry.records.get('contact:'+args[0])).state,'unverified');assert.equal(retry.reads.length,0);
});
test('owner alias is not an authentication identity; private owner property and status stay isolated',()=>{
 const s=service();s.records.delete('ownerAccountEmail');s.context.Session.getActiveUser=()=>({getEmail:()=> 'contact@gokul-raja.com'});assert.throws(()=>s.context.activateContacts(),/Only the owner/);
 s.records.set('ownerAccountEmail','owner@example.invalid');assert.throws(()=>s.context.activateContacts(),/Only the owner/);
 const status=s.context.doGet({parameter:{action:'status'}}).html;assert.match(status,/contact-v1/);assert.doesNotMatch(status,/owner@example|file:|Hash|token/);
 assert.match(s.context.doPost({parameter:{journey:'hiring',language:'de'}}).html,/Kontaktformulare sind noch nicht verfügbar/);
});

test('contact activation fails closed for persisted false and malformed readiness values',()=>{
 for(const value of ['false','0','TRUE','enabled','']) {
  const s=service();s.records.set('contactsReady',value);
  assert.throws(()=>s.context.submitContact(contactInput(s)),/not available/);
  assert.equal(s.mail.length,0);
  assert.equal([...s.records.keys()].some(key=>key.startsWith('contact:')),false);
 }
});
