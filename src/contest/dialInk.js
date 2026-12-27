import {smooth,clamp} from '../data.js'
import {ivory,ink,honey,gold,sides} from './paper.js'
import {glint,droplet,light} from './filaments.js'
import {CLOCK} from './hours.js'
const {cos,sin,PI,min,abs}=Math
const flat=PI*.5,full=PI*2
const blue=[.17,.413,.422],dusk=[.083,.147,.236],water=[.473,.927,.896],amber=[.997,.622,.241]
// 一层青影贴地走，十二道描金刻线从车外肩依次露出。挪出暗区会牵长一边的弧。
export function eclipse(p,a){
 const q=a.eclipse,t=q.age,u=clamp(t/q.span)
 const offset=clamp(q.x-a.x,-1.847,1.847),strength=.45+.55*smooth(t,0,.184)
 const y=.084,r=2.623,l=3.264,n=p.low?22:43
 const phase=q.side*(u*.35-.184)
 p.ring(offset,y,0,r*.697,l*.694,.859,dusk,.678*strength,flat,0,phase,full,14,n)
 p.ring(offset,y+.016,0,r,l,.154,ink,.947,flat,0,phase,full,0,n,true)
 p.ring(offset,y+.052,0,r-.008,l+.04,.053,water,.877,flat,0,phase,full,2,n)
 const gap=full*(1-u)
 p.ring(offset,.166,0,r+.11,l+.124,.102,gold,.917,flat,0,q.side>0?phase-gap:phase,gap,7,n,true)
 for(let i=0;i<12;i++){
  const w=phase+PI*i/6,c=cos(w),s=sin(w),major=i%3===0
  const x=offset+c*r,z=s*l,v=major?.503:.326
  p.path([[x-c*v,.133,z-s*v,.033],[x,.187,z,.073],[x+c*v*.511,.123,z+s*v*.511,.022]],
    major?ivory:honey,.962,6,1)
 }
 const theta=phase-gap*q.side,x=offset+(r+.013)*cos(theta),z=(l+.017)*sin(theta)
 glint(p,x,.231,z,.54,honey,.948,t*3)
 if(p.low)return
 for(let k of sides){
  const f=offset*.377+k*1.666
  p.curve(f,.097,2.313,k*3.029+offset,.351,-.438,k*1.729,.067,-3.218,.213,dusk,.907,14,1)
  p.curve(f,.174,1.911,k*2.893+offset,.446,-.418,k*1.617,.146,-3.119,.062,water,.923,2,1)
  for(let i=0;i<6;i++){
   const w=(.61797*i+t*1.714)%1,h=sin(w*PI)
   const x=k*(1.241+1.132*h)+offset*.743
   droplet(p,x,.136+.646*h*(1+.524*sin(i*1.416)),1.879-4.668*w,.041+.016*h,theta*.22,.216,i%2?blue:honey,.866*h)
  }
 }
}
// 铜漏的尾劲按实际剩余时间绘制。尾段变慢时，水滴逆着喷流回到两侧水盂。
export function waterTail(p,a,t){
 const flowing=a.surge<=CLOCK.slowEnd
 for(let k of sides){
  const x=k*1.257,y=.468,h=1+.173*sin(t*8.771+k)
  p.ring(x,y,-2.096,.365*h,.249*h,.068,water,.938,flat-.429,0,t*3,5.71,12,16,true)
  glint(p,x,y,-2.116,.28,honey,.847,t*2)
  if(!flowing)continue
  p.curve(x,y,-2.381,k*1.994,.272,-3.21,k*1.786,.198,-5.869,.198,blue,.913,14)
  p.curve(x,y+.046,-2.374,k*2.072,.326,-3.415,k*1.855,.181,-5.818,.08,ivory,.947,2)
  for(let j=0;j<(p.low?5:16);j++){
   const u=(t*(1.56+.316*cos(j*2.721))+j*.618034)%1
   const v=sin(PI*u)
   droplet(p,k*(1.21+.793*v+.138*sin(j*2.8)),.158+v*.518+.28*u,-5.79+3.537*u,.047+.041*v,k*.185,1.19,j%3?water:ivory,.95*v)
  }
 }
}
export function chimeRing(p,m){
 const u=clamp(m.age/m.life),f=sin(PI*u),turn=m.kind==='hour',k=m.side||1
 const rr=(turn?3.519-2.429*u:1.345+3.117*u)
 for(let i of sides){
  const col=i<0?water:turn?gold:amber
  const t=k*.447+i*(.017+u*1.911)
  p.ring(0,.211,0,rr,rr*1.131,.156,col,.991*f,flat,0,t,2.766,12,p.low?12:22,true)
  const x=i*(1.423+u*1.376),z=-2.271-u*.997
  light(p,x,.51+f*.329,z,.78,col,.764*f,i*.348)
  for(let j=0;j<(p.low?4:13);j++){
   const beta=j*2.399+.63*i,dx=cos(beta)*u,dy=sin(beta)*u,h=abs(cos(beta*.751))
   droplet(p,x+dx,.185+f*(.126+h*1.071),z+dy,.061+.044*h,beta,.298,j%2?col:honey,f)
  }
 }
}
