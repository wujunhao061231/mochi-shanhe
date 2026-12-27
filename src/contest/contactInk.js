// The instant at which pigment meets a car. Keep the brief hard edge
// at the bumper. A second, looser pass is shed into the air and falls.
// This pass belongs only to a confirmed hit, never a block or forecast.
import {clamp,rng,smooth} from '../data.js'
import {cinnabar,ink,sides,honey,milk,ivory,gold} from './paper.js'
import {swept} from './swept.js'
import {percussion} from './percussion.js'
import {threadPrint} from './threadPrint.js'
import {edgePrint} from './blades.js'
import {mineralPrint} from './mineralPrint.js'
import {out,rake,brushBeat} from './engraving.js'
import {splinter} from './lastStroke.js'
import {eight} from './eightMarks.js'
import {remains} from './fallout.js'
import {fleck} from './ravel.js'
import {light,glint} from './filaments.js'
const {sin,cos,PI,abs,min,max,sqrt}=Math
const sea=[.394,.904,1],celadon=[.368,.992,.806],fire=[1,.453,.119],crimson=[.993,.269,.117],rose=[1,.678,.809]
const blue=[.133,.226,.397],red=[.392,.071,.041],mist=[.632,.869,1],green=[.062,.268,.183]
const roll=rng(121223)
const shreds=Array.from({length:157},(_,i)=>{
 const theta=i*2.39996+.391*roll()
 return {co:cos(theta),si:sin(theta),v:roll(),w:roll(),n:roll(),r:roll(),g:roll(),s:roll()}
})
const ease=t=>1-(1-clamp(t))**3
const elements={
 kick:[celadon,red],flock:[gold,red],axe:[honey,green],chalk:[crimson,ink],bloom:[fire,red],whelk:[rose,blue],
 bow:[honey,green],chord:[rose,red],sugar:[fire,red],spool:[mist,blue],
 lance:[crimson,red],shadow:[gold,ink],silk:[ivory,green],surge:[sea,blue],
 dragon:[sea,blue],sword:[celadon,green],leaf:[[.812,.971,.347],green],bead:[honey,red],
 type:[fire,ink],ball:[rose,red],knot:[crimson,red],reply:[ivory,green],fall:[mist,blue],tiger:[fire,red],arc:[sea,ink]
}
const warm=new Set([1,2,13,19,32,35,40,50])
function fling(p,q,x,y,z,r,f,k,lit,base,angle){
 const blade=q.mode==='sword'||q.mode==='leaf'||q.mode==='tiger'
 const ring=q.mode==='fan'||q.mode==='ring',silk=q.mode==='slice'||q.mode==='knot'||q.mode==='ball'
 const time=q.age
 const n=p.low?15:blade?43:39
 const sn=sin(angle),cs=cos(angle)
 const spray=(max(.04,1-smooth(time,.28,.622)))
 for(let i=0;i<n;i++){
  const v=shreds[(q.n*17+i)%157]
  const u=(time-.066*v.n*v.n)/(.262+.342*v.g)
  if(u<=0||u>=1)continue
  let a=v.co,b=abs(v.si)
  if(blade){
   const sign=a<0?-1:1
   a=sign*(.438+.727*abs(a));b=v.si*.543+v.n*.441
   const d=a*cs-b*sn
   b=b*cs+a*sn;a=d
  }
  if(!blade&&!silk&&i%4===0)b*=-.713
  const wide=r*(.867+v.r*2.22),fly=1-(1-u)**(1.63+2.17*v.w)
  const drop=(silk?2.891:2.09)*r*u*u
  const ex=wide*(a+.154*k)*1.317,ey=wide*(b+.19)+(ring?.211:0)
  const px=x+ex*fly,py=y+ey*fly-drop,pz=z+r*(-.316+v.s-.616*fly)-u*(2.399+v.v*4.057)
  if(py<.039)continue
  const scale=.352+.648*spray*(1-.82*u)
  const width=r*(.024+.081*v.w*v.w)*scale
  const tint=i%5===1?base:i%4===0?honey:i%3?lit:ivory
  const alpha=(1-smooth(u,.557,1))*(.793+.207*sin(3.14*u))
  const speed=(1-fly)*.219+.013,dx=ex*speed,dy=ey*speed-.219*r*u
  if(i%3===0||i%7===1){
   // Fast splinters. Keep a bright tip ahead of each coloured streak.
   fleck(p,px,py,pz,dx,dy,-u*.438,width*.764,tint,alpha)
   if(i%2)fleck(p,px+dx*.743,py+dy*.743,pz-u*.418,dx*.314,dy*.314,-u*.107,width*.671,milk,.986*alpha)
  }else if(silk&&i%2){
   const w=(.088+.102*v.s)*r
   const theta=v.r+8.7*u*k
   fleck(p,px,py,pz,w*sin(theta),w*cos(theta),.103,width*1.41,tint,alpha)
  }else{
   const w=width*(.719+.673*v.r)
   fleck(p,px,py,pz,w*(a+.039),w*(b-.811*u),.049,w,tint,alpha)
   if(!p.low&&v.n>.791&&v.w>.528)light(p,px,py,pz,width*3.39,lit,alpha*.748)
  }
 }
}

