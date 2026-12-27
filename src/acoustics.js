import {driftSweep} from './driveCues.js'
import {currentInk} from './atelier/cobalt/edition.js'
import {works} from './atelier/ink/folio.js'
import {reedSound} from './atelier/ink/reedSound.js'
import {waterSound} from './atelier/cobalt/surge.js'
import {resonance} from './resonance.js'
import {environmentVoices} from './soundfields.js'
import {rollingVoices} from './rolling.js'
import {coverAt} from './shelter.js'
import {samples,shaftHz} from './bank.js'
import {CARS,firing,clamp,damp,mix,rng,smooth} from './data.js'
import {gear,red} from './transmission.js'

export function decode(ctx,uri){
 const encoded=uri.slice(uri.indexOf(',')+1)
 if(typeof Uint8Array.fromBase64==='function')return ctx.decodeAudioData(Uint8Array.fromBase64(encoded).buffer)
 const chars=atob(encoded)
 const raw=new Uint8Array(chars.length)
 for(let i=0;i<chars.length;i++)raw[i]=chars.charCodeAt(i)
 return ctx.decodeAudioData(raw.buffer)
}
// Timbres: crank speed, induction, low body, upper harmonics, exhaust rasp.
// Each profile blends different field recordings under load.
const timbres=[
 [1.00, .72,.79,.58,.48],[1.075,.65,.85,.76,.76],
 [.848,.914,1.24,.42,.24],[1.026,.87,.83,.64,.602],
 [.934,1.143,.648,.475,.43],[1.092,.65,.856,.855,.68],
 [1.127,1.14,.59,.47,.74],[.911,.94,1.082,.68,.452],
 [.871,1.23,1.039,.71,.193],[1.155,.7,.751,.739,.825],
 [1.063,1.076,.58,.57,.79],[1.033,1.2,.87,.43,.545],
 [.917,.758,1.07,.412,.536],[1.216,1.19,.648,.687,.794],
 [.885,.898,1.15,.49,.311],[1.069,.678,.916,.8,.81],
 [1.03,.848,.794,.683,.56],[.912,1.139,1.08,.779,.36],
 [1.011,.837,.711,.359,.53],[.807,1.22,1.28,.914,.32],
 [.90,1.183,.939,.463,.32],[1.165,.954,.664,.575,.775],
 [1.055,1.23,.647,.45,.441],[.968,1.024,.91,.609,.463],
 // 浑天仪、斗拱、蓑笠、虎符、折扇、端砚、陶埙、盘长结
 [1.03,.754,.904,.646,.716],[.898,.902,1.16,.674,.325],
 [.912,1.175,.878,.44,.353],[.926,.816,1.154,.767,.447],
 [1.098,1.115,.687,.631,.742],[.867,.823,1.218,.477,.246],
 [.854,1.046,1.174,.359,.216],[1.089,.936,.836,.704,.666],
 // 面具、影戏、笙、鼓、水袖、螺钿、编钟、香炉
 [.941,1.038,1.128,.782,.364],[1.11,1.138,.654,.584,.823],
 [1.181,.819,.724,.622,.809],[.818,1.074,1.282,.793,.243],
 [1.146,1.209,.636,.456,.658],[.984,.943,.926,.571,.561],
 [.882,.768,1.111,.589,.59],[.846,1.121,1.206,.415,.268],
 // 驼铃、嘉禾、油纸伞、绣球、两仪、水轮、驿传、风箱
 [.918,1.167,1.08,.692,.308],[.93,1.031,1.012,.531,.405],
 [1.066,1.104,.783,.462,.661],[1.143,.94,.753,.747,.761],
 [1.017,.781,.861,.621,.676],[.902,1.181,1.023,.557,.348],
 [1.191,1.046,.736,.731,.845],[1.106,1.252,.873,.849,.473],
 // 弈、连环、印、字、算珠、毫、秤、石
 [.888,.749,1.127,.418,.435],[1.075,.858,.862,.632,.701],
 [.84,.903,1.261,.572,.25],[1.042,.927,.878,.681,.48],
 [1.12,.818,.805,.7,.69],[1.138,1.081,.719,.57,.738],
 [.961,.863,1.039,.542,.462],[.809,1.129,1.259,.676,.277],
 // 青丘、玄武、女娲、司南、海市、如意、越剑、百草
 [1.107,1.052,.759,.719,.717],[.79,1.012,1.31,.78,.185],
 [1.021,1.162,.732,.618,.59],[1.073,.876,.849,.696,.683],
 [.952,1.134,.95,.447,.462],[1.038,1.076,.83,.582,.532],
 [1.129,.758,.865,.772,.799],[.963,1.148,.847,.435,.42],
 // 角弓、游鲲、灯、榫、琵琶、点蓝、龙舟、漏刻
 [1.084,.854,.884,.733,.698],[.842,.873,1.218,.415,.357],
 [1.083,1.017,.753,.483,.57],[.896,1.239,1.094,.694,.254],
 [1.14,.851,.731,.558,.808],[1.026,.96,.888,.587,.424],
 [.998,1.138,1.07,.744,.518],[.917,.974,1.165,.564,.279],
 // 糖画、镜、空竹、枪、绒花、牦牛、日晷、洛书
 [1.14,1.184,.79,.657,.781],[.941,.794,1.126,.559,.432],
 [1.203,1.172,.683,.671,.824],[1.097,.838,.878,.823,.67],
 [1.043,1.035,.716,.528,.61],[.781,1.236,1.29,.849,.261],
 [1.013,.837,.947,.483,.621],[1.058,.988,.916,.587,.517],
 // 蚕、蜻蜓、水犀、手卷
 [.978,1.074,.808,.612,.478],[1.204,.937,.708,.731,.839],
 [.815,1.131,1.311,.746,.244],[1.012,.864,.954,.544,.57],
 // 翠屏、雷钺、蹴鞠、冰嬉、法螺、点茶、墨斗、虬松
 [1.034,.926,.804,.593,.494],[.817,1.163,1.243,.635,.386],
 [1.128,.84,.714,.78,.637],[1.183,1.124,.604,.512,.656],
 [.909,1.193,1.108,.344,.316],[.971,1.138,.912,.541,.269],
 [.931,.873,1.049,.734,.551],[.844,1.076,1.173,.427,.346],
 // 石桥、步摇、唢呐、打铁花
 [.869,.922,1.236,.562,.354],[1.14,.824,.718,.616,.571],
 [1.048,1.166,.839,.738,.564],[.922,.879,1.161,.649,.647]
]
if(timbres.length!==CARS.length)throw Error('Missing engine voicing')
const smoothParam=(param,end,time,dt=.023)=>param.setTargetAtTime(end,time,dt)
export function soundstage(ctx,fx){
 let pack,seed=rng(1089),voices={},priorGear=1,priorLoad=0,engineOn=false,lastHit=-1,prevTime=-1,spin=0
 let post=null,depth=0
 const gain=(n,to)=>{let g=ctx.createGain();g.gain.value=n;g.connect(to);return g}
 const filter=(type,hz,q,to)=>{let f=ctx.createBiquadFilter();f.type=type;f.frequency.value=hz;f.Q.value=q;f.connect(to);return f}
 const pan=(pos,to)=>{let p=ctx.createStereoPanner();p.pan.value=pos;p.connect(to);return p}
 const cabin=filter('lowpass',14600,.674,fx)
 const main=gain(0,cabin),cars=gain(.936,main)
 const water=waterSound(ctx,main),reeds=reedSound(ctx,main)
 const surfaceTone=rollingVoices(ctx,main),field=environmentVoices(ctx,main,decode)
 const orderTone=resonance(ctx,filter,cars)
 const exhaust=filter('lowpass',3900,.53,orderTone.inlet),mechanical=filter('highpass',64,.35,exhaust)
 const sub=filter('lowpass',1340,.7,orderTone.inlet),treads=filter('lowpass',3600,.51,main)
 const track=gain(.88,main),far=filter('lowpass',2450,.18,main)
 // Cabin slapback and roadside echoes, short enough to leave space for music.
 let wall=gain(0,cabin)
 for(let [side,delay,coef] of [[-.93,.026,.138],[.82,.042,.132],[-.6,.087,.076],[.78,.123,.043]]){
  let del=ctx.createDelay(.37);del.delayTime.value=delay
  cars.connect(del);del.connect(filter('lowpass',2280,.62,pan(side,gain(coef,wall))))
 }
 function loop(name,id,out,pos=0){
  let b=ctx.createBufferSource(),bus=pan(pos,out),power=gain(0,bus)
  let [start,len]=samples[id]
  b.buffer=pack;b.loop=true;b.loopStart=start;b.loopEnd=start+len
  b.connect(power);b.start(ctx.currentTime,start+seed()*.83*len)
  voices[name]={b,g:power.gain,p:bus.pan}
 }
 const ready=decode(ctx,ASSET.pulse).then(buf=>{
  pack=buf
  loop('idle','idle',sub)
  loop('low','low',sub,.074)
  loop('cruise','cruise',sub,-.132)
  loop('deep','deep',sub,-.06)
  loop('mid','mid',mechanical,.098)
  loop('racing','racing',mechanical,-.126)
  loop('high','high',mechanical,.112)
  loop('howl','v12',mechanical,-.21)
  loop('rub','grip',treads,-.4);loop('rubR','grip',treads,.4)
  loop('squeal','scrub',treads,.1)
  loop('asphaltL','gravel',track,-.82)
  loop('asphaltR','gravel',track,.84)
  loop('air','rush',filter('lowpass',1200,.6,track))
  loop('zip','scrub',track)
  for(let i=0;i<5;i++)loop('bot'+i,i%2?'mid':'racing',far)
 }).catch(e=>console.warn('采样解码失败',e))
 function play(key,amp,rate=1,side=0,delay=0,to=fx){
  if(!pack)return
  let s=ctx.createBufferSource();s.buffer=pack
  let out=pan(side,to)
  let m=gain(amp,out);s.playbackRate.value=rate
  s.connect(m);s.start(ctx.currentTime+delay,...samples[key])
  s.onended=()=>{s.disconnect();m.disconnect();out.disconnect()}
 }
 function event(e,a){
  const t=ctx.currentTime
  if(!pack)return
  let side=clamp(e.val||0,-1,1)
  if(a&&works[a.id]){
   switch(e.type){
    case 'pad':case 'boost':case 'chain':case 'resonate':
     reeds.beat(a.id,works[a.id],1.072);play('pass',.087,1.432,.164,.087);return
    case 'skill':case 'blast':reeds.beat(a.id,works[a.id],.957);return
    case 'drift':reeds.beat(a.id,works[a.id],.715);return
   }
  }
  if(a&&currentInk(a.id)){
   switch(e.type){
    case 'resonate':case 'pad':case 'boost':case 'chain':
     water.surge(1.088);play('pass',.104,1.457,-.23,.073);return
    case 'drift':water.surge(.709);return
   }
  }
  switch(e.type){
   case 'bump':{
    const f=e.force??.53
    play('snap',.091+.127*f,.839+.053*seed(),side*.69)
    break
   }
   case 'hit':{
    if(t-lastHit<(e.rail?.28:.165))return
    lastHit=t
    const f=e.force??1
    if(e.rail){
     // 只从接触侧传来一声短擦，经轮胎低通混音，省去金属重击的双响。
     play('grind',.22*f,1.54+.07*seed(),side*.68,0,treads)
     break
    }
    play('snap',.576*f,.506+.13*seed(),side*.56)
    play('grind',.317*f,.74+seed()*.866,side*.83,.015)
    if(f>.41)play('snap',.274*f,1.096,-side*.153,.046)
    break
   }
   case 'land':{let k=e.hard||.84;play('snap',.389*k,.422+seed()*.107);play('grind',.31*k,.94,-.126,.066);break}
   case 'pass':play('pass',.33,1.7+.16*seed(),seed()>.5?.43:-.44);break
   case 'jump':play('zoom',.331,1.395);break
   case 'blast':case 'skill':play('rev',.398,.823,-.46);play('pass',.282,1.21,.47,.08);break
   case 'resonate':case 'pad':case 'boost':case 'chain':play('blow',.318,1.37);play('pass',.215,1.69,.25,.09);break
   case 'drift':play('blow',.28,1.56,.17);break
   case 'launch':play('zoom',.27,1.21);break
   case 'guard':play('snap',.36,1.023);break
  }
 }
 function set(name,volume,ratio,x,rate=.046){
  let v=voices[name],t=ctx.currentTime
  if(!v)return
  smoothParam(v.g,volume,t,rate)
  if(ratio!==undefined)smoothParam(v.b.playbackRate,ratio,t,.026)
  if(x!==undefined)smoothParam(v.p,clamp(x,-1,1),t,.09)
 }
 function update(r,paused,camera=0,playhead=null){
  if(!pack)return
  const now=ctx.currentTime,dt=clamp(now-prevTime,0,.102)
  prevTime=now
  if(!r||paused){
   if(engineOn){field(null);smoothParam(main.gain,0,now,.054);smoothParam(wall.gain,0,now,.043)}
   if(engineOn){water.run();reeds.run(0)}
   engineOn=false;post=null;depth=0
   return
  }
  let a=r.me,car=a.id,v=Math.abs(a.v),k=clamp(v/96),count=r.phase==='count',inAir=!!a.air
  if(post!==r){priorGear=1;priorLoad=0;post=r}
  if(!engineOn){smoothParam(main.gain,1.081,now,.052);engineOn=true}
  const porcelain=currentInk(car),brush=works[car]
  smoothParam(cars.gain,porcelain?.394:brush?.428:.936,now,.13)
  const gearIndex=a.gear||gear(v*3.6)||1,change=priorGear!==gearIndex
  let rev=clamp((a.rpm||1100)/red(car),.112,1.049),load=a.load??.18
  if(count){
   rev=Math.max(.124,(a.rpm||1100)/red(car))
   load=clamp(rev*1.13)
  }else if(change){
   const up=gearIndex>priorGear
   play('snap',up?.089:.076,up?1.016:1.323,.15,0,main)
   if(up)play('grind',.121,1.55,-.14,.056,main)
   if(up&&gearIndex>2&&seed()<.56)play('snap',.092,1.783,-.35,.119,main)
  }else if(priorLoad>.36&&load<=.36&&v>30&&!a.shift){
   play('pass',.115,2.461,-.17,.014,main)
   if(seed()<.7)play('snap',.11,1.447,.12,.113,main)
  }
  priorGear=gearIndex;priorLoad=load
  const [tune,intake,bass,rasp,whine]=timbres[car]
  spin=damp(spin,rev,change?44:33,dt)
  const rpm=spin*tune
  const powered=.488+.512*load, inert=inAir?.733:1, gas=powered*inert
  const high=smooth(spin,.505,.987),blur=smooth(spin,.172,.604)
  const on=.74+.26*load
  const shift=a.shift>0?.662:1
  const hard=gas*shift
  // Drive all engine orders from the crank. Different pitched layers
  // previously caused slow beating at an otherwise constant speed.
  const cycle=21.6+rpm*173.7
  const sway=1+.0021*Math.sin(3.27*now)+.00086*Math.cos(8.71*now)
  const crank=cycle*sway
  const pressure=orderTone.update(a,crank,spin,load,change,count,camera===3,dt)
  smoothParam(exhaust.frequency,porcelain||brush?1027+spin*685:1263+load*pressure*(1522+3316*high)+a.drift*1047,now,.071)
  const orderGain=(name,vol,order=1)=>set(name,vol,order*crank/shaftHz[name])
  set('idle',.54*(1-.94*blur)*on,.749+rpm*1.003)
  orderGain('low',.41*(1-.892*high)*on*bass)
  orderGain('cruise',.274*(1-.326*high)*on*intake,.5)
  orderGain('deep',(.062+.418*blur)*on*bass,.5)
  orderGain('mid',smooth(spin,.157,.485)*(.526-.309*high)*hard*intake)
  orderGain('racing',(.364+.347*pressure)*smooth(spin,.239,.708)*hard*rasp)
  orderGain('high',(.192+.073*pressure)*high*hard*(.64+rasp))
  set('howl',(.113+.111*pressure)*smooth(spin,.548,.963)*hard*whine,crank/shaftHz.v12)
  // Surface and slip voices remain independent of engine pitch.
  const road=r.map.sample(a.s,a.x,0,{},a.route)
  const under=r.map.id===8?smooth(-road.y,1.415,6.491):0
  depth=under
  const wooden=road.material==='timber',wet=road.wash||0,inside=camera===3
  surfaceTone(r,road,v,under,inside)
  if(!r.map.short)field(r,road,camera,playhead)
  smoothParam(cabin.frequency,mix(inside?4350:14500,inside?928:1184,under),now,.114)
  const grain=(r.map.course.surface||1)*(wooden?.585:1)*(1-.426*under-.44*wet)
  smoothParam(treads.frequency,inside?2841:3900,now,.073)
  const intensity=(a.tireSlip??a.drift)*smooth(v,5,28)
  let slip=inAir?0:clamp(intensity+(a.brake?.275*smooth(v,1,8):0)),fast=firing(a)
  let pan=a.slideDir||Math.sign(a.steer),noise=Math.sin(now*12.5)*.021+Math.sin(now*16.4)*.019
  // 外侧承载声随行进方向扫过左右声道。沿用每辆车的瓷鸣或笔锋声源。
  const loadSide=driftSweep(a),sweep=loadSide*Math.sign(a.slipAngle)
  const bank=pan-1.757*sweep,hiss=slip*(1-.097*loadSide)
  if(porcelain)water.run(k,bank,!!fast,hiss,loadSide)
  else if(currentInk(0))water.run()
  if(brush)reeds.run(car,brush,k,bank,!!fast,hiss,loadSide)
  else reeds.run(0)
  let grit=porcelain?.333:brush?.289:1
  set('rub',grit*.144*slip**1.4,.713+noise+.14*k+.042*slip,-.361+pan*.141-.35*sweep)
  set('rubR',grit*.105*slip**1.25,.791-noise+.165*k+.05*slip,.381+pan*.158-.35*sweep)
  set('squeal',grit*.194*hiss,.78+k*.34+noise+.047*loadSide,-.21*pan-.371*sweep)
  for(let v of [-1,1])set(v<0?'asphaltL':'asphaltR',inAir?0:grain*k*.116+(a.shoulder||0)*(a.rubbing?.058:.194),.469+k*.695+v*.057)
  set('air',(.086*k+.193*k*k+(inAir?.164:0)+wet*.161*k+under*.064)*(inside?.603:1),.533+.626*k-under*.21)
  set('zip',grit*(fast?.116:.018*k+.058*k*wet),.561+.96*k,.099)
  // The closest opponents pan to their actual side and have a small Doppler shift.
  for(let i=0;i<5;i++){
   const b=r.actors[i+1]
   if(!b||b.out||Math.abs(a.s-b.s)>48||a.route!==b.route){set('bot'+i,0);continue}
   const z=b.s-a.s,x=b.x-a.x,dist=Math.hypot(x,z)
   const strength=.194*clamp(1-dist/47)**2/(1+.071*dist)
   const doppler=clamp(1-(b.v-v)*Math.sign(z)*.003,-.3,1.27)
   const f=(.61+.475*clamp(b.v/80)+.067*i)*(b.boost?1.16:1)
   set('bot'+i,strength*(count?.21:1),Math.max(.33,f*doppler),x/(2+Math.abs(z)*.19))
  }
  const close=coverAt(r.map,a.s,a.route,a.x)
  smoothParam(wall.gain,(r.map.id===1?.635:.211)+(1.118*close)+.681*under,now,.081)
 }
 return {update,event,play,ready,get depth(){return depth}}
}
