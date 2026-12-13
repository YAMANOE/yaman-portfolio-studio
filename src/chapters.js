// The view is evaluated from the scroll position on every frame. No timelines
// are queued: a reverse scroll or a jump between sections restores the pose.
export function chapters(i,state,kit){
 const {box,disc,group,ball,hoop,label,bot,smooth,orange,ivory,black,green,yellow,steel}=kit;
 const {p,bay,actor}=state, mint=0x3cad87, sky=0x44b6df, glass=0x21414d;
 const tint=[yellow,mint,sky,orange][i];
 const land=group(p),meeting=group(p),finish=group(p);
 const pulses=[],buildings=[];
 function marker(at,x,y,z,c){
  const halo=hoop(at,c,x,y,z,.22,.035);halo.rotation.x=Math.PI/2;
  disc(at,c,x,y,z,.09,.04);
  pulses.push(halo);
 }
 const gate=group(land,1.07,.19,.64),auto=group(land),pipe=group(land);
 if(i===0||i===1){
  box(land,black,.12,.095,1.32,5.07,.1,1.12);
  for(let k=0;k<10;k++)box(land,ivory,-2.12+k*.5,.15,1.33,.24,.01,.04,.003);
  for(let k=0;k<4;k++){
   const h=[1.55,2.5,1.97,1.4][k],x=-.37+.82*k;
   const building=group(land,x,.09,-.48-[.35,.05,.51,.17][k]);buildings.push(building);
   box(building,[0xd48556,0xffc481,0xf4aa69,0xf8d39d][k],0,h/2,0,.78,h,1.66,.048);
   box(building,ivory,0,h+.03,0,.83,.09,1.7);
   disc(building,glass,0,h+.21,-.33,.209,.38);
   for(let f=.36;f<h-.1;f+=.47)for(let x of [-.16,.16])
    box(building,glass,x,f,.836,.185,.245,.055,.01);
   if(i===1&&k>0)marker(land,x,h+.13,-.08,sky);
  }
  if(i===0){
   box(land,steel,1.07,.39,.64,.16,.63,.16);
   gate.position.y=.65;
   box(gate,ivory,0,0,.63,.14,.15,1.36);
   for(let k=0;k<4;k++)box(gate,orange,0,0,.17+k*.315,.155,.17,.13);
   ball(gate,orange,0,.115,1.16,.098);
   box(auto,yellow,0,0,0,1.06,.28,.51,.07);box(auto,glass,-.05,.22,0,.65,.22,.44,.055);
   for(let x of [-.31,.31])disc(auto,black,x,-.11,0,.14,.58).rotation.x=Math.PI/2;
   marker(land,1.07,.17,1.36,orange);
  }else{
   box(pipe,sky,1,.22,.58,3.2,.125,.131);
   for(const x of [-.12,.98,2.04]){
    disc(pipe,sky,x,.39,.58,.078,.38);
    ball(pipe,ivory,x,.62,.58,.129);
   }
  }
 }
 const peers=[],sheetlets=[];
 if(i===0||i===1){
  disc(meeting,steel,.57,.39,.28,.58,.57);
  disc(meeting,black,.57,.71,.28,1.43,.21);
  disc(meeting,ivory,.57,.86,.28,1.44,.135);
  const round=hoop(meeting,tint,.57,.94,.28,1.21,.041);
  round.rotation.x=Math.PI/2;
  if(i===0){
   [1,2,3].forEach((id,j)=>{
    const guest=group(meeting,[.0,1.58,2.19][j],.08,[-1.38,-1.19,.68][j]);
    guest.scale.setScalar(.61);
    guest.rotation.y=[-.18,-.76,-1.42][j];
    const pose=bot(guest,id,0,0);
    peers.push({guest,pose});
   });
  }
  for(let j=0;j<3;j++){
   const doc=group(meeting);sheetlets.push(doc);
   box(doc,steel,0,0,-.052,.66,.81,.06);
   box(doc,ivory,0,0,0,.65,.82,.072);
   box(doc,[orange,mint,sky][j],-.12,.24,.04,.29,.088,.023);
   for(let l=0;l<3;l++)box(doc,glass,0,.047-l*.115,.04,l===2?.26:.44,.04,.021,.004);
  }
 }
 const report=group(finish,1.04,1.76,.07);
 disc(finish,black,1.05,.21,0,1.09,.215);
 disc(finish,tint,1.05,.33,0,.96,.065);
 report.rotation.x=-.18;
 box(report,glass,0,0,-.11,2.17,2.76,.22,.11);
 box(report,ivory,0,0,.03,1.91,2.45,.095);
 box(report,black,0,.83,.08,1.71,.53,.08);
 label(report,['08:15','3 / 1','01','30 S'][i],0,.83,.124,1.53,.43);
 const lines=[];
 for(let j=0;j<4;j++){
  const w=[1.47,1.06,1.26,.81][j];
  lines.push(box(report,j===0?tint:steel,-.74+w/2,.29-j*.23,.102,w,.093,.042));
 }
 const seal=group(report,.56,-.75,.21);
 disc(seal,mint,0,0,0,.39,.16).rotation.x=Math.PI/2;
 box(seal,ivory,-.125,-.035,.096,.087,.22,.04).rotation.z=.74;
 box(seal,ivory,.065,.012,.096,.088,.407,.04).rotation.z=-.62;

 function rise(assembly,amount){
  assembly.visible=amount>.001;
  assembly.scale.setScalar(Math.max(.001,amount));
  assembly.rotation.y=(1-amount)*-.57;
 }
 return function frame(t,s,g){
  const district=i<2?smooth(.32,.73,s)*(1-smooth(1.31,1.64,s)):0;
  const council=i<2?smooth(1.29,1.75,s)*(1-smooth(2.34,2.7,s)):0;
  const done=smooth(2.34,2.82,s);
  rise(bay,1-smooth(i<2?.31:2.33,i<2?.75:2.78,s));
  rise(land,district);rise(meeting,council);rise(finish,done);
  const zoom=smooth(.04,.39,s)*(1-smooth(.41,.88,s));
  actor.position.set(-.24*council,.015,.59*council);
  actor.rotation.y=-.085*council;
  buildings.forEach((building,k)=>building.scale.y=.08+.92*smooth(.38+k*.05,.73+k*.05,s));
  if(i===0){
   gate.rotation.x=-1.43*smooth(.61,.99,s);
   auto.position.set(-1.45+3.41*smooth(.65,1.08,s),.398,1.57);
  }
  pulses.forEach((halo,j)=>halo.scale.setScalar(.96+.3*Math.sin(t*3+j)));
  peers.forEach(({guest,pose},j)=>{
   pose(t+j*.6,g);
   guest.position.y=.08+Math.max(0,Math.cos(t*2-2*j))*.095;
  });
  const stack=i===1?smooth(1.85,2.29,s):0;
  sheetlets.forEach((doc,j)=>{
   const u=j-1;
   doc.position.set(.54+u*.81*(1-stack),1.47+.12*Math.sin(2*t+j)+.12*j*stack,1.15-.15*u*u-.21*j*stack);
   doc.rotation.set(-.27-stack*.91,.14-u*.11,u*.13*(1-stack));
  });
  if(i===2){
   const x=-1.72+3.36*smooth(.31,2.26,s),cross=x>.62;
   state.cars[2].position.x=x;
   state.reticle.position.x=x;
   state.badge.position.x=x;
   state.badge.visible=cross;
   state.badge.scale.setScalar(smooth(.62,.92,x));
   state.line.scale.x=1+1.8*Math.exp(-18*(x-.62)**2);
   state.sweep.position.x=x+.045;
   state.sweep.visible=!cross;
   // Keep the second car behind the tracked taxi, outside the scene on entry.
   state.cars[0].position.x=x-1.7;
   state.cars[0].visible=x>-.56;
  }
  report.position.y=1.77+.042*Math.sin(t*2.4);
  report.rotation.y=.15+.08*Math.sin(t*1.6);
  lines.forEach((m,j)=>m.scale.x=.02+.98*smooth(2.47+j*.064,2.68+j*.064,s));
  seal.scale.setScalar(.01+.99*smooth(2.74,2.92,s));
  return {zoom,overhead:i===2?smooth(.23,1.14,s)*(1-smooth(2.13,2.72,s)):0};
 };
}

