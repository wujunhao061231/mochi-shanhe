import {clamp,mix,smooth} from '../data.js'
import {TAU} from '../util.js'
import {sides,gold,honey,ivory,milk,ink} from './paper.js'
import {light,glint,droplet,rise,envelope,curl,sparkDust} from './filaments.js'
const {PI,sin,cos,sqrt,abs,max,min}=Math
const wetStyle=[7,7,2,0,0,2]
const pool=[.048,.049,.119],azure=[.231,.324,.521],pearl=[.646,.919,.945]
const brass=[.948,.566,.196],jade=[.581,.882,.791],coal=[.124,.284,.296]
// 砚池宿墨. The outer edge takes a longer path around the trough.
// All ribbons share the same moving centreline; a gilt thread peels
// away from the crest before breaking into the small stone eyes.
function tide(p,k,t,q,release,phase,g){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const side=g.k*k,tilt=k*g.lead*.89,roll=sin(phase+3.94*t+k*1.211)
 const delay=(1-side)*.027
 const grow=rise(t,delay,.481)
 const snap=rise(release,delay,.428)
 const lift=grow*(1-snap*.87),breathe=sin(3.117*t+phase+k)*.065
 const r=(.513+.397*q+tilt+breathe*.674+.072*roll)*lift
 const end=(.346+.328*q+.113*roll+.079*side)*grow
 const n=p.low?14:30
 const old=p.al
 p.al*=1-smooth(release,.137,.489)
 if(p.al<.015){p.al=old;return}
 const z=-1.344+.233*sin(t*3.411+k+phase)
 const base=1.083+.12*q
 let sx,sy,sz
 // Pool pushed by the outside tyre. Only the low edge touches the road.
 p.curve(.817*k,.134,.81,1.063*k,.051,-2.776,
  k*(2.49+snap),.134,-3.419-snap,.391*lift,dark,.681,0,1,.017,.068)
 p.curve(1.117*k,.128,.15,1.264*k,.12,-2.47,2.284*k,.173,-2.64-snap,.108*lift,pearl,.83,2,1)
 for(let j=0;j<(p.low?3:6);j++){
  const off=[-.31,.12,.76,-.635,.08,1.02][j]
  const thick=[1.38,1.04,.071,.353,.243,.066][j]
  const tone=[dark,azure,ivory,pool,lightBlue,gold][j]
  for(let i=0;i<=n;i++){
   const u=i/n,run=smooth(u,.031,1),v=sin(PI*u),w=u*u
   const ang=(-.388+.871*u+.77*u*u)*PI*grow
   const wave=ang*(.809+.166*end+.043*roll)+.078*sin(u*9.114-t*4.21+phase)
   const f=1-.689*w
   const a=(1.03+end*.43)*r
   // Surface lifted from the trough, folding away from the rider.
   const x=base+(1.194+q*.158)*grow*run+a*(.146+cos(wave)*f)*(.237+.811*smooth(u,0,.671))+snap*(.339+w)
   const y=.142+.267*(1-run)+lift*(.638+.439*q+.078*side+.055*roll)*smooth(u,0,.684)+a*(.514+sin(wave)*f)*smooth(u,.061,.481)
   const h=z-.256-1.149*sin(PI*u*.92)+w*.683-(.374+v)*snap*2.44
   const s=(.051+sin(PI*u)**.666)*(.37+.089*q)*(.76+.377*v)*grow
   let phi=wave+.37-.537*(1-v)
   const df=off*s+.073*sin(8.941*u+phase-j+t*4.276)*v+.036*sin(14*u+j*1.81+phase+6*t)*v
   const nx=cos(phi),ny=sin(phi)
   const x0=k*(x+nx*df),y0=y+ny*df,h0=h-.026*j+df*.269
   const size=s*thick*(j<2?.812+.209*cos(10*u+t*4.47):j===2?.817+.518*sin(14*u-t*3.27):.732)
   p.edge(x0,y0,h0,k*nx*size,size*ny,size*.419,tone,
    j===5?.758*v:j===4?.701:j===2?.96:.943,u*1.642-.393*t,wetStyle[j],i===0)
   if(i===n){sx=x0;sy=y0;sz=h0}
  }
 }
 // A stone eye holds the reflected light; never draw a second HUD dial.
 const beat=sin(.9+phase+4.881*t+k)*.5+.5
 const rad=(.123+.098*q)*grow*(.937+.091*beat)
 light(p,sx,sy,sz-.049,.736*grow,lightBlue,.48)
 p.oval(sx,sy,sz-.068,rad,rad*.863,pool,.986,-k*.42,-.3,7,12)
 p.ring(sx,sy,sz-.091,rad*.96,rad*.816,rad*.113,honey,.92,-.247,-k*.336,t*.86,5.912,2,15,true)
 glint(p,sx-k*rad*.32,sy+.44*rad,sz-.114,rad*1.361,lightBlue,.518+.482*beat,k*.357)
 if(!p.low){
  // The lips split into irregular whorls as the roller tips over.
  // Each surge travels out along a different, short ballistic arc.
  for(let j=0;j<7;j++){
   const f=(t*(1.193+j*.069)+.714*j+g.grain+.223*k)%1,J=g.levels[j]
   const u=sin(PI*f),x=k*(1.32+(.918+.329*J)*grow+.073*roll)
   const y=.82+r*(.63+.34*J)
   const r0=.273+.236*u+.11*J
   const ex=x+k*(.11+f*(.656+J*.226)),ey=y+.531*u+.246*J-.23*f
   const tz=z+.211*cos(j*1.617)-1.33*f
   p.curve(x-.36*k,.218,z-.513,x+.671*k,.845+r,z-1.17,ex,ey,tz,.159*u,j%3?pool:lightBlue,.88*u,0)
   p.curve(x+.071*k,.604,z-.668,x+.896*k,.919+r,z-1.126,ex,ey,tz,.036*u,j%3?pearl:ivory,.981*u,1)
   droplet(p,ex,ey,tz,.029+r0*.093,k*(f*3.211+J),1.78,j%2?dark:lightBlue,u)
  }
  for(let j=0;j<16;j++){
   const u=(.689+.301*g.grain+j*.617+t*(.82+.243*q))%1
   const a=phase+2.397*j,J=g.levels[j%12]
   const f=sin(PI*u)
   const x=k*(1.39+(.97+q*.251)*grow+(u*.83+f*.153)*(.381+J*.531)+f*.62)
   const y=.416+r*(.43+f*(1.317+.641*J))+.131*cos(a)
   const h=z-.27-1.731*u+.316*sin(a)
   droplet(p,x,y,h,(.064+.027*J)*f,-k*(.583+u*2.719),1.33+.7*J,j%3?dark:pearl,f)
  }
 }
 p.al=old
}
export function well(p,a,b,t){
 const g=p.pose,q=clamp(b.charge||0)
 const phase=g?.phase||0
 const release=b.fired?.59-min(.59,b.glow||0):0
 for(let k of sides)tide(p,k,t,q,release,phase,g)
 // At discharge the raised rims collapse toward the moving splash.
 if(b.fired&&release<.512){
  const w=envelope(release,0,.071,.219,.512)
  for(let k of sides){
   const z=-2.314-2.08*release
   p.curve(1.146*k,.616,-1.79,1.31*k,1.26,z,2.48*k,.17,z-1.42,.51*w,azure,.93,7,2)
   p.curve(1.098*k,.486,-1.721,1.417*k,1.157,z,2.984*k,.168,z-1.13,.071*w,honey,.926,2)
   for(let n=0;n<(p.low?3:11);n++){
    const u=(release*1.61+.71*n)%1
    droplet(p,k*(.984+u*1.918+.191*g.levels[n]),.384+(.7+g.levels[n]*.591)*sin(PI*u),z-u*1.16,.088,-k*u*2.849,1.617,n%3?azure:pearl,w)
   }
  }
 }
}
// A low wall of wet ink. Its visible tips remain inside the very same
// footprint used by the warning predictor and the contact resolver.
export function inkFront(p,m,d,t){
 const g=p.inkTail,r=m.width,n=p.low?14:38
 const phase=g?.phase||0
 const h=(.881+.196*m.power)*(.851+.149*sin(PI*d)),w=1-smooth(d,.74,1)
 for(let j=0;j<(p.low?3:6);j++){
  const line=j===2||j===4
  for(let i=0;i<=n;i++){
   const u=i/n,x=2*u-1,f=sin(PI*u)**.607
   const z=-.829*x*x+.31*cos(phase+5*x+t*3.19)+.243*j
   const stop=sin(13*x+t*6.219+phase)*.146+.129*sin(28*x+t*4.679+phase)
   const o=j===0?.429:j===1?.293:line?.033:.12
   const y=(.15+(.492+stop)*f)*h+(.398-.094*(j-2))*f*(j>=2?1:.091)
   p.edge(x*r,y,z,0,f*o,f*o*1.37,[pool,azure,pearl,pool,honey,azure][j],.918*w,u*2.821-t*.346,line?2:j===1?7:0,i===0)
  }
 }
 for(let j=0;j<(p.low?8:25);j++){
  const u=(j*.618+t*1.634+(g?.grain||0))%1
  const x=sin(11.791*j)*.94
  const k=sin(PI*u)
  const size=.113+.061*cos(j*3.1)
  droplet(p,x*r,.398+k*(1.018-.431*x*x)*h,u*1.71-.931,size*k,-x*(u+.29),1.563,j%4?pool:pearl,w*k)
 }
}


