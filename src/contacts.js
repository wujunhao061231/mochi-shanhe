import {splash,gap,scale} from './contest/brushwork.js'
import {absent} from './contest/binding.js'
import {shelter} from './airflow.js'
import {aboveFence} from './guardrail.js'
import {CARS,clamp,damp,mod,smooth} from './data.js'
import {eventGain} from './moves.js'
import {mass,impactSpeed} from './dynamics.js'

// Project two oriented footprints onto all four separating axes. The
// smallest overlap yields the collision normal in the road's tangent plane.
const halfLengths=CARS.map(c=>c.length)
const halfWidths=CARS.map(c=>c.width)
function contact(a,b,dx,dz){
 const ac=Math.cos(a.yaw),as=Math.sin(a.yaw),bc=Math.cos(b.yaw),bs=Math.sin(b.yaw)
 const radius=0.68
 let mtv=12,nx=0,nz=0
 for(const [x,z] of [[ac,-as],[as,ac],[bc,-bs],[bs,bc]]){
  let d=dx*x+dz*z
  let width=halfWidths[a.id]*Math.abs(x*ac-z*as)+halfWidths[b.id]*Math.abs(x*bc-z*bs)
  let length=halfLengths[a.id]*Math.abs(x*as+z*ac)+halfLengths[b.id]*Math.abs(x*bs+z*bc)
  // Project the rounded overhangs of the nose and tail. Each face
  // keeps its full length or width. Only the square corners recede.
  const bevel=radius*(Math.abs(x*ac-z*as)+Math.abs(x*as+z*ac)+Math.abs(x*bc-z*bs)+Math.abs(x*bs+z*bc)-2)
  let pen=width+length-bevel-Math.abs(d)
  if(pen<=0)return null
  if(pen<mtv){let dir=d<0?-1:1;mtv=pen;nx=x*dir;nz=z*dir}
 }
 // For two rounded ends the limiting axis can also run between the
 // nearest two fillets. A corner that just skims a curved bumper
 // deflects sideways instead of snagging the opposing back face.
 const wa=halfWidths[a.id]-radius,wb=halfWidths[b.id]-radius
 const la=halfLengths[a.id]-radius,lb=halfLengths[b.id]-radius
 for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
  const u=dx-i*ac*wa-j*as*la, v=dz+i*as*wa-j*ac*la
  const side=u*bc-v*bs,along=u*bs+v*bc
  if(Math.abs(side)<=wb||Math.abs(along)<=lb)continue
  const x=side-Math.sign(side)*wb,z=along-Math.sign(along)*lb
  const gx=bc*x+bs*z,gz=-bs*x+bc*z
  if(i*(gx*ac-gz*as)<0||j*(gx*as+gz*ac)<0)continue
  const dist=Math.sqrt(gx*gx+gz*gz)
  const depth=2*radius-dist
  if(depth<=0)return null
  if(depth<mtv){mtv=depth;nx=gx/dist;nz=gz/dist}
 }
 return {mtv,nx,nz}
}
// Racing contact exchanges momentum without entering the damage
// system. Keep its short presentation cooldown and its direction separate
// from the wall timer, spell immunity and the clean-driving ledger.
function pressure(a,delta){
 const old=a.vx
 impactSpeed(a,delta)
 const transfer=(a.pressVel||0)+a.vx-old
 a.pressVel=Math.sign(a.vx)*clamp(transfer*Math.sign(a.vx),0,Math.abs(a.vx))
}
function brush(r,a,b,rel,load,protectedCar){
 if(r.t<.84||rel<4.532||aboveFence(a)||aboveFence(b))return
 const d=Math.sign(b.x-a.x||0),v=(a.v+b.v)*.5
 if(!a.crowdGrace&&!b.crowdGrace){
  const mark=splash(r,'bump',a,a.id,d||1,.34+.429*load,.427,gap(r,a,b)*scale(r,a)*.5,(b.x-a.x)*.5,v)
  if(mark)mark.peer=b.id
 }
 if(!a.bot&&!a.crowdGrace&&r.t>1.06){
  if(protectedCar&&(a.id===2||a.block))eventGain(r,'guard','格挡 · 回气',12)
  else{
   r.events.push({type:'bump',text:'',val:d,force:.284+.531*load})
   r.stats.rubs++
  }
 }
 if(!a.crowdGrace)a.crowdGrace=.397
 if(!b.crowdGrace)b.crowdGrace=.397
}
export function impacts(r,dt){
 let slip=0
 for(let i=0;i<r.actors.length;i++){
  let a=r.actors[i]
  for(let j=i+1;j<r.actors.length;j++){
   let b=r.actors[j]
   if(absent(a)||absent(b)||Math.abs(a.h-b.h)>1.287||a.route!==b.route)continue
   let dz=mod(b.s-a.s+r.map.L*.5,r.map.L)-r.map.L*.5,dx=b.x-a.x
   if(a.route)dz*=r.map.forks[a.route-1].scale
   if(!i&&dz>0&&dz<54)slip=Math.max(slip,shelter(a,b,dz))
   if(Math.abs(dz)>5.36||Math.abs(dx)>5.28)continue
   let n=contact(a,b,dx,dz)
   if(!n)continue
   const {nx,nz,mtv}=n
   let protectedCar=a.shield>0||a.skill>0&&a.id===5
   let protectedB=b.shield>0||b.skill>0&&b.id===5
   const weight=mass(b)/(mass(a)+mass(b))
   // A ward absorbs a fraction of the sideways kick. The longitudinal
   // mass split stays physical, including when a shield comes up at the
   // last instant. A guarded car cannot behave like a concrete wall.
   const sideSplit=weight+(protectedCar===protectedB?0:protectedCar?-1:1)*0.06*Math.abs(nx)
   const along=a.freeDrive?Math.cos(a.velAngle):1
   const rel=(a.v*along-b.v)*nz+(a.vx-b.vx)*nx
   const push=Math.max(0,mtv-.002)*.873
   a.x-=nx*push*sideSplit;b.x+=nx*push*(1-sideSplit)
   // Progress clocks only advance in the integration pass. Resolve the
   // remainder of a longitudinal overlap against AI cars, with lap guards.
   let limit=Math.floor(b.s/r.map.L)*r.map.L
   if(Math.abs(nz)>.035){
    const on=b.route&&r.map.forks[b.route-1]
    let from=limit+(on?on.s:0),to=limit+(on?on.e:r.map.L)-.0003
    if(!on){
     let gate=r.map.zones[Math.floor((b.s-limit)/r.map.step)]
     if(gate){
      let bound=limit+gate.s
      if(bound>b.s)to=Math.min(to,bound-.0001)
      else from=Math.max(from,bound)
     }
    }
    b.s=clamp(b.s+nz*push/(on?on.scale:1),from,to)
   }
   if(rel<.1)continue
   // A glancing brush has little restitution. Keep at least the
   // separating impulse or one small contact will repeat every tick.
   const load=smooth(rel,4.53,23)
   // Rounded contact faces have a little compliance at high closing
   // speeds. Share an exceptional impulse over the next few substeps
   // while the two shapes still touch. Keep a full separating impulse
   // for ordinary rubs so they do not buzz against each other.
   const limitImpulse=21.83-5.8*Math.abs(nz)
   let impulse=Math.min(limitImpulse,rel*(1.006+.039*load))
   a.v=clamp(a.v-impulse*nz*weight*along,a.v<0?-11.12:0,121)
   b.v=clamp(b.v+impulse*nz*(1-weight),0,128)
   let kick=nx*impulse+clamp(dx/.867,-1,1)*.106*Math.abs(nz)*Math.min(rel,11)
   let x=clamp(kick,-11.86,11.86)
   pressure(a,-x*sideSplit)
   pressure(b,x*(1-sideSplit))
   if(!a.bot)a.headingRate-=clamp(x*dz*.027-.021*nz*dx*impulse,-.624,.624)*sideSplit
   brush(r,a,b,rel,load,protectedCar)
  }
 }
 r.me.slip=damp(r.me.slip,slip,slip?2.24:5.53,dt)
}
