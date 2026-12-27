import {valley} from './shore.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {TAU,PI} from '../util.js'
import {edge} from '../forks.js'
import {leaves,spear} from './saplings.js'
const {sin,cos,abs,max,min}=Math
const moss=['#203733','#294637','#4d692f','#749039','#a5ac5c']
const iris=['#f3ecbe','#fecea4','#be6883','#cd9151']
// Dry bedding, undercut table edges and dark moss under the overhang.
export function riparian(make,id){
 if(id!==0)return
 for(let k=0;k<3;k++)make('arborFern'+k,b=>{
  const R=rng(72213+k)
  for(let j=0;j<17;j++){
   let t=2.389*j,RX=.237+.367*R(),z=sin(t)*RX,x=cos(t)*RX
   let h=.237+R()*.396,d=R()*.257
   leaves(b,R,[x,h*.34,z],.241,h*.551,t,moss,0,0)
   for(let i=0;i<7;i++){
    let a=i*2.391+.297*t,v=.114+.266*R()
    const col=i===4&&j%3===0?iris[(k+j)%4]:moss[i%3+2]
    spear(b,x,.116+d,z,a,v,h*(.361+.574*R()),.146,col,.816+.354*R())
   }
  }
 })
}
export function detailing({t,terrain,clear,at}){
 let R=rng(83462)
 const line=(side,start,end,f,rate,spread)=>{
  let k=f?t.forks[f-1].scale:1
  let shift=R()*5.473
  for(let s=start;s<end;s+=rate*(.417+.961*R())/k){
   let road=t.sample(s,0,0,{},f),rim=edge(road,side)
   if(rim>road.width+.41||road.gap)continue
   const group=sin(s*.096+shift)*.361+cos(s*.0356+phase(f))*.334+.481
   let w=(.612+R()**2*2.187)*(.62+clamp(group))
   let q=t.sample(s,side*(rim+1.545+w*1.34+spread*R()),0,{},f),g=terrain.at(q.x,q.z)
   if(g< -2.6||g<road.y-8.74||g>road.y+12||!clear.rim(q,1.283*w))continue
   q.y=g
   const put=!f&&valley(s,side)?()=>{}:at
   let yaw=-q.heading+R()
   if(R()<.466+group*.147){
    let r=R(),h=w*(.579+R()*.615)
    put('qSlab'+Math.floor(4*r),{...q,y:g-.167*w},yaw,w,h,w*(.826+R()*.432))
   }else{
    let h=min(1.812,w)
    put('arborFern'+Math.floor(R()*3),{...q,y:g-.174*h},yaw,w,h,w)
   }
   if(w>2.1&&R()<.61){
    let p=t.sample(s+R()*8-4,side*(rim+1.783+R()*1.371),0,{},f)
    const h=terrain.at(p.x,p.z)
    if(h< -2||h>road.y+3.76||!clear.rim(p,1.513))continue
    put('arborFern'+Math.floor(R()*3),{...p,y:h-.237},yaw-.26,1.19,1.47,1.21)
   }
  }
 }
 function phase(k){return k*3.117}
 for(let s of [-1,1]){
  for(let [a,b,d,w] of [[77,414,9,6],[416,738,5,6],[716,1479,3,7.9],[1519,2093,4.673,5.881],
    [2353,2874,5.316,4.115],[2801,4113,4.36,8.613],[4145,4833,3.423,6],[5240,5582,5.62,6],[5770,6212,5.92,7]]){
   line(s,a,b,0,d,w)
  }
  for(let f of t.forks)line(s,f.s+62,f.e-47,f.id,6.218,7.691)
 }
}
export function cleftInk(m){
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=siteXYZ;
   vec3 slope=normalize(cross(dFdx(p),dFdy(p)));
   vec2 uv=p.xz+vec2(-.37,.43)*p.y;
   float grove=texture2D(map,uv*.048).r;
   float stain=texture2D(map,uv*.189+grove*.037).r;
   float dry=texture2D(map,uv*.75+stain*.06).g;
   vec2 wall=vec2(p.x+p.z*.731,p.y-.067*p.x);
   float ore=texture2D(map,wall*vec2(.186,.074)).r;
   float vein=texture2D(map,wall*vec2(.685,.206)+.032*ore).r;
   float mass=texture2D(map,uv*.008+vec2(.161,-.311)).g;
   float ink=texture2D(map,vec2(p.x*.049-.021*p.z,p.y*.109+.003*p.z)+grove*.029).g;
   float green=clamp(.274*grove+.216*stain+.117*dry+.393*mass,0.,1.);
   float crest=clamp(.621*mass+.169*stain+.21*ink,0.,1.);
   float rock=smoothstep(.043,.708,ore*.478+.52*vein);
   float hem=smoothstep(-1.647,-.189,p.y);
   float turf=smoothstep(.72,1.116,slope.y+.19*grove+.11*stain-.13);
   vec3 moss=mix(vec3(.017,.056,.061),vec3(.244,.372,.168),smoothstep(.12,.79,green));
   vec3 blue=mix(vec3(.022,.118,.124),vec3(.123,.366,.319),smoothstep(.18,.86,crest));
   vec3 layer=mix(vec3(.04,.108,.122),vec3(.25,.349,.256),rock);
   moss=mix(moss,vec3(.334,.27,.118),.55*smoothstep(.61,.84,stain)*grove);
   float shaded=.514+.486*smoothstep(.15,.81,crest);
   vec3 ground=mix(layer,blue,.329+.331*ink+.27*grove);
   ground=mix(ground,moss,turf*.944);
   ground=mix(ground,blue,.36*smoothstep(.21,.817,crest));
   ground*=shaded*(.82+.164*ink+.121*ore);
   ground+=vec3(.158,.161,.047)*smoothstep(.616,.837,crest)*smoothstep(.326,.754,ink);
   ground*=.885+.112*dry+.173*vein+.148*stain;
   ground*=.812+.188*hem;
   ground=mix(ground,vec3(.318,.34,.221),.413*(1.-smoothstep(-.98,1.12,p.y+stain)));
   diffuseColor.rgb=ground;
  `).replace('#include <color_fragment>','')
 }
 m.customProgramCacheKey=()=>'mossBank'
}
