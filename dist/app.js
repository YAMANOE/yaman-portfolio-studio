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
    ${p.contribution ? '<h3>' + (index===6?'Scope':'My work') + '</h3><p>'+p.contribution+'</p>':''}
    <p class="mono">${p.tags.join(' · ')}</p>
    ${p.note?'<p><small>'+p.note+'</small></p>':''}
    ${p.url?'<a class="pill" href="'+p.url+'">Public code <i aria-hidden="true">→</i></a>':''}
    <button class="link" id="directory">All projects</button>`);
  $('#directory').onclick = directory;
}
function directory(){
  openPanel('<h2 id="title">All projects</h2>'+projects.map(p=>'<button class="row">'+p.title+' <span><i aria-hidden="true">→</i></span></button>').join(''));
  document.querySelectorAll('.row').forEach((b,i)=>b.onclick=()=>details(i));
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
  $('#featured').innerHTML='<h2>'+name+'</h2><p>'+copy+'</p>';
  $('#view').onclick=()=>details(agents[a][3]);
}
function crew(i){
  const [name,role,line,project]=agents[i];
  select('crew',i,i);
  $('#agent').innerHTML='<h3>'+name+'</h3><strong>'+role+' Agent</strong><p>'+line+'</p>';
  $('#related').onclick=()=>details(project);
}
agents.forEach(([name,role],i)=>{
  const b=button('.team',name+' / '+role,()=>{crew(i); location.hash='crew'});
  b.setAttribute('aria-label','Meet '+name+' – '+role);
  button('#crewTabs',name,()=>crew(i));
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
