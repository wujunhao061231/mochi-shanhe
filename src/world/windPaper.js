import * as T from 'three'
import {Quill,curve} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {mix,smooth,clamp,rng} from '../data.js'

const {sin,cos,pow,abs,min,max,hypot}=Math
const night='#1b2835',green='#177879',spring='#4fd0b4',fire='#d0361d',peach='#ef793b',gold='#ffce62',light='#fff2ae',paper='#ffead0',red='#941f22',violet='#5c3369',black='#1a141e',blue='#30639b'
function ribs(q,pt,frame,n=8,w=.018){
 const join=(A,B,c,r)=>{
  const line=Array.from({length:7},(_,j)=>{
   let u=j/6
   return pt(mix(A[0],B[0],u),mix(A[1],B[1],u),.019).slice(0,3)
  })
  q.line(line,c,r,{n:10,m:3})
 }
 for(let a=0;a<=n;a++){
  let f=a/n
  join([.061,.5],[.982,f],a%3?frame:gold,w)
 }
 for(let v of [0,1])join([0,v],[1,v],night,w*2)
 join([1,0],[1,1],night,w*2)
}
function eye(q,x,y,z,rx,ry,c,d){
 q.oval([x,y,z],[rx*1.17,ry*1.17,.052],d,{n:16,m:4})
 q.oval([x,y,z+.036],[rx,ry,.086],c,{n:16,m:5})
 q.oval([x+.018,y+.059,z+.107],[rx*.58,ry*.65,.092],black,{n:13,m:5})
 q.oval([x+.091,y+.121,z+.18],[rx*.19,ry*.17,.031],paper,{n:8,m:4})
}
function swallowtail(q){
 q.oval([0,-.078,.073],[.139,1.146,.152],night,{n:12,m:9,shade:green})
 q.oval([0,.62,.024],[.226,.62,.203],fire,{n:16,m:9,shade:night})
 for(let i=0;i<8;i++){
  let y=-.877+.209*i
  q.oval([0,y,.106],[.134,.036,.108],gold,{n:10,m:3})
 }
 q.pair(()=>{
  const fan=(front)=>{
   let rim=curve(front?
    [[1.309,.948],[2.406,1.922],[3.136,2.162],[3.463,1.932],[3.112,.865],[2.691,.127],[1.683,-.27],[.721,-.318]]:
    [[.728,-.041],[2.493,.409],[2.733,-.314],[2.476,-1.132],[1.83,-1.699],[1.393,-2.473],[1.156,-1.62],[.256,-.841]])
   const pt=(u,v,d=0)=>{
    let [a,b]=rim(v),frill=1-.071*abs(sin(v*PI*7))*pow(u,3)
    let x=.104+u*a*frill,y=(front?.477:-.221)*(1-u)+u*b*frill
    return [x,y,(front?.05:-.207)+.411*sin(u*PI)-.243*x+d+.036*sin(v*7*PI),1+.11*sin(v*PI*14)]
   }
   q.add(12,40,(u,v)=>pt(u,v),front?blue:violet,{shade:front?spring:peach,toe:night})
   ribs(q,pt,night,9,.017)
   for(let j=0;j<8;j++){
    let a=j/8,b=(j+1)/8
    for(let [l,r,c] of [[.498,.617,front?light:spring],[.734,.783,gold],[.86,.921,front?peach:light]]){
     q.add(3,10,(u,v)=>pt(mix(l,r,u)+.054*sin(PI*v),mix(a,b,.082+v*.838),.031),c)
    }
   }
   return pt
  }
  let wing=fan(true),fin=fan(false)
  const dot=(pt,u,v,r,h,c,d)=>{
   for(let [ratio,col,dep] of [[1,night,.062],[.861,gold,.077],[.716,c,.093],[.497,d,.106],[.248,black,.115]]){
    q.add(3,26,(a,t)=>pt(u+r*ratio*a*sin(TAU*t),v+h*ratio*a*cos(TAU*t),dep),col)
   }
  }
  dot(wing,.531,.349,.173,.128,peach,light)
  dot(fin,.594,.369,.225,.112,spring,paper)
  q.line([[.059,1.113,.031],[.342,1.519,.054],[.605,1.967,.057],[.626,2.255,.168],[.513,2.346,.147]],night,.031,{n:15})
  q.oval([.511,2.334,.157],[.097,.071,.059],gold)
  q.line([[.11,.312,.117],[1.921,.56,.189],[3.283,1.927,-.466]],rimBamboo,.029,{n:12})
  q.ribbon([[1.391,-2.169,-.41,.044],[1.598,-2.932,-.59,.172],[1.815,-4.111,-.311,.141],[2.445,-5.863,-1.467,.113],[2.038,-6.647,-2.832,.038]],peach,{n:23,m:3,shade:gold,wind:1})
 })
}
const rimBamboo='#976538'
function goldfish(q){
 const body=(u,v,dr=0)=>{
  let r=(.079+pow(max(0,sin(u*PI)),.517)*(1.981-1.823*u)+dr)
  return [r*cos(v*TAU),2.413-4.11*u,.083+.679*r*sin(v*TAU),.784+.224*sin(v*PI)+.094*cos(u*12*PI)]
 }
 q.add(31,36,(u,v)=>body(u,v),fire,{shade:peach,toe:gold})
 q.oval([0,1.919,.693],[.417,.273,.142],red,{n:16,m:6})
 q.oval([0,1.941,.761],[.324,.169,.158],night,{n:16,m:6})
 for(let i=1;i<9;i++){
  let u=i/9.319
  q.add(2,24,(v,w)=>body(u+w*.008,v,.018),i===3?light:red)
 }
 for(let i=0;i<6;i++)for(let j=0;j<16;j++){
  let u=.303+i*.089,v=(j+.5*(i%2))/16
  q.add(7,2,(a,b)=>body(u+.057*sin(PI*a)+.011*b,v+a/16,.038),i%2?light:gold)
 }
 q.pair(()=>{
  eye(q,1.056,1.37,.662,.482,.561,paper,gold)
  let fore=curve([[.926,.752],[1.901,.815],[2.817,.491],[2.484,-.612],[1.897,-1.113],[.593,-.51]])
  let tail=curve([[.031,-1.409],[2.521,-1.374],[2.143,-2.757],[1.452,-3.618],[.671,-3.176],[.096,-2.631]])
  for(let i=0;i<2;i++){
   let path=i?tail:fore
   let wing=(u,v,d=0)=>{
    let [a,b]=path(v)
    return [mix(i?.012:.621,a,u),mix(i?-1.121:.053,b,u),-.067+.31*sin(.99*PI*v)-.469*u+d+.097*sin(v*6.253*PI)]
   }
   q.add(13,24,(u,v)=>wing(u,v),i?peach:red,{shade:i?fire:peach,toe:i?gold:fire})
   ribs(q,wing,light,7,.019)
   for(let j=1;j<5;j++){
    const at=.221+j*.134
    q.add(1,24,(u,v)=>wing(at+.019*u,v,.048),j===4?light:gold)
   }
  }
  q.ribbon([[.591,-2.717,.194,.017],[.827,-3.726,.026,.271],[.731,-4.763,-.272,.224],[1.41,-6.841,-2.329,.099],[.712,-8.391,-2.064,.015]],red,{n:24,m:4,shade:gold,wind:1})
  q.line([[0,1.911,0],[.651,.319,.228],[.121,-1.129,-.016]],rimBamboo,.042,{n:12})
 })
}
function pennon(o,g){
 const c=g.attributes.color.array
 for(let j=0;j<c.length;j++)c[j]*=c[j]
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.paperClock=o.clock
  sh.vertexShader='uniform float paperClock;attribute vec3 mark;varying float silkLight;varying vec2 weft;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float seed=dot(root,vec3(.13,.51,.083));
   float t=paperClock*3.17+seed+.364*position.y;
   float flex=smoothstep(1.32,3.19,abs(position.x));
   float a=mark.z;
   transformed.z+=.194*flex*sin(t-position.x)+a*.729*sin(t+position.y);
   transformed.x+=.873*a*cos(2.023*t+position.y);
   transformed.y+=.138*a*sin(t+position.z);
   silkLight=1.134+.1*cos(t+position.x*1.74);
   weft=position.xy;
  `)
  sh.fragmentShader='varying float silkLight;varying vec2 weft;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 dx=fwidth(weft);
   vec2 weave=cos(weft*162.)*(1.-smoothstep(vec2(.002),vec2(.043),dx));
   diffuseColor.rgb*=silkLight*(1.+.047*weave.x+.041*weave.y);
  `)
 }
 m.customProgramCacheKey=()=>'spring_fly'
 return o.pack.asset(g,m)
}
export function paperKite(o,index,draw){
 const q=new Quill(341+index,true)
 ;(draw||[swallowtail,goldfish][index])(q)
 const e=pennon(o,q.build())
 e.geo.boundingSphere.radius+=.816
 e.animated=true
 if(__DEV__)e.tag='windPaper'+index
 return e
}

const {Vector3,LineSegments,LineBasicMaterial,BufferGeometry,Float32BufferAttribute,DynamicDrawUsage}=T
export function threadLayer(o,n,color,opacity=1){
 const g=new BufferGeometry()
 const a=new Float32BufferAttribute(new Float32Array(n*6),3).setUsage(DynamicDrawUsage)
 g.setAttribute('position',a)
 const mesh=new LineSegments(g,new LineBasicMaterial({color,transparent:true,opacity,depthWrite:false}))
 mesh.frustumCulled=false;mesh.visible=false
 o.scene.add(mesh)
 let count=0
 function line(A,B){
  a.setXYZ(count++,A.x,A.y,A.z)
  a.setXYZ(count++,B.x,B.y,B.z)
 }
 function end(){
  g.setDrawRange(0,count);mesh.visible=count>0;a.needsUpdate=true;count=0
 }
 return {mesh,line,end}
}
