import {skin} from '../craft.js'
import {TAU,PI} from '../util.js'
import {beam,carved,jewel,chain,ovalArc} from './toolkit.js'

export const brass='#b88c52',light='#f6d896',shadow='#654831',coal='#252632',teal='#264948',jade='#447976',oak='#713429',verm='#bf5936',paper='#fff1c1',slate='#72706d',silver='#e9dbc3'

// Tapered pierced bronze bells with a small wooden tongue and long vane.
export function windBell(b,x,y,z,h=1,c=jade){
 const drop=(f,r,i,R=r)=>b.pole(x,z,y+f*h,.114*h,h*r,i,R*h,8)
 b.pole(x,z,y+.402*h,.58*h,.023*h,brass,.021*h,6)
 drop(.33,.144,light,.087);drop(.14,.21,c,.184);drop(.226,.186,brass,.14)
 drop(.053,.254,c,.197);drop(0,.28,light,.23)
 b.pole(x,z,y-.211*h,.267*h,.024*h,shadow)
 jewel(b,x,y-.093*h,z,h*.056,h*.082,h*.058,brass,6,4)
 b.quad([x,y-.145*h,z],[x+.076*h,y-.34*h,z+.037*h],[x+.052*h,y-.678*h,z+.018*h],[x-.102*h,y-.597*h,z-.065*h],verm,1,skin.sail)
}
function celestialBow(b){
 const point=(a,r,z=1.51)=>[10.26*Math.cos(a)*r,8.946+7.185*Math.sin(a)*r,z]
 for(let z of [1.574,1.337]){
  ovalArc(b,0,8.946,z,10.263,7.185,brass,.118,0,PI,48)
  ovalArc(b,0,8.946,z,9.628,6.742,teal,.106,0,PI,48)
 }
 for(let i=1;i<72;i++){
  const a=i*PI/72,f=i%12===0,g=i%3===0
  beam(b,point(a,1),point(a,f?.877:g?.925:.963),f?.108:g?.055:.029,f?light:brass,.03)
  if(f){
   const p=point(a,.88)
   jewel(b,...p,.183,.187,.217,paper,7,4)
   ovalArc(b,...p,.334,.339,brass,.034,0,TAU,12)
  }
 }
 // The four stars of the bowl and three of the handle.
 const dipper=[[-6.044,11.29],[-4.39,11.58],[-2.91,12.28],[-1.17,12.13],[.093,11.219],[2.702,11.485],[2.93,13.07]].map(([x,y])=>[x,y-.02,1.61])
 const sketch=dipper.map(([x,y,z])=>[x,y,z-.122])
 chain(b,[...sketch,sketch[3]],teal,.123)
 chain(b,[...dipper,dipper[3]],light,.057)
 dipper.forEach(([x,y,z],j)=>{
  jewel(b,x,y,z-.122,.267,.262,.133,shadow,7,4)
  jewel(b,x,y,z,.19,.192,.157,paper,7,5)
  if(j===0||j===6)ovalArc(b,x,y,z,.269,.27,brass,.024,0,TAU,13)
 })
 for(const f of [0,3,6]){
  let [x,y,z]=dipper[f]
  beam(b,[x,y,z],[x,10.07,1.7],.034,teal)
 }
}
function pillar(b,k){
 const x=k*10.275
 b.clad(skin.brick,11.267*k,-4.61,0,3.855,5.12,5.731,slate)
 b.clad(skin.wall,11.051*k,.428,0,3.512,.462,5.478,silver,1,.962)
 for(let z of [-1.6,1.6]){
  b.pole(x,z,.845,.54,.849,slate,.684,8,skin.rock)
  b.pole(x,z,1.327,9.13,.52,oak,.391,12,skin.wood)
  for(let [y,w] of [[1.316,.617],[1.731,.589],[5.916,.514],[7.037,.505],[8.17,.489],[9.996,.542]]){
   b.pole(x,z,y,.166,w,brass,w,12)
   b.pole(x,z,y+.165,.053,w+.031,light,w,12)
  }
  for(let y of [1.85,6.109])b.pole(x,z,y,y>3?.946:.525,.532,teal,.539,12,skin.lintel)
  b.pole(x,z,10.11,1.053,.411,jade,.61,8,skin.rail)
  b.pole(x,z,11.09,.28,.684,brass,.451,12)
  b.pole(x,z,11.371,.611,.295,light,.012,8)
 }
 for(let z of [2.005,-1.81]){
  const at=(a,h,r)=>[(10.275+a)*k,h,z,r]
  carved(b,[at(-2.657,8.258,.085),at(-2.17,8.02,.17),at(-1.28,7.846,.212),at(-.881,7.332,.216),at(-.262,6.772,.263),at(1.355,7.419,.219),at(2.34,7.795,.28),at(3.567,8.13,.031)],jade)
  carved(b,[at(-1.684,8.525,.13),at(-.83,7.873,.197),at(-.294,7.306,.131),at(.294,7.66,.11),at(.106,8.02,.019)],brass)
  carved(b,[at(-1.27,9.398,.152),at(-.56,9.143,.212),at(.95,9.264,.185),at(2.354,9.991,.086),at(2.66,10.449,.011)],teal)
 }
 for(let d of [-1,1]){
  b.clad(skin.wood,x,6.928+d*.26,0,.389,.27,5.145,teal)
  windBell(b,k*13.14,7.066,1.594*d,.99)
  b.prism(x,9.332+d*.24,0,.57,.232,5.162,brass)
 }
}
export function starGate(b){
 for(let k of [-1,1])pillar(b,k)
 for(let z of [1.611,-1.611]){
  b.clad(skin.wood,0,8.116,z,26.171,.486,.641,teal)
  b.clad(skin.lintel,0,8.618,z,24.161,.675,.451,jade)
  b.clad(skin.wood,0,9.252,z,24.583,.268,.59,oak)
  b.prism(0,8.096,z,26.418,.072,.728,light)
  for(let k of [-1,1]){
   const f=(x,y,r)=>[x*k,y,z,r]
   carved(b,[f(5.015,8.091,.156),f(5.995,7.74,.123),f(6.864,8.12,.144),f(7.527,8.331,.014)],brass)
   windBell(b,6*k,7.086,z,.746)
  }
 }
 for(let x of [-8.37,-5.387,0,5.387,8.37])b.clad(skin.wood,x,8.439,0,.298,.376,4.127,oak)
 b.clad(skin.wood,0,7.362,2.158,9.895,2.746,.822,shadow)
 b.clad(skin.wood,0,7.448,2.564,9.677,2.529,.117,light)
 b.clad(skin.wood,0,7.539,2.609,9.431,2.317,.131,coal)
 for(let side of [-1,1]){
  b.clad(skin.rail,4.94*side,7.386,2.352,.49,2.611,.737,jade)
  b.prism(5*side,9.734,2.388,.635,.393,.729,brass,1,.62)
 }
 celestialBow(b)
}
