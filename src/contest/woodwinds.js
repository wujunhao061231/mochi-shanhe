import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {when} from '../bespoke.js'
import {sides,honey,ivory,milk,gold,cinnabar,ink} from './paper.js'
import {bud,petal,moth,carp,ribbon,swell,slip} from './ornament.js'
import {light,glint,envelope,rise,curl,sparkDust,droplet} from './filaments.js'
import {backtrack} from './tracery.js'
const {abs,max,min,sin,cos,PI,sqrt}=Math
const floor=PI*.5
const verdant=[.419,.877,.691],jade=[.708,.921,.797],sage=[.469,.712,.57]
const amber=[.979,.651,.227],earth=[.615,.287,.146],currant=[.633,.131,.187],silver=[.776,.886,.974]
const cobalt=[.176,.299,.657],spur=[.119,.588,.746],mist=[.827,.969,.966],yellow=[1,.569,.084]
// The node of each bamboo segment visibly precedes the leaves shooting
// out of it. Change direction to bring the loaded stroke round the tail.
export function bamboo(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0
 const pulse=smooth(b.glow||0,.018,.81)
 for(let k of sides){
  const root=k*1.134,lean=k*(.714+.12*sin(t*3.419+ph+k)+.211*k*a.steer)
  const loaded=b.last===k?1:0,slash=pulse*loaded
  const z=-1.857+.129*cos(t*2.197+ph)
  let sx=root,sy=.21
  for(let j=0;j<4;j++){
   let lift=rise(t,.041*j,.253)
   if(lift<.03)break
   const dx=lean*(.221+.046*j)*lift,dy=(.452-.039*j)*lift
   const x=sx+dx,y=sy+dy
   const w=.058-.007*j
   p.path([[sx,sy,z,w],[sx+dx*.47,sy+dy*.503,z,.643*w],[x,y,z,w*.959]],deep,.969,7)
   p.path([[sx+.024,sy,z-.039,.016],[x+.031,y,z-.034,.012]],jade,.931,2)
   p.oval(x,y,z-.04,w*1.263,w*.493,loaded?gold:mid,.984,-k*.48,.154,6,6)
   if(j>0||!p.low)for(let i=0;i<(p.low?2:4);i++){
    const f=sin(t*4.172+ph+i*1.837+j*1.15)
    const d=(.478+.171*cos(i*5.17+j)+.176*loaded)*lift*(1+.23*f)
    const h=i===0?.246+f*.19:i===1?2.495+.181*f:i===2?1.264:i===3?-.267:.18
    const theta=(k<0?PI-h:h)+k*(.173*f-.29*slash)
    bud(p,x,y,z-.068,d,theta,i===0?mid:i===2?dark:deep,.981,.091,i%2?pale:jade,-.071+f*.087)
   }
   if(loaded&&j===2)glint(p,x,y,z-.143,.133+.237*pulse,honey,.967,.236*k)
   sx=x;sy=y
  }
  p.curve(root*.471,.196,-1.949,sx*1.466,.162,-2.891,sx+k*.816,1.164+slash*.814,z,.196,mid,.171+.656*slash,0)
  if(!p.low||slash>0)for(let j=0;j<(p.low?3:9);j++){
   const f=(1.43*t+.144*j+ph)%1,q=sin(j*3.734+ph)
   const x=k*(1.019+.722*f+.367*q+.548*slash),y=.136+(.391+.164*j)*f
   const theta=k*(q+.716+f*2.18)
   p.oval(x,y,z-1.317*f,.026+.026*slash,.193*(1-.54*f),j%2?verdant:pale,sin(PI*f),theta,theta*.617,11,5)
  }
 }
}
export function blades(p,m,t,k){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.inkTail?.phase||0,tip=p.inkTail?.levels
 const n=p.low?7:13,trail=backtrack(p,m,6.963,n)
 for(let j=-1;j<=1;j++){
  const off=(tip?.[j+1]||0)*.13
  const x=j*.413+off,y=.903+.193*cos(t*7.14+j*.94+ph)+.119*j
  const angle=(k>0?.271:PI-.271)+.263*j+.074*sin(ph+t*11.772)
  const d=(j===0?1.332:.971)+.196*off
  const theta=angle+PI
  bud(p,x+.461*k,y+.211,-j*.167,d,theta,j===1?mid:deep,.962,.161,ivory,.11)
  bud(p,x+.461*k,y+.251,-.017-j*.167,d*.936,theta-.038*k,j===1?verdant:mid,.987,.084,jade,.079)
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u
   const r=(j?.067:.137)*v
   p.edge(x+trail[i*3]+.179*sin(u*4.84+ph)*u,y+trail[3*i+1]-.251*u,trail[3*i+2]-.517,
    r,r*.54,0,j===0?mid:j===1?jade:rim,.901*v,1.433*u,j===0?0:2,!i)
  }
 }
 if(!p.low)glint(p,k*.443,.897,-.423,.261,honey,.73,.231*k)
}
// 蝶翼. Silver filigree pivots at the thorax, never in the painted
// centre of each lobe. The back surface flashes on every folded stroke.
function butterfly(p,x,y,z,d,time,kind,full){
 const [dark,deep,mid,pale,rim]=p.w
 const flap=sin(time*9.417),angle=.616+.733*flap
 const ct=cos(angle),st=sin(angle)
 for(let k of sides){
  for(let pair=0;pair<2;pair++){
   const w=pair?.647:1,h=pair?-.469:.483
   const n=p.low?6:10
   for(let j=0;j<(p.low?1:3);j++)for(let i=0;i<=n;i++){
    const u=i/n,dx=k*w*(1.16*u+.157*sin(PI*u))*d
    const size=sin(PI*u)**.748
    const dy=h*d*(1.538*u+.17*sin(PI*u))
    const mag=.469*size*d*w*(.837+.24*u)
    const off=j===0?0:j===1?.927:-.918
    const r=mag*(j?.081:1)
    p.edge(x+ct*dx,y+dy+off*mag,z-k*dx*st-.023*j,
      .217*k*r*ct,r,-.217*r*st,j===0?pair?deep:mid:j===1?pale:silver,
      .968,u,j?2:10,i===0)
   }
   if(!p.low&&full){
    const px=x+k*d*.691*w*ct,py=y+h*.981*d,pz=z-.691*w*d*st
    p.ring(px,py,pz-.037,.271*d*ct,.199*d,.023*d,ivory,.967,.141,k*h,.476,5.649,2,13,true)
    p.oval(px-.022*k,py,pz-.056,.124*d*ct,.119*d,kind?rim:pale,.982,k*h,.17,7,8)
    p.curve(x,y,z-.09,px-k*.219*d*ct,py+.13*d,pz-.064,px+k*.227*d*ct,py+.259*h*d,pz-.084,.019*d,silver,.99,2,0,.47,.19,7)
   }
  }
  if(full){
   p.curve(x,y+.247*d,z-.141,x+.043*k*d,y+.516*d,z-.193,x+.189*k*d,y+.607*d,z-.197,.02*d,silver,.939,2,0,.681,.241,6)
   if(!p.low)glint(p,x+k*1.062*d*ct,y+.687*d,z-st*d-.054,.273*d,silver,.463+.465*abs(flap),k*.543)
  }
 }
 p.oval(x,y,z-.123,.108*d,.422*d,dark,.942,.017,.298,7,7)
 p.oval(x,y+.222*d,z-.154,.071*d,.153*d,honey,.947,.097,.318,6,6)
 if(full){
  p.curve(x,y-.127*d,z-.097,x-.296*d,y-.463*d,z-.136,x-.193*d,y-.674*d,z-.156,.022*d,silver,.991,2,0,.651,.639)
  droplet(p,x-.191*d,y-.716*d,z-.177,.086*d,.111,1.756,ivory,.937)
 }
}
export function silverWings(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const ph=p.pose?.phase||0
 const v=clamp(b.drop/14),charge=smooth(b.glow||0,.034,.811)
 const fold=1-v,pulse=charge*sin(PI*charge)
 for(let k of sides){
  const y0=1.027+.167*cos(t*3.57+k)
  const d=.521+.138*v+.167*charge
  for(let i=p.low?0:2;i>=0;i--){
   const theta=t*(2.619+.481*i)+2.114*i+ph+.891*k
   const x=k*(1.454+.318*fold+.239*i+(.21+.107*i)*cos(theta)+.743*pulse)
   const y=y0+sin(theta+.22)*(.279+.193*i)+.539*charge+.082*i
   const z=-1.892+.871*cos(theta*1.474)-.797*pulse
   const size=i?d*(.331+.236*abs(sin(theta))):d
   butterfly(p,x,y,z,size,t+i*.196+ph,i===1,i===0)
   p.curve(x,y-.179,z-.076,x+k*.367,y-.713,z-.746,x-k*.193,.359,z-1.697,.031*size*2,pale,.868,2)
   if(i===0){
    light(p,x,y,z,size*1.74,silver,.134+.373*charge)
    curl(p,x,y-.356,z+.133,size*1.04,size*.819,k,.641,-4.246,.033,pale,.819,2,18)
   }
  }
  if(!p.low)for(let j=0;j<7;j++){
   const u=(t*1.18+j*.174+ph)%1
   glint(p,k*(1.139+.943*u),.171+(.671+.119*j)*u,-1.661-u*1.744,.052+.058*charge,j%2?ivory:silver,sin(PI*u),j)
  }
 }
}

