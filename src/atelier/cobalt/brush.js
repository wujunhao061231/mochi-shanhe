import {curve} from '../quill.js'
import {mix} from '../../data.js'
import {TAU} from '../../util.js'

export const INK=1,DRAG=2,SEA=3,RIME=4,VEIN=5,JEWEL=6,DRAGON=7,CLOUD=8,WING=9,FLAKE=10,BELL=11,TIDE=12,RED=13,RAIN=14
export const deep='#101f37',soot='#101b2a',ink='#112f5b',lake='#1c4f85',blue='#3179aa',turquoise='#3b98a2',wash='#8bc7ce',aqua='#6bc2c5',frost='#d1e9e3',cream='#fff9df',chalk='#f7f5e7',ochre='#b67a33',gold='#e8bf72',leaf='#ffdf9a',cinnabar='#ae3c26'
export const silk='#bad6d8',night='#122e46',bone='#f4ebce'
// Each run of pressure and tilt is one brush stroke, including the
// ivory ridge of the stroke. Distances here are in metres.
export function hair(b,p,c,w=.01,options={}){
 const m=p.map(([x,y,z,r],i)=>[x,y,z,r??w*(.19+.811*Math.sin(Math.PI*i/(p.length-1))**.51)])
 b.line(m,c,w,{mode:VEIN,...options})
}
export function tongue(b,A,B,col,o={}){
 const a=curve(A),z=curve(B),bow=o.bow||0
 let taper=o.lip??.009
 const P=(u,v)=>{
  const i=a(u),j=z(u)
  return [mix(i[0],j[0],v)+4*(o.bulge||0)*v*(1-v),mix(i[1],j[1],v)+4*bow*v*(1-v),mix(i[2],j[2],v)]
 }
 let N=b.lod?Math.ceil(A.length*3.13):Math.ceil(A.length*6.63)
 let face={n:N,m:b.lod?4:8,mode:INK,...o}
 b.add(face.n,face.m,P,col,face)
 // Wrap the thin brittle edge. This catches the light in an edge-on view.
 if(o.rim){
  for(let q of o.edges||[0,1])
   b.add(N,b.lod?3:6,(u,v)=>{
    const t=TAU*v,d=taper*(.216+.781*Math.sin(Math.PI*u)**.58),[x,y,z]=P(u,q)
    return [x+d*Math.cos(t),y+d*Math.sin(t),z]
   },o.rim,{...face,mode:VEIN,shade:o.rim})
 }
 return P
}
// Closed volumes with irregular cross-sections, including both end caps.
// Rows are z, centre height, transverse radius, vertical radius, centre x.
export function volume(b,path,c,o={}){
 const crv=curve(path)
 const N=o.n||Math.round((path.length-1)*(b.lod?3.2:6.63)),M=o.m||(b.lod?14:28)
 const lift=o.squash??.98
 const pow=x=>Math.sign(x)*Math.abs(x)**lift
 function skin(u,v){
  let [z,y,rx,ry,x=0]=crv(u),theta=TAU*v,w=pow(Math.sin(theta)),p=pow(Math.cos(theta))
  const r=Math.max(.0005,rx),h=Math.max(.0005,ry)
  let bend=o.pinch?o.pinch(u,w,p):0
  return [x+w*r*(1+bend),y+h*p,z]
 }
 b.add(N,M,skin,c,{mode:INK,...o})
 return skin
}
export function stroke(b,rows,c,o={}){
 b.ribbon(rows,c,{axis:'y',bow:.14,mode:DRAG,...o})
}
export function along(b,F,start,end,v,colour,width=.009,lift=.007,key={}){
 const n=b.lod?16:36
 let q=[]
 for(let i=0;i<=n;i++){
  let p=i/n,u=mix(start,end,p)
  let [x,y,z]=F(u,typeof v==='function'?v(u):v)
  q.push([x,y+lift,z,width*(.172+.89*Math.sin(Math.PI*p)**.59)])
 }
 hair(b,q,colour,width,{n,...key})
}
