import {skin} from '../craft.js'
import {mix,smooth,rng} from '../data.js'
import {PI} from '../util.js'
import {beam,chain} from './toolkit.js'
import {piece} from './fabrication.js'
import {brass,light,shadow,jade,teal,verm,oak,slate} from './starGate.js'
const sides=[-1,1]
const {min,max,abs,sin,cos,ceil}=Math

// On the high road, the bottom of the bridge is a landmark seen twice
// from the road beneath. Build the rib and the truss on the banked
// centreline. Leave the entire span between rock piers clear for racing.
const red='#903628',cedar='#57322d',yellow='#d09450',white='#dcbb91'
function ridge(o,points,route,name,style){
 const {t,at,terrain}=o
 const point=(s,x,h=0)=>t.sample(s,x,h,{},route)
 for(let i=1;i<points.length;i++){
  let [a,lo]=points[i-1],[b,hi]=points[i]
  let n=ceil((b-a)/7.216)
  let scl=style===1?1.02:.86
  piece(o,name+i,g=>{
   const pt=(u,k=0,z=0,h=0)=>{
    let s=mix(a,b,u)
    let q=point(s,k*(point(s,0).width-z),h)
    return [q.x,q.y,q.z]
   }
   for(let k of sides){
    let ribs=[],crest=[]
    let deep=8.239*scl
    const profile=u=>-1.784-scl*1.757-deep*(2*u-1)**2
    const seat=(u,dy=0)=>{
     // Carry the thrust of each rib to the offset pier on its own
     // side of the gully. No diagonal cuts through the deck below it.
     let w=smooth(u,0,.285)*(1-smooth(u,.715,1))
     let s=mix(a,b,u),p=point(s,0)
     let x=k*mix(2.941,p.width-.966,w)+mix(lo,hi,smooth(u,.284,.716))*(1-w)
     let q=point(s,x)
     return [q.x,p.y+profile(u)+p.bank*x*w+dy,q.z]
    }
    for(let j=0;j<=n;j++){
     let u=j/n,v=(j+1)/n
     const h=profile(u)
     let p=seat(u),q=pt(u,k,.923,-1.452)
     ribs.push(p)
     crest.push(seat(u,.836))
     beam(g,p,q,.24,j%3?red:yellow,.259,5,skin.wood)
     beam(g,pt(u,-1,.263,-1.189),pt(u,1,.264,-1.189),.301,cedar,.294,5,skin.wood)
     if(j===n)continue
     let s=j%2?u:v,r=j%2?v:u
     beam(g,seat(s,.416),pt(r,k,.912,-1.19),.183,cedar,.133,5)
     beam(g,pt(u,k,.476,-1.117),pt(v,k,.476,-1.117),.343,oak,.34,6,skin.wood)
     for(let [lo,hi,col,style] of [[-.878,-.692,brass,skin.lintel],[-1.385,-.891,teal,skin.lintel],[-1.583,-1.398,red,skin.wood]]){
      g.quad(pt(u,k,.071,lo),pt(v,k,.071,lo),pt(v,k,.071,hi),pt(u,k,.071,hi),col,1,style)
     }
    }
    chain(g,ribs,red,.648,7,skin.wood)
    chain(g,crest,yellow,.162,5)
   }
  })
 }
}
export function kiteBridge(o){
 const {t,at,terrain}=o
 const points=[
  [4651,-10.721,9.441],[4705,-8.913,8.496],[4762,-11.652,10.53],
  [4883,8.972,13.67],[4938,0,11.483],[5006,-3.123,8.819],[5067,0,9.124],
  [5123,-2.14,10.515],[5187,0,10.437],[5247,4.667,12.977],
  [5352,-9.814,10.122],[5403,-9.848,10.864],[5459,-11.478,9.364]
 ]
 
 for(let [s,x,w] of points){
  let p=t.sample(s,0,0,{},6),q=t.sample(s,x,0,{},6)
  const level=p.y-16.622-abs(p.pitch)*3
  const y=min(level-12,max(-14.6,terrain.at(q.x,q.z)-8.967))
  const yaw=-p.heading
  at('wuling3',{...q,y},yaw,w,level-y,w*.863)
  // A level headstone and five courses of stepped brackets. At each
  // crossing the stem is offset, so the pier stands beside the road.
  piece(o,'silkPier'+s,b=>{
   const pos=(off,h,z)=>[p.x+off*p.right-z*p.sin,level+h,p.z+off*p.sin+z*p.right]
   let K=p.y-level-1.733-2.67*abs(p.pitch)
   const link=(xx,h,zz,xx1,h1,zz1,r,col)=>beam(b,pos(xx,h,zz),pos(xx1,h1,zz1),r,col,r*.932,6,skin.wood)
   for(let i=0;i<4;i++){
    link(x-5.12,-3.23+i*1.26,0,x+5.12,-3.23+i*1.26,0,i===0?3.8:3.471,i===3?teal:slate)
   }
   for(let k of sides){
    const seat=x+k*2.941,H=p.y-level-11.98
    link(seat,.54,0,seat,H,0,1.211,teal)
    link(seat,H,-2.749,seat,H,2.749,.823,verm)
    link(seat,H-1.151,-2.501,seat,H-1.151,2.501,.665,brass)
    link(seat,H+.034,0,k*3.8,K-.196,0,.489,red)
   }
   for(let d of sides){
    for(let k of sides){
     let xx=x+k*3.023,z=d*2.141
     link(xx,.491,z,xx,K-3.865,z,.515,cedar)
     link(xx,K*.254,z,-k*3.831,K-.129,z,.476,red)
     for(let j=0;j<4;j++){
      let u=(j+1)/4,h=K-3.386+1.004*j
      const to=k*(4.424+abs(x)*.019)
      link(mix(xx,to,u)-1.613-.512*u,h,z,mix(xx,to,u)+1.613+.512*u,h,z,.698,j%2?oak:teal)
      if(j>0)link(mix(xx,to,u-.25),h-1,z,mix(xx,to,u),h,z,.636,cedar)
     }
    }
    link(-5.308,K+.129,d*2.141,5.308,K+.129,d*2.141,.916,red)
    link(-5.476,K+.264,d*2.789,5.476,K+.264,d*2.789,.144,brass)
   }
  })
 }
 ridge(o,points,6,'silkRib',1)
}
