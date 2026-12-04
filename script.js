'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>new Date(d).toISOString().slice(0,10),day=n=>iso(Date.now()+n*864e5),today=()=>day(0);
const K='studentnex',KEY='studentnex_ai_key';
const seed={assignments:[{id:1,title:'Linked list assignment',subject:'Data Structures',due:day(2),priority:'high',done:false},{id:2,title:'DBMS ER diagram',subject:'DBMS',due:day(5),priority:'medium',done:false},{id:3,title:'OS lab journal',subject:'Operating Systems',due:day(-1),priority:'low',done:true}],
notes:[{id:1,title:'Stack vs Queue',subject:'Data Structures',body:'Stack is LIFO (push/pop). Queue is FIFO (enqueue/dequeue). Use stacks for undo and recursion, queues for scheduling.'}],
jobs:[{id:1,kind:'Hackathon',name:'Smart India Hackathon',date:day(20),status:'Planned'}],checks:{},focus:{},goals:{},cfg:{model:'gemini-2.0-flash',theme:'dark'}};
let S;try{S=JSON.parse(localStorage.getItem(K))||seed}catch{S=seed}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{alert('Storage is full or blocked. Export your notes to avoid losing data.')}};
const nid=a=>Math.max(0,...a.map(x=>x.id))+1;
const LISTS={resume:['One-page layout with contact links','Projects with measurable results','Skills section matches target roles','Education and coursework','Proofread and export as PDF'],
road:['Data structures and algorithms','Git and GitHub workflow','One full-stack project','Cloud basics (hosting, databases, auth)','Machine learning fundamentals','System design basics'],
gh:['Profile README added','3 pinned projects','Each repo has README and license','Commits in the last 7 days','Live demo links added']};

function show(v){$$('main section').forEach(s=>s.hidden=s.id!=='v-'+v);$$('nav [data-view]').forEach(b=>b.setAttribute('aria-current',b.dataset.view===v));render();location.hash=v}
function checks(id){$('#'+id).innerHTML=LISTS[id].map((t,i)=>{const k=id+i;return `<li><input type="checkbox" id="c${k}" data-ck="${k}" ${S.checks[k]?'checked':''}><label for="c${k}" class="grow">${esc(t)}</label></li>`}).join('');
 if(id==='gh'){const n=LISTS.gh.filter((_,i)=>S.checks['gh'+i]).length;$('#ghp').textContent=`${n}/${LISTS.gh.length} complete`}}
const due=a=>a.due<today()&&!a.done?'late':'';
function renderAssignments(){const l=[...S.assignments].sort((a,b)=>a.done-b.done||a.due.localeCompare(b.due));
 $('#alist').innerHTML=l.length?l.map(a=>`<li class="${a.done?'done':''}"><input type="checkbox" data-a="toggle" data-id="${a.id}" ${a.done?'checked':''} aria-label="Mark ${esc(a.title)} complete"><div class="grow">${esc(a.title)}<small>${esc(a.subject)} · due <span class="${due(a)}">${a.due}</span></small></div><span class="tag ${a.priority==='high'?'high':''}">${a.priority}</span><button class="ghost" data-a="edit" data-id="${a.id}">Edit</button><button class="ghost" data-a="del" data-id="${a.id}">Delete</button></li>`).join(''):'<li>No assignments yet. Add your first one above.</li>'}
function renderDash(){const p=S.assignments.filter(a=>!a.done),soon=p.filter(a=>a.due>=today()&&a.due<=day(3)).length,late=p.filter(a=>a.due<today()).length,g=S.goals[today()]||[];
 $('#stats').innerHTML=[[p.length,'Pending assignments'],[soon,'Due in 3 days'],[late,'Overdue'],[S.focus[today()]||0,'Focus minutes today'],[`${g.filter(x=>x.done).length}/${g.length}`,'Goals done']].map(([n,t])=>`<div class="card stat"><b>${n}</b><span>${t}</span></div>`).join('');
 $('#upcoming').innerHTML=[...p].sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5).map(a=>`<li><div class="grow">${esc(a.title)}<small>${esc(a.subject)}</small></div><span class="tag ${due(a)}">${a.due}</span></li>`).join('')||'<li>Nothing pending. Nice work.</li>';
 const d=[...Array(7)].map((_,i)=>day(i-6)),m=Math.max(25,...d.map(x=>S.focus[x]||0));
 $('#bars').innerHTML=d.map(x=>`<div title="${x}: ${S.focus[x]||0} min"><i style="height:${(S.focus[x]||0)/m*100}%"></i>${x.slice(8)}</div>`).join('')}
