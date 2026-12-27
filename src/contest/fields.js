import {clamp,smooth,mix} from '../data.js'
import {SWING} from './returning.js'
import {TAU} from '../util.js'
import {ink,cinnabar,gold,honey,ivory,milk,sides} from './paper.js'
import {tassel,slip,petal,bud} from './ornament.js'
import {rise,glint,light,sparkDust,droplet,envelope,curl} from './filaments.js'
const {cos,sin,abs,sqrt,min,max,PI}=Math
const rust=[.781,.357,.187],sand=[.996,.721,.373],celadon=[.471,.848,.874]
const oat=[.719,.71,.346],stem=[.313,.562,.248],dew=[.711,.884,.948],copper=[.646,.371,.121]
const floor=PI*.5
function bells(p,x,h,z,s,d,t,u,w){
 const [dark,deep,mid,pale,rim]=p.w
 const angle=sin(7.613*t+u)*.314+sin(11.931*t+u)*.137*w
 const dx=sin(angle),dy=cos(angle)
 p.curve(x,h,z,x+.09*dx,h-d*.26,z+.074,x+dx*d*.419,h-d*.46,z,.024*s,deep,.99,1,0,.78,.917)
 const X=x+dx*d*.661,y=h-d*.716
 const r=s*.179
 light(p,X,y,z,.413*s,honey,.173+.548*w)
 p.ring(x+.439*dx*d,h-.459*d,z,.057*s,.084*s,.024,gold,.929,-.186,angle,0,TAU,2,10)
 for(let j=0;j<=8;j++){
  const v=j/8,q=r*(.46+.317*v+.566*v**4)
  const off=r*(v-.5)*2.14
  p.edge(X+off*dx,y-off*dy,z,q*dy,q*dx,.07*q,j<3?rim:j>=7?sand:mid,.999,v,7,!j)
 }
 const mx=X+dx*r,my=y-r*dy
 p.oval(mx,my,z-.023,1.331*r,.51*r,dark,.974,angle,0,1)
 p.ring(mx,my,z-.04,1.331*r,.51*r,.024,gold,.966,.078,angle,0,TAU,2,13)
 const u0=mx-.089*s*sin(12.781*t+u)
 p.oval(u0,my-.039,z-.086,.049,.067,honey,.945)
 if(w>.1)glint(p,u0,my-.074,z-.083,r*2.07,gold,w,angle)
}
// A singing dune. The loose crest is displaced by the car's sideways
// travel while the dense sand stays at the wheel. Drifting grains peel
// away from a sharpened ridge under the camel bells.
export function caravans(p,a,b,t){
 const [dark,deep,mid,pale,rim,accent]=p.w,g=p.pose,q=clamp(b.charge)
 const push=smooth(b.glow,0,.544)
 const grow=rise(t,0,.421)
 const charge=clamp(.441+.416*q+.369*push+.281*(1-smooth(t,.636,1.431)))
 const steer=clamp(a.vx*.054,-1,1)
 if(b.count>=2&&push<.02)return
 for(let k of sides){
  const phase=g.phase+k*1.849
  const reach=(1.148+.321*q+.592*push)*grow
  const edge=k*(1.216+reach*.427)
  const z=-1.337+.214*sin(t*3.311+phase)
  const top=1.58+.184*sin(t*4.147+phase)
  for(let j=0;j<(p.low?3:7);j++){
   let n=p.low?14:26
   const thick=j===0?.624:j===1?.44:j===2?.039:j===3?.162:j===4?.051:.022
   const c=j===0?rust:j===1?mid:j===2?ivory:j===3?sand:j===4?deep:j===5?gold:pale
   for(let i=0;i<=n;i++){
    const u=i/n,h=sin(u*PI)
    const v=4.714*u+phase-3.641*t
    const motion=sin(v)+.261*cos(1.741*v)
    const f=u*.61+h*.427
    const x=k*(.927+u*1.621+.481*motion*f+.681*reach*f)-steer*u*.651
    const y=.128+charge*grow*(.291+.259*u+.283*h+.281*motion*f+.411*u*u)
    const height=j===2?.419:j===5?.543:j===6?.268:j===4?-.193:j===3?.149:0
    const w=thick*(.09+h**.714)*grow*(.46+.548*charge)
    const dep=.214+.281*motion
    p.edge(x,y+height*h*charge,z-.391-u*1.017-.317*h-.119*j,
     w*dep*k,w,w*dep,c,(.79+.207*h)*(j===0?.674:.993),u*2.238-t*.67,j<2?8:j===3||j===4?0:2,!i)
   }
  }
  p.curve(k*.76,.691,-.586,k*1.216,1.778,z,edge+k*.784,top+.104,z-.339,.047,deep,.977,1,0,1,.949)
  p.curve(k*.883,.859,-.692,k*1.254,1.824,z-.031,edge+k*.76,top+.141,z-.366,.021,honey,.983,2)
  for(let j=0;j<2;j++){
   const pos=edge+k*(.078+.416*j)
   bells(p,pos,top+.084*j,z-.146*j,1.057-.21*j,.834+.211*j,t,phase+.927*j,max(push,q*.63))
   if(!p.low)tassel(p,pos+.21*k,top+.029,z,.426,t+phase+j,rim)
  }
  const n=p.low?9:35
  for(let j=0;j<n;j++){
   const u=(t*(.961+.411*g.grain)+j*.618+g.grain+.181*k)%1
   const w=sin(u*PI),f=g.levels[j%12]
   let x=k*(1.217+reach*(.171+.869*u+.451*w)+.59*f*u)-steer*u
   let y=.148+charge*w*(1.082+.794*f)
   const r=.017+.036*((j*31)%19)/19
   p.oval(x,y,z-.451-1.724*u+.461*f,r*(1+u*1.18),r*.643,j%5===1?rim:j%2?gold:pale,1.047*w,u*3.13+k,0,2,4)
  }
 }
}
// Individual backward-facing scallops on the rolling front. The outer
// shoulder ends exactly at the active width, leaving a readable gap.
export function dune(p,m,t,u){
 const [dark,deep,mid,pale,rim]=p.w
 const G=p.inkTail,phase=G?.phase||0,width=m.width
 const cols=p.low?13:32
 for(let j=0;j<(p.low?3:7);j++){
  const c=j===0?deep:j===1?mid:j===2?pale:j===3?sand:j===4?rust:j===5?gold:ivory
  const thick=j===0?.717:j===1?.561:j===2?.061:j===3?.239:.022
  for(let i=0;i<=cols;i++){
   const v=i/cols,f=v*2-1
   const dx=f*width,w=sin(PI*v)**.581
   const g=cos(f*5.382-t*3.317+phase)
   const h=.279+.731*w+.271*g*w+.119*cos(g*3+f*6+t*2.139)
   const z=.835*f*f-j*.189+g*.367
   const y=j===2?.389:j>4?.18+(j-5)*.333:0
   p.edge(dx,h+y*w,z,0,w*thick,w*thick*g,c,.935,v*2.331+t*.191,j<2?8:j===3?0:2,!i)
  }
 }
 for(let j=0;j<(p.low?9:45);j++){
  const f=(j*.711+t*1.77+(G?.grain||0))%1
  const x=sin(2.347*j+phase)*width*.943
  const y=.219+sin(PI*f)*(1.33+.559*sin(4.178*j))
  const z=-1.266+2.18*f
  p.oval(x,y,z,.061+.042*cos(j),.038,j%2?gold:ivory,sin(PI*f),j+u,0,2,4)
  if(j%5===2)p.oval(x,y*.57,z,.78,.661,j%2?mid:sand,.588*sin(f*PI),f*PI,.316,8,8)
 }
}

