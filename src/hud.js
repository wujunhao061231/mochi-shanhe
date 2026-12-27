import {fair} from './paths/horseShadow.js'
import {loaded,reading} from './nitro.js'
import {navigation,liftWash} from './wash/guide.js'
import {lookout} from './contest/lookout.js'
import {airReadout} from './hangtime.js'
import {spindrift} from './spray.js'
import {junctionCue} from './world/cues.js'
import {hand,smudge} from './pickup/hand.js'
import {charms} from './pickup/catalog.js'
import {powerMeter} from './powerMeter.js'
import {roadbook} from './roadbook.js'
import {feats} from './feats.js'
import {brushLayer} from './brush.js'
import {canvas,PI,TAU} from './util.js'
import {CARS,firing,MODES,clamp,mod,smooth,mix,damp,fmt,rng} from './data.js'
import {ground,arcPen,rice,dryLine,spot} from './wash/nib.js'
import {figures} from './wash/figures.js'
import {inkGround} from './marks.js'
import {paintedTool,routeBrush} from './wash/signs.js'
import {speedWash,inkFuel} from './wash/meter.js'
import {routeAt} from './forks.js'
import {secondaryMark} from './marks.js'
import {CN} from './data.js'
import {by,root,action,circle} from './ui.js'

export function raceHUD(r,prefs){
 root.className='race'
 root.innerHTML='<div class="tools">'+paintedTool('camera','切换视角 · C')+paintedTool('pause','暂停 · Esc')+'</div>'
 const track=r.map,car=CARS[r.me.id],tour=r.p.mode===2,tt=r.p.mode===1
 const nearMap=navigation(track),watch=lookout(r),mist=spindrift(track),cue=junctionCue(),writes=brushLayer(),meter=feats(r,prefs),loot=r.runes&&hand(r)
 let aloft=false
 let toast=null,section=null,combo=0,flash=0,severity=0,skillFX=0,lit=0
 let pauseFade=0,progress=0,clock=0,windClock=0,zoomBoost=0,lastW=0,w=0,h=0,g,ratio=0,port=false
 let notes=roadbook(track,r)
 let fuelGrade=0,changedAt=-1
 let seatMode=false,topBar,zero,route=routeBrush(track),fog
 function text(str,x,y,n,font='Song',col='#fffbef',align='left',shadow=true,skew=0){
  g.save()
  g.translate(x,y);g.transform(1,0,skew,1,0,0)
  g.textAlign=align;g.textBaseline='middle'
  if(font==='Din'){font='Song';n*=.886}
  g.font=n+'px '+font+',serif';g.fillStyle=col
  if(shadow){g.shadowColor='#101512ca';g.shadowBlur=n*.12;g.shadowOffsetY=1}
  g.fillText(str,0,0);g.restore()
 }
 function line(x,y,x1,y1,c,w=1){
  g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.stroke()
 }
 function disk(x,y,r,c){
  g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()
 }
 function arc(x,y,r,start,end,c,width=2){
  g.strokeStyle=c;g.lineWidth=width;g.beginPath();g.arc(x,y,r,start,end);g.stroke()
 }
 function panel(x,y,w,h,c,seed=0){
  ground(g,x+w*.451,y+h*.49,w*1.13,h*1.123,c.startsWith('#9b')?3:seed%3,.934)
 }
 function keytag(x,y,word,n=15){
  let w=Math.max(word.length*.61*n,n)+n*.928
  ground(g,x,y,w*1.17,n*1.84,1,.96)
  text(word,x,y,n,'Song',rice,'center',false)
 }
 function compose(e){
  let a=r.me
  if(e.type==='letter'||e.type==='mend')return writes.show(e.text,(e.type==='mend'?'补笔':'集字')+'　'+r.scroll.count+' / 8','集',5)
  if(e.type==='sieve'&&e.val===3)return writes.award('成卷','','墨',3)
  if(e.type==='seal')return writes.show(e.text,'拾得画印','印',4)
  if(e.type==='survive')return writes.show('过关','余 '+e.val+' 辆赛车','胜',5)
  if(e.type==='launch')return writes.show('风行','','启',2)
  if(e.type==='blast')return writes.show('破风',e.text,'驰',4)
  if(e.type==='trick')return writes.award('飞天',prefs.feats?'':'凌空回旋','飞',3)
  if(e.type==='charm')return writes.show(e.text,'',charms[e.val].seal,3)
  if(e.type==='art')return writes.show(e.text,'',secondaryMark(r.p.art||0),2)
  if(e.type==='skill')return writes.show(['游龙','朱凤','金城','飞天','踏雪','逐日','竹风','回光','踏关','潮生'][a.id]||car.cue,'',a.id,4)
  if(e.type==='lap')return writes.show('山河',e.text,'驰',5)
  if(e.type==='bank'&&e.val>=2)return writes.award('连笔',e.val+' 连漂　+'+r.brush.bank,'墨',2)
  if(e.type==='apex')return writes.show('藏锋','弯心加时 2.5 秒','墨',2)
  if(e.type==='drift'||e.type==='driftMark'){
   const caption='漂移 '+e.duration.toFixed(2)+' 秒 · '+Math.round(e.meters)+' 米'
   return writes.award('行云',caption,'墨',3)
  }
  if(e.type==='moonCatch')return writes.award('逐月',prefs.feats?'':'护身 2 秒','追',4)
  if(e.type==='starRoll')return writes.award('摘星','','飞',4)
  if(e.type==='loft')return writes.award('扶摇','','风',3)
  if(e.type==='onbeat')return writes.show('合拍','','蜀',4)
  if(e.type==='reversal')return writes.show('回锋','','鲤',4)
  if(e.type==='chain')return e.val?writes.show('飞梭','','锦',4):writes.show('乘风','','追',3)
  return false
 }
 function notice(events){
  const a=r.me
  if(!prefs.fx||events.some(e=>e.type==='reset')){
   writes.clear()
   aloft=false
  }
  if(prefs.fx&&a.air>.163&&!aloft){
   aloft=true
   if(!a.spinDir)writes.award('凌空','','飞',1)
  }
  for(let e of events){
   if(e.type==='bank'&&events.some(v=>v.type==='drift'))continue
   if(['touchTone','wardTone','beadSeat','flyingBrush','repelled','incoming','brace','crossfire','caught','borrow','riposte','graze','clash','tagged','landedSpell','deflect','chime','resonate','pluck','drum','collect','strike','struck','parry','refill'].includes(e.type))continue
   // 护栏擦碰由车侧的短墨迹反馈，保留前方路面的明暗，不铺受击红幕。
   if(e.type==='hit'&&!e.rail){
    const pulse=.288*(e.force??1)
    if(pulse>flash){flash=pulse;severity=e.val}
   }
   if(e.type==='qing'||e.type==='nightBell')continue
   if(e.type==='tuned'||e.type==='plume'||e.type==='warp'||e.type==='flick'){lit=.43;continue}
   if(e.type==='drop'||e.type==='charge'||e.type==='refill')lit=.36
   if(['count','finish','drop','jump','boost','charge','pad','pass','bump','hit','guard','reset','land','precision','takeoff'].includes(e.type))continue
   if(prefs.feats&&!prefs.fx&&['drift','trick'].includes(e.type))continue
   if(prefs.fx&&compose(e)){toast=null;continue}
   if(e.type==='charm'||e.type==='route')continue
   if(writes.state&&['bank','drift','art','chain','launch','blast'].includes(e.type))continue
   if(e.type==='letter'||e.type==='mend')e={...e,text:(e.type==='mend'?'补笔':'拾得')+'「'+e.text+'」'}
   if(e.type==='region'){section={...e,t:2.55};continue}
   if(typeof e.text!=='string'||!e.text.trim())continue
   if(toast?.type==='skill'&&toast.t>.38&&e.type!=='seal')continue
   let n=e.type==='seal'||e.type==='lap'?2.06:1.25
   toast={...e,t:n,max:n}
  }
  if(!a.air)aloft=false
 }
 function top(a){
  const rank=r.place,ang='#e5c37b'
  g.save()
  g.translate(0,port?31:26)
  if(r.scroll){
   let k=r.scroll,q=k.letters[k.next]
   panel(-12,0,371,107,'#102024dc')
   text('寻章集字',30,25,17,'Song',ang)
   text(k.count+' / 8',142,24,26,'Din','#fff5d7')
   text(fmt(r.t),224,25,23,'Din','#fff8e1')
   for(let i=0;i<8;i++){
    let c=k.letters[i],x=45+i*34+(i>3?12:0)
    let active=i===k.next,tint=c.state===1?'#ffefc1':c.state===2?'#9df5da':c.state<0?'#ff8b73':active?'#ffd77a':'#c4c2afaa'
    if(c.state>0){g.fillStyle=c.state===1?'#892d1e':'#1d6356';g.fillRect(x-15,48,30,35)}
    if(c.state<0)line(x-13,80,x+13,51,'#ff8069b0',2.29)
    if(active)line(x-13,87,x+13,87,tint,2.6)
    text(c.word,x,66,29,'Brush',tint,'center')
   }
   if(q){
    let s=q.s-a.s,m=Math.max(0,Math.round(s))
    let hint=q.f?(q.route?q.f.name:'主路'):q.x<0?'左侧':'右侧'
    if(q.f&&a.s>q.f.s&&a.route!==q.route)hint='已分岔'
    else if(q.route&&a.route===q.route)hint='中间'
    panel(-12,108,275,45,'#172322a1')
    text('「'+q.word+'」 '+hint,18,130,19,'Song','#fff0b3')
    text(m+' m',222,130,20,'Din','#fff8da','right')
   }
   if(!k.restored&&k.missed.length){
    const y=q?178:136
    keytag(43,y,'B',17);text('补笔  −60% 氮气',68,y,18,'Song',a.nitro>=60?'#ffe085':'#f7f2e1')
   }
  }else if(r.brush){
   let k=r.brush
   panel(-12,0,322,113,'#102024d9')
   text('泼墨漂移',28,24,16,'Song',ang)
   text(k.score,26,70,56,'Din','#fff7e5','left',true,-.08)
   text(fmt(k.remaining,1),175,32,28,'Din',k.remaining<22?'#ff9773':'#f5eccc')
   const next=k.targets.find(n=>k.score<n)
   for(let i=0;i<3;i++){
    g.save();g.translate(183+i*27,65);g.rotate(PI/4)
    g.fillStyle=k.targets[i]<=k.score?'#ffce76':'#fff2c948';g.fillRect(-6,-6,12,12);g.restore()
   }
   if(next)text('/ '+next,173,89,18,'Din','#f7edd1')
   if(k.pending>3||k.streak>0){
    let t=1+.25*Math.min(4,Math.max(0,k.combo-(k.pending>3?0:1)))
    panel(-11,114,248,50,'#102024c2')
    text('× '+t.toFixed(2),28,137,23,'Din','#ffe2a0')
    text(k.pending>3?'+'+Math.round(k.pending*t):k.combo+' 连漂',113,138,24,k.pending>3?'Din':'Song','#fff4e0')
    line(25,162,202,162,'#1b2527ad',5);line(25,162,25+177*k.streak/2.25,162,'#fed370',4)
   }
  }else if(!tour&&!tt){
   panel(-12,0,262,85,'#102024cf')
   figures(g,rank,44,42,52,rank===1?'#ffdc84':rice)
   text('/ '+(r.knock?.active||6),78,51,29,'Din','#fffdf1cf','left',false,-.08)
   line(120,20,112,67,'#e5dab074',1)
   if(r.knock){
    let k=r.knock,d=k.gates[k.round]-a.s
    const risk=rank===k.active&&d<630
    text(k.round>=4?'终点':'第'+CN[k.round]+'关',139,26,16,'Song',ang)
    text(d>0?Math.ceil(d)+' m':'已过关',139,54,d>0?26:21,d>0?'Din':'Song',risk?'#ff987b':'#fff9e4')
    panel(-11,83,232,44,risk?'#9b291bdc':'#142223b3')
    text(d<0?'已过关 · 等待淘汰':risk?'末位 · 立即超车':'末位淘汰',28,105,18,'Song','#ffefcc')
   }else{
    text('圈数',140,26,15,'Song',ang)
    text(1+Math.min(r.split.length,r.p.laps-1)+' / '+r.p.laps,140,53,31,'Din','#fff9e4')
    text(fmt(r.t),32,115,31,'Din')
   }
  }else{
   panel(-12,0,234,84,'#0c2021c4')
   if(r.trial){
    let q=r.trial
    text(q.z.name,26,23,23,'Brush',ang)
    if(q.fault)text('走入'+q.picked,26,55,19,'Song','#ffb197')
    else if(q.entered)text(fmt(q.elapsed),26,55,27,'Din',q.passed?'#ffe18b':'#fff9e4')
    else text(Math.max(1,Math.ceil(q.z.s-a.s))+' m',26,55,27,'Din')
   }else{
    text(tour?'山河漫游':'个人计时',26,23,18,'Song',ang)
    text(tour?r.stats.seals.length+' / 4 画印':fmt(r.t),26,53,27,tour?'Song':'Din')
   }
   if(tt){
    let best=r.record?.time||r.record?.trail?.length*.1
    if(best){
     panel(-12,84,239,104,'#172d30a3')
     text('车影 '+fmt(best,1),29,142,18,'Song')
     let delta=r.delta||0
     text(delta<-.005?'领先':delta>.005?'落后':'持平',29,109,16,'Song','#fff3d8')
     text((delta<-.005?'−':delta>.005?'+':'')+Math.abs(delta).toFixed(2)+' s',81,109,26,'Din',delta<0?'#92f4d5':delta>0?'#ffbc94':'#fffbea')
    }
    text('第 '+(Math.min(r.p.laps,r.split.length+1))+' / '+r.p.laps+' 圈',30,best?171:111,17)
   }
  }
  g.restore()
  if(!port){
   let x=w*.5,y=41,W=Math.min(320,w*.273)
   let q=tour?mod(a.s/track.L,1):clamp(a.s/r.total)
   if(prefs.roadbook)return notes(g,a,w,q,text,line,disk,prefs.camera===3&&!r.reverse)
   if(prefs.camera===3&&!r.reverse)x=w*.341
   text(track.course.name,x,y,25,'Brush','#fffae8','center')
   y+=26
   line(x-W/2,y,x+W/2,y,'#15262499',5)
   line(x-W/2,y,x+W/2,y,'#fff8db89',2.1)
   line(x-W/2,y,x-W/2+q*W,y,'#ffe08a',4)
   disk(x-W/2+q*W,y,5.5,'#ffc75c');disk(x-W/2+q*W,y,2.842,'#fffde9')
   text(Math.floor(q*100)+'%',x+W/2+13,y-1,16,'Din')
  }
 }
 function miniMap(a){
  let size=port?130:148
  let x=port?w-165:w-196,y=port?128:111
  g.save()
  g.translate(x,y);g.scale(size/100,size/100)
  g.lineJoin='round';route(g,a)
  if(r.trial){
   const z=r.trial.z
   g.lineWidth=3.72;g.strokeStyle='#ffd478';g.beginPath()
   for(let i=0;i<=78;i++){
    let [u,v]=track.xy(z.s+(z.e-z.s)*i/78,100,z.lane)
    if(i)g.lineTo(u,v);else g.moveTo(u,v)
   }
   g.stroke()
  }
  let [sx,sy]=track.xy(r.trial?.z.e||0)
  dryLine(g,sx-4,sy,8,3.2,'#e1b96f')
  if(!r.scroll&&!r.trial)for(let it of track.items){
   if(it.kind!=='seal'||r.stats.seals.includes(it.which))continue
   let [u,v]=track.xy(it.s)
   disk(u,v,2.18,'#efae47')
  }
  for(let b of [...r.actors.slice(1),r.ghost]){
   if(!b||b.out||b.done)continue
   let [u,v]=track.xy(b.s,100,b.route)
   disk(u,v,3.15,'#212326');disk(u,v,2.5,b.isGhost?'#9cfffa':'#f6ede0')
  }
  if(r.scroll){
   for(let c of r.scroll.letters){
    if(c.state)continue
    let [u,v]=track.xy(c.s,100,c.route)
    disk(u,v,c.i===r.scroll.next?4.33:2.98,'#461c0b')
    disk(u,v,c.i===r.scroll.next?3.33:2.26,c.i===r.scroll.next?'#ffce52':'#eeb05f')
   }
  }
  let pos=track.xy(a.s,100,a.route)
  g.translate(...pos);g.rotate(track.sample(a.s,0,0,{},a.route).heading+a.yaw)
  g.beginPath();g.moveTo(0,-7.67);g.lineTo(-5.61,5.1);g.lineTo(0,3.4);g.lineTo(5.61,5.1);g.closePath()
  g.strokeStyle='#ffffff';g.lineWidth=1.3;g.stroke()
  g.fillStyle='#e23b17';g.fill()
  g.restore()
 }
 function speedo(a){speedWash(g,w,h,a,r,text)}
 function stream(a,dt){
  zoomBoost=damp(zoomBoost,firing(a)?1:0,7,dt)
  if(!prefs.fx)return
  const rush=smooth(a.v,74,121)
  windClock+=dt*(1+.2*rush)
  let n=zoomBoost*.82+.26*rush
  if(n>.03){
   let rand=rng(812)
   g.save();g.translate(w*.5,h*.425)
   for(let j=0;j<92;j++){
    let theta=rand()*TAU
    let size=rand()*.25+.07
    let offset=mod(windClock*(1.4+rand()*2.3)+rand(),1)
    let x=Math.cos(theta)*w*.611,y=Math.sin(theta)*h*.647
    let start=.54+offset*.63
    g.globalAlpha=(.24+rand()*.54)*offset*n
    line(x*start,y*start,x*(start+size),y*(start+size),j%3?'#fff8dd':car.fx,rand()*2.5+.4)
   }
   g.restore()
  }
  if(r.p.track===3){
   const R=rng(819)
   g.save()
   for(let i=0;i<125;i++){
    let t=mod(R()+clock*(.148+a.v*.007)*R(),1)
    g.globalAlpha=.16+.61*t
    let x=mod(R()+clock*.038,1)*w,y=t*h
    line(x,y,x+1,y+1+t*2,'#ffffff',1+R()**3*1.6)
   }
   g.restore()
  }
 }
 function prompts(a,dt){
  let x=w/2
  if(r.phase==='count'||r.t<.692){
   let n=Math.ceil(r.count)
   if(n>3)n=3
   let delta=r.phase==='run'?r.t:1-(r.count-n+1)
   g.save();g.translate(x,h*.37)
   let s=1+smooth(1-delta,.7,1)*.27
   g.scale(s,s)
   g.globalAlpha=r.phase==='run'?clamp(1.35-2*r.t):clamp(1.62-delta*.86,.46,1)
   inkGround(g,0,0,76,2)
   arcPen(g,0,0,70,-1.41,4.216,'#fff1cabe',3.1)
   arcPen(g,0,0,67,-1.44,-1.44+TAU*clamp(delta+.06),'#ffcf68',7.6)
   if(n===1){
    let now=r.count<.761&&r.count>.075
    arcPen(g,0,0,76,-1.44+TAU*.075,-1.44+TAU*.761,now?'#ffda58':'#fff4c399',now?6:3)
    if(now&&!r.startHeld)text('松开踏板',0,104,22,'Song',rice,'center')
   }
   if(n>0)figures(g,n,0,-3,91)
   else text('出发',0,-4,84,'Brush',rice,'center')
   g.restore()
   return
  }
  const branch=a.route?track.forks[a.route-1]:routeAt(track,a.s)
  const remaining=branch?branch.s-mod(a.s,track.L):-10
  let target=r.scroll?.letters.find(c=>!c.state&&c.f&&(c.f===branch||c.f===branch?.pair))
  if(r.trial&&branch&&remaining>0){
   const z=r.trial.z
   target={word:'',route:z.f===branch||z.f===branch.pair?z.lane:0,trial:true}
  }
  let showDist=target?254:branch?.pair?231:clamp(a.v*2.38+37,152,221)
  if(section?.t>0){
   section.t-=dt
   if(a.route||a.h>.153)section=null
  }
  if(branch&&remaining>0&&remaining<showDist){
   cue(g,branch,target,remaining,showDist,text,a,seatMode?w*.359:x,port?157:116)
  }else if(section?.t>0){
   g.save()
   g.globalAlpha=clamp(Math.min((2.6-section.t)*4,section.t*1.75))
   text('「'+section.text+'」',w/2,port?135:115,32,'Brush','#fff7db','center')
   g.restore()
  }
  if(toast?.t>0){
   toast.t-=dt
   let t=toast,k=clamp(t.t/t.max)
   let y=h*.262
   g.save();g.globalAlpha=clamp(Math.min(k*3.37,7.7*(1.06-k)))
   let s=t.type==='skill'||t.type==='seal'
   let line1=(t.type==='seal'?'拾得画印 · ':'')+t.text
   let sz=s?37:30
   ground(g,x,y,Math.max(138,line1.length*sz+64),55,0,.771)
   text(line1,x,y-4*(1-k),sz,'Brush',s?'#ffe0a6':'#fffdf3','center')
   g.restore()
  }
  if(!prefs.feats){
   if(a.driftTime>.093)text(a.driftTime.toFixed(2)+' s　'+Math.round(a.driftDist)+' m',x,h*.814,22,'Din','#fff7d4','center')
   else if(a.air>.13)text('凌空　'+a.air.toFixed(2)+' s',x,h*.814,22,'Brush','#ffecb6','center')
  }
  if(flash>.001){
   flash-=dt
   let grad=g.createLinearGradient(severity<0?0:w,0,severity<0?.26*w:.74*w,0)
   grad.addColorStop(0,'rgba(251,56,23,'+clamp(flash*1.6)+')');grad.addColorStop(1,'rgba(251,56,23,0)')
   g.fillStyle=grad;g.fillRect(0,0,w,h)
  }
 }
 function draw(ctx,width,height,dt,ev){
  g=ctx;clock+=dt
  port=width/height<.97
  ratio=port?Math.min(width/660,height/970):Math.min(width/1410,height/804)
  w=width/ratio;h=height/ratio
  g.save()
  g.scale(ratio,ratio)
  g.clearRect(0,0,w,h)
  let seat=prefs.camera===3&&!r.reverse
  if(ctx.canvas.width!==lastW||!fog||h!==zero||seatMode!==seat){
   seatMode=seat
   fog=g.createLinearGradient(0,0,0,h)
   fog.addColorStop(0,seat?'#081c2864':'#081c28af');fog.addColorStop(.25,'#0b162100')
   fog.addColorStop(.64,'#0b162100');fog.addColorStop(1,seat?'#08182020':'#081820b3')
   zero=h;lastW=ctx.canvas.width
  }
  g.fillStyle=fog;g.fillRect(0,0,w,h)
  if(!seat)liftWash(g,h)
  notice(ev)
  stream(r.me,dt)
  mist?.(g,w,h,dt,r.me,prefs,r.reverse)
  if(prefs.fx&&r.me.stain)smudge(g,w,h,r.me)
  top(r.me);miniMap(r.me)
  const grade=loaded(r.me)?(reading(r.me)===100?2:1):0
  if(grade!==fuelGrade){if(grade>fuelGrade)changedAt=r.t;fuelGrade=grade}
  if(prefs.camera!==3||r.reverse){speedo(r.me);inkFuel(g,w,h,r.me,r,text,lit,r.t-changedAt)}
  nearMap(g,r,h,dt,seat)
  g.save()
  if(seat){g.translate(-7,h*.183);g.scale(.817,.817)}
  powerMeter(g,w,h,r,text,line,disk,arc,keytag)
  g.restore()
  if(loot)loot(g,w,h,ev,text,disk,arc,keytag,seat)
  prompts(r.me,dt)
  meter.draw(g,w,h,ev)
  if(prefs.fx){
   const paper=r.me.roadArt?.lamp
   const vase=r.map.id===10&&r.me.route===4&&mod(r.me.s,r.map.L)>5180
   writes.paint(g,w,h,dt,vase||!!paper?.ride&&paper.side>0&&r.t-paper.ride<fair.ride)
  }
  watch(g,w,h,ev,text,seat)
  lit=Math.max(0,lit-dt)
  g.restore()
 }
 return {draw,writes}
}
