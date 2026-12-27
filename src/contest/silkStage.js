import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {goose,northern,spunHare,mint,tide,night,crest} from './flightBeasts.js'
const {PI,sin,cos,max,min,abs,sqrt}=Math
const tau=PI*2,flat=PI*.5
import {psalm,aperture} from './scorebook.js'
const rouge=[.971,.331,.206],ochre=[.97,.532,.156],rose=[.996,.647,.698]
// The drawn string has three actual sockets. Settle the two ends first,
// release the nock, and scatter a few cut vanes *away* from the line.
export function nock(p,a,b,t,flare){
 const [dark,deep,mid,pale,rim]=p.w
 const age=b.fired?t-b.loose:0,draw=b.charge
 const release=b.fired?1-smooth(age,.093,.734):0
 if(b.fired&&release<.02)return
 const old=p.al,phase=p.pose?.phase||0,wind=p.pose?.k||1
 p.pose=null;p.fold=0
 p.al*=b.fired?release:1
 const o=p.socket(a,0,1.297,2.103+.347*draw-.087*release,0)
 if(!p.visor)glint(p,o.x,o.y,o.z-.034,.178+.294*draw,honey,.987,.08*sin(phase))
 for(let k of sides){
  const h=origin(p,a,k,1.143*(1-.041*draw),1.296,1.84+.113*draw-.026*release)
  const x=h.x,y=h.y,z=h.z
  if(!p.visor){
   p.path([[x,y,z,.019],[o.x,o.y,o.z-.029,.027]],honey,.928,2)
   const r=cycle(t*1.218+.34*k+1)
   glint(p,mix(x,o.x,r),mix(y,o.y,r),mix(z,o.z,r)-.044,.12+.071*draw,ivory,sin(PI*r),-.09*k)
  }
  const lift=smooth(t,0,.481)+draw*.317
  const dir=k*wind
  for(let j=0;j<(p.low?2:4);j++){
   const h1=1.363+j*.273,rx=k*(h1+(.614+release)*lift+.12*dir)
   const ry=y+(.386-.317*j)*lift+.128*sin(t*5.74+j+phase)+.339*draw
   const rz=-1.487-.349*j+.617*release
   const fade=.534+.381*draw+.137*cos(4*t+j*.511)
   stroke(p,x,y,z,k*(1.287+.219*j),y+draw*.229*j-.579,z+.397,rx,ry,rz,.122-.013*j,j%2?deep:pale,j===0?honey:rim,fade,j%2?14:11)
   if(j===0||j===2)vane(p,rx,ry,rz,.071+.043*draw,.364,k*.53+.158*j+t*.197,.613*sin(phase+j+3*t),j?mid:ivory,gold,fade,11,.639)
  }
  if(!p.low&&draw>.63){
   const n=1-smooth(1-draw,.017,.366)
   goose(p,k*(2.291+.265*sin(t*5.52)),1.694+.53*n+.096*k,-.761+.776*dir,.349+.147*n,t*7.924+dir,dark,pale,honey,true)
  }
  for(let j=0;j<(p.low?6:23);j++){
   const g=grain(98+k,j),u=cycle(t*(.913+.517*g.j)+g.w+phase)
   const f=b.fired?emerge(age*1.418):1-u
   const v=f*(1.139+g.i)
   const px=x+k*v,py=y+v*(g.m-.357)+.237*sin(u*PI),pz=z-v*.441+.407*g.sn
   mica(p,px,py,pz,.018+.036*g.l,-k*3.81*(b.fired?-1:1),1.336-2.682*g.m,j%2?gold:mid,glimmer(u)*(.484+.496*max(draw,release)),ivory)
  }
 }
 p.al=old
}
export function arrow(p,m){
 const t=m.age,f=clamp(t/.842),h=1.461+.356*sin(PI*f),q=m.i
 const [dark,deep,mid,pale,rim]=p.w
 const d=p.inkTail?.k||1
 p.path([[0,h+.115,-1.671,.082],[0,h,.817,.113],[0,h,1.374,.013]],pale,.967,11,1)
 p.path([[0,h+.116,-1.718,.019],[0,h+.039,.789,.041],[0,h+.033,1.463,.008]],gold,.998,2,1)
 for(let k of sides){
  p.path([[0,h,1.613,.006],[.17*k,h+.051,.533,.167],[.076*k,h,.701,.055]],mid,.992,10,1)
  for(let j=0;j<3;j++){
   const z=-.44-.198*j
   p.curve(0,h,z,k*.278,h+.094,z-.218,k*(.349+.049*q),h+.331,z-.464,.139,j===1?gold:pale,.981,14)
  }
  if(q&&!p.low){
   const y=h+.361+.087*k*d
   goose(p,k*(.894+.081*cos(t*10.3)),y,-1.897-.942*k*d,.431,t*8.417+.426*k,deep,ivory,gold,true)
  }
 }
 glint(p,0,h,1.173,.722+.191*q,honey,.964,.266*sin(t*6))
 glint(p,0,h+.056,-.437,.339,ivory,.947,.184)
}
// Two jointed paper shadows run in counterphase. The gait is faster
// for the horse; the running deer carries a bifurcated antler.
export function runner(p,x,y,z,k,size,phase,horse,c,h,amp){
 const wave=sin(phase*2),r=size,R=k*size,bob=.079*r*wave
 const base=y+bob,step=sin(phase),g=horse?1.09:.84
 const old=p.al
 p.al*=amp
 for(let i=0;i<4;i++){
  const hind=i>1,far=i%2,f=far?-1:1
  const stride=phase+(far?2.728:0)+(hind?1.163:0)
  const pitch=sin(stride),foot=cos(stride)
  const a=x+R*(hind?-.334:.263),b=base-.123*r
  const X=a+R*(.17*pitch+(hind?-.107:.09)),Y=b-.216*r
  const tx=a+.462*R*pitch*g,ty=b-r*(.497+.102*foot-.117*abs(pitch))
  const u=z+.107*far-.039
  p.path([[a,b+.144*r,u,.089*r],[X,Y,u,.048*r],[tx,ty,u,.026*r],[tx+R*.073,ty-.031*r,u,.041*r]],far?c:h,.951,1)
  if(!p.low)p.curve(a,b,u-.03,X,Y,u-.03,tx,ty,u-.03,.021*r,far?h:c,.979,2)
 }
 p.curve(x-.507*R,base,z,x-.218*R,base-.10*r,z,x+.394*R,base+.076*r,z,.217*r,c,.989,1,0,.243,.677,13)
 const headX=x+.529*R,headY=base+(.481+.053*step)*r
 p.curve(x+.178*R,base-.086*r,z,x+.44*R,base+.407*r,z,headX,headY,z,r*(horse?.163:.093),c,.994,1,0,.994,.61)
 p.path([[headX-.061*R,headY,z,.104*r],[headX+.111*R,headY,z,.111*r],[headX+.298*R,headY-.095*r,z,.068*r]],c,.996,1)
 p.oval(headX+.076*R,headY+.022*r,z-.048,.026*r,.024*r,honey,.999)
 p.path([[headX,headY,z,.034*r],[headX-.097*R,headY+.217*r,z,.001]],c,.992,1)
 p.curve(x-.42*R,base+.029*r,z,x-.73*R,base+(.128+.171*step)*r,z,x-R*(horse?1.21:.749),base+(-.18+.228*step)*r,z,r*(horse?.124:.051),c,.937,14)
 p.curve(x-.347*R,base+.134*r,z-.033,x+.049*R,base+.058*r,z-.04,headX,headY+.052*r,z-.038,.039*r,h,.998,2)
 if(!horse)for(let i=0;i<2;i++){
  const xx=headX-.237*i*R
  p.curve(headX,headY,z,xx,headY+.324*r,z,xx-.271*R,headY+(.381+.137*i)*r,z,.024*r,c,.993,1,0,.924,.496,6)
  p.path([[xx-.03*R,headY+.253*r,z,.026*r],[xx+.045*R,headY+.486*r,z,.002*r]],c,.948,1)
 }else for(let i=0;i<4;i++){
  const px=headX-i*.059*R,py=headY+.071*r-i*.077*r
  p.curve(px,py,z,px-.204*R,py+.084*r,z,px-R*(.33+.024*i),py-.059*r+.079*r*step,z,.058*r,i%2?c:h,.96,14)
 }
 p.al=old
}
import {banks} from './foldedPeaks.js'
export function lanternShow(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const old=p.al,scene=b.scene,d=b.fired?t-b.pauseAt:t-b.stamp
 if(b.fired&&d>1.23)return
 const hit=b.fired?1-smooth(d,.193,1.208):0
 const glow=.317+.676*emerge(d*3)
 const k=p.pose?.k||1
 p.fold=0;p.pose=null
 p.al*=b.fired?hit:glow
 for(let s of sides){
  const o=origin(p,a,s,.382,1.172,1.891)
  const x=s*(1.844+hit*.331+.121*sin(3.37*t+s)),y=1.154+.075*sin(4.173*t+s),z=-1.84+.22*s*k
  const v=scene===1?1.154:.937
  light(p,o.x,o.y,o.z,.516,ochre,.719)
  // A narrow light cone leaving the turning panel, then warm silk
  // where the shadow resolves. Fragments of the silk peel off.
  p.path([[o.x,o.y,o.z,.123],[x,y,z,.991*v]],gold,.226,3,2)
  light(p,x,y,z,1.679*v,ochre,.659)
  p.oval(x,y,z,1.031*v,.972*v,pale,.87,.081,.118,8,18)
  p.ring(x,y,z-.026,1.016*v,.933*v,.052,gold,.83,.148,0,1.976*k+.947*t,4.328,14,19,true)
  if(scene===1){
   const gateX=x-.042*s,Z=z-.431
   const sunY=y+.382+.154*emerge(d*2.513)
   p.oval(x-.361*s,sunY,z-.06,.266,.262,rouge,.977,.012,.141,1,17)
   banks(p,s,x-.794*s,y-.391,z-.071,1.571,.949,.997,t,false)
   // The "mountain" face carries a tiny pagoda in silhouette against
   // the sun, like a cut-paper figure on the illuminated panel.
   for(let j=0;j<(p.low?2:3);j++){
    const w=.257-.044*j
    const Y=y-.132+j*.247
    p.path([[gateX,Y-.146,Z,w*.376],[gateX,Y+.091,Z,w*.326]],dark,.976,1)
    for(let u of sides){
     const q=u*w
     p.curve(gateX,Y+.186,Z,gateX+q*.538,Y-.087,Z,gateX+q,Y+.048,Z,.078,dark,.983,1,0,.426,.058,9)
     p.curve(gateX,Y+.182,Z-.035,gateX+q*.521,Y-.031,Z-.043,gateX+q,Y+.053,Z-.046,.018,honey,.987,2)
     p.path([[gateX+.237*q,Y-.105,Z-.032,.009],[gateX+.216*q,Y-.04,Z-.046,.014]],honey,.963,2)
    }
   }
   if(!p.low)p.path([[gateX,y+.446,Z,.022],[gateX,y+.676,Z,.007]],dark,.93,1)
   for(let i=0;i<3;i++)p.curve(x-.92,y-.25-.16*i,z-.17,x,y-.21-.153*i,z-.183,x+.997,y-.19-.213*i,z-.177,.076,gold,.817,12)
  }else runner(p,x+.117*s,y-.06,z-.063,s,.876+.069*hit,t*(scene===2?9.73:6.07)+s*k,scene===2,dark,deep,.996)
  for(let j=0;j<(p.low?5:16);j++){
   const g=grain(133+s,j),u=cycle(t*.933+g.w)
   const X=x+s*(g.m-.221+1.218*u),Y=y+.863*g.cs+u*.449
   shard(p,X,Y,z-1.124*u,.035+.067*g.i,g.th+4*u,u*5,j%3?rouge:gold,honey,glimmer(u))
  }
 }
 p.al=old
}

