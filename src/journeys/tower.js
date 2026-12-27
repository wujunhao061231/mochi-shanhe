import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {beam,jewel,chain} from '../world/toolkit.js'
import {pattern,roofClay,warm,ember,lampion} from './ceramic.js'
const {sin,cos,abs,min,max,pow}=Math
const ink='#192843',slate='#233e5c',tile='#294a71',shadow='#222432',charred='#443439',pole='#74382b',red='#985540'
const blue='#345580',pale='#d6e2df',lime='#b2b7b5',brass='#e6ae5d',lamp='#ffc472',white='#f2e7bb'
const panels=8,d=TAU/panels
// 同一组八角放样同时控制檐口、椽子和回栏，挑角不再独立漂浮。
function roof(b,y,r,k){
 for(let face=0;face<panels;face++){
  const a=d*(face-.5),t=a+d
  const row=(u,h,dy=0)=>{
   let w=abs(2*u-1),s=(1-h)
   const x=mix(sin(a),sin(t),u),z=mix(cos(a),cos(t),u)
   const rad=r*(1.497-.653*h)+w**4*.582*k*s
   return [x*rad,y+dy+k*(.814*h+1.282*h*h+.963*pow(w,4.2)*s*s),z*rad]
  }
  const n=6
  for(let i=0;i<n;i++){
   const w=i/n,v=(i+1)/n
   for(let j=0;j<3;j++){
    let lo=j/3,hi=(j+1)/3
    b.quad(row(w,lo),row(v,lo),row(v,hi),row(w,hi),tile,.969+.157*cos(a),roofClay,[w,lo,v,lo,v,hi,w,hi])
   }
   b.quad(row(w,0),row(v,0),row(v,0,-.27*k),row(w,0,-.27*k),ink)
   b.quad(row(w,0,-.27*k),row(v,0,-.27*k),row(v,1,-.26*k),row(w,1,-.26*k),charred,.891,skin.wood)
   b.quad(row(w,0,.011),row(v,0,.011),row(v,0,-.074*k),row(w,0,-.074*k),brass,1.279,ember)
  }
  const spine=Array.from({length:6},(_,i)=>row(0,i/5,.087*k))
  chain(b,spine,slate,.152*k,5)
  let [X,Y,Z]=spine[0]
  const at=(f,t,r)=>[X+f*k*sin(a),Y+t*k,Z+f*k*cos(a),r*k]
  chain(b,[at(-.62,-.062,.148),at(-.111,.086,.191),at(.284,.481,.119),at(.783,.737,.023)],blue,.137*k,5)
  let [x,h,z]=row(.014,0,-.263*k)
  b.pole(x,z,h-.729*k,.744*k,.024*k,brass,.026*k,4)
  b.pole(x,z,h-1.114*k,.398*k,.207*k,brass,.096*k,7,ember)
  b.pole(x,z,h-1.442*k,.324*k,.016*k,lamp,.069*k,4,warm)
 }
}
function tower(b,n){
 const R=rng(751214+n*37)
 const booth=n===1,r0=booth?6.117:7.703,h0=booth?8.25:6.386
 let y=0,z=.971
 for(let i=0;i<n;i++){
  let k=1-.063*i,r=r0*k,h=h0*k
  let top=y+h
  const wall=(face,u,off,dy)=>{
   let a=d*(face-.5),t=a+d,rad=r+off*k
   return [rad*mix(sin(a),sin(t),u),y+dy*k,rad*mix(cos(a),cos(t),u)]
  }
  for(let face=0;face<panels;face++){
   const a=d*(face-.5),c=cos(d*face)
   const p=(u,dy,w=0)=>wall(face,u,w,dy)
   const tile=(l,r,bottom,head,w,c,slot=0,m=1)=>{
    b.quad(p(l,bottom,w),p(r,bottom,w),p(r,head,w),p(l,head,w),c,m,slot)
   }
   tile(0,1,-.12,h0,0,i%2?pale:lime,skin.plaster,.886+.183*c)
   tile(0,1,.151,.823,.079,blue)
   tile(.023,.977,h0-1.412,h0-.694,.083,pale,pattern)
   tile(.022,.978,h0-.677,h0,.07,pole,skin.lintel)
   const lit=R()>.354||i===n-1
   let columns=booth?2:3
   for(let j=0;j<columns;j++){
    const x=.191+(.618/columns)*(j+.5),w=.243/columns
    tile(x-w-.019,x+w+.019,1.12,h0-1.717,.112,shadow)
    let glaze=lit&&R()>.214
    tile(x-w,x+w,1.186,h0-1.819,.151,glaze?lamp:slate,glaze?warm:skin.lattice,glaze?.349:.869)
    tile(x-.008,x+.008,1.156,h0-1.785,.183,charred)
    tile(x-w,x+w,2.221,2.339,.188,charred)
   }
   const [x,Y,Z]=p(0,0,.116)
   b.pole(x,Z,y,h,.223*k,pole,.18*k,7,skin.wood)
   b.pole(x,Z,y+h-.873*k,.419*k,.289*k,brass,.354*k,7)
   tile(0,1,-.716,.101,.49,slate,skin.rock)
   tile(0,1,-.727,-.418,.527,pale,pattern)
   if(booth||i===0||i===3){
    const f=b.detail;b.detail=true
    for(let j=0;j<7;j++){
     let [x,y,z]=p(j/7,0,.414)
     b.pole(x,z,y,1.421*k,.049*k,pole,.038*k,5)
    }
    for(let v of [.427,1.267])beam(b,p(0,v,.418),p(1,v,.418),.071*k,pole,.066*k,5)
    b.detail=f
   }
  }
  roof(b,top-.33*k,r,k)
  y=top+1.384*k
  z=k
 }
 // The crown closes the apex. Glazed rings step down the central finial.
 b.pole(0,0,y-.41*z,3.417*z,r0*.883*z,slate,.731*z,8,skin.tile)
 for(let i=0;i<8;i++){
  let a=(i-.5)*d
  beam(b,[r0*.87*z*sin(a),y-.39*z,r0*.87*z*cos(a)],[.737*z*sin(a),y+3*z,.737*z*cos(a)],.141*z,blue,.113*z,5)
 }
 b.pole(0,0,y+2.682*z,5.635*z,.647*z,brass,.049*z,9)
 for(let i=0;i<6;i++){
  let radius=(1.38-.173*i)*z
  b.pole(0,0,y+(2.91+i*.622)*z,.233*z,radius,brass,radius*.73,11,ember)
 }
 jewel(b,0,y+7.076*z,0,.46*z,.734*z,.46*z,lamp,9,6)
}
export function towerModels(make){
 make('ci_ta',b=>tower(b,7))
 make('ci_ting',b=>tower(b,1))
}
