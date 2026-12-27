import {clamp,mix,smooth} from '../data.js'
import {TAU} from '../util.js'
import {ink,cinnabar,sides,gold,honey,ivory,milk} from './paper.js'
import {totem,ribbon,slip,sprig} from './ornament.js'
import {glint,light,rise,sparkDust,envelope,curl} from './filaments.js'
const {cos,sin,abs,sqrt,min,max,PI}=Math
const leaf=[.549,.903,.743],moon=[.81,.835,1],shells=[[.613,.821,.863],[.989,.646,.673],[.793,.687,.899],leaf,honey]
const bronze=[.52,.309,.117],dusk=[.129,.147,.223],string=[.857,.623,.285],rose=[.994,.391,.221]
const pitch=[0,2,4,6,5,3,1]
const floor=PI/2
const note=(p,a,b,t)=>b.glow?clamp(1-b.glow/.59):1
// 螺钿. Five separately lit shell faces. Each face has a raised, tapered
// spine: apparent width, depth and colour all respond to the same turn.
function flake(p,x,y,z,s,theta,bank,c,lit,amp){
 const ax=sin(theta),ay=cos(theta),nx=ay,ny=-ax
 const a=cos(bank),h=sin(bank)
 const n=p.low?5:10
 const old=p.al
 p.al*=lit?1:.583
 if(lit)light(p,x,y,z,s*1.69,c,.471+.187*amp,theta,.801)
 for(let j=0;j<(p.low?2:4);j++){
  const side=j%2?1:-1,line=j>1
  for(let i=0;i<=n;i++){
   const u=i/n,g=sin(u*PI)**.839
   const run=(u-.471)*s*2,curve=s*g*(.19-.42*u)
   const w=g*s*(.293+.211*u)*(side===-1?.873:1.166)
   const v=side*w*(line?1.871:.939)
   const width=w*(line?.091:1)
   p.edge(x+run*ax+nx*(v*a+curve),y+run*ay+ny*(v*a+curve),z+h*v+.118*u+.079*g,
    nx*width*a,ny*width*a,h*width+g*.033*(line?0:1),line?lit?ivory:moon:lit?side<0?c:moon:dusk,
    line?.996:.951,u+.192*bank,line?2:lit?10:1,i===0)
  }
 }
 const w=s*.23
 p.curve(x-ax*s*.883,y-ay*s*.883,z-.014,x+nx*w,y+ny*w,z-.068,x+s*ax,y+s*ay,z+.026,.018,lit?honey:c,.984,2)
 if(lit&&amp>.09)glint(p,x+s*ax*.783,y+s*ay*.783,z+.011,s*.597,ivory,amp)
 p.al=old
}
function nacre(p,a,b,t,burst){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const n=b.count,opening=rise(t,0,.36),lift=1-note(p,a,b,t)
 const step=sin(PI*lift)
 const al=p.al
 for(let k of sides){
  const bind=1.05+.249*step
  const x=k*(1.41+.151*sin(1.939*t+k)),y=.33+.071*cos(t*2)
  p.curve(k*.197,.452,-1.514,x*1.45,.032,-2.594,k*2.578,.827,-1.673,.23,deep,.92,7)
  p.curve(k*.704,.37,-2.031,x*1.31,.071,-2.633,x*1.684,.921,-1.729,.046,accent,.996,2)
  // Fan out from the actual lacquer seam at the rear pontoon.
  for(let j=4;j>=0;j--){
   const lit=b.flags&(1<<j),f=j/4,beat=.5+.5*cos(t*4.171-1.439*j)
   const arc=(f-.243)*1.717
   const turn=(.013+.346*sin(t*2.93-j*1.378))*k
   const r=(.704+.285*beat+.163*f+.117*n*.2+step*.286)*opening
   const x0=k*(1.397+sin(arc)*r),y0=y+.207+cos(arc)*r
   const z0=-1.819+f*.619-.196*cos(.711*t+.483*j)
   const tilt=k*(arc-.168+.118*sin(t*2.336))
   const size=(.46+.086*beat)*(lit?1.076:.887)*opening
   const c=shells[j]
   const bank=.246+1.461*sin(2.37*t+.761*j)*.461*bind+turn
   p.curve(x*.93,.331,-1.756,x0*.981,y0*.856,z0-.196,x0,y0,z0,.047,lit?c:mid,.973,2)
   flake(p,x0,y0,z0,size,tilt,bank,c,lit,.4*beat**4+.61*step)
   if(lit&&!p.low){
    for(let i=0;i<3;i++){
     const u=(t*.831+.337*i+.186*j)%1
     const d=sin(PI*u)*.074
     const h=1.33*u*(.218+.782*f)
     p.oval(x0+k*h,y0+.39*u+.314*sin(3.11*u+j),z0-1.56*u,d,d*.546,c,.921,3.771*u+i,.841,10,5)
    }
   }
  }
  if(n>=4){
   p.al=al*(a.shield?.986:.414)
   p.ring(.073*k,.43,0,2.326,3.05,.106,accent,.877,1.29,.179,k*PI/2+t*.987,2.671,10,25,true)
   p.ring(.096*k,.451,0,2.423,3.093,.028,honey,.938,1.29,.177,k*PI/2+t*.987,2.71,2,23,true)
   p.al=al
  }
 }
}
// 编钟. The yong, bell body, rows of bosses, lip and the after-strike
// ripple are all transformed about the same suspension point.
function bells(p,a,b,t){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const vol=clamp(b.charge),age=note(p,a,b,t),pulse=sin(age*PI)
 const onset=rise(t,0,.316)
 const g=p.pose
 for(let k of sides){
  const root=.36+.064*sin(2.311*t+k),tr=1.663+root
  const reach=onset*(1.516+g.run*k)
  const z=-1.44+.189*cos(t*2.079+k)
  p.curve(1.097*k,.336,-1.167,1.353*k,.771,z,k*1.168,tr,z,.122,deep,.888,7,0,.47,.716)
  p.curve(1.054*k,tr,z,1.719*k,tr-.183,z-.287,k*(1.154+reach),tr+.139,z,.122,dark,.99,1,0,1,1)
  p.curve(1.104*k,tr+.021,z-.061,1.92*k,tr-.113,z-.312,k*(1.41+reach),tr+.301,z,.056,gold,.99,2,0,.611,.081)
  curl(p,k*(1.318+reach),tr+.135,z,.151,.147,k,.662,5.942,.046,rim,.927,1,13)
  for(let j=0;j<2;j++){
   const idx=(k<0?0:2)+j
   const impact=idx===b.count-1?1-age:0
   const energy=idx===b.count?vol:0
   const struck=idx<b.count
   const splay=sin(12.718*t+k+idx*.38)
   const tilt=.068*sin(3.251*t+idx)+.294*impact*splay+.039*energy*splay
   const x=k*(1.179+(.241+.462*j)*reach),h=tr-.071+.121*j
   const zz=z-.137+j*.127
   const w=(.326-.029*j)*(.81+.19*onset),L=(1.166+.104*j+.068*idx)*onset
   const swing=sin(tilt),drop=cos(tilt)
   const X=x+L*swing,H=h-L*drop
   const inked=struck?mid:deep
   if(impact>0||energy>.03)light(p,X,H+.216,zz,w*(2.82+impact*.531),honey,.676*impact+.38*energy)
   p.ring(x,h,zz,.071,.141,.038,bronze,.979,0,-tilt,0,TAU,2,13)
   p.curve(x,h,zz,x+.159*swing,h-.19,zz,x+.43*swing,h-L*.377,zz,.079,rim,.986,1,0,.68,1)
   // Rounded cross-section with light on one side, cast inscriptions
   // on the other. The lip isn't a straight line across the bottom.
   for(let side of sides){
    for(let j=0;j<9;j++){
     let u=j/8,len=.289+.711*u
     let A=w*(.597+.167*u+.32*u**3),m=A*.51*side
     p.edge(x+len*L*swing+drop*m,h-len*L*drop+m*swing,zz-.117,
      drop*A*.504,A*.504*swing,side*.119,j===0?rim:side>0?inked:struck?deep:dark,
      .986,u*1.11,1,j===0)
    }
   }
   for(let v=0;v<4;v++){
    let u=.306+v*.212,W=w*(.723+.103*v)
    const tx=x+L*u*swing,ty=h-L*u*drop
    p.curve(tx-W,ty-W*swing,zz-.066,tx,ty-(v===3?.167:.09),zz-.341,tx+W,ty+W*swing,zz-.066,.033+v*.004,
      struck||energy>.768?honey:rim,.956,2,0,1,1,7)
    if(v===3||p.low)continue
    for(let e=-1;e<=1;e++){
     let c=e*W*.623
     p.oval(tx+c,ty-.133+c*swing,zz-.246,.028,.04,struck?gold:pale,.944,-tilt,.226,2,5)
    }
   }
   p.oval(X,H-.014,zz-.139,w*1.106,.116,dark,.97,tilt,.168,1,11)
   p.ring(X,H-.02,zz-.143,w*1.111,.113,.033,gold,.966,.168,tilt,0,TAU,2,17)
   if(impact>0){
    glint(p,X,H-.041,zz-.218,w*2.152,honey,impact,-tilt)
    for(let v=0;v<3;v++){
     let u=clamp(age*1.32-v*.135),r=w+.967*u
     p.ring(X,H-u*.379,zz-.114,r,r*.483,.051*(1-u*.791),v===1?gold:ivory,.948*(1-u),.48,tilt,1.83*v,6.081,2,19,true)
    }
   }
   if(energy>.01){
    const beat=rise(vol,.671,.319),s=idx%2?-1:1
    const rx=X+k*(.18+(.639-.661*beat)*s)
    p.curve(rx+k*.537,.316,zz-.643,rx+k*.177,H+.068,zz-.332,rx,H+.181,zz-.228,.047,dark,.968,1,0,.531,1)
    p.oval(rx,H+.186,zz-.294,.149,.081,bronze,.997,-k*.331,.267,1,8)
    p.oval(rx-.039,H+.217,zz-.297,.104,.027,gold,.993,-k*.413,.168,2,6)
   }
  }
 }
}

