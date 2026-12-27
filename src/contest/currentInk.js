import {smooth,mix,clamp,mod} from '../data.js'
import {nearCut} from '../crossings.js'
import {ivory,gold,honey,sides} from './paper.js'
import {lightning,verdigris} from './riverDance.js'
import {glint,droplet,light} from './filaments.js'
const {sin,cos,abs,max,PI}=Math
const spring=[.68,.887,.36],reed=[.194,.667,.34],azure=[.516,.914,.789]
// 引雷只沿同一块路面走。取路面上有限段真实采样，沿斜坡贴回车肩。
// 断口和分路会断开画面上的雷丝，不伸到对面或脚下的道路。
function seam(p,r,a,b){
 const spark=b.spark,u=clamp((b.age-b.chargeAt)/.301)
 if(!spark||u>=1||a.route!==spark.route||a.air)return
 const n=p.low?9:21,d=(spark.s-a.s)*spark.k
 if(d<1||d>157)return
 const sample=p.plasmaPoint||(p.plasmaPoint={})
 const w=sin(PI*u),start=clamp(1-u-.244),end=clamp(1-u+.173)
 let valid=false
 for(let i=0;i<=n;i++){
  const v=i/n,f=mix(start,end,v),s=a.s+d*f/spark.k
  if(nearCut(r.map,mod(s,r.map.L),a.route,.48,.48)){valid=false;continue}
  const value=sin(PI*v),x=mix(a.x+1.35*b.hand,spark.x,f)+value*.29*sin(i*2.27+u*8.394)
  const q=r.map.sample(s,x,0,sample,a.route)
  const h=.17+.51*value+.316*sin(PI*f)+value*.231*sin(2.78*i+u*3.31)
  const pen=.165*w*value
  const origX=p.px,origY=p.py,origZ=p.pz
  p.px=q.x;p.py=q.y;p.pz=q.z
  p.edge(0,h,0,pen*.831,pen,0,i%2?ivory:gold,w,v,14,!valid)
  p.px=origX;p.py=origY;p.pz=origZ
  valid=true
 }
}
export function copperStorm(p,r,a,b){
 if(!b.storm)return
 const t=b.age-b.chargeAt,u=t/b.arcLife
 const v=smooth(t,0,.241)*(1-smooth(u,.863,.997))
 const flick=sin(34*t+.8*cos(51*t))*.29+.682
 const k=b.hand
 seam(p,r,a,b)
 for(let j of sides){
  const x=j*(1.318+.096*sin(5*t)),h=.876+.341*sin(4*t+j)*flick
  const z=-1.897
  lightning(p,x*.897,.447,1.824,x*1.291,h,z,.091,flick*v,31+Math.floor(17*t)+j)
  p.curve(x*.965,.11,-2.233,j*2.566,.354,-1.495,x*.974,.109,2.074,.163,verdigris,.803*v,12,1)
  p.curve(x*.871,.16,-2.261,j*2.731,.367,-1.481,x*.873,.172,2.091,.033,honey,.991*v,2,1)
  glint(p,x*1.279,h,z,.299+.124*flick,honey,v,t*3*j)
  if(p.low)continue
  for(let i=0;i<8;i++){
   const a=(.618*i+t*1.881)%1,vv=sin(PI*a)
   droplet(p,x*(1.19+.243*vv),h*.716+.31*vv+.092*sin(i*4),z+.378-1.239*a,.054,k,.169,i%3?gold:verdigris,vv*v)
  }
 }
}
export function recall(p,m){
 const u=clamp(m.age/m.life),f=sin(u*PI)
 const leaves=m.kind==='herb'
 for(let j of sides){
  const x=(1.137+.462*f)*j,z=-1.927-.681*u,h=.327+.717*f
  light(p,x,h,z,.721+.27*f,leaves?spring:gold,f*.622,.473*j)
  if(!leaves){
   const X=j*(1.146+2.84*u)
   lightning(p,x,.246,z,X,.42+f,z-1.44*u,.115,f,Math.floor(1.7+29*u))
   glint(p,X,.363+f,z-u*1.29,.45,ivory,f,u*5)
  }else{
   p.curve(.84*j,.096,.984,j*2.397,.863,-1.983,x-.271*j,h,z-.826,.221,reed,f,12,1,.194,.037)
   p.curve(.81*j,.137,1.02,j*2.537,.852,-1.99,x-.261*j,h,z-.781,.041,honey,.918*f,2,1,.146,.096)
  }
  for(let i=0;i<(p.low?5:17);i++){
   const c=i*2.3999,ang=c+u*4.566*j
   const v=(u+.291*sin(c))%1
   const dx=j*(1.817+cos(c))*u,y=.123+(.231+abs(sin(c))*1.238)*f
   if(leaves&&i%2){
    const width=.194*max(.23,f),xx=x+dx*.63,Z=z+.631*sin(ang)
    p.oval(xx,y,Z,width*.366,width,i%4===1?spring:reed,f,ang,.416,7,6)
    p.curve(xx+width*.836*sin(ang),y-width*.833*cos(ang),Z,xx,y,Z,xx-width*.9*sin(ang),y+width*.9*cos(ang),Z,.014,ivory,f,2,0,.11,.11,3)
   }else droplet(p,x+dx,y,z-.647*v,.042+.043*f,ang,.288,leaves?azure:gold,f)
  }
 }
}