// 三彩追骥. Four separate strides — the foreleg folds underneath the
// chest before it reaches out. A group of three mineral colours runs
// down from the mane. Accents only reach full strength on touchdown.
function courser(p,x,y,z,k,d,t,fire){
 const [dark,deep,mid,pale,rim]=p.w
 const slope=sin(t+.618)*.073
 const px=(u)=>x+k*d*u,py=(v,u=0)=>y+(v+slope*u)*d
 const hues=[deep,mid,pale]
 for(let j=0;j<4;j++){
  const front=j%2===0,back=j<2
  const phase=t+(front?0:2.653)+(back?.842:0)
  const s=sin(phase),c=cos(phase),fold=max(0,-s)
  const root=front?-.356:.449
  const knee=root-.216*c+(front?-.154:.123)
  const ankle=(front?-.61:.599)-.493*c+.281*fold
  const foot=ankle-.076
  const heights=front?-.249:-.277
  const hy=heights+.129*fold,fy=-.689+.23*fold+.133*c*c
  const depth=z+(back?.174:-.08)
  if(j===2){
   p.oval(x,py(.128),z,.689*d,.271*d,mid,.962,k*.107,.091,7,13)
   p.oval(px(.442),py(.118),z-.013,.312*d,.32*d,deep,.973,k*.119,.066,7,9)
   p.path([[px(.564),py(.119),z,.133*d],[px(.153),py(.122),z-.016,.231*d],
    [px(-.32),py(.114),z-.024,.318*d],[px(-.517),py(.573),z-.041,.194*d],[px(-.567),py(.849),z-.049,.146*d]],mid,.989,7)
   p.curve(px(.663),py(.189),z-.063,px(.067),py(.397),z-.091,px(-.384),py(.281),z-.111,.121*d,amber,.987,7,0,.381,.194,8)
   p.curve(px(.213),py(.291),z-.131,px(-.17),py(.142),z-.122,px(-.229),py(.434),z-.131,.121*d,verdant,.964,7,0,.174,.383,8)
  }
  p.path([[px(root),py(.099,root),depth,.117*d],[px(knee),py(hy,knee),depth,.061*d],
   [px(ankle),py(fy+.126,ankle),depth,.029*d],[px(foot),py(fy,foot),depth,.047*d]],back?dark:mid,.963,1)
  p.oval(px(foot),py(fy,foot),depth-.036,.072*d,.041*d,back?deep:amber,.992,-ctr(c)*k,.138,6,6)
  if(!p.low&&!back){
   p.curve(px(root-.062),py(.043),depth-.064,px(knee-.072),py(hy),depth-.061,px(foot),py(fy+.069),depth-.079,.023*d,honey,.947,2,0,.427,.016,6)
  }
 }
 const face=py(.716)+.051*sin(t)
 p.path([[px(-.561),face+.167*d,z-.121,.096*d],[px(-.707),face+.028*d,z-.127,.181*d],
  [px(-1.016),face-.149*d,z-.154,.096*d],[px(-1.029),face-.224*d,z-.174,.067*d]],mid,.992,7)
 p.path([[px(-.857),face-.141*d,z-.208,.021*d],[px(-.969),face+.023*d,z-.203,.024*d]],pale)
 p.oval(px(-.754),face+.063*d,z-.204,.033*d,.036*d,dark,.987)
 p.oval(px(-.769),face+.071*d,z-.217,.018*d,.012*d,ivory)
 for(let j=0;j<2;j++)p.path([[px(-.613+j*.131),face+.106*d,z,.049*d],[px(-.667+j*.16),face+(.331-.053*j)*d,z,.004]],dark)
 p.curve(px(-1.048),face-.111*d,z-.141,px(-1.071),py(.099),z-.277,px(-.447),py(.286),z-.28,.024*d,gold,.971,2,0,.353,.63)
 for(let j=0;j<(p.low?3:7);j++){
  const h=sin(2.287*j+t*1.19),u=j*.042
  p.curve(px(-.561+u),face+.144*d-u*d*1.56,z-.129,px(-.263+u),face+.216*d-u*d*1.549,z-.176,
   px(.038+u+.153*h),py(.479)+.088*h,z-.326,.059*d,hues[j%3],.981,7,0,.647,.011,7)
  p.curve(px(.641),py(.244),z,px(1.067),py(.351)-.086*j*d,z-.336,
   px(1.368+.317*h),py(.148-.096*j)+.137*h,z-.784,.062*d,hues[j%3],.928,0,0,.641,.018,8)
 }
 if(!p.low)glint(p,px(-.816),face+.027*d,z-.231,.11+.161*fire,honey,.933,k*.327)
}
const ctr=c=>.138+c*.194
export function gallop(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const pulse=smooth(b.glow||0,.11,.796),ph=p.pose?.phase||0
 const g=rise(t,0,.271),full=.658+.26*bloom+.144*pulse
 for(let k of sides){
  const f=t*12.66+.83*k+ph
  const y=.856+.163*sin(f)+.251*pulse
  const x=k*(1.846+.111*cos(f*.48))
  courser(p,x,y,-1.863+.186*cos(f*.412),k,.756*g*full,f,pulse)
  for(let i=0;i<3;i++){
   const u=(t*1.967+i*.334+ph+.117*k)%1
   const x=k*(1.284+i*.114),z=-1.821-2.776*u
   const r=.257+.064*pulse
   p.ring(x,.089,z,r,r*1.31,.072,i%2?mid:deep,1-u,floor,0,-.737,4.619,0,13,true)
   p.ring(x,.104,z,r,r*1.31,.028,i%2?honey:pale,1-u,floor,0,-.732,4.601,2,13,true)
   light(p,x,.11,z,r*1.887,amber,(1-u)*pulse*.61,0,.566)
  }
  if(!p.low)for(let j=0;j<8;j++){
   const u=(t*1.813+j*.186+ph)%1
   sparkDust(p,j,k*1.734,.106,-1.736,u,.514+.363*(j%2),.136+j*.069,j%2?amber:ivory,.691,k)
  }
 }
}

