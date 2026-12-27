// 一尾鲲的几何和鳍骨。身体横剖面、腹沟、流金线与尾鳍使用相同的局部坐标和游动相位。
import * as T from 'three'
import {PI,TAU,basic,mesh} from '../util.js'
import {mix,mod,smooth,clamp,rng} from '../data.js'
import {Quill,curve} from '../atelier/quill.js'
const {abs,sin,cos,pow,min,max,sqrt}=Math
const back='#122b52',ink='#041327',indigo='#183875',blue='#26768b',jade='#43c6bf'
const snow='#ddffdb',shell='#fff4bf',sand='#f5b344',white='#f0ffff',scarlet='#cd5734'
const cross=curve([
 [-12,.038,.139,-.31],[-11.24,1.768,1.49,-.036],[-9.36,2.706,2.441,.044],
 [-6.893,3.14,2.932,.262],[-4.186,3.223,3.148,.352],[-1.266,2.867,2.896,.357],
 [1.439,2.309,2.316,.313],[3.834,1.624,1.677,.154],[6.113,1.134,1.146,.082],
 [8.361,.77,.83,.069],[10.204,.546,.597,.024],[11.63,.391,.306,-.106],[12.741,.012,.025,-.141]
])
function trunk(u,v,out=0){
 let [z,w,h,y]=cross(clamp(u))
 return [sin(v)*(w+out),y+cos(v)*(h+out),z]
}
function line(b,f,n,r,c,opts={}){
 let a=Array.from({length:n+1},(_,j)=>{
  const u=j/n
  return [...f(u),r*(.091+.921*sin(PI*u)**.64)]
 })
 b.line(a,c,r,{n:n*2,m:4,...opts})
}
function flank(b){
 let border=t=>1.549+.131*sin(t*PI*2-.4)+.312*(1-smooth(t,.08,.438))
 b.add(67,18,(u,v)=>{
  let a=border(u)*v
  return [...trunk(u,a),1.071-.435*v+.124*sin(5*PI*u)]
 },indigo,{shade:jade})
 b.add(63,13,(u,v)=>{
  let a=mix(border(u),PI,v)
  return [...trunk(u,a),.626+.375*sin(PI*min(v*1.44,1)*.5)]
 },snow,{shade:'#85dfd3'})
 b.add(49,4,(u,v)=>{
  let f=u*.963,t=border(f)-.091
  return trunk(f,t+.201*v+.101*sin(TAU*f*1.88),.034)
 },blue,{shade:jade})
 for(let j=0;j<11;j++){
  let a=(j+.913)/11.981
  line(b,u=>{
   let s=.018+u*(.686-.222*a)
   return trunk(s,mix(border(s)+.047,PI,a+.021*sin(PI*s)),.029)
  },16,j%3===0?.041:.018,j%3===0?'#73c9bc':'#8bc9b4')
 }
 for(let i=0;i<3;i++){
  line(b,u=>{
   let f=.014+.947*u
   return trunk(f,border(f)+.033+i*.081+.057*sin(TAU*f*3.12+i/1.6),.064)
  },31,i?.026:.073,i===1?sand:i===2?jade:shell)
 }
 line(b,t=>trunk(.011+t*.221,1.733+.441*sin(.817*PI*t),.079),13,.076,ink)
 let q=trunk(.207,1.792,.062)
 b.oval(q,[.119,.336,.557],ink)
 b.oval([q[0]+.1,q[1],q[2]],[.104,.277,.417],sand)
 b.oval([q[0]+.138,q[1],q[2]-.069],[.092,.236,.264],back)
 b.oval([q[0]+.238,q[1]+.063,q[2]-.086],[.036,.079,.083],white,{n:9,m:6})
 for(let i=0;i<7;i++){
  let u=.329+i*.088
  line(b,t=>trunk(u+(.043-.035*t)*cos(7.821*t-.427),1.123+(.428-.38*t)*sin(7.821*t-.427),.059),19,.052-i*.0037,i%2?jade:shell)
  line(b,t=>trunk(u-.073+.154*t,.716-.166*cos(TAU*t)+.211*sin(1.28*PI*t),.06),15,.073-i*.004,i%2?blue:sand)
 }
 for(let j=0;j<87;j++){
  let u=.144+b.r()*.71,v=.347+b.r()*1.346,r=.02+b.r()**3*.107
  b.oval(trunk(u,v,.059),[r*.55,r,r*1.57],j%4?snow:shell,{n:5,m:3})
 }
}
const tail=(u,v,d=0)=>{
 // 尾柄的上下摆动逐渐传向两瓣尾鳍，尖端向后弯曲。
 const q=sin(.5*PI*u)
 let width=(2.82+2.068*sin(PI*u))*sqrt(max(0,1-u))
 let z=9.921+q*1.814+u*u*4.218
 return [u*7.817,-.197+.223*sin(PI*v)+1.72*u*u-.311*sin(u*PI*1.732)+d*width*.053,z+v*width]
}
const reach=(u,v,d=0)=>{
 let w=(3.71+1.09*sin(PI*u))*sqrt(max(0,1-u))
 let y=-.37+u*.294-1.214*sin(PI*u)+u*u*1.848+.318*sin(v*PI)
 return [2.33+u*7.413,y+d*w*.062,-5.828+4.733*sqrt(.045+u)+4.271*u*u+v*w]
}
function fin(b,f,main){
 b.add(29,8,(u,v)=>[...f(u,v,1),1-.32*v],main?back:indigo,{shade:jade})
 b.add(29,8,(u,v)=>[...f(u,v,-1),.775+.182*v+.123*sin(v*PI)],main?blue:back,{shade:'#51bfca'})
 for(let v of [0,1]){
  b.add(26,2,(u,d)=>f(u,v,2*d-1),sand,{shade:shell})
  line(b,u=>f(u,v,-1.18),19,.088,shell)
 }
 for(let i=1;i<=7;i++){
  let v=i/8
  line(b,u=>f(u,v+.063*sin(TAU*u),-1.178),17,i%3?.055:.118,i%3===0?jade:i%2?shell:sand)
  if(i%2===1)line(b,u=>f(u,v+.069*cos(u*PI),1.127),18,.062,white)
 }
 for(let j=0;j<4;j++){
  let x=j*.195+.114
  line(b,u=>f(x+.071*(1-u)*cos(TAU*u),.548+.325*(1-u)*sin(TAU*u),-1.327),16,.053,j%2?white:sand)
 }
 for(let j=0;j<37;j++){
  let a=.094+b.r()*.738,v=(j%2?.09:.766)+.142*b.r(),r=.018+.058*b.r()
  b.oval(f(a,v,-1.341),[r*1.54,r*.69,r],white,{n:4,m:3})
 }
}
function kun(){
 const b=new Quill(806,true)
 b.pair(()=>{
  flank(b)
  fin(b,tail,true)
  fin(b,reach,false)
  // 沿颔边生出的两条须，末端有金色点染。
  for(let k=0;k<2;k++){
   let f=t=>[2.33+1.858*sin(PI*t)+t*(3.976+k*1.34),-.688+sin(6.16*t+k*.751)*1.127-t*.221,-10.238+t*(15.641+k*4.211)]
   line(b,f,24,k?.064:.103,k?shell:sand)
   for(let j=0;j<14;j++){
    let [x,y,z]=f(.571+j*.03),r=.087-.00355*j
    b.oval([x,y-.143,z],[r,r,r],white,{n:5,m:4})
   }
  }
 })
 b.ribbon([[0,2.756,-1.767,.171],[0,2.736,1.282,.394],[0,3.043,3.351,.346],[0,3.659,4.137,.138],[0,2.144,3.622,.233],[0,1.311,6.041,.018]],blue,{shade:jade,n:31,m:4})
 let g=b.build(),c=g.attributes.color.array
 for(let i=0;i<c.length;i++)c[i]*=c[i]
 g.boundingSphere.radius+=5
 return g
}
export function leviathan(o){
 let m=basic(0xffffff,{side:T.DoubleSide,vertexColors:true,fog:false})
 let fish=mesh(o.scene,kun(),m)
 const flash={value:0}
 m.onBeforeCompile=gl=>{
  gl.uniforms.flight=o.clock;gl.uniforms.swarm=flash
  gl.vertexShader='uniform float flight;uniform float swarm;varying vec3 luster;\n'+gl.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float p=flight*3.1;
   float z=position.z;
   float side=abs(position.x);
   float tail=smoothstep(.4,15.,z);
   float wave=p-.281*z;
   float fin=smoothstep(3.5,9.6,side)*(1.-smoothstep(7.,10.,z));
   transformed.y+=sin(wave)*tail*(2.73+.51*swarm)+fin*1.329*sin(.73*p-side*.19+1.77);
   transformed.x+=tail*.467*cos(wave-.67)+fin*.217*sin(wave);
   transformed.z+=.182*tail*cos(wave)+fin*.37*cos(p*.73-.4*side);
   luster=transformed;
  `)
  gl.fragmentShader='uniform float flight;uniform float swarm;varying vec3 luster;\n'+gl.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float w=luster.z-.783*luster.x;
   float g=pow(max(0.,cos(.76*w-flight*1.94+.771*sin(luster.y*2.98))),12.);
   float r=sin(3.71*w+flight+sin(luster.y*6.11))*.5+.5;
   diffuseColor.rgb*=.9+.091*r+.25*swarm;
   diffuseColor.rgb+=vec3(.031,.097,.076)*(g+.86*swarm);
   float depthK=1./max(.00001,gl_FragCoord.w);
   float veilK=1.-exp(-.000066*depthK*depthK);
   float a=sin(4.31*luster.x+3.29*luster.y+w*1.57+1.31*flight)+.61*sin(2.336*luster.z-3.871*luster.x+.57*flight);
   float caustic=1.-smoothstep(.041,.19,abs(a));
   diffuseColor.rgb+=vec3(.133,.224,.197)*caustic*(.39+.611*r);
   diffuseColor.rgb*=vec3(.842,1.04,1.061);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.039,.287,.334),.072+.937*veilK);
  `)
 }
 return {fish,flash}
}
