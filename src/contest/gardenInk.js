import {smooth,clamp} from '../data.js'
import {ivory,honey,gold,ink,sides} from './paper.js'
import {glint,light,droplet} from './filaments.js'
import {TEA,LOTUS} from './garden.js'
import {gap} from './brushwork.js'
const {abs,sin,cos,min,max,PI,sqrt}=Math
const flat=PI*.5,turn=PI*2
const tea=[.201,.329,.256],pool=[.197,.746,.647],mineral=[.562,.929,.826],foam=[.978,.964,.841]
const peony=[.996,.554,.673],crimson=[.725,.16,.267],rouge=[1,.848,.821]
function openPetal(p,a,r,w,up,c,u,tip,lighted){
 const dx=cos(a),dz=sin(a),n=p.low?4:8
 for(let j=0;j<=n;j++){
  const t=j/n,blade=max(0,sin(PI*t)),rim=t*blade
  const h=u+up*(t*t-.172*blade)
  const size=w*blade*(1.173-.241*t)
  p.edge(r*t*dx,h,r*t*dz,-dz*size,.048*rim,dx*size,c,.975,t*1.349,7,!j)
 }
 if(!p.low||lighted){
  p.curve(.117*dx,u+.043,.117*dz,r*dx*.71,u-.013,r*dz*.71,r*dx,u+up+.025,r*dz,w*.163,tip,.951,2,1,.11,.074,5)
 }
}
// 花叶的最外缘是实际判定半径。每一轮花瓣都有自己的尖端、花筋和明暗层。
function bloom(p,q){
 const t=q.age,k=q.side,spin=t*k*.22
 const caught=q.taken?clamp((t-q.taken)/.369):0
 const f=smooth(t,0,.232)*(1-.879*caught)
 const phase=q.from*1.67+spin,lift=sin(caught*PI)
 const {width:x,depth:z}=LOTUS
 for(let j=0;j<2;j++){
  const r=(1+.447*lift)*(.938+.171*j)
  p.ring(0,.129+j*.017,0,x*r,z*r,j?.043:.139,j?mineral:tea,.991,flat,0,phase-1.14*j,5.911,12,p.low?16:31,true)
 }
 for(let i=0;i<(p.low?1:2);i++){
  const n=i?6:p.low?7:10
  for(let j=0;j<n;j++){
   const a=turn*j/n+phase+.239*i,y=.162+.052*i+.848*lift
   const radius=(i?.917:1.396)*(.851+.149*sin(1.916*j+spin))*f
   openPetal(p,a,radius,(i?.328:.48)*f,i?.487:.17+.182*cos(j*2.39),i?j%2?rouge:peony:j%2?tealLeaf:pool,y,i?crimson:ivory,j%3===0)
  }
 }
 const y=.386+.788*lift
 p.ring(0,y,0,.372,.422,.132,gold,.978,flat,0,phase,turn,2,16)
 glint(p,0,y+.096,-.087,.493,honey,.98,phase)
 if(p.low)return
 for(let j=0;j<14;j++){
  const u=(t*.643+j*.618034)%1,a=phase+j*2.399
  const d=.247+.641*u+lift
  const X=d*cos(a),Z=d*sin(a)
  droplet(p,X,y+.856*u+.164*cos(j*1.734),Z,.046+.024*sin(j),a,.199,j%3===0?honey:rouge,sin(u*PI))
 }
}
const tealLeaf=[.089,.419,.385]
// 茶筅扫过后分成一绺一绺的雪沫，留白处可看到道路。涤去印记时，碎沫向上卷回。
function suds(p,q){
 const u=clamp(q.age/TEA.life),order=q.order,t=q.age
 const spent=q.taken?clamp((t-q.taken)/.393):0
 const r=(q.width||1.4)*(.963+spent*.51),s=q.side,h=sin(PI*spent)
 const f=smooth(t,0,.052)
 const phase=s*(order*2.1+t*3.456)
 for(let k of sides){
  const X=k*r,Y=.12+.114*u+.417*h
  p.curve(0,.124,1.097,X*.716,Y-.023,.844,X,Y*.84,-.771,.219,tea,.826*f,14,1,.826,.02)
  p.curve(0,.159,1.183,X*.781,Y+.241,1.086,X,Y+.157,-.986,.144,foam,.989*f,12,1,.846,.03)
  p.curve(0,.227,1.234,X*.784,Y+.227,1.127,X,Y+.176,-.71,.028,honey,.998*f,2,1,1,.067)
  p.curve(k*.221,.126,.627,X*.812,Y+.031,.796,X*.877,Y-.073,-1.163,.062,ivory,.911*f,2,1,.821,.055)
  const n=p.low?6:21
  for(let j=0;j<n;j++){
   const v=((j*.679+t*1.748)%1)
   const a=j*2.399+.447*phase
   const x=k*r*(.18+.756*((j*.771)%1))*(.876+v*.162)
   const z=.831-abs(x/r)*1.568-v*.857
   const lift=sin(PI*v)
   const y=Y+.05+lift*(.114+.294*abs(sin(a))+h)
   const scale=.026+.066*lift*(.187+.813*abs(cos(a*5)))
   p.oval(x,y,z,scale*1.273,scale,foam,.917*lift,a,.611,2,5)
   if(!p.low&&j%5===0)glint(p,x,y+.07,z,.127+.102*h,honey,lift,a)
  }
 }
 if(q.taken)p.ring(0,.135,0,r*.879,r*.866,.179,foam,.942*(1-spent),flat,0,phase,6.118,12,28,true)
}
export function gardenInk(p,r,hood,sparse,crowded){
 const d=r.duel,a=r.me
 if(!(d.sprays?.length||d.petals?.length))return
 for(let i=0;i<2;i++){
  const list=i?d.sprays:d.petals
  if(!list)continue
  for(const q of list){
   if(q.route!==a.route||p.n>39900)continue
   const dist=gap(r,a,q)*q.k
   if(dist>116||dist<-18)continue
   p.low=sparse||crowded||dist>51||p.n>23500
   p.at(r.map,q,q.id,0,0,smooth(q.life-q.age,0,q.taken?.288:.189))
   if(i)suds(p,q)
   else bloom(p,q)
  }
 }
}
export function lotusLift(p,m){
 const u=clamp(m.age/m.life),v=sin(PI*u)
 for(let k of sides){
  const x=k*(1.476+.709*v),y=.267+.828*v,z=-2.071-u*1.238
  light(p,x,y,z,.947,rouge,.51*v,.361*k)
  p.curve(x*.617,.087,1.569,k*2.284,.453,.176,x,y,z,.154,peony,v,12,1)
  p.curve(x*.631,.131,1.432,k*2.376,.341,-.573,x+.151*k,y+.017,z,.061,ivory,v,2,1)
  for(let j=0;j<(p.low?4:12);j++){
   const a=2.39996*j+u*2.79
   const dx=k*.651*cos(a)*u
   p.oval(x+dx,y+.17+v*.707*sin(a),z+u*sin(j)*1.584,.076,.203,j%2?mineral:peony,v,a,1.297,7,7)
  }
 }
}
export function fanTurn(p,a,b){
 const t=(b.age-b.caughtAt)/.468
 if(!(t>=0&&t<=1))return
 const f=sin(PI*t),k=b.caughtSide
 for(let j=0;j<(p.low?3:6);j++){
  const x=k*(2.653+t*1.882),y=.283+j*.127+.52*f,z=-1.614+.358*j
  p.curve(-k*.838,.109,-2.753,x*.652,.316,-4.31,x,y,z,j%2?.032:.133,j%3?ivory:pool,.886*f,j%2?2:12,1,.09,.055)
  if(!p.low)droplet(p,x,y,z,.052,j,1.38,honey,f)
 }
}
