import * as T from 'three'
import {mesh} from '../util.js'
import {makeWheel} from './bones.js'

// The brush body is drawn to one proportion then fitted to each car.
// The four wheels, in contrast, must rotate in an isotropic metre space.
// Cancel the outer scale *before* steering or spinning the tyres.
export function gear(id,lod,car,parts,body,chassis,mat){
 const {x:sx,z:sz}=chassis.scale
 const art=parts.waterwheel
 const halfWidth=art?.halfWidth??(1.021*sx-.13),halfBase=.5*car.wheelbase
 const r=parts.radius||.377,shift=(parts.shift||0)*sz
 const u=mat.uniforms,paint=parts.wheelPaint||mat,current=paint.uniforms?.currentRotation
 if(u?.rimPair&&art)u.rimPair.value.set(art.front,art.rear,.106,1)
 if(u)u.rimSize.value.set(sx,sz,halfWidth,r)
 const rolling=new T.Group(),wheels=[]
 let distance=0,waveAngle=0
 const arcRate=art?.rate||2.084
 rolling.scale.set(1/sx,1,1/sz)
 chassis.add(rolling)
 for(let side of [-1,1]){
  const geometry=art?null:makeWheel(id,lod,side,r)
  for(let k of [-1,1]){
   const radius=art?(k<0?art.front:art.rear):r
   let rim=mesh(rolling,art?art.build(lod,side,radius,k<0):geometry,paint,side*halfWidth,radius,shift+k*halfBase)
   rim.userData.radius=radius
   wheels.push(rim)
  }
 }
 function placeWheels(a){
  const roll=a.roll||0,bank=roll-(a.camber||0)
  const lean=a.lean||0,heave=a.heave||0
  chassis.rotation.z=roll
  body.rotation.x=lean
  body.position.y=heave
  const tangent=Math.tan(a.tyreAngle||0),steering=tangent*car.wheelbase
  const advance=(a.wheel||0)*.377
  if(art&&current){
   const ds=advance-distance
   distance=advance
   // A thin rolling bead takes the full angular velocity. The water
   // recirculates inside it, limiting temporal aliasing on the spokes
   // of light even when the bead turns many times per second.
   const pace=Math.abs(a.v||0)
   if(Math.abs(ds)<8)waveAngle+=ds/Math.sqrt(1+(pace/arcRate)**2)
   else waveAngle=0
   current.value.set((waveAngle-advance)/art.front,(waveAngle-advance)/art.rear)
   paint.uniforms.levelRotation?.value.set(-advance/art.front,-advance/art.rear)
  }
  const s=Math.sin(bank),c=Math.cos(bank)
  if(u){
   u.suspension.value.set(s,c,heave,shift)
   u.rocker.value.set(Math.sin(lean),Math.cos(lean),halfBase)
  }
  for(let w of wheels){
   const x=w.position.x,radius=w.userData.radius
   // Solve signed height along the road normal at the contact patch.
   w.position.y=(radius-s*x)/c
   const front=w.position.z<shift
   const angle=front?Math.atan(steering/(car.wheelbase-x*tangent)):0
   if(front&&u){
    const rack=u.steering.value,i=x<0?0:2
    rack.setComponent(i,Math.cos(angle));rack.setComponent(i+1,Math.sin(angle))
   }
   // The steering axis remains normal to the road while the body rolls.
   w.rotation.set(advance/radius,-angle,-bank,'ZYX')
  }
 }
 placeWheels({})
 return {rolling,wheels,placeWheels}
}