// A shoulder brace interleaves two mortised rails. The exposed
// end-grain and tenons separate outwards on the side actually struck.
export function woodKey(p,x,y,z,angle,r,c,h,tint,alpha){
 const dx=r*cos(angle),dy=r*sin(angle)
 const rail=(q,w,v,a,k)=>{const X=x+dx*q-dy*v,Y=y+dy*q+dx*v
  p.edge(X,Y,z,-dy*w,dx*w,-w*.131,c,a,q*.41,6,k)}
 const n=abs(r)
 rail(-.758,.073,0,alpha,true)
 rail(-.462,.073,0,alpha)
 rail(-.459,.154,0,alpha)
 rail(.448,.154,0,alpha)
 rail(.451,.069,0,alpha)
 rail(.754,.069,0,alpha)
 for(let s of sides){
  const u=s*.116
  p.path([[x-dx*.448-dy*u,y-dy*.448+dx*u,z-.028,.011*n],[x+dx*.437-dy*u,y+dy*.437+dx*u,z-.028,.014*n]],h,alpha*.881,2)
 }
 if(!p.low){
  p.path([[x-.451*dx,y-.451*dy,z-.02,.014*n],[x+.296*dx,y+.296*dy,z-.02,.023*n],[x+.644*dx,y+.644*dy,z-.02,.003*n]],tint,alpha*.871,12)
  shard(p,x+.361*dx,y+.361*dy,z-.064,.083*n,angle,0,honey,h,alpha)
 }
}
export function joinery(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const dt=b.fired?t-b.slideAt:b.yieldAt==null?5:t-b.yieldAt
 if((b.fired||!b.count)&&dt>.741)return
 const lock=emerge(t/.412),recoil=1-smooth(dt,.102,.58)
 const old=p.al
 p.pose=null;p.fold=0
 const n=b.fired?b.stored:b.count
 for(const k of sides){
  const body=origin(p,a,k,.543,1.304,1.583),X=k*(1.618+.229*recoil),Y=.937+.133*sin(t*2.17)
  const f=emerge(t/.394),out=b.fired?smooth(dt,.013,.717):0
  if(b.fired)p.al=old*(1-out)
  for(let j=0;j<n;j++){
   const shade=j?deep:mid
   const x=mix(body.x,X+k*j*.239,f)+k*out*.413
   const y=mix(body.y,Y+.244*j,f)-.616*out
   const z=-1.631-.58*j-1.93*out
   const gap=.096+.559*(1-lock)+out*.34
   const R=k*(PI*.05+sin(t*1.955+j*.317)*.121+.411*out)
   stroke(p,body.x,body.y,body.z,k*1.087,.645+j*.124,-1.931,x,y,z,.106,shade,j?pale:rim,.899,12)
   woodKey(p,x-.171*k,y+.033,z,R,.942,shade,honey,dark,.984)
   woodKey(p,x+k*gap,y-.031,z-.104,PI*.5+R,.878,j?mid:rim,pale,dark,.965)
   if(!p.low){
    woodKey(p,x+.124*k,y+.386,z+.077,R-.871*k,.542,deep,gold,pale,.871)
    curl(p,x+.379*k,y+.481,z-.067,.254,.228,k,1.039,5.154,.053,gold,.821,12,14)
   }
   glint(p,x+k*gap,y+.031,z-.153,.217+.318*recoil,honey,.981,R)
  }
  for(let j=0;j<(p.low?3:11);j++){
   const g=grain(114+k,j),f=cycle(t*(.537+g.l*.629)+g.d),q=f*f
   const X=k*(1.286+g.i+.527*q),Y=.093+1.476*f
   shard(p,X,Y,-1.771-.694*q-.573*g.w,.019+.094*g.j,k*g.l+t*.9,j+f*3.1,j%3?rim:mid,honey,glimmer(f))
  }
 }
 p.al=old
}
export function lute(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const count=b.count||1,i=count-1,turn=b.hand*(i===2?-1:1)
 const age=t-b.strikeAt,accent=1-smooth(age,.127,.616)
 const dt=psalm(68,b.j)-t,answer=b.j===3?0:1-smooth(abs(dt),aperture(68)*.219,.576)
 const call=b.j===3?0:1-smooth(abs(dt),aperture(68)*.68,aperture(68))
 if(b.fired&&age>.653)return
 const seed=p.pose?.phase||0
 p.pose=null;p.fold=0
 const final=count===4
 for(const k of sides){
  const wind=k*turn
  for(let j=0;j<4;j++){
   if(p.low&&j!==i&&j!==b.j+1)continue
   const active=j===i||final,near=b.j+1===j
   const A=active?accent*(wind===1?1:.58):0,Q=near?answer:0
   const tone=j%2===0?pale:gold,u=j-1.5
   const core=origin(p,a,k,.04*u*k,1.553,1.609)
   const x=k*(1.953+.177*j+.317*A),y=.364+.369*j+.171*Q+.324*A,z=-2.266+.099*j
   const sx=core.x,sy=core.y,sz=core.z
   const arc=.193+.066*j
   const note=sin(53*age)*A*.186
   const n=p.low?6:15
   for(let pass=0;pass<(p.low?1:2);pass++)for(let m=0;m<=n;m++){
    const v=m/n,h=sin(PI*v),w=(.024+.045*A+.034*call*Q)*(.19+h*.774)
    let X=mix(sx,x,v),Y=mix(sy,y,v)-h*arc+h*note*sin(PI*(j+1)*v)
    p.edge(X,Y,mix(sz,z,v)-h*.287-.027*pass,0,w*(pass?.371:1),0,pass?tone:j===i?mid:deep,.461+.426*max(A,Q),v,pass?2:11,!m)
   }
   if(near||A>.05){
    p.oval(x,y,z,.076,.126,rim,.96,k*.307,.064,6)
    glint(p,x,y+.036,z-.074,.128+.214*Q+.32*A,tone,.947,.186*k)
   }
  }
  if(accent>.027){
   const first=wind===1
   const amp=(first||final?1:.441)*accent
   const q=emerge(age/.56)
   const width=(final?1.274:.968)
   const end=k*(1.971+q*1.231)*width
   const lift=.69+.934*q+.047*i
   const h=origin(p,a,k,.208,1.335,1.174)
   stroke(p,h.x,h.y,h.z,k*1.88,.071,-3.316,end,lift,-2.204,.193*width,mid,gold,amp,14)
   stroke(p,k*.381,.527,-1.716,k*1.754,.217,-3.391,end+k*.283,lift+.177,-2.417,.049,pale,rose,amp,2)
  }
  for(let j=0;j<(p.low?5:19);j++){
   const g=grain(154+k,j),v=cycle(t*(.946+g.l*.22)+g.j+seed)
   const X=k*(1.284+1.226*v+.617*g.m),Y=.248+(.51+g.d+accent*.463)*sin(v*PI)
   const Z=-1.676-.986*g.i-.491*v,A=glimmer(v)*(.196+.741*max(answer,accent))
   if(j%4===0)vane(p,X,Y,Z,.046,.103,v*7.83,g.th,j%8?rose:pale,rim,A,11,.716)
   else mica(p,X,Y,Z,.017+.026*g.w,k*2.65,3.631-6.23*v,j%2?rose:gold,A)
  }
 }
}
// The posts signal the true playable limits. The finished string
// disappears in separated vibrating sections after travelling through.
export function fret(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,s=m.side,final=m.i===3,dt=t-m.wait
 const A=smooth(t,.01,.291),cut=dt<0?0:1-smooth(dt,.023,.426)
 const width=m.width,open=emerge((dt+.051)*2.369)
 const y=.451+.207*A,heave=(.319+.371*cut)*(1-.931*open)
 const reach=m.len
 for(let k of sides){
  const x=k*width
  p.path([[x,.064,-reach,.013],[x,.126,0,.094],[x,.084,reach,.007]],gold,.941,14,1)
  p.path([[x,.067,0,.143],[x,y+.424,0,.079],[x+.146*k,1.36,.025,.033]],deep,.954,11)
  p.path([[x,.091,-.103,.041],[x,y+.626,-.083,.031]],pale,.931,2)
  p.ring(x,y+.411,-.063,.19,.18,.052,gold,.967,.018,.083,0,tau,2,10)
  if(!p.low)curl(p,x,y+.261,-.153,.241,.293,k,.919,5.431,.043,rose,.927,14,13)
  glint(p,x,y,-.108,.427+cut*.457,honey,.841+.135*cut,.234*k)
 }
 const n=p.low?11:final?34:23
 for(let j=0;j<(p.low?2:5);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,c=sin(PI*u),d=2*u-1
   const f=s*open,w=.044+.098*cut
   const z=heave*c*(.746+sin(6.03*t)*.519)-.236*j*c+open*(j-2)*.879
   const swing=sin((m.i+1)*PI*u+dt*47.12)*c*cut
   const yy=y+(.153+.192*cut)*(j-2)*c+swing*.285
   p.edge(d*width,yy,z,-.011*d,w*(j===0?2.37:.577),w*.59,
    j===0?deep:j%2?gold:rose,(.618+.338*A)*(1-.34*open),u,j===0?14:2,!i)
  }
 }
 if(dt<0)return
 const nDrops=p.low?7:final?38:22
 for(let j=0;j<nDrops;j++){
  const g=grain(181+m.i,j),f=clamp(dt*2.116-g.i*.136),Y=y+(g.l+.723)*sin(PI*f)
  mica(p,(g.j*2-1)*width,Y,(g.d-.5)*reach*1.932*f,.033+.041*g.m,2.34*s,3.74-6.611*f,j%2?gold:rose,glimmer(f),ivory)
 }
}
