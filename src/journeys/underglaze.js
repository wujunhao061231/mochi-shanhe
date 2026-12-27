import * as T from 'three'
import {mix,clamp,mod,smooth} from '../data.js'
import {surface,PI,TAU,texture} from '../util.js'
import {workshop,tooth} from '../world/stonecut.js'
import {strokes} from './firing.js'
import {lotusOnClay} from './blueWash.js'
const {cos,sin,min,max,hypot}=Math
const azure='#2e90dd',navy='#0e2b69',ice='#b7eeff',shell='#fffee9',ochre='#f7c676'

// A strip of cobalt wash. Keep some of the flecks transparent so that
// the floor, the wood and the shadows underneath it are still readable.
function blueLine(){
 const z=workshop(18821,384,1536),{g,r,line,strip,path,dot,rect}=z
 strip(0,0,384,1536,[[0,'#5eaafa00'],[.175,navy+'ba'],[.257,'#6db8eaac'],[.39,navy+'ea'],[.474,'#2657a1c2'],[.66,navy+'ba'],[.831,navy+'b6'],[1,'#7acff800']],true)
 for(let j=0;j<1036;j++){
  let x=45+285*r(),y=1536*r(),a=r()-.5
  g.globalAlpha=r()*.316;line(x,y,x+a*7,y+19+97*r(),r()<.57?ice:navy,.2+r()**2*5.376)
 }
 g.globalAlpha=1;g.lineJoin=g.lineCap='round'
 for(let j=0;j<4;j++){
  g.save();g.translate(192,192+384*j)
  let d=j%2?1:-1
  for(let k of [1,-1]){
   g.save();g.scale(d*k,k)
   path('M-93 -203 C-141 -103 -62 -99 -77 -60 Q-83 -37 -102 -43 Q-114 -47 -111 -65 Q-112 -60 -104 -60 Q-79 -66 -109 -111 Q-142 -167 -93 -203Z',ice+'ce')
   path('M-97 -197Q-116 -153 -100 -111Q-79 -79 -91 -74',shell,2.1)
   path('M-124 57C-96 176 30 190 75 35 Q42 111 1 125 Q71 74 49 40 Q19 105 -24 103 Q-81 98 -84 14 Q-104 78 -64 99 Q-103 90 -124 57Z',ice+'cb')
   path('M-69 -23Q-88 103 24 91Q-44 108 -69 -23M26 107Q121 35 93 -19Q144 43 26 107',shell)
   path('M-35 -154Q-93 -145 -59 -99Q-37 -126 -35 -154 M81 -126Q47 -75 78 -68Q99 -88 81 -126Z',azure)
   path('M-83 -166Q-71 -156 -47 -185Q-78 -177 -83 -166',shell)
   g.restore()
  }
  lotusOnClay(z,0,0,118+j*3,shell,navy,ochre,j%2?7:8,j)
  g.restore()
 }
 for(let k of [-1,1]){
  g.save();g.translate(192,0);g.scale(k,1)
  for(let i=0;i<56;i++){
   const x=125+r()*15,w=.414+r()**2*2.9,y=i%6?1547:r()*1430
   g.globalAlpha=i<4?.876:r()*.632
   line(x,y,x+.3,r()*111-29,i%4===2?navy:i%3?shell:azure,w)
  }
  for(let i=0;i<1000;i++){
   let x=121+r()**2*55
   g.globalAlpha=r()*.981
   dot(x,r()*1536,r()**3*3.15+.32,.74+r()**2*6.7,r()<.3?azure:shell)
  }
  g.restore()
 }
 tooth(z,11)
 const img=texture(g.canvas,false,8)
 img.wrapT=T.RepeatWrapping
 return img
}

const vertexShader=`
 varying vec2 p;
 varying float depth;
 void main(){
  p=uv;
  vec4 pos=modelViewMatrix*vec4(position,1.);
  depth=-pos.z;
  gl_Position=projectionMatrix*pos;
 }
`
export function carpet(scene,t,material,a,b,width,x,y=.027,across=7){
 const m=surface(scene,material,across,Math.ceil((b-a)/1.163),(u,v)=>{
  const s=mix(a,b,v),q=t.sample(s,x(s)+(u-.5)*width,y)
  return [q.x,q.y,q.z]
 })
 m.renderOrder=-2
 return m
}
export function floorInk(uniforms,shader){
 return new T.ShaderMaterial({uniforms,vertexShader,transparent:true,depthWrite:false,
   polygonOffset:true,polygonOffsetUnits:-1.6,polygonOffsetFactor:-1.1,
   fragmentShader:`
    varying vec2 p;
    varying float depth;
    `+shader+`
   `})
}
function stream(o,d,ink){
 const U={paper:{value:ink},beat:o.clock,wet:{value:new T.Vector4()},lengthM:{value:d.b-d.a}}
 const m=floorInk(U,`
   uniform sampler2D paper;
   uniform vec4 wet;
   uniform float beat,lengthM;
   void main(){
    float metres=p.y*lengthM;
    float dip=min(metres,lengthM-metres);
    float tip=1.-smoothstep(0.,16.,dip);
    float x=(p.x-.5)/(1.-.958*tip);
    vec4 leaf=texture2D(paper,vec2(x+.5,metres*.035));
    float streak=abs(x+.011*sin(metres*1.43+3.*beat));
    float edge=(1.-smoothstep(0.,.16,abs(streak-.344)));
    float pen=1.-smoothstep(0.,.293,streak);
    float u=metres-wet.x;
    float fill=1.-smoothstep(-.3,2.,u);
    float call=wet.y*exp(-.0093*abs(u-4.)*abs(u-4.));
    float wash=1.-smoothstep(0.,9.5,abs(u-16.-wet.w*88.));
    float tide=sin(p.y*41.-beat*3.04+sin(x*48.+3.*p.y));
    vec3 col=leaf.rgb*(.882+.191*tide+.221*edge)+vec3(.004,.046,.107)*pen;
    vec3 gold=vec3(1.238,.717,.229);
    col=mix(col,gold*(.224+leaf.g)+vec3(.029,.061,.123),wet.z*(.546+.396*edge));
    col+=vec3(.342,.796,1.)*(call*(pen*.463+edge)+edge*edge*.49*fill);
    col+=gold*(.324+leaf.g)*wash*(1.-smoothstep(.21,.932,wet.w));
    float alpha=leaf.a*(.833+.18*pen+.203*edge+.077*call)*smoothstep(.1,2.,dip);
    gl_FragColor=vec4(col,min(1.,alpha)*(1.-smoothstep(94.,173.,depth)));
    #include <colorspace_fragment>
   }`)
 const mesh=carpet(o.scene,o.t,m,d.a,d.b,d.r*2.833,d.x)
 return (s,k,i,time)=>{
  mesh.visible=s>d.a-189&&s<d.b+36
  if(!mesh.visible)return
  const wet=k&&(k.done & 1<<i),dt=k&&k.note===i?time-k.last:12
  U.wet.value.set(s-d.a,k&&k.trail===i?1-smooth(time-k.wet,.037,.514):0,wet?smooth(dt,0,.591):0,dt)
 }
}

