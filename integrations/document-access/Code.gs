/** Private employment-document request service. All Drive files stay private. */
const OWNER_EMAIL = 'contact@gokul-raja.com';
const COMPANIES = { neobim: 'neoBIM', natwest: 'NatWest / MaxCurve', eclerx: 'eClerx', 'code-experts': 'Code Experts / Perficient / Worley', 'code-expert': 'Code Experts / Perficient / Worley', 'aligned-automation': 'Aligned Automation', infosys: 'Infosys', ibm: 'IBM / Artech', iprimed: 'IPrimed', certifications: 'Certifications' };
const DAY = 86400000;

function language_(value) { return value === 'de' ? 'de' : 'en'; }
const DOCUMENT_DE = {"Private document access": "Privater Dokumentenzugriff", "Private document access — Gokul Raja": "Privater Dokumentenzugriff — Gokul Raja", "Certifications": "Zertifikate", "Verify your document request — Gokul Raja": "Bestätigen Sie Ihre Dokumentenanfrage — Gokul Raja", "Document approval requested: ": "Dokumentenfreigabe angefragt: ", "Invalid request.": "Ungültige Anfrage.", "This request is unavailable or has expired.": "Diese Anfrage ist nicht verfügbar oder abgelaufen.", "This link is invalid.": "Dieser Link ist ungültig.", "Request details are too long. Please shorten them or approve fewer files.": "Die Angaben zur Anfrage sind zu lang. Bitte kürzen Sie sie oder geben Sie weniger Dateien frei.", "Document requests are being configured. Please email ": "Dokumentenanfragen werden derzeit eingerichtet. Bitte schreiben Sie an ", "Request limit reached. Please email ": "Das Anfragelimit wurde erreicht. Bitte schreiben Sie stattdessen an ", "Request storage is full. Please email ": "Der Anfragespeicher ist voll. Bitte schreiben Sie stattdessen an ", "Verification email could not be sent. Please contact ": "Die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte wenden Sie sich an ", " instead.": ".", "Please reload the form and try again.": "Bitte laden Sie das Formular neu und versuchen Sie es erneut.", "Complete all fields and consent to the request process.": "Bitte füllen Sie alle Felder aus und stimmen Sie dem Anfrageverfahren zu.", "Please shorten the request details.": "Bitte kürzen Sie die Angaben zur Anfrage.", "Check your email for a verification link. After verification, Gokul will receive your request for review. No documents have been shared.": "Prüfen Sie Ihr E-Mail-Postfach auf den Bestätigungslink. Nach der Bestätigung erhält Gokul Ihre Anfrage zur Prüfung. Es wurden keine Dokumente freigegeben.", "This verification link has expired or was already used.": "Dieser Bestätigungslink ist abgelaufen oder wurde bereits verwendet.", "This verification link has expired or was used.": "Dieser Bestätigungslink ist abgelaufen oder wurde bereits verwendet.", "Review notification failed. Please try verifying again.": "Die Prüfbenachrichtigung konnte nicht gesendet werden. Bitte versuchen Sie die Bestätigung erneut.", "Email verified. Your request has been sent to Gokul for review. You will receive a separate email if access is approved.": "Ihre E-Mail-Adresse wurde bestätigt. Ihre Anfrage wurde Gokul zur Prüfung gesendet. Bei einer Freigabe erhalten Sie eine separate E-Mail.", "Access revoked immediately.": "Der Zugriff wurde mit sofortiger Wirkung widerrufen.", "This review link has expired.": "Dieser Prüf-Link ist abgelaufen.", "This request was already handled.": "Diese Anfrage wurde bereits bearbeitet.", "Request declined. No files were shared.": "Die Anfrage wurde abgelehnt. Es wurden keine Dateien freigegeben.", "Select at least one file to approve.": "Wählen Sie mindestens eine Datei zur Freigabe aus.", "Import private records before approving this request.": "Importieren Sie die privaten Nachweise, bevor Sie diese Anfrage genehmigen.", "An unapproved file was selected.": "Eine nicht zulässige Datei wurde ausgewählt.", "Access email failed. Nothing was shared. Please approve again.": "Die Zugriffs-E-Mail konnte nicht gesendet werden. Es wurde nichts freigegeben. Bitte genehmigen Sie die Anfrage erneut.", "Approved. The requester was emailed a private link that expires in 24 hours. This review link can revoke access immediately.": "Genehmigt. Die anfragende Person hat per E-Mail einen privaten Link erhalten, der in 24 Stunden abläuft. Über diesen Prüf-Link können Sie den Zugriff sofort widerrufen.", "Access expired, was revoked, or this document was not approved.": "Der Zugriff ist abgelaufen, wurde widerrufen oder dieses Dokument wurde nicht freigegeben.", "Document unavailable.": "Das Dokument ist nicht verfügbar.", "This file requires direct delivery. Please contact Gokul.": "Diese Datei muss direkt übermittelt werden. Bitte kontaktieren Sie Gokul.", "Unknown action.": "Unbekannte Aktion.", "Review expired.": "Die Prüfberechtigung ist abgelaufen.", "Access expired or was revoked.": "Der Zugriff ist abgelaufen oder wurde widerrufen.", "Request employment verification for a hiring process or background check. Your email is verified before Gokul reviews the request. Access requires approval and expires after 24 hours.": "Fordern Sie Beschäftigungsnachweise für ein Einstellungsverfahren oder eine Hintergrundprüfung an. Ihre E-Mail-Adresse wird bestätigt, bevor Gokul die Anfrage prüft. Der Zugriff erfordert eine Freigabe und endet nach 24 Stunden.", "Your full name": "Ihr vollständiger Name", "Email address": "E-Mail-Adresse", "Company / recruiting organization": "Unternehmen / Recruiting-Organisation", "Employment / credential record": "Beschäftigungs- / Qualifikationsnachweis", "Documents needed": "Benötigte Dokumente", "e.g. experience letter, relieving letter": "z. B. Arbeitszeugnis, Beschäftigungs- oder Austrittsbescheinigung", "Why do you need them?": "Wofür benötigen Sie die Dokumente?", "Leave blank": "Leer lassen", "I consent to my request details being emailed to Gokul for review and retained for up to 7 days after the request closes. I will use approved documents only for the stated purpose.": "Ich stimme zu, dass meine Angaben Gokul per E-Mail zur Prüfung übermittelt und bis zu 7 Tage nach Abschluss der Anfrage gespeichert werden. Ich verwende freigegebene Dokumente ausschließlich für den angegebenen Zweck.", "Send verification email": "Bestätigungs-E-Mail senden", "Verify email and submit for review": "E-Mail bestätigen und zur Prüfung einreichen", "Review request": "Anfrage prüfen", "Name": "Name", "Verified email": "Bestätigte E-Mail-Adresse", "Organization": "Organisation", "Requested": "Angefordert", "Purpose": "Zweck", "Status": "Status", "unverified": "Nicht bestätigt", "pending": "Prüfung ausstehend", "approved": "Genehmigt", "declined": "Abgelehnt", "revoked": "Widerrufen", "No records imported yet; import records before approving this request.": "Es wurden noch keine Nachweise importiert. Importieren Sie die Nachweise, bevor Sie diese Anfrage genehmigen.", "Only checked files will be accessible. The link expires 24 hours after approval. Downloads cannot be recalled after they have been saved.": "Nur ausgewählte Dateien werden zugänglich. Der Link endet 24 Stunden nach der Freigabe. Bereits gespeicherte Downloads können nicht zurückgerufen werden.", "Approve selected files for 24 hours": "Ausgewählte Dateien für 24 Stunden freigeben", "Decline": "Ablehnen", "Revoke access now": "Zugriff jetzt widerrufen", "Return to document requests": "Zurück zu den Dokumentenanfragen", "Questions? ": "Fragen? ", "Private files remain in owner-controlled storage. No file is made publicly searchable. Approval is specific to this request and its selected files.": "Private Dateien bleiben im Speicher unter Kontrolle des Eigentümers. Keine Datei wird öffentlich durchsuchbar gemacht. Die Freigabe gilt ausschließlich für diese Anfrage und die ausgewählten Dateien."};
function translate_(value,language) {
 if(language!=='de' || typeof value!=='string')return value;
 if(Object.prototype.hasOwnProperty.call(DOCUMENT_DE,value))return DOCUMENT_DE[value];
 const prefixes=['Document requests are being configured. Please email ','Request limit reached. Please email ','Request storage is full. Please email ','Verification email could not be sent. Please contact '];
 const prefix=prefixes.find(p=>value.startsWith(p));
 if(prefix)return DOCUMENT_DE[prefix]+value.slice(prefix.length).replace(/ instead\.$/,'.');
 return value;
}
function requestLanguage_(id,fallback) { try { return language_(load_(id).language); } catch(e) { return language_(fallback); } }
function localized_(language,fn) { try { const result=fn();return translate_(result,language); } catch(e) { throw Error(translate_(e.message,language)); } }
function submitRequest(input) { return localized_(language_(input && input.language),()=>submitRequestImpl_(input)); }
function verifyRequest(id,token,language) { return localized_(requestLanguage_(id,language),()=>verifyRequestImpl_(id,token)); }
function decideRequest(id,token,decision,selected,language) { return localized_(requestLanguage_(id,language),()=>decideRequestImpl_(id,token,decision,selected)); }
function downloadDocument(id,token,key,language) { return localized_(requestLanguage_(id,language),()=>downloadDocumentImpl_(id,token,key)); }

