import {edge} from '../forks.js'
import {smooth,clamp} from '../data.js'

// The inner edges of two roads are tangent at a junction. Measure the
// available space between the actual rims, including a possible change of
// heading. A barrier should grow out of a line and have no blunt end.
export function dividers(t){
 const widths=new Map()
 const capture=(road,row,k,limit)=>{
  let key=row*2+(k>0?1:0),data=widths.get(road)
  if(!data){data=new Map();widths.set(road,data)}
  data.set(key,limit)
 }
 for(let f of t.forks)for(let end of [false,true]){
  let side=end?f.exitSide:f.side
  let points=[[],[]]
  const count=Math.min(Math.ceil(98/Math.min(t.step,f.spacing)),Math.floor(f.n*.45))
  for(let i=0;i<=count;i++){
   let j=end?f.n-i:i
   for(let way of [0,1]){
    let row=way?f.rows[j]:t.rows[j+f.ia]
    const k=way?-side:side,r=edge(!way&&end&&!i?row.incoming:row,k)*k
    points[way].push({x:row.x+r*Math.cos(row.heading),z:row.z+r*Math.sin(row.heading),y:row.y+r*row.bank})
   }
  }
  for(let way of [0,1]){
   let other=points[1-way],dist=way?f.spacing:t.step,sign=way?-side:side
   for(let i=0;i<points[way].length&&i*dist<81;i++){
    let p=points[way][i],nearest=15
    for(let n=1;n<other.length;n++){
     let a=other[n-1],b=other[n],dx=b.x-a.x,dz=b.z-a.z
     let u=clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz))
     let vx=a.x+u*dx-p.x,vz=a.z+u*dz-p.z
     let dy=Math.max(0,Math.abs(a.y+u*(b.y-a.y)-p.y)-2.84)
     nearest=Math.min(nearest,vx*vx+vz*vz+.184*dy*dy)
    }
    let j=end?f.n-i:i
    let free=Math.sqrt(nearest)*.49
    if(free>1.83)continue
    capture(way?f.id:0,way?j:f.ia+j,sign,{free,rise:.18+.82*smooth(free,0,.473)})
   }
  }
 }
 return (route,i,k,entry,exit)=>{
  if(route===0&&t.rows[i]?.incoming){
   // The outside rim belongs to the wide apron rather than the divider.
   if(entry&&edge(t.rows[i].incoming,k)<edge(t.rows[i],k))return
   if(exit&&edge(t.rows[i].incoming,k)>edge(t.rows[i],k))return
  }
  return widths.get(route)?.get(i*2+(k>0?1:0))
 }
}
