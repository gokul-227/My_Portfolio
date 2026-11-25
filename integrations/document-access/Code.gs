/** Private employment-document request service. All Drive files stay private. */
const OWNER_EMAIL = 'gokulraj22797@gmail.com';
const COMPANIES = { neobim: 'neoBIM', natwest: 'NatWest / MaxCurve', eclerx: 'eClerx', 'code-experts': 'Code Experts / Perficient / Worley', 'code-expert': 'Code Experts / Perficient / Worley', 'aligned-automation': 'Aligned Automation', infosys: 'Infosys', ibm: 'IBM / Artech', iprimed: 'IPrimed', certifications: 'Certifications' };
const DAY = 86400000;
function props_() { return PropertiesService.getScriptProperties(); }
function escape_(v) { return String(v || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function token_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); }
function hash_(v) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, v).map(b => ('0' + ((b + 256) % 256).toString(16)).slice(-2)).join(''); }
function clean_(v, max) { return String(v || '').trim().slice(0, max); }
function load_(id) { if (!/^[a-f0-9]{32}$/.test(id || '')) throw Error('Invalid request.'); const raw=props_().getProperty('request:' + id); if (!raw) throw Error('This request is unavailable or has expired.'); return JSON.parse(raw); }
function save_(r) { const json=JSON.stringify(r); if(Utilities.newBlob(json).getBytes().length>8500) throw Error('Request details are too long. Please shorten them or approve fewer files.'); props_().setProperty('request:' + r.id, json); }
function match_(r, token, kind) { if (!token || !/^[a-f0-9]{64}$/.test(token) || hash_(token) !== r[kind + 'Hash']) throw Error('This link is invalid.'); }
function withLock_(fn) { const l=LockService.getScriptLock(); l.waitLock(10000); try { return fn(); } finally { l.releaseLock(); } }
function url_(action,id,token) { return ScriptApp.getService().getUrl()+'?action='+action+'&id='+id+'&token='+token; }
function catalogue_() { return Object.entries(props_().getProperties()).filter(([k]) => k.startsWith('file:')).map(([,v]) => JSON.parse(v)); }
function eligible_(r) { return catalogue_().filter(f => f.company === r.company); }
function rate_(email) {
 const key='rate:'+new Date().toISOString().slice(0,10), ekey=key+':'+hash_(email), p=props_();
 const count=Number(p.getProperty(key)||0), personal=Number(p.getProperty(ekey)||0);
 if (count>=20 || personal>=2 || MailApp.getRemainingDailyQuota()<5) throw Error('Request limit reached. Please email '+OWNER_EMAIL+' instead.');
 p.setProperty(key,String(count+1));p.setProperty(ekey,String(personal+1));
}
function submitRequest(input) {
 return withLock_(() => {
  if (!props_().getProperty('ready') && !props_().getProperty('requestsReady')) throw Error('Document requests are being configured. Please email '+OWNER_EMAIL+'.');
  if (!input || input.website || !Number.isFinite(Number(input.started)) || Date.now()-Number(input.started)<3000 || Date.now()-Number(input.started)>DAY) throw Error('Please reload the form and try again.');
  const email=clean_(input.email,254).toLowerCase(), name=clean_(input.name,120), organization=clean_(input.organization,160), purpose=clean_(input.purpose,1800), company=clean_(input.company,40), documents=clean_(input.documents,600);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || !name || !organization || purpose.length<20 || !COMPANIES[company] || !documents || input.consent!==true) throw Error('Complete all fields and consent to the request process.');
  if(Utilities.newBlob(JSON.stringify({email,name,organization,purpose,documents})).getBytes().length>5000) throw Error('Please shorten the request details.');
  const stored=Object.entries(props_().getProperties());
  if(stored.filter(([k])=>k.startsWith('request:')).length>=100 || Utilities.newBlob(JSON.stringify(Object.fromEntries(stored))).getBytes().length>=350000) throw Error('Request storage is full. Please email '+OWNER_EMAIL+' instead.');
  rate_(email);
  const id=Utilities.getUuid().replace(/-/g,''), verification=token_(), now=Date.now();
  const r={id,email,name,organization,purpose,company,documents,created:now,state:'unverified',verifyHash:hash_(verification),verifyExpires:now+DAY};
  save_(r);
  try { MailApp.sendEmail({to:email,subject:'Verify your document request — Gokul Raja',body:'You requested employment documents from Gokul Raja. Confirm your email within 24 hours by opening this link and selecting Verify email:\n\n'+url_('verify',id,verification)+'\n\nNo access is granted by verification. Gokul reviews every request. If you did not request this, ignore this email.\n\nRequest: '+COMPANIES[company]+' — '+documents}); }
  catch(e) { props_().deleteProperty('request:'+id); throw Error('Verification email could not be sent. Please contact '+OWNER_EMAIL+'.'); }
  return 'Check your email for a verification link. After verification, Gokul will receive your request for review. No documents have been shared.';
 });
}
function verifyRequest(id,token) {
 return withLock_(() => {
  const r=load_(id);match_(r,token,'verify');
  if(r.state!=='unverified' || Date.now()>=r.verifyExpires) throw Error('This verification link has expired or was already used.');
  const review=token_();r.reviewHash=hash_(review);r.reviewExpires=Date.now()+7*DAY;r.state='pending';save_(r);
  try { MailApp.sendEmail({to:OWNER_EMAIL,replyTo:r.email,subject:'Document approval requested: '+r.name+' / '+COMPANIES[r.company],body:'Requester: '+r.name+'\nVerified email: '+r.email+'\nOrganization: '+r.organization+'\nCompany: '+COMPANIES[r.company]+'\nRequested documents: '+r.documents+'\nPurpose: '+r.purpose+'\n\nReview and choose exactly which files to approve (or decline):\n'+url_('review',id,review)+'\n\nApproval grants a private download link valid for 24 hours. Keep this approval link private. No document has been shared yet.'}); }
  catch(e) {r.state='unverified';save_(r);throw Error('Review notification failed. Please try verifying again.');}
  return 'Email verified. Your request has been sent to Gokul for review. You will receive a separate email if access is approved.';
 });
}
function decideRequest(id,token,decision,selected) {
 return withLock_(() => {
  const r=load_(id);match_(r,token,'review');
  if(decision==='revoke' && r.state==='approved') {r.state='revoked';r.closedAt=Date.now();r.accessHash='';save_(r);return 'Access revoked immediately.';}
  if(Date.now()>=r.reviewExpires) throw Error('This review link has expired.');
  if(r.state!=='pending') throw Error('This request was already handled.');
  if(decision==='decline') {r.state='declined';r.closedAt=Date.now();save_(r);MailApp.sendEmail(r.email,'Document request update — Gokul Raja','Your document request has been reviewed and was not approved. You may contact '+OWNER_EMAIL+' for clarification.');return 'Request declined. No files were shared.';}
  if(decision!=='approve' || !Array.isArray(selected) || (!selected.length || selected.length>50)) throw Error('Select at least one file to approve.');
  if(!props_().getProperty('ready')) throw Error('Import private records before approving this request.');
  const allowed=eligible_(r).map(f=>f.key), keys=Array.from(new Set(selected));
  if(keys.some(k=>!allowed.includes(k))) throw Error('An unapproved file was selected.');
  const access=token_();r.allowed=keys;r.accessHash=hash_(access);r.expires=Date.now()+DAY;r.state='approved';save_(r);
  try {MailApp.sendEmail(r.email,'Document access approved — Gokul Raja','Gokul has approved '+keys.length+' specific document(s). Your private access link expires at '+new Date(r.expires).toISOString()+' (24 hours after approval).\n\n'+url_('access',id,access)+'\n\nKeep this link private. Access can be revoked earlier. Only the approved files are accessible. Downloads already saved cannot be recalled.');}
  catch(e) {r.state='pending';r.allowed=[];r.accessHash='';save_(r);throw Error('Access email failed. Nothing was shared. Please approve again.');}
  return 'Approved. The requester was emailed a private link that expires in 24 hours. This review link can revoke access immediately.';
 });
}
function downloadDocument(id,token,key) {
 return withLock_(() => {
 const r=load_(id);match_(r,token,'access');
 if(r.state!=='approved' || Date.now()>=r.expires || !r.allowed.includes(key)) throw Error('Access expired, was revoked, or this document was not approved.');
 const f=eligible_(r).find(f=>f.key===key);if(!f) throw Error('Document unavailable.');
 const blob=DriveApp.getFileById(f.fileId).getBlob();
 if(blob.getBytes().length>12*1024*1024) throw Error('This file requires direct delivery. Please contact Gokul.');
 return {name:f.name,type:blob.getContentType(),data:Utilities.base64Encode(blob.getBytes())};
 });
}
function doGet(e) {
 try {
  const p=e.parameter||{},action=p.action||'request';let body='';
  if(action==='request') {
   const options=Object.entries(COMPANIES).filter(([k])=>k!=='code-expert').map(([k,v])=>'<option value="'+k+'"'+(p.company===k?' selected':'')+'>'+escape_(v)+'</option>').join('');
   body='<p>Request employment verification for a hiring process or background check. Your email is verified before Gokul reviews the request. Access requires approval and expires after 24 hours.</p><form id="request"><label>Your full name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>Company / recruiting organization<input name="organization" required maxlength="160" autocomplete="organization"></label><label>Employment / credential record<select name="company">'+options+'</select></label><label>Documents needed<input name="documents" required maxlength="600" placeholder="e.g. experience letter, relieving letter"></label><label>Why do you need them?<textarea name="purpose" required minlength="20" maxlength="1800" rows="5"></textarea></label><div style="position:absolute;left:-10000px" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div><label class="check"><input name="consent" type="checkbox" required>I consent to my request details being emailed to Gokul for review and retained for up to 7 days after the request closes. I will use approved documents only for the stated purpose.</label><button>Send verification email</button></form><script>document.getElementById("request").addEventListener("submit",function(e){e.preventDefault();var v=Object.fromEntries(new FormData(this));v.consent=this.consent.checked;v.started=started;call("submitRequest",[v]);});</script>';
  } else {
   const r=load_(p.id); if(!['verify','review','access'].includes(action))throw Error('Unknown action.');match_(r,p.token,action==='review'?'review':action==='verify'?'verify':'access');
   const args=JSON.stringify([p.id,p.token]).replace(/</g,'\\u003c');
   if(action==='verify') {if(r.state!=='unverified'||Date.now()>=r.verifyExpires)throw Error('This verification link has expired or was used.');body='<p>Confirm that you requested '+escape_(COMPANIES[r.company])+' documents using '+escape_(r.email)+'. Verification sends the request to Gokul; it does not grant access.</p><button id="verify">Verify email and submit for review</button><script>document.getElementById("verify").onclick=function(){call("verifyRequest",'+args+');};</script>';}
   if(action==='review') {
    if(r.state!=='approved' && Date.now()>=r.reviewExpires)throw Error('Review expired.');
    body='<h2>Review request</h2><dl><dt>Name</dt><dd>'+escape_(r.name)+'</dd><dt>Verified email</dt><dd>'+escape_(r.email)+'</dd><dt>Organization</dt><dd>'+escape_(r.organization)+'</dd><dt>Requested</dt><dd>'+escape_(r.documents)+'</dd><dt>Purpose</dt><dd>'+escape_(r.purpose)+'</dd><dt>Status</dt><dd>'+escape_(r.state)+'</dd></dl>';
    if(r.state==='pending') {if(!eligible_(r).length)body+='<p>No records imported yet; import records before approving this request.</p>';body+='<p>Only checked files will be accessible. The link expires 24 hours after approval. Downloads cannot be recalled after they have been saved.</p><form id="review">'+eligible_(r).map(f=>'<label class="check"><input type="checkbox" name="files" value="'+f.key+'">'+escape_(f.label)+'</label>').join('')+(eligible_(r).length?'<button name="action" value="approve">Approve selected files for 24 hours</button> ':'')+'<button name="action" value="decline" class="secondary">Decline</button></form><script>document.getElementById("review").onsubmit=function(e){e.preventDefault();var selected=Array.from(this.querySelectorAll("input:checked")).map(e=>e.value);call("decideRequest",'+args+'.concat([e.submitter.value,selected]));};</script>';}
    if(r.state==='approved')body+='<p>Expires '+escape_(new Date(r.expires).toISOString())+'</p><button id="revoke">Revoke access now</button><script>document.getElementById("revoke").onclick=function(){call("decideRequest",'+args+'.concat(["revoke",[]]));};</script>';
   }
   if(action==='access') {
    if(r.state!=='approved'||Date.now()>=r.expires)throw Error('Access expired or was revoked.');
    body='<p>Approved for '+escape_(r.name)+'. Access expires '+escape_(new Date(r.expires).toISOString())+'. Keep this private link confidential.</p>'+eligible_(r).filter(f=>r.allowed.includes(f.key)).map(f=>'<p><button class="download" data-key="'+f.key+'">Download '+escape_(f.name)+'</button></p>').join('')+'<script>document.querySelectorAll(".download").forEach(function(b){b.onclick=function(){b.disabled=true;google.script.run.withSuccessHandler(function(f){var bytes=Uint8Array.from(atob(f.data),c=>c.charCodeAt(0)),u=URL.createObjectURL(new Blob([bytes],{type:f.type})),a=document.createElement("a");a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);b.disabled=false;}).withFailureHandler(function(e){status(e.message,true);b.disabled=false;}).downloadDocument.apply(null,'+args+'.concat([b.dataset.key]));};});</script>';
   }
  }
  return page_(body);
 } catch(e) { return page_('<p role="alert">'+escape_(e.message)+'</p><a href="https://gokul-raja.com/documents/">Return to document requests</a>'); }
}
function page_(body) {
 return HtmlService.createHtmlOutput('<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex,nofollow"><style>body{font:16px/1.6 system-ui;background:#f3f5f7;color:#162435;margin:0}main{max-width:760px;margin:32px auto;padding:28px;background:white;border:1px solid #dce3ea;border-radius:12px}label{display:block;margin:18px 0}input,select,textarea{box-sizing:border-box;display:block;width:100%;padding:12px;border:1px solid #64748b;border-radius:6px;font:inherit}button{background:#0a66c2;color:white;border:0;border-radius:6px;padding:12px 18px;font:inherit;cursor:pointer;margin:4px 0}button:disabled{opacity:.6;cursor:wait}.secondary{background:#465468}.check{display:flex;gap:12px;align-items:flex-start}.check input{width:auto;margin-top:8px}a{color:#075eaf}dd{overflow-wrap:anywhere}#status{white-space:pre-wrap}#status.error{color:#a21515}@media(max-width:600px){main{margin:12px;padding:20px}}</style><script>var started=Date.now();function status(message,error){var s=document.getElementById("status");s.textContent=message;s.className=error?"error":"";}function call(method,args){document.querySelectorAll("button").forEach(b=>b.disabled=true);google.script.run.withSuccessHandler(function(m){status(m,false);document.querySelectorAll("form").forEach(f=>f.hidden=true);}).withFailureHandler(function(e){status(e.message,true);document.querySelectorAll("button").forEach(b=>b.disabled=false);})[method].apply(null,args);}</script></head><body><main><a href="https://gokul-raja.com/">Gokul Raja</a><h1>Private document access</h1><div id="status" role="status" aria-live="polite"></div>'+body+'<hr><p>Questions? <a href="mailto:'+OWNER_EMAIL+'">'+OWNER_EMAIL+'</a></p><p>Private files remain in owner-controlled storage. No file is made publicly searchable. Approval is specific to this request and its selected files.</p></main></body></html>').setTitle('Private document access — Gokul Raja');
}
/** Enable email requests without importing or accessing Drive files. */
function activateRequests() {
 if(Session.getActiveUser().getEmail() !== OWNER_EMAIL) throw Error('Only the owner can activate document requests.');
 return withLock_(() => { ensureCleanup_(); props_().setProperty('requestsReady','true'); return 'Email requests activated. Documents still require private import and explicit approval.'; });
}
function ensureCleanup_() {
 if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='cleanupPortfolio_')) ScriptApp.newTrigger('cleanupPortfolio_').timeBased().everyDays(1).create();
}
/** Editor entry point. Never trust the effective user of an execute-as-owner web app. */
function initializePortfolio() {
 if (Session.getActiveUser().getEmail() !== OWNER_EMAIL) throw Error('Only the owner can initialize private document storage.');
 return withLock_(() => setupPortfolio_());
}
/** Private importer called only through the authenticated editor entry point. */
function setupPortfolio_() {
 const p=props_();if(p.getProperty('ready'))throw Error('Already configured; no source files were changed.');
 const found=DriveApp.getFilesByName('Portfolio career documents - private setup.zip');if(!found.hasNext())throw Error('Upload the private setup ZIP first.');const zip=found.next();if(found.hasNext())throw Error('More than one setup ZIP found.');
 const folder=DriveApp.createFolder('Portfolio career documents — PRIVATE');folder.setSharing(DriveApp.Access.PRIVATE,DriveApp.Permission.VIEW);
 const blobs=Utilities.unzip(zip.getBlob());let count=0;
 blobs.forEach(blob=>{
  const path=blob.getName();if(!/\.(pdf|jpg|jpeg|png|xls|xlsx)$/i.test(path)||/format|template/i.test(path))return;
  const company=/Maxcurve/i.test(path)?'natwest':/Aligned Automation/i.test(path)?'aligned-automation':/Artech/i.test(path)?'ibm':/Code Expert/i.test(path)?'code-experts':/Eclerx/i.test(path)?'eclerx':/IPrimed/i.test(path)?'iprimed':/Infosys/i.test(path)?'infosys':/NeoBIM/i.test(path)?'neobim':/Certifications/i.test(path)?'certifications':null;
  if(!company)return;
  const file=folder.createFile(blob).setName(path.split('/').pop());file.setSharing(DriveApp.Access.PRIVATE,DriveApp.Permission.VIEW);
  const key=Utilities.getUuid().replace(/-/g,'');p.setProperty('file:'+key,JSON.stringify({key,fileId:file.getId(),company,name:file.getName(),label:path}));count++;
 });
 if(!count)throw Error('No approved document types were imported.');
 p.setProperty('rootFolderId',folder.getId());ensureCleanup_();p.setProperty('ready','true');
 return 'Private setup complete: '+count+' documents. No files are shared publicly.';
}
function cleanupPortfolio_() {
 const p=props_(),now=Date.now();Object.entries(p.getProperties()).forEach(([k,v])=>{
  if(k.startsWith('request:')){const r=JSON.parse(v),end=r.closedAt||(['declined','revoked'].includes(r.state)?r.created:(r.expires||r.reviewExpires||r.verifyExpires));if(now>=end+7*DAY)p.deleteProperty(k);}
  if(k.startsWith('rate:')&&k.slice(5,15)<new Date(now-2*DAY).toISOString().slice(0,10))p.deleteProperty(k);
 });
}
