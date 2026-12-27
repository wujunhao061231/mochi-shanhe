import {clamp,rng} from '../../data.js'

// A film of running water, two unequal porcelain modes and the short,
// upward chirp of a collapsing bubble. No network or external samples.
export function waterSound(ctx,to){
 const rnd=rng(20261217)
 let buffer=null,bed=null,gate=-1
 function fill(){
  const sr=ctx.sampleRate,len=Math.round(sr*2.9813)
  buffer=ctx.createBuffer(2,len,sr)
  for(let channel=0;channel<2;channel++){
   let b=buffer.getChannelData(channel),low=0,upper=0,breath=0
   for(let j=0;j<len;j++){
    const n=rnd()*2-1
    low+=(n-low)*.063
    upper+=(n-upper)*.439
    breath+=(n-breath)*.004
    b[j]=.974*(upper-low)+1.176*(low-breath)
   }
   for(let i=0;i<37;i++){
    let start=Math.floor(rnd()*len)
    const f=511+1617*rnd()**1.69,amp=.048+.091*rnd()
    for(let j=0;j<sr*.057;j++){
     let t=j/sr
     b[(j+start)%len]+=amp*Math.exp(-t*79)*Math.sin(6.2831853*(1+3.074*t)*f*t)*(1-Math.exp(-640*t))
    }
   }
   // Cross the loop boundary on matching samples.
   let seam=b[0]-b[len-1]
   for(let j=0;j<54;j++)b[len-1-j]+=seam*(1-j/54)
  }
 }
 function wash(hz,pan,at,loop=false){
  if(!buffer)fill()
  const src=ctx.createBufferSource(),gain=ctx.createGain(),cut=ctx.createBiquadFilter(),p=ctx.createStereoPanner()
  cut.type='lowpass';cut.frequency.value=hz;cut.Q.value=.314
  gain.gain.value=0;p.pan.value=pan
  src.buffer=buffer;src.loop=loop
  src.connect(cut);cut.connect(gain);gain.connect(p);p.connect(to)
  src.start(at,rnd())
  src.onended=()=>{src.disconnect();cut.disconnect();gain.disconnect();p.disconnect()}
  return {pan:p.pan,v:gain.gain,f:cut.frequency,q:src.playbackRate,src}
 }
 function sing(hz,amp,len,at,pan,up){
  let src=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner()
  src.frequency.setValueAtTime(hz,at)
  src.frequency.exponentialRampToValueAtTime(hz*up,at+.73*len)
  g.gain.setValueAtTime(.00001,at)
  g.gain.exponentialRampToValueAtTime(amp,at+.011)
  g.gain.exponentialRampToValueAtTime(.00001,at+len)
  p.pan.value=pan
  src.connect(g);g.connect(p);p.connect(to)
  src.start(at);src.stop(at+len)
  src.onended=()=>{src.disconnect();g.disconnect();p.disconnect()}
 }
 function surge(weight){
  let now=ctx.currentTime
  if(now-gate<.397)return
  gate=now
  const key=rnd()<.67?587.33:493.88
  for(let k of [-1,1]){
   let t=now+(k<0?0:.041)
   const w=wash(525,.487*k,t)
   w.v.setValueAtTime(0,t)
   w.v.linearRampToValueAtTime(.19*weight,t+.066)
   w.v.exponentialRampToValueAtTime(.0001,t+.878)
   w.f.setValueAtTime(574,t)
   w.f.exponentialRampToValueAtTime(4884,t+.217)
   w.f.exponentialRampToValueAtTime(954,t+.56)
   w.q.setValueAtTime(.568+.038*k,t);w.q.exponentialRampToValueAtTime(1.332,t+.763)
   w.src.stop(t+.887)
   sing(key*(k<0?1:1.498),.046*weight,.927,t+.023,k*.361,1.001)
   sing(key*2.694,.009*weight,.471,t+.026,k*.539,1.003)
  }
  for(let j=0;j<7;j++)sing(427+rnd()*666,.027*weight,.074+rnd()*.086,now+.057+j*.054+.042*rnd(),1.51*rnd()-.739,1.31+rnd()*.369)
 }
 function run(speed=0,side=0,boost=false,slip=0,load=0){
  if(!bed){
   if(!(speed>0))return
   bed=wash(2217,0,ctx.currentTime,true)
  }
  const now=ctx.currentTime
  const open=clamp(.191*speed+.483*+boost+.611*slip+.24*load)
  bed.pan.setTargetAtTime(side*(.226+.42*load),now,.077)
  bed.v.setTargetAtTime((.154+.047*load)*open,now,.057)
  bed.q.setTargetAtTime(.463+speed*.533+slip*.263,now,.084)
  bed.f.setTargetAtTime(1191+2749*open,now,.064)
 }
 return {surge,run}
}