export function showpiece(p,a,b,t,burst){
 const complete=(a.id===34||a.id===35)&&b.count===3||a.id===36&&b.count===2||a.id===38&&b.count===4
 if(complete){
  p.al*=smooth(b.glow,0,.427)
  if(p.al<.015)return
 }
 switch(a.id){
  case 32:return masks(p,a,b,t)
  case 33:return shadow(p,a,b,t)
  case 34:return reeds(p,a,b,t)
  case 35:return drums(p,a,b,t)
  case 36:return sleeves(p,a,b,t,burst)
  case 37:return nacre(p,a,b,t,burst)
  case 38:return bells(p,a,b,t)
 }
}

// 笙. Each pitch family opens in a different register. The lit row
// exhales through its actual pipes, with a moving crest and a thin echo.
function reeds(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const g=p.pose,fit=rise(t,0,.519)
 const beat=1-note(p,a,b,t)
 const harmony=b.count===3,tip=.035*sin(5.319*t+g.phase)
 for(let k of sides){
  const root=k*(1.281+tip),z=-1.48+.117*sin(g.phase+k+t*3.714)
  const arc=k*(.841+g.run)
  for(let j=0;j<7;j++){
   const n=j%3,lit=!!(b.flags&(1<<n)),u=j/6
   const age=t-.046*j
   const size=rise(age,0,.41)
   const tilt=k*(.024+.181*u+.092*sin(t*2.031+g.phase)*u)
   const h=.652+.142*pitch[j]+.068*lit*sin(6.24*t+j)
   const x=root+u*arc*fit,y=.417+.21*u*fit
   const tx=x+sin(tilt)*h*size,ty=y+h*size
   const w=(.066+.013*cos(j))*(.38+.62*size)
   const dz=z+.421*(u-.5)**2
   p.curve(x,y,dz,x+(tx-x)*.47,ty*.531+.22,dz,tx,ty,dz,w,lit?mid:deep,.997,7,0,1.04,1,6)
   p.curve(x-k*w*.45,y,dz-.031,tx+(x-tx)*.441,ty*.514+.21,dz-.031,tx-k*w*.44,ty,dz-.031,.012,lit?pale:mid,.951,2)
   p.oval(tx,ty,dz,w*1.188,.052,lit?gold:rim,.978,-tilt,.12,1,7)
   p.oval(tx,ty,dz-.024,w*.77,.025,lit?ivory:dark,.986,-tilt,.097,1,5)
   if(size>.48)for(let i=0;i<3;i++){
    const f=i===1?.874:i===2?.939:.19
    const u=x+f*(tx-x),v=y+f*(ty-y)
    p.path([[u-w,v+w*tilt,dz-.019,.024],[u+w,v-w*tilt,dz-.024,.023]],i===1?gold:rim,.968,2)
   }
   if(lit){
    const q=(t*1.761+g.grain+.271*j+.083*k)%1
    const amp=sin(PI*q)
    light(p,tx,ty,dz,.439,lightBlue,.389+.315*beat)
    if(p.low)continue
    const x1=tx+k*(.13+.421*q)*sin(PI*u+3*q+g.phase)
    const h1=ty+q*(.491+.21*harmony)
    p.curve(tx,ty,dz,tx+.169*k,ty+.314,dz-.086,x1,h1,dz-q*.534,.111*amp,lightBlue,.921,8)
    p.curve(tx,ty,dz-.021,tx-.123*k,ty+.27,dz-.196,x1,h1,dz-q*.532,.029*amp,ivory,.958,2)
    p.oval(x1,h1,dz-q*.553,.021,.081,gold,amp,tip+q*.691,.218,2,5)
   }
  }
  const pulse=.91+sin(4.616*t)*.078
  p.curve(k*.681,.613,-1.132,root,.039,-1.857,root+arc*1.329,.739,z-.279,.21,deep,.988,7)
  p.curve(k*.791,.541,-1.15,root,.068,-1.956,root+arc*1.207,.653,z-.316,.046,gold,1,2)
  for(let j=0;j<3;j++)if(b.flags&(1<<j)){
   let u=(t*.435+.35*j+g.grain)%1,q=sin(u*PI)
   let x1=k*(1.891+q*.341+.41*harmony)
   p.curve(root,.478,-1.742,x1,.124,-2.322,x1+k*(.251+q*.581),.681+q*pulse,-3.116-.17*j,.214*q,lightBlue,.617,8)
   p.curve(root,.419,-1.714,x1,.211,-2.384,x1+k*(.197+q*.643),.754+q*pulse,-3.137-.17*j,.031*q,j===2?gold:ivory,.966,2)
  }
 }
}
// 腰鼓. The drumstick is pulled back by lifting off the throttle. Its
// return is an impact with a sharp head and a much slower ribbon tail.
function drums(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w,g=p.pose
 const f=note(p,a,b,t),wind=clamp(b.heave/.139)
 const beat=1-smooth(f,.015,.601)
 const open=rise(t,0,.311)
 const phase=sin(t*4.341+g.phase)
 for(let k of sides){
  const hit=b.count%2===(k===-1?0:1)
  const s=(.78+.21*open)*(1+.124*beat+.032*g.k*k)
  const angle=k*.414+.128*phase+.071*beat*sin(39.1*t)
  const x=k*(1.47+.331*open+beat*.151+.141*phase*k),y=1.08+.179*phase*k+wind*.121
  const z=-1.861+.294*k*phase
  const rx=.557*s,ry=.618*s
  const ex=x+.343*k,ey=y+.096
  light(p,x,y,z,.993,rose,.657*beat)
  // The two skins have different centres and diameters. Connect the
  // rim cords along the curved waist, alternating red and dark folds.
  p.oval(ex,ey,z+.58,rx*.911,ry*.911,deep,.978,angle,.174,1,12)
  p.ring(ex,ey,z+.583,rx*.92,ry*.924,.062,gold,.957,.191,angle,0,TAU,2,16)
  for(let j=0;j<7;j++){
   const a=-1.719+.498*j+circ(t)*.18
   const dx=k*cos(a)*rx,dy=sin(a)*ry
   const c=(x+ex)*.5+dx*.817,h=y+dy*.839
   p.curve(x+dx,y+dy,z,c,h,z+.341,ex+dx*.937,ey+dy*.939,z+.578,.173,j%2?mid:deep,.982,1,0,1,1,5)
   p.curve(x+dx,y+dy,z,c,h,z+.317,ex+dx*.944,ey+dy*.94,z+.572,.019,j%2?honey:rim,.938,2,0,1,1,6)
  }
  p.oval(x,y,z-.026,rx,ry,pale,.94,angle,.126,1,18)
  p.ring(x,y,z-.051,rx,ry,.108,deep,.99,.143,angle,0,TAU,1,21)
  p.ring(x,y,z-.055,rx*.816,ry*.812,.025,rim,.929,.144,angle,0,TAU,2,18)
  for(let j=0;j<13;j++){
   const t1=j*TAU/13+angle
   p.oval(x+cos(t1)*rx,y+sin(t1)*ry,z-.083,.028,.032,gold,.988,.13,0,2,5)
  }
  const raise=wind*(hit?.63:1)+(.47+.071*phase)*(1-beat)
  const tx=x+k*(.174*raise+.083),ty=y+.641*raise,tz=z-.114-.66*raise
  const bx=x-k*(.51+.063*raise),by=y-.611+.197*raise
  p.curve(bx,by,z-.331,x,y,z-.27,tx,ty,tz,.048,dark,.995,1,0,.68,1)
  p.curve(bx,by+.022,z-.361,x,y+.024,z-.298,tx,ty+.021,tz-.027,.014,rim,.981,2,0,1,1)
  p.oval(tx,ty,tz-.011,.117,.093,mid,.997,-k*.57,.086,1)
  p.oval(tx-.041,ty+.029,tz-.042,.067,.021,gold,.963,-k*.669,.157,2,6)
  const length=1.162+.171*phase+.341*beat
  ribbon(p,k,bx,by+.03,z-.351,length,.174,t*1.631+g.run+.143*k,mid,rim,.714)
  if(f<1){
   glint(p,x,y,z-.166,.667,honey,beat,k*.233)
   for(let j=0;j<3;j++){
    const q=clamp(f*1.481-.144*j)
    const r=(.341+.87*q)*s
    p.ring(x,y,z-.198-q*.713,r,r*1.066,(.119-.023*j)*(1-q),j%2?honey:ivory,1-q,.193,angle,2*j+f*2,5.238,j!==1?0:2,21,true)
   }
   if(!p.low)for(let j=0;j<13;j++){
    const u=clamp(f*(.84+.038*j))
    sparkDust(p,j,x,y,z,u,.514+.618*g.levels[j%12],.91+.438*sin(j),j%2?gold:pale,1-u,k)
   }
  }
 }
}
const circ=t=>sin(t*2.079)