// 蓝染惊涛. The three white points join the crest on the chime.
// Entry to the input interval and the narrower perfect interval are
// sampled against the ability clock; these two cues are never jittered.
function breaker(p,x,y,z,k,r,t,ph,power,accent){
 const [dark,deep,mid,pale,rim]=p.w
 const n=p.low?11:22,stroke=p.low?3:6
 for(let j=0;j<stroke;j++){
  const size=[.316,.197,.068,.048,.061,.013][j],off=[0,.08,.303,.232,-.18,-.347][j]
  for(let i=0;i<=n;i++){
   const u=i/n,v=1-u,q=smooth(u,.11,1),f=1-.718*q
   const theta=-1.844+u*3.217+q*(2.716+.31*power)
   const dx=cos(theta)*k,dy=sin(theta)
   const bend=sin(theta*3+t*3.71+ph)*.066+.021*cos(theta*7+ph)
   const dist=r*f*(1+off+bend)
   const rad=r*size*(1-u**2.388)
   const xx=x+dx*dist-k*.816*v*v
   const yy=y+.826*r+.914*dy*dist+.37*r*q-.132*r*v
   const zz=z+v*1.31-.021*j
   const c=j===0?deep:j===1?mid:j===2?accent?gold:mist:j===3?ivory:j===4?cobalt:rim
   p.edge(xx,yy,zz,dx*rad,dy*rad,-.017,c,.981-.261*u,u*1.911,j===0?0:j===1?7:2,!i)
  }
 }
 if(!p.low){
  const foam=x+k*.289*r,crest=y+r*1.61
  for(let j=0;j<4;j++){
   const b=j*.149,h=r*(.136+.176*sin(5.45*t+j+ph))
   p.curve(foam+k*r*(.603-b),crest-.341*r,z-.046,
    foam+k*r*(.191-b),crest+(.698-b)*r,z-.124,
    foam-k*(.161+.132*j)*r,crest+h*.631,z-.116,
    j===0?.093:.038,j%2?ivory:spur,.906,7,0,.031,.017,8)
   p.oval(foam-k*(.16+.117*j)*r,crest+h*.636,z-.144,.047*r,.081*r,pale,.954,-k*.27,.211,7,7)
  }
  p.curve(x-k*r*.141,y+.07,z+.68,x+k*r*.991,y+.331,z-.183,x+k*r*1.487,y+r*.861,z,.083,spur,.797,0,0,.517,.039,9)
  curl(p,x+k*r*1.172,y+r*.751,z-.157,r*.31,r*.291,k,-1.811,6.86,.044,ivory,.922,2,15)
  for(let j=0;j<6;j++){
   const u=(j*.195+ph+t*.734)%1
   const px=x+k*(.731-1.47*u)*r,py=y+r*(1.138+.81*sin(u*PI)+.543*power*u)
   const w=r*(.046-.021*u)
   droplet(p,px,py,z-.671*u,w,k*u*2.194,1.697,j%2&&accent?honey:pale,sin(PI*u))
  }
 }
}
export function rhythm(p,a,b,t,bloom){
 const [dark,deep,mid,pale,rim]=p.w
 const remain=b.tide<3?when(b.tide)-t:9
 const ready=abs(remain)<=.312,perfect=abs(remain)<.15
 const crest=1-smooth(abs(remain),.052,.966)
 const success=b.won>0?smooth(b.glow||0,.031,.778):0
 const ph=p.pose?.phase||0,hold=p.fold
 p.fold=hold*(1-crest)
 for(let k of sides){
  const h=max(crest,success,bloom*.653)
  const x=k*(1.649+.31*h+.079*sin(ph+t*3.119+k)-a.steer*k*.183)
  const z=-1.991+.198*cos(ph+t*2.629+k)
  const size=.584+.357*h
  breaker(p,x,.19,z,k,size,t,ph,h,ready||success>.23)
  const y=.583+size*.701
  for(let j=0;j<3;j++){
   const lit=j<b.count,active=b.tide===j
   const u=j*.237-.216
   const dx=x+u*k
   const dy=y-(.116-.217*abs(u))+.334*crest
   const r=.059+(active?.021+.023*crest:0)
   const tint=lit?gold:active?ready?perfect?ivory:honey:pale:mid
   p.oval(dx,dy,z-.427,r*1.246,r*1.246,deep,.962,.031,.04,1,8)
   p.oval(dx,dy,z-.448,r,r,tint,.993,.047,.121,7,8)
   if(active)glint(p,dx,dy,z-.503,perfect?.476:ready?.277:.156,tint,.648+.348*crest,k*.163)
  }
  if(remain<=1.19||success){
   const f=1-smooth(abs(remain),.021,1.197),r=.166+(1-f)*.809
   if(remain<2)p.ring(x+k*(b.tide*.237-.216),y-.111+.334*crest,z-.379,r,r,.021+.018*f,ready?gold:pale,.911,.173,.136,t*.791,5.89,2,22,true)
   if(success>0)p.ring(x,.14,z,.812+(1-success)*.923,1.161+(1-success)*1.316,.059*success,honey,.943,floor,.017,t*3.56,5.87,2,19,true)
  }
  p.curve(k*.742,.137,-1.281,x+k*.286,.121,-2.426,x+k*.736,.17,-3.967,.152,deep,.914,0,1)
  p.curve(k*.889,.134,-1.36,x+k*.163,.168,-2.546,x+k*.567,.148,-3.912,.043,pale,.934,2,1)
 }
 p.fold=hold
}
export function surge(p,m,t,d){
 const [dark,deep,mid,pale,rim]=p.w
 const w=m.width,ph=p.inkTail?.phase||0,n=p.low?12:26
 const strength=m.power,high=.931+.411*strength
 for(let j=0;j<(p.low?3:6);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,l=2*u-1,f=1-l*l
   const x=l*w,crest=sin(l*7.633+ph+t*8.311)*.166
   const y=.139+high*(.512*sqrt(f)*(.941+crest)+.057*j)+.261*abs(l)
   const z=-1.131*l*l-.281*j
   const r=(j===0?.447:j===1?.291:j===2?.089:.042)*(.149+.814*f)
   p.edge(x,y,z,.041*l*r,r,r*1.187,j===0?deep:j===1?mid:j===2?mist:j===3?rim:j===4?ivory:cobalt,
    .864,2.979*u,j===0?0:j===1?7:2,i===0)
  }
 }
 for(let k of sides){
  const r=min(.893*high,w*.386)
  breaker(p,k*(w-r*.81),.059,-.573,k,r,t*1.463,ph,strength*.542,m.power>1.148)
  for(let i=0;i<(p.low?4:11);i++){
   const u=(t*2.043+i*.371+ph)%1
   const h=.441+(.471+.168*(i%5))*sin(u*PI)
   droplet(p,k*w*(.146+.089*i),h,-.317-1.482*u,.061,-k*u,2.483,i%2?pale:rim,sin(u*PI))
  }
 }
}