function renderNotes(){const q=$('#nq').value.toLowerCase(),f=$('#nsub').value,subs=[...new Set(S.notes.map(n=>n.subject))];
 $('#nsub').innerHTML='<option value="">All subjects</option>'+subs.map(s=>`<option ${s===f?'selected':''}>${esc(s)}</option>`).join('');
 const l=S.notes.filter(n=>(!f||n.subject===f)&&(n.title+n.body+n.subject).toLowerCase().includes(q));
 $('#nlist').innerHTML=l.map(n=>`<article class="card note"><h2>${esc(n.title)}</h2><span class="tag">${esc(n.subject)}</span><p>${esc(n.body)}</p><button class="ghost" data-n="edit" data-id="${n.id}">Edit</button> <button class="ghost" data-n="txt" data-id="${n.id}">TXT</button> <button class="ghost" data-n="pdf" data-id="${n.id}">PDF</button> <button class="ghost" data-n="del" data-id="${n.id}">Delete</button></article>`).join('')||'<p>No notes match.</p>'}
function renderCareer(){const nx={Planned:'Applied',Applied:'Interview',Interview:'Done',Done:'Planned'};
 $('#jlist').innerHTML=S.jobs.map(j=>`<li><div class="grow">${esc(j.name)}<small>${esc(j.kind)} · deadline ${j.date}</small></div><button class="ghost" data-j="next" data-id="${j.id}" title="Change status">${j.status}</button><button class="ghost" data-j="del" data-id="${j.id}">Delete</button></li>`).join('')||'<li>No opportunities tracked yet.</li>';
 ['resume','road','gh'].forEach(checks)}
function renderFocus(){const g=S.goals[today()]||[];$('#glist').innerHTML=g.map((x,i)=>`<li class="${x.done?'done':''}"><input type="checkbox" data-g="t" data-id="${i}" ${x.done?'checked':''} aria-label="${esc(x.t)}"><span class="grow">${esc(x.t)}</span><button class="ghost" data-g="del" data-id="${i}">Remove</button></li>`).join('')||'<li>Set one goal for today.</li>';
 $('#fstat').textContent=`Today: ${Math.round((S.focus[today()]||0)/25)} sessions, ${S.focus[today()]||0} minutes`}
function render(){renderDash();renderAssignments();renderNotes();renderCareer();renderFocus();$('#model').value=S.cfg.model;$('#key').value=localStorage.getItem(KEY)||''}

// Forms
$('#af').onsubmit=e=>{e.preventDefault();const id=+$('#aid').value,o={title:$('#at').value.trim(),subject:$('#as').value.trim(),due:$('#ad').value,priority:$('#ap').value};
 if(id)Object.assign(S.assignments.find(a=>a.id===id),o);else S.assignments.push({id:nid(S.assignments),done:false,...o});$('#af').reset();$('#aid').value='';save();render()};
$('#nf').onsubmit=e=>{e.preventDefault();const id=+$('#nid').value,o={title:$('#nt').value.trim(),subject:$('#ns').value.trim(),body:$('#nb').value};
 if(id)Object.assign(S.notes.find(n=>n.id===id),o);else S.notes.push({id:nid(S.notes),...o});$('#nf').reset();$('#nid').value='';save();render()};
$('#jf').onsubmit=e=>{e.preventDefault();S.jobs.push({id:nid(S.jobs),kind:$('#jk').value,name:$('#jn').value.trim(),date:$('#jd').value,status:'Planned'});$('#jf').reset();save();render()};
$('#gf').onsubmit=e=>{e.preventDefault();(S.goals[today()]??=[]).push({t:$('#gi').value.trim(),done:false});$('#gf').reset();save();render()};
$('#nq').oninput=$('#nsub').onchange=renderNotes;

// Notes export
function dl(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click();URL.revokeObjectURL(a.href)}
function pdf(n){const w=open('','_blank');if(!w)return alert('Allow pop-ups, then choose "Save as PDF" in the print dialog.');
 w.document.write(`<title>${esc(n.title)}</title><body style="font:16px/1.6 sans-serif;max-width:700px;margin:40px auto"><h1>${esc(n.title)}</h1><p><i>${esc(n.subject)}</i></p><pre style="white-space:pre-wrap;font:inherit">${esc(n.body)}</pre>`);w.document.close();w.focus();w.print()}

