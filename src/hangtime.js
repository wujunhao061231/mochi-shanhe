import {clamp,smooth} from './data.js'

// In percentages of one tank. Track both the nominal amount and what
// actually fitted in the tank. Spilling over the cap must not turn into
// a second payment when the pilot uses boost just before touchdown.
export function resetAirCredit(a){
 a.airEarned=0
 a.airStored=0
 a.airFlow=0
 a.airPeak=0
}
export function inFlight(r,a,dt){
 if(a!==r.me||!a.air)return
 a.airPeak=Math.max(a.airPeak||0,flightDelta(a))
 const crest=a.jump===4,after=crest?.277:.138
 const seconds=clamp(a.air-after,0,dt)
 const speed=smooth(a.v,4,19)
 const volume=Math.min((crest?4:21)-a.airEarned,seconds*(crest?4:12)*speed)
 if(volume<=0){a.airFlow=0;return}
 const accepted=Math.max(0,Math.min(volume,100-a.nitro))
 a.airEarned+=volume
 a.nitro+=accepted
 a.airStored+=accepted
 a.airFlow=accepted/dt
 r.stats.airCharge=(r.stats.airCharge||0)+accepted
}
// Keep the total modest for a normal jump, with the established bonuses
// for a roll and for placing the car accurately beyond a broken span.
export function touchCredit(a,t,crest,trick){
 const base=Math.min(crest?9:36,Math.round(t*(crest?7:17)))
 return Math.max(0,base-a.airEarned)+(trick?14:0)
}
export function airReadout(a){
 if(!(a.air>.138&&a.airStored>=.995))return ''
 return '+'+Math.min(21,Math.floor(a.airStored+.005))+'%'
}

export function flightDelta(a){
 const span=a.spanFlight
 if(span&&(span.drop||span.soar)&&Number.isFinite(a.y0)&&Number.isFinite(a.launchY)){
  return Math.max(0,(a.y0+a.h-a.launchY)*(span.drop?-1:1))
 }
 return Math.max(0,a.h)
}
