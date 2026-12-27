import {rng,clamp} from '../../data.js'

// breath colour in Hz, flutter rate, fundamental, two resonances,
// lifting interval, time of the second stroke, strength of the bell.
const reeds={
 wing:[3830,13,493.88,2.011,3,1.176,.11,.032],
 vessel:[1420,8,146.83,2.712,4.127,1.012,.042,.061],
 jewel:[3400,21,740,1.521,2.651,1.003,.143,.041],
 silk:[2950,18,392,1.498,2.011,1.059,.22,.024],
 brush:[2180,24,293.66,2.012,3.126,.889,.079,.029],
 wood:[1790,9,329.63,2.506,3.798,.965,.188,.047],
 bronze:[2640,17,220,4.309,6.22,1.001,.153,.043],
 song:[2710,10,440,2.001,3.003,1.012,.167,.043],
 flock:[1584,7,146.832,2.004,3.011,1.002,.192,.017],
 spray:[4230,19,587.33,1.334,2.733,1.062,.068,.023],
 gale:[1670,7,123.47,2.235,3.06,1.169,.093,.046]
}
export function reedSound(ctx,to){
 const rand=rng(274581)
 let roll,breath,prev=-10
 function source(){
  if(breath)return breath
  const rate=ctx.sampleRate,l=Math.floor(rate*2.9417)
  breath=ctx.createBuffer(2,l,rate)
  for(let side=0;side<2;side++){
   let a=0,b=0,c=0
   const buf=breath.getChannelData(side)
   for(let i=0;i<l;i++){
    let p=rand()+rand()-1
    a+=(p-a)*.294;b+=(p-b)*.052;c+=(p-c)*.006
    buf[i]=(a-b)*.91+(b-c)*2.813
   }
   let gap=buf[l-1]-buf[0]
   for(let i=0;i<160;i++)buf[l-i-1]-=gap*(1-i/160)
  }
  return breath
 }
 function fan(t,side,loop=false){
  const reed=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter(),p=ctx.createStereoPanner()
  reed.buffer=source()
  reed.loop=loop
  p.pan.value=side;g.gain.value=0
  f.type='lowpass';f.Q.value=.23
  reed.connect(f);f.connect(p);p.connect(g);g.connect(to)
  reed.start(t,rand()*1.11)
  reed.onended=()=>{reed.disconnect();f.disconnect();p.disconnect();g.disconnect()}
  return {reed,q:reed.playbackRate,f:f.frequency,v:g.gain,p:p.pan}
 }
 function chime(t,hz,gain,span,rise,pos){
  let s=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner()
  p.pan.value=pos
  s.frequency.setValueAtTime(hz/rise,t)
  s.frequency.exponentialRampToValueAtTime(hz,t+span*.28)
  g.gain.value=0
  g.gain.setValueAtTime(0,t)
  g.gain.linearRampToValueAtTime(gain,t+.016)
  g.gain.exponentialRampToValueAtTime(gain*.121,t+span*.435)
  g.gain.exponentialRampToValueAtTime(.00001,t+span)
  s.connect(g);g.connect(p);p.connect(to)
  s.start(t);s.stop(t+span+.004)
  s.onended=()=>{s.disconnect();g.disconnect();p.disconnect()}
 }
 function beat(id,p,weight){
  let t=ctx.currentTime
  if(t-prev<.45)return
  prev=t
  const [hz,rate,note,r1,r2,up,delay,vol]=id===94?reeds.flock:reeds[p.voice]||reeds.brush
  const base=note*(rand()<.721?1:1.4983)
  const unit=.801+.399*rand()
  for(let i of [0,1]){
   let hand=i?1:-1
   const at=t+i*delay*unit,open=fan(at,.379*hand)
   open.p.linearRampToValueAtTime(.74*hand,at+.4)
   open.q.setValueAtTime(.43+i*.077,at)
   open.q.exponentialRampToValueAtTime(1.164,at+.348)
   open.q.exponentialRampToValueAtTime(.672,at+.93)
   open.f.setValueAtTime(430,at)
   open.f.exponentialRampToValueAtTime(hz,at+.136)
   open.f.exponentialRampToValueAtTime(719,at+.745)
   open.v.setValueAtTime(0,at)
   for(let j=0;j<25;j++){
    let a=j*.032
    let s=(1-Math.exp(-a*32))*Math.exp(-a*(i?4.7:6.6))*(.796+.204*Math.cos(a*6.283*rate))
    open.v.linearRampToValueAtTime(.396*s*weight,at+a)
   }
   open.v.linearRampToValueAtTime(0,at+.959)
   open.reed.stop(at+.968)
   const ring=base*(i?1.498:1),amp=weight*vol*(i?.547:1)
   chime(at+.024,ring,amp,.85,up,hand*.303)
   chime(at+.029,ring*r1,amp*.329,.759,up,hand*.417)
   chime(at+.037,ring*r2,amp*.154,.56,1+.42*(up-1),hand*.613)
  }
 }
 function run(id,p,speed=0,pan=0,fast=false,slip=0,load=0){
  let t=ctx.currentTime
  if(!roll){
   if(!p||!speed)return
   roll=fan(t,0,true)
  }
  let [hz,rate]=id===94?reeds.flock:reeds[p?.voice]||reeds.brush
  let shell=clamp(.327*speed+.387*+fast+.589*slip+.259*load)
  let breath=.84+.16*Math.cos(rate*4.71*t)
  roll.q.setTargetAtTime(.398+speed*.564+slip*.158+.013*(id%7||0),t,.088)
  roll.v.setTargetAtTime((.133+.041*load)*shell*breath,t,.045)
  roll.f.setTargetAtTime(725+hz*shell,t,.052)
  roll.p.setTargetAtTime(pan*(.336+.21*load),t,.079)
 }
 return {run,beat}
}
