import {clamp,mix,rng,smooth} from './data.js'
const TAU=Math.PI*2
// Four damped resonances from the joined planks, tyre carcass and bridge
// beams. Time in this loop represents travel at 54 metres per second.
function bridgeBed(ctx){
 let R=rng(264812)
 const rate=24000,n=rate*4
 const b=ctx.createBuffer(2,n,rate)
 const step=(phase,amp,large)=>{
  let fundamental=(large?78:153)*(1+.214*R())
  let bump=.27+.73*R()
  for(let k=0;k<2;k++){
   let first=Math.floor(rate*phase+R()*27),v=b.getChannelData(k)
   let rms=amp*bump*(.61+.45*R()),tune=.942+R()*.113
   let pitch=fundamental*tune
   let last=0
   for(let i=0;i<2060;i++){
    let t=i/rate,a=Math.exp(-t*52),pitchTime=pitch*TAU*t
    let hit=.416*Math.sin(pitchTime)+.315*Math.sin(pitchTime*2.693)*a+.237*Math.sin(pitchTime*4.653)*a*a
    let grain=R()-.5,noise=grain*.7+last*.3
    last=noise
    v[(first+i)%n]+=rms*Math.min(1,i/23)*a*(hit+.55*noise*Math.exp(-t*184))
   }
  }
 }
 let d=0
 for(let j=0;d<215.6;j++){
  let large=j%13===0
  let level=large?.883:.175*(R()+.41)
  step(d/54,level,large)
  step((d+2.743)/54,level*.755,large)
  d+=.688+(R()-.5)*.176
 }
 return b
}
// Stereo droplets are narrow band pressure pulses. The length of the air
// pocket controls pitch, with short, bright bubbles rising above the spray.
function froth(ctx){
 const R=rng(73641),hz=24000,n=hz*5
 const b=ctx.createBuffer(2,n,hz)
 for(let i=0;i<431;i++){
  let at=R()*n|0,amp=R()**2*.19,freq=179+R()**1.76*1345
  let pan=R(),rate=13.5+freq*.043
  const c0=b.getChannelData(0),c1=b.getChannelData(1)
  for(let j=0;j<Math.min(6400,hz*5.4/rate);j++){
   let t=j/hz,a=Math.exp(-rate*t)*Math.min(1,t*875)
   let pitch=freq*t*TAU*(.94+.324*t)
   let x=amp*a*(Math.sin(pitch)+.413*(R()-.5))
   let k=(at+j)%n
   c0[k]+=x*Math.sqrt(1-pan);c1[k]+=x*Math.sqrt(pan)
  }
 }
 return b
}
function playBed(ctx,out,buf,lowpass){
 const channel=ctx.createBufferSource(),gain=ctx.createGain(),rolloff=ctx.createBiquadFilter()
 channel.buffer=buf;channel.loop=true
 gain.gain.value=0;rolloff.type='lowpass';rolloff.frequency.value=lowpass;rolloff.Q.value=.43
 channel.connect(rolloff);rolloff.connect(gain);gain.connect(out)
 channel.start()
 return (v,speed,hz)=>{
  const now=ctx.currentTime
  gain.gain.setTargetAtTime(v,now,.051)
  channel.playbackRate.setTargetAtTime(speed,now,.031)
  if(hz)rolloff.frequency.setTargetAtTime(hz,now,.11)
 }
}
export function rollingVoices(ctx,out){
 let wood=playBed(ctx,out,bridgeBed(ctx),1761),water=playBed(ctx,out,froth(ctx),1912)
 let prior=-1
 return function update(r,road,v,depth,inside){
  let a=r.me,planks=road.material==='timber',wet=road.wash||0
  let speed=clamp(v/91),gain=smooth(v,3,42)
  const touch=clamp(a.normal??1,.28,1.317)*gain*(a.air?0:1)
  if(planks||prior===1){
   wood(planks?.324*touch*(.847+.271*speed):0,clamp(v/54,.113,1.758),inside?1080:1931)
  }
  if(depth>.002||wet>.001||prior===2){
   water(.241*depth+.227*wet*touch,.735+speed*.47,depth>.203?1491:3630)
  }
  prior=planks?1:depth>.002||wet>.001?2:0
 }
}
