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
function openPanel(html) {
  $('#detail').innerHTML = html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('button').focus();
}
function details(index) {
  const p = projects[index];
  openPanel(`<p class="mono">${p.category}</p><h2 id="title">${p.title}</h2>
    <p>${p.description}</p>
    ${stories[index] ? '<ol>'+stories[index][2].map(t=>'<li>'+t+'</li>').join('')+'</ol>' : ''}
    ${p.contribution ? '<h3>' + (index===6?'Scope':'My work') + '</h3><p>'+p.contribution+'</p>':''}
    <p class="mono">${p.tags.join(' · ')}</p>
    ${p.note?'<p><small>'+p.note+'</small></p>':''}
    ${p.url?'<a class="pill" href="'+p.url+'">Public code <i aria-hidden="true">→</i></a>':''}
    <button class="link" id="directory">All projects</button>`);
  $('#directory').onclick = directory;
}
function directory(){
  openPanel('<h2 id="title">All projects</h2><input id="search" aria-label="Search projects" type="search" placeholder="Search projects or tools…"><div id="results"></div>');
  const search=$('#search');
  function results(){
    const list=$('#results');
    list.replaceChildren();
    projects.forEach((p,i)=>{
      if(![p.title,p.description,p.category,...p.tags].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return;
      const row=button('#results','',()=>details(i));
      row.className='row';
      row.innerHTML='<span>'+p.title+'<small>'+p.category+'</small></span><i>→</i>';
    });
    if(!list.childElementCount)list.textContent='No matches. Try Python or traffic.';
  }
  search.oninput=results;
  results();
  search.focus({preventScroll:true});
}
$('#all').onclick = directory;
dialog.onclick = e => {
  const r = dialog.getBoundingClientRect();
  if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
};
function button(container, label, action) {
  const b = document.createElement('button');
  b.textContent = label;
  b.onclick = action;
  $(container).append(b);
  return b;
}
function select(section, index, sprite){
  document.querySelectorAll('#'+section+'Tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  const art = $('#'+section+' .model');
  art.dataset.sprite = sprite;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    art.animate([{opacity:0,transform:'translateY(12px) rotate(-4deg)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
}
let current=0;
function work(i){
  current = (i+picks.length)%picks.length;
  const [a,name,copy]=picks[current];
  select('work',current,a);
  $('#number').textContent='Selected work  /  0'+(current+1)+' — 04';
  const stage=$('#diorama'), id=agents[a][3], story=stories[id];
  stage.dataset.index=current;
  stage.dispatchEvent(new Event('changeScene'));
  $('#featured').innerHTML='<h2>'+name+'</h2><strong>'+story[0]+'</strong><p>'+story[1]+'</p><div class="tags">'+projects[id].tags.slice(0,3).map(t=>'<span>'+t+'</span>').join('')+'</div>';
  stage.querySelector('canvas').setAttribute('aria-label',copy+' Drag or use arrow keys to rotate the scene.');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    $('#featured').animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:380});
  $('#view').onclick=()=>details(agents[a][3]);
}
function crew(i){
  const [name,role,line,project]=agents[i];
  select('crew',i,i);
  $('#agent').innerHTML='<h3>'+name+'</h3><strong>'+role+' Agent</strong><p>'+line+'</p>';
  $('#related').innerHTML='Explore '+projects[project].title.split(' ')[0]+' <i>→</i>';
  $('#related').onclick=()=>details(project);
}
agents.forEach(([name,role],i)=>{
  const b=button('.team',name+' / '+role,()=>{crew(i); location.hash='crew'});
  b.setAttribute('aria-label','Meet '+name+' – '+role);
  const tab=button('#crewTabs',name,()=>crew(i));
  tab.innerHTML='<span class="mini" data-sprite="'+i+'"></span>'+name;
});
picks.forEach(([,name],i)=>button('#workTabs','0'+(i+1)+'  '+name,()=>work(i)));
$('.arrows button').onclick=()=>work(current-1);
$('.arrows button:nth-child(2)').onclick=()=>work(current+1);
work(0);
crew(0);
const header = $('header');
const sections = [...document.querySelectorAll('section')];
function updateHeader(){
  const edge = header.offsetHeight+3;
  const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const id = bottom ? 'about' : sections.filter(s=>s.getBoundingClientRect().top<=edge).pop()?.id || 'home';
  if(header.className===id) return;
  header.className=id;
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
}
addEventListener('scroll',updateHeader,{passive:true});
addEventListener('resize',updateHeader);
updateHeader();
const clock = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Amman'});
function tick(){$('time').textContent=clock.format(new Date())}
tick();
setInterval(tick,30000);
const nearWork=new IntersectionObserver(([e])=>{
 if(!e.isIntersecting)return;
 nearWork.disconnect();
 const script=document.createElement('script');
 script.src='stage.js';
 document.body.append(script);
},{rootMargin:'700px'});
nearWork.observe($('#work'));
