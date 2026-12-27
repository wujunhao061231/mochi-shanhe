import {flightStairs} from './flightStairs.js'
import {skyLift} from './skyLift.js'
import {sunPortal} from './sunPortal.js'
import {heavenDoor} from './heavenDoor.js'
import {moonHall} from './moonHall.js'
import {moonHare} from './moonHare.js'
import {horseLanterns} from './horseLamp.js'
import {terraces} from './cassia.js'
import {auspice} from './auspice.js'
import {eveningBell} from './eveningBell.js'
import {skyCrossing} from './skyCrossing.js'
import {rollingCloud} from './rollingCloud.js'
import {skyWheel} from './jadeWheel.js'
import {kiteBridge} from './kiteBridge.js'
import {paperSwallows} from './paperSwallows.js'
import {moonCave} from './moonCave.js'
import {skyRiver} from './skyRiver.js'
import {leaffall} from './leafBed.js'
import {lowerGorge} from './lowerGorge.js'
import {loftTown} from './loftTown.js'
import {bowBridge} from './woodenBow.js'
import {ridgeGarden} from './redRidge.js'
import {cloudWalk} from './cloudWalk.js'
import {stoneNotes} from './stoneNotes.js'
import {vaultPavement} from './wuRoad.js'
import {fallOfTime} from './cloudDrop.js'
import {highCourt,hangingWalk} from './skyPavilion.js'
import {hoists} from './wuHaul.js'
import {tianSuo} from './tianSuo.js'
import {starCourt} from './astrarium.js'
import {ledges} from './wuForest.js'
import {TAU,PI} from '../util.js'
import {rng} from '../data.js'

