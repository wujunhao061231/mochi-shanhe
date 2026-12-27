import {horseFair} from './lampFair.js'
import {scrollShore} from './silkBank.js'
import {tigerWorks} from './tigerSeal.js'
import {goldenBend} from './goldenBend.js'
import {bambooClock} from './waterClock.js'
import {riverMaster} from './longScroll.js'
import {fanFestival} from './silkFair.js'
import {phoenixHarp} from './phoenixHarp.js'
import {lotusChase} from './lotusChase.js'
import {sandFlight} from './windSpiral.js'
import {snowRing} from './whipTrack.js'
import {snowMirrors} from './iceFlower.js'
import {teaBreak} from './teaGardens.js'
import {autumnSky} from './pineLift.js'
import {skyPocket} from './cloudBurst.js'
import {underKeel} from './holdWater.js'
import {whaleRace} from './kunTide.js'
export function courseWorks(o){
 if(o.t.id===8){
  const whale=whaleRace(o),keel=underKeel(o)
  return (r,eye,prefs)=>{whale(r,eye,prefs);keel(r,eye,prefs)}
 }
 if(o.t.id===7)return skyPocket(o)
 if(o.t.id===5)return autumnSky(o)
 if(o.t.id===4)return teaBreak(o)
 if(o.t.id===3){
  const glass=snowMirrors(o),lash=snowRing(o)
  return (r,eye,prefs)=>{glass(r,eye,prefs);lash(r,eye,prefs)}
 }
 if(o.t.id===2){
  const sand=sandFlight(o),race=lotusChase(o),music=phoenixHarp(o)
  return (r,eye,prefs)=>{sand(r,eye,prefs);race(r,eye,prefs);music(r,eye,prefs)}
 }
 if(o.t.id===1){
  const fan=fanFestival(o),hill=horseFair(o)
  return (r,eye,prefs)=>{fan(r,eye,prefs);hill(r,eye,prefs)}
 }
 if(o.t.id===0){
  const paint=riverMaster(o),paper=scrollShore(o)
  return (r,eye,prefs)=>{paint(r,eye,prefs);paper(r,eye,prefs)}
 }
 if(o.t.id===9){
  const pour=bambooClock(o),fan=goldenBend(o)
  return (r,eye,prefs)=>{pour(r);fan(r,eye,prefs)}
 }
 if(o.t.id===6)return tigerWorks(o)
}
