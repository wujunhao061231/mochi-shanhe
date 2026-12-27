import {DRY,WASH,TRACE,JADE} from './quill.js'
import {NIB,FLAKE,DANGLE,BEAT} from './gestures.js'
import {PI,TAU} from '../util.js'

// Tapered ink splits into a loaded stroke and up to two dry hairs.
// Weight and phase match on the three paths, so pressure survives motion.
export function split(b,path,c,d,opts={}){
 const {axis='y',life=NIB,range=.71,phase=path[0][2],hairs=2,wind=.09,n=b.lod?11:23}=opts
 let o={axis,shade:d,mode:DRY,n,m:b.lod?3:5,life,range,phase,wind,...opts}
 b.ribbon(path,c,o)
 if(b.lod)return
 for(let a=0;a<hairs;a++){
  let strand=path.map(([x,y,z,r,roll],i)=>{
   let u=i/(path.length-1),off=(a?-1:1)*(r*.89+.015*u+.014*u*u)
   return [x+(axis==='x'?off:.014*u),y+(axis==='y'?off:.012*u),z+.064*u*u*(a?1:-1),.119*r+.0016*Math.sin(PI*u),roll||0]
  })
  b.ribbon(strand,a?d:c,{...o,shade:a?c:d,n:Math.ceil(n*.811),m:2})
 }
}
export function flake(b,x,y,z,c,r=.043,aspect=.29){
 if(b.lod)return
 b.oval([x,y,z],[r,r*aspect,r*.705],c,{life:FLAKE,phase:Math.abs(x),range:y,seed:z,mode:WASH,n:8,m:4})
}
export function pendant(b,x,y,z,h,c,d,threads=3,range=1){
 let o={life:DANGLE,phase:y,range}
 let Y=y-.55*h
 b.line([[x,y,z],[x,Y,z]],d,.007,{n:3,m:4,...o})
 b.oval([x,Y,z],[.037,.051,.034],c,{n:9,m:6,shade:d,mode:JADE,...o})
 if(b.lod)threads=1
 for(let j=0;j<threads;j++){
  let dx=(j-(threads-1)/2)*.03
  b.ribbon([[x,Y-.027,z,.007],[x+.49*dx,Y-.251*h,z+.012,.015],[x+dx,y-h-.015*Math.sin(3.6*j),z+.041,.002]],j===1?d:c,{mode:DRY,n:7,m:3,wind:.045,...o})
 }
}
export function halo(b,center,arcs,c,r,width,o={}){
 let [x,y,z]=center
 let {sweep=.89,angle=.0,tilt=.0}=o
 for(let j=0;j<arcs;j++){
  b.add(b.lod?9:19,b.lod?2:4,(u,v)=>{
   let a=angle+(j+sweep*u)*TAU/arcs
   let d=r+width*Math.sin(PI*u)**.651*(v*2-1)
   return [x+Math.cos(a)*d,y+Math.sin(a)*d,z+Math.sin(a)*d*tilt+.006*v]
  },c,{mode:DRY,life:BEAT,phase:j,...o})
 }
}
export function pin(b,p,r,c,d,phase=0){
 const a={n:9,m:5,life:BEAT,phase}
 b.oval(p,[r,.89*r,.68*r],c,{...a,shade:d,mode:JADE})
}
