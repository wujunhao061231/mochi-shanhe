// 水轮棚与主路、窄渠共用一个地形场。所有上层物件也要在低路的横断面复核。
import {washBridge} from './washBridge.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {shelves} from './bisque.js'
import {overhead} from './jadeCup.js'
import {spillway} from './flume.js'
import {timber} from './ceramicMill.js'
import {trip,cams,clockArm,CHUTE} from './tripWheel.js'
import {articulate} from '../world/movingPart.js'
import {courtyards} from './courtyards.js'
import {TAU,PI} from '../util.js'
import {mix,smooth,mod} from '../data.js'
const {max,min,abs,round,cos,sin,floor}=Math
const pair=[-1,1]
function house(o,F,c){
 const k=c.dir,d=c.d
 const q=F.station(d-trip.head),yaw=-q.heading
 const R=F.station(d-trip.head,k*(q.width+6.657))
 R.y=q.y-.481
 const local=(x,y,z)=>beside(R,yaw,x*k,y,z)
 const center=local(0,0,.724)
 const through=local(0,timber.axle,trip.pivot)
 const pin=local(0,trip.above,0)
 const wheel=local(timber.side,timber.axle,trip.pivot)
 const x=local(0,.531,-trip.head)
 F.reserve({...center,theta:yaw},8.861,24.463)
 F.reserve({...wheel,theta:yaw},5.317,19.714)
 o.pad(center,yaw,8.171,23.56,'ci_wall',1.793)
 o.at('ci_millBase',center,yaw,1)
 o.at('ci_mill'+k,R,yaw,1)
 for(let r of [-9.63,-3.719,2.827,10.78])o.lightAt(R,yaw,-k*3.891,6.421,r)
 const ch=local(timber.side+3.699,0,trip.pivot)
 o.pad(ch,yaw,1.468,5.681,'ci_wall',2.69)
 const roll=articulate(o,o.model.ci_panWheel,wheel,yaw,1)
 const drive=articulate(o,o.model['ci_cam'+k],through,yaw,1)
 const bob=articulate(o,o.model.ci_hammer,pin,yaw,1)
 const swing={}
 function tick(t){
  clockArm(c,t,swing)
  roll(wheel,yaw,1,0,swing.spin)
  drive(through,yaw,1,0,swing.spin)
  bob(pin,yaw,1,0,swing.lift)
 }
 tick(0)
 return {local,q,point:R,yaw,foot:x,axle:wheel,hit:F.s(d),tick,c,swing}
}
export function pounding(o){
 const F=passages(o,CHUTE),houses=cams.map(c=>house(o,F,c))
 for(let w of houses)spillway(o,w)
 overhead(o,F)
 shelves(o,F)
 const powder=washBridge(o,F,houses)
 function tick(r,s,prefs){
  powder(r,s,prefs)
  if(s<6954||s>8214)return
  for(let w of houses)w.tick(r.t)
 }
 return tick
}

