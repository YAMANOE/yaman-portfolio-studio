'use strict';
const projects = [
  {title:'VOC-360',category:'CIVIC INTELLIGENCE',words:'LISTEN.\nUNDERSTAND.\nRESPOND.',description:'Civic intelligence for Jordanian ministries, connecting citizen complaints with Arabic language analysis and evidence-aware investigation.',contribution:'Built deep root-cause orchestration, custom agents, evidence checks, SOP retrieval integration, citizen survey workflows, and Arabic PDF reporting. Added server-side insight review and improved sector isolation.',tags:['Arabic NLP','Agents','React','FastAPI','PostgreSQL'],note:'Professional contribution · Source code is private.'},
  {title:'Pulga',category:'CRISIS INTELLIGENCE',words:'RESEARCH.\nREASON.\nRESPOND.',description:'A crisis intelligence workspace that brings multi-agent research, human judgment, and executive reporting together.',contribution:'Built the Agent Council swarm and database foundation. Redesigned bilingual interfaces and connected them to APIs. Added research-backed debate, human review, and executive reporting.',tags:['Multi-agent systems','Bilingual UI','API integration','Human review'],note:'Professional contribution · Source code is private.'},
  {title:'Traffic Intelligence',category:'GEOSPATIAL AI',words:'MAP.\nREASON.\nMOVE.',description:'A bilingual system for routing and corridor analysis over an OpenStreetMap road network, designed to help understand a road closure before it happens.',contribution:'Combined routing, corridor analysis, and Arabic street-name resolution with evidence checks, so answers remain grounded in available network data.',tags:['TypeScript','NestJS','PostGIS','pgRouting','Ollama'],note:'Private project · Bilingual geospatial reasoning.'},
  {title:'Aerial Traffic Analysis',category:'COMPUTER VISION',words:'DETECT.\nTRACK.\nUNDERSTAND.',description:'Turning drone footage into transport data through vehicle detection, multi-object tracking, and spatial analysis.',contribution:'Worked on tracking, zone occupancy, origin–destination flows, and vehicle speeds calibrated against ground truth.',tags:['Python','YOLO','Supervision','OpenCV'],note:'Project work · Computer vision for transport.'},
  {title:'AgriBot AI',category:'APPLIED MACHINE LEARNING',words:'SENSE.\nLEARN.\nGROW.',description:'Crop and fertilizer recommendations using IoT sensor data, designed for deployment on a Raspberry Pi.',contribution:'Graduation project bringing applied machine learning and on-device deployment into agricultural decision support.',tags:['Python','XGBoost','scikit-learn','Raspberry Pi'],note:'Graduation project · Applied machine learning.'},
  {title:'Moodle People & Enrolment',category:'PLATFORM ENGINEERING',words:'CONNECT.\nLEARN.\nPROGRESS.',description:'Bilingual people and enrolment management, with authorization-aware APIs and meaningful video-learning analytics.',contribution:'Built enrolment APIs, capability checks, cohort and role-preserving enrolment behavior, and bilingual management interfaces. Implemented idempotent video-event ingestion and watch-quality metrics.',tags:['Moodle','APIs','Authorization','Analytics','Bilingual UI'],note:'Professional contribution · Describes merged work only.'},
  {title:'TashreeatCom / RegTech',category:'LEGAL INTELLIGENCE',description:'Jordanian legislative intelligence: law search, bilingual assistance, obligation extraction, conflict analysis, and exploration of related legal concepts.',contribution:'The available report describes the RegTech V3 system rather than establishing individual authorship. The linked public repository represents the earlier RegTech version.',tags:['Next.js','FastAPI','PostgreSQL','Neo4j'],url:'https://github.com/YAMANOE/rag-tech',note:'System overview · Public code represents an earlier version.'},
  {title:'NextGen Recommender',category:'RECOMMENDATION SYSTEMS',description:'Hybrid retrieval using embeddings, metadata, and feedback, with a reason for each recommendation.',tags:['Embeddings','Hybrid retrieval','Recommendation'],url:'https://github.com/YAMANOE/recom_sys'},
  {title:'Intelligent Traffic Light',category:'SIMULATION & VISION',description:'A team project combining SUMO traffic simulation and YOLO computer vision for Wadi Saqra.',tags:['SUMO','YOLO','Traffic simulation'],note:'Team project.'},
  {title:'Government Control Tower',category:'AGENT SYSTEMS',description:'A team project bringing agents and human review into a government control tower workflow.',tags:['Agents','Human review'],note:'Team project · Knowledge and governance services remain planned.'},
  {title:'Toxic Text Classification',category:'NATURAL LANGUAGE PROCESSING',description:'A comparative study of bidirectional LSTM and LoRA-tuned DistilBERT, including per-class evaluation.',tags:['BiLSTM','DistilBERT','LoRA','Evaluation'],url:'https://github.com/YAMANOE/nlp_pro1'},
  {title:'Mini-RAG',category:'RETRIEVAL-AUGMENTED GENERATION',description:'A course-based learning project exploring retrieval-augmented generation.',tags:['RAG','Retrieval','Language models'],url:'https://github.com/YAMANOE/mini-rag-1',note:'Course-based learning project.'}
];

