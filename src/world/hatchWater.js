// 隔舱的涌浪。外缘卷成两道白浪，中央的水舌贴路。压到时浪花沿车的两侧向后留出视线。
// 共两片曲面和一批水珠，无逐帧创建材质、纹理或粒子对象。
import * as T from 'three'
import {PI,basic,surface} from '../util.js'
import {rng,smooth} from '../data.js'
import {hatches,tide,wetTime} from '../paths/hold.js'
import {pen,arcPen,spot} from '../wash/nib.js'
import {groundInk,leaf} from './inkmarks.js'
const {abs,floor,sin}=Math
const salt='#fffcdd',pearl='#dfffff',gold='#ffbb36',wash='#2a7684'
function waves(g){
 const R=rng(9028)
 const tint=g.createLinearGradient(0,0,0,384)
 for(let [u,c] of [[0,'#fbf4cc00'],[.039,'#fff2afda'],[.128,'#d8fffffc'],[.186,'#3acebae5'],[.365,'#17868de6'],[.72,'#0e58609a'],[1,'#0b696800']])tint.addColorStop(u,c)
 g.fillStyle=tint;g.fillRect(0,0,1024,384)
 for(let k=-4;k<86;k++){
  let x=k*13+R()*9,d=14+63*R(),r=.174+R()
  let side=x>512?1:-1
  let q=[[x,d*.513,1.43],[x+13*side,d,8*r],[x+24*side,74+d,15*r],[x+78*side,207+d,6],[x+112*side,242+d,.1]]
  pen(g,q,k%9===0?gold:k%3===0?salt:k%3===1?pearl:wash,613+k,5,.17+R()*.57)
 }
 for(let n=0;n<3;n++){
  for(let k=0;k<=13;k++){
   const x=k*81-17,y=47+37*n,r=24+R()*41
   const c=n===1?gold:pearl
   arcPen(g,x,y,r,-3.24,-.175,c,n?3:9,n?.722:1)
   arcPen(g,x,y,r*.796,-3.01,1.145,salt,n?2.9:6,.712)
   arcPen(g,x+r*.367,y+r*.179,r*.357,-1.156,4.594,c,n?2.64:5,.872)
  }
 }
 for(let i=0;i<742;i++){
  let x=R()*1024,y=R()**2*133
  spot(g,x,y,1.4+R()**2*6.29,i%4?pearl:gold,R()*.92+1)
 }
}
function curls(o,map,i){
 const gate=hatches[i+1]
 const m=groundInk(map)
 m.forceSinglePass=true;m.fog=false
 const age={value:0},grow={value:0}
 const sheet=surface(o.scene,m,72,17,(u,v)=>{
  const d=2*u-1,x=d*gate.r*(1+.114*(1-v))
  const e=smooth(abs(d),.37,.928)
  const z=(v-1)*2.897-v**5*.956+1.038+e*.684+.153*sin(27*u)
  const p=o.t.sample(gate.s+z,gate.x+x,.061)
  return [p.x,p.y,p.z]
 })
 sheet.renderOrder=0;sheet.visible=false;sheet.frustumCulled=false
 m.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,{pressAge:age,pressGrow:grow})
  sh.vertexShader='uniform float pressAge,pressGrow;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float side=abs(uv.x*2.-1.);
    float e=smoothstep(.25,.921,side);
    float w=uv.y*uv.y*(1.26-.247*uv.y);
    float chop=.064*sin(36.14*uv.x+pressAge*5.67)+.045*cos(71.2*uv.x-pressAge*8.613);
    float up=.425+.76*e+chop+.054*sin(13.91*uv.x+3.043*pressAge);
    transformed.y+=up*w*pressGrow;
  `)
  sh.fragmentShader='uniform float pressAge;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec2 uv=vMapUv;
    float off=.0154*sin(uv.y*4.33+pressAge*2.83)+.0114*cos(uv.x*16.+pressAge*5.23);
    float lip=1.-smoothstep(.913,1.,abs(uv.x*2.-1.));
    vec4 tex=texture2D(map,vec2(uv.x+off,uv.y+.0272*sin(pressAge*4.862+uv.x*29.1)));
    diffuseColor*=vec4(tex.rgb*1.34,tex.a*lip);
  `)
 }
 m.customProgramCacheKey=()=>'ship-wave-01'
 return (u,s,t,fx)=>{
  const w=u?.[i],d=wetTime(u,i,t)
  const on=d>-.186&&d<tide.stay+.076&&s>gate.s-183&&s<gate.s+47
  sheet.visible=on
  if(!on)return
  const splash=w?.lift?t-w.lift.t:-9
  age.value=d
  const show=smooth(d,-.181,.051)*(1-smooth(d,tide.stay-.179,tide.stay+.073))
  grow.value=show*(1-.855*smooth(splash,-.028,.053)*(1-smooth(splash,.103,.362)))
  m.opacity=show*(fx?.98:.842)
 }
}
function spray(o){
 const N=218,R=rng(1464),obj=new T.Object3D()
 const g=new T.OctahedronGeometry(1,1)
 const m=basic(0xffffff,{transparent:true,opacity:.824,depthWrite:false,fog:false})
 const beads=new T.InstancedMesh(g,m,N)
 beads.visible=false;beads.frustumCulled=false;beads.instanceMatrix.setUsage(T.DynamicDrawUsage);beads.renderOrder=1
 o.scene.add(beads)
 const tones=[pearl,salt,gold,'#45eecd'].map(s=>new T.Color(s).multiplyScalar(1.28))
 const data=Array.from({length:N},(_,i)=>{
  beads.setColorAt(i,tones[i%2?i%3?0:2:i%5?1:3])
  return [i%2?1:-1,R(),R(),R(),R(),R(),R(),R()]
 })
 const p={}
 let n=0
 function bead(s,x,h,d,angle,w){
  if(n>=N||d<.0037)return
  o.t.sample(s,x,h,p)
  obj.position.set(p.x,p.y,p.z)
  obj.rotation.set(.176,p.heading,angle,'YXZ')
  obj.scale.set(d*w,d,d*.81)
  obj.updateMatrix();beads.setMatrixAt(n++,obj.matrix)
 }
 return (r,s,fx)=>{
  const u=r.works.bilge
  n=0
  if(u&&fx&&s>=4526&&s<5050)for(let i=0;i<=2;i++){
   const g=hatches[i],ahead=g.s-s
   if(ahead>151||ahead< -38)continue
   const young=i?wetTime(u,i-1,r.t):-16
   if(young>=0&&young<tide.stay&&ahead>-16){
    const a=smooth(young,-.028,.131)*(1-smooth(young,tide.stay-.22,tide.stay))
    for(let j=0;j<62;j++){
     const [k,z,l,p,q,b,c,h]=data[j]
     let t=z+young*(1.131+.67*c)
     t-=floor(t)
     const x=k*(l*.976+q*.081+t*t*.297),e=smooth(abs(x),.29,.97)
     const y=(.309+.531*e)*(1-t)+t*(1-t)*4*(.455+e*.64)*p+.067
     const d=.089*a*(.18+h)*sin(PI*t)**.585
     bead(g.s-.524+t*(1.23+b)+e*.673,g.x+g.r*x,y,d,-k*(.18+.839*t),.437+c*.462)
    }
   }
   const f=i?u[i-1]?.lift:u[0]
   if(!f)continue
   let time=r.t-f.t
   if(time>=0&&time<tide.linger+.243)for(let j=0;j<(i?146:86);j++){
    const [k,z,l,p,q,b,c,h]=data[j+65]
    const t=(time-.108*b)/(.423+.278*l)
    if(t<=0||t>=1)continue
    const spread=(.84+.872*h+t*(2.14+2.62*c))*(i?1:.847)
    let y=.063+(i?2.55:1.662)*(4*t*(1-t))*(.19+.935*p)
    const x=f.x+k*spread
    const d=.136*(.311+q)*sin(PI*t)**.611
    bead(g.s+z*3.232+t*(1.85+5.89*l),x,y,d,k*(t-.67)*1.234,.247+.55*b)
   }
  }
  beads.count=n;beads.visible=!!n
  if(n)beads.instanceMatrix.needsUpdate=true
 }
}
export function hatchWater(o){
 const map=leaf(waves,1024,384)
 const foam=[0,1].map(i=>curls(o,map,i)),vapor=spray(o)
 return (r,s,fx)=>{
  for(let animate of foam)animate(r.works.bilge,s,r.t,fx)
  vapor(r,s,fx)
 }
}