const edgeCodes=new Set([6,13,27,62])
const natural=new Set([0,1,4,9,29,40,53,56])
const threads=new Set([3,16,21,31,36,43,44])
const drums=new Set([2,12,19,30,32,35,38])
const minerals=new Set([15,48,50,51,52])
function talk(p,q,x,y,z,r,k,angle,lit,base){
 if(q.mode==='reply'||edgeCodes.has(q.id))return edgePrint(p,q,x,y,z,r,k,lit,base)
 if(q.id>=84)return splinter(p,q,x,y,z,r,k,lit,base)
 if(q.id>=64)return eight(p,q,x,y,z,r,k,lit,base)
 if(natural.has(q.id))return swept(p,q,x,y,z,r,k)
 if(threads.has(q.id))return threadPrint(p,q,x,y,z,r,k)
 if(drums.has(q.id))return percussion(p,q,x,y,z,r,k)
 if(minerals.has(q.id))return mineralPrint(p,q,x,y,z,r,k)
 const u=out(q.age/.19)
 for(let s of sides)rake(p,x,y,z,s*u*2.82,.69*u,-.72,s*1.42,.219*r,base,lit,brushBeat(q.age))
}
export function contactInk(p,q,d,local){
 const t=q.age,near=q.source===0,mode=q.mode
 if(!mode||t>.612||p.n>43500||!local&&!near&&(p.n>30300||abs(d)>30))return
 const force=clamp(q.force||1,.51,1.36)
 const r=(near?.978:local?.655:.761)*(.811+.223*force)*(1+smooth(abs(d),11,74)*.979)
 const k=-q.side||1
 const angle=k*(.48+.267*sin(2.787*q.n))
 const x=q.dx*.891,y=.871+r*.167,z=-2.584
 const family=elements[mode]
 const lit=family?.[0]||(warm.has(q.id)?fire:q.id===4||q.id===56||mode==='slice'?rose:sea)
 const base=family?.[1]||p.w[1]
 const f=1-smooth(t,.016,.134)
 const old=p.al
 if(local&&p.visor)p.al*=.865
 if(local&&q.id===56)p.al*=.728
 else if(!near&&!local)p.al*=.688
 if(t<.431){
  // A low splash lit against the road. The fracture is above the rear
  // axle, where it remains visible over the roof from a long chase shot.
  const u=ease(t/.25),v=1-smooth(t,.119,.395)
  if(!p.low){
   p.oval(x,.129,z,r*(.453+1.859*u),r*(.903+3.618*u),lit,.679*v,.061*k,PI/2,9,14)
  }
  light(p,x,y,z,r*(1.09+.687*u),base,.624*v)
  talk(p,q,x,y,z,r,k,angle,lit,base)
  if(f>.017){
   light(p,x,y,z-.174,1.391*r,lit,.626*f)
   light(p,x,y,z-.259,.821*r,ivory,.93*f)
   glint(p,x,y,z-.338,r*(.842+.326*u),milk,f*.834,-k*.143)
  }
 }
 if(near||local)remains(p,q,x,y,z-.193,r,k,lit)
 fling(p,q,x,y,z,r,f,k,lit,base,angle)
 p.al=old
}

// A blocked volley slides along the outside of the ward before it
// breaks away. Keep its open centre clear and leave the car untouched.
export function reflected(p,q,range){
 const t=clamp(q.age/q.life),drop=ease(t*1.41)
 const old=p.al,bend=q.side||1,scale=1+.646*smooth(abs(range),16,71)
 const pale=[.491,1,.937],dark=[.033,.217,.277]
 p.al*=1-smooth(t,.335,1)
 for(let k of sides){
  const x=k*(1.183+.589*drop)*scale
  const z=-2.673,y=.158+scale*(.924*drop+.329)
  const h=1.076*scale
  p.curve(k*.061,y-h,z,x*1.723,y,z-.262,k*.137,y+h,z,.148*scale,dark,.989,7,0,.063,.031,14)
  p.curve(k*.061,y-.945*h,z,x*1.679,y,z-.367,k*.131,y+h,z,.063*scale,pale,.999,2,0,.112,.033,14)
  for(let j=0;j<6;j++){
   const f=drop*(.65+.236*cos(3.271*j)),a=k*(1.312+1.391*f)*scale
   const dy=scale*((j-3)*.387+f*(.221+.714*cos(j*2.142)))
   fleck(p,a,y+dy,z-.526-1.16*f,.183*k*scale,.11*scale*bend,.116,.057*scale,j%2?ivory:pale,1)
  }
 }
 p.al=old
}