// 傩面. The carved face opens at a controlled depth. A bright brow
// indicates a stronger second press after cleansing. Split at the jaw
// and carry the red silk out on the same beat as the two side strikes.
function masks(p,a,b,t){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const g=p.pose,phase=g.phase,open=rise(t,0,.348)
 const u=b.fired?note(p,a,b,t):0,exit=smooth(u,.057,.661)
 if(exit===1)return
 const old=p.al
 p.al*=1-smooth(u,.3,.834)
 for(let k of sides){
  const d=1-smooth(u,.38,.8)
  const x=k*(1.29+.485*open+.121*cos(3.916*t+phase)+exit*.911)
  const y=.79+.283*open+.14*sin(t*4.386+k+phase)+u*.22
  const z=-1.372+cos(3.167*t+phase+k)*.327+g.run*k
  const hot=b.ready?1:.45
  const size=(.734+.237*open+.088*hot)*d
  light(p,x,y,z,1.71,mid,.661*hot)
  for(let j=0;j<3;j++){
   const phi=g.phase+j*.712+t*3.471+k
   const tx=x+k*(.893+.248*sin(phi)+.287*j+.54*exit)
   const ty=y-.676+.514*j+.341*cos(phi+.26)
   const tz=z-1.18+.256*sin(phi)
   const sy=y+.416-.148*j
   p.curve(x,sy,z,x+.815*k,sy+.831*sin(phi),z-.081,tx,ty,tz,.176,j?mid:dark,.867,11)
   p.curve(x,sy,z-.034,x+.851*k,sy+.93*sin(phi),z-.212,tx+.103*k,ty+.123,tz,.039,j===2?rim:honey,.936,2)
   if(j!==1&&(!p.low||u)){
    const start=x+k*.134
    p.path([[start,sy,z,.021],[x+.43*k,sy+.162,z+.14,.054],[x+.61*k,y+.136,z-.214,.029],
     [x+k*.899,y+.111+.165*sin(phi),z+.135,.041],[x+k*.771,y-.373,z-.356,.034],[tx,ty-.133,tz,.006]],
    b.ready?milk:gold,(.528+.37*sin(t*17.331+j*2.183))*(.56+hot*.44),2)
   }
  }
  totem(p,x,y,z,size,t,32)
  for(let s of sides){
   const xx=x+s*.321*size,yy=y+.101*size
   const shine=hot*(.643+.327*sin(6.33*t+k+phase))
   glint(p,xx,yy,z-.271,.449*size,b.ready?milk:rose,shine,k*.07)
   p.curve(x+.173*s*size,y-.214,z-.17,xx+.094*s,y-.42,z-.067,xx+.073*s,y-.739,z-.019,.088,pale,.96,1,0,1,0)
   p.curve(xx+.083*s,y-.37,z-.18,xx+.136*s,y-.491,z-.108,xx+.073*s,y-.739,z-.027,.031,rim,.929,2)
   if(!p.low)curl(p,xx+.339*s,y-.154,z-.171,.168,.171,s,.191,5.395,.046,gold,.968,2,15)
  }
  if(u>0)for(let j=0;j<13;j++){
   let f=clamp(1.497*u-.116*g.levels[j%12])
   sparkDust(p,j,x,y,z,f,.187+g.levels[j%12],1.317+.471*cos(j),j%2?rim:ivory,1-f,k)
  }
 }
 p.al=old
}
// A lit silk scrim bends around a three-rod puppet. Its backing gathers
// from the car's shoulders, then folds and goes out when the shadow
// catches up to the player. The pose follows actual drift recovery.
function shadow(p,a,b,t){
 const [dark,deep,mid,pale,rim,amber]=p.w
 const q=b.charge||0,g=p.pose,phase=g.phase
 const join=b.count?note(p,a,b,t):0
 const old=p.al
 if(join===1)return
 p.al*=1-smooth(join,.141,.977)
 for(let k of sides){
  const w=rise(t,.028*(k+1),.384)*(1-.807*join)
  const h=1.14+.098*sin(t*3.277+phase+k)
  const s=(.667+.159*w+.144*a.drift)
  const x=k*(1.177+.594*w+.183*(1-q)*a.drift-.438*q+.081*cos(3.731*t+phase))
  const z=-1.494-.37*cos(t*1.716+phase+k)-.941*a.drift*(1-q)
  const N=p.low?9:17
  const r=.611*w
  light(p,x,h,z+.116,r*1.97,amber,.839+.159*cos(t*6.28),.127,1.229)
  for(let i=0;i<=N;i++){
   const f=i/N,v=2*f-1
   const f1=v*.072*sin(3.711*t+phase)+.09*cos(11*f+2.169*t)
   p.edge(x+r*v,h+.042*v,z+.416*v*v+.043*f1,.034*v,s*(.941+f1),.056*v,abs(v)>.8?mid:pale,.904,f,11,!i)
  }
  for(let d of sides){
   p.curve(x-d*r,h+s*.917,z+.43,x,h+s*.976,z-.151,x+d*r,h+s*.931,z+.405,.044,bronze,.976,1,0,1,1)
   const xx=x+d*r*.928
   p.curve(xx,h-s*.898,z+.341,xx+d*.036,h,z+.298,xx,h+s*.939,z+.398,.032,deep,.94,1,0,1,1)
   p.curve(x-d*r,h-s*.924,z+.379,x,h-s*1.061,z-.159,x+d*r,h-s*.944,z+.406,.031,deep,.976,1,0,1,1)
   if(!p.low)curl(p,x+d*r*.79,h-s*.668,z-.076,.139,.092,d,-1.371,5.367,.031,mid,.934,1,12)
  }
  if(w<.129)continue
  const a1=t*4.316+g.phase+k*1.661,gesture=sin(a1),step=cos(a1+.173)
  const k0=-k
  const tx=x+.073*gesture,ty=h+.214*s+.046*step
  p.oval(tx+.081*k0,ty+.273*s,z-.098,.146,.171,dark,.989,.073*k,0,1,9)
  p.path([[tx+.181*k0,ty+.291*s,z-.103,.039],[tx+.292*k0,ty+.247*s,z-.144,.01]],ink)
  p.oval(tx+.168*k0,ty+.31*s,z-.138,.031,.019,honey)
  p.curve(tx+.291*k0,ty+.416*s,z-.081,tx,ty+.803*s,z-.097,tx+k*.328,ty+.449*s,z-.099,.118,deep,1,1,0,.21,.021)
  p.oval(tx+k*.073,ty+.502*s,z-.166,.061,.053,mid)
  p.curve(tx+k*.13,ty+.518*s,z-.183,tx+k*.298,ty+.771*s,z-.287,tx+k*.488,ty+.538*s+.076*gesture,z-.266,.039,dark,.97,1)
  p.path([[tx,ty+.129*s,z-.11,.072],[tx,ty-.041,z-.096,.18],[x,ty-.209,z-.116,.121],[x+.072*k,h-.244,z-.147,.241],[x+.131*k,h-.346,z-.136,.346]],deep)
  p.curve(tx-.114*k,ty+.006,z-.149,x+.041*k,h-.182,z-.154,x+.189*k,h-.339,z-.174,.037,pale,.956,2)
  for(let j of sides){
   let dx=tx+j*.132,dy=ty-.025
   let elbow=x+.314*j+gesture*.071,ey=h+.011+.084*j*gesture
   let wrist=x+.472*j+.039*step,wy=h+.263+.264*gesture*j
   p.path([[dx,dy,z-.139,.082],[elbow,ey,z-.154,.058],[wrist,wy,z-.174,.091],[wrist+j*.073,wy+.064,z-.194,.019]],ink)
   p.oval(elbow,ey,z-.178,.029,.027,pale)
   p.path([[wrist,wy,z-.216,.014],[wrist+j*.169,.221,z-.536,.019]],dark)
   p.path([[x,h-.243,z-.129,.063],[x+j*.181+step*.157,h-.449,z-.187,.051],
    [x+j*.228,h-.646+j*.086*gesture,z-.174,.04],[x+j*.231-.121*k,h-.657+j*.086*gesture,z-.184,.047]],dark)
   p.oval(wrist,wy,z-.199,.036,.031,gold)
  }
  if(join>.01)glint(p,x,h,z-.319,1.021,honey,1-join,-k*.137)
  p.curve(.774*k,.616,-1.47,x,.218,z-.661,x+.68*k,.491,z+.372,.183,mid,.833,11)
 }
 p.al=old
}

