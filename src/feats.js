import {arcPen,pen,spot,bud,ground} from './wash/nib.js'
import {figures} from './wash/figures.js'
import {flightDelta} from './hangtime.js'
import {KUN_FLIGHT,COPTER_FLIGHT,RAFT_FLIGHT,canSpin} from './grade.js'
import {canvas,PI,TAU} from './util.js'
import {clamp,mix,rng,smooth} from './data.js'
import {flyingCircle,stamp} from './inscriptions.js'

const rice='#fff6db',amber='#ffd377',cyan='#9af5ec'
const tone=['#fcf1cb','#a2ebcf','#9fdef1','#ffcf74']
const start=.718*PI,sweep=PI*1.563
let layers
function makeLayers(){
 if(layers)return layers
 const paint=(w,h,fn)=>{
  let c=canvas(w*2,h*2)
  c.scale(2,2);c.translate(w/2,h/2);fn(c)
  return g=>g.drawImage(c.canvas,-w/2,-h/2,w,h)
 }
 const ink=(g,col,seed,wide)=>{
  let R=rng(seed)
  for(let i=0;i<425;i++){
   let y=R()*2-1,p=1-y*y
   let f=R()*.263+.63
   let l=-wide*Math.sqrt(p)*(R()*.296+.715),right=wide*Math.sqrt(p)*f
   g.globalAlpha=.31+.43*R()
   g.strokeStyle=col
   g.lineWidth=R()*2.51+.71
   let start=y*57+Math.sin(y*9)*2.1+1.7*R(),end=y*67-5
   g.beginPath();g.moveTo(l,start);g.quadraticCurveTo(-4,y*71,right,end);g.stroke()
  }
  for(let i=0;i<68;i++){
   let a=R()*TAU,b=.81+.372*R()
   g.globalAlpha=.13+.417*R()
   g.fillStyle=col
   g.beginPath();g.ellipse(Math.cos(a)*wide*b,Math.sin(a)*b*65,1+R()**3*6,.4+R()*2,-.46,0,TAU);g.fill()
  }
  g.globalAlpha=1
 }
 const drift=paint(354,248,g=>{
  ink(g,'#13221f',391,132)
  flyingCircle(g,0,0,82,.218,'#132725',3013,.31)
  arcPen(g,0,0,90,start,start+sweep,'#172927e1',9)
  arcPen(g,0,0,90,start,start+sweep,'#ffedb36e',3.1)
  arcPen(g,0,0,96,start+.093,start+sweep-.17,'#ffedb3bd',1.8)
  for(let m of [.58,.94]){
   g.save();g.rotate(start+sweep*m)
   pen(g,[[81,0,.3],[87,-1.4,1.8],[94,-.3,1.38],[98,0,.25]],rice,73,8,.86,.973);g.restore()
  }
 })
 const air=paint(366,203,g=>ink(g,'#0e323a',3441,149))
 const crest=paint(164,116,g=>{
  const path=new Path2D('M-67 30C-12 26 -16 9 23 14 C45 17 46 -6 34 -12 C22 -18 13 -4 23 0 C-1 -6 21 -39 46 -24 C65 -14 63 14 42 23 C14 36 -5 17 -67 30 M-53 13 C-26 6 -25 -19 4 -15 C1 4 9 7 9 7 M-12 30 C13 30 43 44 72 9')
  for(let [width,c] of [[7,'#17424ae5'],[2.3,'#85e6de'],[.82,'#fff4bd']]){
   g.lineWidth=width;g.lineCap='round';g.strokeStyle=c;g.stroke(path)
  }
 })
 const crane=paint(176,92,g=>{
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   g.fillStyle='#f7f1d1';g.fill(new Path2D('M-1 0 C17 -22 30 -19 50 -8 Q66 1 77 -3 C48 7 27 -18 5 7 L-3 10 Z'))
   g.fillStyle='#294951';g.fill(new Path2D('M40 -13 Q63 1 78 -3 L90 -7 Q62 4 48 -3 Z'))
   g.restore()
  }
  g.strokeStyle='#fff8d7';g.lineWidth=4.4
  g.stroke(new Path2D('M13 18 Q2 9 0 3 Q-5 -6 -2 -16 Q3 -23 4 -12'))
  g.fillStyle='#cb3423';g.beginPath();g.arc(0,-17,3,0,TAU);g.fill()
 })
 layers={air,crest,crane,drift}
 return layers
}
function chars(g,word,x,y,n,col=rice,font='Brush',slant=0){
 g.save();g.translate(x,y);g.transform(1,0,slant,1,0,0)
 g.font=n+'px '+font+',serif';g.textAlign='center';g.textBaseline='middle'
 g.shadowColor='#122829';g.shadowBlur=4;g.shadowOffsetY=1
 g.fillStyle=col;g.fillText(word,0,0)
 g.restore()
}
function glitter(g,px,py,seed,phase,colour,flight){
 let R=rng(33157+seed)
 g.save()
 for(let i=0;i<21;i++){
  let u=(R()+phase)%1,k=R()<.5?1:-1
  let x=px+k*(5+u*(8+R()*37)),y=py-u*(7+R()*43)+R()*8
  g.globalAlpha*=.93
  g.fillStyle=i%2?colour:rice
  g.beginPath()
  g.ellipse(x,y,(1-u)*3.66+.1,(1-u)*1.28+.23,flight?-.62:.54,0,TAU);g.fill()
 }
 g.restore()
}
function driftFrame(g,d,t,fx,art){
 const tint=tone[d.level],p=clamp(d.charge),stop=start+sweep*p
 art.drift(g)
 g.save()
 arcPen(g,0,0,90,start,stop,tint,8.6)
 arcPen(g,0,0,87,start+.01*Math.min(.1,p),stop,rice,2.6)
 const x=90*Math.cos(stop),y=90*Math.sin(stop)
 g.translate(x,y);g.rotate(stop+.23)
 bud(g,0,0,5.681,tint,rice)
 g.restore()
 if(fx&&d.live)glitter(g,x,y,173,t*1.76,tint,false)
 let name=d.hand||['蓄力','一段','二段','满势'][d.level]
 chars(g,name,-1,-40,19,tint,'Song')
 figures(g,d.dist.toFixed(0),-32,42,17,tint,39,false)
 chars(g,'米',-3,42,15,rice,'Song')
 figures(g,d.angle,35,42,17,rice,29,false)
 arcPen(g,54,34,2.7,-1.87,4.37,rice,1.97)
 spot(g,13,42,1.98,amber,-.57,.73)
}
function flightFrame(g,d,t,fx,art){
 let wave=fx?Math.sin(5.26*t):0
 art.air(g)
 g.save()
 for(let k of [-1,1]){
  g.save()
  g.scale(k,1);g.translate(113+wave*4,-7+2*wave)
  g.scale(.624,.683)
  art.crest(g);g.restore()
 }
 g.translate(-3,(d.feathers||!fx?-74:-49)+.93*wave)
 g.scale(.57,.57+.093*wave)
 art.crane(g)
 g.restore()
 if(fx)for(let k of [-1,1])glitter(g,k*98,15,20+k,t*.675,amber,true)
 if(d.feathers||!fx)chars(g,d.feathers?'借风':'凌空',-3,-42,28,d.feathers?amber:rice)
 let low=(d.measure===1?'爬升':d.measure===-1?'下降':d.live?'离地':'最高')+' '+(d.live?d.height:d.peak).toFixed(1)+' 米'
 chars(g,low,-2,44,18,cyan,'Song')
}
import {savedTime} from './contest/tempo.js'
export function feats(r,prefs){
 let d=null,art=makeLayers()
 function draw(g,w,h,events){
  const a=r.me,t=r.t
  let type=a.air>.049||a.air>0&&a.jump===8&&a.skims?.n>1?'air':a.driftTime>.086?'drift':''
  if(type&&(!d||type!==d.type||!d.live))d={type,start:t-.033,live:true,peak:0,pulse:-5,level:0,last:0,age:0}
  if(!d)return
  const air=d.type==='air'
  let end=events.find(e=>e.type===(air?'land':'drift'))
  if(air&&a.plumes){
   if(d.feathers!==a.plumes)d.pulse=t
   d.feathers=a.plumes
  }
  if(!type&&d.live&&!air&&prefs.fx&&end){d=null;return}
  if(!type&&d.live){
   d.live=false;d.until=t+(air?1.311:d.time>.31?.936:.28)
   d.stamp=air?end?.trick?'旋':'落':a.wall>0?'断':!d.level?'止':'收'
   d.tip=air?end?.precision?(end.trick?'回旋 · 稳落':'稳落 · 回气'):end?.trick?'回旋落地 · 追加冲刺':end?.natural&&!end.val?'掠过坡顶':'落地冲刺':a.wall>0?'擦墙中断':a.exit>0?'出弯冲刺':''
   if(air&&end?.skim)d.tip='三叠 · 回气'
   if(air&&d.feathers===3)d.tip='三羽齐收 · 回气'
   if(air&&events.some(e=>e.type==='moonCatch'))d.tip='逐月 · 护身 2 秒'
   const star=air&&events.find(e=>e.type==='starRoll')
   if(star)d.tip=savedTime(star.saved)||'摘星 · 稳落'
   if(air&&events.some(e=>e.type==='turnWork'&&e.key==='plume'&&e.stage==='land'))d.tip='归阵 · 借风'
   d.time=end?.duration||d.time
   if(air&&end?.peak!=null)d.peak=Math.max(d.peak,end.peak)
   if(end?.meters)d.dist=end.meters
   if(end?.level)d.level=end.level
   d.pulse=t
  }
  if(type){
   d.time=air?a.air+(a.jump===8?a.skims?.elapsed||0:0):a.driftTime
   d.measure=a.spanFlight?.soar?1:a.spanFlight?.drop?-1:0
   d.height=flightDelta(a);d.peak=Math.max(d.peak,d.height,a.airPeak||0)
   d.dist=a.driftDist;d.angle=Math.round(Math.abs(a.slipAngle)*180/PI)
   if(!air)d.hand=a.wingTurn?'掠燕':a.lineBrake?'侧滑':a.freeDrive&&a.brake?'减速':a.sailSlip?'惯性':a.lateBrake?'点刹':a.driveSlide?'借势':a.flipTime>0?'换向':''
   d.charge=a.driftCharge
   if(a.driftTier!==d.level||Math.floor(d.time)>d.last)d.pulse=t
   d.level=a.driftTier;d.last=Math.floor(d.time)
   d.tip=air?(a.jump===KUN_FLIGHT&&!a.spinDir?'化鹏':a.jump===COPTER_FLIGHT&&!a.spinDir?'提翼':a.jump===9&&!a.spinDir?(a.lastBeat?.double?'双鼓齐鸣':'踏鼓'):a.jump===8&&!a.spinDir?['','点水','双叠','三叠'][a.skims?.n||0]:a.spanFlight?a.spanFlight.title:a.spinDir?'凌空回旋':a.jump===4?'越岭':canSpin(a,r.map.sample(a.s,0,0,{},a.route))?'空格 · 回旋':''):''
  }
  if(air&&d.live&&r.map.id===7&&a.spanFlight?.soar&&r.wheel?.hit&&r.t-r.wheel.t<2.51)d.tip='星门 · 回旋'
  if(air&&d.live&&a.jump===RAFT_FLIGHT)d.tip=a.raft?.byOther?'借浪':'点筏'
  if(air&&d.live&&a.jump===13&&!a.spinDir)d.tip=a.roadArt?.bilge?.count===2?'双潮连跃':'借涌'
  if(air&&d.live&&d.feathers)d.tip=['','一羽','双羽','三羽齐收'][d.feathers]
  if(!d.live&&t>=d.until||events.some(e=>e.type==='reset')){d=null;return}
  if(!prefs.feats)return
  const fx=!!prefs.fx,u=fx?smooth(t-d.start,0,.182):1,out=d.live?0:1-smooth(d.until-t,0,.274)
  let kick=fx?Math.sin(PI*clamp((t-d.pulse)*3.87)):0
  g.save()
  g.globalAlpha=clamp(u*2)*(1-out)
  const center=air?Math.min(w*.121,178):Math.min(w*.103,161)
  let sway=fx&&d.live?(air?-clamp(d.height*1.95,0,22):a.slipAngle*9):0
  g.translate(center-(fx?(1-u)*76:0),h*.49+sway-(fx?18*out:0))
  const magnify=.883+u*.061+kick*.024
  g.scale(magnify,magnify)
  if(fx&&!air)g.rotate(-.045-.031*a.slipAngle)
  if(air)flightFrame(g,d,t,fx,art)
  else driftFrame(g,d,t,fx,art)
  let tint=air?cyan:tone[d.level]
  const [sec,partial]=d.time.toFixed(2).split('.')
  const big=40+kick*3
  const gap=sec.length===1?-26:sec.length===2?-17:-11
  figures(g,sec,gap-(sec.length===1?17:28),1,big,tint,sec.length===1?33:54)
  spot(g,gap,17,2.98,tint,-.41,.86)
  figures(g,partial,gap+24,5.5,31+kick,tint,42)
  chars(g,'秒',gap+59,12,17,rice,'Song')
  if(!d.live&&d.stamp){
   let scale=fx?1+.58*(1-smooth(t-d.until+(air?1.31:.94),0,.212)):1
   stamp(g,air?91:77,air?-34:-54,38*scale,d.stamp)
  }
  if(d.tip){
   let n=d.tip.length*18+42,y=air?87:95
   ground(g,0,y,n+7,37,1,.83)
   chars(g,d.tip,0,y,17,amber,'Song')
  }
  g.restore()
 }
 return {draw}
}
