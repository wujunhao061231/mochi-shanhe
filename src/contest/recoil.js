import {CARS,clamp,smooth} from '../data.js'
import {impactSpeed} from '../dynamics.js'

// A hit has an immediate impulse and a short rolling loss. The attacker
// never moves the other car by writing progress, yaw or a racing line.
// Gas, a well-timed nitrous release and the steering rack all stay live.
export function recoil(a,m,side,power,slow,push){
 const id=m.id,returning=m.returning
 const heavy=!returning&&(id===15||id===27||id===62||id===85)
 const sap=!returning&&a.leash>0
 const wing=!returning&&push>5
 const small=!returning&&CARS[id].role!=='攻势'
 const speed=Math.max(0,a.v)
 const firmness=clamp(1/Math.sqrt(CARS[a.id].mass),.884,1.143)
 const scale=firmness*power
 const force=clamp(scale*(heavy?1.23:small?.745:wing?1.042:.746+slow*2.682),.253,1.425)
 const moving=smooth(speed,3,31),travel=smooth(speed,4,18)
 const brake=clamp((.041+slow*1.098+(heavy?.033:id===38?.019:0))*(small?.86:1)*scale,0,.246)
 const change=Math.min(15.7,speed*brake*(.625+.375*moving))
 if(sap)a.leash*=clamp(Math.sqrt(power),.562,1.05)
 if(a.brace&&a.hinderGrip>0)a.hinderGrip*=.716
 if(!speed)return force
 a.v-=change
 a.dragTime=(heavy?.508:sap?.287:wing?.361:.416)*clamp(.69+.31*power,.74,1.09)*travel
 a.dragLoad=(sap?3.6:small?4.9:heavy?9.35:wing?7.25:8.22)*power*moving
 if(!a.air&&travel>0){
  // Ring the suspension once, then let its real springs settle. Lateral
  // blows load the receiving side. A glancing blow is steered out of.
  const swing=side*clamp(push*scale*(wing?1.123:1.041),0,10.347)*travel
  if(swing)impactSpeed(a,swing)
  a.headingRate=clamp(a.headingRate+swing*.082,-3.7,3.7)
  a.rollRate=clamp(a.rollRate+swing*.186+side*.213*force*travel,-2.23,2.23)
  a.pitchRate=clamp(a.pitchRate-1.476*force*travel,-2.394,1.88)
  a.spring=clamp(a.spring-.718*force*travel,-1.456,1.612)
 }
 return force
}
