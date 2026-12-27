import {standModels,berth,shopDrape} from './waterStreet.js'
import {dockModels,pineHarbour} from './timberQuay.js'
import {pounding} from './millYard.js'
import {porphyry} from './kaolin.js'
import {greyModels} from './bisque.js'
import {cupModels} from './jadeCup.js'
import {waterRace} from './flume.js'
import {wheelModels} from './ceramicMill.js'
import {carpShell} from './wingCase.js'
import {saggarModels,fallingKiln} from './caseTower.js'
import {fireEye,spyModels} from './fireEye.js'
import {blankModels,village} from './blankVillage.js'
import {pondModels} from './dryingPond.js'
import {dryingModels,dryingDeck} from './dryingDeck.js'
import {boxModels,boxWalk} from './boxWalk.js'
import {islands,shoals,riverGardens} from './shoals.js'
import {towerModels} from './tower.js'
import {chimeBrackets,soundBridges} from './chimeCourt.js'
import {bellModels} from './porcelainNotes.js'
import {chimeSpans} from './spans.js'
import {piers} from './vaultBase.js'
import {kilnBirds} from './twinFlight.js'
import {skyModels,highCourt} from './skyKiln.js'
import {kilnSlopes} from './courtyards.js'
import {hillFans,windModels} from './windCase.js'
import {discharge} from './flashover.js'
import {kilnExitModels} from './fireGallery.js'
import {pineTrace} from './sparkPath.js'
import {kilnAir} from './kilnVapour.js'
import {kilns} from './hearth.js'
import {mountainKilns} from './mountainKilns.js'
import {flightOfInk} from './kilnSwallows.js'
import {turnModels,throwingWheel} from './wheelhouse.js'
import {archModels,gallery,porcelainMoon} from './cloudArch.js'
import {porcelainRoad} from './underglaze.js'
import {loadShips,wharfBoats,moorings} from './kilnBoats.js'
import {yards,beside} from './yards.js'
import {local} from '../portals.js'
import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {quayModels} from './firedBrick.js'

