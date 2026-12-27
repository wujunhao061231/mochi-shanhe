import {scrolls} from './scrolls.js'
import * as T from 'three'
import {rng,clamp,mix} from './data.js'

// A tile of four independent fields. Pigment pooling, wet edges, dragged
// bristles and the irregular grain of the support all have different scales.
// Keep them in linear data space. The car carries the pattern as it turns.
let shared=null
export function washField(){
 if(shared)return shared
 const n=512, R=rng(421869)
 const uv=new Uint8Array(n*n*4)
 function field(lx,ly){
  const w=1<<lx,h=1<<ly
  const nodes=Float32Array.from({length:w*h},()=>R()*2-1)
  const fx=n/w,fy=n/h
  return (x,y)=>{
   x=x/fx+w*2;y=y/fy+h*2
   const i=(x|0)&(w-1),j=(y|0)&(h-1),a=(i+1)&(w-1),b=(j+1)&(h-1)
   const dx=x%1,dy=y%1
   const u=dx*dx*(3-2*dx),v=dy*dy*(3-2*dy)
   return mix(mix(nodes[i+w*j],nodes[a+w*j],u),mix(nodes[i+w*b],nodes[a+w*b],u),v)
  }
 }
 let pools=[2,3,4,5,6,7,8].map(i=>field(i,i)),drag=field(2,8),stray=field(4,9),grain=field(8,8),fibres=field(5,8)
 for(let y=0,k=0;y<n;y++)for(let x=0;x<n;x++){
  let a=pools[0](x,y),b=pools[1](x,y),c=pools[2](x,y)
  let dx=x+23*b+8*c+3*pools[3](x-35,y),dy=y+17*a-9*c+3*pools[4](x,y)
  let d=pools[3](dx,dy),e=pools[4](dx,dy),f=pools[5](dx,dy),h=pools[6](dx,dy)
  let fibre=R()-.5
  let s=.47*a+.18*b+.165*c+.145*d+.097*e+.09*f+.054*h+.034*fibre
  let t=.24*c+.315*d+.217*e+.175*f+.17*h+.121*fibre
  let shaft=drag(x,y+.8*a)+.43*stray(x,y-.4*c)+.21*fibres(x,y)+.12*fibre
  uv[k++]=255*clamp(.5+.877*s)
  uv[k++]=255*clamp(.5+.91*t)
  uv[k++]=255*clamp(.44+.487*shaft)
  uv[k++]=255*clamp(.5+.28*grain(x,y)+fibre*.541+.089*fibres(x,y))
 }
 shared=new T.DataTexture(uv,n,n,T.RGBAFormat,T.UnsignedByteType)
 shared.wrapS=shared.wrapT=T.RepeatWrapping;shared.magFilter=T.LinearFilter
 shared.generateMipmaps=true;shared.minFilter=T.LinearMipMapLinearFilter
 shared.anisotropy=3;shared.userData.persist=true;shared.needsUpdate=true
 return shared
}

// Five colours correspond to soot, the dark and light states of the mineral,
// the diluted wash on white paper, and a final line of contrasting pigment.
export const inks=[
 ['#15243b','#144a88','#4788bb','#eff6f2','#174e9d'],
 ['#351228','#84132b','#d13020','#ff9663','#ffcc75'],
 ['#142b33','#145258','#32847d','#8fc8a4','#e9b562'],
 ['#402831','#a65429','#da984e','#ffedbd','#188182'],
 ['#202133','#494159','#aa9099','#fff6ef','#b91f46'],
 ['#101626','#212239','#454672','#887e8a','#ffbb49'],
 ['#143234','#18655f','#5da995','#caeed3','#e8d27c'],
 ['#26203e','#513970','#855788','#e3bcd5','#b6d8ef'],
 ['#402931','#954927','#dc7934','#ffe1a0','#257b68'],
 ['#141d3f','#293d79','#365fb2','#83bfdd','#f4ecd0'],
 ...scrolls.map(v=>v.palette)
]
