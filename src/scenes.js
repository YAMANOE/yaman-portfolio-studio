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
function bot(p,i,x,z){
 const c=[yellow,green,ivory,orange][i], body=group(p,x,.08,z);
 body.rotation.y=.35;
 for(const side of [-1,1]){
  box(body,black,.32*side,.19,0,.44,.34,.6,.12);
  box(body,c,.32*side,.21,.17,.48,.32,.54,.12);
  ball(body,steel,.68*side,.84,0,.22);
  box(body,c,.75*side,.63,.09,.38,.48,.42,.15);
  ball(body,black,.76*side,.37,.18,.18);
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
   ball(head,black,s*.42+.055,.04,1.02,.19);
  }
  if(i===1)box(head,ivory,s*.33,0,.77,.16,.48,.055,.026);
  if(i===3) for(const j of [-1,1])box(head,ivory,s*.43,j*.112,.78,.105,.37,.06).rotation.z=s*j*.8;
 }
 if(i===2){
  hoop(head,orange,0,0,.77,.53,.09);
  ball(head,0x30364c,0,0,.77,.45);ball(head,ivory,-.13,.19,1.12,.085);
 }else{
  disc(head,steel,0,.94,0,.04,.56);ball(head,c,0,1.24,0,.15);
 }
 return t=>head.rotation.z=.08*Math.sin(t*1.7)+.08;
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
  hoop(p,orange,1.16,1.57,.33,1.32,.065).rotation.z=.2;
  ball(globe,0x284f54,0,0,0,1.13);
  for(let j=0;j<8;j++)hoop(globe,green,0,0,0,1.135,.012).rotation.y=j*Math.PI/8;
  for(let j=-4;j<5;j++)hoop(globe,green,0,j*.23,0,Math.sqrt(1.29-(j*.23)**2),.012).rotation.x=Math.PI/2;
  const points=[];
  for(let j=0;j<7;j++){
   const v=new T.Vector3().setFromSphericalCoords(1.18,1.45+.57*Math.sin(j*4),j*.9);
   points.push(v);ball(globe,orange,...v.toArray(),.105);
  }
  points.forEach((v,j)=>{
   const u=points[(j+1)%points.length],mid=v.clone().add(u).normalize().multiplyScalar(1.92);
   mesh(globe,new T.TubeGeometry(new T.QuadraticBezierCurve3(v,mid,u),18,.023,6),ivory,0,0,0);
  });
  motions.push(t=>globe.rotation.y=t*.31);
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
let active,visible=false,paused=reduced.matches,drag=null,yaw=-.36,pitch=0,time=0,last=0,frame;
const cache=[],pause=host.querySelector('.pause');
function render(){
 if(!active)return;
 active.p.rotation.set(pitch,yaw+(paused||drag?0:Math.sin(time*.46)*.085),0);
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
 active.p.visible=true;reset();start();
}
function setPause(v){
 paused=v;pause.textContent=v?'Play':'Pause';start();
}
pause.onclick=()=>setPause(!paused);
reduced.addEventListener('change',e=>setPause(e.matches));
host.querySelector('.reset').onclick=reset;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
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
 const radius=Math.max(3.5,3.85*h/w);
 camera.top=radius;camera.bottom=-radius;camera.left=-radius*w/h;camera.right=-camera.left;
 camera.updateProjectionMatrix();render();
}).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(host);
host.addEventListener('changeScene',()=>show(+host.dataset.index));
canvas.onwebglcontextlost=()=>{host.classList.remove('ready');cancelAnimationFrame(frame)};
setPause(paused);
show(+host.dataset.index);
host.classList.add('ready');
