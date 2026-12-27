import {ground,arcPen} from '../wash/nib.js'
import {clamp,mix,smooth} from '../data.js'
import {inkGround,paintMark} from '../marks.js'
import {loaded} from '../nitro.js'
import {COST,REPLY,PERFECT,WINDOW,RECOVERY,ready,returnTo} from './counter.js'
import {cover} from './binding.js'
import {selected} from './aim.js'
import {gap,scale} from './brushwork.js'
import {badge} from '../pickup/engrave.js'
const {abs,cos,sin,PI,max,min,sign}=Math
const gold='#ffde85',ivory='#fff4d5',朱='#ec653f',ochre='#feba69',blue='#abf7ed'

// Paired strokes of a swallow's tail. The open end always faces
// the player. Hairlines are offset from the loaded side of the brush.
function wing(g,x,y,dir,sy,tint,k=1){
 g.save();g.translate(x,y);g.scale(k*dir,k*sy)
 g.fillStyle='#191e24ae'
 for(let i=0;i<2;i++){
  g.beginPath()
  g.moveTo(-3,-2);g.bezierCurveTo(-11,9,-19,13,-29,16)
  g.quadraticCurveTo(-12,15,3,6);g.quadraticCurveTo(2,0,3,-23)
  g.quadraticCurveTo(0,-9,-3,-2);g.fill()
  g.translate(.46,-2.2);g.fillStyle=tint
 }
 g.strokeStyle=ivory;g.lineWidth=.95
 g.beginPath();g.moveTo(-21,11);g.quadraticCurveTo(-7,8,-1,2);g.lineTo(1,-15);g.stroke()
 g.restore()
}
function cloud(g,x,y,width,opacity=1){
 ground(g,x,y,2*width,38,0,opacity)
}
function feather(g,x,y,front,side,q,f,hot){
 g.save();g.translate(x,y)
 let u=clamp((f-q.since)/.914)
 g.globalAlpha=(.79+.188*+q.aimed)*min(1,(q.until-f)*3.57)*(.61+.39*smooth(u,0,.108))
 const a=1-.132*u+.238*(1-u)**6
 g.scale(a,a)
 inkGround(g,0,0,28,q.id)
 paintMark(g,q.id,0,0,45)
 const tint=hot?朱:q.aimed?ochre:ivory
 g.scale(side,-front)
 const offset=(1-u)*7
 wing(g,27,21+offset,1,-1,tint,1.132)
 g.strokeStyle=tint;g.lineWidth=1.8
 g.beginPath();g.moveTo(32,5);g.bezierCurveTo(33,-9,29,-28,2,-31);g.stroke()
 g.restore()
}
// Two peripheral marks at most, even if the whole grid casts.
function nearby(g,w,h,r,a){
 let l=null,k=null,ls=-1,ks=-1,rev=r.reverse?-1:1
 for(let q of a.calls){
  if(!q||q.until<=r.t||q.route!==a.route)continue
  let score=q.until-r.t+q.aimed*.617+1.26*(a.omen>0&&a.foe===q.id)
  if(q.side*rev<0){if(score>ls){ls=score;l=q}}
  else if(score>ks){ks=score;k=q}
 }
 if(l)feather(g,55,h*(l.front*rev>0?.376:.562),l.front*rev,-1,l,r.t,a.omen>0&&a.foe===l.id)
 if(k)feather(g,w-55,h*(k.front*rev>0?.389:.566),k.front*rev,1,k,r.t,a.omen>0&&a.foe===k.id)
}
function readyMark(g,r,a,text){
 if(a.cool>0||a.skill||a.v<1)return
 const b=selected(r,a)
 if(!b)return
 const d=gap(r,a,b)*scale(r,a),side=Math.sign(d||1)
 const tone=cover(b)||b.parryArc?'#c1d2d2':gold
 cloud(g,4,0,61,.889)
 g.save();g.translate(-26,2);g.rotate(-PI*(d>0?.25:1.25))
 wing(g,4,3,1,1,tone,.431)
 g.restore()
 text(Math.round(abs(d))+' m',10,-1,18,'Din',ivory,'center')
}
function warning(g,r,a,x,y,text){
 let t=a.eta,side=-a.evasive*(r.reverse?-1:1),front=-a.foeDir*(r.reverse?-1:1)
 const safe=cover(a,t)||a.parryArc>t
 const live=ready(a),now=t<=WINDOW-.033&&live
 const late=now&&t<=PERFECT&&!safe
 const color=safe?blue:now?gold:朱
 g.save()
 g.translate(x+side*184,y+(front<0?34:-39))
 g.scale(1.01+.122*(1-clamp(t/.732)),1.01+.122*(1-clamp(t/.732)))
 inkGround(g,0,0,31,a.foe)
 const stroke=clamp(1-t/.784)
 const span=.441+2.583*stroke
 for(const dir of [-1,1]){
  const centre=front*PI*.5
  arcPen(g,0,0,29.6,centre,centre+dir*span,'#172021',6.11)
  arcPen(g,0,0,29.1,centre,centre+dir*span,color,late?5.75:4.17)
 }
 if(a.foeMode==='item'&&r.runes?.threat)g.drawImage(badge(r.runes.threat.id),-23,-23,46,46)
 else paintMark(g,a.foe,0,0,43)
 // The jaws meet at impact. Gold indicates when a tap can succeed.
 const rad=28+22*clamp(t/.747)
 for(let d=-1;d<2;d+=2)wing(g,d*rad*.861,front*rad*.718,d,front,color,late?1.077:.864)
 if(live&&!safe||a.parryArc){
  inkGround(g,0,42,16.4,2)
  text('G',0,42,late?25:22,'Din',safe?blue:now?gold:ivory,'center')
 }else if(a.parryLock&&!a.reply&&!safe){
  text(Math.ceil(a.parryLock),0,37,17,'Din',ivory,'center')
 }
 g.restore()
}
export function lookout(r){
 let result=null,when=-3
 return function draw(g,w,h,events,text,seat){
  if(r.actors.length<2||r.phase!=='run')return
  const a=r.me
  if(a.done||a.out||a.scatter)return
  for(let e of events){
   let word=e.type==='graze'?'掠锋':e.type==='riposte'?'回锋':e.type==='borrow'?'借势':e.type==='clash'?'相消':
    e.type==='deflect'?'卸力':e.type==='landedSpell'?'命中':e.type==='tagged'?'受击':null
   if(word&&(r.t-when>.244||e.type!=='landedSpell')){result=word;when=r.t}
  }
  g.save()
  nearby(g,w,h,r,a)
  g.save();g.translate(seat?232:293,h-(seat?110:137));readyMark(g,r,a,text);g.restore()
  if(a.omen&&a.eta>=0&&a.foe>=0&&!a.guardBeat&&!a.spanFlight){
   warning(g,r,a,w*.5,h*(seat?.458:.59),text)
  }
  if(a.reply>0&&(returnTo(r,a)||loaded(a))){
   const can=returnTo(r,a),pair=can&&loaded(a),v=a.reply/REPLY
   g.save();g.globalAlpha=clamp(a.reply*4)
   g.translate(w*.5,h*(seat?.212:.827))
   cloud(g,0,0,pair?145:92,.963)
   if(can){
    text('G',pair?-95:-32,-1,21,'Din',gold)
    text('回锋',pair?-72:-9,-1,20,'Song',ivory)
   }
   if(loaded(a))text('Shift',pair?2:-48,-1,17,'Din',gold)
   if(loaded(a))text('借势',pair?56:5,-1,20,'Song',ivory)
   g.strokeStyle=gold;g.lineWidth=2
   g.beginPath();g.moveTo(-86*v,18);g.lineTo(86*v,18);g.stroke()
   g.restore()
  }else if(result&&r.t-when<.691){
   let f=(r.t-when)/.691
   g.save()
   g.globalAlpha=smooth(1-f,0,.59)
   text(result,w*.5-184,h*(seat?.46:.595)-27*f,29,'Brush',result==='受击'?'#ff9972':gold,'center')
   g.restore()
  }
  if(a.parryLock>0){
   const d=a.parryLock/RECOVERY,x=seat?319:377,y=h-(a.skill||seat?(seat?160:189):137)
   inkGround(g,x,y,16,2)
   text('G',x,y-1,17,'Din',a.parryArc?gold:'#e3ddce','center')
   g.strokeStyle=a.parryArc?blue:'#f1d797';g.lineWidth=2
   g.beginPath();g.arc(x,y,16,-PI/2,-PI/2+PI*2*(1-d));g.stroke()
  }
  g.restore()
 }
}
