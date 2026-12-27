import {votivePost} from './wishSilk.js'
import {PI,TAU,geom,mesh} from '../util.js'
import {mix,clamp,rng,smooth,mod} from '../data.js'
import {curve} from '../atelier/quill.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
const {sin,cos,min,max,hypot,abs,ceil,atan2,sqrt}=Math
const both=[-1,1]
const stone='#86828b',slate='#4e485c',gold='#e4b258',sun='#fceaae',jade='#52706b',moss='#364f4a',red='#973426',oak='#53332d',teal='#223d4c'
export const sill=8737

// The west face is higher on the windward side. The lower landing,
// the narrow waist of the grotto and the broken top share one shell.
// Entries are radius and level at the intrados and at the outer edge.
const profile=[
 [21,-127,84,-127],[19,-98,87,-95],[17,-72,80,-65],[17,-44,69,-41],
 [17.2,-18,74,-12],[16.2,0,71,11],[16.3,11,64,32],[15.4,22,57,56],
 [15.73,34,57,74],[13.98,41,47,81],[13.24,49,44,97],[10.7,54,37,106],
 [9.1,59,25,102],[6.86,61,16,108],[3.3,63,9,107],[-.18,64.1,0,104],
 [-3.41,63,-9,103],[-7.17,61.3,-20,101],[-8.49,58.4,-29,108],[-11.81,54.9,-43,99],
 [-13.97,48.2,-48,80],[-14.34,41,-55,73],[-15.92,33,-56,63],[-14.76,22,-63,51],
 [-16.36,12,-62,36],[-16.79,0,-71,9],[-18.9,-21,-80,-9],
 [-17.5,-49,-83,-56],[-19.41,-91,-81,-101],[-22.56,-128,-91,-131]
]
export function archBody(make,id){
 if(id!==7)return
 make('wuPathGate',passHouse)
 make('wuVotive',votivePost)
 make('spireArch',b=>{
  const R=rng(814331),edge=curve(profile)
  const N=(profile.length-1)*4,M=54,stoneCols=['#695564','#776874','#c39977','#454357','#473f58']
  let lips=[]
  for(let j=0;j<M;j++){
   let a=TAU*j/M,u=cos(a),v=sin(a),n=.5+.5*Math.sign(u)*abs(u)**.533
   let x=Math.sign(v)*abs(v)**.617*(16.84+11.1*n+R()*3.153)
   if(abs(v)<1e-4)x=0
   lips.push({u:n,z:x,d:(R()-.5)*3.67,b:R()})
  }
  let prev
  for(let i=0;i<=N;i++){
   let [lx,hx,rx,hy]=edge(i/N)
   let row=[],w=.66*cos(i*.367)+.336*sin(i*1.261)
   let high=smooth(hx,22,54),fracture=.77+R()*.389
   for(let j=0;j<M;j++){
    let {u,z,d,b}=lips[j]
    let k=clamp(u+.026*sin(.17*i+j*.73)*u*(1-u)*3)
    let x=mix(lx,rx,k)+(.763+2*k)*w+.494*d+.73*sin(.44*i+j*.239)+(R()-.5)*.947
    let h=mix(hx,hy,k)+(.421+.762*k)*cos(.231*i+j*1.43)+(R()-.5)*2.267
    if(hx<28&&abs(x)<15.63)x=Math.sign(lx)*(15.63+.13*b)
    if(hx<42&&abs(x)<13.47)x=Math.sign(lx)*(13.47+.13*b)
    let offset=z*(.93+.073*sin(i*.223+d)+.164*w*high)
    offset+=3.717*cos(i*.131)+1.22*sin(i*.639+d)+fracture*d*.617+1.641*(R()-.5)
    row.push([x,h,offset])
   }
   if(prev)for(let j=0;j<M;j++){
    let n=(j+1)%M,top=smooth(hx,39,57)
    let slope=(.6*cos(j*.917)+.428*sin(.143*i+j*.148))*top
    let tone=.319*sin((prev[j][1]+.511*prev[j][2])*.527)+.737*R()
    let col=top>.75&&lips[j].u>.844?moss:stoneCols[tone>.963?2:tone<-.08?4:tone>.51?1:tone<.061?3:0]
    let tex=.853+.536*lips[j].b+.19*slope+.094*R()
    b.quad(prev[j],prev[n],row[n],row[j],col,tex)
   }
   prev=row
  }
 })
}
export function heavenDoor(o){
 const {t,at}=o,p=t.sample(sill)
 at('spireArch',p,-p.heading,1.144,.753,1.135)
 t.shelters.push({s:sill,front:19.4,back:16.6,h:46,route:0})
 pilgrimWay(o)
 o.model.spireArch.reach=469
}

