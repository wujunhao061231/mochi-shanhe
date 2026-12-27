import {mount} from './ink/fit.js'
import {links} from './joinery.js'
import * as T from 'three'
import {CARS} from '../data.js'
import {mesh} from '../util.js'
import {finishInk} from './retouch.js'
import {Quill} from './quill.js'
import {pigments} from './colour.js'
import {gear} from './runningGear.js'
import {calligraphy} from './bones.js'
import {phoenix} from './flame.js'
import {guardian} from './bronze.js'
import {deer} from './silk.js'
import {plum} from './plum.js'
import {sunbird} from './sunbird.js'
import {bamboo} from './bamboo.js'
import {butterfly} from './silver.js'
import {steed} from './steed.js'
import {tide} from './tide.js'
import {crane} from './crane.js'
import {carp} from './lantern.js'
import {zither} from './strings.js'
import {windowFlower} from './paper.js'
import {jade} from './jade.js'
import {starlight} from './starlight.js'
import {textile} from './brocade.js'
import {ship} from './junk.js'
import {cassia} from './cassia.js'
import {lion} from './lion.js'
import {teapot} from './tea.js'
import {swallow} from './kite.js'
import {lotus} from './lotus.js'
import {bambooBook} from './slips.js'
import {dragon} from './river.js'
import {objects} from './objects.js'
export const makers=[dragon,phoenix,guardian,deer,plum,sunbird,bamboo,butterfly,steed,tide,crane,carp,zither,windowFlower,jade,starlight,textile,ship,cassia,lion,teapot,swallow,lotus,bambooBook,...objects]
export function vessel(id=0,lod=false,driver=false){
 const node=new T.Group(),chassis=new T.Group(),body=new T.Group()
 node.add(chassis);chassis.add(body)
 const car=CARS[id],sx=car.width/1.058,sz=car.length/2.335
 chassis.scale.set(sx,1,sz)
 const b=new Quill(id,lod),parts=makers[id](b,driver)
 finishInk(b)
 const mat=pigments(id,calligraphy(id,lod))
 if(!mount(id,car,parts,mat))links(b,parts)
 const main=mesh(body,b.build(),mat)
 const axles=gear(id,lod,car,parts,body,chassis,mat)
 node.userData={id,chassis,body,sx,sz,tail:mat,pen:main,...axles,...parts}
 return node
}
import {stage} from './stage.js'
makers.push(...stage)
import {workshop} from './workshop.js'
makers.push(...workshop)
import {study} from './study.js'
makers.push(...study)
import {legends} from './legends.js'
makers.push(...legends)
import {bowLake} from './bowLake.js'
makers.push(...bowLake)
import {reeds} from './reeds.js'
makers.push(...reeds)
import {figures} from './figures.js'
makers.push(...figures)
import {cloudHours} from './cloudHours.js'
makers.push(...cloudHours)
import {loom} from './loom.js'
makers.push(...loom)
import {courtyard} from './courtyard.js'
makers.push(...courtyard)
import {crafts} from './crafts.js'
makers.push(...crafts)
import {festival} from './festival.js'
makers.push(...festival)
