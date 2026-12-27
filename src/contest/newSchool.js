import {cleave,kicked,spiral,scoreLine,cloud,bloom} from './fallingInk.js'
import {fanDance,copper,volleyKick,iceStep} from './riverDance.js'
import {conchSong,whisk,chalkPull,branches} from './workSongs.js'
import {moonGate,dew,callBirds,ironTree} from './marketNight.js'
import {northern} from './flightBeasts.js'
import {nock,arrow,lanternShow,joinery,lute,fret} from './silkStage.js'
import {enamel,oars,clepsydra,caramel,mirror,sugarLine} from './metalAndWater.js'
import {whistler,wheelHead,redPlume,thrust,velvet,snowBell,gnomon,noonline} from './banners.js'
import {tablets,reel,silkKnot,copter,riverGuard,surgeFront,landscape} from './gorge.js'
const stage=[nock,northern,lanternShow,joinery,lute,enamel,oars,clepsydra,caramel,mirror,whistler,redPlume,velvet,snowBell,gnomon,tablets,reel,copter,riverGuard,landscape,
 fanDance,copper,volleyKick,iceStep,conchSong,whisk,chalkPull,branches,moonGate,dew,callBirds,ironTree]
const forms={axe:cleave,kick:kicked,whelk:spiral,chalk:scoreLine,flock:cloud,bloom,silk:silkKnot,surge:surgeFront,spool:wheelHead,lance:thrust,shadow:noonline,sugar:sugarLine,bow:arrow,chord:fret}
export function newSchool(p,a,b,t,burst){
 const act=stage[a.id-64]
 act(p,a,b,t,burst)
}
export function unleash(p,m){
 const act=forms[m.mode]
 if(act)act(p,m)
}
