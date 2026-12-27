import {PI} from '../util.js'
import {skin} from '../craft.js'
import {beam,jewel} from '../world/toolkit.js'
import {beside} from './yards.js'
import {pattern} from './ceramic.js'
const {min,max,abs}=Math
const stone='#524b52',slate='#47516c',grey='#63666b',pearl='#f3ede3',blue='#244670',gold='#d79d5f',wood='#562e2a',red='#ac4733'
export function piers(make){
 make('ci_flightStone',b=>{
  // 一整条石质承台，上部窄肩，肌理沿水平方向展开。
  b.clad(skin.brick,0,-1.034,0,19.324,1.032,4.732,grey,.98,.911)
  for(let i=0;i<=6;i++){
   b.clad(skin.rock,0,-.022-.147*i,0,17.884+.223*i,.006,4.554+.049*i,slate)
  }
  for(let k of [-1,1]){
   b.clad(skin.rock,k*8.611,-1,0,2.961,.978,5.077,slate,1,.85)
   b.clad(skin.brick,k*8.653,-.486,0,3.231,.056,5.375,stone)
   b.clad(skin.brick,k*8.653,-.542,0,3.486,.059,5.729,slate)
   for(let i of [-1,1]){
    b.clad(skin.rock,k*6.335,-1,i*2.416,1.387,.984,.77,grey)
    b.clad(skin.rock,k*2.414,-1,i*2.413,1.387,.984,.771,slate)
   }
  }
 })
 make('ci_waterBase',b=>{
  b.clad(skin.rock,0,-2.548,0,19.67,1.237,5.9,slate)
  b.clad(skin.brick,0,-1.48,0,20.131,1.25,5.34,grey)
  b.clad(pattern,0,-1.673,0,20.338,.789,5.693,pearl)
  for(let k of [-1,1]){
   let x=k*8.734
   b.clad(skin.rock,x,-8.777,0,3.973,6.764,6.786,stone,1,.872)
   b.clad(skin.brick,x,-5.151,0,4.091,.417,6.771,slate)
   b.clad(skin.rock,x,-5.49,0,4.114,.239,6.891,blue)
   b.clad(skin.rock,x,-8.639,0,4.474,.677,7.061,slate)
   for(let z of [-1,1]){
    jewel(b,x,-3.401,z*3.218,.719,.789,.331,gold,7,5)
   }
  }
 })
 make('ci_spar',b=>{
  // 斜撑的半径以米计。先在三十六米高的局部空间造梁，再归一化高度。
  // 若直接在单位高度里造斜撑，圆截面会在架桥时被放大几十倍而刺出路面。
  function brace(x,y,z,X,Y,Z,r){
   let start=b.v.length
   beam(b,[x,36*y,z],[X,36*Y,Z],r,wood,r*.978,8,skin.wood)
   for(let q=start+1;q<b.v.length;q+=3)b.v[q]/=36
  }
  for(let k of [-1,1]){
   for(let i of [-1,1]){
    let x=k*7.51,z=i*2.05
    b.pole(x,z,-1,1,.73,wood,.66,9,skin.wood)
    for(let j=0;j<5;j++)b.pole(x,z,-.115-j*.2,.017,.776,red,.771,9)
    brace(x,-.744,z,x,-.242,-z,.245)
    b.prism(0,-.762,z,15.37,.038,.492,red)
    brace(x,-.512,z,-x,-.089,z,.227)
   }
   b.prism(k*7.51,-.078,0,1.81,.077,5.771,wood)
   b.prism(k*7.51,-1.074,0,2.58,.231,6.115,stone)
   b.prism(k*7.51,-.857,0,2.931,.017,6.233,slate)
  }
 })
}
export function pier(o,s,wooden){
 const p=o.t.sample(s),yaw=-p.heading,k=p.width/10.015
 const [bottom,top]=o.sampleLot(p,yaw,p.width*2,5.442)
 let level=p.y-.42-abs(p.bank)*p.width-1.64*abs(p.pitch)
 const h=max(12,level-bottom+1.64)
 if(wooden){
  o.at('ci_spar',{x:p.x,y:level,z:p.z},yaw,k,h,1)
 }else{
  o.at('ci_flightStone',{x:p.x,y:level,z:p.z},yaw,k,h,1)
 }
 o.at('ci_waterBase',{x:p.x,y:level,z:p.z},yaw,k,1,1)
 for(let k of [-1,0,1])o.free(beside(p,yaw,6.87*k,0,0),5.64,true)
}
