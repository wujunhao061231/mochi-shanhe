import * as T from 'three'
import {rockShips} from './yardangKeel.js'
import {vessels,sailingAt} from '../mirage.js'
import {vesselPaint,wovenSun} from './pennantInk.js'
import {shipModel} from './sandVessel.js'
import {articulate} from './movingPart.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {PI} from '../util.js'
import {mod} from '../data.js'
const {sin,cos}=Math

function wake(s,cloud,traces,v,p,size,a,time,count){
 const k=v.key,temp=time+k*5.543
 const lift=1.074*size
 for(let i=0;i<count;i++){
  const r=i*.75481+k*1.12
  const f=mod(r*173.161+temp*(.331+.161*cos(34*r)),1)
  const shear=sin(5.71*r-3.44*f)
  const open=sin(f*PI)**.637,w=size*(i%11===0?.33:.133)*(1+.87*sin(71*r))*open
  const x=size*(14-73*f),y=lift*(-4.85+3.431*sin(2.873*f+r*8)*f-4.126*f+1.13*shear)
  const z=size*(sin(r*8.379)*(2.66+5.428*f)+2.241*f*shear)
  cloud.leaf(p,x,y,z,w,w*(i%4?1.64:3.743),1.079+2.4*shear,r+3.97*temp,(i%17)%5,open*a)
 }
 for(let j=0;j<13;j++){
  const offset=j*.3249+k*2.61,n=sin(offset*5)
  const crest=temp*2.19+offset
  traces.brush(u=>{
   const z=lift*(n*(2.5+3.65*u)+u*3.145*sin(crest+10*u))
   const x=size*(18-89*u+sin(9*u+offset)*.78)
   const y=lift*(-2.943-2.611*sin(3.521*u)-1.37*u+(.381+2.143*u)*sin(10*u-crest+n)) 
   return s.set(p.x+x*p.right-z*p.sin,p.y+y,p.z+x*p.sin+z*p.right)
  },-p.sin,p.right,j%7===1?1:j%3===0?2:0,lift*(j%3?.18:.77),a*(j%3?.507:.117),crest,.37)
 }
}

export function stoneFleet(o,shimmer){
 if(o.t.id!==2)return
 rockShips(o)
 const cloth=wovenSun()
 const birds=vessels.map(v=>{
  let phase={value:new T.Vector2(0,-1)}
  const part=shipModel(o,v,vesselPaint(o,cloth,phase)),b=o.t.sample(v.s)
  return {phase,v,b,p:{...b},move:articulate(o,part,b,v.yaw,v.size)}
 })
 const scratch=new T.Vector3()
 const cloud=foil(o,963,['#ffe3a8','#aa5933','#fc9a35','#ffe3a8','#eebe79']),traces=filament(o,53)
 const render=(r,prefs)=>{
  for(let {phase,v,b,p,move} of birds){
   const shot=sailingAt(r,v)
   let imprint=shimmer.uniforms.yardang.value[v.key]
   if(!shot){
    imprint.set(0,0,0,0)
    if(phase.value.y!==0){phase.value.y=0;move({x:b.x,y:-1100,z:b.z})}
    continue
   }
   const {alpha:a,run,h,yaw,x,z}=shot
   const clock=r.t*1.16+v.key
   phase.value.set(clock*4.982,a)
   p.x=b.x+x*run;p.y=b.y+h;p.z=b.z+z*run
   p.right=x;p.sin=z
   imprint.set(p.x+2.72,p.z+3.71,a*x*v.size,a*z*v.size)
   const pitch=sin(clock)*.043,bank=.014+.033*sin(clock*.873+v.key)
   move(p,yaw,v.size,bank,pitch)
   wake(scratch,cloud,traces,v,p,v.size,a,r.t,prefs?.quality===0?82:213)
  }
  traces.end();cloud.flush()
 }
 render.release=()=>cloth.dispose()
 return render
}
