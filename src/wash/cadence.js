// A moving bead of colour on the same line as the active key.
// The sound and this indicator share the fixed simulation clock.
// Read-only score: no key, scoring zone or extra action is implied.
import {aperture,psalm,scenes} from '../contest/scorebook.js'
import {clamp,smooth} from '../data.js'
import {until} from '../bespoke.js'
import {spot,bud,dryLine} from './nib.js'
const {abs,PI}=Math
const gold='#ffda83',ivory='#fff4d8',water='#9ce9da',muted='#e4dac073'
export function barSound(g,a,text){
 const b=a.focus,id=a.id
 if(id===66&&!b.fired){
  const j=b.scene
  for(let i=0;i<3;i++){
   const x=15+31*i,active=j===i
   text(scenes[i],x,-4,active?23:18,'Song',active?gold:'#fff4d8a4','center')
   if(active)dryLine(g,x-10,12,5+16*b.charge,3.4,ivory)
  }
  return true
 }
 if((id!==9&&id!==70&&id!==68)||b.fired)return false
 const shift=id===9,boat=id===70,step=shift?b.tide:b.j
 if(step>=3)return false
 const dt=shift?until(a):psalm(id,step)-b.age
 const width=shift?.312:aperture(id)
 const place=clamp(.797-dt*.797/(boat?1.416:shift?1.361:.818))
 const hot=abs(dt)<=width
 const hue=hot?gold:water
 const angle=-(.472+PI*place)
 const word=hot?shift?'踏潮':boat?'合桨':'轮指':b.glow>.29&&b.msg&&b.msg.length<=2?b.msg:shift?'候潮':boat?'候鼓':'听弦'
 text(word,4,-4,19,'Song',hot?gold:ivory)
 const left=58,dist=15
 for(let i=0;i<3;i++){
  const done=shift?i<b.count:!!(b.correct&(1<<i))
  if(i===step)bud(g,left+i*dist,-4,hot?5.7:4.4,hue)
  else if(done)spot(g,left+i*dist,-4,4.5,gold,-.831,.677)
  else if(i<step)dryLine(g,left-4+i*dist,-4,8,2.347,'#c18064')
  else spot(g,left+i*dist,-4,3.6,muted,-.769)
 }
 dryLine(g,1,13,144,2.92,'#e7e4cd94')
 dryLine(g,1,13,144*place,3.4,hue)
 const r=3.4+3.2*(1-smooth(abs(dt),0,width))
 spot(g,1+place*141,12,r*1.32,'#17302f',angle,.756)
 spot(g,1+place*141,12,r,hue,angle,.716)
 bud(g,114,12,hot?4.3:2.5,ivory)
 return true
}