function props_() { return PropertiesService.getScriptProperties(); }
function escape_(v) { return String(v || '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function token_() { return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); }
function hash_(v) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, v).map(b => ('0' + ((b + 256) % 256).toString(16)).slice(-2)).join(''); }
function clean_(v, max) { return String(v || '').trim().slice(0, max); }
function load_(id) { if (!/^[a-f0-9]{32}$/.test(id || '')) throw Error('Invalid request.'); const raw=props_().getProperty('request:' + id); if (!raw) throw Error('This request is unavailable or has expired.'); return JSON.parse(raw); }
function save_(r) { const json=JSON.stringify(r); if(Utilities.newBlob(json).getBytes().length>8500) throw Error('Request details are too long. Please shorten them or approve fewer files.'); props_().setProperty('request:' + r.id, json); }
function match_(r, token, kind) { if (!token || !/^[a-f0-9]{64}$/.test(token) || hash_(token) !== r[kind + 'Hash']) throw Error('This link is invalid.'); }
function withLock_(fn) { const l=LockService.getScriptLock(); l.waitLock(10000); try { return fn(); } finally { l.releaseLock(); } }
function url_(action,id,token,language) { return ScriptApp.getService().getUrl()+'?action='+action+'&id='+id+'&token='+token+(language==='de'?'&lang=de':''); }
function catalogue_() { return Object.entries(props_().getProperties()).filter(([k]) => k.startsWith('file:')).map(([,v]) => JSON.parse(v)); }
function eligible_(r) { return catalogue_().filter(f => f.company === r.company); }
function rate_(email) {
 const key='rate:'+new Date().toISOString().slice(0,10), ekey=key+':'+hash_(email), p=props_();
 const count=Number(p.getProperty(key)||0), personal=Number(p.getProperty(ekey)||0);
 if (count>=20 || personal>=2 || MailApp.getRemainingDailyQuota()<5) throw Error('Request limit reached. Please email '+OWNER_EMAIL+' instead.');
 p.setProperty(key,String(count+1));p.setProperty(ekey,String(personal+1));
}
function submitRequestImpl_(input) {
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
  const r={id,email,name,organization,purpose,company,documents,language:language_(input.language),created:now,state:'unverified',verifyHash:hash_(verification),verifyExpires:now+DAY};
  save_(r);
  try { MailApp.sendEmail({to:email,subject:translate_('Verify your document request — Gokul Raja',r.language),body:(r.language==='de'?'Sie haben Beschäftigungsnachweise von Gokul Raja angefordert. Bestätigen Sie Ihre E-Mail-Adresse innerhalb von 24 Stunden, indem Sie diesen Link öffnen und „E-Mail bestätigen“ auswählen:\n\n':'You requested employment documents from Gokul Raja. Confirm your email within 24 hours by opening this link and selecting Verify email:\n\n')+url_('verify',id,verification,r.language)+(r.language==='de'?'\n\nDie Bestätigung gewährt keinen Zugriff. Gokul prüft jede Anfrage. Falls Sie diese Anfrage nicht gestellt haben, ignorieren Sie diese E-Mail.\n\nAnfrage: ':'\n\nNo access is granted by verification. Gokul reviews every request. If you did not request this, ignore this email.\n\nRequest: ')+translate_(COMPANIES[company],r.language)+' — '+documents}); }
  catch(e) { props_().deleteProperty('request:'+id); throw Error('Verification email could not be sent. Please contact '+OWNER_EMAIL+'.'); }
  return 'Check your email for a verification link. After verification, Gokul will receive your request for review. No documents have been shared.';
 });
}
function verifyRequestImpl_(id,token) {
 return withLock_(() => {
  const r=load_(id);match_(r,token,'verify');
  if(r.state!=='unverified' || Date.now()>=r.verifyExpires) throw Error('This verification link has expired or was already used.');
  const review=token_();r.reviewHash=hash_(review);r.reviewExpires=Date.now()+7*DAY;r.state='pending';save_(r);
  try { MailApp.sendEmail({to:OWNER_EMAIL,replyTo:r.email,subject:translate_('Document approval requested: ',r.language)+r.name+' / '+translate_(COMPANIES[r.company],r.language),body:(r.language==='de'?'Anfragende Person: ':'Requester: ')+r.name+(r.language==='de'?'\nBestätigte E-Mail-Adresse: ':'\nVerified email: ')+r.email+(r.language==='de'?'\nOrganisation: ':'\nOrganization: ')+r.organization+(r.language==='de'?'\nUnternehmen: ':'\nCompany: ')+translate_(COMPANIES[r.company],r.language)+(r.language==='de'?'\nAngeforderte Nachweise: ':'\nRequested documents: ')+r.documents+(r.language==='de'?'\nZweck: ':'\nPurpose: ')+r.purpose+(r.language==='de'?'\n\nPrüfen Sie die Anfrage und wählen Sie die freizugebenden Dateien aus oder lehnen Sie die Anfrage ab:\n':'\n\nReview and choose exactly which files to approve (or decline):\n')+url_('review',id,review,r.language)+(r.language==='de'?'\n\nDie Freigabe erstellt einen privaten Download-Link mit einer Gültigkeit von 24 Stunden. Behandeln Sie diesen Prüf-Link vertraulich. Bisher wurde kein Dokument freigegeben.':'\n\nApproval grants a private download link valid for 24 hours. Keep this approval link private. No document has been shared yet.')}); }
  catch(e) {r.state='unverified';save_(r);throw Error('Review notification failed. Please try verifying again.');}
  return 'Email verified. Your request has been sent to Gokul for review. You will receive a separate email if access is approved.';
 });
}
function decideRequestImpl_(id,token,decision,selected) {
 return withLock_(() => {
  const r=load_(id);match_(r,token,'review');
  if(decision==='revoke' && r.state==='approved') {r.state='revoked';r.closedAt=Date.now();r.accessHash='';save_(r);return 'Access revoked immediately.';}
  if(Date.now()>=r.reviewExpires) throw Error('This review link has expired.');
  if(r.state!=='pending') throw Error('This request was already handled.');
  if(decision==='decline') {r.state='declined';r.closedAt=Date.now();save_(r);MailApp.sendEmail(r.email,(r.language==='de'?'Aktualisierung Ihrer Dokumentenanfrage — Gokul Raja':'Document request update — Gokul Raja'),(r.language==='de'?'Ihre Dokumentenanfrage wurde geprüft und nicht genehmigt. Für Rückfragen wenden Sie sich bitte an ':'Your document request has been reviewed and was not approved. You may contact ')+OWNER_EMAIL+(r.language==='de'?'.':' for clarification.'));return 'Request declined. No files were shared.';}
  if(decision!=='approve' || !Array.isArray(selected) || (!selected.length || selected.length>50)) throw Error('Select at least one file to approve.');
  if(!props_().getProperty('ready')) throw Error('Import private records before approving this request.');
  const allowed=eligible_(r).map(f=>f.key), keys=Array.from(new Set(selected));
  if(keys.some(k=>!allowed.includes(k))) throw Error('An unapproved file was selected.');
  const access=token_();r.allowed=keys;r.accessHash=hash_(access);r.expires=Date.now()+DAY;r.state='approved';save_(r);
  try {MailApp.sendEmail(r.email,(r.language==='de'?'Dokumentenzugriff genehmigt — Gokul Raja':'Document access approved — Gokul Raja'),(r.language==='de'?'Gokul hat ':'Gokul has approved ')+keys.length+(r.language==='de'?' bestimmte Dokumente freigegeben. Ihr privater Zugriffslink läuft ab am ':' specific document(s). Your private access link expires at ')+new Date(r.expires).toISOString()+(r.language==='de'?' (24 Stunden nach der Freigabe).\n\n':' (24 hours after approval).\n\n')+url_('access',id,access,r.language)+(r.language==='de'?'\n\nBehandeln Sie diesen Link vertraulich. Der Zugriff kann vorzeitig widerrufen werden. Nur die freigegebenen Dateien sind zugänglich. Bereits gespeicherte Downloads können nicht zurückgerufen werden.':'\n\nKeep this link private. Access can be revoked earlier. Only the approved files are accessible. Downloads already saved cannot be recalled.'));}
  catch(e) {r.state='pending';r.allowed=[];r.accessHash='';save_(r);throw Error('Access email failed. Nothing was shared. Please approve again.');}
  return 'Approved. The requester was emailed a private link that expires in 24 hours. This review link can revoke access immediately.';
 });
}
function downloadDocumentImpl_(id,token,key) {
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
 if(e && e.parameter && e.parameter.action==='status')return HtmlService.createHtmlOutput(JSON.stringify({runtimeVersion:'contact-v1',contactEnabled:props_().getProperty('contactsReady')==='true',documentRequestEnabled:!!(props_().getProperty('ready')||props_().getProperty('requestsReady'))}));
 if(e && e.parameter && e.parameter.action==='contact-verify') {
  const p=e.parameter, language=language_(p.lang);
  try{const record=loadContact_(p.id,p.token);return contactPage_(contactText_('Confirm your email to send the inquiry to Gokul. This grants no document access.','Bestätigen Sie Ihre E-Mail-Adresse, um Ihre Anfrage an Gokul zu senden. Dadurch wird kein Dokumentenzugriff gewährt.',record.language),record.language,false,[p.id,p.token]);}
  catch(error){return contactPage_(contactText_('This contact link is invalid, expired or already used.','Dieser Kontaktlink ist ungültig, abgelaufen oder bereits verwendet.',language),language,true);}
 }
 let language=language_(e && e.parameter && e.parameter.lang);
 try {
  const p=e.parameter||{},action=p.action||'request';let body='';
  if(action==='request') {
   const options=Object.entries(COMPANIES).filter(([k])=>k!=='code-expert').map(([k,v])=>'<option value="'+k+'"'+(p.company===k?' selected':'')+'>'+escape_(v)+'</option>').join('');
   body='<p>Request employment verification for a hiring process or background check. Your email is verified before Gokul reviews the request. Access requires approval and expires after 24 hours.</p><form id="request"><label>Your full name<input name="name" required maxlength="120" autocomplete="name"></label><label>Email address<input name="email" type="email" required maxlength="254" autocomplete="email"></label><label>Company / recruiting organization<input name="organization" required maxlength="160" autocomplete="organization"></label><label>Employment / credential record<select name="company">'+options+'</select></label><label>Documents needed<input name="documents" required maxlength="600" placeholder="e.g. experience letter, relieving letter"></label><label>Why do you need them?<textarea name="purpose" required minlength="20" maxlength="1800" rows="5"></textarea></label><div style="position:absolute;left:-10000px" aria-hidden="true"><label>Leave blank<input name="website" tabindex="-1" autocomplete="off"></label></div><label class="check"><input name="consent" type="checkbox" required>I consent to my request details being emailed to Gokul for review and retained for up to 7 days after the request closes. I will use approved documents only for the stated purpose.</label><button>Send verification email</button></form><script>document.getElementById("request").addEventListener("submit",function(e){e.preventDefault();var v=Object.fromEntries(new FormData(this));v.consent=this.consent.checked;v.started=started;v.language='+JSON.stringify(language)+';call("submitRequest",[v]);});</script>';
  } else {
   const r=load_(p.id); language=language_(r.language || language); if(!['verify','review','access'].includes(action))throw Error('Unknown action.');match_(r,p.token,action==='review'?'review':action==='verify'?'verify':'access');
   const args=JSON.stringify([p.id,p.token]).replace(/</g,'\\u003c');
   if(action==='verify') {if(r.state!=='unverified'||Date.now()>=r.verifyExpires)throw Error('This verification link has expired or was used.');body='<p>'+(language==='de'?'Bestätigen Sie, dass Sie Nachweise zu ':'Confirm that you requested ')+escape_(translate_(COMPANIES[r.company],language))+(language==='de'?' mit der E-Mail-Adresse ':' documents using ')+escape_(r.email)+(language==='de'?' angefordert haben. Die Bestätigung sendet die Anfrage an Gokul und gewährt keinen Zugriff.':'. Verification sends the request to Gokul; it does not grant access.')+'</p><button id="verify">Verify email and submit for review</button><script>document.getElementById("verify").onclick=function(){call("verifyRequest",'+args+');};</script>';}
   if(action==='review') {
    if(r.state!=='approved' && Date.now()>=r.reviewExpires)throw Error('Review expired.');
    body='<h2>Review request</h2><dl><dt>Name</dt><dd>'+escape_(r.name)+'</dd><dt>Verified email</dt><dd>'+escape_(r.email)+'</dd><dt>Organization</dt><dd>'+escape_(r.organization)+'</dd><dt>Requested</dt><dd>'+escape_(r.documents)+'</dd><dt>Purpose</dt><dd>'+escape_(r.purpose)+'</dd><dt>Status</dt><dd>'+escape_(translate_(r.state,language))+'</dd></dl>';
    if(r.state==='pending') {if(!eligible_(r).length)body+='<p>No records imported yet; import records before approving this request.</p>';body+='<p>Only checked files will be accessible. The link expires 24 hours after approval. Downloads cannot be recalled after they have been saved.</p><form id="review">'+eligible_(r).map(f=>'<label class="check"><input type="checkbox" name="files" value="'+f.key+'">'+escape_(f.label)+'</label>').join('')+(eligible_(r).length?'<button name="action" value="approve">Approve selected files for 24 hours</button> ':'')+'<button name="action" value="decline" class="secondary">Decline</button></form><script>document.getElementById("review").onsubmit=function(e){e.preventDefault();var selected=Array.from(this.querySelectorAll("input:checked")).map(e=>e.value);call("decideRequest",'+args+'.concat([e.submitter.value,selected]));};</script>';}
    if(r.state==='approved')body+='<p>'+(language==='de'?'Gültig bis ':'Expires ')+escape_(new Date(r.expires).toISOString())+'</p><button id="revoke">Revoke access now</button><script>document.getElementById("revoke").onclick=function(){call("decideRequest",'+args+'.concat(["revoke",[]]));};</script>';
   }
   if(action==='access') {
    if(r.state!=='approved'||Date.now()>=r.expires)throw Error('Access expired or was revoked.');
    body='<p>'+(language==='de'?'Freigegeben für ':'Approved for ')+escape_(r.name)+(language==='de'?'. Der Zugriff endet am ':'. Access expires ')+escape_(new Date(r.expires).toISOString())+(language==='de'?'. Behandeln Sie diesen privaten Link vertraulich.':'. Keep this private link confidential.')+'</p>'+eligible_(r).filter(f=>r.allowed.includes(f.key)).map(f=>'<p><button class="download" data-key="'+f.key+'">'+(language==='de'?'Herunterladen: ':'Download ')+escape_(f.name)+'</button></p>').join('')+'<script>document.querySelectorAll(".download").forEach(function(b){b.onclick=function(){b.disabled=true;google.script.run.withSuccessHandler(function(f){var bytes=Uint8Array.from(atob(f.data),c=>c.charCodeAt(0)),u=URL.createObjectURL(new Blob([bytes],{type:f.type})),a=document.createElement("a");a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000);b.disabled=false;}).withFailureHandler(function(e){status(e.message,true);b.disabled=false;}).downloadDocument.apply(null,'+args+'.concat([b.dataset.key]));};});</script>';
   }
  }
  return page_(body,language);
 } catch(e) { return page_('<p role="alert">'+escape_(translate_(e.message,language))+'</p><a href="https://gokul-raja.com/'+(language==='de'?'de/':'')+'documents/">Return to document requests</a>',language); }
}