function passHouse(b){
 b.clad(skin.brick,0,-1.872,0,11.311,1.937,7.283,stone,1.05)
 for(let k of both){
  for(let j of both){
   const x=3.82*j,z=2.188*k
   b.pole(x,z,0,.824,.676,'#afaa98',.516,8,skin.brick)
   b.pole(x,z,.391,5.14,.379,red,.323,9,skin.wood)
   for(let y of [.966,4.22,4.553])b.pole(x,z,y,.12,.403,gold,.399,8)
   b.prism(x,4.514,z,1.234,.381,1.17,oak,1,1.3)
   b.prism(x,4.813,z,2.073,.441,1.665,teal,1,1.24)
   b.lantern(x*.807,4.071,z*1.577,'#ff8d3c',1.236)
  }
  b.clad(skin.lintel,0,4.776,2.323*k,11.21,.874,.664,teal,1.298)
  b.prism(0,4.61,2.483*k,10.86,.134,.794,gold)
  b.clad(skin.lattice,0,4.39,2.858*k,2.45,.851,.357,red,1.27)
  carved(b,[[4.541*k,6.132,0,.334],[4.782*k,7.278,0,.28],[5.43*k,8.224,0,.21],[5.103*k,8.662,0,.021]],gold,.267,7,3)
 }
 b.roof(0,5.57,0,13.361,8.864,2.146,teal,gold,true,.68)
 b.prism(0,7.666,0,9.297,.216,.557,oak)
 b.prism(0,7.848,0,9.364,.098,.571,gold)
}

