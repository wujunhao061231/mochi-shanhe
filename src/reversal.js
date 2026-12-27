import {eventGain,signal} from './moves.js'

// Two pools of lantern light straddle the apexes. The second lantern
// listens for a change in the sign of tyre slip in the original slide.
// Holding a key or reversing steering while grip has returned cannot score.
export const bends=[
 {s:9352,a:9312,b:9372,k:1},
 {s:9521,a:9485,b:9546,k:-1}
]
export function fishTurn(r,s,lap){
 let {me:a}=r
 let first=bends[0],second=bends[1]
 if(s<first.a||s>second.b||a.route)return
 let pair=r.carp
 if(pair?.lap!==lap)pair=null
 if(pair?.both)return
 const sliding=a.driftTime>.31&&a.driftDist>10&&a.wall<=0&&a.hit<=0&&!a.air
 const start=r.t-a.driftTime
 const aligned=k=>a.slideDir===k&&k*a.slipAngle>.184&&a.drift>.66
 if(pair?.held&&(!sliding||Math.abs(start-pair.start)>.026))pair.held=false
 if(!sliding)return
 if(s<=first.b&&aligned(1)&&!pair?.held){
  r.carp={lap,start,held:true,t:r.t,both:false}
  signal(r,'flick')
 }else if(pair?.held&&s>=second.a&&aligned(-1)){
  pair.both=true;pair.held=false;pair.finish=r.t
  a.shield=Math.max(a.shield,3.2)
  r.stats.reversals++
  eventGain(r,'reversal','双鲤回锋',9)
 }
}

// The large gong follows the clapper. Judge the input against the
// change of mask itself, independently of playback or assist mode.
export function stageTurn(r,s,lap,prev,dt){
 const a=r.me
 if(s<10411||s>10535)return
 const turn=lap*r.map.L+10412
 if(prev<turn&&a.s>=turn&&r.beat?.lap!==lap){
  r.beat={lap,at:r.t-dt*(a.s-turn)/Math.max(.0001,a.s-prev),done:false,hits:r.stats.hits}
 }
 const measure=r.beat
 if(measure?.lap!==lap||measure.done||a.driftTime<.366||a.driftDist<10)return
 const delay=r.t-a.driftTime-measure.at
 if(delay<-.151||delay>.422||a.hit>0||a.wall>0||a.air||measure.hits!==r.stats.hits)return
 if(a.slideDir!==-1||a.slipAngle>-.164||a.drift<.718)return
 measure.done=true
 measure.finish=r.t
 r.stats.beats++
 a.driftCharge=Math.max(a.driftCharge,.591)
 a.driftTier=Math.max(a.driftTier,2)
 eventGain(r,'onbeat','合拍',5)
}