function localizeMarkup_(html,language) {
 if(language!=='de')return html;
 let blocked=0;
 return html.replace(/<[^>]*>|[^<]+/g,part=>{
  if(part[0]==='<') {
   if(/^<\/(script|style|dd)>/i.test(part))blocked--;
   if(/^<(script|style|dd)(\s|>)/i.test(part))blocked++;
   return part.replace('lang="en"','lang="de"').replace('href="https://gokul-raja.com/"','href="https://gokul-raja.com/de/"').replace('placeholder="e.g. experience letter, relieving letter"','placeholder="z. B. Arbeitszeugnis, Beschäftigungs- oder Austrittsbescheinigung"');
  }
  return blocked ? part : translate_(part,language);
 });
}

function page_(body,language) {
 language=language_(language);
 const html='<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex,nofollow"><style>body{font:16px/1.6 system-ui;background:#f3f5f7;color:#162435;margin:0}main{max-width:760px;margin:32px auto;padding:28px;background:white;border:1px solid #dce3ea;border-radius:12px}label{display:block;margin:18px 0}input,select,textarea{box-sizing:border-box;display:block;width:100%;padding:12px;border:1px solid #64748b;border-radius:6px;font:inherit}button{background:#0a66c2;color:white;border:0;border-radius:6px;padding:12px 18px;font:inherit;cursor:pointer;margin:4px 0}button:disabled{opacity:.6;cursor:wait}.secondary{background:#465468}.check{display:flex;gap:12px;align-items:flex-start}.check input{width:auto;margin-top:8px}a{color:#075eaf}dd{overflow-wrap:anywhere}#status{white-space:pre-wrap}#status.error{color:#a21515}@media(max-width:600px){main{margin:12px;padding:20px}}</style><script>var started=Date.now();function status(message,error){var s=document.getElementById("status");s.textContent=message;s.className=error?"error":"";}function call(method,args){document.querySelectorAll("button").forEach(b=>b.disabled=true);google.script.run.withSuccessHandler(function(m){status(m,false);document.querySelectorAll("form").forEach(f=>f.hidden=true);}).withFailureHandler(function(e){status(e.message,true);document.querySelectorAll("button").forEach(b=>b.disabled=false);})[method].apply(null,args);}</script></head><body><main><a href="https://gokul-raja.com/">Gokul Raja</a><h1>Private document access</h1><div id="status" role="status" aria-live="polite"></div>'+body+'<hr><p>Questions? <a href="mailto:'+OWNER_EMAIL+'">'+OWNER_EMAIL+'</a></p><p>Private files remain in owner-controlled storage. No file is made publicly searchable. Approval is specific to this request and its selected files.</p></main></body></html>';
 return HtmlService.createHtmlOutput(localizeMarkup_(html,language)).setTitle(translate_('Private document access — Gokul Raja',language));
}
/** Enable email requests without importing or accessing Drive files. */
function activateRequests() {
 assertOwner_();
 return withLock_(() => { ensureCleanup_(); props_().setProperty('requestsReady','true'); return 'Email requests activated. Documents still require private import and explicit approval.'; });
}
function ensureCleanup_() {
 if(!ScriptApp.getProjectTriggers().some(t=>t.getHandlerFunction()==='cleanupPortfolio_')) ScriptApp.newTrigger('cleanupPortfolio_').timeBased().everyDays(1).create();
}
/** Editor entry point. Never trust the effective user of an execute-as-owner web app. */
function initializePortfolio() {
 assertOwner_();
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
  if(k.startsWith('contact:')){const r=JSON.parse(v);if(now>=(r.closedAt||r.expires)+6*DAY)p.deleteProperty(k);}
  if(k.startsWith('contact-rate:')&&k.slice(13,23)<new Date(now-2*DAY).toISOString().slice(0,10))p.deleteProperty(k);
  if(k.startsWith('rate:')&&k.slice(5,15)<new Date(now-2*DAY).toISOString().slice(0,10))p.deleteProperty(k);
 });
}