// 博山流岚. Smoke exits three vents on the incense lid. The denser
// current picks out mountains while the thin current rolls over them.
// A warm wick remains visible below the cooler layers until dispersal.
function incense(p,k,root,phase,t,q,open,drift,scatter){
 const [dark,deep,mid,pale,rim,celadon]=p.w
 const spin=phase+k*1.571,osc=sin(2.733*t+spin)
 const side=k||-.27
 const amp=(.74+.271*q+.096*osc)*open
 const base=k?.859:1.131,z0=k?-.92:-.467
 const flow=t*(1.742+q*.737)
 const bend=.62*drift+.239*osc
 const count=p.low?2:k?5:3
 const n=p.low?11:k?26:21
 const top=(k?1.238:1.082)+.631*q+.197*osc
 for(let j=0;j<count;j++){
  let thread=j>2
  for(let i=0;i<=n;i++){
   const u=i/n,f=sin(u*PI),v=u*u
   const a=9.613*u-flow+spin+.106*j
   const sweep=sin(a)+.347*sin(1.981*a+.551*spin)
   const wave=cos(a)
   const puff=.21+.58*f+.43*v
   const radius=u*(.206+.211*f)
   const x=root+side*u*(k?1.38:.745)+radius*sweep+.094*f*cos(j*1.114)+v*bend
     +side*scatter*(1.137*u+.64*f)
   const h=base+open*top*(u+.15*sin(PI*u)*sin(a-.52))-.698*v*scatter
   const z=z0-u*(1.62+.328*k)-u*scatter*1.04+.37*cos(a+spin+.141*j)
   const d=puff*(.476+.14*q)*(.324+.737*open)
   const size=d*(thread?j===3?.039:.071:j===0?1.361:j===1?.921:.597)*(.886+.317*wave)
   let o=thread?(j===3?.488:-.483):j===1?-.279:j===2?.274:0
   const c=j===0?deep:j===1?celadon:j===2?ivory:j===3?honey:jade
   p.edge(x+d*o,h+o*wave*.089,z-.049*j,size,.398*size*wave,.515*size*sweep,
    c,(thread?.932:j?.72:.936)*(.042+.957*f**.58),u*1.227-flow*.134,j===3?2:j===4?0:8,!i)
  }
 }
 if(!k||p.low)return
 // As the plume spills out, a curl folds under the second summit.
 const tip=sin(1.847*t+spin)
 const cx=k*(1.846+.312*tip+.39*q+scatter)+.434*bend
 const cy=.594+amp*(.717+.241*tip)-.279*scatter
 const cz=-2.032-.294*tip-scatter*.61
 const sz=(.413+.141*q+.118*osc)*(.39+.61*open)
 curl(p,cx,cy,cz,sz*1.186,sz*.839,k,-.873+.331*tip,6.819,.219,deep,.816,8,25,.221,jade)
 curl(p,cx,cy,cz-.018,sz*1.196,sz*.839,k,-.921+.316*tip,6.715,.043,ivory,.914,1,21,.221,brass)
 curl(p,cx,cy,cz-.029,sz*1.34,sz*.981,k,-.858+.39*tip,4.641,.029,jade,.864,2,21,.221,honey)
}
function peaks(p,k,t,q,spread,g){
 const [dark,deep,mid,pale,rim,lightBlue]=p.w
 const base=1.031+.191*q
 const phase=g.phase+k
 const sway=sin(1.357*t+phase)
 const amount=rise(t,.041,.618)*(1-.537*spread)
 const shore=.56-.27*spread
 const x0=k*(base+.294*sway+spread*.9)
 const count=p.low?2:4
 const z=-1.397-.321*spread+.381*sway
 const al=.638+.239*q
 // One steep wall, an open valley, and a second ridge. Four planes
 // overlap in depth; the mist itself becomes the ground line.
 for(let j=0;j<count;j++){
  const f=.417*j
  const x=x0+k*(.669+f-.641*(j%2))
  const h=(.823+.642*q+.239*sin(j*4.953+phase+t*1.431)+.311*(j===1))*amount
  const w=(.581+.183*cos(j*2.517))*(.63+.494*amount)
  const c=j%2?mid:deep
  const zo=z-.084*j
  const peak=x+k*w*.181,tip=shore+h
  p.path([[x,shore,zo,w,.13],[x-.078*k,shore+h*.274,zo-.03,w*.781,.89],[x+.042*k,shore+h*.61,zo,w*.48,.913],[peak-.069*k,tip-.081,zo,.141,.884],[peak,tip,zo,.014]],c,al,0)
  p.curve(peak,tip,zo,peak+k*.207,tip-.314*h,zo-.118,x+k*w,shore,zo-.118,.057*(1+q),pale,.897*al,0)
  p.curve(peak,tip,zo-.064,x+.11*k,tip-.568*h,zo-.166,x-.138*k,shore,zo-.166,.183,coal,al*.824,8)
  p.curve(peak+.027*k,tip,zo-.114,x-.29*k*w,tip-.317*h,zo-.099,x-k*w*.26,shore+.264,zo-.131,.019,lightBlue,.841*al,2)
  if(!p.low){
   const ash=1-smooth(spread,.224,.877)
   glint(p,peak,tip,zo-.043,.176,brass,.347*ash*(1+sin(j+phase+5.78*t)))
   p.curve(x-.947*k,shore+.19,zo-.18,x-.47*k,shore-.11,zo-.33,x+.688*k,shore+.181,zo-.034,.208,j%2?jade:honey,.671*al,8)
  }
 }
}
export function censer(p,a,b,t){
 const q=clamp(b.charge||0),g=p.pose
 const release=b.fired?1-clamp((b.glow||0)/.59):0
 const swell=smooth(release,0,.773),wind=clamp(-a.vx*.061,-1,1)
 const core=rise(t,0,.271),phase=g.phase
 const old=p.al
 let veiled=a.veil>0?smooth(a.veil,0,.317):0
 if(b.fired&&release===1&&!veiled)return
 p.al=old*(b.fired?.84+.16*veiled:.981)*(1-swell*(1-veiled))
 if(p.al<.023){p.al=old;return}
 for(let k of sides){
  const x=k*(.716+.063*sin(phase+t*6.18)),y=.81+.108*sin(t*3.327+k)
  light(p,x,y,-1.76,.881+.257*q,brass,.739*(1-swell))
  p.curve(.318*k,1.081,-.281,x,y,-1.823,x+k*.311,y+.712,-1.539,.081,honey,.929*(1-swell),1)
  peaks(p,k,t,q,swell,g)
 }
 incense(p,0,.16*g.k,phase,t,q,core,wind,swell)
 for(let k of sides){
  incense(p,k,k*.671,phase,t,q,core,wind,swell)
  for(let j=0;j<(p.low?5:16);j++){
   let u=(t*(.681+.231*q)+.618*j+g.grain+.29*k)%1
   const f=g.levels[j%12]
   sparkDust(p,j,.671*k,.841,-.841,u,1.171+.435*f,.691+q+f*.571+swell,j%3?honey:brass,1-.46*swell,k)
  }
  if(veiled||swell>0){
   const a1=smooth(release,0,.386)
   for(let j=0;j<(p.low?1:4);j++){
    const u=(t*.766+j*.25+g.grain)%1
    const x=k*(1.113+.548*u+a1*.71)+wind*u
    const z=-.95-u*2.14
    const h=.472+.513*u+.367*cos(u*TAU+phase)
    let w=a1*sin(u*PI)
    p.curve(k*.195,.452,-2.036,x,.096,z,x+k*.69,h+.541,z-.692,.59,j%2?jade:ivory,.877*w,8,2,.014,.011,15)
    p.curve(k*.348,.271,-2.123,x,.077,z,x+k*.68,h+.528,z-.72,.063,j%2?ivory:honey,.856*w,0,0,.084,.036,12)
   }
  }
 }
 p.al=old
}

