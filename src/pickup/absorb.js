import {Pen,honey,gold,ivory,milk,sides} from '../contest/paper.js'
import {clamp,rng,mix,smooth} from '../data.js'
const {cos,sin,max,min,abs,PI}=Math
const teal=[.092,.568,.592],moss=[.074,.172,.244],jade=[.386,.955,.806],foam=[.722,1,.904]
const R=rng(50194)
const motes=Array.from({length:66},(_,i)=>({
 side:i&1?-1:1,delay:R()*.167,phase:PI*R(),height:.616+1.37*R(),
 width:1.62+1.389*R(),depth:R()-.413,len:.284+.176*R(),size:.061+.116*R(),
 hue:[ivory,jade,gold,milk,foam,honey,moss][i%7]
}))

// A moving intake follows the wings. The channel on the side of the
// pearl opens first. There is a real change of depth along every stroke.
function draw(p,e,t){
 const x=clamp(e.offset||0,-5,5),full=e.after>=99.99
 const body=full?gold:jade,light=full?honey:foam,deep=full?[.704,.371,.116]:teal
 const flare=(1-smooth(t,.076,.31))*.91
 const wave=smooth(t,0,.334)
 const y=.126+.17*(1-wave)
 if(flare>.001){
  const w=.981+2.318*wave
  p.ring(.58*x*(1-wave),y,0,w,w*1.038,.371-.193*wave,deep,.84*flare,PI/2,0,.492,.98*PI*2,3,30)
  for(let side of sides){
   const theta=side===1?0:PI
   p.ring(.58*x*(1-wave),y,.086,w,w*.969,.081,light,flare,PI/2,0,theta+t*7.54,PI*.967,2,19,true)
   p.ring(.58*x*(1-wave),y+.014,.086,w+.143,w*1.12,.038,honey,flare*.928,PI/2,0,theta+t*8.35,PI*.644,2,17,true)
  }
 }
 const u=clamp(t/.376)
 if(u<1)for(const d of sides){
  const fade=(1-smooth(u,.511,1))*(.721+.259*smooth(d*x,-1.73,.47))
  for(let j=0;j<(p.low?3:6);j++){
   const strong=j===1,wire=j>1
   for(let k=0;k<=19;k++){
    const q=k/19
    const pos=mix(max(0,u*1.239-.371),min(1,.453+u*1.196),q)
    let z=1.851-4.02*pos-.216*j+.385*sin(PI*pos)
    let chord=sin(PI*pos),wave=sin(pos*3.31+u*2.18+.491*j)
    let X=x*(1-pos)**3+d*(.843+1.296*chord+.129*wave+j*.056)
    let Y=.6+.213*(1-pos)+.736*chord+.121*wave+.071*j
    let r=(.012+sin(PI*q)**1.12)*(j===0?.247:strong?.105:j===2?.049:.014)
    let hue=j===0?deep:strong?body:j===4?gold:light
    p.edge(X,Y,z,d*r*.564,r,r*.21,hue,fade*(wire?.96:.912),q*1.43,j===0?0:strong?1:2,k===0)
   }
  }
 }
 // Quick triangular bristles have a direction, not screen-aligned quads.
 for(let i=0;i<(p.low?27:motes.length);i++){
  const a=motes[(i+(e.order||1)*17)%motes.length],s=(t-a.delay)/a.len
  if(s<0||s>=1)continue
  const d=a.side,bow=sin(PI*s),sweep=smooth(s,0,.98),twist=a.phase+2.4*s
  const px=x*(1-sweep)*.703+d*mix(a.width,.798,sweep)+d*bow*(.586+.286*cos(twist))
  const py=.376+bow*a.height*.785+.169*sin(twist)+s*.286
  const pz=1.11+1.921*a.depth-s*3.223
  const bright=i%3===0||full&&i%2===0
  const size=a.size*(.37+.69*bow),c=bright?honey:a.hue
  const qx=cos(s*PI)*d*.57-d*sweep,qy=cos(PI*s)+.188
  const dx=size*qx,dy=size*qy,dz=-size*.971
  if(bright&&!p.low)p.oval(px,py,pz,size*.927,size*.7,c,.483*bow,.38,0,3,5)
  p.edge(px-dx*1.8,py-dy*1.8,pz-dz*1.8,0,.003,0,c,.52*bow,0,1,true)
  p.edge(px,py,pz,-dy*.404,dx*.381,size*.242,c,bow,1,2)
  p.edge(px+dx,py+dy,pz+dz,0,.002,0,c,bow,1,2)
 }
 const close=1-smooth(t,.21,.465)
 if(close>0)for(const d of sides){
  const t0=sin(clamp((t-.056)*3.168)*PI)
  p.oval(.962*d,.63,-2.417,.791*t0,.234*t0,light,close,.076*d,0,3)
  p.curve(.584*d,.584,-2.51,1.341*d,.756,-2.184,1.973*d,.972,-1.355,.052*t0,ivory,close,2)
 }
}
export function drinkBrush(scene,r){
 const p=new Pen(scene),queue=[]
 p.mesh.name='墨珠入砚';p.mesh.renderOrder=18
 return (events,hood,rear,prefs)=>{
  p.start()
  if(!prefs.fx){queue.length=0;p.finish();return}
  for(const e of events)if(e.type==='drop'){
   if(queue.length===5)queue.shift()
   queue.push({...e,time:e.time??r.t})
  }
  for(let i=queue.length-1;i>=0;i--){
   const e=queue[i],age=r.t-e.time
   if(age>.66||age<-.01){queue.splice(i,1);continue}
   if(r.me.scatter||rear)continue
   p.low=prefs.quality===0||queue.length>=4&&i<queue.length-2
   p.at(r.map,r.me,r.me.id,r.me.h,.738*r.me.yaw,.957)
   if(hood)p.visor=1
   // If a spell lands as the pearl is caught, keep the intake close to
   // the wheels. Leave the band above the bonnet free for the contact.
   const since=r.t-Math.max(r.duel?.contact??-1,r.duel?.stung??-1)
   const clash=1-smooth(since,.127,.376)
   if(clash>0&&!hood){
    p.al*=1-.263*clash
    p.py-=clash*.286
    p.px-=p.s*clash*.733;p.pz+=p.c*clash*.733
   }
   draw(p,e,Math.max(0,age)+.019)
  }
  p.finish()
 }
}