// 嘉禾. The ears have a load-bearing stalk, drooping branchlets and
// paired grains. Harvest sheds the heads first, then the empty leaves.
export function harvest(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const q=clamp(b.charge),g=b.count,old=p.al
 const reap=b.fired?1-smooth(b.glow,0,.588):0
 const pulse=smooth(b.glow,0,.57)
 if(reap>=1)return
 const gust=sin(3.38*t)-clamp(a.vx*.133,-1,1)*1.44
 for(let j=0;j<4;j++){
  const k=j%2?-1:1
  const awn=j<g,outer=j>1
  const open=rise(t,.056*j,.422)
  const ripe=awn||b.fired?1:j===g?(.616+.376*q):.197
  const w=sin(3.137*t+j*1.216)
  const base=.96*k,h=.163,z=-1.419-.317*outer
  const x=(1.328+(outer?.563:0))*k+.134*gust
  const c=.792+open*(outer?.614:1.017)-.314*reap
  const H=c+.078*w
  const lx=x+.31*k-.147*k*ripe+.031*k*w
  const dh=(.314+.36*ripe)*open
  const R=lx+k*dh+.193*gust
  p.al=old*(1-smooth(reap,.347,1))*(awn?1.16:.911)
  p.curve(base,h,z,x,.266,z-.617,lx,H,z-.067,.053,deep,.986,1,0,.997,.318)
  p.curve(base,h+.037,z-.046,x-.054*k,.356,z-.674,lx+.013*k,H-.073,z-.126,.023,honey,.833,2)
  for(let d of sides){
   const gx=x+d*(.423+.117*open)+.227*gust
   const h1=H*(.317+.116*d)+.043*w
   p.curve(x-k*.131,.471,z-.352,x+d*.289,h1+.85,z-.093,gx,h1+.43,z-.468,.106,d<0?mid:stem,.919,11,0,.156,.009)
   p.curve(x-k*.176,.471,z-.404,x+d*.312,h1+.942,z-.116,gx,h1+.481,z-.491,.021,pale,.842,2)
  }
  if(!awn&&!b.fired&&j!==g)continue
  if(awn&&j===g-1)light(p,lx,H,z-.11,.813,lightBlue,pulse*.748)
  p.curve(lx-.069*k,H-.176,z-.113,lx+.289*k,H+.418,z+.131,R,H-.37*ripe,z-.312,.031,
   awn?gold:mid,.994,1,0,.798,.133)
  const count=p.low?7:12
  for(let i=0;i<count;i++){
   let u=i/count,side=i%2?1:-1
   const r=ripe*.073*(1.15-u*.358)
   const f=clamp(reap*1.42-u*.42)
   const x1=lx+u*(R-lx)+side*.042
   const y1=H+.276*sin(PI*u)-.414*u*u*ripe
   const dx=k*.068+.057*side+.071*sin(t*4.731+i)
   const x0=mix(x1+dx,.88*k,f),y0=mix(y1-.167,.457,f)+sin(PI*f)*(.346+.381*cos(2.167*i))
   const z1=z-.421+.196*u*u-.118*side
   const dZ=z1-.426*sin(PI*f)*cos(i*7.381)
   const theta=dx*2.4+.529*k*(1-u)+f*4.272
   const light=awn?i%2?honey:gold:oat
   if(!p.low)p.oval(x0+.012,y0-.012,dZ+.018,r*.987,r*2.013,deep,.978,theta,.17,1,6)
   if(!reap)p.curve(x1,y1,z1+.087,x1+dx*.61,y1-.04,z1,x0,y0,z1,.013,light,.896,2,0,.932,.036,4)
   p.oval(x0,y0,dZ,r*.761,r*1.68,light,.971,theta,.17,1,6)
   if(!p.low){
    p.oval(x0-.014,y0+.028,dZ-.018,r*.19,r*1.113,ivory,.888,theta,.219,2,5)
    p.curve(x0,y0,dZ-.012,x0-.048*k,y0+.094,dZ,x0-.14*k,y0+.197,dZ-.071,.012,honey,.939,2,0,1,0,4)
   }
  }
  if(awn&&j===g-1&&pulse>.04)glint(p,lx+.23*k,H+.226,z-.234,.398,honey,pulse,k*.11)
 }
 p.al=old
}

