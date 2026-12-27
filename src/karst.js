import * as T from 'three'
import {PI,TAU,color,geom,mesh} from './util.js'
import {clamp,smooth,rng,mix} from './data.js'
import {local} from './portals.js'

const pigments={
 2:['#9c462b','#c47340','#f1ab61','#e8af6a'],
 3:['#2f3e5a','#5b7396','#91a9bd','#d7e5f1'],
 6:['#303d37','#586343','#879270','#47623b'],
 7:['#413b54','#706578','#a1919a','#3a4942']
}
export {archBody as naturalArch} from './world/heavenDoor.js'

// Cylindrical vaults follow the exact Bézier centre and bank of the road.
// More daylight enters at each end and at openings in the upper galleries.
function passage({t,f,scene,at,light,crag,lights},from,to,spring,rise,gap=0){
 const id=t.id,pal=pigments[id],R=rng(f.id*6818+id)
 let start=f.s+from/f.scale,end=f.s+to/f.scale
 t.shelters.push({s:(start+end)*.5,route:f.id,back:(end-start)*.5,front:(end-start)*.5,h:spring+rise-2})
 const n=Math.ceil((to-from)/2.81),N=25
 let vs=[],ix=[],rgb=[],uv=[],rings=[]
 for(let j=0;j<=n;j++){
  let u=j/n,s=mix(start,end,u),a=t.sample(s,0,0,{},f.id)
  let d=Math.min(u,1-u)*(to-from)
  let edge=1-smooth(d,0,15),flame=Math.cos(j*1.163)
  let loop=[]
  for(let b of [0,1])for(let k=0;k<=N;k++){
   let q=clamp((k-4)/(N-8)),l=PI*q,horizontal=Math.cos(l),vertical=Math.sin(l)
   let drop=Math.max(0,4-k,k+4-N)/4
   let w=a.width+1.019+.38*edge+.144*Math.cos(s*.536+k*.463)
   let panel=w+(b?1.81+R()*2.1+1.09*Math.sin(j*.762):R()*.214)
   let x=horizontal*panel
   let y=spring+vertical*(rise+(b?4.683+R()*2.1+1.539*Math.cos(j*.591):R()*.413))-(spring+4.13)*drop
   if(b&&drop)y-=12*drop
   if(b&&id===3)y=Math.min(y,15.55+smooth(s,5708,5735)*6.3)
   let index=vs.length/3
   let p=local(a,x,y+a.bank*x,0)
   const hue=pal[b?(R()>.667?2:1):R()>.814?1:0]
   const tone=b?.733+.245*R():.641+.2*R()+.291*edge+.186*flame
   const c=color(hue).multiplyScalar(tone)
   vs.push(p.x,p.y,p.z)
   // The two chambers share an exterior. Independent inner washes preserve
   // an unbroken rim on the skylights, even when viewed from the high road.
   if(id===7)rgb.push(b?0:1-edge*.67,vertical*.72+.28*(1-drop),gap?0:1)
   else rgb.push(c.r,c.g,c.b)
   uv.push(q,u)
   loop.push(index)
  }
  rings.push(loop)
  if(j%5===0&&(id!==7||j%10===0&&gap)){
   let k=id===7?1:j%2?1:-1
   let pos=t.sample(s,k*(a.width+(id===2?.631:id===3?.714:.716)),0,{},f.id)
   at('stoneLamp',pos,-a.heading,.751)
   lights.push({...pos,y:pos.y+2.17})
  }
 }
 const quad=(a,b,c,d)=>ix.push(a,b,c,a,c,d)
 for(let j=0;j<=n;j++){
  let a=rings[j],b=rings[j+1]
  for(let k=0;k<N;k++){
   let q=k+N+1
   let open=j===0||j===n
   if(open)quad(a[k],a[k+1],a[q+1],a[q])
   if(j===n)continue
   if(gap&&j%gap<2&&k>7&&k<17&&j>2&&j<n-3){
    if(j%gap===0)quad(a[k],a[k+1],a[q+1],a[q])
    else quad(b[k],b[k+1],b[q+1],b[q])
    if(k===8)quad(a[k],a[q],b[q],b[k])
    if(k===16)quad(a[k+1],a[q+1],b[q+1],b[k+1])
    continue
   }
   quad(a[k],a[k+1],b[k+1],b[k]);quad(a[q],a[q+1],b[q+1],b[q])
  }
 }
 let g=geom(vs,ix,uv,rgb)
 let slab=light.cast(mesh(scene,g,crag))
 slab.name='cavern-'+id+'-'+f.id
 if(__DEV__)slab.userData.space=slab.name
}
export function mountains(opts){
 const {t}=opts
 const id=t.id
 if(!(id in pigments))return
 for(let f of t.forks){
  if(f.kind!=='tunnel'&&f.kind!=='cave')continue
  let n=f.len
  if(id===2)passage({...opts,f},n*.51,n*.714,6.276,6.15,10)
  if(id===3)passage({...opts,f},n*.241,n*.758,5.82,6.786,14)
  if(id===7){
   passage({...opts,f},n*.177,n*.396,6.32,8.7,13)
   passage({...opts,f},n*.535,n*.757,5.969,6.886)
  }
 }
}
