(() => {
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motionOff=reduced.matches;
const projects=[
{id:'save',name:'S.A.V.E.',type:'Emergency routing',tech:'C++ / JavaScript / Dijkstra’s algorithm',title:'When every second matters.',description:'An emergency-routing simulation with three ambulance units, road closures, triage priorities, and rerouting for critical calls. Built with custom data structures rather than the C++ STL.',github:'https://github.com/shahmanavamit-lang/S.A.V.E.',live:'https://s-a-v-e-zeta.vercel.app/',word:'S.A.V.E.',label:'SMART AMBULANCE VECTORING ENGINE'},
{id:'rag',name:'RAG Citation System',type:'Grounded AI',tech:'Python / FAISS / BM25 / Streamlit',title:'An answer is only as good as its evidence.',description:'A document Q&A pipeline combining keyword and vector retrieval with claim-level citation checks. Designed to flag unsupported citations and decline questions the source cannot answer.',github:'https://github.com/shahmanavamit-lang/RAG-Citation-System',paper:'rag',word:'Show your work.',label:'DOCUMENT Q&A / CITATION VERIFICATION'},
{id:'mumbai',name:'Mumbai Pravaas',type:'Urban mobility',tech:'Python / Routing APIs / Multi-agent simulation',title:'A city in motion. A system that keeps up.',description:'A Mumbai fleet simulation combining traffic-aware routing, cooperative routing experiments, and wave-based vehicle deployment. The repository describes 50 vehicles with fuel levels, medical priorities, live positions, and route estimates. Routing integrates OSRM and TomTom, with a separate multi-agent routing module.',github:'https://github.com/shahmanavamit-lang/Mumbai_Pravaas',word:'Mumbai Pravaas.',label:'TRAFFIC-AWARE FLEET SIMULATION'},
{id:'parking',name:'AI Parking System',type:'Predictive decisions',tech:'Python / scikit-learn / FastAPI / Feature engineering',title:'Find a little space in the chaos.',description:'A parking-demand prototype combining learned predictions with explicit capacity rules. A FastAPI service applies time and weather features to a gradient-boosting model, then enforces overnight and lot-capacity rules.',limit:'Training uses synthetic campus-demand data. This is a prototype, not a field-validated parking deployment.',github:'https://github.com/shahmanavamit-lang/ai-parkingsystem',word:'Space to think.',label:'MACHINE LEARNING / PARKING DEMAND'},
{id:'expense',name:'HisaabAI',type:'Everyday data',tech:'Python / NumPy / pandas / Tkinter / Sockets',title:'Small expenses. A clearer bigger picture.',description:'A desktop application for recording expenses and making spending patterns easier to understand. Includes editable records, category and monthly reports, NumPy statistics, CSV export, and report sharing over a local network. The desktop interface is built in Tkinter.',github:'https://github.com/shahmanavamit-lang/smart-expense-analyzer',word:'HisaabAI.',label:'EXPENSE ANALYSIS / DESKTOP APPLICATION'},
{id:'interview',name:'Interview Forgery',type:'TCS hackathon finalist',tech:'Résumé skills / Local transcription / Targeted follow-ups',title:'A better interview starts with listening.',description:'A local mock-interview workflow that extracts résumé skills, transcribes question-and-answer turns, and suggests targeted follow-ups. Our team reached the top five finalists from 60 teams at the TCS Hackathon at SAKEC.',limit:'Prototype for consented mock interviews; authenticity detection remains unassessed.',github:'https://github.com/shahmanavamit-lang/interview-forgery',word:'Go one level deeper.',label:'TOP 5 / 60 TEAMS · TCS HACKATHON'}
];
const visuals={
save:'<div class="city-grid"></div><svg viewBox="0 0 500 300" aria-hidden="true"><path d="M60 260V160H190V70H350V130H450" fill="none" stroke="#b9d6ff" stroke-width="4" class="drive"/><circle cx="450" cy="130" r="23" fill="#d8f169"/><path d="M438 130h24M450 118v24" stroke="#2641b5" stroke-width="4"/><circle cx="60" cy="260" r="8" fill="white"/></svg>',
rag:'<div class="rag-stack" aria-hidden="true"><i>CLAIM FOUND<br>─────────<br>source [1]<br>source [2]<br>─────────</i><span class="verified">✓ evidence checked</span></div>',
mumbai:'<div class="city-buildings" aria-hidden="true">'+[90,155,120,200,135,175].map(h=>`<i style="--height:${h}px"></i>`).join('')+'</div>',
parking:'<div class="parking-lot" aria-hidden="true">'+Array.from({length:10},()=>'<i></i>').join('')+'</div>',
expense:'<div class="receipt" aria-hidden="true">HISAAB AI<b>little things.</b><span>record<i>+</i></span><span>understand<i>✓</i></span><span>plan ahead<i>∞</i></span></div>',
interview:'<div class="waveform" aria-hidden="true">'+Array.from({length:24},(_,i)=>`<i style="--height:${30+Math.sin(i/23*Math.PI)*150}px;--delay:${-i*.1}s"></i>`).join('')+'</div>'
};
let activeProject='save';
const index=$('#project-index');projects.forEach(p=>{const b=document.createElement('button');b.type='button';b.dataset.project=p.id;b.setAttribute('aria-pressed','false');b.innerHTML=`<span><strong>${p.name}</strong><small>${p.type}</small></span><b>+</b>`;b.addEventListener('click',()=>{location.hash='work/'+p.id;});index.append(b);});
function renderProject(id){const p=projects.find(p=>p.id===id)||projects[0];activeProject=p.id;$$('[data-project]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.project===p.id)));const stage=$('#project-stage');stage.innerHTML=`<div class="project-visual visual-${p.id}"><span class="visual-label">${p.label}</span>${visuals[p.id]}<span class="visual-word">${p.word}</span></div><article class="project-body"><div class="tech">${p.tech}</div><h3>${p.title}</h3><p>${p.description}</p>${p.limit?`<p class="project-limit">${p.limit}</p>`:''}<div class="project-actions"><a href="${p.github}" target="_blank" rel="noopener">View source code</a>${p.live?`<a href="${p.live}" target="_blank" rel="noopener">Open live prototype</a>`:''}${p.paper?'<button type="button" data-paper="rag">Read the research</button>':''}${p.id==='interview'?'<a href="#journey">The hackathon story</a>':''}</div></article>`;$$('[data-paper]',stage).forEach(b=>b.addEventListener('click',()=>openPaper(b.dataset.paper)));}
renderProject('save');
let currentScene='';
function route(){const [requested,detail]=(location.hash.slice(1)||'home').split('/');const name=['home','work','about','research','journey','contact'].includes(requested)?requested:'home';const changed=name!==currentScene;$$('.scene').forEach(s=>{const on=s.id===name;s.hidden=!on;s.classList.toggle('active',on);});$$('.dock a').forEach(a=>{if(a.dataset.scene===name)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});document.body.dataset.scene=name;if(name==='work')renderProject(detail||activeProject);if(changed){window.scrollTo({top:0,behavior:'instant'});currentScene=name;}if(name==='about'&&detail==='toolkit')requestAnimationFrame(()=>$('#toolkit').scrollIntoView({behavior:motionOff?'instant':'smooth',block:'start'}));if(name==='research'&&(detail==='rag'||detail==='ethics'))openPaper(detail);document.title=(name==='home'?'Manav Shah — Mindspace':`${({work:'Project Gallery',about:'Meet the Maker',research:'Reading Room',journey:'The Journey',contact:'Say Hello'})[name]} — Manav Shah`);}
window.addEventListener('hashchange',()=>route());route();
index.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();const buttons=$$('button',index),i=buttons.indexOf(document.activeElement);let n=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+buttons.length)%buttons.length;buttons[n].focus();buttons[n].click();});
function applyMotion(){document.body.classList.toggle('motion-off',motionOff);}
reduced.addEventListener('change',e=>{motionOff=e.matches;applyMotion();});applyMotion();
const room=$('.room');let maxZ=20;
$$('[data-drag]').forEach(object=>{
 let frame=0,point=null,rect=null;
 object.addEventListener('pointerenter',()=>{rect=object.getBoundingClientRect();});
 object.addEventListener('pointermove',e=>{
  if(motionOff||innerWidth<=760||e.pointerType==='touch'||e.buttons)return;
  point={x:e.clientX,y:e.clientY};
  if(frame)return;
  frame=requestAnimationFrame(()=>{frame=0;if(!point||!rect)return;
   object.style.setProperty('--tilt-x',((.5-(point.y-rect.top)/rect.height)*7)+'deg');
   object.style.setProperty('--tilt-y',(((point.x-rect.left)/rect.width-.5)*9)+'deg');
  });
 });
 const clear=()=>{cancelAnimationFrame(frame);frame=0;point=null;rect=null;object.style.setProperty('--tilt-x','0deg');object.style.setProperty('--tilt-y','0deg');};
 object.addEventListener('pointerleave',clear);object.addEventListener('pointerdown',clear);
 window.addEventListener('resize',clear,{passive:true});
});

$$('[data-drag]').forEach(obj=>{
 let state=null,suppressClick=false;
 obj.addEventListener('pointerdown',e=>{if(e.button!==0||e.pointerType==='touch'||innerWidth<=760)return;state={id:e.pointerId,startX:e.clientX,startY:e.clientY,x:parseFloat(obj.style.getPropertyValue('--drag-x'))||0,y:parseFloat(obj.style.getPropertyValue('--drag-y'))||0,moved:false};});
 obj.addEventListener('pointermove',e=>{if(!state||e.pointerId!==state.id)return;let dx=e.clientX-state.startX,dy=e.clientY-state.startY;if(!state.moved&&Math.hypot(dx,dy)>7){state.moved=true;obj.setPointerCapture(e.pointerId);obj.classList.add('is-dragging');obj.style.zIndex=++maxZ;}if(!state.moved)return;e.preventDefault();let x=Math.max(-innerWidth*.23,Math.min(innerWidth*.23,state.x+dx)),y=Math.max(-160,Math.min(160,state.y+dy));obj.style.setProperty('--drag-x',x+'px');obj.style.setProperty('--drag-y',y+'px');});
 const finish=e=>{if(!state)return;suppressClick=state.moved;obj.classList.remove('is-dragging');if(obj.hasPointerCapture(e.pointerId))obj.releasePointerCapture(e.pointerId);state=null;if(suppressClick)setTimeout(()=>suppressClick=false,350);};
 obj.addEventListener('pointerup',finish);obj.addEventListener('pointercancel',finish);obj.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();}},true);obj.addEventListener('dragstart',e=>e.preventDefault());
});
document.addEventListener('visibilitychange',()=>document.body.classList.toggle('page-inactive',document.hidden));
function openPaper(key){const p=window.MINDSPACE_PAPERS?.[key];if(!p)return;const d=$('#paper-dialog');$('#paper-content').innerHTML=`<div class="paper-meta">${p.kind} · ${p.date}<br>Shah Manav Amit</div><h2 id="paper-title">${p.title}</h2><div class="paper-actions"><a href="assets/papers/${p.file}.pdf" target="_blank" rel="noopener">Read the full PDF</a><a href="${p.doi}" target="_blank" rel="noopener">View DOI record</a></div>${p.content}`;if(!d.open)d.showModal();d.scrollTop=0;}
$$('[data-paper]').forEach(b=>b.addEventListener('click',()=>openPaper(b.dataset.paper)));
const certificate=$('#certificate-dialog');$$('[data-certificate]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();$('#certificate-title').textContent=a.dataset.title;$('#certificate-image').src=a.href;$('#certificate-image').alt=a.dataset.title;$('#certificate-original').href=a.href;certificate.showModal();}));
$$('[data-close-dialog]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));$$('dialog').forEach(d=>{d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();});d.addEventListener('close',()=>{if(location.hash.startsWith('#research/'))history.replaceState(null,'','#research');});});
$('#copy-email').addEventListener('click',async()=>{try{if(!navigator.clipboard)throw Error();await navigator.clipboard.writeText('shahmanavamit@gmail.com');$('#copy-status').textContent='Email copied. Over to you.';}catch{$('#copy-status').textContent='Select the email address to copy it, or click it to open your email app.';}});
})();
