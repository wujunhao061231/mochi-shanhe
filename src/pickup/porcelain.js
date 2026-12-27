import {clamp,mix,rng,smooth} from '../data.js'

// One intake, a water cavity that closes, and the different decays of a
// struck porcelain rim. Bake three short takes once, outside the render loop.
// Keep the attack of the last two as present as the first at racing speed.
const tau=Math.PI*2
function firedClay(ctx,index){
 const rate=ctx.sampleRate,R=rng(38721+index*991)
 const freq=[493.883,659.255,739.989][index]
 const duration=[.584,.612,.839][index]
 const buf=ctx.createBuffer(1,Math.ceil(duration*rate),rate),out=buf.getChannelData(0)
 const modes=[
  [1,1,.117],[.997,.202,.139],[2.407,.269,.074],[2.426,.137,.08],
  [3.988,.117,.062],[5.86,.044,.032],[.5,.337,.046],[1.499,.156,.079]
 ].map(([ratio,amt,t])=>[tau*freq*ratio/rate,R()*tau,amt,Math.exp(-1/((index===2?1.43:1)*rate*t))])
 let air=0,air2=0,wet=0,phase=0,pulse=0
 for(let n=0;n<out.length;n++){
  const t=n/rate
  const attack=smooth(t,0,.026)*(1-smooth(t,.031,.109))
  const e=smooth(t,0,.079)
  const hiss=R()-.5
  air+=(hiss-air)*(.106+.225*e)
  air2+=(air-air2)*(.012+.116*e)
  wet+=(hiss-wet)*.579
  const click=smooth(t,.042,.045)*(1-smooth(t,.046,.061))
  phase+=tau*freq*mix(.396,.992,smooth(t,.012,.068))/rate
  pulse+=tau*freq*mix(1.053,2.01,smooth(t,.036,.099))/rate
  let sample=(air-air2)*.318*attack+wet*click*.112
  sample+=.072*Math.sin(phase)*attack+.038*Math.sin(pulse)*smooth(t,.037,.051)*(1-smooth(t,.056,.109))
  if(t>.046){
   let val=0
   for(const v of modes){
    v[1]+=v[0];val+=Math.sin(v[1])*v[2];v[2]*=v[3]
   }
   sample+=val*smooth(t,.046,.0486)*.134
  }
  out[n]=sample*(1-smooth(t,duration-.097,duration))
 }
 return buf
}
export function porcelain(ctx,fx,room){
 const voices=[0,1,2].map(i=>firedClay(ctx,i))
 const send=ctx.createGain()
 send.gain.value=.224;send.connect(room)
 let last=-9,combo=0
 function play(e,depth=0){
  let t=ctx.currentTime
  if(t-last>.532)combo=0
  const i=e.order>0?(e.order-1)%3:combo%3
  combo=i+1;last=t
  const a=ctx.createBufferSource(),p=ctx.createStereoPanner(),v=ctx.createGain()
  a.buffer=voices[i];a.playbackRate.value=1-.153*depth
  v.gain.value=(i===2?.932:.986)*(1-.213*depth)
  const side=clamp((e.offset||0)*.235,-.648,.648)
  p.pan.setValueAtTime(side,t)
  p.pan.linearRampToValueAtTime(0,t+.099)
  a.connect(p);p.connect(v);v.connect(fx);v.connect(send)
  a.start(t)
  a.onended=()=>{a.disconnect();p.disconnect();v.disconnect()}
 }
 return play
}
