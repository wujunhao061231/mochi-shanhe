import {paintRing} from './wash/signs.js'
import {ground,dryLine} from './wash/nib.js'
import {barSound} from './wash/cadence.js'
import {charges} from './abilities.js'
import {CARS,ARTS,clamp,smooth} from './data.js'
import {paintMark,inkGround,secondaryMark} from './marks.js'

// The broken ring follows the time in the current technique. During
// recovery the picture stays as a pale underdrawing below the seconds.
export function powerMeter(g,w,h,r,text,line,disk,arc,keytag){
 const a=r.me,b=a.focus,id=a.id,main=CARS[id],art=ARTS[r.p.art||0]
 const lime='#ffdf93',ivory='#fff6e6',tint=main.fx
 const live=a.skill>0
 const x=293,y=h-72
 function sign(x,y,r,index,key,seconds,t,active,color){
  const ready=seconds<=0
  g.save();g.translate(x,y)
  let k=ready?color:'#d5dad4',d=r*1.69
  inkGround(g,0,0,r*1.06,index)
  g.save()
  if(!ready)g.globalAlpha=.219
  if(active){
   const pulse=Math.sin(raceTime*5.6)
   g.rotate(-.038*pulse);d*=1.02+.036*pulse
  }
  paintMark(g,index,0,-1,d)
  g.restore()
  if(!ready)text(seconds<1?Math.max(.1,seconds).toFixed(1):Math.ceil(seconds-1e-8),0,-2,r*(seconds<1?.831:1.03),'Din','#fff5e3','center',true,-.066)
  // A loaded tip and a dry trailing edge. Leave the lower left open
  // for the key; the stroke always travels in the same direction.
  const u=clamp(t)
  paintRing(g,r,u,k,active,!ready)
  text(key,-r*.857,r*.736,17,'Song','#ffefc7','center',true,-.103)
  g.restore()
 }
 const raceTime=r.t
 sign(x,y,39.5,id,'E',live?0:a.cool,live?a.skill/main.duration:1-a.cool/main.cd,live,live?tint:lime)
 sign(x+87,y+2,33,secondaryMark(r.p.art||0),'Z',a.secondary,1-a.secondary/art.cd,false,'#ffedc3')
 if(!live)return
 const count=b?.count||0,n=charges[id]
 let gauge,word=main.skill
 if(b){
  if([12,17,18,20].includes(id))gauge=clamp(b.charge||0)
  if(id>=24&&!b.fired){
   if(b.charge>0)gauge=clamp(b.charge)
  }
  if(b.glow>0&&b.msg)word=b.msg
  if(id>=64&&b.fired&&!(b.glow>0))return
 }
 g.save();g.translate(x-33,y-72)
 ground(g,76,-3,187,46,0,.916)
 if((id===68||id===70||id===66||id===9)&&barSound(g,a,text)){
  text(a.skill.toFixed(1)+' s',147,-3,18,'Din',ivory,'right')
  g.restore();return
 }
 text(word,1,-2,19,'Song',b?.glow>0?lime:ivory)
 text(a.skill.toFixed(1)+' s',148,-2,20,'Din',tint,'right')
 if(n){
  let amount=id===22?b.petals:count
  let width=(115-(n-1)*5)/n
  if(id===65)gauge=clamp(3*b.charge-amount)
  else if(id===71)gauge=clamp(b.water-amount)
  else if(id===73)amount=b.coating
  else if(id===77||id===76&&amount===3||b.fired)gauge=0
  for(let j=0;j<n;j++){
   let u=j*(width+5)
   let color=j<amount?lime:id===9&&j<b.tide?'#d9674e':'#f2f3de6a'
   dryLine(g,u,14,width,4,color)
   if(id===73&&b.raised&&b.charge)dryLine(g,u,14,width*b.charge,4,ivory)
   else if(j===amount&&gauge)dryLine(g,u,14,width*gauge,4,tint)
  }
 }
 if(gauge!==undefined&&!n){
  dryLine(g,0,14,146,4,'#cdddd866');dryLine(g,0,14,146*gauge,4,gauge===1?lime:tint)
 }
 g.restore()
}
