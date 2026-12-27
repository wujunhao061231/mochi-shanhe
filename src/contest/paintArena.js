// 落子和归剑都由实际生效时间驱动，以免低帧率下出现先受击、后落笔。
import {LIBERTY} from './boardGame.js'
import {smooth,clamp} from '../data.js'
import {ivory,gold,honey,ink,cinnabar,sides} from './paper.js'
import {droplet,glint,rise} from './filaments.js'
import {stone} from './scholar.js'
import {jian} from './jian.js'
const {sin,cos,abs,PI,min,max}=Math
const flat=PI/2,tau=2*PI
const pearl=[.693,.923,.843],coal=[.137,.113,.114]
const maple=[.621,.289,.098],sand=[.915,.738,.389],grass=[.321,.911,.661]
export function stones(p,m){
 const t=m.age,q=clamp(t/m.wait),x=m.liberty-m.x,r=m.w+.411,l=m.len-.336
 const phase=p.inkTail?.phase||0,side=m.side
 const f=rise(t,.002,.15),dust=1-smooth(t,m.wait+.087,m.life)
 const plate=r*(1.167-.162*q),w=smooth(q,.645,1)
 for(let j=-2;j<=2;j++){
  const a=plate*.5*j,b=l*.5*j
  const u=(j+2)*.062
  const edge=abs(j)===2,alpha=(edge?.923:.612)*rise(t,u,.194)
  const dye=j%2?maple:coal
  p.curve(-plate,.095,b,0,.155,b,plate,.095,b,edge?.077:.047,dye,alpha,7,1,.145,.916,5)
  p.curve(a,.088,-l,a,.147,0,a,.088,l,edge?.078:.047,dye,alpha,7,1,.142,.816,6)
  if(!p.low){
   p.curve(-plate,.145,b+.031,0,.175,b,plate,.14,b,.019,ivory,alpha,2,1,.117,1,4)
   p.curve(a-.035,.144,-l,a,.154,0,a,.135,l,.023,sand,alpha,2,1,.24,.936,5)
  }
 }
 for(let j=0;j<4;j++){
  const u=t-j*m.wait/3
  const t0=clamp((u+.239)/.239),flash=1-smooth(u,0,.327)
  const px=j<2?(j?1:-1)*r*.889:0,pz=j<2?0:(j===2?1:-1)*l*.752
  const rad=j===3?.831:.647,sign=j%2?1:-1
  p.ring(px,.123,pz,rad,rad,.062,sign>0?ivory:gold,(.4+.427*t0)*dust,flat,0,phase+j,q*tau+.028,2,16,true)
  if(t0<=0)continue
  const h=.218+(1-t0*t0)*(1.743+j*.313)
  const size=rad*rise(t0,0,.471)
  stone(p,px,h,pz,size,sign,flash,true)
  if(flash>.04&&u>0){
   p.ring(px,.149,pz,rad*(2.543-1.77*flash),rad*(2.57-1.69*flash),.074,sign<0?gold:ivory,flash,flat,.116,phase+u*4.216,5.79,2,21,true)
   if(!p.low){
    for(let n=0;n<9;n++){
     const a=n*2.41+phase,rj=sin(n*.789+j),k=(1-flash)*(1.24+.897*rj)
     droplet(p,px+cos(a)*k,.213+sin(PI*flash)*(.113+.619*abs(rj)),pz+sin(a)*k,.047+.022*rj,a,.119,n%2?gold:ink,flash)
    }
   }
  }
 }
 const seal=.077+.196*w
 p.ring(0,.144,0,r*.957,l*.814,seal,cinnabar,f*.89,flat,0,-phase+t*.894,6.186,0,31,true)
 // 活口在阵外。披金的断环与地上的空星同心，跟车读得到，前车也能看见。
 const run=sin(t*4.6),open=f*(1-smooth(t,m.wait+.273,m.life))
 const {x:rx,z:rz}=LIBERTY
 p.ring(x,.089,0,rx,rz,.258,coal,.836*open,flat,0,phase,6.214,0,25,true)
 p.ring(x,.133,0,rx,rz,.211,honey,open,flat,0,-t*2.77,5.814,2,23,true)
 p.ring(x,.136,0,rx*.778,rz*.781,.082,grass,.808*open,flat,0,t*2.241,5.516,12,21,true)
 for(let k of sides){
  p.curve(x+k*.927,.127,-1.274,x+k*1.23,.681+.143*run,-.432,x+.33*k,.131,1.336,.067,honey,.836*open,12)
  if(!p.low)glint(p,x+k*.894,.319+.147*run,-.281,.219,gold,open,k*t)
 }
}
// 锁线后剑阵落向先前的车辙。剑尖先至，剑格跟进，碎片沿着旧车道向两边散开。
export function swordCourt(p,m){
 const [dark,blue,mid,pale,edge]=p.w
 const t=m.age,u=clamp(t/m.wait),landed=clamp((t-m.wait)/.472)
 const phase=p.inkTail?.phase||0,pulse=sin(PI*landed),f=rise(t,0,.154)*(1-smooth(landed,.17,.997))
 const radius=m.w+.847,outer=1+.45*(1-u)
 const old=p.al
 for(let k of sides){
  p.ring(0,.112,0,radius*outer,m.len*(.894+.222*(1-u)),.127,blue,.917*f,flat,0,k*u*2.7+phase,5.563,14,27,true)
  p.curve(k*radius*1.209,.133,-m.len,k*radius*.96,.076,-2.31,k*radius,.141,m.len,.082,pearl,.976*f,12,1,.116,.051)
  p.curve(k*radius*.94,.151,-m.len*.974,k*radius*.731,.166,-1.213,k*radius,.169,m.len*.941,.034,gold,.967*f,2,1)
 }
 const n=p.low?5:9
 for(let i=0;i<n;i++){
  const q=i/(n-1),d=q*2-1,front=1-abs(d)
  const side=i%2?1:-1,theta=i*2.399+phase
  const start=.411-.288*q,ground=m.wait+.042*d
  const v=clamp((t-start)/(ground-start))
  if(t<start-.096)continue
  const falling=1-v*v*v
  const height=falling*(3.109+2.641*abs(d)+.897*cos(theta))
  const t0=clamp((t-ground)/.295)
  const tilt=side*(.117+.134*falling+.112*sin(theta))
  const scale=(.741+.263*front+.186*sin(theta))*(1-t0*.439)
  const x=side*(1.121+.416*cos(theta+u*1.213))*(1+falling*.616)
  const z=m.len*.864*d+falling*1.377
  const y=height+2.119*scale-.713*t0
  const alpha=smooth(t,start-.096,start+.049)*(1-smooth(t0,.133,1))
  p.al=old*alpha
  // 单个近景菱纹，外围青锋用双面薄刃。密集施法时仍然留下可读阵口。
  const thin=p.low||i!==4||p.n>26000
  jian(p,x,y,z,PI+tilt,.098*side,scale,.812,thin,t)
  p.curve(x,y+.089,z,x+.132*side,y+.677+.916*v,z+.317,x+.756*side,y+1.421+v*2.93,z+.466,.162,blue,.816,14)
  p.curve(x,y+.197,z,x+.226*side,y+1.378,z+.221,x+.529*side,y+1.513+v*2.17,z+.418,.041,honey,.847,2)
  if(t>=ground){
   glint(p,x,.219,z,.656,ivory,1-t0,.471*side)
   for(let j=0;j<(p.low?2:6);j++){
    const beta=theta+j*2.131,f=sin(t0*PI),k=t0*(.592+.923*abs(sin(beta)))
    droplet(p,x+cos(beta)*k,.243+f*(.396+.761*abs(cos(beta))),z+sin(beta)*k,.048,beta,.143,j%2?honey:pearl,f)
   }
  }
 }
 p.al=old
 if(landed>0){
  p.ring(0,.21,0,radius*(1+pulse),2.172+3.771*landed,.193,mid,1-landed,flat,0,phase,6.063,12,33,true)
  p.ring(0,.26,0,radius*(.913+pulse),2.221+3.71*landed,.052,gold,1-landed,flat,.06,-phase,6.138,2,27,true)
 }
}

