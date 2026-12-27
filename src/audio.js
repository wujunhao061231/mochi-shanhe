// All audio is local. Engine and tire pitch follow the physics clock; music
// and effects have independent gain buses so muting never alters a race.
import {prepareRiver,riverSounds} from './journeys/riverSounds.js'
import {isFull} from './nitro.js'
import {porcelain} from './pickup/porcelain.js'
import {contactSounds,prepareHits} from './contest/felt.js'
import {timbres} from './contest/timbre.js'
import {clamp,damp,rng,mix} from './data.js'
import {decode,soundstage} from './acoustics.js'
import {deskVoices,prepareDesk} from './desk.js'
import {soundtrack} from './score.js'
export {gear} from './transmission.js'
export function mixer(p){
 let river,contact,motif,ctx,master,fx,music,score,desk,clicks,endings,noise,road,room
 let notes=new Map(),lastHit=-1,lastStroke=-1,drink
 const ran=rng(721811)
 const pan=(position,to)=>{
  let b=ctx.createStereoPanner();b.pan.value=position;b.connect(to);return b
 }
 const gain=(amount,to)=>{
  let a=ctx.createGain();a.gain.value=amount;a.connect(to);return a
 }
 const filter=(k,hz,q,to)=>{
  let a=ctx.createBiquadFilter();a.type=k;a.Q.value=q;a.frequency.value=hz;a.connect(to);return a
 }
 const slide=(param,x,rate=.04)=>param.setTargetAtTime(x,ctx.currentTime,rate)
 function unlock(){
  if(!p.sound)return
  if(ctx){if(ctx.state==='suspended')ctx.resume().catch(()=>{});return}
  try{ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})}catch{return}
  let limiter=ctx.createDynamicsCompressor()
  limiter.threshold.value=-10;limiter.knee.value=8;limiter.ratio.value=6;limiter.attack.value=.006;limiter.release.value=.16;limiter.connect(ctx.destination)
  master=gain(.87,limiter);fx=gain(p.effects?p.fxVol:0,master);music=gain(p.music?.54:0,master);score=soundtrack(ctx,music)
  noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
  let a=noise.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=2*ran()-1
  clicks=gain(p.taps?p.clickVol:0,master);endings=gain(p.finals?p.endVol:0,master)
  desk=deskVoices(ctx,clicks,endings,decode,p)
  road=soundstage(ctx,fx)
  room=ctx.createConvolver()
  let length=Math.ceil(ctx.sampleRate*.68),ir=ctx.createBuffer(2,length,ctx.sampleRate)
  for(let j=0;j<2;j++){
   let x=ir.getChannelData(j)
   for(let k=0;k<length;k++)x[k]=(ran()-.5)*Math.exp(-6.4*k/length)*(k<900?.04:1)
  }
  room.buffer=ir;room.connect(gain(.136,fx))
  drink=porcelain(ctx,fx,room)
  river=riverSounds(ctx,fx,decode)
  contact=contactSounds(ctx,fx,decode)
  motif=timbres({ctx,fx,room,noise,string,drum,gust,bell,hit})
  ctx.resume().catch(()=>{})
 }
 function tone(hz,duration,vol=.1,toneType='sine',when=0,to=fx,slideTo=0,reverb=0){
  if(!ctx)return
  let c=ctx.currentTime+when,o=ctx.createOscillator()
  o.frequency.setValueAtTime(hz,c);o.type=toneType
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,c+duration)
  let a=gain(.0001,to)
  a.gain.setValueAtTime(.0001,c);a.gain.linearRampToValueAtTime(vol,c+.005)
  a.gain.exponentialRampToValueAtTime(.0001,c+duration)
  if(reverb)a.connect(gain(reverb,room))
  o.connect(a);o.start(c);o.stop(c+duration+.002)
 }
 function hit(hz,vol,sec,filterType='bandpass',rate=1,width=.9){
  if(!ctx)return
  let a=gain(vol,fx),c=ctx.currentTime
  a.gain.setValueAtTime(vol,c);a.gain.exponentialRampToValueAtTime(.0001,c+sec)
  let b=ctx.createBufferSource();b.buffer=noise;b.playbackRate.value=rate
  b.connect(filter(filterType,hz,width,a));b.start(c,ran()*.691);b.stop(c+sec)
 }
 // A plucked delay line with a wavelength-dependent loss and a short bridge impulse.
 function string(hz,vol=.13,d=1.5,delay=0,bus=fx){
  if(!ctx)return
  const start=ctx.currentTime+delay
  if(!notes.has(hz)){
   let buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*3.17),ctx.sampleRate),z=buf.getChannelData(0)
   let cycle=ctx.sampleRate/hz-.49,m=cycle|0,f=cycle-m
   let raw=Array.from({length:m+2},()=>ran()-.5)
   let v=0,prev=0,total=0
   for(let j=0;j<z.length;j++){
    if(j<=m+1)v=raw[j]-.71*raw[(j+Math.floor(m*.23))%m]
    else{
     let d=z[j-m]*(1-f)+z[j-m-1]*f
     v=(.51*d+.49*prev)*Math.exp(-3.6/hz)
     prev=d
    }
    z[j]=v;total+=v*v
   }
   let norm=Math.min(7.6,.14/Math.sqrt(total/z.length))
   for(let i=0;i<z.length;i++)z[i]*=norm
   notes.set(hz,buf)
  }
  let o=ctx.createBufferSource(),amp=gain(.0001,bus)
  let tone=filter('lowpass',hz*3+1740,.68,amp)
  let res=filter('highpass',Math.min(180,hz*.66),.625,tone)
  o.buffer=notes.get(hz)
  o.playbackRate.setValueAtTime(1.011,start)
  o.playbackRate.exponentialRampToValueAtTime(.999,start+.09)
  amp.gain.setValueAtTime(.0001,start)
  amp.gain.linearRampToValueAtTime(vol*.706,start+.0025)
  amp.gain.setTargetAtTime(0,start+.019,Math.max(.035,d*.225))
  if(bus===fx)amp.connect(room)
  o.connect(res);o.start(start);o.stop(start+Math.min(3.14,d*1.391))
  o.onended=()=>{o.disconnect();amp.disconnect();tone.disconnect();res.disconnect()}
 }
 function drum(timbre=1){
  let b=timbre
  hit(1460,.215,.112,'bandpass',1.09,1.245);hit(308,.37,.263,'lowpass',.93)
  tone(164*b,.566,.211,'sine',0,fx,67*b)
  tone(268*b,.416,.091,'sine',.004,fx,145*b)
  tone(504*b,.205,.047,'sine',0,fx,349*b)
 }
 // Use the very close detuned modes of a bronze bell, a dry split bamboo
 // impact, and a short pass of moving air, all on the same room bus.
 function bell(pitch,v,len){
  for(let [m,amp,d] of [[1,1,1],[1.004,.41,1.18],[1.511,.48,.837],[2.18,.22,.581],[2.816,.21,.327],[3.964,.172,.287],[5.697,.09,.193]]){
   tone(pitch*m,len*d,amp*v,'sine',0,fx,0,.32)
  }
  hit(1627,.106,.108,'bandpass',.886,2.114)
 }
 function gust(start,end,duration,vol,k=1){
  let t=ctx.currentTime,b=ctx.createBufferSource()
  b.buffer=noise;b.playbackRate.value=.812
  let a=gain(.0001,fx),f=filter('bandpass',start,k,a)
  a.connect(gain(.145,room))
  f.frequency.setValueAtTime(start,t);f.frequency.exponentialRampToValueAtTime(end,t+duration)
  a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(vol,t+duration*.194)
  a.gain.exponentialRampToValueAtTime(.0001,t+duration)
  b.connect(f);b.start(t,ran()*.28);b.stop(t+duration+.01)
 }
 function spell(j){
  if(j===0){gust(316,1914,1.437,.214);string(330,.112,.85);string(494,.112,.98,.104)}
  if(j===1){
   gust(517,2357,.912,.154,1.24)
   ;[392,494,587,784].forEach((n,i)=>string(n,.112,.856,.065*i))
  }
  if(j===2)bell(329.63,.123,2.513)
  if(j===3){
   gust(219,1373,.795,.289,1.533);gust(1112,187,1.128,.145,1.52)
   tone(169,.771,.109,'sine',.008,fx,47,.185);string(147,.185,1.193)
  }
  if(j===4){
   for(let [pitch,offset] of [[526,0],[717,.062],[952,.123]]){
    tone(pitch,.146,.11,'sine',offset,fx,pitch*.87,.46)
    tone(pitch*2.297,.064,.038,'sine',offset,fx,pitch*1.95)
   }
   hit(1321,.411,.257,'bandpass',1.07,1.47)
  }
  if(j===5){gust(2414,133,.823,.308,.617);hit(2101,.152,.223,'highpass');drum(.746)}
 }
 // Inharmonic flexural modes of a suspended cut stone. A short,
 // low wooden contact reaches both ears before the ringing partials.
 function stoneChime(e){
  const bus=pan(e.side*.456,fx),start=ctx.currentTime
  const pitch=e.val
  const strength=(e.strike?.108:.053)*(e.air?1.07:1)
  let left=0
  const partial=(ratio,level,length,delay)=>{
   left++
   const tone=ctx.createOscillator(),envelope=ctx.createGain(),t=start+delay
   const hz=pitch*ratio
   tone.frequency.setValueAtTime(hz*1.0019,t)
   tone.frequency.exponentialRampToValueAtTime(hz,t+.052)
   let g=envelope.gain
   g.setValueAtTime(0,t);g.linearRampToValueAtTime(level*strength,t+.0037)
   g.exponentialRampToValueAtTime(.000017,t+length)
   tone.connect(envelope);envelope.connect(bus)
   tone.start(t);tone.stop(t+length+.01)
   tone.onended=()=>{tone.disconnect();envelope.disconnect();if(!--left)bus.disconnect()}
  }
  partial(1,.993,1.628,0);partial(1.00573,.233,1.43,.005)
  partial(1.784,.225,.579,.0011);partial(2.613,.098,.341,.0006)
  partial(3.249,.082,.214,0);partial(.476,.132,.127,0)
 }
 // A heavy cast bell. The two near-unisons have distinct decay
 // times. A softer pair of reflections returns from the opposite wall.
 function valleyBell(){
  const at=ctx.currentTime,out=pan(.139,fx),echo=pan(-.498,fx)
  out.pan.setValueAtTime(.139,at)
  out.pan.linearRampToValueAtTime(.623,at+1.116)
  const distant=gain(.691,room)
  out.connect(distant)
  const source=gain(1,out),back=ctx.createDelay(.61)
  back.delayTime.value=.263
  const bounce=gain(.267,echo)
  source.connect(back);back.connect(filter('lowpass',617,.61,bounce))
  const answer=ctx.createDelay(.71)
  answer.delayTime.value=.457
  source.connect(answer);answer.connect(gain(.117,echo))
  const partial=(pitch,level,decay,attack,delay=0)=>{
   const t=at+delay
   const a=ctx.createOscillator(),g=gain(.00001,source)
   a.frequency.setValueAtTime(pitch*1.00613,t)
   a.frequency.exponentialRampToValueAtTime(pitch,t+.091)
   g.gain.setValueAtTime(.000002,t);g.gain.linearRampToValueAtTime(level,t+attack)
   g.gain.exponentialRampToValueAtTime(.000012,t+decay)
   a.connect(g);a.start(t);a.stop(t+decay+.012)
   a.onended=()=>{a.disconnect();g.disconnect()}
  }
  for(let par of [[110,.111,4.977,.071],[110.872,.071,3.171,.061,.006],[222.35,.072,3.242,.038],[224.56,.032,2.172,.028],[293.66,.086,3.241,.023],[367.3,.048,2.411,.012],[485.76,.021,1.23,.014],[632,.017,.927,.009],[861.7,.009,.511,.007],[1276.36,.0041,.38,.006],[96,.079,.191,.005],[167,.066,.137,.004]])partial(...par)
  hit(326,.086,.291,'bandpass',.76,1.1)
 }
 function one(e,a){
  if(!ctx||!p.effects||!p.sound)return
  if(e.type==='turnWork'&&river?.(e))return
  if(a&&contact?.(e,a))return
  if(a&&motif?.(e,a))return
  road.event(e,a)
  if(e.surgeSpan&&isFull(e)){
   // The low skin arrives first, the upper strings follow the crest.
   tone(157,.393,.127,'sine',0,fx,64)
   hit(389,.212,.124,'lowpass',.83)
   gust(408,2187,.381,.121,1.147)
   string(293.66,.071,.785,.028);string(587.33,.049,.648,.107)
  }else if(e.surgeSpan){
   gust(813,2179,.277,.099,1.314)
   string(440,.066,.456,.05)
  }
  switch(e.type){
   case 'driveCue':{
    // 短擦、长擦、压弦的响度各异。点漂转惯性时若两声靠得太近，略去第二次起音。
    const kind=e.style,now=ctx.currentTime
    if(e.name==='onDriftStart'&&now-lastStroke>.112){
     lastStroke=now
     const b=kind==='trail',l=kind==='glide'
     gust(b?1682:l?921:1381,b?383:631,l?.271:.196,l?.037:.068,.756)
     if(b||kind==='push')tone(b?137:92,.156,b?.099:.067,'sine',0,fx,b?49:163)
    }
    if(e.name==='onDriftShift'&&now-lastStroke>.108){
     lastStroke=now
     if(kind==='line')gust(1269,327,.291,.079,1.218)
     if(kind==='switch'){gust(537,1711,.137,.072);hit(932,.042,.145,'bandpass',.71)}
    }
    if(e.name==='onSwallow'){
     // 金燕拨散弦，早收为绰，青燕应和成上行双音。留出原本的引擎与路面声。
     if(kind==='catch'){string(293.66,.134,.367);gust(526,1295,.239,.063,.89)}
     else if(kind==='fold'){
      string(392,.126,.627,.009);tone(98,.245,.117,'sine',0,fx,66)
      gust(416,1623,.324,.127,.923)
     }else{
      string(392,.097,.594);string(440,.126,.817,.081)
      gust(1581,535,.291,.097,1.22)
     }
    }
    if(e.name==='onExitBoost'&&!e.swift&&!a?.boost){gust(661,1323,.237,.089,.84);string(329.63,.068,.362,.034)}
    break
   }
   case 'turnWork':{
    if(e.key==='lash'){
     const k=e.side||1,active=pan(.592*k,fx)
     if(e.stage==='tied'){
      // 先听见压下去的那一侧绞紧横索，再听见对面抬起的木舷响。
      hit(618,.083,.103,'bandpass',1.173,2.442)
      gust(1681,469,.165,.064,1.173)
      string(293.66,.113,.427,.031,pan(-.477*k,fx))
      tone(440,.468,.066,'sine',.161,active,442,.18)
     }else{
      gust(193,1346,.407,.116,1.24)
      hit(254,.109,.146,'lowpass',1.047)
      hit(1371,.076,.153,'highpass',1.12,1.312)
      const d=e.other?329.63:392
      string(d,.121,.718,.01,active)
      tone(d*1.5,.541,.054,'sine',.082,fx,0,.211)
      tone(d*2,.633,.035,'sine',.133,fx,0,.112)
     }
    }
    if(e.key==='clayWheel'){
     if(e.stage==='wash'){
      const p=[392,493.88,587.33][(e.n-1)%3]
      hit(1542,.091,.118,'highpass',1.73)
      gust(866,3212,.312,.072,1.137)
      string(p,.097,.656,.023)
      tone(1.74*p,.806,.049,'sine',.067,fx,0,.13)
     }else{
      const g=e.loud,root=[116,98,130][e.i]
      hit(root*3.021,.111*g,.123,'bandpass',1.781,.742)
      tone(root,.418,.176*g,'sine',.011,fx,root*.69,.161)
      gust(328,82,.356,.093*g,.934)
      hit(root*7.247,.063*g,.038,'bandpass',1.053)
     }
    }
    if(e.key==='saggar'){
     if(e.stage==='lock'){
      hit(317,.154,.081,'bandpass',1.09);string(246.941,.077,.417,.021)
      tone(372,.547,.069,'sine',.076,fx,0,.177)
      gust(613,1856,.69,.076,1.241)
     }else if(e.stage==='land'){
      tone(109.61,.377,.147,'sine',0,fx,72,.141)
      bell(554.37,.074,.996);string(739.99,.071,.962,.141)
     }else{
      hit(874,.207,.106,'highpass',1.221,.96)
      tone(693,.257,.086,'sine',.018,fx,447,.288)
      for(let j=0;j<5;j++)tone([831,1109,1831,2623,1324][j],.338-j*.039,.044-j*.005,'sine',.03+.011*j*j,fx,0,.242)
     }
    }
    if(e.key==='porcelainEcho'){
     const reply=e.stage==='answer'
     const root=e.pitch*(e.tone<0?.75:e.tone>0?1.25:1)
     // 瓷片底音和略偏离整数倍的泛音。回程用另一只低一八度的瓷盏应和。
     tone(root,reply?1.721:1.29,reply?.079:.058,'sine',0,fx,0,.295)
     tone(root*2.714,.738,.023,'sine',.003,fx,0,.238)
     tone(root*4.236,.264,.011,'sine',.007,fx,0,.174)
     if(reply){
      string(root*.5,.089,1.344,.051)
      tone(root*1.504,.934,.044,'sine',.135,fx,0,.431)
      if(e.n===3)string(root*2,.038,1.17,.27)
     }
    }
    if(e.key==='porcelainSky'){
     const blue=e.side>0
     if(e.stage==='land'){
      if(blue){bell(587.33,.064,1.103);string(1174.66,.061,.865,.082)}
      else{gust(127,1034,.316,.142,.571);string(293.66,.083,.974,.037)}
     }else{
      const pitch=blue?493.88:329.63
      gust(519,1946,.851,.074,1.319)
      string(pitch,.079,1.355);string(pitch*1.5,.059,.951,.159)
      string(pitch*2,.043,.884,.275)
     }
    }
    if(e.key==='clay'){
     // 瓷响偏清，添柴是短木声。扇风升调，过窑门才落鼓。
     if(e.stage==='glaze'){
      const f=[0,587.33,739.99,880][e.n]
      hit(f*3.73,.062,.089);string(f,.082,.623)
      string(f*2.018,.052,.421,.037)
     }else if(e.stage==='throw'){
      bell(587.33,.073,.823);gust(672,2467,.46,.084,.871)
      string(880,.057,.836,.051);string(1174.66,.072,.733,.143)
     }else if(e.stage==='pine'){
      hit(677,.123,.131);string(220,.082,.423);string(440,.052,.381,.058)
     }else if(e.stage==='lit'){
      drum(.59+.094*e.n);gust(263,1212+193*e.n,.757,.138,.742)
      string(293.66,.107,1.314,.081);string(440,.063,1.117,.149)
      if(e.n===3)string(587.33,.082,.978,.237)
     }else{
      const f=[293.66,392,493.88,587.33][e.n]
      gust(447,728+448*e.n,.446,.087+.012*e.n,1.11)
      string(f,.075,.698,.056);string(f*1.503,.042,.483,.119)
     }
    }
    if(e.key==='hold'){
     // 舱闩落木，远处回一声铜震。两次借浪分别从徵音、宫音向上挑。
     if(e.stage==='batten'||e.stage==='wake'){
      const v=e.stage==='batten'?1:.64
      hit(393,.16*v,.158,'bandpass',.89,1.258)
      tone(133.7,.256,.126*v,'sine',0,fx,87,.112)
      string(293.66,.077*v,1.22,.074)
      tone(591.3,.863,.037*v,'sine',.097,fx,0,.334)
      gust(242,993,.797,.079*v,.907)
     }else{
      const crest=e.stage==='breaker',f=crest?587.33:440
      gust(287,2428,.389,.154,.874)
      hit(1859,.071,.612,'bandpass',.796,1.261)
      tone(f*.38,.262,.073,'sine',0,fx,f*.515,.131)
      string(f,.094,1.158,.046)
      string(f*1.496,.056,.733,.144)
      if(crest)string(f*2,.039,.863,.221)
     }
    }
    if(e.key==='ray'){
     if(e.stage==='call'){gust(587,314,.76,.069);string(146.83,.093,1.36);string(220,.068,.786,.217)}
     if(e.stage==='wake'){hit(1378,.064,.204);string(523.25,.088,.49,.104)}
     if(e.stage==='overtake'){gust(136,752,.42,.139,.74);string(392,.077,1.208,.076);string(587.33,.081,.917,.162);string(783.99,.055,.766,.269)}
    }
    if(e.key==='draft'){
     if(e.stage==='leap'){gust(293,3420,.438,.151,1.16);string(493.88,.064,.74,.096);string(739.99,.046,.63,.183)}
     else{hit(328,.096,.117);string(987.77,.071,1.02,.028);gust(536,1831,.323,.118)}
    }
    if(e.key==='maple'){
     const f=[392,493.88,587.33,783.99,880,987.77][Math.min(5,e.stage-1)]
     hit(f*2.014,.089,.214);string(f,.098,.924,.02)
     if(e.stage===3){gust(479,1636,.462,.146);string(f*1.499,.081,.866,.117)}
    }
    if(e.key==='tea'){
     if(e.stage==='leaf'){gust(2867,4121,.276,.081);string(783.99,.077,.419,.047)}
     if(e.stage==='steep'){gust(188,1287,.35,.119);string(587.33,.055,.584)}
     if(e.stage==='cup'){hit(1374,.075,.181);string(783.99,.062,1.111);string(1174.66,.066,.828,.173)}
    }
    if(e.key==='bronzeBell'){
     // 上层的角音落在桥下的低八度。两铎相应时，多出一缕高泛音。
     const f=e.stage==='first'?659.26:329.63
     bell(f,.102,1.201)
     tone(f*1.413,.408,.034,'sine',.029,fx,f*1.409,.117)
     if(e.stage==='pair'){
      string(f*2,.076,1.39,.117)
      tone(f*3,1.067,.052,'sine',.15,fx,f*3.009,.372)
     }
    }
    if(e.key==='top'){
     // 依次听到绳丝轻响、收紧的鞭梢、木尜带出的低振音。借行只响一记冰铃。
     if(e.stage==='thread'){
      gust(544,2917,.181,.072,.917)
      string(293.66,.074,.428,.017)
     }else if(e.stage==='strike'){
      gust(879,4261,.111,.115,1.61)
      hit(1644,.132,.097)
      tone(296,.146,.105,'sine',.009,fx,127,.217)
      string(440,.091,.846,.024)
      string(659.26,.073,.772,.121)
      tone(141.93,.821,.051,'sine',.078,fx,196,.246)
      tone(286.21,.616,.026,'sine',.072,fx,392.73,.247)
      gust(1176,391,.825,.059,.91)
     }else{
      string(880,.066,.84,.013)
      string(1174.66,.047,.781,.104)
     }
    }
    if(e.key==='frost'){
     if(e.stage==='crunch'){hit(1447,.134,.223);gust(2444,584,.212,.064)}
     else{
      let pitch=e.stage==='slide'?1174.66:880
      hit(3141,.11,.145)
      string(pitch,.068,.78,.041)
      if(e.stage==='clear'){string(1318.51,.047,.87,.16);gust(427,1411,.201,.086)}
     }
    }
    if(e.key==='whirl'){
     if(e.stage==='spin'){gust(272,1492,.573,.15,.71);string(293.66,.058,1.08)}
     else{gust(524,2611,.411,.142,1.62);string(587.33,.073,.912);string(880,.053,.696,.102)}
    }
    if(e.key==='silkFan'){
     if(e.stage==='touch'){gust(1992,516,.237,.122,1.179);hit(412,.077,.175)}
     else{
      const tone=[0,587.33,739.99,880][e.stage]
      string(tone,.074,1.06);hit(tone*1.49,.058,.072)
      if(e.stage===3)string(1174.66,.046,1.189,.126)
     }
    }
    if(e.key==='konghou'){
     if(e.stage==='pluck'){
      // 悬弦依次响起，回旋方向决定由低至高或由高返低。
      const notes=[220,293.66,329.63,440,493.88,587.33]
      for(let z=0;z<6;z++){
       let root=notes[e.side>0?z:5-z],at=.036*z+.0037*z*z
       string(root,.087-.0047*z,.93-.05*z,at)
       tone(root*2.008,.52,.019,'sine',at+.009,fx,0,.212)
      }
     }else{
      string(220,.114,1.18);string(329.63,.09,1.371,.063)
      tone(659.25,.746,.031,'sine',.142,fx,0,.479)
      gust(552,1258,.31,.062,.823)
     }
    }
    if(e.key==='rabbits'){
     // 同一小节的三次拨弦。第一、二声用拨子轻挑，第三声合弦后留一声低鼓。
     const leg=e.stage==='start'?0:e.stage==='pass'?1:2
     const low=[220,293.66,329.63][leg]
     const coda=leg===2
     gust(393+leg*168,1361+leg*135,.195+leg*.02,.061,.71)
     string(low,.118,coda?1.034:.572,.006)
     string(low*2,.052,.391,.037)
     tone(low*.5,.228,.062,'sine',.003,fx,low*.488,.43)
     if(coda){
      tone(121,.331,.139,'sine',.012,fx,58)
      string(440,.109,1.327,.126);string(659.25,.054,1.064,.168)
      gust(1341,617,.371,.067,1.329)
     }
    }
    if(e.key==='ao'){
     // 灯柄轻振、轮轴旋起、纸马骤出，三次落点各有不同的音色。
     if(e.stage==='lit'){
      hit(871,.067,.082,'bandpass',.511,2.22)
      string(293.66,.051,.776);string(440,.045,.811,.083)
      tone(881.4,.627,.019,'sine',.085,fx,0,.19)
     }else if(e.stage==='spin'){
      gust(1276,512,.432,.082,1.18)
      string(587.33,.059,.81);string(659.25,.043,.641,.088);string(880,.026,.92,.183)
     }else if(e.stage==='leap'){
      hit(249,.105,.198,'lowpass',.789)
      for(const [start,pitch] of [[0,168],[.112,193],[.312,129],[.377,163]]){
       tone(pitch,.131,.087,'sine',start,fx,pitch*.629,.051)
       tone(pitch*2.16,.074,.026,'triangle',start+.003,fx,pitch*1.338,.037)
      }
      gust(503,1690,.669,.087,1.556)
      string(220,.077,1.398,.013);string(329.63,.071,1.28,.077);string(493.88,.052,1.011,.256)
     }else if(e.stage==='tear'){
      hit(794,.111,.222,'bandpass',.871,1.4)
      gust(2951,438,.34,.162,1.814)
      tone(107,.245,.108,'sine',.011,fx,61,.105)
      string(587.33,.072,.766);string(293.66,.06,.703,.128)
     }
    }
    if(e.key==='rice'){
     if(e.stage==='toss'){
      // 谷壳一扬，竹筛先轻轻颤两下。
      hit(1317,.088,.072,'bandpass',.709,1.872)
      gust(2827,925,.302,.073,1.812)
      string(329.63,.053,.823);string(493.88,.045,.58,.087)
     }else if(e.stage==='winnow'){
      hit(341,.126,.234,'lowpass',.831)
      tone(139,.256,.113,'sine',0,fx,72,.081)
      gust(328,2219,.693,.153,.83);gust(2107,711,.672,.101,1.916)
      string(246.94,.068,1.269);string(369.99,.066,1.12,.069);string(554.37,.058,.926,.164)
     }else if(e.stage==='sift'){
      gust(2454,366,.232,.108,2.079);string(739.99,.067,.699,.018)
     }else if(e.stage==='gale'){
      string(493.88,.059,.96);string(659.25,.041,1.045,.104)
      gust(346,1504,.499,.086,.94)
     }else if(e.stage==='eddy')string(369.99,.043,.681)
    }
    if(e.key==='plume'){
     if(e.stage==='catch'){
      // 木榫轻触，双弦顺着外坡上扬。回雁落地才收最后一个泛音。
      hit(478,.105,.131,'bandpass',.93,2.45)
      string(246.94,.065,.764);string(369.99,.061,.945,.103)
      gust(383,1193,.74,.092,1.16)
     }else if(e.stage==='launch'){
      tone(174,.247,.136,'sine',0,fx,99,.107)
      hit(246,.092,.447,'lowpass',.778)
      gust(256,1628,.786,.148,.82);gust(1758,862,.973,.058,1.49)
      string(329.63,.077,1.028);string(493.88,.059,.987,.056);string(659.255,.042,1.149,.168)
     }else if(e.stage==='land'){
      hit(416,.074,.156,'bandpass',.97,1.538)
      string(329.63,.07,1.188);string(493.88,.069,1.322,.067)
      string(739.99,.045,1.461,.138)
      gust(1016,411,.579,.074,1.136)
     }else gust(661,263,.395,.077,.758)
    }
    if(e.key==='folding'){
     if(e.stage==='spread'){
      gust(518,1643,.451,.081,1.17)
      string(293.665,.085,1.143);string(440,.072,1.05,.079);string(587.33,.063,1.238,.166)
     }else if(e.stage==='wake'){
      string(392,.051,.761);string(587.33,.039,.788,.092)
     }else{
      hit(196,.049,.136);string(493.883,.061,1.118);string(659.255,.052,1.348,.106)
      gust(617,837,.856,.069,.86)
     }
    }
    if(e.key==='river'){
     let pitch=[392,523.25,659.255][e.stage]
     string(pitch,.083,1.016)
     string(pitch*2,.045,.771,.091)
     if(e.stage===2){string(784,.054,1.44,.179);gust(1244,2682,.429,.049,1.03)}
    }
    if(e.key==='jack'){
     if(e.stage==='trip'){drum(.588);hit(341,.094,.161);string(220,.058,.83,.073)}
     else{gust(320,1483,.419,.144,.864);string(494,.079,.807);string(740,.059,.72,.101)}
    }
    if(e.key==='sluice'){
     if(e.stage==='dry'){string(659,.061,.81);string(880,.054,.747,.081)}
     else{gust(1887,548,.355,.126,1.241);hit(2836,.12,.21);if(e.stage==='cut')string(1108,.067,.98)}
    }
    break
   }
   case 'qing':stoneChime(e);break
   case 'wingbeat':gust(2149,447,.517,.167,.56);string(587.33,.095,1.106);string(1174.66,.061,.881,.077);break
   case 'nightBell':valleyBell();break
   case 'tuned':string(e.side<0?880:440,.047,.983,.117);break
   case 'refill':string(784,.082,.641);string(494,.119,.914,.077);break
   case 'takeoff':
    gust(e.val===6?1187:268,e.val===6?213:1861,e.val===5?1.71:.94,.185,.68)
    if(e.val===5)string(392,.084,1.17)
    break
   case 'plume':{
    let note=[0,587.33,739.99,987.77][e.order]
    string(note,.101,1.07);string(note*2.001,.034,.617,.036)
    if(e.order===3)string(1174.66,.061,1.373,.155)
    break
   }
   case 'flick':string(293.665,.076,.822);break
   case 'reversal':string(440,.086,1.027);string(587.33,.073,1.202,.128);break
   case 'warp':string(369.99,.063,.619);break
   case 'chain':if(e.val){string(554.37,.093,.81);string(739.99,.079,1.048,.063);string(1108.73,.067,.933,.154)}break
   case 'precision':string(494,.074,.871);string(740,.097,1.047,.082);break
   case 'collect':
    string(659.26,.096,.56);string([784,988,1318.51,880,740,1174.66][e.val],.111,.811,.053)
    hit(2762,.044,.18,'bandpass',1.05,1.5);break
   case 'parry':bell(494,.092,1.36);string(988,.097,1.238,.057);break
   case 'strike':string(587.33,.103,.73);string(880,.124,.84,.048);hit(700,.266,.21);break
   case 'struck':
    drum(e.val===4?.82:.616)
    hit(e.val===4?2512:522,.19,.41,'bandpass',.715)
    tone(142,.393,.1,'sine',0,fx,56);break
   case 'charm':spell(e.val);break
   case 'count':
    if(e.val>0){drum(.864+.076*(3-e.val));string([0,440,392,294][e.val]||294,.114,.8)}
    else{drum(.691);string(588,.132,1.52);string(882,.085,1.25,.042);hit(336,.29,.39,'lowpass')}
    break
   case 'letter':case 'mend':
    ;[392,494,587,784].forEach((hz,i)=>string(hz,.108,1.66,i*.072))
    hit(738,.21,.32,'bandpass',1.43);break
   case 'survive':
    drum(.93);string(330,.109,.78);string(660,.08,1.09,.113);break
   case 'miss':case 'spill':
    tone(219,.414,.106,'sine',0,fx,115);hit(773,.16,.128);break
   case 'bank':string([330,440,494,587,740][e.val-1],.112,1.07);break
   case 'apex':string(784,.095,.89);string(1174,.071,.67,.086);break
   case 'pluck':string([196,220,261.63,293.66,329.63,392,440][clamp(e.val-1,0,6)],.2,1.52);break
   case 'drum':drum(.779);break
   case 'chime':string([494,588,740][e.val],.143,.88);break
   case 'resonate':string(988,.128,.78);string(1318,.085,1.45,.081);hit(793,.24,.317);break
   case 'drop':drink(e,road.depth||0);break
   case 'skill':
    ;[293.66,440,587.33,740,880].forEach((hz,i)=>string(hz,.081,.85,i*.054))
    hit(725,.26,1.34,'bandpass',.87)
    break
   case 'bump':{
    const f=e.force??.53
    tone(195,.159,.088*f,'sine',0,fx,98)
    tone(438,.084,.029*f,'sine',.007,fx,381)
    break
   }
   case 'hit':{
    if(e.rail)break // 护栏只用 road.event 的滑擦采样，不再叠低频重击。
    if(ctx.currentTime-lastHit<.24)return
    const f=e.force??1
    lastHit=ctx.currentTime;hit(494,.194,.31*f);hit(1885,.071,.22*f)
    tone(122,.36,.137*f,'triangle',0,fx,39);break
   }
   case 'jump':case 'pad':case 'boost':hit(629,.181,.79,'lowpass');tone(84,.41,.083,'sine',0,fx,42);break
   case 'land':{let k=e.hard||.84;tone(123,.57,.165*k,'sine',0,fx,37);hit(483,.39,.61*k,'lowpass');break}
   case 'seal':case 'guard':case 'lap':case 'pass':
    string(587,.08,.76);string(e.type==='pass'?740:880,.076,.91,.088);break
  }
 }
 function click(k){desk?.click(k)}
 function update(r,paused,modal,ev=[],audition=-1){
  if(!ctx)return
  slide(clicks.gain,p.taps?p.clickVol:0,.012)
  slide(endings.gain,p.finals?p.endVol:0,.017)
  if(!p.sound||document.hidden)desk.hush()
  slide(master.gain,p.sound&&!document.hidden?.87:0,.033)
  slide(fx.gain,p.effects?(p.fxVol??.92):0,.021);slide(music.gain,p.music?(p.musicVol??.407)*(r?1.154:1):0,.064)
  score.follow(r?r.p.track:audition,!!(p.sound&&p.music&&p.musicVol>0&&!document.hidden&&(!r||!paused&&r.phase!=='finish')),r?.phase==='finish'?.317:.136)
  score.submerge(r)
  if(r&&ev.some(e=>e.type==='finish'))desk.finish(r)
  else for(let e of ev)one(e,r?.me)
  road.update(r,paused||!p.effects||!p.sound||document.hidden,p.camera,score.cursor)
 }
 return {unlock,update,click,preview:i=>desk?.preview(i),prepare:()=>Promise.all([prepareDesk(decode),prepareHits(decode),prepareRiver(decode)]),
  stop(){score?.stop()},
  get accent(){return desk?.current||''},
  start(){score?.stop(false,.69)},
  get state(){return {initialized:!!ctx,playing:0,offset:0,mode:'',...score?.state,time:ctx?.currentTime}},
  get engines(){return road?.ready},get context(){return ctx},get output(){return master}
 }
}