// Wide views on the outer arcs, with clustered narrow columns on the
// inner turns. An empty shoulder is also the sightline to another level.
function skyline(o){
 const cliffs=[
  [37,-76,31,14,1],[82,71,32,54,2],[139,51,21,47,0],[167,36,14,22,2,0,2,1.4],
  [203,103,46,34,5],[227,-63,24,23,3],[253,59,28,25,1],[311,-87,33,57,2,0,5,2.09],
  [354,-57,21,19,1],[378,61,27,33,0],[417,-95,38,7,4],[501,65,23,13,2],
  [556,-64,29,45,0],[581,89,47,71,1],[621,-103,39,68,2],[657,41,17,27,5,0,2,1.292],
  [711,-71,27,13,3],[738,65,23,35,2],[787,118,52,112,4],[851,-98,46,63,1],[882,43,17,18,2],
  // Crossing between the high terrace and the suspended ring.
  [963,-62,28,38,5],[987,67,28,58,0],[1045,-81,39,41,3],[1083,98,41,126,1,0,3,1.86],
  [1127,58,24,52,2],[1156,-89,36,26,4],[1192,120,55,126,3],[1244,83,41,61,1],
  [1308,63,26,45,2],[1395,85,32,54,1],[1474,-41,16,43,2],[1486,67,29,52,5],
  [1586,-104,48,118,1,0,5,1.82],[1607,58,28,52,0],[1653,94,28,100,2],[1712,-67,27,21,4],
  [1781,71,28,52,0],[1842,-105,46,76,1,0,4],[1895,65,32,34,2],[1954,-64,31,86,0],
  [1976,126,48,56,3],[2043,-122,58,95,4],[2110,106,39,47,1],[2169,-67,31,41,2],
  [2280,-105,53,93,3],[2344,57,26,53,0],[2393,-81,33,74,1],[2482,71,31,54,0],
  [2134,69,28,56,5,1],[2214,106,49,106,1,1],[2355,61,26,49,2,1],[2518,87,37,43,0,1],
  [2647,-79,34,54,5],[2684,92,38,46,2],[2786,-87,46,67,1],[2831,61,26,29,3],
  [2878,-129,63,53,2],[2954,68,27,62,0],[3036,-97,44,91,5],[3114,64,29,49,1],
  [3190,-65,27,68,4],[3278,85,37,110,1],[3352,-88,39,63,0],[3466,-58,24,37,2],
  [3531,-108,47,69,3],[3678,-83,39,63,1],[3716,66,29,49,2,2],[3764,101,41,96,0,2],
  [3443,61,29,47,4,2],[3517,87,33,64,0,2],
  // The low river cleft. Save the inner foot for houses and water.
  [3842,-63,27,34,0],[3907,88,42,73,1],[4018,67,26,39,2],[4072,148,59,81,4],
  [4205,63,26,45,1],[4285,-62,28,42,5],[4413,-118,57,71,1],[4505,75,32,71,0],
  [4616,-93,40,105,1],[4703,-71,31,44,4],[4816,-111,52,78,5],[4899,54,22,43,2],
  [4990,-80,36,66,2],[5062,68,29,56,1],[5172,-102,44,82,5],[5294,-68,26,37,3],
  [4723,64,24,61,2,3],[4852,93,43,74,1,3],[4941,61,24,81,0,3],[5271,92,43,59,1,6],
  [5429,-65,29,43,3],[5487,96,47,66,0],[5594,-82,33,69,2],[5708,86,37,91,1],
  // View up towards the flight of the heavenly stairs.
  [5896,69,29,52,0],[5930,-73,33,88,2],[6027,-89,41,74,5],[6124,109,51,108,1],
  [6234,-59,24,42,1],[6256,72,37,81,4],[6387,116,51,125,1,0,4],[6460,62,24,63,0],
  [6551,-88,43,84,3],[6574,121,48,96,2],[6642,79,29,54,0],[6716,-89,41,57,4],
  [6758,107,51,76,5],[6847,94,34,73,0],[6980,-81,36,87,1],[7051,88,33,103,0],
  [7176,-61,29,73,1],[7214,88,38,68,5],[7351,-67,24,52,0],[7405,93,42,61,3],
  [7547,-65,26,48,2],[7641,-89,47,65,1],[7788,94,43,71,3],[7871,106,41,59,0],
  [7922,-87,32,17,2,4],[8029,-65,29,56,2,4],[8129,-109,47,82,1,4],[8131,69,28,58,1],
  [8204,93,39,53,3],[8296,-79,31,44,4],[8371,87,39,33,1],[8449,-94,46,89,2],
  [8566,93,47,82,5],[8623,-81,37,91,1],[8829,88,42,65,0],[8876,-89,21,42,5],
  [8926,-136,31,63,1],[9060,65,24,54,2],[9197,-108,47,75,3],[9255,63,28,41,0],
  // Winged bridge and final climb.
  [9381,-89,37,93,1],[9474,-58,26,33,4],[9612,-99,41,48,0],[9678,64,29,24,2],
  [9702,92,34,17,4,5],[9912,111,56,62,1,5],[10063,61,26,47,0,5],
  [9859,-87,42,59,1],[10042,-81,39,67,0],[10197,61,28,41,1],[10247,-71,26,64,2],
  [10368,-96,46,62,3],[10423,88,44,53,0],[10532,-69,33,27,4],[10691,-82,37,68,2],
  [10758,95,43,44,5],[10926,-93,49,56,1],[11017,64,23,31,4],[11123,-88,41,77,2],
  [11218,87,31,63,0],[11347,-102,49,76,1],[11424,61,26,49,2],[11548,-93,46,71,4],
  [11623,82,37,38,3],[11713,-103,51,83,1],[11884,84,31,40,2],[12018,-89,37,59,0]
 ]
 for(let one of cliffs)o.group(...one)
 // 孤峰下分出几组平卧的山嘴，留出横向切过外弯时的视野。
 const knees=[
  [10126,-43,14,18,5],[10172,38,12,16,0],[10298,33,12,8,1],[10331,42,17,19,3],
  [10355,-41,13,26,4],[10417,57,17,23,3],[10493,32,11,10,3],[10522,43,17,21,2],
  [10591,-37,14,27,1],[10617,71,27,30,2],[10651,-49,18,31,0],[10732,-34,11,8,3],
  [10793,46,13,15,2],[10839,-49,21,16,5],[10878,72,27,25,4],[10913,-36,12,12,0],
  [10949,-52,18,25,1],[10978,-34,11,14,2],[11005,-34,13,6,5],[11058,-47,17,14,1],
  [11083,52,17,14,3],[11197,-63,24,8,5],[11274,-52,22,12,1],[11309,-101,34,24,4],
  [11476,-72,22,14,5],[11594,-53,18,21,3],[11686,53,19,12,1],[11736,-37,12,7,0]]
 for(const [s,x,w,h,k] of knees)o.group(s,x,w,h,k,0,3,.931+.373*(s%3))
 const strata=rng(71113)
 for(const [s0,s1,side] of [[10158,10291,-1],[10211,10693,1],[10565,10705,-1],[10798,11152,-1],[10723,10928,1],[11559,11742,-1]]){
  for(let s=s0;s<s1;){
   const q=o.t.sample(s)
   const w=2.4+strata()*4.67,x=side*((side>0?q.rightEdge:q.left)+w*1.733+2.486+strata()*5.237)
   const pitch=strata(),high=q.y+1.64+2.93*pitch+2.778*Math.sin(s*.089)
   const tree=strata()<.14?0:.538+strata()*.539
   const cluster=o.summit(o.t.sample(s,x),w,high,(s|0)%6,strata()*PI,.795,tree,strata()<.448?4+(s|0)%2:(s|0)%4)
   if(cluster&&strata()<.65){
    const p=o.t.sample(s+w*.671,x-side*w*.31)
    o.summit(p,w*.533,high-w*.48,(s|0)%4,p.h,.691,.382,5)
   }
   s+=6.31+strata()*11.62
  }
 }
}
export function tianmen(o){
 if(o.t.id!==7)return
 o.reserved=[]
 ledges(o)
 skyline(o)
 vaultPavement(o)
 const rings=starCourt(o),quill=flightStairs(o)
 const leap=fallOfTime(o)
 highCourt(o)
 hangingWalk(o,leap)
 cloudWalk(o)
 ridgeGarden(o)
 lowerGorge(o)
 bowBridge(o)
 moonCave(o)
 kiteBridge(o)
 const town=loftTown(o),stars=skyRiver(o),kites=paperSwallows(o),wheel=skyWheel(o),breeze=rollingCloud(o)
 skyCrossing(o)
 heavenDoor(o)
 const portal=sunPortal(o),lift=skyLift(o)
 terraces(o)
 const lantern=moonHall(o)
 horseLanterns(o)
 const bell=eveningBell(o),bird=auspice(o),hare=moonHare(o)
 const line=tianSuo(o),cargo=hoists(o),qing=stoneNotes(o)
 return {wake:leaffall(o),wind(r){quill(r);rings(r);line(r);cargo(r);qing(r);town(r);stars(r);kites(r);wheel(r);breeze(r);bell(r);bird(r);hare(r);lantern(r);portal(r);lift(r)}}
}