// Large ceramic medallion fired into the ramp just after the three
// strokes. Its outer, middle and inner wreath use the player's own trace.
function bloom(){
 const z=workshop(6219,1024,1024)
 const {g,path,line,dot,r}=z
 g.translate(512,512)
 let circle=(radius,c,w)=>{g.beginPath();g.arc(0,0,radius,0,TAU);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 dot(0,0,504,504,navy+'b8')
 for(let [radius,c,w] of [[495,ice,3],[475,azure,22],[488,shell,2],[457,ice,9],[426,navy,12],[416,ice,4],[265,ice,8],[252,navy,5],[249,shell,4],[147,ice,5]])circle(radius,c,w)
 for(let j=0;j<144;j++){g.rotate(TAU/144);dot(0,475,5,7,j%2?navy:shell);if(j%3===0)dot(0,439,5,5,ice)}
 for(let j=0;j<18;j++){
  g.rotate(TAU/18)
  path('M0 -279Q-77 -322 0 -401Q77 -328 0 -279',ice)
  path('M0 -301Q-47 -329 0 -381Q47 -327 0 -301',navy)
  path('M0 -308Q-20 -327 0 -352Q20 -325 0 -308',shell)
  path('M47 -301Q35 -332 69 -381Q63 -329 47 -301M-22 -288Q-47 -318 -39 -367Q-55 -321 -22 -288',azure)
  dot(48,-288,6.5,7.8,ice)
 }
 for(let j=0;j<12;j++){
  g.rotate(TAU/12)
  path('M0 -157Q-43 -191 -36 -228Q-17 -231 0 -209Q39 -254 39 -203Q29 -177 0 -157',ice)
  path('M0 -188Q-21 -215 0 -233Q21 -215 0 -188',azure)
 }
 lotusOnClay(z,0,0,306,shell,navy,azure,8)
 for(let j=0;j<8701;j++)dot((r()-.5)*812,(r()-.5)*812,1+r()*2,.26+r()*3,r()<.61?'#1b3c8038':'#ddecef38',r()*TAU)
 tooth(z,14)
 return texture(g.canvas,false,8)
}
function medallion(o,texture,s,x,w,turn){
 const U={image:{value:texture},beat:o.clock,colour:{value:new T.Vector3()},pour:{value:30},spin:{value:turn}}
 const material=floorInk(U,`
   uniform sampler2D image;
   uniform vec3 colour;
   uniform float beat,spin,pour;
   void main(){
    vec2 v=p-.5;
    float r=length(v);
    float c=r<.147?colour.z:r<.257?colour.y:colour.x;
    float angle=spin*(beat+(r<.257?-2.6:0.)*beat);
    vec2 u=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*v+.5;
    vec4 tile=texture2D(image,u);
    float hit=1.-smoothstep(.018,.131,abs(pour*1.62-r));
    vec3 col=mix(tile.rgb*vec3(.59,.746,.876),tile.rgb*vec3(1.47,1.15,.617)+vec3(.128,.022,.002),c);
    col+=hit*(.361+.594*tile.g)*vec3(1.214,.729,.251);
    gl_FragColor=vec4(col, tile.a*(.619+.389*c)*(1.-smoothstep(94.,157.,depth)));
    #include <colorspace_fragment>
   }`)
 const item=carpet(o.scene,o.t,material,s-w/2,s+w/2,w,()=>x,.039,12)
 item.renderOrder=-1
 return (at,k,time)=>{
  item.visible=at>s-172&&at<s+31
  if(!item.visible)return
  const count=k?.count||0
  U.colour.value.set(count>0?1:0,count>1?1:0,count>2?1:0)
  U.pour.value=count>1?time-k.flush:8
 }
}
export function porcelainRoad(o){
 const paper=blueLine(),rosette=bloom()
 const segments=strokes.map(d=>stream(o,d,paper))
 const disks=[medallion(o,rosette,2451,3.837,8.67,.149),medallion(o,rosette,2664,-3.564,9.46,-.178),medallion(o,rosette,2977,0,16.74,.23)]
 return r=>{
  let a=r.me,s=mod(a.s,o.t.L)
  const k=Math.floor(a.s/o.t.L)===a.clay?.lap?a.clay:null
  for(let i=0;i<3;i++){
   segments[i](s,k,i,r.t)
   disks[i](s,k,r.t)
  }
 }
}
