import * as T from 'three'
import {beaters} from './mallets.js'
import {PI,TAU,geom,mesh,basic} from '../util.js'
import {clamp,mod,smooth,mix} from '../data.js'
import {vibration,skins} from '../beatDeck.js'
import {skin} from '../craft.js'
import {surfaceArt} from './lotusHide.js'
import {piece} from './fabrication.js'
import {beam,jewel,chain} from './toolkit.js'
const {sin,cos,sqrt,max,min,abs}=Math
const red='#bd351e',ember='#d65c27',lapis='#15637a',sea='#298879',yellow='#e3ab55',gold='#ffe29c',hide='#f4ce8b',oak='#954222',hem='#64231d',dark='#452329',ink='#2d2424'
const sides=[-1,1]
const at=p=>[p.x,p.y,p.z]

// The hide extending past the two parapets has the same cut, pigment
// and displacement as the drivable middle. Tension vanishes at the rim.
function skinFace(o,h,g){
 const t=o.t,ds=t.step,n=25
 let pos=[],uv=[],ix=[],buf=[]
 for(let k of sides){
  let z=pos.length/3,run=0
  for(let i=Math.ceil((g.s-g.r)/ds);i*ds<=g.s+g.r;i++){
   let s=i*ds
   const a=(s-g.s)/g.r
   const w=t.sample(s).width,b=g.r*sqrt(max(.0,1-a*a))
   if(b<=w+.06)continue
   let base=z+run*(n+1)
   const row={s,base,knots:[]}
   for(let j=0;j<=n;j++){
    let u=j/n,x=k*mix(w+.013,b,u),p=t.sample(s,x)
    pos.push(p.x,p.y-.021,p.z)
    uv.push(x/g.r,a)
    row.knots.push({x,y:p.y-.021,free:1-smooth(u,.019,1)})
    if(j<n&&run){
     const b=base+j
     ix.push(b,b+1,b-n,b-n,b-n-1,b)
    }
   }
   buf.push(row);run++
  }
 }
 const m=basic('#fff',{map:o.paper,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,h.uniforms)
  sh.vertexShader='varying vec2 placeMark;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplaceMark=uv;')
  sh.fragmentShader=surfaceArt+'varying vec2 placeMark;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    float mineral=texture2D(map,placeMark*8.).g;
    vec3 hueRock=drumColour(${g.i}.0,placeMark,diffuseColor.rgb*.329,min(1.,mineral+.076));
    diffuseColor.rgb=hueRock*(.733+.426*mineral);
  `)
 }
 m.customProgramCacheKey=()=>'rubbing-'+g.i
 const deck=mesh(o.scene,geom(pos,ix,uv),o.light.receive(m,'street'))
 deck.name='丝路·鼓皮'+g.i
 const q=deck.geometry.attributes.position,dt={}
 q.setUsage(T.DynamicDrawUsage)
 return r=>{
  for(let row of buf){
   vibration(row.s,r.t,dt,r)
   for(let j=0;j<=n;j++){
    let k=row.knots[j]
    q.setY(row.base+j,k.y+k.free*(dt.y+dt.bank*k.x))
   }
  }
  q.needsUpdate=true
 }
}
function basket(o,g){
 const t=o.t,redSide=g.i?[lapis,sea]:[red,ember]
 const p=(angle,dy,dr=0,side=1)=>{
  let s=g.s+cos(angle)*g.r,x=sin(angle)*(g.r+dr)*side
  const a=t.sample(s,x,dy)
  if(abs(x)<11.71)a.y-=1.96*(1-smooth(abs(x),10.847,11.71))
  return [a.x,a.y,a.z]
 }
 function box(b,k){
  const N=80
  const stripeAt=(u,v)=>{
   const shift=2.417*sin(PI*v)
   return p(u*PI,-15*v-.061,shift,k)
  }
  for(let i=0;i<N;i++){
   const u=i/N
   for(let j=0;j<13;j++){
    let v=j/13
    const c=j<2||j>=11?hem:redSide[i&1],S=.674+.227*cos(v*PI)+.194*sin(8.1*u)
    b.quad(stripeAt(u,v),stripeAt(u+1/N,v),stripeAt(u+1/N,v+1/13),stripeAt(u,v+1/13),c,S)
   }
   const a=u*PI,axis=sin(a)
   for(let [h,r,dr,c] of [[.154,.203,.0,oak],[-.123,.274,.211,gold],[-.613,.294,.561,dark],[-1.351,.171,1.034,yellow],[-12.4,.328,1.701,hem],[-13.6,.294,.911,yellow],[-15.066,.41,0,dark]]){
    beam(b,p(a,h,dr,k),p(a+PI/N,h,dr,k),r,c,r,6)
   }
   if(g.r*axis<12.33)continue
   const q=p(a,-.57,.733,k)
   jewel(b,...q,.347,.371,.347,i%4===0?gold:yellow,8,5)
   let up=p(a,.26,-.338,k)
   jewel(b,...up,.314,.236,.31,gold,8,4)
   if(i%2)continue
   for(let dir of sides){
    let thread=[]
    for(let j=0;j<10;j++){
     let y=j/9
     let v=.09+y*.772
     thread.push(p(a+dir*PI/N*y,-v*15,.307+2.591*sin(PI*v),k))
    }
    chain(b,thread,yellow,.093,4)
   }
   if(i%4)continue
   const ground=t.sample(g.s+g.r*cos(a),k*(g.r+2)*sin(a))
   ground.y=min(q[1]-23,o.terrain.at(ground.x,ground.z)-1)
   beam(b,at(ground),p(a,-14.47,1.17,k),1.172,dark,1.021,7,skin.wood)
  }
 }
 piece(o,'paintedDrum'+g.i,b=>{for(let side of sides)box(b,side)})
}
export function resonators(o,h){
 if(o.t.id!==2)return
 const pair=beaters(o)
 const apply=skins.map(g=>{
  basket(o,g)
  return skinFace(o,h,g)
 })
 return (r,prefs)=>{
  pair(r,prefs)
  const s=mod(r.me.s,o.t.L)
  if(s<5016||s>6313)return
  for(let d of apply)d(r)
 }
}