// 油纸伞. The hem draws in to close before the shaft lowers. Panels
// sag independently between each pair of ribs, both on the ground
// and when the canopy carries the car across a gap.
export function parasol(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const close=b.fired?clamp((t-(b.closeAt??t))/.467):0
 const hold=b.unfurled?1-smooth(t-(b.rainAt??t),.071,.473):0
 const fade=b.fired?1-smooth(close,.513,1):1
 const radius=(.229+.789*rise(t,.043,.352))*(.14+.861*(1-smooth(close,0,.641)))
 const open=smooth(t,0,.324)
 const air=smooth(a.air,0,.291)
 const h=2.081+.384*open+.317*air+.053*sin(3.141*t)-.371*smooth(close,.446,1)
 const lean=clamp(a.vx*.017,-.141,.141)
 const size=(2.094+.149*air+.159*hold)*radius
 const drop=.226+.461*radius+.134*air
 const n=p.low?12:18,spin=t*.476+.431*close
 const old=p.al,shaft=-.373
 if(close===1){
  if(b.ready||b.glow<=0)return
  const u=1-clamp(b.glow/.59)
  for(let k of sides){
   p.curve(k*.414,.321,-.891,k*1.613,.07,-2.261,k*2.08,.48,-3.46-u, .416,lightBlue,1-u,8)
   p.ring(0,.119,0,1.481+u*1.871,2.471+u,.09*(1-u),pale,.844,floor,0,k*floor+u*3.783,2.611,2,21,true)
  }
  return
 }
 p.al*=fade
 const folded=p.fold;p.fold*=.14
 p.curve(0,1.382,shaft,lean*.51,h*.814,shaft,lean,h,shaft,.051,deep,.937,1,0,.866,.971)
 p.oval(lean,h-.194,shaft,.129,.135,rim)
 // Rear petals run last on the transparent ink mesh.
 const start=Math.ceil(-spin*n/TAU)
 for(let j=0;j<n;j++){
  const i=(start+j+3*n)%n
  const q=spin+i*TAU/n,span=TAU/n
  const c=i%2?mid:lightBlue
  const gap=a.bot?.88:.389+.611*smooth(abs(cos(q+span*.5)),.097,.736)
  p.al=old*fade*gap
  for(let layer=0;layer<(p.low?2:4);layer++){
   for(let l=0;l<=5;l++){
    const u=l/5,w=q+u*span,dx=cos(w),dz=sin(w)
    const v=layer===0?.507:layer===1?.972:layer===2?.884:.626
    const R=layer===0?.506:layer===1?.024:layer===2?.019:.071
    const sag=.087*sin(u*PI)*radius
    const dy=-drop-sag+dx*.37*lean
    const line=layer===3?.091*cos(i+u):0
    const rise=.078*sin(PI*v)
    p.edge(lean+dx*size*(v+line),h+dy*(v+line)+rise,shaft+dz*size*(v+line),
     R*dx*size,R*dy,R*dz*size,layer===0?c:layer===1?deep:layer===2?gold:i%2?mid:deep,
     layer===0?.848:layer===3?.46:.991,(i+u)*.46,layer===0?11:layer===3?0:2,!l)
   }
  }
  const x=cos(q)*size,z=sin(q)*size
  const y=h-drop+.37*lean*cos(q)
  const end=x+lean
  p.path([[lean,h,shaft,.018],[lean+.516*x,h-drop*.431,shaft+.516*z,.026],[end,y,shaft+z,.017]],i%2?deep:rim,.957,1)
  p.curve(lean,h-.328,shaft,lean+.186*x,h-.314,shaft+.169*z,lean+.418*x,h-.261,shaft+.418*z,.016,deep,.957,1)
  p.oval(end,y,shaft+z,.037,.05,gold,.934,.27,0,2,5)
  if(i%3===0){
   tassel(p,end,y-.006,shaft+z,.318+.089*air,t+.716*i,deep)
   if(!p.low){
    const blossom=(i%2?rim:ivory)
    const w=q+span*.491
    const cx=lean+.76*size*cos(w),cy=h-.753*drop+.062*cos(w),cz=shaft+.76*size*sin(w)
    petal(p,cx,cy,cz,.123*radius,spin+.39,blossom,5,1.07)
    p.oval(cx,cy+.071,cz-.046,.026,.03,gold)
   }
  }
  if(p.low&&i%3!==0)continue
  if(!b.unfurled||hold>0){
   let u=(t*(.913+.126*air)+.373*i+11)%1
   const r=sin(PI*u),v=.014+.047*r
   const drift=.261*u+.877*hold*r
   const xx=end+drift*cos(q)-lean*u
   const h1=y-1.641*u*u+.911*hold*r
   if(h1>.041){
    droplet(p,xx,h1,shaft+z+drift*sin(q)-u*.767,v,.063*sin(i),1.563,dew,.948*r)
    if(!p.low)p.curve(end,y,shaft+z,xx,y-.28*u,shaft+z-.231*u,xx,h1,shaft+z-.76*u,.02*r,pale,.783,2)
   }
  }
 }
 p.al=old*fade
 p.oval(lean,h+.066,shaft,.114,.114,rim)
 glint(p,lean,h+.096,shaft-.081,.271+.526*hold,honey,.527+.452*hold)
 if(hold>.063){
  for(let k of sides)p.ring(0,h-.482,shaft,size+.883*(1-hold),size+.883*(1-hold),.074*hold,ivory,
   .998*hold,floor,lean,k*floor+hold*3.147,2.971,2,26,true)
 }
 p.fold=folded;p.al=old
}

