import {inReach} from './clash.js'
import {badge} from './engrave.js'
import {charms,BELL,DRAGON,GROVE,FAN} from './catalog.js'
import {TAU} from '../util.js'
import {clamp,smooth,rng} from '../data.js'

// Ink spatters spread along the edges of the paper. Keep the vanishing
// point and timing marks clean, including in the narrowest cockpit.
const drops=(()=>{
 let rand=rng(747),list=[]
 for(let i=0;i<7;i++){
  let side=i%2?1:-1,y=.18+rand()*.59,x=.035+rand()*.101
  let spots=[]
  for(let j=0;j<29;j++){
   let k=rand(),f=rand(),angle=TAU*rand()
   spots.push([k*Math.cos(angle)*121,k*Math.sin(angle)*92,1.1+f**3*12*(1.35-k),.34+rand()*.61])
  }
  list.push({side,x,y,angle:.12+.59*rand(),spots})
 }
 return list
})()
export function smudge(g,w,h,a){
 let v=clamp(a.stain/1.873)
 if(!v)return
 const f=smooth(v,0,.85),t=smooth(1-v,0,.118)
 g.save()
 for(let d of drops){
  g.save()
  const x=(d.x-.059*v)*w
  g.translate(d.side>0?w-x:x,d.y*h+(1-v)*31)
  g.scale(d.side*(.3+.74*t),.3+.74*t);g.rotate(d.angle)
  g.globalAlpha=f*.51;g.fillStyle='#101820'
  g.beginPath();g.ellipse(10,0,126,52,-.13,0,TAU);g.fill()
  for(let [x,y,r,o] of d.spots){
   g.globalAlpha=f*o
   g.beginPath();g.ellipse(x-38*t,y,1.85*r,r,.1,0,TAU);g.fill()
  }
  g.restore()
 }
 g.restore()
}
import {ground} from '../wash/nib.js'
export function hand(r){
 let echo=null
 return function draw(g,w,h,events,text,disk,arc,keytag,seat){
  const a=r.me,alert=r.runes.threat,id=a.pouch,held=r.t-a.picked
  const x=seat?454:464,y=h-(seat?58:71)
  for(let e of events)if(e.type==='strike'||e.type==='parry'||e.type==='struck'||e.type==='refill'){
   echo={type:e.type,time:r.t,id:e.val,text:e.text}
  }
  function icon(k,size){
   g.drawImage(badge(k),-size,-size,size*2,size*2)
  }
  g.save()
  g.save()
  if(seat){g.translate(-7,h*.183);g.scale(.817,.817)}
  if(id>=0){
   g.save();g.translate(x,y);g.scale(.826,.826)
   const c=charms[id]
   const mark=inReach(r,a)
   const u=clamp(held/.329),size=41+Math.sin(u*Math.PI)*(1-u)*18
   disk(0,0,41,'#101f23c9')
   icon(id,size)
   if(mark!==null){
    const d=42.6+1.619*Math.sin(8.3*r.t)
    for(let j=0;j<4;j++){
     let u=j*TAU/4
     arc(0,0,d,u-.511,u+.51,'#ffda84',3)
    }
    const dir=id===GROVE?1:-1
    g.save()
    if(seat)g.translate(-191,-171)
    else g.translate(-31,held<1.985?-122:-85)
    ground(g,33,0,95,33,2,.848)
    text(mark+' m',39,0,18,'Din','#fff3c4','center')
    g.scale(.82,dir)
    g.beginPath();g.moveTo(8,8);g.lineTo(-1,-4);g.lineTo(8,1);g.lineTo(17,-4);g.closePath()
    g.fillStyle='#ffdf87';g.fill();g.restore()
   }
   if(held<1.985&&(!seat||mark===null)){
    let k=clamp((1.985-held)*3)
    g.save();g.globalAlpha=k
    g.translate(seat?-162:4,seat?-169:-79)
    ground(g,0,1,117,39,2,.795)
    text(c.name,0,-7*(1-u),23,'Brush','#fff4d1','center')
    g.restore()
   }
   if(held<.41){
    g.globalAlpha=clamp(1-held/.41)
    arc(0,0,40+held*71,0,TAU,c.light,2.76)
    g.globalAlpha=1
   }
   text('V',-34,29,21,'Song','#ffefc7','center',true,-.097)
   g.restore()
  }
  if(a.ward>0||a.sail>0){
   let guard=a.ward>0,v=guard?a.ward:a.sail,k=guard?BELL:0
   g.save()
   if(id>=0&&seat){g.translate(266,h-198);g.scale(.738,.738)}
   else g.translate(id>=0?x+84:x,id>=0?y-88:y)
   disk(0,0,29,'#0a1b28aa');icon(k,24)
   arc(0,0,28,-1.57,-1.57+TAU*clamp(v/(guard?4:2.303)),charms[k].light,3)
   if(!seat||id<0)text(v.toFixed(1),0,40,17,'Din','#ffefcf','center')
   g.restore()
  }
  g.restore()
  if(alert&&!a.omen&&a.h<1.782&&!a.guardBeat){
   // A bamboo trap is ahead, a travelling attack approaches from behind.
   // Keep the right-hand side free for the drift timer.
   const u=1-clamp(alert.eta/1.14),danger=alert.id
   g.save();g.translate(w*.5-186,h*(danger===GROVE?.534:.678))
   disk(0,0,25,'#441807bd');icon(danger,24.5)
   let inv=a.shield>0||a.ward>0||a.immune>0
   const col=inv?'#ffdc82':'#ff6a44'
   arc(0,0,26.2,0,TAU,'#fff7db',1.51)
   arc(0,0,26.5+17*(1-u),-1.57,-1.57+TAU*.99,col,2.4+2*u)
   g.rotate(danger===GROVE?Math.PI:0)
   g.fillStyle=col;g.beginPath();g.moveTo(-12,44);g.lineTo(0,38);g.lineTo(12,44);g.lineTo(0,32);g.closePath();g.fill()
   g.restore()
  }
  if(echo&&r.t-echo.time<.972){
   const q=(r.t-echo.time)/.972
   g.save();g.globalAlpha=clamp((1-q)*2.314)
   let shade=echo.type==='struck'?'#ffb699':echo.type==='parry'?'#ffdf8b':'#e3ffe6'
   g.translate(w*.5-193,h*.599-39*q)
   if(echo.type==='struck'||echo.type==='strike'||echo.type==='refill'){
    g.save();g.translate(-41,-1);icon(echo.id,16.5);g.restore()
   }
   text(echo.text,5,-1,26,'Brush',shade,'center')
   g.restore()
  }
  g.restore()
 }
}
