// The survey is shared across races, the water clock is not. A paused
// replay, a second CPU race and a fresh start may all coexist on one course.
import {clamp,smooth,mix,damp,mod} from './data.js'

export const pontoonStart=7441,pontoonEnd=7963
export const tidePhase=(s,t)=>(s-7487)*.0222-.224*t+.381
export const crestAt=(s,t)=>Math.sin(tidePhase(s,t))*5.238
export const strength=s=>smooth(s,7449,7542)*(1-smooth(s,7863,7955))
export function tide(s,t,out={}){
 const q=strength(s),u=tidePhase(s,t)
 const v=(s-7450)*.049-1.028*t
 const w=(s-7450)*.078+.734*t
 out.y=q*(.149*Math.sin(v)+.047*Math.sin(w))
 out.bank=-q*.0231*Math.sin(u)
 out.up=q*(-.153172*Math.cos(v)+.034498*Math.cos(w))
 out.rate=q*.0051744*Math.cos(u)
 return out
}
const shifted=(p,x)=>p.y+p.bank*x
export function afloat(base,race){
 if(base.id!==0)return base
 const at={},left={},right={}
 const map=Object.create(base)
 map.chart=base
 map.sample=(s,x=0,h=0,out={},route=0)=>{
  const p=base.sample(s,x,h,out,route)
  const d=mod(s,base.L)
  if(route||d<7449||d>=7955)return p
  let t=race.t,f=tide(d,t,at)
  // A derivative over a wheelbase is smoother than taking it at an
  // individual plank joint. Include the deck's own lift in the takeoff.
  const v=1.415,a=tide(d-v,t,left),b=tide(d+v,t,right)
  p.y+=shifted(f,x)
  p.bank+=f.bank
  p.pitch+=(b.y-a.y)/(2*v)
  p.twist+=(b.bank-a.bank)/(2*v)
  p.vertical+=(shifted(a,x)-2*shifted(f,x)+shifted(b,x))/(v*v)
  p.deckV=f.up+x*f.rate
  p.deckSlope=(b.up+b.rate*x-a.up-a.rate*x)/(2*v)
  const crest=crestAt(d,t),span=Math.abs(crest-x),excursion=strength(d)
  p.crest=crest
  p.pool=excursion*(.188+.707*smooth(Math.abs(x),6.287,10.179)+.081*Math.sin(d*.112-t))
  p.current=(1-smooth(span,1.321,3.623))*excursion
  p.grip*=1-.066*p.pool+.073*p.current
  return p
 }
 return map
}

// The carry follows the bow wave. To keep it, hold the line for several
// wheelbases. Fuel is paid per new metre only, including on a second lap.
export function catchTide(a,road,dt){
 if(!road.current&&!a.wave)return
 const contact=a.gas&&!a.brake&&!a.air&&a.wall<=0&&a.hit<=0&&!a.scatter
 const drive=contact?(road.current||0)*smooth(a.v,16,39):0
 a.wave=damp(a.wave||0,drive,drive>.36?3.9:5.71,dt)
 if(a.wave<.0001&&!drive)a.wave=0
 let fresh=Math.max(0,Math.min(1.25,a.s-(a.crestMark??a.s)))
 a.crestMark=Math.max(a.s,a.crestMark??a.s)
 if(fresh>0&&drive&&a.wave>.213){
  const weight=(.748+.252*drive)*a.wave
  a.nitro=clamp(a.nitro+fresh*weight*.066,0,100)
  a.surfed=(a.surfed||0)+fresh*weight
  if(drive>.42)a.rideLength=(a.rideLength||0)+fresh
 }
}
export function readSwell(a,r,u,s,k,x){
 if(s<7431||s>7947||a.route||u.blocked||a.air||a.hit>0)return x
 const watch=.282+.17*k,aim=s+watch*Math.max(19,a.v)
 const gain=strength(aim)*smooth(k,.16,.91)*(.824+.114*Math.sin(a.seed*22))
 return mix(x,crestAt(aim,r.t+watch),gain)
}