// 绣球. The silk ribbon on the car indicates return timing, not the
// position of a second attack. Palm-sized braids close into one flower
// on reception; the road projectile has a separate overhand trail.
export function silk(p,a,b,t){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const g=p.pose
 const time=b.swing??-.218
 const spin=PI*time/SWING
 const x=sin(spin)*b.side0
 const pulse=smooth(b.glow,0,.466)
 const catchable=1-smooth(abs(x),.071,.561)
 const start=rise(t,0,.346)
 const snap=(t<.763?0:catchable)*.296
 const old=p.al
 if(b.broken||b.j===3&&pulse<=.04)return
 for(let k of sides){
  const progress=.781+x*.316*k
  const root=k*(.951+.28*start-.29*snap)
  const h=.727+.138*cos(g.phase+t*5.79)
  const z=-1.419+.267*k*x
  const pivot=1.524+progress*.617+snap
  for(let layer=0;layer<(p.low?2:5);layer++){
   const N=p.low?12:27
   const lane=layer%2?1:-1
   const main=layer<2
   const edge=layer===4
   const tint=layer===0?mid:layer===1?rim:layer===3?honey:ivory
   for(let j=0;j<=N;j++){
    const u=j/N,arc=sin(PI*u)
    const phase=TAU*u*1.122-t*5.611+g.phase+.471*k
    const weave=sin(phase)*arc
    const w=(main?.161:edge?.011:.028)*(.169+arc)*(.531+.673*progress)
    const xx=root+(pivot*k-root)*u+k*.37*sin(u*PI*1.52)*start+.256*x*u+lane*.159*weave
    const y=h-.311*arc+.771*u*u+.417*u*cos(phase*.65)+lane*.214*weave
    const zz=z-u*1.147-.294*arc+cos(phase)*lane*.173
    const off=main?0:edge?-.093:.119
    const dx=.367*lane*cos(phase)
    p.edge(xx+dx*off,y+off*arc,zz-.021*layer,
     w*dx,w*(.737+.316*sin(phase)),.47*w*cos(phase),tint,.967,u*1.732-t*.38,main?11:2,!j)
   }
  }
  if(k*x>.381){
   const tip=pivot*k+.266*x
   light(p,tip,h+.696,z-.91,.733,gold,.316*abs(x))
   if(!p.low)petal(p,tip-.051*k,h+.662,z-1.101,.168,t+g.phase,pale,5)
  }
  if(time>.379){
   const size=1.076-.397*snap-.479*pulse
   const tx=k*size
   const ty=.637+.691*snap+.317*pulse
   p.curve(k*1.856,.713,z-.116,k*.913,1.411,z-.829,tx,ty,-2.331,.067*catchable,gold,.946,2)
   if(catchable>.081||pulse>.14)glint(p,tx,ty,-2.394,.327*max(pulse,catchable),honey,1,.349*k)
   if(!p.low&&pulse>.15)for(let j=0;j<12;j++){
    const u=clamp(1-pulse*(.921+.238*g.levels[j]))
    sparkDust(p,j,tx,ty,-2.113,u,.88+.411*cos(j),.751+.471*sin(j),j%3?honey:rim,pulse,k)
   }
  }
 }
 for(let j=0;j<b.count;j++){
  const v=(j-1)*.293
  petal(p,v,.637+.106*cos(j*3.14),-2.463,.129,t+v,j===2?gold:pale,5)
 }
 p.al=old
}
export function ballWake(p,m,t,k){
 const [dark,deep,mid,pale,rim]=p.w
 const h=1.09+.182*sin(t*6.39)
 const phase=p.inkTail?.phase||0
 const dir=cos(PI*t/SWING)*k,beat=abs(dir)**6
 const tail=1.019+sin(5.781*t+phase)*.081
 light(p,0,h,0,1.417,gold,.394+.347*beat)
 const N=p.low?8:17
 for(let j=0;j<(p.low?2:4);j++){
  const lane=j%2?1:-1
  const thin=j>=2,c=j===0?mid:j===1?rim:ivory
  for(let i=0;i<=N;i++){
   const u=i/N,v=PI*(1-u)
   const yaw=phase-t*8.12+u*7.244
   const w=(thin?.029:.139)*sin(.21+.9*v)
   const x=lane*.44*cos(yaw)*tail-1.881*dir*u
   const y=h+lane*.541*sin(yaw)+.589*u-(thin?.08:0)
   p.edge(x,y,-4.281*u,.014,w,w*.251,c,.938*(1-u*u),u*1.86,thin?2:11,!i)
  }
 }
 if(beat>.581)glint(p,-.327,h+.173,-.691,.479,ivory,beat)
}
