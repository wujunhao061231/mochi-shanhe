import {ivory,honey,ink,cinnabar,washes,gold,sides} from './paper.js'
import {clamp,mix,smooth,mod} from '../data.js'
import {gap,scale} from './brushwork.js'
import {light,curl,glint,droplet} from './filaments.js'
import {tail} from './spirits.js'
const {PI,sin,cos,abs,min,max,sign}=Math
const flat=PI*.5,rose=[.987,.527,.721],plum=[.512,.178,.327],lotus=[1,.833,.713]
const copper=[.859,.409,.195],vermilion=[.689,.175,.106],ash=[.236,.156,.207]
const tau=PI*2
const follow={s:0,x:0,route:0}
// 狐火从路面聚拢。阵心没有直立图标，九条尾巴依次在判定两侧展开。
export function summonFox(p,m,t){
 const [night,wine,blush,pale,amber]=p.w
 const w=m.w+.628,l=m.len
 const phase=p.inkTail?.phase||0
 const f=smooth(t,0,.19),u=clamp(t/m.wait),b=smooth(t,m.wait-.141,m.wait+.036)
 const fade=1-smooth(t,m.wait+.035,m.life)
 const flare=.5+.5*sin(PI*u)
 p.ring(0,.11,0,w*(1.181-.19*u),l,.181,night,.823*f,flat,0,phase+u*1.611,6.14,0,28,true)
 p.ring(0,.137,0,w,l*.937,.064,rose,f*.914,flat,0,-phase-u*2.13,5.954,2,25,true)
 p.ring(0,.113,0,w*(.761-.116*u),l*.865,.038,honey,f*.836,flat,0,tau-u*6.1,5.844,2,28,true)
 for(let k of sides){
  p.curve(.281*k,.088,-l*.886,2.12*k,.121,-1.172,.473*k,.155,l*.866,.314,plum,.784*f,14,1,.01,.196)
  p.curve(.637*k,.154,-l*.801,2.389*k,.163,-.837,.02*k,.161,l*.837,.091,ivory,.79*f,12,1,.02,.053)
  const x=k*w*.902
  for(let j=0;j<(p.low?2:4);j++){
   const q=clamp((t-j*.047)/.421),h=.317+(1-(1-q)**3)*(.966+.262*j)
   const wave=sin(j*1.869+phase+5*t),z=-2.166+j*1.369
   const point=x+k*(.137+.25*j+.287*wave-.521*b)
   tail(p,x,.074,z,x+.911*k,.326,z+.711,x-k*.219,h*.974,z+.48,point,h*(.8+.23*wave)*fade+.233*b,z,.189+.058*flare,k,!!(j%2),true)
   if(!p.low){
    curl(p,point,h*.997*fade,z,.22,.117,k,.677,6.864,.032,amber,.66*q,12,12)
    for(let n=0;n<3;n++){
     const age=mod(t*1.487+phase*.5+n*.341+j*.427,1)
     droplet(p,x+k*(age*.561+.16*wave),.192+age*h,z-1.5*age,.034+age*.031,k*age, .068,n%2?rose:honey,f*fade*sin(PI*age))
    }
   }
  }
  p.curve(.17*k,.141,-1.146,1.028*k,.141,-.665,.614*k,.139,.114,.164,blush,.933*f,7,1,.047,.714)
  p.oval(k*.611,.16,-.327,.117,.074,honey,f,.23*k,flat,2,6)
 }
 tail(p,0,.07,2.02,-.556,.117,3.22,.517,.344,4.69,0,.418*flare,5.48,.211,1,true,true)
}
function place(p,r,a,b,u,k,fox,t){
 const delta=gap(r,a,b)
 follow.s=a.s+delta*u
 follow.route=a.route
 const arch=sin(PI*u),f=cos(6.433*u-6.513*t)
 const side=k*(fox?1.46:1.21)
 const x=mix(a.x,b.x,u)+side*(1+.391*arch+.219*arch*f)
 const row=r.map.sample(follow.s,0,0,p.frame,a.route)
 if(row.gap&&!a.folio&&!b.folio)return false
 follow.x=clamp(x,.24-row.left,row.rightEdge-.24)
 p.at(r.map,follow,fox?56:33)
 return .081+mix(a.h,b.h,u)+arch*(.153+.08*f)+.173*(1-u)
}
function string(p,r,a,b,m,f,t,fox,low){
 const n=low?12:min(47,12+Math.ceil(abs(gap(r,a,b))*.46))
 const k0=fox?1:m.side
 const dye=fox?rose:washes[m.tint][2],rim=fox?lotus:washes[m.tint][5]
 for(let k of sides){
  for(let j=0;j<(low?1:2);j++){
   let first=true
   for(let i=0;i<=n;i++){
    const u=i/n,h=place(p,r,a,b,u,k,fox,t)
    if(h===false){first=true;continue}
    const pulse=mod((fox?u:-u)+t*1.21+.131*k,1)
    const gain=smooth(pulse,.357,.774)*(1-smooth(pulse,.898,1))
    const s=f*(.246+.417*gain)*sin(PI*(.088+.824*u))
    const size=j?.013+.019*gain:.062+gain*.086
    p.edge(j?k*.059:0,h+.027*j,0,size,0,0,j?rim:k*k0>0?dye:fox?plum:ash,(j?1.38:1)*s,u*7.68,j?2:12,first)
    first=false
   }
  }
  if(low)continue
  for(let j=0;j<7;j++){
   const z=mod(t*(fox?1.471:1.347)+j*.159+k*.132,1)
   const u=1-z,h=place(p,r,a,b,u,k,fox,t)
   if(h===false)continue
   const s=sin(PI*z),x=.151*sin(t*12.27+j*4.741),w=.047+.037*s
   p.oval(x,h+.251*s,0,w,w*1.37,j%2?rim:honey,.973*s*f,z*k,.13,13,5)
   if(j%3===1)glint(p,x,h+.266*s,0,w*2.73,honey,f*s,z*PI)
  }
 }
}
function bound(p,a,b,t,low){
 const f=sin(.23+2.64*t/b.limit)
 const ss=1-smooth(abs(a.x-b.x),.36,2.81)
 for(let k of sides){
  const x=k*1.31,ph=k*.237+t*5.183,w=1.347+.264*f+.164*ss
  p.curve(.362*k,.144,-2.29,w*1.55*k,.077,-2.972,x+k*.18,.347,.381,.117,plum,f,14,1)
  p.curve(.881*k,.148,-2.33,w*1.4*k,.088,-2.771,x,.341,.031,.043,honey,f*.745,2,1)
  tail(p,x*.869,.113,-1.373,x+k*.876,.253,-1.862,x-k*.134,.441,-2.137,x+k*(.531+.144*sin(ph)),.582+ss*.31,-2.52,.186*ss+.051,k,true,true)
  if(!low){
   curl(p,x,.379,-2.215,.271,.159,k,ph,5.614,.059,rose,ss,12,16)
   for(let j=0;j<9;j++){
    const u=mod(t*1.342+j*.1237+k*.19,1)
    const w=sin(u*PI)
    p.oval(x+(.057+.411*w)*k,.199+.751*u,-1.152-u*1.583,.029,.067,j%3?lotus:plum,.896*w*f,k*.63,.17,13,4)
   }
  }
 }
}
// 皮影借来的色彩从对方的尾肩着墨，沿两根挑杆缩回到本车。支路分离即断开。
function puppets(p,r,a,b,m,hood,sparse){
 const age=b.age,passed=m.done?age-m.done:-1
 if(passed>.788||a.route!==m.route)return
 const t=r.actors[m.slot]
 if(!t||a.route!==t.route||abs(gap(r,a,t))>117)return
 const f=smooth(age,0,.203)*(1-smooth(passed,.01,m.cut?.189:.67))
 const dyes=washes[m.tint]
 if(!m.cut)string(p,r,a,t,m,f,age,false,sparse)
 const here=hood&&a===r.me
 p.at(r.map,a,33,a.h,.349*a.yaw,f)
 if(here)p.visor=1
 for(let k of sides){
  const s=passed<0?.19:smooth(passed,0,.283)
  const h=.741+.549*s
  const x=k*(1.524+.246*s)
  const z=-1.747-.726*s
  p.curve(x*.27,.517,z+.483,x*1.16,h*.649,z+.143,x,h,z,.163,dyes[2],.924,11)
  p.curve(x*.29,.548,z+.418,x*1.116,h*.723,z+.1,x,h-.021,z,.034,dyes[4],.879,2)
  p.oval(x,h,z,.141,.226,dyes[3],.834,k*.47,.041,7,9)
  if(!sparse){
   p.ring(x,h,z,.176,.217,.038,copper,.956,.081,.037,-k*age*5.4,5.91,2,18,true)
   glint(p,x,h,z,.398,gold,f*.887,k*age)
   for(let i=0;i<8;i++){
    const u=mod(i*.144+k*.173+age*1.62,1),y=sin(u*PI)
    const d=k*.56*y
    p.oval(x+d*.586,h+u*.611,z-u*1.325,.039,.086,i%2?vermilion:dyes[5],y*(.251+s*.674),-d*u,u*.9,13,5)
   }
  }
 }
}
export function castSpirits(p,r,hood,sparse,crowded){
 const t=r.map,me=r.me
 for(const a of r.actors){
  if(a.out||a.done||a.scatter)continue
  const q=a.foxBind,b=a.skill&&a.focus
  if(!q&&(!b||!b.paper))continue
  const d=gap(r,me,a)
  if(abs(d)>93)continue
  p.low=sparse||a!==me&&crowded||p.n>29011
  if(q){
   const source=r.actors[q.from]
   if(!source)continue
   if(source===me||a===me)string(p,r,a,source,q,smooth(q.age,0,.132),q.age,true,p.low)
   p.at(t,a,56,a.h,.253*a.yaw,.844)
   if(hood&&a===me)p.visor=1
   bound(p,a,q,q.age,p.low)
  }
  if(b?.paper&&(a===me||b.paper.slot===0||d>0&&d<39))puppets(p,r,a,b,b.paper,hood,p.low)
 }
}

