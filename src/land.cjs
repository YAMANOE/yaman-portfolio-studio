const topo=require('topojson-client'),data=require('world-atlas/land-110m.json');
const regions=topo.feature(data,data.objects.land).features.flatMap(f=>f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[f.geometry.coordinates]);
const coords=[];
for(let y=-78;y<85;y+=3){
 const xs=[];
 for(const rings of regions)for(const ring of rings)for(let i=1;i<ring.length;i++){
 const [a,b]=ring[i-1],[c,d]=ring[i];
 if((b>y)!=(d>y))xs.push(a+(c-a)*(y-b)/(d-b));
 }
 xs.sort((a,b)=>a-b);
 for(let x=-180;x<180;x+=3/Math.cos(y*Math.PI/180)){
 if(xs.filter(a=>a<x).length%2)coords.push([+x.toFixed(1),y]);
 }
}
console.log(JSON.stringify(coords))
