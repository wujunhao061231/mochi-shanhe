// Bake nearby lanterns to vertices once. Movable firelight gets a separate
// channel so the lamps in the pass do not flicker with the distant beacons.
export function emberlight(t,lights){
 let grid=new Map()
 let key=(x,z)=>10000*x+z
 function add(l,fire){
  let radius=t.id===10?(fire?42:20):fire?56:14
  let point={x:l.x,y:l.y,z:l.z,fire,r:radius*radius}
  for(let x=Math.floor((l.x-radius)/32);x<=Math.floor((l.x+radius)/32);x++)
   for(let z=Math.floor((l.z-radius)/32);z<=Math.floor((l.z+radius)/32);z++){
    let id=key(x,z),g=grid.get(id)
    if(!g){g=[];grid.set(id,g)}
    g.push(point)
   }
 }
 for(let q of lights)add(q,false)
 for(let q of t.hearths||[])add(q,true)
 return (v,b)=>{
  let i=v.length-3,x=v[i],y=v[i+1],z=v[i+2],list=grid.get(key(Math.floor(x/32),Math.floor(z/32)))
  let oil=0,fire=0
  if(list)for(let p of list){
   let k=(x-p.x)**2+(z-p.z)**2+(y-p.y)**2*.74
   if(k>=p.r)continue
   let gain=(1-k/p.r)
   if(p.fire)fire+=gain**3.47
   else oil+=gain**3.127
  }
  b.push(1-Math.exp(-oil*1.264),1-Math.exp(-1.477*fire))
 }
}
