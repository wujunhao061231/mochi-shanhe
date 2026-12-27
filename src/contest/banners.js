import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {runner} from './silkStage.js'
const lilac=[.813,.651,.958],berry=[.717,.213,.312],blush=[.976,.614,.689],peach=[1,.768,.624]
const snow=[.843,.944,.986],leaf=[.273,.574,.429],orange=[.993,.367,.113]
export function whistler(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const age=t-(b.retract??-3),pulled=b.retract!=null,catching=b.fired&&b.count===2
 const flare=max(1-smooth(t,.132,.419),1-smooth(age,.042,.551),b.fired?smooth(b.glow,0,.411):0)
 if(b.fired&&flare<.027)return
 const phase=p.pose?.phase||0
 p.pose=null;p.fold=0
 for(let k of sides){
  const o=origin(p,a,k,.309,1.335,1.719)
  const theta=t*6.73+phase+.42*k,X=k*(1.811+.213*sin(theta)),Y=1.326+.313*cos(theta),Z=-1.677-.356*sin(theta*.804)
  const x=k*(1.69+.328*cos(theta)),y=.487-.268*sin(theta)
  const q=.141+.649*flare+.18*b.charge
  stroke(p,o.x,o.y,o.z,k*.977,1.381+.274*k*cos(theta),-2.336,X,Y,Z,.087,deep,lilac,.937,11)
  stroke(p,X,Y,Z,k*1.414,1.24,-2.315,x,y,-2.117,.082,mid,mint,.849,11)
  stroke(p,x,y,-2.117,k*.697,.396,-2.614,o.x,o.y,o.z,.064,rim,ivory,.673,10)
  const r=.26+.413*flare
  for(let j=0;j<3;j++){
   const radius=r*(.86+.329*j)
   p.ring(X,Y,Z+.113*j,radius,radius*.631,.071-j*.021,j===0?deep:j===1?lilac:mint,q,.521,.207*k,theta*(pulled?-1:1)+2.143*j,4.961,11,16,true)
  }
  if(catching)glint(p,o.x,o.y,o.z-.057,.572,ivory,q,.376*k)
  for(let i=0;i<(p.low?6:17);i++){
   const g=grain(232+k,i),u=cycle(t*1.271+g.i)
   const a=theta*2.79*k+g.th,f=(pulled?1-u:u)*r
   const dx=cos(a),dy=sin(a)
   mica(p,X+dx*f,Y+dy*f,Z-.381*u,.018+.036*g.w,-dy*2.971,dx*2.971,i%3?lilac:mint,glimmer(u)*q)
  }
 }
}
// Hollow cheeks with offset whistling ports, joined by the axle where
// the taut thread winds. Reversal changes the rotation, not the mask.
export function wheelHead(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,y=1.073+.246*sin(8.03*t),tilt=.418*sin(t*8.671)
 const th=t*15.314*(m.back?-1:1)
 const hue=m.back?mint:lilac
 p.path([[-.691,y-.211*tilt,0,.091],[.691,y+.211*tilt,0,.084]],pale,.992,6)
 for(let k of sides){
  const x=.487*k,Y=y+k*tilt*.397
  p.oval(x,Y,0,.348,.557,deep,.972,tilt,.202,11,13)
  p.ring(x,Y,-.267,.344,.553,.049,hue,.977,.137,tilt,0,tau,2,17)
  if(!p.low)p.ring(x,Y,-.296,.243,.419,.044,rim,.973,.137,tilt,th,5.117,10,17,true)
  for(let i=0;i<(p.low?3:6);i++){
   const a=th+i*PI/3
   const dx=.216*cos(a),dy=.337*sin(a)
   const u=x+dx*cos(tilt)-dy*sin(tilt),v=Y+dx*sin(tilt)+dy*cos(tilt)
   p.oval(u,v,-.303,.064,.097,i%2?milk:dark,.963,a,.154,1,6)
  }
  glint(p,x,Y,-.361,.249,gold,.984,th)
  p.ring(x,Y,.321,.659,.82,.09,mid,.881,.347,.33*k,th*k,4.72,14,14,true)
  p.ring(x,Y,.216,.729,.942,.037,hue,.966,.313,.264*k,-th*k,4.213,2,14,true)
 }
}
function tassels(p,x,y,z,k,t,g,power,h,dir=1){
 const [dark,deep,mid,pale,rim]=p.w
 const count=p.low?4:10
 for(let i=0;i<count;i++){
  const v=grain(86,i+k+1),w=(i+1)/count
  const twist=sin(t*8.361+i*.721+g)*.279
  const l=.728+.921*v.j+.439*power
  const X=x+l*k*(.267+.527*w+twist),Y=y+.926*(v.v-.331)+.627*twist,Z=z-l*(1.21+power*.139)*dir
  stroke(p,x,y,z,x+.116*k,y+.734*twist,z-.981*dir,X,Y,Z,.164-.102*w,
   i%3===0?deep:i%3===1?mid:orange,i%4===0?gold:null,h,i%2?11:14)
 }
}
export function redPlume(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const age=t-b.stamp,fling=1-smooth(age,.139,.887),ready=b.ready&&!b.fired
 const g=p.pose?.phase||0,k=-1
 if(b.fired&&fling<.021)return
 p.pose=null;p.fold=0
 const current=ready?.833+.16*sin(6.169*t):.332+.653*fling
 const q=emerge(age/.781),back=b.fired
 for(const s of sides){
  const h=origin(p,a,s,.857,1.114,2.149)
  const X=s*(1.387+.527*q),Y=.999+.157*sin(t*3.917+s)+.176*fling,Z=-1.236-.535*s*k
  stroke(p,h.x,h.y,h.z,s*.982,.174,-3.038,X,Y,Z,.211,mid,rim,current,11)
  if(fling>.112||ready){
   const d=back?-1:1
   tassels(p,X,Y,Z,s,t,g,current,current,d)
   p.path([[X-.356*s,Y+.034,Z+.527*d,.042],[X,Y,Z,.091],[X+.616*s,Y-.158,Z-1.761*d,.019]],pale,current,6)
   glint(p,X,Y,Z-.061,.389,ivory,current,.41*s)
  }
  if(s===k&&fling>.136&&!p.low){
   const x=s*(1.587+1.553*q),y=1.043+sin(PI*q)*.353
   light(p,x,y,Z,1.491,mid,fling*.461)
   runner(p,x,y,Z,s*(back?-1:1),1.124,t*9.314,true,deep,orange,fling)
   // Rider with a turned shoulder, flying cape and high spear.
   const u=y+.892,z=Z-.156
   p.path([[x,y+.084,z,.224],[x-.039*s,y+.513,z,.277],[x+.071*s,u-.094,z,.081]],dark,fling,14)
   p.oval(x+.092*s,u,z,.184,.229,deep,fling,.133,.073,6)
   p.path([[x+.33*s,u+.051,z-.043,.027],[x+.076*s,u+.123,z-.044,.06],[x-.233*s,u+.013,z-.044,.021]],gold,fling,2)
   p.oval(x+.204*s,u-.033,z-.049,.084,.108,pale,fling,.162,.053,6)
   stroke(p,x,u+.053,z,x-.236*s,u+.651,z,x-.791*s,u+.383,z-.083,.117,mid,gold,fling,14)
   stroke(p,x,y+.681,z,x-.774*s,y+.916,z,x-1.424*s,y+.265,z-.252,.273,mid,orange,fling,11)
   p.path([[x-.948*s,y+.426,z-.06,.039],[x+.438*s,y+.774,z-.056,.071],[x+1.372*s,u+.139,z-.074,.027]],gold,fling,2)
  }
  for(let j=0;j<(p.low?5:16);j++){
   const l=grain(109+s,j),f=cycle(t*(1.36+l.i*.421)+l.d+g),r=.016+.046*l.w
   mica(p,s*(1.066+1.684*f),.131+sin(PI*f)*(.533+1.049*l.i),-1.496-.519*l.sn-f*1.477,r,s*3.18,-3.79*f+.941,j%2?mid:orange,glimmer(f)*current,honey)
  }
 }
 if(ready||fling>.326&&back){
  const tail=p.socket(a,0,1.363,2.226)
  glint(p,tail.x,tail.y,tail.z,.581,honey,current,.131)
 }
}
export function thrust(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,k=m.side,y=1.373,g=p.inkTail?.phase||0
 const z=.714*k
 p.path([[0,y-.161,-3.62*k,.052],[0,y,z,.131],[0,y,2.19*k,.006]],rim,.994,11,1)
 for(let s of sides){
  p.path([[0,y,z,.021],[.231*s,y+.081,1.042*k,.217],[.151*s,y,1.63*k,.158],[0,y,2.541*k,.014]],s>0?milk:mid,.993,10,1)
  p.curve(s*.716,y-.689,-2.6*k,s*.867,y+.36,.736*k,0,y,2.381*k,.091,ivory,.858,14)
  tassels(p,.017*s,y,z,s,t,g,.613,.96,k)
 }
 glint(p,0,y,1.691*k,.733,honey,.998,.274*k)
}
export function blossom(p,x,y,z,R,theta,amp,open){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?6:13
 for(let j=0;j<n;j++){
  const a=theta+j*2.39996+open*.511,q=1-j/n,dx=cos(a),dy=sin(a)
  const r=R*(.187+.371*open)*q,h=R*(.132+q*.117)*(.37+.667*open)
  const c=j%4===0?berry:j%4===1?mid:j%4===2?blush:pale
  p.oval(x+dx*r,y+dy*r,z-.009*j,.46*R*(q+.366),h*1.34,c,amp,a,dy*.361+j*.061,11,p.low?5:9)
  vane(p,x+dx*r,y+dy*r,z-.012*j,h,.476*R*(q+.366),a,dy*.519+.143*j,c,peach,amp*.836,11,.828-q)
  if(!p.low&&q>.419)p.curve(x+dx*r,y+dy*r,z-.01*j,x+dx*.523*R-dy*h,y+dy*.524*R+dx*h,z-.027*j,x+dx*R,y+dy*R,z-.029*j,.016,pale,amp*.956,2,0,.647,.13,5)
 }
 glint(p,x,y,z-.237,.293*R,honey,amp,.091)
}
export function velvet(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const state=t-(b.bloomAt??-3),flower=1-smooth(state,.269,1.03),cut=1-smooth(t-(b.yieldAt??-3),.066,.469)
 const charge=b.charge,phase=p.pose?.phase||0
 p.pose=null;p.fold=0
 for(const k of sides){
  const socket=origin(p,a,k,.361,1.443,1.667)
  const x=k*(1.778+.197*flower-.097*cut),y=.711+.16*sin(3.17*t+k),z=-1.983-.133*k
  stroke(p,socket.x,socket.y,socket.z,k*.846,.03,z-.837,x,y,z,.078,leaf,peach,.971,11)
  stroke(p,x-.817*k,y-.294,z-.051,x+.451*k,y-.559,z,x+.671*k,y+.431,z,.034,leaf,gold,.932,11)
  for(let j=0;j<(p.low?3:6);j++){
   const u=j/6
   vane(p,x+k*(u-.417),y-.289+1.264*(u-.417)**2,z+.031,.096,.286,k*(u*2.17+.263+j%2*.881),.638*j,leaf,mint,.931,0,.687)
  }
  for(let j=0;j<3;j++){
   if(k!==(j===1?-1:1))continue
   const X=x+(j===2?.579:0),Y=y+(j===2?.754:.157)
   if(j===2)stroke(p,x,y,z,x+.359,y+.636,z,X,Y,z,.063,leaf,peach,.892,12)
   const opened=b.count>j,active=j===b.count-1&&flower
   const s=opened?active?emerge(state*2.87):1:charge*.32
   const rad=opened?.39+.107*s+.193*(active?flower:0):.171
   blossom(p,X,Y,z,rad,t*.327+j,.931,s)
  }
  for(let j=0;j<(p.low?4:14);j++){
   const l=grain(202+k,j),u=cycle(t*(.816+.719*l.l)+l.j+phase),q=.033+.041*l.d
   const X=k*(.714+1.931*u+.57*l.sn),Y=.121+(.93+l.l+.63*flower)*sin((u*.7+.3)*PI)
   vane(p,X,Y,z+.516-.721*u-.267*l.cs,q,q*1.684,l.th+u*5.717,u*6.32,j%2?pale:blush,peach,glimmer(u)*(.576+.421*flower),11,.991)
  }
 }
}
export function snowBell(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const dt=t-b.stamp,thaw=b.fired?1-smooth(dt,.148,.88):0
 const pulse=1-smooth(t-(b.yieldAt??-3),.083,.514)
 if(b.fired&&thaw<.018)return
 const wind=max(thaw,pulse),level=b.fired?b.stored:2-b.count
 const echo=b.fired?emerge(dt/.781):0
 p.pose=null;p.fold=0
 for(let k of sides){
  const h=origin(p,a,k,.934,1.916,-.954)
  const x=k*(1.681+.357*wind),y=.663+.197*wind,z=-1.397-.716*echo
  const width=.184+.094*level
  stroke(p,h.x,h.y,h.z,k*1.744,1.187,-.297,x,y,z,.104+.182*wind,pale,snow,.877,12)
  stroke(p,x,y,z,k*2.348,.938,z-.586,k*1.951,1.719+.273*wind,z-.727,width,mid,gold,.961,6)
  stroke(p,x,y-.196,z-.043,k*2.562,1.188,z-.615,k*1.608,1.948+.317*wind,z-.801,.111,pale,snow,.922,14)
  for(let i=0;i<2;i++){
   const charged=i<level,y=.27+.211*i
   const x0=k*(1.171+.297*i),x1=k*(2.41+.593*wind)
   stroke(p,x0,y,.361,x1,y*.181,-2.117,x1+.571*k,.711+wind*.711,-3.311,.228,charged?rim:deep,charged?honey:snow,.841,14)
   p.ring(x0,.117,z,.854+.177*i,1.491+i*.521,.087,charged?gold:snow,.831,flat,k*.067,t*.273+4.612*k,4.131,14,17,true)
   if(charged)glint(p,x0,y,z-.514,.25+wind*.17,gold,.961,k*.247)
  }
  for(let j=0;j<(p.low?9:36);j++){
   const u=grain(193+k,j),v=cycle(t*(1.177+u.l*.791)+u.d),f=sin(PI*v)
   const X=k*(1.041+(u.i+.327)*v*(1.717+wind)),Y=.11+f*(.211+u.j*(.907+wind)),Z=-.331-v*2.913+.798*u.sn
   const w=.021+u.l*.066
   if(j%6===0)shard(p,X,Y,Z,w*1.93,u.th+v*5,2*v,mint,milk,glimmer(v))
   else mica(p,X,Y,Z,w,1.84*k,.941-v*2.382,j%7===1?rim:snow,glimmer(v)*(.632+.347*wind),ivory)
  }
 }
}
export function gnomon(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=p.pose?.phase||0
 const dt=t-b.stamp,night=b.fired?1-smooth(dt,.13,.914):0
 if(b.fired&&night<.041)return
 const s=b.side0,q=b.fired?1-emerge(dt/.862):b.charge
 const ang=PI*(.099+.814*q),c=cos(ang),d=sin(ang)
 p.fold=0;p.pose=null
 const center=p.socket(a,0,1.401,1.587,0)
 const X=center.x,Y=center.y,Z=center.z-.163
 const sx=X+1.918*c*s,sy=Y+1.123*d,sz=Z+.456*d
 if(!p.visor){
  p.ring(X,Y,Z,1.937,1.163,.064,rim,.953,.367,0,.311,PI-.622,6,32,true)
  p.ring(X,Y,Z,1.873,1.098,.021,honey,.897,.388,0,.311,PI-.622,2,31,true)
  for(let j=0;j<=12;j++){
   const phi=PI*(.099+.814*j/12),r=j%3?.081:.209
   const dx=cos(phi),dy=sin(phi)
   p.path([[X+1.83*dx,Y+1.038*dy,Z+.404*dy,.037],[X+(1.916+r)*dx,Y+(1.112+r)*dy,Z+.431*dy,.019]],j%3?rim:pale,.966,2)
  }
  stroke(p,X,Y,Z,X+.871*c*s,Y+.719*d,Z,sx,sy,sz,.117,dark,honey,.979,6)
  light(p,sx,sy,sz,.643,orange,.847)
  p.oval(sx,sy,sz-.017,.187,.183,cinnabar,.99,.17,.088,1,12)
  glint(p,sx-.074,sy+.037,sz-.046,.289,honey,.871,.147)
 }
 for(const k of sides){
  const h=origin(p,a,k,.423,1.401,1.619)
  const reach=k*(1.914+.539*q+.273*night)
  const f=(s===k?q:1-q)*.682+.286
  stroke(p,h.x,h.y,h.z,k*1.311,.057,-2.708,reach,.518+night,-2.037,.216,dark,rim,f,14)
  stroke(p,k*1.074,.224,-1.331,reach,.731,-2.24,reach*1.163,1.193+.411*night,-1.689,.073,rim,honey,f,6)
  for(let j=0;j<(p.low?5:15);j++){
   let g=grain(171+k,j),u=cycle(1.133*t+g.d+phase),v=u*PI
   shard(p,k*(1.187+1.54*u),.172+sin(v)*(.436+g.l),-1.576-g.m,.117*g.w,g.th+u*6,u*5,j%2?gold:mid,honey,glimmer(u)*f)
  }
 }
}
export function noonline(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,dt=t-m.wait,k=m.side,offset=m.origin-m.x
 const opening=dt>=0?1:clamp(t/m.wait),hot=dt<0?smooth(opening,.55,1):1-smooth(dt,.347,.826)
 // Thin shadows mark the direction of the sweep; only the travelling
 // line and its two short banks are loaded with pigment.
 const r=m.len,w=m.width,travel=clamp(dt/.81)
 const x=clamp(offset,1.023-p.frame.left-m.x,p.frame.rightEdge-1.023-m.x)
 if(!p.low){
  const right=min(4.87,p.frame.rightEdge-m.x-x-.21),left=min(4.87,p.frame.left+m.x+x-.21)
  for(let i=-6;i<=6;i++){
   const side=i<0?left:right,th=i*PI/12
   const X=x+side*sin(th),z=cos(th)*r*.851
   p.path([[X,.084,z,.041],[X,.139,z+(i%3?.526:1.178),.077]],rim,.841,6,1)
  }
  p.curve(x,.164,r*.744,x-k*.417,.048,1.178,0,.079,-1.576,.162,deep,.84,14,1)
 }
 const weight=.238+.751*hot
 for(let j=-2;j<3;j++){
  const X=w*j*.49,h=.123+.336*hot
  p.path([[X,.133,-r,.016],[X+.061*k,h,-r*.713,w*.289],[X,h+.053,0,w*.347],[X-.079*k,h,r*.693,w*.253],[X,.096,r,.016]],
    !j?dark:j%2?deep:rim,weight,j%2?0:14,1)
 }
 for(let dir of sides){
  const X=dir*w
  p.curve(X,.143,-r,X,.081,0,X,.157,r,.094,honey,.984,2,1,.493,.821)
  const Z=dir*(r-.451)
  p.path([[0,.141,Z,.164],[0,1.491,Z,.084],[0,1.924,Z,.036]],dark,.991,6)
  glint(p,0,1.824,Z,.466+.334*hot,gold,.989,.163*k)
 }
 for(let j=0;j<(p.low?5:20);j++){
  const v=grain(183,j),f=cycle(1.611*t+v.j)
  const X=k*(.711*(v.i-.38)+travel*1.612*f)
  shard(p,X,.26+sin(f*PI)*(.397+1.07*hot),r*v.sn,.043+.198*v.l,v.th+travel*PI*.358,f*4,j%2?gold:deep,honey,glimmer(f)*weight)
 }
}
