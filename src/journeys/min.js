import {beatsKit,bridgeBeat} from './tabor.js'
import {livingBanks,bluffKit} from './bluff.js'
import {slingKit,haulWay} from './slings.js'
import {ridgeModels,ridgeGate} from './yulei.js'
import {cloudClaw,crossingDragons} from './mingDragon.js'
import {orchards,fieldKit} from './paddy.js'
import {courtyardKit,sideRow} from './courts.js'
import {culmKit,bambooGlen} from './grove.js'
import {leafWake} from './leafWake.js'
import {dipperModels,drawFurrow} from './irrigator.js'
import {weirs} from './sandSill.js'
import {launchBoat,watermen} from './boatmen.js'
import {frameKit,reedWork} from './weft.js'
import {damKit,levees} from './revet.js'
import {neck,cleftModels} from './cleft.js'
import {mountains,upriseModels} from './uprise.js'
import {archKit,bridgeOver} from './cableTowers.js'
import {waterFeather} from './tidal.js'
import {spillway,gateModels} from './opening.js'
import {leveeModels} from './cobble.js'
import {fishModels,splitBank} from './separate.js'
import {yards} from './yards.js'

export function mingModels(make,p,id){
 if(id!==11)return
 leveeModels(make)
 fishModels(make)
 gateModels(make)
 archKit(make)
 upriseModels(make)
 cleftModels(make)
 damKit(make)
 dipperModels(make)
 frameKit(make)
 courtyardKit(make)
 fieldKit(make)
 cloudClaw(make)
 ridgeModels(make)
 slingKit(make)
 bluffKit(make)
 beatsKit(make)
 culmKit(make)
 launchBoat(make)
}

export function mingRiver(stage){
 if(stage.t.id!==11)return null
 const o=yards(stage)
 splitBank(o)
 const wires=bridgeOver(o)
 const open=spillway(o),draw=waterFeather(o)
 const beats=bridgeBeat(o)
 const lift=drawFurrow(o)
 const wash=weirs(o)
 levees(o)
 reedWork(o)
 neck(o)
 sideRow(o)
 ridgeGate(o)
 const haul=haulWay(o)
 const dragons=crossingDragons(o)
 orchards(o)
 const boats=watermen(o)
 bambooGlen(o)
 const leaves=leafWake(o)
 livingBanks(o)
 mountains(o)
 return {tick(r,eye,prefs){open(r,eye);draw(r,eye,prefs);wires(r);lift(r,eye);leaves(r,eye,prefs);wash(r);boats(r,eye);dragons(r,eye,prefs);haul(r,eye);beats(r,eye)}}
}
