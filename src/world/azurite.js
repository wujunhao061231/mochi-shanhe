import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {basic,PI,TAU} from '../util.js'
const {sin,cos}=Math

// Local coordinates lock the two paper frequencies to a moving sculpture.
// Use derivatives after instancing to keep the cut sides under-painted.
export function mineralMaterial(o){
 if(o.lapis)return o.lapis
 const m=basic('#fff',{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.mineral={value:o.paper}
  sh.vertexShader='varying vec3 pigmentPoint,earthPoint;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   pigmentPoint=transformed;
   earthPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `)
  sh.fragmentShader='uniform sampler2D mineral;varying vec3 pigmentPoint,earthPoint;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 n=normalize(cross(dFdx(earthPoint),dFdy(earthPoint)));
   vec2 f=pigmentPoint.xy+.217*vec2(pigmentPoint.z,-pigmentPoint.z);
   float paper=.653*texture2D(mineral,f*.257).g+.347*texture2D(mineral,f*1.331).r;
   float shine=max(0.,dot(n,normalize(vec3(.48,.63,.191))));
   float v=abs(dot(n,normalize(earthPoint-cameraPosition)));
   diffuseColor.rgb*=vec3(.751,.767,.809)+(.253*shine+.543*paper);
   diffuseColor.rgb+=vec3(.074,.037,.012)*pow(1.-v,2.1)*(.331+.912*paper);
  `)
 }
 m.customProgramCacheKey=()=>'mineral_fresco'
 return o.lapis=m
}
export function sculpt(o,name,draw,reach=263,lod=true,mat=null){
 let q=new Quill(673+name.length,lod)
 draw(q)
 let g=q.build(),c=g.attributes.color.array
 for(let i=0;i<c.length;i++)c[i]*=c[i]
 for(let a of ['mark','soul'])g.deleteAttribute(a)
 let part=o.pack.asset(g,mat||mineralMaterial(o))
 if(__DEV__)part.tag=name
 part.reach=reach
 return part
}
export function plate(q,x,y,z,a,b,c,edge=c,d=.031,n=28){
 q.add(2,n,(u,v)=>[x+u*a*cos(v*TAU),y+u*b*sin(v*TAU),z+d*(1-u)],c,{shade:edge})
}
export function corolla(q,x,y,z,r,deep,rose,ivory,petals=8){
 plate(q,x,y,z,r,r,deep,deep,.01,petals*4)
 for(let j=0;j<petals;j++){
  let a=j*TAU/petals
  function f(u,v){
   let h=u*.744+.184
   let w=(v*2-1)*sin(PI*u)**.649*(1.416+.531*u)/petals
   return [x+r*(cos(a)*h+sin(a)*w),y+r*(sin(a)*h-cos(a)*w),z+.046+r*.046*sin(PI*v)]
  }
  q.add(6,2,f,rose,{shade:ivory})
  let b=a+PI/petals
  let rx=x+r*.812*cos(b),ry=y+r*.812*sin(b)
  plate(q,rx,ry,z+.052,r*.044,r*.044,ivory,rose,.023,6)
 }
 plate(q,x,y,z+.077,.219*r,.219*r,ivory,rose,.047,16)
 plate(q,x,y,z+.121,.129*r,.129*r,rose,deep,.034,10)
}
export function jewel(q,p,h,k,tone,tip,r=0){
 let [x,y,z]=p
 q.add(8,11,(u,v)=>{
  let a=TAU*v,w=k*(.389+.89*u)*sin(PI*u)**.616
  return [x+w*cos(a)+r*(u-.5),y+(u-.5)*h,z+w*sin(a)]
 },tone,{shade:tip})
}
