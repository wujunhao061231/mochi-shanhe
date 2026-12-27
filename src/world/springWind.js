import * as T from 'three'
import {PI,TAU} from '../util.js'
import {rng,mix,smooth,mod} from '../data.js'
import {articulate,buildPart} from './movingPart.js'
import {local} from '../portals.js'
import {longKite} from './longKite.js'
import {paperKite,threadLayer} from './windPaper.js'
import {beam,jewel} from './toolkit.js'

const {sin,cos,abs,min,max,sqrt}=Math
function springFair(o){
 const t=o.t,R=rng(417316)
 const types=[paperKite(o,0),paperKite(o,1)]
 const spool=buildPart(o,'kiteReel',b=>{
  b.pole(0,0,.196,1.761,.05,'#6b2d19',.041,6)
  for(let j of [-.18,.18]){
   beam(b,[j,1.524,0],[j+.054,1.524,0],.232,'#bd371d',.246,10)
   beam(b,[j,1.411,0],[0,1.777,0],.069,'#7a3824',.032,6)
  }
  beam(b,[-.184,1.524,0],[.204,1.524,0],.157,'#fddd95',.148,9)
 })
 const ribbons=threadLayer(o,390,'#69412e',.561)
 let seg=12
 let pts=[]
 // First five distances are the kite stand, side, deck elevation,
 // length along the wind and offset above the road.
 for(let [s,x,y,d,h,kind,dw,sc,desk] of [
   [6913,-18,6.745,25,16,0,4,.873],[6933,19,4.755,13,13,1,7,.819],
   [6999,-18.1,3.821,19,14,1,6,1.217],[7023,19,3.817,9,12,0,6,1.098],
   [7046,-23,3.508,44,26,0,-6,1.507],[7076,17,4.955,37,17,1,7,1.277],
   [7103,17,4.165,8,13,0,1,.913],[7127,-18,6.134,25,17,1,7,1.148],
   [7157,18,7.716,8,21,0,8,1.359],[7198,-21,6.43,27,15,0,12,1.202],
   [7186,19.621,7.368,31,16,1,11,1.12,1],[7249,-19.621,14.209,35,19,1,14,1.32,1],
   [7522,38.61,23.131,41,16,1,23,1.281,1],[7584,-19.621,18.64,23,21,0,6,1.476,1],
   [7639,19.621,12.313,12,14,1,8,.996,1]
 ]){
  let side=Math.sign(x),pos=t.sample(s,x)
  pos.y=y
  let stand=local(pos,desk?-3.993*side:-2.232*side,.037,desk?.731:-4.114)
  let q=local(pos,desk?-3.474*side:-1.747*side,.037,desk?1.266:-3.648)
  o.at(spool,stand,-pos.heading,1.129)
  o.at('resident'+Math.floor(R()*6),q,-pos.heading+side*2.15,1.145)
  stand.y+=1.693
  let along=s+d,off=x-side*dw,p=t.sample(along,off,h)
  const f=articulate(o,types[kind],p,-p.heading,sc)
  pts.push({s,stand,p,side,along,off,f,h,sc,desk,phase:R()*TAU,rate:.439+R()*.344})
 }
 const a=new T.Vector3(),b=new T.Vector3(),q={}
 return (r,eye)=>{
  let t0=r.t
  const s=mod(r.me.s,t.L)
  if((s<6421||s>8178)&&s<8657){
   ribbons.mesh.visible=false
   return
  }
  for(let line of pts){
   let {p,stand,along,off,side,h,f,desk,phase,rate,sc}=line
   if((p.x-eye.x)**2+(p.z-eye.z)**2>252**2)continue
   let wave=t0*rate+phase
   let wake=smooth(s,line.s-79,line.s-13)*(1-smooth(s,line.s,line.s+103))*smooth(r.me.v,23,72)
   let dy=1.132*sin(wave*1.098)+2.774*wake+.274*sin(wave*3.931)
   let dx=3.916*cos(wave)-2.316*side*wake
   t.sample(along+sin(wave*.759)*1.822,off+dx,h+dy,q)
   let bank=side*.279+.227*sin(wave)+.263*cos(wave*1.54)-.481*side*wake
   f(q,-q.heading-side*.287+.427*cos(wave*.811),sc,bank,-.337+.161*cos(wave)-.171*wake)
   a.copy(stand)
   for(let i=1;i<=seg;i++){
    let u=i/seg,H=sin(PI*u)
    b.lerpVectors(stand,q,u)
    b.y-=H*(1.33+.522*sin(wave*.64))
    b.x+=H*.427*sin(wave*2.671+u*3.251)
    ribbons.line(a,b)
    a.copy(b)
   }
  }
  ribbons.end()
 }
}
export function springWind(o){
 if(o.t.id!==1)return
 const raceKites=springFair(o),dragon=longKite(o)
 return (r,eye)=>{
  if(!r)return
  raceKites(r,eye)
  dragon(r,eye)
 }
}

