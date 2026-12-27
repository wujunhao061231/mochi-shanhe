import {positionOf,postRoad,gallop} from './courier.js'
import {vessels,sailingAt} from './mirage.js'
import {billow,span,falls as eroded,rift} from './sandGate.js'
import {slideBed,windAt} from './sandScore.js'
import {sailing} from './passage.js'
import {turntables} from './petalWheel.js'
import {pulse,waterLine,boatCount,gun,post} from './dragonRace.js'
import {working,signalAt} from './lanternBascule.js'
import {clangs,sluices} from './passRhythm.js'
import {passWind,throat} from './airflow.js'
import {sails,upstream} from './riverWind.js'
import {inlet} from './springs.js'
import {bridgeWind} from './surfaces.js'
import {fields} from './fieldBank.js'
import {clamp,mix,smooth,mod,rng} from './data.js'
import {coverAt} from './shelter.js'

// The weather belongs to the place. Its layers keep different clocks from
// engine and road speed. Passing a pool changes the spray, not the rainfall.
export function environmentVoices(ctx,parent,decode){
 const strikes=new Set()
 let beat=[],silkWon=null,silkTaken=null,carpAt=null,carpLeap=null,threadBeat=-1
 let terrace
 const quiet=now=>{
  terrace=null
  for(let p of strikes){
   p.vol.gain.cancelScheduledValues(now)
   p.vol.gain.setTargetAtTime(0,now,.024)
   p.src.stop(now+.136)
  }
  strikes.clear()
 }
 let strikesAt={},replyAt=-1
 const luteSteps=new WeakMap(),winterCues=new WeakMap(),screenTones=new WeakMap(),seenShad=new WeakMap()
 let pack,active=new Map(),R=rng(443986),last=null,prev=0,recent=-10,tooth=null
 const shade=ctx.createBiquadFilter()
 shade.type='lowpass';shade.frequency.value=6176;shade.Q.value=.53;shade.connect(parent)
 let ready=false
 const ear=(gain,pan)=>{
  let vol=ctx.createGain(),pos=ctx.createStereoPanner()
  vol.gain.value=gain;pos.pan.value=pan
  vol.connect(pos);pos.connect(shade)
  return {vol,pos}
 }
 function voice(name,level,pitch,pan,loop){
  const [start,len]=fields[name],src=ctx.createBufferSource(),{vol,pos}=ear(level,pan)
  src.buffer=pack;src.loop=loop;src.playbackRate.value=pitch
  src.connect(vol)
  const entry={src,vol,pos,t:ctx.currentTime}
  src.onended=()=>{strikes.delete(entry);src.disconnect();vol.disconnect();pos.disconnect()}
  src.loopStart=start;src.loopEnd=start+len
  if(loop)src.start(ctx.currentTime,start+R()*len*.77)
  else src.start(ctx.currentTime,start,len)
  if(!loop)strikes.add(entry)
  return entry
 }
 function loop(name,vol,speed=1,pan=0,fade=.088){
  const time=ctx.currentTime
  let player=active.get(name)
  if(!player){
   if(vol<.0005)return
   player=voice(name,0,speed,pan,true)
   active.set(name,player)
  }
  player.t=time
  player.vol.gain.setTargetAtTime(vol,time,fade)
  player.src.playbackRate.setTargetAtTime(speed,time,.117)
  player.pos.pan.setTargetAtTime(clamp(pan,-1,1),time,.083)
 }
 function spot(t,a,road,list){
  let dist=Infinity,x=0,gain=1
  if(list)for(let p of list){
   let dx=p.x-road.x,dz=p.z-road.z
   let d=Math.hypot(dx,road.y-p.y,dz)
   if(d>=dist)continue
   dist=d;x=(dx*road.right+dz*road.sin)/Math.max(1,d);gain=p.gain??1
  }
  return [dist,x,gain]
 }
 return function play(r,road,camera,playhead=null){
  let time=ctx.currentTime
  if(!r){
   quiet(time)
   for(let p of active.values()){
    p.vol.gain.setTargetAtTime(0,time,.046);p.src.stop(time+.241)
   }
   active.clear();last=null;tooth=null
   return
  }
  if(!pack){
   if(!ready){ready=true;decode(ctx,ASSET.land).then(b=>{pack=b}).catch(()=>{})}
   return
  }
  let a=r.me,t=r.map,s=mod(a.s,t.L),inside=camera===3
  if(r!==last){
   quiet(time)
   beat=[];silkWon=null;silkTaken=null;carpAt=null;carpLeap=null;threadBeat=-1;strikesAt={};replyAt=-1
   prev=s;recent=time-.321;last=r;tooth=null
  }
  const wet=t.id===4,contact=a.air?0:smooth(a.v,2.5,49)*clamp(a.normal||1,.15,1.2)
  const cover=coverAt(t,s,a.route,a.x)
  if(t.id===11){
   let mix=inside?.653:.928
   if(a.route===1||a.route===7){
    const f=t.forks[a.route-1],d=(s-f.s)*f.scale
    let water=smooth(d,7,43)*(1-smooth(d,f.len-47,f.len-9))
    loop('bambooDrain',.126*mix*water,1.081,.538)
   }
   if(a.route===2||s>=1860&&s<3024){
    const flow=a.route===2?(.405+.591*(road.wash||0)*contact):smooth(s,1860,2533)*(1-smooth(s,2792,3024))*.401
    loop('foaming',flow*mix*.143,.918+.237*contact,a.route?-.073:-.631)
   }
   if(!a.route&&s>3211&&s<4049){
    const b=r.works?.flood,u=b?r.t-b.at:-1
    const gate=1-smooth(Math.abs(s-3558),11,185)
    const open=smooth(u,.114,.568)*(1-smooth(u,6.1,8.277))
    const touch=a.roadArt?.works?.fit||0
    loop('foaming',mix*(gate*(.043+.153*open)+.083*contact*touch),.837+.369*touch,.247)
    loop('spray',mix*contact*touch*.093,1.036+.095*contact,-.391,.05)
   }
   if(s>5030&&s<5672){
    const first=s<5380
    const weight=1-smooth(Math.abs(s-(first?5218:5521)),32,138)
    const low=r.works?.plumes?.[first?0:1]
    const cloud=low&&r.t-low.t<3.2?.18:1
    loop('foaming',mix*weight*.117,.761+.234*contact,first?.641:-.661)
    loop('fallingGrain',mix*weight*contact*.079*cloud,.866+.111*contact,first?.281:-.338,.071)
   }
   if(s>8463&&s<9286){
    const gap=smooth(s,8463,8674)*(1.-smooth(s,9156,9286))
    loop('silkWind',mix*gap*(.077+Math.min(.143,a.air*.154)),.836+.166*contact,-.352)
   }
   if(s>9326&&s<9915){
    const gate=1-smooth(Math.abs(s-9632),13,242)
    loop('foaming',mix*gate*.176,.636+.536*gate,Math.sin(.0181*s)*.436)
    loop('spray',.136*mix*contact*(a.roadArt?.intake?.amp||0),1.224,.542,.053)
   }
  }
  if(t.id===10){
   let [dist,pan]=spot(t,a,road,t.hearths)
   const hot=a.clay?.lap===Math.floor(a.s/t.L)?a.clay.bundle:0
   let burn=1-smooth(dist,4,54)
   if(burn>.002)loop('watchfire',(.096+.071*hot+.16*cover)*burn*(inside?.619:1),.783+.048*Math.cos(s*.032),.735*pan)
   if(!a.route&&s>4377&&s<4665&&hot){
    const level=smooth(s,4387,4538)*(1.-smooth(s,4604,4665))*(inside?.618:1)
    loop('silkWind',(.023+.057*hot)*level,.613+.062*hot+.293*cover,.339*pan,.079)
   }
  }
  const pass=s=>prev<s&&mod(a.s,t.L)>=s&&mod(a.s,t.L)-prev<19
  if(t.id===3){
   if(r.aerie&&r.t-r.aerie.when<.158&&!winterCues.has(r.aerie)){
    winterCues.set(r.aerie,1)
    voice('gorgeWings',inside?.134:.228,1+.031*Math.cos(r.t),.223,false)
   }
   if(!a.route&&s>536&&s<1064){
    const gain=(inside?.81:1)*(.911-.411*cover)
    for(let i=0;i<postRoad.count;i++){
     const station=positionOf(r.t,i),dx=station-s
     if(station<554||station>938||Math.abs(dx)>49)continue
     const dist=Math.hypot(dx,road.left+3.662+a.x)
     const power=(1-smooth(dist,6,45))**1.41
     if(power<.041)continue
     const foot=gallop(r.t,i),u=mod(foot,1)
     const step=u>=.551?3:u>=.387?2:u>=.164?1:0
     const seq=(Math.floor(foot)+1)*4+step
     if(seq!==strikesAt['post'+i]){
      strikesAt['post'+i]=seq
      const freq=.954+Math.sin(foot*17.146)*.039+.081*dx/dist
      voice('postHoof'+step, (.091+.157*power)*gain*power,freq,clamp(-(road.left+3.662+a.x)/dist,-.817,.719),false)
     }
    }
    const found=a.letter?.last,seal=a.letter?.sealed
    if(found&&r.t-found.time<.176&&!winterCues.has(found)){
     voice('postReceive',gain*.26,[1,.898,1.009,1.204][found.hits],-.43,false)
     winterCues.set(found,1)
    }
    if(seal&&r.t-seal.time<.16&&!winterCues.has(seal)){
     voice('postReply',gain*(.131+.051*seal.hits),seal.hits===3?1.123:1,-.132,false)
     winterCues.set(seal,1)
    }
   }
   if(a.eyeLap===Math.floor(a.s/t.L)&&a.lightEye!=null&&pass(8532)&&r.t-a.lightEye<5)
    voice('kirinEye',inside?.112:.183,1,-.182,false)
   if(a.stepAt!=null&&r.t-a.stepAt<.17&&winterCues.get(a)!==a.stepAt){
    winterCues.set(a,a.stepAt)
    voice('plumStep',inside?.16:.237,1,.081,false)
   }
   let [range,pan]=spot(t,a,road,t.hearths)
   if(range<89){
    const ember=.041+.201*(1-smooth(range,18,73))
    loop('watchfire',ember*(inside?.603:1)*(.974-.47*cover),.967+.052*Math.cos(s*.041),.731*pan)
   }
   for(let q of r.relay?.traces||[]){
    const dist=Math.hypot(a.s-(q.s+t.L*q.lap),a.x-q.x)
    const weight=q.owner===0?1:(1-smooth(dist,31,107))*.334
    if(weight<.034)continue
    const side=q.i===2?.474:-.474
    if(!winterCues.has(q)&&r.t-q.time<.181){
     winterCues.set(q,1)
     voice('emberWings',weight*(inside?.182:.257),q.hot?1.143:.967,side*.422,false)
    }
    if(q.received&&winterCues.get(q)!==2&&r.t-q.light<.2){
     winterCues.set(q,2)
     voice('beaconBoom',weight*(inside?.212:.356),[1,.897,1,1.124][q.i],side,false)
    }
   }
   for(const q of r.belt?.caps||[]){
    const age=r.t-q.at,g=q.g
    if(age<0||age>6.71||Math.abs(g.s-s)>282)continue
    const insideGain=inside?.741:1
    const pan=g.k*clamp(.671-.00138*Math.abs(g.s-s),.239,.648)
    const peak=1-smooth(Math.abs(g.s-s),24,194)
    const tag=winterCues.get(q)??-1,index=2*q.lap
    if(age<.313&&tag<index){
     winterCues.set(q,index)
     voice('ridgeCry',.353*insideGain,g.k===1?.939:1.153,pan,false)
    }
    const thump=age-g.lapse
    if(thump>=0&&thump<.194&&tag<index+1){
     winterCues.set(q,index+1)
     voice('iceHop',(.138+.227*peak)*insideGain,g.k>0?.943:1.117,pan*.891,false)
    }
    let rush=smooth(age,.177,g.lapse+.667)*(1-smooth(thump,1.517,4.712))
    const gain=rush*(.138+.397*peak)*insideGain
    if(gain>.003)loop('deepRush',gain,.77+smooth(age,.56,2.427)*.37-.233*smooth(thump,.61,2.471),pan*(1-.64*smooth(thump,.113,1.747)),.047)
   }
   if(road.flurry>.003){
    const w=contact*clamp(road.flurry,0,1.45)
    if(w>.004)loop('sift',w*(inside?.148:.233),.516+.561*clamp(a.v/73)+.131*a.drift,-a.steer*.347,.042)
   }
   if(road.ice>.001){
    const grain=road.ice*contact*(inside?.593:1),skid=clamp(Math.abs(a.slipAngle)*2.35+a.drift*.37)
    loop('lakeBlade',grain*(.146+.218*skid),.671+.461*smooth(a.v,0,67)+.17*skid,.391*a.steer,.033)
   }
   const tone=inside?.763:1
   const pulse=a.icePulse
   if(pulse&&pulse.lap===Math.floor(a.s/t.L)){
    let played=winterCues.get(pulse)||0
    if(played<1&&r.t-pulse.t<.17){
     voice('riverBell',tone*(pulse.clean?.291:.168),pulse.clean?1:.819,0,false)
     winterCues.set(pulse,1)
    }
    if(played<2&&pulse.breath!=null&&r.t-pulse.breath<.151){
     voice('dragonWhistle',.311*tone,.592+.408*pulse.rate,-.127,false)
     winterCues.set(pulse,2)
    }
   }
   if(pass(10102)||pass(10209))voice('underBeam',.207*tone,s<10207?.854:1.141,s<10207?.211:-.21,false)
   const h=a.hunt
   if(h?.aim>.121&&winterCues.get(h)!==h.i){
    winterCues.set(h,h.i)
    voice('bracedSilk',.164*tone,h.high?1.087:.927,.198*a.steer,false)
   }
   for(let q of r.plumes||[]){
    const dist=Math.hypot(road.x-q.to.x,road.z-q.to.z)
    const volume=tone*(q.owner===0?1:.418*(1-smooth(dist,16,83)))
    if(volume<.041)continue
    const pan=clamp(((q.to.x-road.x)*road.right+(q.to.z-road.z)*road.sin)/Math.max(22,dist),-.796,.796)
    if(r.t-q.at>=0&&r.t-q.at<.181&&!winterCues.has(q)){
     winterCues.set(q,1)
     voice('silkRelease',.239*volume,q.high?1.037:.961,pan*.586,false)
    }
    if(q.tallied&&r.t-q.drop<.194&&winterCues.get(q)!==2){
     winterCues.set(q,2)
     voice('bellBall'+(+q.high),volume*.427,q.g.i===1?1.12246:1,pan,false)
    }
   }
  }
  if(t.id===2&&!a.route&&s>2090&&s<2611){
   const head=inside?.742:1
   if(road.pool>.002)loop('spray',(.247+.207*clamp(a.v/63))*contact*road.pool*head,.768+.304*clamp(a.v/58),-.167,.046)
   for(let i=0;i<r.actors.length;i++){
    let b=r.actors[i],q=b.skims,p=q?.prints.at(-1)
    if(!p||r.t-p.t>.149||strikesAt[31+i]===p)continue
    strikesAt[31+i]=p
    const dist=Math.hypot(b.x-a.x,b.s-a.s)
    const volume=i?.119/(1+.00229*dist*dist):p.n===4?.382:.331
    if(volume<.019)continue
    let pan=i?clamp((p.x-a.x)*.146,-.71,.71):[-.21,.19,-.13,.04][p.n-1]
    if(p.n<4||q.clear)voice('skip'+(p.n-1),head*volume,1,pan,false)
    else voice('dip',head*volume*.76,1.01,pan,false)
   }
  }
  if(t.id===2&&!a.route&&s>4110&&s<4570){
   const mask=inside?.742:1,lap=Math.floor(a.s/t.L),q=a.guest
   if(pass(4213)&&strikesAt.wallDeer!==lap){
    voice('silkDeer',.331*mask,1,-.34,false)
    strikesAt.wallDeer=lap
   }
   let step=Math.floor((s-4220)/38.611+r.t*.215+.129)
   if(s>4239&&s<4432&&step!==strikesAt.hoof&&a.v>14&&a.v<109&&a.gas){
    let p=.24*Math.sin(.027*(s-4258)-1.119)-.074*a.x
    let peak=.157+.043*Math.sin(step*1.917)
    voice('hoof'+(step&1),peak*mask,.839+.211*clamp(a.v/81),clamp(p,-.57,.57),false)
    strikesAt.hoof=step
   }
   if(q?.kept&&q.lap===lap&&r.t-q.award<.136&&strikesAt.stag!==q){
    voice('deerCrown',.326*mask,1,q.side*.131,false)
    strikesAt.stag=q
   }
  }
  if(t.id===2&&!a.route&&s>4874&&s<5508){
   const veil=eroded[+(s>5189)],dist=veil.s-s,head=inside?.751:1
   const gate=billow(veil,r.t),slot=Math.abs(gate-a.x)/span(veil,r.t)
   const tone=rift(r,veil,a.x,r.t,.568) ? .36 : .712+.288*smooth(slot,.817,1.14)
   const roar=(1-smooth(Math.abs(dist),.31,132))**2
   const swell=clamp((gate-a.x)*.152,-.711,.711)
   if(roar>.009)loop('whistleRock',(.074+.318*tone)*roar*head,.769+.438*clamp(.53+dist*.021),swell*.57,.047)
   for(let k=0;k<r.actors.length;k++){
    const b=r.actors[k]
    if(Math.abs(a.s-b.s)>64||!b.sandMarks)continue
    for(let q of b.sandMarks){
     if(!q||r.t-q.t>.119||q===strikesAt[55+k])continue
     strikesAt[55+k]=q
     const pass=q.order,sound=pass==='soar'?'sandArc':pass==='dust'?'sandBrush':pass==='open'?'sandPush':pass==='follow'?'sandBorrow':'sandDara'
     const volume=k?.136/(1+.0016*(b.s-a.s)**2):pass==='open'?.382:pass==='dust'?.262:.346
     voice(sound,head*volume,1,k?clamp(.1*(b.x-a.x),-.721,.721):swell*.387,false)
    }
   }
  }
  if(t.id===2&&r.skins&&s>5425&&s<5975){
   const scale=inside?.781:1
   for(let j=0;j<2;j++){
    const q=r.skins[j],dist=(j?5784.5:5602)-s
    let w=(1-smooth(Math.abs(dist),22,164))*(a.route?.292:1)
    if(w<.019)continue
    if(!a.route&&a.brake&&!a.air&&dist<32&&dist>0&&a.v>18&&r.t-(strikesAt[71+j]??-10)>1.48){
     voice('drumLoad',.163*scale,.811+.064*j,-.034*a.x,false)
     strikesAt[71+j]=r.t
    }
    if(q.thump>=0&&r.t-q.thump<.183&&strikesAt[78+j]!==q.thump){
     const when=strikesAt[78+j]??-4
     const volume=.347*scale*w*(.676+.384*clamp(q.rumble))
     const ratio=r.t-when<.351?.368:1
     voice('drumHead'+j,volume*ratio,1,a.route?.427:.146*clamp(a.x/9,-1,1),false)
     strikesAt[78+j]=q.thump
    }
   }
  }
  if(t.id===2&&!a.route&&s>6020&&s<6835){
   let head=inside?.697:1,wind=0,spread=0,timbre=0
   for(let ship of vessels){
    let shot=sailingAt(r,ship)
    if(!shot)continue
    let p=t.sample(ship.s)
    let dx=p.x+shot.x*shot.run-road.x,dz=p.z+shot.z*shot.run-road.z
    let span=Math.hypot(dx,dz,shot.h)
    let pan=clamp((road.right*dx+road.sin*dz)/Math.max(20,span)*1.5,-.811,.811)
    let q=shot.alpha*(1-smooth(span,13,119))
    let pitch=[.711,.947,.631,1.066][ship.key]*(1+.085*clamp(shot.d/26,-1,1))
    if(q>wind){wind=q;spread=pan;timbre=pitch}
    if(q>.557&&r.t-(strikesAt[90+ship.key]??-10)>5.72){
     strikesAt[90+ship.key]=r.t
     voice('windbell',.102*head,pitch,pan,false)
    }
    if(pass(ship.s+7)&&q>.214)voice('windbell',.04*head*q,pitch*1.494,pan,false)
   }
   if(wind>.013)loop('silkWind',.167*head*wind,.783+.28*timbre,spread,.096)
  }
  if(t.id===2&&!a.route&&s>7460&&s<8195){
   let pan=windAt(s,r.t),up=smooth(s,7460,7715)*(1-smooth(s,7880,8104)),gain=inside?.76:1
   if(up>.021)loop('silkWind',(.083+.227*Math.abs(pan))*gain*up,.91+.247*Math.abs(pan),.76*pan,.116)
   for(let car of r.actors){
    let l=car.lyre,near=car===a
    if(!l||!near&&Math.abs(a.s-car.s)>53)continue
    let z=luteSteps.get(l)
    if(!z){z={mask:0,final:false};luteSteps.set(l,z)}
    for(let j=0;j<4;j++){
     if(z.mask&(1<<j)||l.ring[j]<0||r.t-l.ring[j]>.128)continue
     z.mask|=1<<j
     let d=clamp((car.x-a.x)*.113,-.61,.61)
     let volume=near?.294:Math.min(.075,.069/(1+.00147*(a.s-car.s)**2))
     voice('lute'+j,gain*volume,near?1:.5,near?[-.34,.39,-.18,.26][j]:d,false)
    }
    if(near&&l.rung>0&&r.t-l.rung<.151&&!z.final){
     z.final=true
     voice('luteSweep',(l.perfect?.313:.236)*gain,1,.03,false)
    }
   }
  }
  if(t.id===2&&!a.route&&s>9653&&s<10631){
   const pull=a.pullSilk||0,side=a.x<0?-1:1
   const head=inside?.747:1
   if(pull>.043){
    loop('loomSlip',pull*.239*head,.877+.327*smooth(a.v,21,82),side*.629,.063)
   }
   if(a.stole&&a.stole.chain>0&&r.t-a.stole.chain<.19&&strikesAt[97]!==a.stole.chain){
    strikesAt[97]=a.stole.chain
    voice('loomCall'+(a.stole.marked===3?1:0),(a.stole.marked===3?.376:.341)*head,1,.267*a.stole.from,false)
   }
   for(let i=0;i<4;i++){
    let gate=[10018,10131,10239,10357][i]
    if(pass(gate-32)&&a.v>4)voice('silkTake',.068*head,[.647,.794,.892,.753][i],i%2?.57:-.57,false)
   }
  }
  if(t.id===2&&!a.route&&s>8122&&s<9266){
   let outside=inside?.67:1,face=smooth(s,8157,8428)*(1-smooth(s,8974,9191))
   let bed=slideBed(s,a.x),flow=smooth(a.v,11,84)
   let roll=a.sonar,pressure=roll?.voice||0
   const rush=face*contact*(.129+.182*flow+.088*bed)
   if(rush>.002)loop('fallingGrain',rush*outside,.69+.487*flow,.074*Math.sin(s*.018)+.231*a.steer,.093)
   if(roll&&roll.lap===Math.floor(a.s/t.L)){
    let fade=roll.fired?1-smooth(r.t-roll.fire,0,.966):1
    let pulse=face*outside*contact*fade*(.084*bed+.43*pressure)
    if(pulse>.003)loop('singingRidge',pulse,.824+.12*flow+.139*pressure,.053*a.x,.071)
    if(r.t-roll.heard<.143&&roll.heard!==strikesAt.heard){
     voice('sandThunder',.468*outside,1,0,false)
     strikesAt.heard=roll.heard
    }
    if(roll.fired&&r.t-roll.fire<.167&&roll.fire!==strikesAt.fire){
     voice('sandFlower',(.214+.151*roll.beat)*outside,1,.091,false)
     strikesAt.fire=roll.fire
    }
   }
  }
  if(t.id===1&&r.furl&&s>1527&&s<2072){
   let {tilt,roll,d,x}=sailing(r)
   let level=(inside?.77:1)*(1-smooth(Math.abs(s-1826),42,192))
   let shift=clamp((x-a.x)/27,-.9,.781)
   let force=Math.max(Math.sin(roll*Math.PI),Math.sin(tilt*Math.PI))
   if(force>.012&&level>.007)loop('hempFurl',(.061+.216*force)*level,1.077-.286*tilt,shift,.054)
   if(level>.013&&roll>.013&&roll<.989)loop('songOfPaper',.112*level*Math.sin(Math.PI*roll),1.132,shift,.079)
   if(pass(1811)&&d<372)voice('oarPin',.122*level,.845,shift,false)
  }
  if(t.id===1&&a.route===5&&a.weaving){
   let w=a.weaving,beat=w.home??w.broken??w.start
   if(beat!==threadBeat&&r.t-beat<.172){
    if(w.home!=null)voice('tieThread',inside?.149:.21,1.013,-.106,false)
    else if(w.broken!=null)voice('frayThread',inside?.064:.081,.873,-.271,false)
    else voice('drawThread',inside?.133:.17,1,.179,false)
    threadBeat=beat
   }
  }
  if(t.id===1&&!a.route&&s>3250&&s<4275){
   const head=inside?.68:1
   if(a.carpSpark!=null&&r.t-a.carpSpark<.206&&carpAt!==a.carpSpark){
    carpAt=a.carpSpark
    const ready=a.carpReady!=null&&r.t-a.carpReady<.217
    voice(ready?'carpBlue':'carpGold',head*(ready?.124:.093),[.796,.884,1.067][a.carpWhich],ready?.374:-.373,false)
   }
   if(a.lanternRide){
    const lift=a.lanternRide
    if(carpLeap!==lift.t&&r.t-lift.t<.246){
     carpLeap=lift.t
     voice('carpFly',.168*head,1.02,-.073,false)
    }
    const rush=smooth(a.h,1,10)
    if(rush>.037)loop('songOfPaper',.176*head*rush,.886+.145*rush,.174*Math.sin(r.t*4.761),.048)
   }
  }
  if(t.id===1&&!a.route&&s>6468&&s<7729){
   let open=inside?.644:1
   if(s<6901){
    let banner=smooth(s,6468,6531)*(1-smooth(s,6846,6900))
    if(banner>.008)loop('silkWind',(.061+.087*smooth(a.v,11,73))*banner*open,1.283,.621*Math.sin(s*.037),.077)
    if(pass(6668))voice('lakeDrum2',.153*open,.811,-.449,false)
    if(pass(6694))voice('lakeDrum0',.19*open,.897,.314,false)
   }
   if(pass(6979))voice('kiteReel',.109*open,1.246,-.706,false)
   if(pass(7106))voice('kiteReel',.123*open,.911,.721,false)
   let peak=smooth(s,7189,7353)*(1-smooth(s,7527,7718))
   let push=smooth(a.v,17,75)
   if(s>6883){
    let level=smooth(s,6883,6989)*(1-smooth(s,7574,7729))
    loop('songOfPaper',open*level*(.094+.217*peak)*(.717+.337*push),.927+.086*push+.057*peak,.669*Math.sin(.0488*(s-7342)-.51),.108)
   }
   if(pass(7316))voice('brocade',.114*open,.616,-.43,false)
   if(pass(7406))voice('brocade',.089*open,1.231,.391,false)
   if(pass(7475))voice('brocade',.113*open,.813,-.12,false)
  }
  if(t.id===1&&!a.route&&s>7616&&s<8600){
   const head=inside?.723:1
   for(let j=0;j<3;j++){
    if(pass(8114+47*j))voice('brocade',head*(.141+.027*j),[.891,1.024,1.174][j],[.412,-.397,.031][j],false)
    if(a.songStart!=null&&pass(8383+68*j)&&r.t-a.songStart<5.4){
     voice('swallow'+j%2,(.147+.031*(a.fanCount||0))*head,[1.071,.862,.947][j],[-.493,.531,-.186][j],false)
    }
   }
   for(let w of turntables){
    const angle=Math.sign(w.rate),ds=s-w.s
    if(Math.abs(ds)>139)continue
    const level=1-smooth(Math.abs(ds+[38,49,40][w.key]),3,73)
    if(level>.006){
     loop('oarPin',.164*head*level,1.242+.071*w.key,angle*.72,.061)
     loop('spray',.138*head*level,.766+.13*w.key,angle*.843,.063)
    }
    if(pass(w.s-42))voice('mill'+w.key,.149*head,.931+.067*w.key,.769*angle,false)
    let weight=Math.abs(a.wheelPull||0)
    if(Math.abs(ds)<18){
     loop('oxCart',head*(.094+.122*smooth(weight,2,16)),.877+.447*smooth(a.v,25,81),.34*angle,.041)
     if(pass(w.s-2))voice('lakeDrum'+w.key,.1*head,.817+.146*w.key,angle*.283,false)
    }
   }
   if(a.petalsAt!=null&&r.t-a.petalsAt<.217&&tooth!==a.petalsAt){
    tooth=a.petalsAt
    voice('windbell',.134*head,[.767,1.142,1.277][a.petalsIndex],a.petalsSide*.556,false)
    if(a.petalsIndex===2)voice('silkTake',.117*head,1.267,-.149,false)
   }
  }
  if(t.id===1&&!a.route&&s>8520&&s<9863){
   let level=(inside?.629:1)*smooth(s,8520,8709)*(1-smooth(s,9687,9863))
   if(pass(gun))voice('lakeDrum2',level*.363,.863,-.11,false)
   if(pass(gun+9))voice('lakeDrum0',level*.16,1.079,.31,false)
   let gain=0
   for(let k of [-1,1]){
    let near=999
    for(let j=0;j<boatCount;j++){
     let d=waterLine(r.t,k,j)-s
     if(Math.abs(d)<Math.abs(near))near=d
    }
    const str=Math.floor(pulse(r.t,k))
    const wet=level*(1-smooth(Math.abs(near),2,59))
    if(beat[k+1]!=null&&beat[k+1]!==str&&wet>.062){
     let pitch=(k>0?1.047:.941)+.00163*near
     voice('dip',.159*wet,pitch*(.96+.081*R()),.857*k,false)
     voice('lakeDrum'+(str%4===0?2:k>0?1:0),wet*(str%2?.127:.183),pitch,k*.703,false)
    }
    beat[k+1]=str;gain+=wet
   }
   loop('moored',level*.147+gain*.066,.922,.146*Math.cos(.36*r.t),.094)
   const earned=a.draftSilk||0
   if(earned>.03||a.banner)loop('silkWind',level*(.067+.17*earned),1.013+.157*earned,.16*Math.sin(1.257*r.t),.062)
   if(a.tookSilk!=null&&r.t-a.tookSilk<.22&&silkTaken!==a.tookSilk){
    silkTaken=a.tookSilk
    if(s<post-6)voice('silkTake',.169*level,1.014,-.171,false)
   }
   if(a.honour!=null&&r.t-a.honour<.21&&silkWon!==a.honour){
    silkWon=a.honour
    voice('silkWave',.21*level,.995,.146,false)
    voice('lakeBlossom',.189*level,1.016,-.021,false)
    voice('lakeDrum2',.264*level,.869,-.217,false)
   }else if(pass(post)&&!a.bannerWin)voice('lakeDrum2',.181*level,.807,.311,false)
  }
  if(t.id===1&&a.route===3&&s>4594&&s<5054){
   let k=smooth(s,4594,4713)*(1-smooth(s,4944,5054))
   const flutter=smooth(a.v,9,64)
   loop('bambooDusk',(.058+flutter*.115)*k*(inside?.641:1),.821+flutter*.253,.344*Math.sin(s*.0221))
   if(pass(4726))voice('windbell',.078,.914,.684,false)
   if(pass(4901))voice('windbell',.073,1.174,-.435,false)
  }
  if(t.id===1&&r.drums&&s>5923&&s<6463){
   const head=inside?.739:1,road=a.route?1:0,side=a.route?-1:1
   const playAt=(index,when,ring)=>{
    if(r.t>=when&&r.t-when<.167&&when-(strikesAt[index]??-10)>.262){
     strikesAt[index]=when
     ring()
    }
   }
   for(let lane of r.drums)for(let hit of lane){
    if(hit.from===road){
     playAt(road,hit.at,()=>{
      let close=1-smooth(Math.abs(s-6094),35,178)
      voice(road?'alleySkin':'gateSkin',head*(.074+.188*close),1.02+.012*Math.cos(7*r.t),side*.569,false)
     })
    }
    if(hit.to===road){
     playAt(road+2,hit.ready,()=>{
      let near=1-smooth(Math.abs(s-6219),56,217)
      voice(road?'gateSkin':'alleySkin',head*(.052+near*(.102+.022*hit.voices)),1.127,-.148*side,false)
     })
    }
   }
   if(a.drumReply!=null&&a.drumReply!==replyAt&&r.t-a.drumReply<.156){
    replyAt=a.drumReply
    voice('answerCourt',.204*head,road?1.083:.984,0,false)
   }
  }
  if(t.id===1&&!a.route&&s>5126&&s<5727){
   const boost=inside?.68:1
   let p=signalAt(r.t,s)
   let effort=Math.abs(working(r.t,-1))+Math.abs(working(r.t,1))
   let ramp=smooth(s,5261,5439)*(1-smooth(s,5469,5512))
   loop('moored',.142*boost*smooth(s,5129,5236)*(1-smooth(s,5529,5726)),1.186,-.61)
   if(effort>.064&&ramp>.018)loop('oxCart',.113*ramp*effort*boost,.739+.17*effort,p*.446,.046)
   if(pass(5253))voice('mill0',.139*boost,.88,.76*p,false)
   if(pass(5312))voice('mill1',.158*boost,.96,.72*p,false)
   if(pass(5368))voice('mill2',.174*boost,1.094,.69*p,false)
   if(pass(5439)&&a.x*p>2.51)voice('oarPin',.173*boost,1.047,.463*p,false)
   if(a.pearlTime!=null&&r.t-a.pearlTime<.21&&tooth!==a.pearlTime){
    tooth=a.pearlTime
    voice('operaBell',.17*boost,1.174,.417*a.pearlSide,false)
    voice('windbell',.134*boost,1.269,-.316*a.pearlSide,false)
   }
  }
  if(t.id===0&&!a.route&&s>1934&&s<2529){
   const gust=upstream(s,r.t),pull=a.boost&&a.tack||0
   let zone=smooth(s,1934,2041)*(1-smooth(s,2434,2529))
   let level=inside?.536:1
   loop('moored',.179*zone*level,.906,-.236+.431*gust,.135)
   if(gust)loop('silkWind',(.116+.169*Math.abs(a.sailWind||0)+.21*pull)*level,.914+.216*pull,.714*gust,.079)
   for(let [i,q] of sails.entries()){
    if(pass(q.from+11))voice('windbell',.137*level,[.686,1.038,.914][i],q.side*.695,false)
    if(pass(q.lead-7))voice('oarPin',.094*level,.764+.165*i,q.side*.811,false)
   }
  }
  if(t.id===0&&a.route===3&&s>3310&&s<3637){
   const zone=smooth(s,3328,3401)*(1-smooth(s,3556,3625))
   const mist=smooth(s,3372,3401)*(1-smooth(s,3442,3469))+smooth(s,3469,3495)*(1-smooth(s,3559,3591))
   const level=inside?.616:1,film=contact*(road.pool||0)
   loop('bambooRain',(.187*zone+.083*mist)*level,.836+film*.26,-.731,.111)
   loop('spray',(.233*mist+.175*film)*level,1.07+film*.223,-.591+film*.48,.056)
   for(let [j,d] of [3398,3457,3491,3558].entries())if(pass(d))voice('mill'+[0,1,2,1][j],level*(.113+.09*film),[.758,1.02,1.126,.836][j],j%2?.813:-.792,false)
  }
  if(t.id===0&&!a.route&&s>5132&&s<6431){
   const zone=smooth(s,5132,5381)*(1-smooth(s,6047,6431)),level=inside?.663:1
   const lift=a.wing?.open||0,catching=a.wing?.beat||0
   loop('summit',zone*(.113+.17*lift+.04*smooth(a.h,1,7))*level,.866+.104*lift+.074*Math.sin(s*.028),.126*Math.sin(s*.011),.064)
   if(lift>.006||catching)loop('silkWind',(lift*.227+catching*.48)*level,1.119+.468*lift,-.054,.024)
   if(pass(5524))voice('windbell',.074*level,1.141,.382,false)
   if(pass(5803))voice('windbell',.094*level,.844,-.493,false)
  }
  if(t.id===0&&!a.route&&s>6360&&s<6938){
   const level=inside?.63:1,pace=smooth(a.v,6,75)
   const near=inlet(clamp(s,6395,6902))
   const dist=Math.abs(s-near.s),pan=Math.sign(near.x)
   const bank=1-smooth(dist,7,72)
   if(bank>0){
    loop('drizzle',(.157+(.546-.317*cover)*bank)*level*bank,1.081-.091*pan+.13*pace,.66*pan,.103)
    if(pan<0)loop('oarPin',.168*bank*level,.709,-.44,.094)
   }
   if(road.pool>.001)loop('spray',(.187+.409*pace)*contact*road.pool*level,.845+.414*pace,.237*pan,.036)
   if(a.coolSpring!=null&&r.t-a.coolSpring<.173&&tooth!==a.rinsed){
    tooth=a.rinsed
    voice('windbell',(.098+.051*a.pure)*level,pan<0?1.464:s<6530?1.183:1.327,.18*pan,false)
   }
  }
  if(t.id===0&&!a.route&&s>7301&&s<8066){
   const edge=smooth(s,7301,7451)*(1-smooth(s,7961,8066))
   const pace=smooth(a.v,6,85),tone=inside?.57:1,wave=a.wave||0
   loop('moored',.243*edge*tone,1.061+.058*pace,.389*Math.sin(.014*s),.114)
   loop('oarPin',(.13+.118*wave)*edge*tone,.811+.247*pace,-.47*Math.cos(s*.041),.112)
   loop('spray',(.163+.13*pace+.18*wave)*tone*contact*(road.pool||0),.86+pace*.347,clamp(.067*a.x,-.71,.71),.074)
   if(wave>.05)loop('silkWind',.287*wave*tone,.993+.422*wave,clamp(.13*(road.crest||0),-.8,.8),.093)
   if(pass(7725)&&wave>.43)voice('windbell',.138*tone,1.07,.043,false)
  }
  if(wet){
   let rain=.875+.135*Math.cos(s*.0029)+.111*Math.sin(s*.009)
   let pace=clamp(a.v/91),drift=clamp(a.tireSlip||a.drift||0)
   loop('drizzle',(.205-.156*cover)*rain*(inside?.71:1),.962+.062*rain,.062*Math.sin(.83*time),.076)
   loop('tiles',(.142*cover+.021)*rain*(inside?.67:1),.946+.029*Math.cos(.418*time),Math.sin(time*.714)*.178,.073)
   loop('spray',(.046+.117*pace+.087*drift+.142*road.wash*(1-.56*(a.ford?.shelter||0))+.111*road.pool*pace)*contact*(1-.457*cover)*(inside?.668:1),.677+.43*pace,.218*(a.slideDir||0)*drift,.047)
   if(s>262&&s<857){
    const left=Math.exp(-(((s-421)/55)**2)),right=Math.exp(-(((s-565)/79)**2))
    const chutes=Math.exp(-(((s-729)/53)**2))
    const near=left+right+chutes*.72
    const vol=inside?.688:1
    loop('turnWeir',(.093+.156*near)*vol*(a.route?.42:1),.819+.152*left+.242*chutes,a.route?-.511:(right-left-chutes)*.583,.072)
    let h=a.sills
    if(!a.route&&h&&r.t-h.at<.161&&r.t>=h.at&&seenShad.get(h)!==h.at){
     seenShad.set(h,h.at)
     let key=playhead!==null&&playhead>=85.49?1.059463094:1
     let pan=h.spot===1?.236:-.239
     voice('openPlate'+h.spot,(h.gain===3?.344:.315)*vol,key,pan,false)
     if(h.link===h.at)voice('openPlate3',.196*vol,key,-pan*2,false)
    }
   }
   if(a.route===1&&s>333&&s<799){
    const vol=inside?.688:1
    for(let shoal of r.fishRuns||[]){
     if(r.t-shoal.at>.169||r.t<shoal.at||seenShad.get(shoal)===shoal.at)continue
     seenShad.set(shoal,shoal.at)
     const level=(1.-smooth(Math.abs(shoal.s-s),32,114))*vol
     if(level>.003){
      voice('shadLeap'+(shoal.i%2),.146*level,.94+.043*shoal.i,shoal.pan*.272,false)
      if(shoal.i!==2)voice('seine',.079*level,.822+.136*shoal.i,shoal.i===1?-.73:.73,false)
     }
    }
    const w=a.ford
    if(w?.awarded&&r.t-w.at<.149&&seenShad.get(w)!==w.at){
     seenShad.set(w,w.at)
     voice('shadSong',.268*vol,playhead!==null&&playhead>=85.49?1.059463:1,.228*w.side,false)
    }
   }
   if(!a.route&&s>=4810&&s<5470){
    const active=smooth(s,4833,4916)*(1-smooth(s,5356,5432)),vol=inside?.722:1
    const ink=a.pulp?.lap===Math.floor(a.s/t.L)?a.pulp:null
    // Let the second verse on the supplied master raise the notes.
    // The song clock survives a pause and wraps at the loop point.
    const pitch=playhead!==null&&playhead>=85.49?1.059463094:1
    loop('bambooDrain',vol*active*(.027+.068*contact+.065*smooth(Math.abs(a.vx),.612,15)),.647+.481*pace,clamp(a.x*.037,-.543,.543),.116)
    if(ink?.side&&time>=0&&r.t-ink.at<.146&&screenTones.get(ink)!==ink.at){
     screenTones.set(ink,ink.at)
     voice('liftSheet'+ink.pass,(ink.pass===3?.386:ink.pass?.343:.282)*vol,pitch,ink.side*.357,false)
    }
    if(pass(5129)&&a.v>18)voice('openScroll',.076*vol,.708+.321*pace,.258,false)
   }
   if(a.route===2&&t.chimes&&time-recent>2.24){
    let bell=t.chimes.findIndex(mark=>pass(mark-16))
    if(bell>=0){
     recent=time
     voice('windbell',inside?.056:.091,[.758,1.011,.689,1.133,.876][bell%5],bell%2?.52:-.52,false)
    }
   }
  }
  if(t.id===5){
   const speed=clamp(a.v/83),turn=clamp(a.tireSlip||a.drift||0)
   const open=Math.max(smooth(road.y,39,98),a.route===2||a.route===6?.916:a.route===4?.83:0)
   const pile=Math.sqrt(road.litter||0),cross=a.route===4?bridgeWind(s,r.t):0
   loop('maple',(.128+.099*turn)*contact*pile*(inside?.583:1),.68+.46*speed,clamp(-.23*a.slipAngle+a.x*.047,-.46,.46),.038)
   loop('summit',(.041+.184*open+.067*clamp(a.air||0)+.165*cross)*(1-cover*.84)*(inside?.481:1),.9+.09*speed-.07*open+.111*cross,.183*Math.cos(.026*s)-cross*.67)
   if(road.pool>0)loop('spray',(.117+.063*turn+.193*speed)*contact*road.pool*(inside?.634:1),.742+.439*speed,.184*a.x,.047)
   let bell=t.templeBells?.find(p=>pass(p.s-34))
   if(time-recent>8&&bell){
    recent=time
    voice('valleyBell',inside?.129:.221,s<250?.965:s<6000?1.138:.884,bell.side*.615,false)
   }
  }
  if(t.id===7){
   const draft=a.route===t.windRoute?t.crossWind(s,r.t):0
   const open=smooth(road.y,73,326),speed=clamp(a.v/91)
   const gust=Math.abs(draft),free=clamp(a.air||0)
   const wind=(.038+.156*open+.107*free+.123*gust)*(1-.831*cover)
   loop('summit',wind*(inside?.519:1),.84+.051*speed+.097*free+.079*gust,.138*Math.sin(s*.063)-.413*draft,.055)
   if(gust>.008)loop('silkWind',(.207+.068*speed)*gust*(inside?.517:1),.79+.35*gust,-.49*draft,.05)
   if(a.route===1&&time-recent>.789){
    let bell=[2167.56,2270.88,2429.64,2553.11].findIndex(d=>pass(d-12))
    if(bell>=0){
     voice('windbell',inside?.056:.083,[.672,.898,1.009,.799][bell],bell<2?-.37:.344,false)
     recent=time
    }
   }
   if(road.pool>.001)loop('spray',(.128+.209*speed)*contact*road.pool*(inside?.626:1),.733+.556*speed,.123*a.x,.045)
  }
  if(t.id===9&&a.route===9){
   const f=t.forks[8],d=(s-f.s)*f.scale
   let pan=.1,gain=0
   for(let j=0;j<sluices.length;j++){
    const edge=sluices[j],side=j===1?-1:1
    const g=1-smooth(Math.abs(d-edge),1,29)
    if(g>gain){pan=side*.507;gain=g}
    if(pass(f.s+(edge-3.7)/f.scale))voice('oarPin',inside?.093:.142,.886+j*.109,side*.539,false)
   }
   loop('foaming',gain*(inside?.114:.222),1.179+.112*contact,pan,.073)
   loop('bambooDrain',(inside?.063:.116)*smooth(d,14,51)*(1-smooth(d,172,211)),.885+.179*contact,-.296,.131)
  }
  if(t.id===6){
   if(a.route===7){
    const f=t.forks[6]
    for(let j=0;j<clangs.length;j++){
     if(pass(f.s+(clangs[j]-1.7)/f.scale))voice('windbell',inside?.092:.153,[.782,.876,1.173,1.042][j],j%2?.415:-.491,false)
    }
   }
   if(pass(10363.2))voice('operaBell',inside?.116:.181,1.041,a.route?.073:.192,false)
   if(pass(10408.7))voice('operaGong',inside?.146:.233,.974,.391,false)
   const wind=a.route?0:passWind(s,r.t)
   const open=smooth(road.y,83,277)
   const step=clamp(a.v/81),wake=1-.643*a.slip
   const current=(.044+.137*open+.161*wind*wake+.061*clamp(a.air||0))*(1-cover*.672)
   loop('summit',current*(inside?.586:1),.743+.12*step+.291*wind+.061*open,.23*Math.sin(.031*s),.079)
   loop('silkWind',(.066+.035*step)*throat(s)*(inside?.526:1),.62+.335*wind,clamp(.359*Math.cos(s*.076)-.023*a.x,-.77,.77),.08)
   const dock=(1-smooth(s,134,328)+smooth(s,10549,10721))*(1-.22*cover)
   loop('moored',(.129-.043*step)*dock*(inside?.736:1),.938-.037*step,clamp(-.47-a.x*.022,-.81,-.185),.113)
   loop('oarPin',(.117+.044*Math.cos(.086*s))*dock*(inside?.553:1),1.026+.029*Math.sin(.034*s),-.559,.089)
   if(road.pool>.001)loop('spray',(.163+.271*step)*contact*road.pool*(inside?.687:1),.845+.342*step,.157*a.x,.057)
   if(!a.route&&t.skiff&&s>7602&&s<7980){
    let craft=t.skiff,prox=craft.pos
    let dx=prox.x-road.x,dz=prox.z-road.z
    let d=Math.hypot(dx,dz,prox.y-2.83-road.y)
    let speed=craft.speed
    let pan=(dx*road.right+dz*road.sin)/Math.max(1,d)
    let approach=(dx*road.sin-dz*road.right)/Math.max(1,d)
    let wet=(1-smooth(d,15,92))*speed
    if(wet>.001)loop('silkWind',wet*(inside?.146:.263),.913+.466*speed+.157*approach,pan*.849,.035)
   }
   if(t.sluice&&s>7000&&s<7500){
    const q=t.sluice,phase=Math.floor(r.t*q.beats-q.rimStart)
    const dx=q.x-road.x,dz=q.z-road.z+3.78
    const d=Math.hypot(dx,dz,q.y-10-road.y-Math.max(0,a.h||0))
    const pan=(dx*road.right+dz*road.sin)/Math.max(1,d)
    const approach=(dx*road.sin-dz*road.right)/Math.max(1,d)
    if(d<116&&tooth!==null&&phase===tooth+1){
     let wet=(inside?.158:.272)*(1-smooth(d,39,116))*(1-.62*cover)
     let pitch=.914+.199*step*approach+.087*R()
     voice('mill'+mod(phase,3),wet,pitch,clamp(.83*pan,-.95,.95),false)
    }
    tooth=phase
   }else tooth=null
   if(!a.route&&s>3884&&s<4249&&t.convoy){
    let w=0,pan=0,closing=0
    for(let cart of t.convoy){
     let x=cart.x-road.x,z=cart.z-road.z,y=cart.y-road.y
     let d=Math.hypot(x,y,z),gain=(1-smooth(d,7,58))/(1+d*d*.0017)
     w+=gain
     pan+=gain*(x*road.right+z*road.sin)/Math.max(1,d)
     closing+=gain*(x*road.sin-z*road.right)/Math.max(1,d)
    }
    if(w>.002)loop('oxCart',Math.min(1.277,w)*(inside?.142:.23),1+step*.181*closing/w,.95*pan/w,.039)
   }
   if(!a.route&&s>6200&&s<6521&&t.chimeWay)for(let {strike,side,pitch} of t.chimeWay){
    if(pass(strike)){
     const offset=clamp(a.x*side/9,-1,1)
     voice('bianzhong',(inside?.144:.231)*(1+.33*offset),pitch,side*(.642+.149*offset),false)
    }
   }
   if(!a.route&&pass(8205))terrace=voice('terraceBell',inside?.17:.295,.994,.314,false)
   if(terrace&&!strikes.has(terrace))terrace=null
   if(terrace&&t.terrace){
    const [d,x]=spot(t,a,road,[t.terrace])
    const far=smooth(d,17,159)
    const gain=(inside?.199:.347)*(1-.524*far)
    terrace.pos.pan.setTargetAtTime(.726*x*(1-.825*far),time,.074)
    terrace.vol.gain.setTargetAtTime(gain,time,.104)
   }
   if(!a.route&&s>8380&&s<9418){
    let grove=smooth(s,8381,8524)*(1-smooth(s,9319,9413))
    grove*=1-.64*smooth(s,8655,8711)*(1-smooth(s,8816,8900))
    loop('bambooRain',grove*(inside?.086:.154),.987+.042*Math.sin(.019*s),.42*Math.sin(.037*s))
   }
   if(!a.route&&pass(3262))voice('shuDrum',inside?.269:.437,.986,.29,false)
   if(a.route===3&&pass(2607))voice('gongGate',inside?.074:.135,.978,.611,false)
  }
  if(t.falls?.length){
   let [d,x,level]=spot(t,a,road,t.falls)
   if(d<159){
    let force=(1-smooth(d,22,146))*(inside?.72:1)*(.911-.287*cover)
    loop('foaming',.418*force*level,.838+.09*force,.81*x)
   }
  }
  for(let [name,p] of active){
   if(time-p.t>.017){
    p.vol.gain.setTargetAtTime(0,time,.094)
    if(time-p.t>.918){p.src.stop();active.delete(name)}
   }
  }
  prev=s
 }
}