// Click delegation
document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-n],[data-j],[data-g],[data-ck]');if(!t)return;const id=+t.dataset.id;
 if(t.dataset.ck){S.checks[t.dataset.ck]=t.checked;save();return renderCareer()}
 if(t.dataset.a){const a=S.assignments.find(x=>x.id===id);
  if(t.dataset.a==='toggle')a.done=t.checked;
  if(t.dataset.a==='del'&&confirm('Delete this assignment?'))S.assignments=S.assignments.filter(x=>x.id!==id);
  if(t.dataset.a==='edit'){$('#aid').value=id;$('#at').value=a.title;$('#as').value=a.subject;$('#ad').value=a.due;$('#ap').value=a.priority;$('#at').focus()}}
 if(t.dataset.n){const n=S.notes.find(x=>x.id===id);
  if(t.dataset.n==='del'&&confirm('Delete this note?'))S.notes=S.notes.filter(x=>x.id!==id);
  if(t.dataset.n==='edit'){$('#nid').value=id;$('#nt').value=n.title;$('#ns').value=n.subject;$('#nb').value=n.body;$('#nt').focus()}
  if(t.dataset.n==='txt')dl(n.title.replace(/\W+/g,'_')+'.txt',`${n.title}\nSubject: ${n.subject}\n\n${n.body}`);
  if(t.dataset.n==='pdf')pdf(n)}
 if(t.dataset.j){const j=S.jobs.find(x=>x.id===id);if(t.dataset.j==='del')S.jobs=S.jobs.filter(x=>x.id!==id);else j.status={Planned:'Applied',Applied:'Interview',Interview:'Done',Done:'Planned'}[j.status]}
 if(t.dataset.g){const g=S.goals[today()];if(t.dataset.g==='del')g.splice(id,1);else g[id].done=t.checked}
 save();render()});
$$('nav [data-view]').forEach(b=>b.onclick=()=>show(b.dataset.view));
$('#theme').onclick=()=>{S.cfg.theme=S.cfg.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=S.cfg.theme;save()};

// AI assistant (Google Gemini free tier; key stays in this browser)
const PROMPTS={explain:'Explain this concept in simple language for a college student. Use one everyday analogy and one short example:',summary:'Summarize the following text in clear bullet points, then give a one-sentence takeaway:',quiz:'Create 5 multiple-choice questions (4 options each) on the following. End with an answer key and one-line explanations:',plan:`Create a realistic day-by-day study plan. Today is ${today()}. Use these exam dates and topics, include revision days and breaks:`};
let lastAI='';
$('#run').onclick=async()=>{const key=$('#key').value.trim(),text=$('#ai-in').value.trim(),out=$('#out'),btn=$('#run');
 if(!key)return out.textContent='Add your free Gemini API key first (Google AI Studio → Get API key).';
 if(!text)return out.textContent='Enter a concept, text, or exam details first.';
 localStorage.setItem(KEY,key);S.cfg.model=$('#model').value.trim()||'gemini-2.0-flash';save();
 btn.disabled=true;out.textContent='Thinking…';$('#save-ai').hidden=true;
 try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(S.cfg.model)}:generateContent`,{method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify({contents:[{parts:[{text:`${PROMPTS[$('#mode').value]}\n\n${text}`}]}]})});
  const j=await r.json();if(!r.ok)throw new Error(j.error?.message||`Request failed (${r.status})`);
  lastAI=j.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||'';if(!lastAI)throw new Error('The model returned no text. Try rephrasing your input.');
  out.textContent=lastAI;$('#save-ai').hidden=false}
 catch(err){out.textContent='Error: '+(err.message||'Network problem. Check your connection and key.')}
 finally{btn.disabled=false}};
$('#save-ai').onclick=()=>{S.notes.push({id:nid(S.notes),title:'AI: '+$('#ai-in').value.slice(0,40),subject:'AI Assistant',body:lastAI});save();render();$('#save-ai').hidden=true};

// Focus timer
let left=1500,tm=null;const fmt=()=>`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;
$('#fs').onclick=()=>{if(tm){clearInterval(tm);tm=null;$('#fs').textContent='Resume';return}$('#fs').textContent='Pause';
 tm=setInterval(()=>{left--;$('#clock').textContent=fmt();document.title=fmt()+' · StudentNex AI';
  if(left<=0){clearInterval(tm);tm=null;left=1500;S.focus[today()]=(S.focus[today()]||0)+25;save();$('#fs').textContent='Start';$('#clock').textContent=fmt();document.title='StudentNex AI';renderFocus();renderDash();notify('Focus session complete','Take a 5 minute break.')}},1000)};
$('#fr').onclick=()=>{clearInterval(tm);tm=null;left=1500;$('#clock').textContent=fmt();$('#fs').textContent='Start'};

// Reminders
function notify(t,b){if('Notification'in window&&Notification.permission==='granted')new Notification(t,{body:b,icon:'icon.svg'})}
function remind(){S.assignments.filter(a=>!a.done&&a.due<=day(1)).forEach(a=>notify('Deadline: '+a.title,a.due<today()?'Overdue':'Due '+a.due))}
$('#notify').onclick=async()=>{if(!('Notification'in window))return alert('Notifications are not supported in this browser.');
 if(await Notification.requestPermission()==='granted'){remind();alert('Reminders enabled. You will get alerts for work due within a day whenever the app is open.')}else alert('Notifications are blocked. Enable them in browser site settings.')};
document.documentElement.dataset.theme=S.cfg.theme||'dark';
show(location.hash.slice(1)&&$('#v-'+location.hash.slice(1))?location.hash.slice(1):'dashboard');remind();setInterval(remind,36e5);
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