/** Identity is private configuration, never the public notification alias. */
function assertOwner_() {
 const configured=String(props_().getProperty('ownerAccountEmail')||'').trim().toLowerCase();
 const active=String(Session.getActiveUser().getEmail()||'').trim().toLowerCase();
 if(!configured || !active || active!==configured) throw Error('Only the owner can administer this service. Configure ownerAccountEmail privately in Script Properties.');
}
function activateContacts() { assertOwner_();return withLock_(()=>{ensureCleanup_();props_().setProperty('contactsReady','true');return 'Contact verification enabled. No documents imported or shared.';}); }
const CONTACT_FIELDS = {
 hiring: ['company','position','employmentType','location','arrangement','teamContext','jobDescription'],
 consulting: ['company','problem','stack','service','scope','timeline','budget'],
 founder: ['productIdea','technicalChallenge','objective']
};
function contactText_(english,german,language) { return language==='de'?german:english; }
function contactError_(language) { return contactText_('Please check all required fields, their lengths and your consent.','Bitte prüfen Sie alle Pflichtfelder, deren Länge und Ihre Einwilligung.',language); }
function contactField_(input,key,max,required,language) {
 const value=input[key];if(value!==undefined && typeof value!=='string')throw Error(contactError_(language));
 const text=String(value||'').trim();if(text.length>max || (required&&!text) || /[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(text))throw Error(contactError_(language));return text;
}
function submitContact(input) {
 const language=language_(input&&input.language);
 return withLock_(()=>{
  if(props_().getProperty('contactsReady')!=='true')throw Error(contactText_('Contact forms are not available yet. Please email '+OWNER_EMAIL+'.','Kontaktformulare sind noch nicht verfügbar. Bitte schreiben Sie an '+OWNER_EMAIL+'.',language));
  if(!input || input.website || !Number.isFinite(Number(input.started)) || Date.now()-Number(input.started)<3000 || Date.now()-Number(input.started)>DAY)throw Error(contactText_('Please reload the form and try again.','Bitte laden Sie das Formular neu und versuchen Sie es erneut.',language));
  const journey=contactField_(input,'journey',20,true,language), fields=CONTACT_FIELDS[journey];if(!Array.isArray(fields))throw Error(contactError_(language));
  const name=contactField_(input,'name',120,true,language),email=contactField_(input,'email',254,true,language).toLowerCase();
  if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)||/[\r\n]/.test(name)||input.consent!==true)throw Error(contactError_(language));
  const details={};fields.forEach(key=>details[key]=contactField_(input,key,['teamContext','jobDescription','problem','scope','productIdea','technicalChallenge','objective'].includes(key)?1800:300,key!=='budget',language));
  if(journey==='hiring' && (!['permanent','contract','other'].includes(details.employmentType)||!['onsite','hybrid','remote','discuss'].includes(details.arrangement)))throw Error(contactError_(language));
  const accepted=['journey','name','email','language','website','started','consent'].concat(fields);if(Object.keys(input).some(key=>!accepted.includes(key)))throw Error(contactError_(language));
  const json=JSON.stringify({name,email,journey,details});if(Utilities.newBlob(json).getBytes().length>6500)throw Error(contactError_(language));
  const properties=props_().getProperties(),stored=Object.entries(properties);
  if(stored.filter(([key])=>key.startsWith('contact:')).length>=50 || Utilities.newBlob(JSON.stringify(properties)).getBytes().length>=350000)throw Error(contactText_('Contact storage is full. Please email '+OWNER_EMAIL+'.','Der Kontaktspeicher ist voll. Bitte schreiben Sie an '+OWNER_EMAIL+'.',language));
  const day=new Date().toISOString().slice(0,10),globalKey='contact-rate:'+day,emailKey=globalKey+':'+hash_(email),count=Number(props_().getProperty(globalKey)||0),personal=Number(props_().getProperty(emailKey)||0);
  if(count>=15||personal>=2||MailApp.getRemainingDailyQuota()<10)throw Error(contactText_('Contact request limit reached. Please email '+OWNER_EMAIL+'.','Das Limit für Kontaktanfragen ist erreicht. Bitte schreiben Sie an '+OWNER_EMAIL+'.',language));
  props_().setProperty(globalKey,String(count+1));props_().setProperty(emailKey,String(personal+1));
  const id=Utilities.getUuid().replace(/-/g,''),token=token_(),record={id,name,email,journey,details,language,created:Date.now(),expires:Date.now()+DAY,state:'unverified',verifyHash:hash_(token)};
  props_().setProperty('contact:'+id,JSON.stringify(record));
  try {MailApp.sendEmail({to:email,subject:contactText_('Confirm your contact request — Gokul Raja','Bestätigen Sie Ihre Kontaktanfrage — Gokul Raja',language),body:contactText_('Confirm your email within 24 hours by opening the link and selecting the confirmation button. This sends your inquiry to Gokul; it does not request or grant employment-document access. If you did not make this request, ignore this email.\n\n','Bestätigen Sie Ihre E-Mail-Adresse innerhalb von 24 Stunden über den Link und die Bestätigungsschaltfläche. Erst danach wird Ihre Anfrage an Gokul gesendet. Dadurch wird kein Zugriff auf Beschäftigungsnachweise beantragt oder gewährt. Falls Sie die Anfrage nicht gestellt haben, ignorieren Sie diese E-Mail.\n\n',language)+url_('contact-verify',id,token,language)});}
  catch(error){props_().deleteProperty('contact:'+id);throw Error(contactText_('Verification email could not be sent. Please email '+OWNER_EMAIL+'.','Die Bestätigungs-E-Mail konnte nicht gesendet werden. Bitte schreiben Sie an '+OWNER_EMAIL+'.',language));}
  return contactText_('Check your email and confirm your address within 24 hours. Your inquiry reaches Gokul only after confirmation. No documents have been requested or shared.','Prüfen Sie Ihr Postfach und bestätigen Sie Ihre Adresse innerhalb von 24 Stunden. Ihre Anfrage erreicht Gokul erst nach der Bestätigung. Es wurden keine Dokumente angefordert oder freigegeben.',language);
 });
}
function loadContact_(id,token) {
 if(!/^[a-f0-9]{32}$/.test(id||''))throw Error('Invalid contact link.');
 const raw=props_().getProperty('contact:'+id);if(!raw)throw Error('Invalid contact link.');const record=JSON.parse(raw);match_(record,token,'verify');
 if(record.state!=='unverified'||Date.now()>=record.expires)throw Error('Contact verification expired or already used.');return record;
}
function verifyContact(id,token) {
 return withLock_(()=>{const record=loadContact_(id,token);const language=record.language;
  const labels={company:'Company / Unternehmen',position:'Position',employmentType:'Employment type / Beschäftigungsart',location:'Location / Standort',arrangement:'Working model / Arbeitsmodell',teamContext:'Team context / Teamkontext',jobDescription:'Job description / Stellenbeschreibung',problem:'Business problem / Geschäftliche Herausforderung',stack:'Technology stack / Technologiestack',service:'Required service / Benötigte Leistung',scope:'Scope / Umfang',timeline:'Timeline / Zeitrahmen',budget:'Budget (optional)',productIdea:'Product idea / Produktidee',technicalChallenge:'Technical challenge / Technische Herausforderung',objective:'Collaboration objective / Kooperationsziel'};
  const body='Verified address / Bestätigte Adresse: '+record.email+'\nName: '+record.name+'\nJourney / Anliegen: '+record.journey+'\n\n'+Object.entries(record.details).map(([key,value])=>labels[key]+':\n'+value).join('\n\n')+'\n\nEmail verification confirms address control only; employer, identity and claims have not been independently verified. No private-document access is granted. / Die E-Mail-Bestätigung belegt nur die Kontrolle der Adresse. Arbeitgeber, Identität und Angaben wurden nicht unabhängig geprüft. Kein Dokumentenzugriff wird gewährt.';
  // Persist delivered state only after MailApp succeeds; the lock prevents concurrent replay.
  try{MailApp.sendEmail({to:OWNER_EMAIL,replyTo:record.email,subject:'Portfolio inquiry / Portfolio-Anfrage: '+record.journey,body});}catch(error){throw Error(contactText_('Your inquiry could not be delivered. Please try confirming again or email '+OWNER_EMAIL+'.','Ihre Anfrage konnte nicht zugestellt werden. Bitte bestätigen Sie erneut oder schreiben Sie an '+OWNER_EMAIL+'.',language));}
  record.state='delivered';record.closedAt=Date.now();props_().setProperty('contact:'+record.id,JSON.stringify(record));
  return contactText_('Your verified inquiry has been sent to Gokul. This confirms delivery to the configured mailbox, not an accepted engagement or a response time.','Ihre bestätigte Anfrage wurde an Gokul gesendet. Dies bestätigt die Übergabe an das konfigurierte Postfach, jedoch keine Auftragsannahme oder Antwortfrist.',language);
 });
}
function contactPage_(message,language,error,confirmation) {
 const title=contactText_('Contact request — Gokul Raja','Kontaktanfrage — Gokul Raja',language);
 const confirmationMarkup=confirmation?'<button id="confirm">'+contactText_('Confirm email and send inquiry','E-Mail bestätigen und Anfrage senden',language)+'</button><script>document.getElementById("confirm").onclick=function(){var b=this;b.disabled=true;google.script.run.withSuccessHandler(function(message){document.getElementById("contact-status").textContent=message;b.hidden=true;}).withFailureHandler(function(){document.getElementById("contact-status").textContent='+JSON.stringify(contactText_('Confirmation failed or the link expired. Please contact '+OWNER_EMAIL+'.','Die Bestätigung ist fehlgeschlagen oder der Link abgelaufen. Bitte schreiben Sie an '+OWNER_EMAIL+'.',language))+';b.disabled=false;}).verifyContact.apply(null,'+JSON.stringify(confirmation).replace(/</g,'\\u003c')+');};</script>':'';
 return HtmlService.createHtmlOutput('<!doctype html><html lang="'+language+'"><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta name="robots" content="noindex,nofollow"><title>'+title+'</title><style>body{font:16px/1.7 system-ui;background:#f3f5f7;color:#172c44}main{max-width:680px;margin:32px auto;padding:28px;background:#fff;border-radius:12px}button,a{font:inherit}button{padding:12px 18px;background:#1759b9;color:#fff;border:0;border-radius:8px}a{color:#1759b9}</style></head><body><main><h1>'+title+'</h1><p id="contact-status" role="'+(error?'alert':'status')+'">'+escape_(message)+'</p>'+confirmationMarkup+'<p><a href="https://gokul-raja.com/'+(language==='de'?'de/':'')+'contact/">'+contactText_('Return to contact options','Zurück zu den Kontaktmöglichkeiten',language)+'</a></p><p>'+contactText_('Request records expire after 24 hours if unverified and are removed within seven days thereafter. Delivered request records are removed within seven days. Email copies remain in the relevant mailboxes; ask '+OWNER_EMAIL+' about deletion. Do not send sensitive documents or credentials.','Nicht bestätigte Anfragen verfallen nach 24 Stunden und werden innerhalb der folgenden sieben Tage gelöscht. Datensätze zugestellter Anfragen werden innerhalb von sieben Tagen gelöscht. E-Mail-Kopien verbleiben in den jeweiligen Postfächern; Löschanfragen richten Sie an '+OWNER_EMAIL+'. Senden Sie keine sensiblen Dokumente oder Zugangsdaten.',language)+'</p></main></body></html>').setTitle(title);
}
function doPost(event) {
 const input=Object.assign({},event&&event.parameter||{}),language=language_(input.language);
 try{input.consent=input.consent==='yes';return contactPage_(submitContact(input),language,false);}catch(error){return contactPage_(String(error.message||contactError_(language)),language,true);}
}