// 丹顶鹤. Turn the shoulder, then the wrist, then the primary feathers.
// The inner coverts remain a continuous fan of warm white paper.
export function crane(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const air=smooth(a.air,.012,.464),land=smooth(b.glow||0,0,.648)
 const ph=(p.pose?.phase||0)*.488,span=rise(t,0,.386)
 const wingbeat=sin(t*4.83+ph)*(1-.756*air)
 for(let k of sides){
  const x=k*.746,y=1.033,z=-1.319
  const bank=k*a.steer*.171
  const u=.936*span*(.926+.19*air+.196*land)
  const h=y+.191+.378*wingbeat+.391*air+bank
  const elbow=x+k*u*.747,wrist=elbow+k*u*.737,h1=h+.287+.28*sin(t*4.83+ph-.432)*(1-air*.841)
  const l=-1.686+.347*air
  p.path([[x,y,z,.171],[elbow,h,l,.286],[wrist,h1,l+.31,.123]],dark,.989,0)
  p.path([[x,y+.045,z-.061,.136],[elbow,h+.043,l-.059,.243],[wrist,h1+.03,l+.228,.104]],pale,.967,11)
  for(let j=0;j<(p.low?6:12);j++){
   const f=j/(p.low?5:11),a=f*PI*.5
   const px=elbow+(wrist-elbow)*f,py=mix(h,h1,f)
   const dx=k*u*(.516+sin(a)*.891)
   const dy=u*(-.481+.973*f+.496*sin(t*4.83+ph-f)*(1-air*.941)+bank)
   const ez=-2.491-.477*(1-f)+.231*air
   const c=f>.421?dark:mid,r=.142+.043*f
   p.curve(px,py,l-.124,px+dx*.441,py+.192+dy*.186,l-.987,px+dx,py+dy,ez,r,c,.997,11,0,.677,.016,10)
   p.curve(px,py+.081,l-.184,px+dx*.498,py+.161+dy*.226,l-.929,px+dx*.947,py+dy-.026,ez-.066,.021,f>.57?mid:ivory,.941,2,0,.236,.027,9)
   p.curve(px-.273*k,py,l-.149,px+.33*dx,py+.16+dy*.073,l-.533,px+.533*dx,py+.614*dy,ez+.147,.104,ivory,.984,11,0,.61,.023,7)
  }
  p.curve(x,y+.131,z-.087,elbow,h+.314,l-.271,wrist,h1+.113,l-.284,.028,ivory,.941,2)
  if(!p.low)for(let i=0;i<6;i++){
   const f=(t*(.833+.111*air)+i*.153+ph)%1
   const dx=k*(1.149+f*(1.843+.091*i)),dy=.264+.217*i+.631*sin(f*PI)
   const tilt=.198+f*3.211
   p.oval(dx,dy,-1.679-f*1.649,.051,.171,i%2?pale:dark,(.417+.583*air)*sin(PI*f),k*tilt,.461,11,5)
  }
  if(land>.01)p.ring(0,.149,-.524,1.76+1.47*(1-land),2.89,.071,pale,land,floor,0,k*PI/2+t,2.989,2,22,true)
 }
 const v=.117*sin(t*4.83+ph),y=1.764+.262*air+v,x=.389
 p.curve(.07,1.017,-.046,-.687,1.658+v,.246,x,y,.476,.12,mid,.958,1,0,1.184,.611,12)
 p.curve(.043,1.057,-.149,-.66,1.731+v,.178,x,y+.022,.398,.091,milk,.979,11,0,1.202,.617,12)
 p.oval(x+.06,y+.034,.237,.174,.106,ivory,.987,.143,.164,1,9)
 p.oval(x+.04,y+.113,.166,.111,.054,cinnabar,.966,.08,0,7,8)
 p.oval(x+.124,y+.031,.119,.029,.026,dark,.992)
 p.path([[x+.191,y+.049,.124,.049],[x+.638,y-.069,.117,.004]],dark)
}

