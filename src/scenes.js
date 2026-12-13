import land from './land.json';
import {software} from './software.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const host=document.querySelector('#diorama'), canvas=host.querySelector('canvas');
const gpu=canvas.getContext('webgl2',{alpha:true,antialias:true});
const renderer=gpu ? new T.WebGLRenderer({canvas,context:gpu,alpha:true,antialias:true}) : software(canvas);
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(), camera=new T.OrthographicCamera(-4,4,4,-4,.1,80);
camera.position.set(0,6,12);
camera.lookAt(0,1.12,0);
const key=new T.DirectionalLight(0xfff1df,2.7);
key.position.set(-4,8,5);
key.castShadow=true;
Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:24});
key.shadow.mapSize.set(1024,1024);
key.shadow.normalBias=.018;
const rim=new T.DirectionalLight(0xffcd93,2.2);
rim.position.set(4,4,-5);
scene.add(key,rim,new T.HemisphereLight(0xfffaff,0xffd4a7,1.8));
const ivory=0xffeed2,black=0x201e21,orange=0xff5010,green=0x6fb591,yellow=0xffbb13,steel=0x635c57;
const materials=new Map(), geometries=new Map();
function geo(id,make){
 if(!geometries.has(id)) geometries.set(id,make());
 return geometries.get(id);
}
function place(parent,obj,x,y,z){
 parent.add(obj); obj.position.set(x,y,z);return obj;
}
function mesh(p,g,c,x,y,z){
 if(!materials.has(c)) materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.43,metalness:.09}));
 const m=place(p,new T.Mesh(g,materials.get(c)),x,y,z);
 m.castShadow=m.receiveShadow=true;
 return m;
}
function box(p,c,x,y,z,w,h,d,r=.045){
 return mesh(p,geo([w,h,d,r].join(),()=>new RoundedBoxGeometry(w,h,d,2,r)),c,x,y,z);
}
function ball(p,c,x,y,z,r){
 const m=mesh(p,geo('sphere',()=>new T.SphereGeometry(1,24,16)),c,x,y,z);
 m.scale.setScalar(r);return m;
}
function disc(p,c,x,y,z,r,h){
 return mesh(p,geo('disc'+r+':'+h,()=>new T.CylinderGeometry(r,r,h,28)),c,x,y,z);
}
function hoop(p,c,x,y,z,r,tube=.03){
 return mesh(p,geo('ring'+r+':'+tube,()=>new T.TorusGeometry(r,tube,8,44)),c,x,y,z);
}
function group(p,x=0,y=0,z=0){return place(p,new T.Group(),x,y,z)}
function label(parent,text,x,y,z,w,h){
 const el=document.createElement('canvas');el.width=512;el.height=128;
 const ctx=el.getContext('2d');ctx.font='bold 80px monospace';ctx.textAlign='center';ctx.fillStyle='#fff0d2';ctx.fillText(text,256,90);
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;
 return place(parent,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true})),x,y,z);
}
let aimX=0,aimY=0,tracking=false;
canvas.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch'||drag||paused)return;
 const r=canvas.getBoundingClientRect();
 aimX=(e.clientX-r.left)/r.width*2-1;aimY=(e.clientY-r.top)/r.height*2-1;
 tracking=true;
});
canvas.addEventListener('pointerleave',()=>tracking=false);
function bot(p,i,x,z){
 const hands=[],eyes=[];

 const c=[yellow,green,ivory,orange][i], body=group(p,x,.08,z);
 body.rotation.y=.43;
 disc(body,0xc2ae94,0,.014,0,.91,.02).scale.z=.68;
 for(const side of [-1,1]){
  box(body,black,.32*side,.19,0,.44,.34,.6,.12);
  box(body,c,.32*side,.21,.17,.48,.32,.54,.12);
  const arm=group(body,.68*side,.87,0); hands.push(arm);
  ball(arm,steel,0,0,0,.21);
  box(arm,c,side*.06,-.26,0,.34,.49,.38,.11);
  disc(arm,black,side*.06,-.49,0,.155,.12);
  const palm=group(arm,side*.06,-.64,.04);if(i===0&&side===1)palm.rotation.x=1.32;
  ball(palm,steel,0,0,0,.165);
  for(let k=-1;k<=1;k++)box(palm,black,k*.1,-.05,.12,.085,.21,.12,.035);
  if(i===0&&side===1){
   disc(palm,0x92502f,0,0,.07,.052,.64);
   hoop(palm,0xc0863b,0,.61,.07,.33,.055);
   hoop(palm,0x66371b,0,.61,.07,.39,.018);
  }
 }
 box(body,c,0,.74,0,1.2,.94,.85,.22);
 box(body,black,0,.78,.424,.65,.31,.04);
 label(body,['SCOUT','FLUX','LENS','BYTE'][i],0,.78,.45,.65,.2);
 const head=group(body,0,1.87,0);
 box(head,c,0,0,0,1.94,1.49,1.35,.33);
 box(head,black,0,0,.56,1.63,1.12,.39,.19);
 for(const s of [-1,1]){
  disc(head,steel,s*.97,0,0,.33,.17).rotation.z=Math.PI/2;
  if(i===0){
   hoop(head,steel,s*.42,.04,.81,.4,.08);
   ball(head,ivory,s*.42,.04,.78,.34);
   hoop(head,0xe1b775,s*.42,.04,.87,.4,.034);
   const pupil=group(head,s*.42,.04,1.046);eyes.push(pupil);
   ball(pupil,0x362623,0,0,0,.178);ball(pupil,ivory,-.055,.079,.135,.042);
  }
  if(i===1)eyes.push(box(head,ivory,s*.33,0,.77,.16,.48,.055,.026));
  disc(head,c,s*1.065,0,0,.225,.054).rotation.z=Math.PI/2;
  for(const j of [-1,1])ball(head,steel,s*.78,j*.53,.64,.043);
  if(i===3) for(const j of [-1,1])box(head,ivory,s*.43,j*.112,.78,.105,.37,.06).rotation.z=s*j*.8;
 }
 if(i===2){
  hoop(head,orange,0,0,.77,.53,.09);
  ball(head,0x30364c,0,0,.77,.45);ball(head,ivory,-.13,.19,1.12,.085);
 }else if(i===0){
  const cap=group(head,0,.71,0);
  cap.rotation.z=.11;
  ball(cap,0x815132,0,.02,-.04,.9).scale.set(1.13,.49,.95);
  ball(cap,0x53301f,0,0,.45,.88).scale.set(1,.074,.81);
  ball(cap,0x623923,0,.45,-.05,.098);
  for(let j=-1;j<2;j++)box(cap,0x452c20,j*.28,.12,.65,.04,.2,.04);
 }else{
  disc(head,steel,0,.94,0,.04,.56);ball(head,c,0,1.24,0,.15);
 }
 for(let k=-1;k<=1;k++)box(body,[orange,ivory,green][k+1],k*.16,.5,.43,.11,.06,.052);
 let dx=0,dy=0;
 return t=>{
  const follow=tracking&&!drag;
  if(!paused){
   dx+=((follow?aimX:.38+.35*Math.sin(t*1.22))-dx)*.18;
   dy+=((follow?aimY:.1+.21*Math.sin(t*1.65))-dy)*.18;
  }
  head.rotation.set(-.19+dy*.32,dx*.49,.035*Math.cos(t*1.5)-dx*.09);
  head.position.y=1.89+.028*Math.sin(t*2);
  eyes.forEach((eye,k)=>{
   eye.position.x=(k?1:-1)*(i===0?.42:.33)+dx*.086;
   eye.position.y=.04-dy*.085;
   eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(1.56*t)),280);
  });
  hands[0].rotation.x=-.22+.18*Math.sin(t*1.9);
  hands[1].rotation.x=i===0?-1.32-.2*Math.sin(t*1.17):-.65-.38*Math.cos(t*1.55);
  hands[1].rotation.z=.24+.14*Math.cos(t*.94);
 };
}
function make(i){
 const p=group(scene), motions=[];
 box(p,black,0,-.23,0,5.45,.46,4.55,.2);
 box(p,orange,0,-.18,0,5.48,.07,4.57,.03);
 box(p,ivory,0,.01,0,5.42,.15,4.53,.07);
 label(p,['01 / PULGA','02 / VOC-360','03 / TRAFFIC','04 / MOODLE'][i],0,-.31,2.284,1.62,.22);
 motions.push(bot(p,i,-1.34,-.7));
 if(i===0){
  const globe=group(p,1.16,1.57,.33);
  disc(p,steel,1.16,.19,.33,.85,.23);
  const gold=0xd29646;
  disc(p,gold,1.16,.31,.33,.74,.09);
  hoop(p,gold,1.16,1.57,.33,1.31,.042);
  hoop(p,steel,1.16,1.57,.33,1.36,.024);
  ball(globe,0x114449,0,0,0,1.13);
  const geoPoint=(x,y,r)=>new T.Vector3().setFromSphericalCoords(r,(90-y)*Math.PI/180,x*Math.PI/180);
  const vertices=[];
  for(const [x,y] of land){
   const v=geoPoint(x,y,1.141);
   const u=geoPoint(x+90,0,.026),w=v.clone().cross(u).normalize().multiplyScalar(.026);
   const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>v.clone().addScaledVector(u,a).addScaledVector(w,b));
   for(const k of [0,1,2,0,2,3])vertices.push(...corners[k].toArray());
  }
  const continents=new T.BufferGeometry();
  continents.setAttribute('position',new T.Float32BufferAttribute(vertices,3));continents.computeVertexNormals();
  mesh(globe,continents,0xffce82,0,0,0);
  const points=[[36,32],[2,49],[-74,41],[-46,-23],[18,-34],[77,28],[139,36],[103,1]].map(([x,y])=>geoPoint(x,y,1.17));
  points.forEach((v,j)=>{
   ball(globe,0xff4814,...v.toArray(),.079);
   const u=points[(j+1)%points.length],mid=v.clone().add(u).normalize().multiplyScalar(1.92);
   const curve=new T.QuadraticBezierCurve3(v,mid,u);
   mesh(globe,new T.TubeGeometry(curve,22,.014,6),ivory,0,0,0);
   const signal=ball(globe,0xffac16,0,0,0,.039);
   motions.push(t=>signal.position.copy(curve.getPoint((t*.34+j*.31)%1)));
  });
  motions.push(t=>globe.rotation.y=-.16+t*.15);
 }else if(i===1){
  box(p,orange,1.45,1.14,-.7,1.68,2.14,1.4,.2);
  box(p,black,1.45,1.27,.04,1.25,.8,.1);
  label(p,'VOC',1.45,1.3,.1,1,.35);
  box(p,steel,0,.4,1.15,4.9,.46,1.2);
  for(let j=-7;j<=7;j++)disc(p,black,j*.32,.62,1.15,.14,1.09).rotation.x=Math.PI/2;
  for(let j=0;j<4;j++){
   const letter=group(p,0,.84,1.15);
   box(letter,ivory,0,0,0,.92,.12,.67);
   for(let s of [-1,1])box(letter,orange,s*.22,.07,-.06,.53,.025,.035).rotation.y=s*.65;
   motions.push(t=>letter.position.x=(t*.8+j*1.14)%4.56-2.28);
  }
 }else if(i===2){
  box(p,black,0,.1,1.16,5.34,.06,1.67);
  for(let j=-5;j<=5;j++)box(p,ivory,j*.49,.14,1.16,.25,.02,.04);
  for(let j=0;j<3;j++){
   const h=[1.65,2.6,1.2][j],x=.12+j*.94;
   box(p,0xe3bf8d,x,h/2+.1,-.86,.88,h,1.73);
   for(let k=.5;k<h;k+=.48)for(let s of [-1,1])box(p,0x384347,x+s*.19,k,.02,.22,.25,.04);
   disc(p,steel,x,h+.27,-1,.24,.35);
  }
  for(let j=0;j<4;j++){
   const car=group(p,0,.32,j%2?.79:1.57);
   box(car,[orange,green,yellow,ivory][j],0,0,0,.85,.23,.46,.09);
   box(car,0x445462,0,.18,0,.48,.2,.4,.07);
   for(let x of [-.25,.25])disc(car,black,x,-.05,0,.12,.5).rotation.x=Math.PI/2;
   motions.push(t=>car.position.x=((t*1.2+Math.floor(j/2)*2.18)%4.36-2.18)*(j%2?1:-1));
  }
 }else{
  for(let j=0;j<3;j++){
   box(p,[orange,green,yellow][j],1,.26+j*.36,.1,2.21,.34,1.85,.09);
   box(p,ivory,1,.26+j*.36,.17,2.14,.21,1.82);
  }
  const screen=group(p,1,2.04,.08);
  box(screen,black,0,0,0,2.48,1.66,.23,.1);
  label(screen,'COURSE 01',0,.48,.13,1.8,.43);
  for(let j=0;j<3;j++){
   box(screen,steel,0,.12-j*.31,.13,1.9,.14,.04);
   const bar=box(screen,[green,yellow,orange][j],0,.12-j*.31,.16,1.9,.14,.04);
   motions.push(t=>{bar.scale.x=.62+.28*Math.sin(t+j);bar.position.x=.95*(bar.scale.x-1)});
  }
 }
 return {p,motions};
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let active,visible=false,paused=document.documentElement.classList.contains("still"),drag=null,yaw=-.36,pitch=0,time=.85,last=0,frame;
const cache=[],pause=host.querySelector('.pause');
let entrance=0,focus=0;
function render(){
 if(!active)return;
 const arrived=paused||drag?1:Math.min(1,(time-entrance)/1.04);
 const ease=1-(1-arrived)**3;
 const detail=host.dataset.solved==='true';
 const goal=detail?1:0;
 focus=paused?goal:focus+(goal-focus)*.14;
 active.p.rotation.set(pitch+.18*(1-ease)+.055*focus,yaw-.85*(1-ease)+focus*.28+(paused||drag?0:Math.sin(time*.46)*.06),0);
 camera.zoom=.82+.18*ease+.105*focus;
 camera.updateProjectionMatrix();
 active.motions.forEach(fn=>fn(time));
 renderer.render(scene,camera);
}
function loop(now){
 if(now-last>(gpu?32:62)){time+=Math.min((now-last)/1000,.11);last=now;render()}
 frame=requestAnimationFrame(loop);
}
function start(){
 cancelAnimationFrame(frame);
 render();
 if(visible&&!paused)frame=requestAnimationFrame(loop);
}
function reset(){yaw=-.36;pitch=0;render()}
function show(i){
 if(active)active.p.visible=false;
 active=cache[i]??=make(i);
 active.p.visible=true;
 entrance=host.dataset.solved==='true'?time-2:time;
 tracking=false;
 reset();start();
}
function setPause(v){
 paused=v;pause.textContent=v?'Play':'Pause';start();
}
pause.onclick=()=>setPause(!paused);
window.addEventListener('motion',e=>setPause(e.detail));
host.querySelector('.reset').onclick=()=>{entrance=time-2;reset()};
canvas.onpointerdown=e=>{entrance=time-2;canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
canvas.onpointermove=e=>{
 if(!drag)return;
 yaw=drag[2]+(e.clientX-drag[0])*.012;
 pitch=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.004,-.25,.52);render();
};
canvas.onlostpointercapture=()=>{drag=null};
canvas.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();yaw+=e.key==='ArrowLeft'?-.25:.25;render()}
 if(e.key==='Home')reset();
};
new ResizeObserver(()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 renderer.setSize(w,h,false);
 const radius=Math.max(3.65,3.9*h/w);
 camera.top=radius;camera.bottom=-radius;camera.left=-radius*w/h;camera.right=-camera.left;
 camera.updateProjectionMatrix();render();
}).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(host);
host.addEventListener('changeScene',()=>show(+host.dataset.index));
canvas.onwebglcontextlost=()=>{host.classList.remove('ready');cancelAnimationFrame(frame)};
setPause(paused);
show(+host.dataset.index);
host.classList.add('ready');
