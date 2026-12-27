import {clamp,damp,smooth} from './data.js'

// Track the first three orders of the crank. A stationary narrow peak
// masks a drum or a tyre cue at a much lower level than a short sweep.
// Cut each order separately, with a slower release for steady cruising.
export function resonance(ctx,filter,out){
 const third=filter('peaking',540,6.4,out)
 const second=filter('peaking',360,6.8,third)
 const first=filter('peaking',180,5.6,second)
 const inlet=ctx.createGain()
 inlet.connect(first)
 let idle=0,prev=0,load=0,last
 const glide=(v,target,t,rate)=>v.setTargetAtTime(target,t,rate)
 function update(a,rate,rev,throttle,changing,counting,hood,dt){
  if(last!==a){last=a;prev=rev;idle=0;load=.614}
  const now=ctx.currentTime
  let speed=smooth(a.v,19,64)
  let rise=Math.abs(rev-prev)/Math.max(1/128,dt)
  let steady=(1-smooth(rise,.022,.172))*(1-smooth(Math.abs(a.acc),2.2,9))
  let tendency=changing||counting||a.burst>0||a.boost||a.drift>.13||a.air>.05?0:steady
  idle=damp(idle,tendency,tendency>idle?2.63:9.412,dt)
  // From a steady run into a loaded climb the intake opens before a
  // large pitch change. Unloading the wheels takes the edge off it.
  let overrun=clamp(.5+.47*throttle+.197*clamp(a.acc/16)-.239*idle-.182*(a.air>.05))
  load=damp(load,overrun,7.23,dt)
  prev=rev
  const atten=smooth(rev,.208,.58)*(.714+.286*speed)
  const base=idle*speed
  const order=(node,ratio,dB)=>{
   glide(node.frequency,rate*ratio,now,.026)
   glide(node.gain,-atten*dB,now,.089)
  }
  order(first,1,3.3+4.17*base+(hood?.791:0))
  order(second,2,2.32+3.8*base)
  order(third,3,1.27+2.79*base)
  const level=.983+.071*smooth(a.acc,5,18)-.059*base-.087*(1-load)
  glide(inlet.gain,level,now,.061)
  return load
 }
 return {inlet,update}
}
