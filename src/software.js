// Orthographic CPU renderer for contexts without WebGL 2. Reuses scene geometry.
import {Matrix4, Matrix3, Color, Vector3} from 'three';
export function software(canvas){
 const ctx=canvas.getContext('2d');
 let frame,depth,w,h;
 const key=new Vector3(-4,8,5).normalize(), rim=new Vector3(4,4,-5).normalize();
 const normal=new Matrix3(),clip=new Matrix4(),point=new Vector3(),n=new Vector3(),color=new Color();
 const verts=new WeakMap(),labels=new WeakMap();
 function render(scene,camera){
  if(!frame)return;
  const pixels=frame.data;
  depth.fill(Infinity);pixels.fill(0);
  scene.updateMatrixWorld();camera.updateMatrixWorld();
  const vp=new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  scene.traverseVisible(m=>{
   if(!m.isMesh)return;
   // The only mapped surfaces are planar text labels. Orthographic
   // projection lets us interpolate their UVs directly in screen space.
   const map=m.material.map;
   if(map&&!labels.has(map)){
    const image=map.image;
    labels.set(map,image.getContext('2d').getImageData(0,0,image.width,image.height));
   }
   const label=map&&labels.get(map);
   const g=m.geometry,pos=g.attributes.position,normals=g.attributes.normal;
   if(!verts.has(g))verts.set(g,new Float32Array(pos.count*4));
   const v=verts.get(g);
   clip.multiplyMatrices(vp,m.matrixWorld);normal.getNormalMatrix(m.matrixWorld);
   color.copy(m.material.color).convertLinearToSRGB();
   const red=color.r*255,green=color.g*255,blue=color.b*255;
   for(let i=0;i<pos.count;i++){
    point.fromBufferAttribute(pos,i).applyMatrix4(clip);
    n.fromBufferAttribute(normals,i).applyNormalMatrix(normal);
    const o=i*4;
    v[o]=(point.x+1)*w*.5;v[o+1]=(1-point.y)*h*.5;v[o+2]=point.z;
    v[o+3]=.58+.49*Math.max(0,n.dot(key))+.25*Math.max(0,n.dot(rim));
   }
   const idx=g.index?.array,count=idx?idx.length:pos.count;
   for(let i=0;i<count;i+=3){
    const a=4*(idx?idx[i]:i),b=4*(idx?idx[i+1]:i+1),c=4*(idx?idx[i+2]:i+2);
    const x=v[a],y=v[a+1],ux=v[b]-x,uy=v[b+1]-y,vx=v[c]-x,vy=v[c+1]-y,det=ux*vy-uy*vx;
    if(det>=-1e-6)continue;
    const x0=Math.max(0,Math.ceil(x+Math.min(0,ux,vx))),x1=Math.min(w-1,Math.floor(x+Math.max(0,ux,vx)));
    const y0=Math.max(0,Math.ceil(y+Math.min(0,uy,vy))),y1=Math.min(h-1,Math.floor(y+Math.max(0,uy,vy)));
    for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){
     const u=((k-x)*vy-(j-y)*vx)/det,t=((j-y)*ux-(k-x)*uy)/det,s=1-u-t;
     if(u<-.00001||t<-.00001||s<-.00001)continue;
     const z=v[a+2]*s+v[b+2]*u+v[c+2]*t,at=j*w+k;
     if(z>=depth[at])continue;
     if(label){
      const uv=g.attributes.uv.array,ia=a/2,ib=b/2,ic=c/2;
      const tx=Math.floor((uv[ia]*s+uv[ib]*u+uv[ic]*t)*label.width);
      const ty=Math.floor((1-uv[ia+1]*s-uv[ib+1]*u-uv[ic+1]*t)*label.height);
      if(!(label.data[4*(ty*label.width+tx)+3]>92))continue;
      pixels[4*at]=255;pixels[4*at+1]=240;pixels[4*at+2]=210;pixels[4*at+3]=255;
      depth[at]=z;continue;
     }
     depth[at]=z;
     const light=v[a+3]*s+v[b+3]*u+v[c+3]*t;
     pixels[4*at]=red*light;pixels[4*at+1]=green*light;pixels[4*at+2]=blue*light;pixels[4*at+3]=255;
    }
   }
  });
  ctx.putImageData(frame,0,0);
 }
 return {render,setPixelRatio(){},shadowMap:{},setSize(width,height){
  w=canvas.width=Math.min(720,Math.round(width*1.4));h=canvas.height=Math.round(w*height/width);
  frame=ctx.createImageData(w,h);depth=new Float32Array(w*h);
 }};
}