// 徽州鱼灯. Warm rice paper covers the bamboo ribs. Each collected
// pearl lights one scale. No extra pickup text.
export function lanterns(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const phase=p.pose?.phase||0
 const fire=smooth(b.glow||0,0,.648),full=b.count===3
 const al=p.al
 for(let k of sides){
  const v=k===1?0:.318
  const f=(t*.642+v+phase*.071)%1,h=sin(f*PI),u=1-abs(.5-f)*2
  const x=k*(1.421+.686*h+.171*cos(phase+f*2.841))
  const y=.126+1.47*h+.471*fire
  const z=-2.489+f*2.217,d=.76+.136*fire
  const power=full?.977:.18+b.count*.216
  p.curve(.891*k,.079,-2.206,k*2.369,.174,-1.941,x,y-.19,z,.189,mid,.671,7)
  p.curve(.921*k,.099,-2.233,k*2.477,.177,-2.161,x,y-.051,z-.11,.048,pale,.883,2)
  for(let j=0;j<2;j++){
   const q=(t*1.241+j*.5+v)%1
   p.ring(x,.121,-2.306,.261+.571*q,.49+.716*q,.031,j?ivory:rim,.874*(1-q),floor,.051,-t*.984,5.414,2,16,true)
  }
  p.al=al*(.243+.75*smooth(h,0,.553))
  light(p,x,y,z,d*1.166,amber,power*.732)
  carp(p,k,x,y,z,d,t+.13*phase)
  for(let i=-2;i<=2;i++){
   const f=i*.228,dx=x+f*d*.681,dy=y+.041*d+k*f*.184*d
   p.curve(dx-k*.231*d,dy+.477*d,z-.489,dx,dy,z-.553,dx+k*.267*d,dy-.413*d,z-.449,
    .013,ivory,.73,2,0,.138,.311,7)
  }
  p.oval(x,y,z-.472,.382*d,.484*d,amber,.118+power*.441,.418*k,.257,9,10)
  for(let j=0;j<3;j++){
   const u=(j-1)*.183,r=(j<b.count?.104:.067)*d
   const px=x+k*(.061+u*.431)*d,py=y+.047-u*d
   p.ring(px,py,z-.533,r,r*.911,.016,j<b.count?ivory:rim,.987,.171,-.315*k,0,TAU,2,10)
   p.oval(px,py,z-.549,r*.739,r*.711,j<b.count?honey:deep,.961,.07,.227,7,6)
   if(j===b.count-1||full)glint(p,px,py,z-.571,r*(1.38+fire*1.65),ivory,.448+.54*fire,.691*k)
  }
  if(!p.low){
   const bend=.293*cos(t*5.618+phase)
   for(let j=0;j<3;j++){
    const px=x+.281*k*d,py=y-.393*d
    p.curve(px,py,z-.297,px+k*(.736-.136*j),py-.361,z-.613,
     px+k*(.681-.174*j+bend),py-.57-.221*j,z-1.268,.069-.016*j,
     j%2?gold:mid,.847,11,0,.376,.019,8)
   }
  }
  p.al=al
  if(full&&fire){
   p.curve(k*1.619,.112,-1.986,k*3.406,2.261,-1.413,k*.347,2.123,.761,.134,mid,.891*fire,7)
   p.curve(k*1.682,.237,-1.987,k*3.06,2.114,-1.518,k*.189,2.174,.746,.041,honey,.987*fire,2)
  }
  if(!p.low)for(let j=0;j<7;j++){
   const f=(t*1.571+.157*j+phase)%1
   droplet(p,k*(1.351+f*(.331+.171*j)),.186+(.38+.139*j)*sin(f*PI),-2.189-.779*f,.034+.018*u,
    -k*f*1.71,1.872,j%2?honey:mist,sin(PI*f))
  }
 }
}