// Independent stations keep each landing horizontal and each tread
// flush with its riser even where the road below is steeply banked.
function pilgrimWay(o){
 const {at,t,terrain}=o,R=rng(748764)
 const steps=[
  [8407,25,249.63],[8427,24,253.189],[8437,24,253.189],[8469,22,258.917],
  [8493,23,265.147],[8504,24,265.147],[8539,29,272.638],[8556,32,277.899],
  [8567,32,277.899],[8594,28,286.437],[8625,26,291.911],[8637,27,291.911],
  [8659,31,297.698],[8683,37,303.788],[8698,39,303.788],[8716,39,308.972]
 ]
 const p=(s,x,y)=>{const q=t.sample(s,x);q.y=y;return q}
 const pt=a=>[a.x,a.y,a.z]
 for(let i=1;i<steps.length;i++){
  let [a,x,h]=steps[i-1],[z,w,k]=steps[i],delta=k-h
  let count=delta>0?ceil(delta/.226):ceil((z-a)/1.06)
  if(delta===0){
   let q=p((a+z)*.5,(x+w)*.5,h-.043)
   if(i===2||i===8||i===14)at('wuPathGate',q,-q.heading,i===14?1.131:.932)
  }
  piece(o,'tianStep'+i,b=>{
   let sample=(f,dx,y)=>pt(p(mix(a,z,f),mix(x,w,f)+dx,y))
   const wide=3.327
   for(let j=0;j<count;j++){
    let f=j/count,n=(j+1)/count,level=mix(h,k,f),g=mix(h,k,n)
    let c=j%4?'#ada79b':'#d9c49c'
    b.quad(sample(f,-wide,g),sample(n,-wide,g),sample(n,wide,g),sample(f,wide,g),c,.773+.38*R(),skin.brick)
    if(delta>.001)b.quad(sample(f,-wide,level-.016),sample(f,-wide,g),sample(f,wide,g),sample(f,wide,level-.016),slate,.819+.312*R())
   }
   let n=ceil((z-a)/3.411)
   for(let j=0;j<n;j++){
    let u=j/n,v=(j+1)/n
    let p0=p(mix(a,z,u),mix(x,w,u),mix(h,k,u)),p1=p(mix(a,z,v),mix(x,w,v),mix(h,k,v))
    const P=(d,y)=>pt(local(p0,d,y,0)),Q=(d,y)=>pt(local(p1,d,y,0))
    let ground=min(terrain.at(p0.x,p0.z),terrain.at(p1.x,p1.z))-17.14
    let bottom=ground-p0.y,back=ground-p1.y
    for(let side of both){
     let d=side*wide
     b.quad(P(d,.127),Q(d,.127),Q(d,-1.722),P(d,-1.722),slate,.872,skin.brick)
     for(let y=1.722;y<-min(bottom,back);y+=3.814){
      b.quad(P(d,-y),Q(d,-y),Q(d,-y-3.814),P(d,-y-3.814),j%2?'#786768':'#726169',.717+.231*R(),skin.wall)
     }
     beam(b,P(d,.077),Q(d,.077),.231,stone,.231,5,skin.brick)
     beam(b,P(d,-1.635),Q(d,-1.635),.201,oak,.201,6)
     for(let y of [.476,1.172])beam(b,P(d,y),Q(d,y),.079,y>1?gold:red,.078,5)
     beam(b,P(d,-.413),P(d,1.287),.142,red,.121,6,skin.wood)
     if(!j||j===n-1)jewel(b,...P(d,1.378),.166,.3,.166,gold,6,4)
     if(i%3===1&&j===1){
      beam(b,P(d,1.233),P(d,3.482),.097,oak,.093,6)
      beam(b,P(d-side*.72,3.328),P(d+side*.351,3.446),.096,red,.093,5)
      b.lantern(...P(d-side*.533,2.638),'#d64c21',1.153)
     }
    }
   }
  })
 }
 for(let [s,x,w,h,j,scale] of [
  [8389,35,14,11,1,1.35],[8421,38,14,9,0,1.48],[8445,54,22,19,4,1.96],
  [8460,34,12,13,3,1.911],[8491,47,16,24,1,1.46],[8519,38,14,27,0,1.244],
  [8552,54,24,38,0,1.331],[8524,63,31,47,2,1.524],[8411,-23,8,3,2,1.147],
  [8436,-36,14,-4,2,1.817],[8519,-29,11,4,3,1.169],[8559,-20,5,-5,0,1.311],
  [8599,-34,14,0,2,1.146],[8606,54,21,41,5,1.731],[8647,42,17,46,2,1.467],
  [8649,-41,17,8,1,1.26],[8678,-37,11,14,2,1.426],[8708,-31,10,36,0,1.016]
 ]){
  let q=t.sample(s,x)
  o.summit(q,w,t.sample(s).y+h,3,-q.heading,.803,scale,j)
 }
 // Foreground footholds along the base of the retaining wall.
 for(let i=1;i<=75;i++){
  const j=1+Math.floor(R()*(steps.length-1)),u=R()
  const [s,x,h]=steps[j-1],[e,w,k]=steps[j]
  const r=mix(s,e,u),d=mix(x,w,u)-4.426-R()*2.221
  let q=t.sample(r,d)
  const y=mix(h,k,u)-(2.339+R()*6.736)
  const peak=min(t.sample(r).y+10+R()*11.761,y)
  o.summit(q,min((d-11.301)*.61,5.31),peak,i%7===0?6:2,R()*PI,.992,R()>.62?.518+.592*R():0,i%3===0?5:i%4)
 }
 const mark=t.sample(8461,-19.711)
 mark.y=t.sample(8461).y-.671
 if(o.summit(mark,5.311,mark.y,3,-mark.heading,.883))inscription(o,mark,'上天梯',-1,5.23,10.2,'#e4b865','山',.811)
}