const $ = selector => document.querySelector(selector);
const agents = [
  ['BYTE', 'Code', 'I build APIs and test how they handle repeat requests.', 5],
  ['SCOUT', 'Research', 'I gather evidence and compare competing explanations.', 1],
  ['LENS', 'Vision', 'I track vehicles across frames and measure traffic flow.', 3],
  ['FLUX', 'Automation', 'I route incoming complaints through Arabic language analysis and review.', 0]
];
const picks = [
  [1, 'Pulga', 'An agent council that researches a crisis and puts competing views in front of a human reviewer.'],
  [3, 'VOC-360', 'From citizen complaints in Arabic to evidence that helps ministries investigate recurring problems.'],
  [2, 'Aerial Traffic', 'Turning drone footage into vehicle tracks, speeds and traffic flows.'],
  [0, 'Moodle', 'Managing enrolments and tracking video learning across a bilingual platform.']
];
const stories = {
  1: ['How can a team check conflicting accounts of a crisis?', 'I built the agent council and connected its research to a human review step.', ['Gather sources','Compare arguments','Review the report']],
  0: ['What connects recurring complaints from citizens?', 'I linked the agents investigating complaints to procedure retrieval and evidence checks.', ['Group complaints','Check procedures','Report in Arabic']],
  3: ['How do you measure traffic flow from a drone video?', 'I worked on tracking vehicles across zones and calibrating speed estimates against reference measurements.', ['Track vehicles','Count crossings','Calibrate speed']],
  5: ['How do you count learning activity when the same event arrives twice?', 'I built enrolment APIs and made video event processing safe to repeat without double counting.', ['Check access','Deduplicate events','Measure watch time']]
};
const dialog = $('dialog');
const slugs=projects.map(p=>p.title.toLowerCase().replace(/[^a-z0-9]+/g,'-'));
const featured=picks.map(p=>agents[p[0]][3]);
const order=[...featured,...projects.map((_,i)=>i).filter(i=>!featured.includes(i))];
const dest=id=>'#project/'+slugs[id];
const art=i=>'<span class="art art'+i+'"></span>';
const tags=p=>'<div class="tags">'+p.tags.map(tag=>'<span>'+tag+'</span>').join('')+'</div>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const root=document.documentElement;
function motion(stop){
 root.classList.toggle('still',stop);
 const title=stop?'Enable motion':'Pause motion';
 $('#motion').setAttribute('aria-label',title);
 $('#motion').title=title;
 window.dispatchEvent(new CustomEvent('motion',{detail:stop}));
}
motion(reduce.matches);
reduce.onchange=e=>motion(e.matches);
$('#motion').onclick=()=>motion(!root.classList.contains('still'));
function reveal(el){
 if(!root.classList.contains('still'))el.animate([{opacity:.15,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:400,easing:'cubic-bezier(.22,1,.36,1)'});
}
function mode(list){
 $('#cards').hidden=list;
 $('#archive').hidden=!list;
 $('#gallery').setAttribute('aria-pressed',!list);
 $('#list').setAttribute('aria-pressed',list);
 if(list)$('#search').focus({preventScroll:true});
 reveal(list?$('#archive'):$('#cards'));
}
$('#gallery').onclick=()=>mode(false);
$('#list').onclick=()=>mode(true);
$('#cards').innerHTML=featured.map((id,i)=>`<a class="card" href="${dest(id)}">
<div class="poster">${art(i)}<b>View project <i>→</i></b></div>
<div class="line"><div><small class="mono">0${i+1} / ${projects[id].category}</small><h3>${picks[i][1]}</h3></div><i>→</i></div></a>`).join('');
function search(){
 const q=$('#search').value.trim().toLowerCase();
 $('#results').innerHTML=order.filter(id=>{
  const p=projects[id];return [p.title,p.description,p.category,...p.tags].join(' ').toLowerCase().includes(q)
 }).map(id=>`<a href="${dest(id)}" class="row"><span>${projects[id].title}</span><small class="mono">${projects[id].category}</small><i>→</i></a>`).join('')||'<p>No matches. Try Python or traffic.</p>';
}
$('#search').oninput=search;search();
let activeCrew=0,activeProject=-1,loaded=false,origin=null;
function crew(i){
 activeCrew=i;
 const [name,role,line,id]=agents[i];
 $('#crew').dataset.agent=i;
 document.querySelectorAll('#crewTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('.crewStage .model').dataset.sprite=i;
 $('#agent').innerHTML=`<div class="mono">${role} agent　/　0${i+1}</div><h3>${name}</h3><p>${line}</p><a class="pill" href="${dest(id)}">Explore ${picks[featured.indexOf(id)][1]} <i>→</i></a>`;
 reveal($('#agent'));reveal($('.crewStage .model'));
}
agents.forEach(([name,role],i)=>{
 const a=document.createElement('a');
 a.className='pin p'+i;a.href='#crew';a.setAttribute('aria-label','Meet '+name+' – '+role);
 a.innerHTML='<span>'+name+' / '+role+'</span>';a.onclick=()=>crew(i);$('.team').append(a);
 const b=document.createElement('button');
 b.innerHTML='<span data-sprite="'+i+'" class="mini"></span>'+name;
 b.onclick=()=>crew(i);$('#crewTabs').append(b);
});
crew(0);
const stage=$('#diorama');
const chapters=[
 ['Check the story.', 'Two reports disagree about a road closure. SCOUT has a witness account and an older notice. What should happen before a briefing?', ['Compare both sources','Use the latest claim'],0,'The notice expired yesterday.','SCOUT flags the conflict for a human reviewer. I built the agent council and the review workflow in Pulga.'],
 ['Find the pattern.', 'Three complaints say “no water”, “weak pressure” and “my tap is dry”. FLUX needs to investigate. Where should it start?', ['Close duplicate reports','Group and keep the evidence'],1,'One issue. Three accounts.','FLUX keeps every report linked to the investigation. In VOC-360 I connected complaint analysis to procedures and evidence checks.'],
 ['Follow one car.', 'A yellow taxi appears in 18 frames as it crosses a junction. LENS needs to count vehicles. What counts as one crossing?', ['One tracked taxi','Each video frame'],0,'18 frames. One crossing.','LENS follows the same taxi through the junction. I worked on vehicle tracking, zone occupancy and speed calibration from aerial video.'],
 ['Count it once.', 'A student watches 30 seconds. Their connection drops and the same playback event arrives twice. What should BYTE record?', ['60 seconds','30 seconds'],1,'One event. One entry.','BYTE recognizes the repeated event. I implemented video tracking in Moodle so a retry would not inflate watch time.']
];
const answers=[];
let chapter=-1;
function sceneFor(i){
 stage.hidden=i<0;
 if(i<0)return;
 stage.dataset.index=i;
 stage.querySelector('.model').dataset.sprite=picks[i][0];
 if(!loaded){
  const script=document.createElement('script');script.src='stage.js';document.body.append(script);loaded=true;
 }
 stage.dispatchEvent(new Event('changeScene'));
}
function go(n){
 history.replaceState(history.state,'','#tour/'+(n+1));route();
}
function playChapter(i){
 chapter=i;
 const end=i===4;
 dialog.dataset.chapter=i;
 $('#stops').replaceChildren();
 ['Scout','Flux','Lens','Byte','Yaman'].forEach((name,k)=>{
  const b=document.createElement('button');
  b.textContent=name;b.onclick=()=>go(k);
  b.setAttribute('aria-current',k===i?'step':'false');
  if(answers[k]!=null)b.className='done';
  $('#stops').append(b);
 });
 $('#prev').disabled=i===0;
 $('#skip').textContent=end?'Replay':'Skip →';
 $('#skip').onclick=()=>{if(end)answers.length=0;go(end?0:i+1)};
 $('#advance').textContent=end?'View all work ↓':i===3?'Meet Yaman →':'Next →';
 $('#advance').onclick=()=>end?finish('work'):go(i+1);
 $('#body').replaceChildren();
 if(end){
  stage.hidden=true;
  $('#copyBlock').innerHTML='<div class="mono">Behind the crew / Amman, Jordan</div><h2 id="title">I’m Yaman.</h2><p>You’ve met the crew. I build the systems behind them, from Arabic language tools to traffic analysis.</p><div class="actions"><a class="pill" href="mailto:yamanobiedat5@gmail.com">Let’s talk →</a><a href="https://github.com/YAMANOE">GitHub <i>→</i></a></div>';
  $('#body').innerHTML='<img alt="ORQEN and the crew" src="assets/team.webp">';
 }else{
  const [title,brief,options,correct,result,why]=chapters[i];
  const [a,project]=picks[i];
  const answered=answers[i]!=null;
  $('#copyBlock').innerHTML=`<div class="mono">0${i+1} / ${agents[a][0]}　·　${project}</div>
  <h2 id="title" tabindex="-1">${answered?result:title}</h2>
  <p>${answered?why:brief}</p><div id="choices"></div>`;
  if(answered){
   $('#choices').innerHTML=`<strong>${answers[i]===correct?'Exactly.':'The better option here'}　/　${options[correct]}</strong><button id="retry">Try again</button><a class="pill" href="${dest(featured[i])}">See ${project} →</a>`;
   $('#retry').onclick=()=>{delete answers[i];playChapter(i)};
  }else options.forEach((option,j)=>{
   const b=document.createElement('button');
   b.textContent=option;
   b.onclick=()=>{answers[i]=j;playChapter(i);$('#advance').focus({preventScroll:true})};
   $('#choices').append(b);
  });
  stage.dataset.solved=String(answered);
  sceneFor(i);
 }
 dialog.scrollTop=0;
 if(!root.classList.contains('still')){
  $('article').animate([{opacity:0,transform:'translateX(24px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
 }
}
function finish(anchor){
 history.replaceState(null,'','#'+anchor);route();$('#'+anchor).scrollIntoView();
}
$('#exit').onclick=()=>finish('home');
$('#prev').onclick=()=>go(chapter-1);
dialog.addEventListener('keydown',e=>{
 if(chapter<0||e.target.tagName==='CANVAS'||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='ArrowRight'&&chapter<4)go(chapter+1);
 if(e.key==='ArrowLeft'&&chapter>0)go(chapter-1);
});

function route(){
 const touring=/^#tour[/][1-5]$/.test(location.hash);
 dialog.classList.toggle('tour',touring);
 $('.bar').hidden=touring;
 $('.tourBar').hidden=$('.tourFoot').hidden=!touring;
 if(touring){
  if(!dialog.open){origin=document.activeElement;dialog.showModal()}
  playChapter(Number(location.hash.at(-1))-1);return;
 }
 chapter=-1;
 const id=slugs.indexOf(location.hash.slice(9));
 if(!location.hash.startsWith('#project/')||id<0){
  if(dialog.open){dialog.close();origin?.focus({preventScroll:true});origin=null}
  return;
 }
 const p=projects[id],story=stories[id],i=featured.indexOf(id);
 activeProject=id;
 if(!dialog.open){origin=document.activeElement;dialog.showModal()}
 $('#copy').textContent='Copy link';
 $('#copyBlock').innerHTML=`<div class="mono">${p.category}</div><h2 id="title">${p.title}</h2>
 <p>${story?story[0]:p.description}</p>${tags(p)}`;
 stage.dataset.solved='false';
 sceneFor(i);
 const next=order[(order.indexOf(id)+1)%order.length];
 $('#body').innerHTML=`${story?'<ol>'+story[2].map(t=>'<li>'+t+'</li>').join('')+'</ol><p>'+p.description+'</p>':''}
 ${p.contribution?'<h3>'+(id===6?'Scope':'My contribution')+'</h3><p>'+p.contribution+'</p>':''}
 ${p.note?'<small>'+p.note+'</small>':''}
 ${p.url?'<a class="pill" href="'+p.url+'">View source <i>→</i></a>':''}
 <button class="more">Next　/　${projects[next].title} →</button>`;
 $('#next').onclick=$('.more').onclick=()=>{history.replaceState(history.state,'',dest(next));route()};
 dialog.scrollTop=0;$('#back').focus({preventScroll:true});reveal($('article'));
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#project/"],a[href^="#tour/"]');
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();if(a.hash==='#tour/1')answers.length=0;history.pushState({fromPortfolio:true},'',a.hash);route();
});
function back(){
 if(chapter>=0)finish('home');
 else if(history.state?.fromPortfolio)history.back();
 else{history.replaceState(null,'','#work');route();$('#work').scrollIntoView()}
}
$('#back').onclick=back;
dialog.oncancel=e=>{e.preventDefault();back()};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href);$('#copy').textContent='Copied ✓'}
 catch{window.prompt('Copy project link',location.href)}
};
addEventListener('hashchange',route);route();
const sections=[...document.querySelectorAll('section')];
function scrollState(){
 const y=$('header').offsetHeight+12;
 const id=scrollY+innerHeight>=root.scrollHeight-2?'about':sections.filter(s=>s.getBoundingClientRect().top<=y).pop()?.id||'home';
 $('header').className=id;
 $('#progress').style.transform='scaleX('+(scrollY/Math.max(1,root.scrollHeight-innerHeight))+')';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
}
addEventListener('scroll',scrollState,{passive:true});addEventListener('resize',scrollState);scrollState();
const clock=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Amman'});
function tick(){$('time').textContent=clock.format(new Date())}
tick();setInterval(tick,30000);
const follower=$('.follower');
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||root.classList.contains('still'))return;
 const x=e.clientX/innerWidth*2-1,y=e.clientY/innerHeight*2-1;
 $('.eyes').style.translate=x*12+'% '+y*14+'%';
 follower.style.translate=(e.clientX+16)+'px '+(e.clientY+14)+'px';
 follower.classList.toggle('show',!e.target.closest('button,a,input,dialog'));
});
document.documentElement.onpointerleave=()=>follower.classList.remove('show');