// 水袖. The fold trails the wrist. Countersteering pulls the nearest
// sleeve in before the outside edge whips out into a sideways sweep.
const hem=[-.83,0,.71,.943,-.389]
const weight=[.119,1,.131,.044,.237]
function train(p,k,x,y,z,len,reach,flick,t,phase,scale,loose=false){
 const [dark,deep,mid,pale,rim,accent]=p.w
 const n=p.low?14:34
 const runs=p.low?3:5
 for(let j=0;j<runs;j++){
  const centre=j===1
  for(let i=0;i<=n;i++){
   const u=i/n
   const phaseU=t*4.178+phase-5.813*u
   const angle=.533*phaseU+flick*1.336+.466*sin(phaseU*1.147)+phase*.172
   const h=sin(PI*u)
   const trail=u**.841
   const r=(.136+.188*h+.148*u)*scale
   const tx=x+reach*k*trail*(1+.129*cos(phaseU)*h+.088*sin(angle))
   const ty=y+scale*(.158*h+.319*u+u*.672*sin(phaseU)+.432*u*u+.217*u*flick)+.109*sin(PI*u*2)
   const tz=z-u*len+.478*h*sin(phaseU*.831)+u*.149*cos(phaseU)
   const w=r*weight[j]*(.717+.437*u)*(.117+.889*(1-smooth(u,.827,1)))
   const off=r*hem[j]
   const dx=k*.244*cos(angle),dy=sin(angle),dz=.916*cos(angle)
   const c=centre?pale:j===3?gold:j===4?mid:j===2?rim:ivory
   p.edge(tx+dx*off,ty+dy*off,tz+dz*off-.026*j,w*dx,w*dy,w*dz,c,centre?.941:.89,
    u*1.921-.171*t,centre?11:j===4?0:2,!i)
  }
 }
 if(!p.low){
  const h=phase+t*2.14
  for(let j=0;j<7;j++){
   const f=(t*.731+.1743*j+.043*phase+1)%1
   const s=sin(PI*f),q=cos(4.671*f+phase)
   let xx=x+k*reach*f*(1.014+.481*s*q),yy=y+.621*s+f*.341+.317*sin(h+2.67*j)
   let d=(j%2?.079:.048)*s
   p.oval(xx,yy,z-len*f,d*1.517,d*.477,j%3?rim:gold,s,t*3.67+1.37*j,q,1,5)
  }
 }
}
function sleeves(p,a,b,t,burst){
 const g=p.pose
 const torq=clamp(a.slipAngle*1.726,-1,1),draw=smooth(b.counter,0,.107)
 const thump=1-smooth(note(p,a,b,t),.029,.914)
 for(let k of sides){
  const ahead=a.slideDir===k,stretch=ahead?1-.51*draw:1+.18*draw+.417*thump
  const pressure=1-.221*torq*k+.188*a.drift
  const strength=(.798+.248*burst+.088*a.drift)*min(1.224,pressure)
  const phase=g.phase+(.833+g.run)*k
  const len=(2.46+.369*cos(phase+t*3.14)+.336*strength)*stretch*(1-.213*a.drift)
  const reach=(1.313+.377*strength)*stretch*(1-.12*a.drift)
  train(p,k,.831*k,.841,.268,len,reach,thump,t,phase,strength)
  if(!p.low)train(p,k,.999*k,.571,-.191,len*.866,reach*.766,thump*.727,t,phase+.635,.638*strength)
 }
}
export function silkSweep(p,m,t,k){
 const g=p.inkTail,phase=g?.phase||0
 const f=t/m.life
 train(p,-k,k*.642,.476,1.791,3.791,1.32,.681,t*2.631,phase+f,1.196)
 if(!p.low)train(p,-k,k*.717,.416,1.29,3.136,1.45,.816,t*3.118,phase+.852+f,.91)
 glint(p,k*.761,1.14,.246,.881,p.w[4],sin(PI*f),k*.617)
}