export function porcelainModels(make,p,id){
 if(id!==10)return
 wheelModels(make)
 waterRace(make)
 cupModels(make)
 greyModels(make)
 porphyry(make)
 saggarModels(make)
 spyModels(make)
 blankModels(make)
 pondModels(make)
 dryingModels(make)
 boxModels(make)
 quayModels(make)
 archModels(make)
 turnModels(make)
 kilns(make)
 kilnExitModels(make)
 windModels(make)
 skyModels(make)
 piers(make)
 bellModels(make)
 chimeBrackets(make)
 towerModels(make)
 shoals(make)
 loadShips(make)
 dockModels(make)
 standModels(make)
}
function merchants(o){
 const {pos,t,at,depth,R,sampleLot,pad,free,near,occupied,lightAt,lights,clear}=o
 function shop(s,side,offset,k,style,lane=0,turn=0,stand=false){
  const p=pos(s,side,offset,0,lane),yaw=p.theta+turn
  const w=15.37*k,d=k*13.696
  if(near(s,side,0,lane)||occupied(p,yaw,w,d,.651)||!free(p,8.117*k))return false
  const [low,high]=sampleLot(p,yaw,w,d)
  if(high<p.y-21||high>p.y+7.11)return false
  const apron=stand||low<p.y-6.7
  const z=beside(p,yaw,0,0,.833*k)
  p.y=z.y=Math.max(p.y-.163,Math.min(p.y+1.428,high+.173))
  free(p,k*8.117,true)
  if(apron){
   pad(z,yaw,w,d*.94,'ci_leg',.158)
   at('ci_quay0',z,yaw,k,1,k)
  }else pad(p,yaw,14.557*k,9.311*k,'ci_wall',.312)
  at('ci_shop'+style,p,yaw,k)
  if(s<321||s>8520||s>2860&&s<3870)shopDrape(o,p,yaw,k,s,style)
  if(style!==2){
   const a=beside(p,yaw,-.031,0,4.108*k)
   at('ci_stall'+(R()<.538?0:1),a,yaw,.984*k)
  }
  for(let dir of [-1,1])lightAt(p,yaw,5.677*dir*k,3.524*k,5.299*k)
  return true
 }
 // Keep the outside of the timing line open to the river.
 for(let side of [-1,1])for(let s of [16.5,34.8,65.7,80.2]){
  let k=s<20?1.068:s<40?.928:.871
  const allow=side>0||s>=25&&s<70
  if(allow)shop(s,side,s<44?12.632:11.388,k,s===65.7?1:side>0?0:2,0,0,true)
 }
 for(let [a,b,side,d,lo,high] of [
  [10473,10675,1,10.366,.866,1.046],[10543,10646,-1,12.718,.824,.878],
  [102,373,1,11.842,.849,1.098],[306,584,-1,12.773,.829,1.09],
  [576,784,-1,12.113,.813,.94],[783,1097,1,11.146,.834,.941],
  [869,1289,-1,17.612,.824,1.071],[1332,1540,-1,31.834,.884,.97],
  [1512,1993,-1,13.838,.823,.959],[1991,2149,1,13.09,.894,1.066],
  [3159,3397,-1,18.142,.731,1.07],[3835,3966,1,17.72,.86,1.23],
  [4103,4379,-1,17.332,.731,1.01],[4711,4911,-1,10.753,.84,.925],
  [5577,5784,1,18.361,.938,1.117],[7081,7273,1,16.661,.855,1.01],
  [7995,8230,-1,22.313,.841,1.043],[8485,8668,1,13.127,.849,.991],
  [8846,9065,1,17.723,.926,1.164],[9235,9741,1,12.766,.816,1.077],
  [9853,10236,-1,18.368,.843,1.159],[10141,10452,1,11.863,.814,1.087]
 ]){
  for(let s=a;s<b;){
   let k=mix(lo,high,R()),i=R()<.27?3:Math.floor(R()*3)
   let more=R()**3*6.13
   shop(s,side,d+more,k,i,0,(R()-.5)*.155,d<14)
   s+=k*16.48+1.321+R()**4*12.37
  }
 }
 for(let s=0;s<t.L;s+=37+R()*28){
  if(s>2188&&s<3021||s>4177&&s<4588||s>5861&&s<6381||s>7380&&s<7933)continue
  for(let side of [-1,1]){
   if(R()<.339)continue
   const p=pos(s,side,51.318+R()**2*72.178),k=.721+R()*.573,y=depth(p),a=p.theta+(R()-.5)*1.006
   if(y<-.238||!clear.rim(p,26.396*k)||!free(p,23.91*k))continue
   const [floor,top]=sampleLot(p,a,45.33*k,11.93*k)
   if(top-floor>10.321*k||floor< -1.49)continue
   p.y=Math.min(.546+top,y+2.514)
   free(p,22.48*k,true)
   at('ci_cluster'+Math.floor(R()*4),p,a,k,k*(.917+R()*.315),k)
  }
 }
 // The start gate is a single model with four lamps. The lights are
 // projected into the road at the same survey station.
 let p=t.sample(48)
 for(let k of [-1,1])for(let j of [-1,1])lights.push(local(p,k*(p.width+.751)/9.79*8.94,5.411,j*1.423))
}
export function changRiver(stage){
 if(stage.t.id!==10)return null
 stage.t.hearths=[]
 const o=yards(stage)
 const mill=pounding(o)
 const twin=carpShell(o)
 const fans=hillFans(o),town=mountainKilns(o)
 highCourt(o,town)
 chimeSpans(o)
 const chime=soundBridges(o)
 fallingKiln(o,town)
 fireEye(o,town)
 dryingDeck(o)
 boxWalk(o)
 islands(o)
 merchants(o)
 berth(o)
 village(o)
 const lumber=pineHarbour(o)
 wharfBoats(o)
 gallery(o)
 porcelainMoon(o)
 for(let [s,d,side,k,name] of [[18.2,8.23,-1,1.214,'plum'],[23,25.714,-1,1.57,'cloudPine'],[83,6.13,-1,.986,'lotusWillow'],[98,8.3,-1,1.31,'lotusWillow'],[-1,9.1,1,1.119,'plum']]){
  const p=o.pos(s,side,d)
  p.y=o.depth(p)-.304
  if(p.y<-2.34)continue
  o.at('tree_'+name,p,p.theta,k,k*(name==='cloudPine'?1.54:1),k)
 }
 kilnSlopes(o)
 riverGardens(o)
 const vapour=kilnAir(o,town),trail=pineTrace(o,town),pulse=discharge(o)
 const flight=kilnBirds(o),foam=moorings(o),ceramic=porcelainRoad(o),wheel=throwingWheel(o),swift=flightOfInk(o)
 return {tick(r,eye,prefs){
  const k=r.me.clay?.lap===Math.floor(r.me.s/o.t.L)?r.me.clay:null
  const atS=((r.me.s%o.t.L)+o.t.L)%o.t.L
  lumber(r,atS)
  mill(r,atS,prefs);twin(r,prefs)
  chime(r,atS,prefs)
  flight(r,atS,prefs)
  fans(r,atS,k,prefs);trail(r,atS,k);pulse(r,atS,k,prefs)
  vapour?.(r,eye,prefs);foam(r,eye,prefs);ceramic(r);wheel(r);swift(r,eye,prefs)}}
}
