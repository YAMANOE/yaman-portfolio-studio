import {chapters} from './chapters.js';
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
 return mesh(p,geo([w,h,d,r].join(),()=>!gpu&&r<.06?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,gpu?2:1,r)),c,x,y,z);
}
function ball(p,c,x,y,z,r){
 const m=mesh(p,geo('sphere',()=>new T.SphereGeometry(1,gpu?24:20,gpu?16:13)),c,x,y,z);
 m.scale.setScalar(r);return m;
}
function disc(p,c,x,y,z,r,h){
 return mesh(p,geo('disc'+r+':'+h,()=>new T.CylinderGeometry(r,r,h,28)),c,x,y,z);
}
function hoop(p,c,x,y,z,r,tube=.03){
 return mesh(p,geo('ring'+r+':'+tube,()=>new T.TorusGeometry(r,tube,gpu?8:6,gpu?44:32)),c,x,y,z);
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
 const hands=[],eyes=[],feet=[],chevrons=[];
 let cap,antenna,optic;

 const c=[yellow,green,ivory,orange][i], body=group(p,x,.08,z);
 body.rotation.y=.43;body.userData.hit='robot';
 const shadow=disc(p,0xc2ae94,x,.091,z,.91,.009);shadow.scale.z=.68;
 for(const side of [-1,1]){
  const foot=group(body,side*.32,.2,0);feet.push(foot);
  box(foot,black,0,-.01,0,.44,.34,.6,.12);
  box(foot,c,0,.01,.17,.48,.32,.54,.12);
  const arm=group(body,.68*side,.87,0); hands.push(arm);
  ball(arm,steel,0,0,0,.21);
  box(arm,c,side*.06,-.26,0,.34,.49,.38,.11);
  disc(arm,black,side*.06,-.49,0,.155,.12);
  const palm=group(arm,side*.06,-.64,.04);
  ball(palm,steel,0,0,0,.165);
  for(let k=-1;k<=1;k++)box(palm,black,k*.1,-.05,.12,.085,.21,.12,.035);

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
  if(i===3) for(const j of [-1,1]){
   const chevron=box(head,ivory,s*.43,j*.112,.78,.105,.37,.06);
   chevron.rotation.z=s*j*.8;chevrons.push({chevron,s,j});
  }
 }
 if(i===2){
  optic=group(head,0,0,.77);
  for(let j=0;j<4;j++)hoop(head,j%2?steel:black,0,0,.74+j*.125,.46,.075);
  hoop(optic,orange,0,0,0,.53,.09);
  hoop(optic,steel,0,0,.08,.432,.042);
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4;
   box(optic,ivory,.522*Math.cos(a),.522*Math.sin(a),.086,.08,.037,.02,.008).rotation.z=a;
  }
  ball(optic,0x263650,0,0,0,.437);
  ball(optic,0x171c2d,0,0,.16,.328);
  ball(optic,ivory,-.13,.19,.391,.085);
  ball(optic,0x87d1ee,.182,-.12,.404,.041);
 }else if(i===0){
  cap=group(head,0,.71,0);
  cap.rotation.z=.11;
  ball(cap,0x815132,0,.02,-.04,.9).scale.set(1.13,.49,.95);
  ball(cap,0x53301f,0,0,.45,.88).scale.set(1,.074,.81);
  ball(cap,0x623923,0,.45,-.05,.098);
  for(let j=-1;j<2;j++)box(cap,0x452c20,j*.28,.12,.65,.04,.2,.04);
 }else{
  antenna=group(head,0,.73,0);
  disc(antenna,steel,0,.22,0,.04,.54);ball(antenna,c,0,.51,0,.15);
  if(i===1)for(let j=0;j<3;j++)hoop(antenna,steel,0,.1+j*.12,0,.08,.023).rotation.x=1.57;
 }
 for(let k=-1;k<=1;k++)box(body,[orange,ivory,green][k+1],k*.16,.5,.43,.11,.06,.052);

 let dx=0,dy=0;
 const right=hands[1],left=hands[0];
 return (t,g)=>{
  const {reach,lift,press,scan,taxi,u,returning,secondary,third}=g;
  const weight=g.special,phase=Math.sin(2*Math.PI*u);
  const jump=i===3?third*(.14+.5*Math.abs(Math.sin(u*2*Math.PI))):0;
  const follow=tracking&&!drag&&!(i===0&&(reach>.15||lift>.2))&&weight<.1;
  const tx=[.67-.25*lift, .34+scan*.6, (taxi+1.26)*.42-.34, .3+.43*press][i];
  const ty=[.28-lift*.72,.54+scan*.28,.86,.38+press*.58][i];
  if(!paused||sequence){
   const target=(i===0?g.orbitX*.7:0)*secondary+(i===2?-.6:0)*third;
   dx+=((follow?aimX:(tx+.12*Math.sin(t*1.22))*(1-weight)+target)-dx)*.23;
   dy+=((follow?aimY:ty*(1-weight)+.12*Math.sin(t*1.65)+[.32*third-.47*secondary,-.32*secondary,.24*secondary-.5*third,.41*secondary][i])-dy)*.23;
  }
  body.position.x=x+(i===0?.26*reach:i===1?.08*scan:0);
  body.position.z=z+(i===0?.44*reach:i===3?.16*press:.04);
  body.position.y=.08+(i===0?.15*reach+.064*returning:0)+jump;
  body.rotation.z=.025*Math.sin(t*1.84+i)+phase*third*.1;
  feet.forEach((foot,k)=>{foot.rotation.x=-jump*.72;foot.rotation.z=(k?1:-1)*jump*.45});
  shadow.scale.set(1-jump*.36,1,.68-jump*.2);
  body.rotation.y=i===2?.4+dx*.32:i===0?.45+.07*reach:.43;
  head.rotation.set(-.18+dy*.5,dx*.52,.06*Math.cos(t*1.5)-dx*.11-(i===0?.18*lift:0));
  head.position.y=1.89+.044*Math.sin(t*2+i)-(i===3?.13*press:0);
  eyes.forEach((eye,k)=>{
   eye.position.x=(k?1:-1)*(i===0?.42:.33)+dx*.093;
   eye.position.y=.04-dy*.105;
   eye.scale.y=1-.94*Math.pow(Math.max(0,Math.cos(1.56*t+i)),280);
  });
  left.rotation.z=0;left.scale.y=right.scale.y=1;
  if(antenna)antenna.rotation.z=.13*Math.sin(t*3.1)+.38*weight*Math.sin(u*17);
  left.rotation.x=-.33+.2*Math.sin(t*1.9);
  right.rotation.x=-.54-.24*Math.cos(t*1.55);
  right.rotation.z=.17+.16*Math.cos(t*.94);
  if(i===0){
   // Swing the forearm up under the left edge of the sphere.
   right.rotation.x=-.58-1.2*reach-.47*lift-.5*returning;
   right.rotation.z=.26-.25*reach;
   right.scale.y=1+.55*reach;
   left.rotation.z=-.19-.88*lift-.5*returning;
   // The cap pivots at the brim as SCOUT bows and salutes.
   cap.position.y=.71+third*(.34+.07*phase);
   cap.rotation.x=-.48*third;cap.rotation.z=.11-.19*third;
   head.rotation.x+=.32*third;
   right.rotation.z+=2.62*third+1.08*secondary;
   right.rotation.x+=.54*third-.9*secondary;
   right.scale.y+=third*1.35;
   left.rotation.z-=.84*secondary;
  }else if(i===1){
   left.rotation.x=-.3-.96*scan;right.rotation.x=-.68-.92*scan;
   right.rotation.z=.68-.9*scan;right.scale.y=1+.46*scan;
   left.rotation.z=-third*(2.12+.55*Math.sin(u*24));
   left.rotation.x*=1-third;
   head.rotation.z-=third*.24;
   right.rotation.z+=secondary*1.44;
   right.rotation.x-=secondary*.53;
  }else if(i===2){
   right.rotation.x=-1.46+.24*dx;right.rotation.z=.58+dx*.55;
   left.rotation.z=-.2-.33*Math.sin(t*2.2);
   optic.position.z=1.11+.47*third+.13*secondary+.025*Math.cos(t*2);
   optic.rotation.z=third*3.14+secondary*.8+dx*.25;
   optic.scale.setScalar(1+.2*third);
   body.rotation.y-=third*.33; head.rotation.y+=third*.19;
   left.rotation.z-=third*1.08;right.rotation.z+=third*.49;
  }else{
   right.rotation.x=-1.6+.57*press;right.rotation.z=-.74;
   right.scale.y=1.19+.19*press;
   left.rotation.x=-.38-.71*returning;
   left.rotation.z=-.33-1.3*returning-1.83*third;
   right.rotation.z+=2.93*third;
   right.rotation.x+=1.48*third;left.rotation.x+=.3*third;
   right.rotation.x+=secondary*.45*Math.sin(u*25);
   left.rotation.x-=secondary*(.72+.46*Math.sin(u*25));
   chevrons.forEach(({chevron,s,j})=>{
    chevron.rotation.z=s*j*.8*(1-2*third);
    chevron.position.x=s*(.43+.085*secondary*Math.cos(u*21));
   });
  }
 };
}
function make(i){
 const p=group(scene), motions=[],data={p,motions};
 box(p,black,0,-.23,0,5.45,.46,4.55,.2);
 box(p,orange,0,-.18,0,5.48,.07,4.57,.03);
 box(p,ivory,0,.01,0,5.42,.15,4.53,.07);
 label(p,['01 / PULGA','02 / VOC-360','03 / TRAFFIC','04 / MOODLE'][i],0,-.31,2.284,1.62,.22);
 const actor=group(p),bay=group(p);
 Object.assign(data,{actor,bay});
 motions.push(bot(actor,i,-1.34,-.7));
 const start=p.children.length;
 if(i===0){
  const globe=group(p,1.16,1.57,.33);globe.userData.hit='globe';data.globe=globe;
  disc(p,steel,1.16,.19,.33,.85,.23);
  const gold=0xd29646;
  disc(p,gold,1.16,.31,.33,.74,.09);
  const baseRing=hoop(p,gold,1.16,.38,.33,1.12,.042);
  baseRing.rotation.x=Math.PI/2;
  const orbit=group(p,1.16,.42,.33);
  for(let j=0;j<8;j++){
   const a=j*Math.PI*.25;
   ball(orbit,j%2?orange:yellow,1.12*Math.cos(a),0,1.12*Math.sin(a),.06);
  }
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
  const points=cities.map(([,x,y])=>geoPoint(x,y,1.17));data.points=points;data.pins=[];
  points.forEach((v,j)=>{
   const pin=ball(globe,0xff4814,...v.toArray(),.078);
   data.pins.push(pin);pin.userData.hit='city';pin.userData.id=j;
   const u=points[(j+1)%points.length],mid=v.clone().add(u).normalize().multiplyScalar(1.92);
   const curve=new T.QuadraticBezierCurve3(v,mid,u);
   mesh(globe,new T.TubeGeometry(curve,gpu?22:14,.016,gpu?6:4),ivory,0,0,0);
   const signal=ball(globe,0xffac16,0,0,0,.039);
   motions.push(t=>signal.position.copy(curve.getPoint((t*.34+j*.31)%1)));
  });
  const satellite=group(p),beacon=group(globe);
  box(satellite,ivory,0,0,0,.32,.31,.29,.065);
  for(const sign of [-1,1]){
   box(satellite,steel,sign*.31,0,0,.36,.065,.06);
   for(let k=0;k<3;k++)box(satellite,0x215481,sign*(.31+k*.143),0,0,.13,.33,.085,.017);
  }
  ball(satellite,yellow,0,.19,0,.085);
  const pinHalo=hoop(beacon,yellow,0,0,.015,.166,.026);
  const target=new T.Quaternion(),inv=new T.Quaternion(),tilt=new T.Quaternion();
  const xAxis=new T.Vector3(1,0,0),yAxis=new T.Vector3(0,1,0);
  motions.push((t,g)=>{
   const {spin,lift,returning,u,secondary}=g;
   globe.position.y=1.57+lift*.88+returning*.12+secondary*.16;
   globe.position.x=1.16+lift*.13;
   baseRing.scale.setScalar(1+.19*lift);
   orbit.rotation.y=t+spin*6;
   orbit.scale.setScalar(1+.19*lift);
   satellite.visible=secondary>.025;
   const angle=g.u*2*Math.PI-.81;
   satellite.position.set(1.17+1.49*Math.cos(angle),2.37+.66*Math.sin(angle),.33+1.44*Math.sin(angle));
   satellite.rotation.set(.27,angle*.65,.4*Math.cos(angle));satellite.scale.setScalar(secondary);
   // A city selection stops the idle spin and faces its actual geographic location toward the camera.
   if(!freeGlobe){
    if(chosen>=0&&sequence){
     const [,lon,lat]=cities[chosen];
     target.copy(p.getWorldQuaternion(inv).invert()).multiply(camera.quaternion)
      .multiply(tilt.setFromAxisAngle(xAxis,T.MathUtils.degToRad(lat)))
      .multiply(tilt.setFromAxisAngle(yAxis,T.MathUtils.degToRad(-lon)));
     globe.quaternion.copy(fromGlobe);
     if(robotTap)globe.rotateY(smooth(.07,.47,u)*Math.PI*2);
     globe.quaternion.slerp(target,smooth(robotTap?.39:0,robotTap?.75:.38,u));
    }else globe.rotation.set(.04,-.22+spin*2*Math.PI+.35*Math.sin(t*.49),.1+.36*lift);
   }
   beacon.visible=chosen>=0;
   if(chosen>=0){
    beacon.position.copy(points[chosen]);
    beacon.quaternion.setFromUnitVectors(forward,points[chosen].clone().normalize());
    pinHalo.scale.setScalar(1+.27*Math.sin(t*5));
   }
   data.pins.forEach((pin,j)=>pin.scale.setScalar(j===chosen?.108:.079));
  });
 }else if(i===1){
  box(p,orange,1.45,1.14,-.7,1.68,2.14,1.4,.2).userData.hit='inbox';
  data.letters=[];
  box(p,black,1.45,1.27,.04,1.25,.8,.1);
  label(p,'VOC',1.45,1.3,.1,1,.35);
  box(p,steel,0,.4,1.15,4.9,.46,1.2);
  for(let j=-7;j<=7;j++)disc(p,black,j*.32,.62,1.15,.14,1.09).rotation.x=Math.PI/2;

  const lamp=ball(p,green,1.42,2.28,-.66,.13);
  const gate=group(p,-.27,.72,1.15);
  for(let side of [-1,1])box(gate,steel,0,.27,.6*side,.12,.65,.12);
  box(gate,green,0,.62,0,.2,.13,1.32);
  const laser=box(gate,green,0,.34,0,.054,.043,1.05);
  motions.push((t,{scan,u})=>{
   laser.position.y=.34+.19*Math.cos(u*27);
   lamp.scale.setScalar(.13+.095*scan);
  });
  for(let j=0;j<3;j++){
   const letter=group(p,0,.84,1.15);
   data.letters.push(letter);letter.userData.hit='letter';letter.userData.id=j;
   box(letter,ivory,0,0,0,.92,.12,.67);
   for(let s of [-1,1])box(letter,orange,s*.22,.07,-.06,.53,.025,.035).rotation.y=s*.65;
   box(letter,[green,orange,yellow][j],0,.08,.075,.15,.04,.12);
   motions.push((t,g)=>{
    const phase=(g.conveyor+j/3)%1;
    if(sequence&&chosen===j&&g.u<.84){
     const fly=smooth(0,.36,g.u),send=smooth(.56,.84,g.u);
     const start=mailStart;
     letter.position.set(start.x+(.65-start.x)*fly+.8*send,start.y+(2.08-start.y)*fly+.47*Math.sin(fly*Math.PI)-.8*send,start.z+(1.33-start.z)*fly-1.28*send);
     letter.rotation.set(.97*fly*(1-send),.2*Math.sin(g.u*8),.09*fly);
     letter.scale.setScalar(Math.max(.001,(1+.52*fly)*(1-send)));
     return;
    }
    const lift=smooth(.75,.91,phase),enter=smooth(.89,1,phase);
    letter.position.set(-2.08+Math.min(1,phase/.75)*3.54,.84+.42*lift+.38*Math.sin(lift*Math.PI),1.15-1.1*enter);
    letter.rotation.set(lift*(1-enter)*.62,0,0);
    letter.scale.setScalar(Math.max(.001,smooth(0,.055,phase)*(1-enter*.99)*(sequence&&chosen===j?smooth(.84,.95,g.u):1)));
   });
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
  const reticle=group(p,0,.68,1.55);
  data.cars=[];
  const sweep=box(p,0x2cdada,0,.157,1.14,.072,.015,1.61);
  const badge=group(p,.62,1.08,1.58);
  box(badge,black,0,0,0,.82,.54,.11,.08);
  box(badge,green,-.1,-.04,.059,.096,.23,.027).rotation.z=.77;
  box(badge,green,.078,.017,.059,.093,.4,.027).rotation.z=-.74;
  for(const a of [-1,1])for(const b of [-1,1]){
   box(reticle,orange,.52*a,0,.29*b,.09,.065,.22);
   box(reticle,orange,.436*a,0,.36*b,.23,.065,.084);
  }
  const line=box(p,yellow,.62,.151,1.57,.07,.015,.72);
  Object.assign(data,{badge,reticle,line,sweep});
  motions.push((t,g)=>{
   const target=sequence?chosen:2;
   const x=carAt(target,g.road);
   reticle.position.set(x,.71+.04*Math.sin(t*5),target%2?.79:1.57);
   badge.visible=sequence&&g.u>.52;badge.position.set(x,1.16+.08*Math.sin(t*4),reticle.position.z);
   badge.scale.setScalar(smooth(.52,.65,g.u));badge.rotation.y=.28;
   sweep.visible=sequence&&g.u<.6;sweep.position.x=-2.6+5.2*smooth(0,.58,g.u);
   reticle.scale.setScalar(1+.11*Math.cos(t*4));
   line.scale.x=1+2*Math.exp(-16*(g.taxi-.62)**2);line.position.z=reticle.position.z;
  });
  for(let j=0;j<4;j++){
   const car=group(p,0,.32,j%2?.79:1.57);data.cars.push(car);car.userData.hit='car';car.userData.id=j;
   box(car,[orange,green,yellow,ivory][j],0,0,0,.85,.23,.46,.09);
   box(car,0x445462,0,.18,0,.48,.2,.4,.07);
   for(let x of [-.25,.25])disc(car,black,x,-.05,0,.12,.5).rotation.x=Math.PI/2;
   motions.push((t,g)=>{
    car.position.x=carAt(j,g.road);
   });
  }
 }else{
  for(let j=0;j<3;j++){
   box(p,[orange,green,yellow][j],1,.26+j*.36,.1,2.21,.34,1.85,.09);
   box(p,ivory,1,.26+j*.36,.17,2.14,.21,1.82);
  }
  const screen=group(p,1,2.04,.08);
  box(screen,black,0,0,0,2.48,1.66,.23,.1);
  label(screen,'WATCH',-.23,.5,.13,1.02,.36);
  const led=ball(screen,green,-.91,.49,.14,.08);
  box(p,black,-.89,.24,.7,1.04,.32,.84,.12);
  const button=box(p,orange,-.89,.54,.7,.83,.32,.67,.09);
  data.key=button;button.userData.hit='key';screen.userData.hit='screen';
  const stack=group(p,0,0,1.54);stack.userData.hit='tile';
  const timecode=group(screen,.38,.5,.185);
  const digits=['1111001','1111110'];
  digits.forEach((bits,k)=>{
   for(let n=0;n<7;n++)if(bits[n]==='1'){
    const x=[0,1,1,0,-1,-1,0][n],y=[2,1,-1,-2,-1,1,0][n];
    box(timecode,green,k*.32+x*.096,y*.098,0,x?.04:.18,x?.16:.04,.04,.012);
   }
  });
  const sparks=Array.from({length:14},(_,n)=>{
   const m=box(p,[green,orange,yellow][n%3],0,0,0,.076,.14,.055,.014);
   return m;
  });
  motions.push((t,g)=>{
   timecode.visible=sequence&&g.u>.46;
   timecode.scale.setScalar(.05+smooth(.46,.54,g.u));
   sparks.forEach((m,n)=>{
    const f=T.MathUtils.clamp((g.u-.54-(n%4)*.022)*2.78,0,1),a=n*2.4;
    m.visible=sequence&&f>0&&f<1;
    m.position.set(-1.12+1.52*f*Math.cos(a),1.7+5.8*f*(1-f)+.72*Math.sin(a)*f,1.06+1.4*f*Math.sin(a));
    m.rotation.set(7*f,a,11*f);m.scale.setScalar(1-f*f);
   });
  });
  for(let j=0;j<2;j++){
   const tile=group(stack);
   box(tile,j===0?green:orange,0,0,0,.85,.21,.61,.07);
   for(let side of [-1,1])box(tile,ivory,side*.09,.106,0,.09,.02,.29);
   motions.push((t,g)=>{
    const merge=smooth(.3,.68,g.u),appear=smooth(.01,.18,g.u),leave=smooth(.87,1,g.u);
    tile.userData.id=j;tile.userData.hit="tile";tile.position.set(.89+(j?1:-1.6)*(1-merge),.235+Math.sin(merge*Math.PI)*(j?.64:.16),0);
    const delivery=host.dataset.position!==undefined&&j?smooth(.18,.82,Number(host.dataset.position)):1;
    tile.scale.setScalar(.001+appear*(1-leave)*(j?1-merge:1)*delivery);
   });
  }
  motions.push((t,g)=>{
   led.scale.setScalar(.073+.062*g.returning);
   button.position.y=.54-.14*g.press;
  });
  for(let j=0;j<3;j++){
   box(screen,steel,0,.12-j*.31,.13,1.9,.14,.04);
   const bar=box(screen,[green,yellow,orange][j],0,.12-j*.31,.16,1.9,.14,.04);
   motions.push((t,g)=>{bar.scale.x=.16+.72*smooth(.19+j*.09,.71+j*.08,g.u);bar.position.x=.95*(bar.scale.x-1)});
  }
 }
 for(const part of p.children.slice(start))bay.add(part);
 return data;
}

const smooth=(a,b,u)=>{
 const k=T.MathUtils.clamp((u-a)/(b-a),0,1);
 return k*k*(3-2*k);
};

const cities=[['Amman',35.91,31.95],['Paris',2.35,48.86],['New York',-74.01,40.71],['São Paulo',-46.63,-23.55],['Cape Town',18.42,-33.93],['Delhi',77.21,28.61],['Tokyo',139.69,35.68],['Singapore',103.82,1.35]];
const forward=new T.Vector3(0,0,1),fromGlobe=new T.Quaternion(),mailStart=new T.Vector3();
const ray=new T.Raycaster(),pointer=new T.Vector2();
const wrap=(x,max)=>((x%max)+max)%max;
function carAt(id,distance){
 return (wrap(distance+(id<2?2.18:0),4.36)-2.18)*(id%2?1:-1);
}
function action(u){
 const arc=(a,b)=>{const x=T.MathUtils.clamp((u-a)/(b-a),0,1);return 4*x*(1-x)};
 const beat=(a,b,c,d)=>smooth(a,b,u)*(1-smooth(c,d,u));
 const spin=smooth(.16,.71,u);
 let road=u*4.36;
 if(sequence&&index===2){
  // Bring the selected vehicle to the crossing and hold the tracking ID.
  const end=2.18+(chosen%2?.62:-.62)-(chosen<2?2.18:0);
  road=roadStart+wrap(end-roadStart,4.36)*smooth(0,.52,u);
 }
 const secondary=sequence?[
  beat(.21,.44,.78,.92),beat(.07,.3,.48,.69),beat(.35,.48,.63,.74),beat(.05,.17,.36,.53)
 ][index]:0;
 const third=sequence?[
  beat(.71,.83,.91,1),beat(.57,.69,.91,1),beat(.01,.19,.39,.61),beat(.48,.63,.88,1)
 ][index]:.6*beat(.74,.84,.92,1);
 const tossing=!sequence||robotTap;
 return {u,spin,road,taxi:carAt(index===2&&sequence?chosen:2,road),
  lift:tossing?arc(sequence?.08:.17,sequence?.48:.68):0,
  reach:tossing?smooth(.02,.14,u)*(1-smooth(.18,.32,u))+.69*arc(.46,.64):0,
  returning:arc(.5,.71),scan:.5-.5*Math.cos(u*6*Math.PI),
  press:smooth(.07,.24,u)*(1-smooth(.33,.45,u)),
  conveyor:u+.079*Math.sin(Math.PI*2*u),secondary,third,special:Math.max(secondary,third),
  orbitX:Math.cos(u*Math.PI*2-.81)};
}
let active,index=0,visible=false,paused=document.documentElement.classList.contains("still"),drag=null,yaw=-.36,pitch=0,time=.85,last=0,frame;
const cache=[],pause=host.querySelector('.pause'),indicator=host.querySelector('.beacon'),caption=host.querySelector('.caption');
let entrance=0,focus=0,startTime=0,scrub=0,cycle=4.2,advanced=false;
let sequence=false,chosen=-1,robotTap=false,freeGlobe=false,roadStart=0,lastPose=null,reported=false,keyboardPick=0;
const idleLengths=[6.8,6.4,5.65,5.35],actionLengths=[3.35,2.92,2.55,2.66];
const labels=[
 ['SCOUT','Comparing reports'],['FLUX','Reading the letter'],['LENS','Locking on'],['BYTE','Checking the retry']
];
const mail=['المي مقطوعة','الضغط ضعيف','الحنفية ناشفة'];
const cars=['Orange car','Green car','Yellow taxi','White car'];

function subject(){
 if(index===0)return cities[chosen][0];
 if(index===1)return mail[chosen];
 if(index===2)return cars[chosen];
 return 'Playback event';
}
function status(done){
 const details=[subject(),done?['Sources checked','Water supply','1 crossing','30 s counted'][index]:labels[index][1]];
 caption.replaceChildren();
 for(const part of details){
  const b=document.createElement('bdi');b.textContent=part;caption.append(b);
 }
 caption.hidden=false;
}
function placeDot(){
 let obj;
 if(index===0)obj=active.pins[chosen<0?0:chosen];
 if(index===1)obj=active.letters[chosen<0?1:chosen];
 if(index===2)obj=active.cars[chosen<0?2:chosen];
 if(index===3)obj=active.key;
 const pos=obj.getWorldPosition(new T.Vector3());
 if(index===0){
  const facing=pos.clone().sub(active.globe.getWorldPosition(new T.Vector3())).normalize();
  if(facing.dot(camera.getWorldDirection(new T.Vector3()))>-.14){indicator.hidden=true;return}
 }
 if(index!==0)pos.y+=index===2?.28:.18;
 pos.project(camera);
 indicator.hidden=!!drag||((sequence&&index!==0)||obj.scale.x<.04);
 indicator.style.left=(pos.x+1)*50+'%';
 indicator.style.top=(1-pos.y)*50+'%';
}
function readFrame(s){
 if(!active.reader)active.reader=chapters(index,active,{box,disc,group,ball,hoop,label,bot,smooth,orange,ivory,black,green,yellow,steel});
 sequence=true;reported=true;robotTap=index===0;chosen=[0,1,2,0][index];
 const u=[.04+.76*smooth(0,.45,s),.045+.59*smooth(0,.59,s),.06+.63*smooth(.18,2.12,s),
  .16+.13*smooth(0,1,s)+.54*smooth(1.04,2.13,s)][index];
 const gesture=lastPose=action(u),arrive=paused||drag?1:smooth(0,.83,time-entrance);
 if(index===3){
  gesture.press=Math.max(gesture.press,Math.max(0,1-3*Math.abs(s-1)));
  // Land the jump again as the saved record appears.
  gesture.third*=1-smooth(2.12,2.85,s);
 }
 if(index===0)gesture.third=smooth(2.64,2.98,s);
 if(index===2)gesture.taxi=-1.72+3.36*smooth(.31,2.26,s);
 active.motions.forEach(fn=>fn(time,gesture));
 const {zoom,overhead}=active.reader(time,s,gesture);
 const twist=index===0?.65*zoom:.17*Math.sin(s*3.2);
 active.p.rotation.set(pitch+.05+.11*Math.sin(s*1.37)+overhead*.7,yaw+twist+s*.13-.57*(1-arrive),0);
 active.p.position.set(-zoom*.57,-.18*gesture.lift+.48*overhead,0);
 camera.zoom=.95+.12*arrive+.19*zoom+.03*Math.cos(s*3)-.13*overhead;
 camera.updateProjectionMatrix();
 renderer.render(scene,camera);
}
function render(){
 if(!active)return;
 if(host.dataset.position!==undefined)return readFrame(Number(host.dataset.position));
 const arrived=paused||drag?1:Math.min(1,(time-entrance)/.96);
 const ease=1-(1-arrived)**3;
 const goal=sequence?1:0;
 focus=paused?goal:focus+(goal-focus)*.14;
 if(!paused)scrub+=(Number(host.dataset.scrub||0)-scrub)*.14;
 // Keep the finding on screen while the crew resumes its work.
 if(sequence&&reported&&!drag&&!paused&&time-startTime>cycle+1.8){
  if(index===0)freeGlobe=true;
  sequence=false;robotTap=false;cycle=idleLengths[index];
  startTime=time-(index===2?wrap(lastPose.road,4.36)*cycle/4.36:0);
  if(index!==0)chosen=-1;
 }
 const elapsed=(time-startTime)/cycle;
 const u=sequence?Math.min(1,elapsed):elapsed%1;
 const gesture=lastPose=action(u);
 const orbit=drag||paused?0:Math.sin(time*.6)*.046;
 const toss=index===0?gesture.lift:0;
 active.p.rotation.set(pitch+.16*(1-ease)+.038*focus+scrub*.13,yaw-.74*(1-ease)+focus*.17+orbit+scrub*.61,0);
 active.p.position.y=-.12*toss;
 camera.zoom=.86+.14*ease+.045*focus+.025*scrub-.055*toss;
 camera.updateProjectionMatrix();
 active.motions.forEach(fn=>fn(time,gesture));
 renderer.render(scene,camera);
 placeDot();
 if(sequence&&!reported&&u>=[robotTap?.73:.42,.78,.55,.64][index]){
  reported=true;status(true);
  host.dispatchEvent(new CustomEvent('discovery',{detail:{index,subject:subject(),choice:chosen}}));
 }
}
function loop(now){
 if(now-last>(gpu?22:53)){
  time+=Math.min((now-last)/1000,.36);last=now;
  render();
 }
 if(visible&&!paused)frame=requestAnimationFrame(loop);
}
function start(){
 cancelAnimationFrame(frame);render();
 last=performance.now();
 if(visible&&!paused)frame=requestAnimationFrame(loop);
}
function restore(manual=false){
 yaw=-.36;pitch=0;tracking=false;focus=0;scrub=0;drag=null;
 sequence=freeGlobe=robotTap=reported=false;chosen=-1;keyboardPick=0;caption.hidden=true;
 cycle=idleLengths[index];startTime=time-(paused?.36*cycle:0);
 host.dispatchEvent(new CustomEvent('resetDemo',{detail:{manual}}));
}
function clearStage(){
 if(!active)return;
 active.reader?.(time,0,action(0));
 if(active.cars)active.cars[0].visible=true;
 active.actor.position.set(0,0,0);active.actor.rotation.set(0,0,0);
 active.bay.visible=true;active.bay.scale.setScalar(1);active.bay.rotation.set(0,0,0);
 active.p.position.set(0,0,0);
}
host.addEventListener('leaveStory',()=>{clearStage();restore();start()});
host.addEventListener('scrubStory',()=>{if(paused||!visible)render()});
function show(i){
 if(active)active.p.visible=false;
 index=i;
 active=cache[i]??=make(i);
 active.p.visible=true;
 entrance=time;restore();
 if(host.dataset.position!==undefined){
  host.dataset.arrival='false';
  fromGlobe.identity();mailStart.set(-1.66,.84,1.15);roadStart=.1;
 }
 start();
 if(host.dataset.arrival==='true'){
  host.dataset.arrival='false';
  if(!paused)perform({hit:'robot'},true);
 }
}
function setPause(v){
 paused=v;pause.textContent=v?'Play':'Pause';pause.setAttribute('aria-pressed',String(v));start();
}
function pick(e){
 const rect=canvas.getBoundingClientRect();
 pointer.set((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2);
 ray.setFromCamera(pointer,camera);
 const hits=ray.intersectObject(active.p,true);
 for(const record of hits){
  let object=record.object;
  if(!object.visible)continue;
  while(object&&!object.userData.hit)object=object.parent;
  if(!object)continue;
  const {hit,id}=object.userData;
  if(hit==='globe'){
   const local=active.globe.worldToLocal(record.point.clone()).normalize();
   let best=-Infinity,nearest=0;
   active.points.forEach((v,i)=>{const d=local.dot(v);if(d>best){best=d;nearest=i}});
   return {hit,id:nearest};
  }
  return {hit,id};
 }
 // Touch forgiveness for small moving objects on compact displays.
 const objects=index===1?active.letters:index===2?active.cars:index===3?[active.key]:[];
 let nearest=22,match=null;
 objects.forEach((o,id)=>{
  if(o.scale.x<.05)return;
  const center=o.getWorldPosition(new T.Vector3()).project(camera);
  const d=Math.hypot((center.x-pointer.x)*rect.width/2,(center.y-pointer.y)*rect.height/2);
  if(d<nearest){nearest=d;match={hit:'prop',id}}
 });
 return match||{hit:'floor'};
}
function perform(target,arrival=false){
 if(!active)return;
 robotTap=target.hit==='robot';
 chosen=target.id??[0,1,2,0][index];
 if(index===0){fromGlobe.copy(active.globe.quaternion);freeGlobe=false}
 if(index===1)mailStart.copy(active.letters[chosen].position);
 if(index===2)roadStart=lastPose?.road||0;
 cycle=actionLengths[index];startTime=time-(paused?cycle:0);
 if(!arrival)entrance=time-2;
 sequence=true;reported=false;tracking=false;
 status(false);
 if(!arrival)host.dispatchEvent(new Event('played'));
 start();
}
host.addEventListener('tourDemo',()=>{
 if(active&&!sequence&&host.dataset.position===undefined)perform({hit:'robot'});
});
pause.onclick=()=>setPause(!paused);
window.addEventListener('motion',e=>setPause(e.detail));
host.querySelector('.reset').onclick=()=>{entrance=time-2;restore(true);start()};
canvas.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 entrance=time-2;canvas.setPointerCapture(e.pointerId);
 const target=pick(e);
 drag={x:e.clientX,y:e.clientY,yaw,pitch,target,world:active.globe?.quaternion.clone(),id:e.pointerId};
 advanced=false;
};
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!advanced&&Math.hypot(dx,dy)<6)return;
 advanced=true;
 if(host.dataset.position===undefined&&['city','globe'].includes(drag.target.hit)){
  freeGlobe=true;
  const spin=new T.Quaternion().setFromEuler(new T.Euler(dy*.012,dx*.016,0));
  active.globe.quaternion.copy(spin).multiply(drag.world);
 }else{
  yaw=drag.yaw+dx*.012;pitch=T.MathUtils.clamp(drag.pitch+dy*.004,-.25,.52);
 }
 if(paused)render();
};
canvas.onpointerup=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const target=drag.target;
 drag=null;
 if(!advanced&&host.dataset.position!==undefined){host.dispatchEvent(new Event('inspectStory'));return}
 if(!advanced&&target.hit!=='floor')perform(target);
 else if(paused)render();
};
canvas.onlostpointercapture=()=>{drag=null};
canvas.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();yaw+=e.key==='ArrowLeft'?-.25:.25;render()
 }
 if(e.key==='Home'&&host.dataset.position===undefined){restore(true);start()}
 if(e.key==='Enter'||e.key===' '){
  e.preventDefault();
  if(host.dataset.position!==undefined){host.dispatchEvent(new Event("inspectStory"));return}
  const choices=[[0,1,2,3,4,5,6,7],[1,0,2],[2,1,0,3],[0]][index];
  perform({hit:'keyboard',id:choices[keyboardPick++%choices.length]});
 }
};
new ResizeObserver(()=>{
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return;
 renderer.setSize(w,h,false);
 const radius=Math.max(3.54,3.86*h/w);
 camera.top=radius;camera.bottom=-radius;camera.left=-radius*w/h;camera.right=-camera.left;
 camera.updateProjectionMatrix();render();
}).observe(canvas);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;start()}).observe(host);
host.addEventListener('changeScene',()=>show(+host.dataset.index));
canvas.onwebglcontextlost=()=>{host.classList.remove('ready');cancelAnimationFrame(frame)};
setPause(paused);show(+host.dataset.index);host.classList.add('ready');
