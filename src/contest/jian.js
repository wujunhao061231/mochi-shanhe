import {TAU} from '../util.js'
import {mix,smooth,clamp} from '../data.js'
import {sides,ivory,ink,honey,gold,cinnabar,milk} from './paper.js'
const {PI,sin,cos,abs,sqrt}=Math
const green=[.041,.287,.245],teal=[.127,.471,.391],celadon=[.685,.85,.765],bronze=[.486,.322,.166]
const red=[.937,.254,.124]
// An openwork pommel, checkered grip, guard, raised middle rib and two
// differently inked bevels. The tip pivots about the guard before release.
export function jian(p,x,y,z,angle,pitch,s,lit=0,thin=false,t=0){
 const dx=cos(pitch)*sin(angle),dy=cos(pitch)*cos(angle),dz=sin(pitch)
 // Local frame follows the blade all the way into its horizontal dive.
 // Roll the bevels, guard and tassel roots together about the spine.
 const roll=.187*sin(3.17*t+angle*1.37)+.281*dz,cs=cos(roll),sn=sin(roll)
 const y0=cos(angle),x0=sin(angle),hz=cos(pitch)
 const u=cs*y0+sn*x0*dz,v=-cs*x0+sn*y0*dz,wz=-sn*hz
 const nx=cs*x0*dz-sn*y0,ny=cs*y0*dz+sn*x0,nz=-cs*hz
 function strip(levels,c,opacity,style,slope=0,twist=.011){
  for(let i=0;i<levels.length;i++){
   const [d,h,mid=0,pig=c]=levels[i]
   let w=h*s*.703,g=d*s,offset=mid*s*.703
   const depth=-twist*s
   p.edge(x+g*dx+u*offset+nx*depth,y+g*dy+v*offset+ny*depth,z+g*dz+wz*offset+nz*depth,
    (u-nx*slope)*w,(v-ny*slope)*w,(wz-nz*slope)*w,pig,opacity,i/(levels.length-1),style,!i)
  }
 }
 if(!thin){
  strip([[-.714,.016],[-.668,.079],[-.093,.069],[.016,.061]],ink,1,1)
  for(let i=0;i<4;i++){
   const d=-.573+.126*i
   strip([[d-.029,.075],[d+.019,.075]],i===2?ivory:gold,.96,2)
  }
  strip([[-.818,.041],[-.749,.119],[-.653,.117],[-.598,.044]],bronze,1,1)
  strip([[-.824,.031],[-.773,.124],[-.751,.113]],honey,1,2)
  const q=x-.733*dx*s,r=y-.733*dy*s,f=z-.733*dz*s
  let wind=cos(t*5.156+angle)*.126
  for(let j=0;j<3;j++){
   let tx=q+s*(-.22*dx+.22*wind+.128*sin(t*7.02+j*.698+angle)),tz=f-(.523+.181*j)*s
   let cy=Math.max(.122,r-.161*s)
   let ty=Math.max(.11+.027*j,r-s*(.428+wind-.046*j))
   p.curve(q,r,f,q-.214*s*(u+.3*dx)+.056*j,cy,f-.318*s,tx,ty,tz,(j===2?.012:.032)*s,
    j===2?honey:j?red:cinnabar,.934,1,0,.623,.069,7)
  }
 }
 const bright=lit>.376
 strip([[0,.138],[.184,.16],[1.472,.122],[1.89,.069],[2.177,.001]],bright?celadon:ink,1,1)
 for(const k of sides){
  let face=k===1?teal:celadon
  strip([[.067,.052,.053*k,bronze],[.29,.069,.069*k,face],[.72,.066,.065*k,green],[1.12,.058,.057*k,face],
    [1.489,.048,.048*k,bright?honey:face],[1.856,.026,.026*k,celadon],[2.16,.002,.001,ivory]],face,.971,6,.22*k,-.019)
  strip([[.084,.013,.143*k],[.41,.016,.147*k],[1.42,.012,.116*k],[2.15,.002,.001]],k===1?gold:ivory,.942,2,.023*k,-.035)
 }
 strip([[.108,.009],[.206,.017],[1.721,.011],[2.101,.002]],bright?milk:green,.99,2,0,-.038)
 if(!thin){
  for(let k of sides){
   // Darkened bronze inlay in two banks of staggered rhombi.
   for(let j=0;j<5;j++){
    const d=.283+j*.196+(k===1?.049:0)
    strip([[d,.001,k*.07],[d+.084,.042,k*.069],[d+.163,.001,k*.066]],j%2?green:bronze,.837,6,.076*k,-.045)
    strip([[d+.036,.001,k*.07],[d+.084,.021,k*.069],[d+.11,.001,k*.066]],j===2?honey:celadon,.919,2,.075*k,-.046)
   }
  }
  for(let j=0;j<3;j++){
   let d=.22+j*.186
   strip([[d,.001],[d+.111,.058],[d+.207,.002]],j===1?teal:honey,.971,1,0,-.057)
  }
 }
 // The guard flares towards the blade and inlays a single lozenge.
 strip([[-.124,.114],[-.055,.313],[.017,.374],[.112,.193],[.155,.137]],green,1,1,0,-.087)
 strip([[-.074,.219],[-.012,.389],[.036,.332]],gold,1,2,0,-.097)
 strip([[-.144,.014],[0,.141],[.19,.007]],honey,1,1,0,-.102)
 strip([[-.078,.004],[.017,.066],[.12,.006]],teal,1,1,0,-.103)
}
export function arsenal(p,a,b,t,boost){
 let n=b.count,stamp=b.launch,pose=p.pose
 const bloom=smooth(t,0,.347),decay=1-smooth(t,stamp+.72,stamp+1.471)
 let old=p.al
 const [soot,deep,foam,pale,rim,light]=p.w
 // Each rank has a hilt on either side. Preserve the central view and
 // the comet-shaped hole above the boot, even at full extension.
 if(decay>0){
  for(const k of sides){
   p.al=old*decay
   const lead=.27*sin(t*4.1+(pose?.phase||0))
   p.curve(k*.381,.364,-2.09,k*3.27,.046,-2.568,k*(3.16+lead),2.31,-.83,.186*bloom,deep,.696,0)
   p.curve(k*.694,.414,-2.17,k*3.84,.128,-2.748,k*3.118,2.401,-.87,.037*bloom,honey,.91,2)
   if(!p.low){
    for(let i=0;i<9;i++){
     let f=(i*.73+t*.941+(pose?.grain||0))%1
     let x=k*(1.104+1.623*i/8+.567*f),y=.348+f*f*(1.1+1.64*i/8),z=-1.914+.46*cos(i+f*3.421)
     p.oval(x,y,z,.017+.014*(i%3),.091,i%2?gold:celadon,sin(f*PI),-k*.33,.061,2,4)
    }
   }
  }
 }
 for(let rank=2;rank>=0;rank--){
  let fire=stamp+rank*.326
  let wind=smooth(t,.036*rank,.226+.077*rank),release=smooth(t,fire-.127,fire+.114)
  if(t>fire+.131)continue
  const flight=release*release,lit=smooth(t,fire-.419,fire-.102)
  for(let k of sides){
   let J=pose?.levels[rank+(k<0?0:3)]||0
   let offset=J*.119+rank+(pose?.phase||0),drift=(pose?.k||1)*k
   let sway=.049*sin(4.238*t+offset)
   const fitted=wind*(1-release),arc=(pose?.i||0)
   // The bow, low terrace, plume and shallow stagger all fold into
   // the same release vector before a cutting edge becomes active.
   const lateral=[.064*rank,.119*(1-rank),.113*rank,.137*drift][arc]
   const up=[-.071*rank,.167*rank,-.093*rank,.171*drift][arc]
   const splay=[.016*rank,-.092*rank,.073*(1-rank),.107*drift][arc]
   let x=k*(.85+wind*(.363+.587*rank)+.169*release+.052*cos(4.42*t+rank))
   let y=.432+wind*(.151+.319*(2-rank))+1.911*sway
   let z=-1.984+.249*rank-.089*wind+4.674*flight+.48*sin(t*5.13+rank)
   let angle=k*(.249+.42*rank+.063*cos(t*3.875+rank))
   let tilt=-.104+.22*wind+.087*rank+1.277*release
   x+=k*fitted*(lateral+.114*J)
   y+=fitted*(up+.19*J+.051*cos(4.6*t+offset))
   z+=fitted*(.369*J+.338*drift)
   angle+=k*fitted*(splay+.053*J)
   tilt+=fitted*(.132*J+.026*rank)
   p.al=old*wind*(1-smooth(release,.58,1))
   let h=(.971-rank*.102)*(.473+.527*wind)*(1+.037*J*fitted)
   y=Math.max(y,.131+.852*h*cos(angle)*cos(tilt))
   const dx=sin(angle)*cos(tilt)*2.09*h,dy=cos(angle)*cos(tilt)*2.09*h
   p.path([[x-.248*k,y-.326,z,.011],[x,y,z,.174],[x+dx*.53,y+dy*.51,z+.34,.265],[x+dx,y+dy,z+.41,.054]],
     celadon,.437+.361*lit,3)
   const o=p.al
   if(!p.low){
    p.al=o*.653
    jian(p,x+k*(.248+.094*drift),y-.051,z+1.35,angle+k*(.21+.1*J),tilt+.358,h*.801,.17,true,t+rank)
    p.al=o*.49
    jian(p,x+k*(.464+.161*J),y+.273,z+2.673,angle+k*(.372+.047*J),tilt+.116,h*.659,lit,true,t+rank)
   }
   p.al=o*.936
   p.curve(x,y,z,x+dx*.27-.119*k,y+dy*.58,z+.151,x+dx*1.073,y+dy*1.082,z+.33,.148,green,.74,0)
   jian(p,x,y,z,angle,tilt,h,lit,p.low,t+rank)
   if(!p.low){
    const gleam=(t*.91+rank*.303+k*.073+1+J*.114)%1
    const g=(.261+gleam*1.762)*h
    const dx=sin(angle)*cos(tilt),dy=cos(angle)*cos(tilt),dz=sin(tilt)
    const x0=x+dx*g,y0=y+dy*g,z0=z+dz*g-.099
    let e=.651*sin(PI*gleam)
    p.curve(x0-.096*k,y0+.034,z0,x0,y0,z0,x0+.147*k,y0-.07,z0,.063,ivory,e,2,0,.61,.17,5)
    p.oval(x0,y0,z0,.078,.319,milk,e*.57,-angle,-tilt,3,8)
    if(release>.05){
     let u=release
     const end=z-1.46-2.589*u,al=sin(PI*u)
     p.curve(x,y,z,x+.142*k,y-.12,end+1,x+k*.471,y-.67,end,.183,celadon,.781*al,0,2,.49,.02,8)
     p.curve(x,y+.111,z,x+.153*k,y-.036,end+.751,x+k*.662,y-.611,end,.047,honey,.908*al,2,2,.21,.02,9)
    }
   }
   if(lit>.3&&!p.low){
    let d=2.11*h*cos(tilt)
    const ex=x+d*sin(angle),ey=y+d*cos(angle),ez=z+2.11*h*sin(tilt)
    const spark=lit*(.217+.783*sin(PI*clamp((t-fire+.255)/.319))**2)
    p.oval(ex,ey,ez,.422,.374,honey,.387*spark,-.17,0,3,9)
    p.oval(ex,ey,ez,.518*spark+.082,.021,ivory,lit,-.171,0,2,6)
    p.oval(ex,ey,ez,.02,.321*spark+.051,honey,lit,-.19,0,2,6)
    p.oval(ex,ey,ez,.109,.054,milk,spark,.684,0,2,6)
    for(let j=0;j<6;j++){
     const u=(t*3.423+j*.371+1+J*.476)%1,q=sin(PI*u)
     const hx=ex+k*(.221+.281*sin(j*5.184))*u,hy=ey+(.268+.432*cos(j*6.717))*u
     p.oval(hx,hy,ez-.67*u,.017,.082*(1-u),j%2?gold:ivory,q*lit,-k*.674,.119,2,4)
    }
   }
  }
 }
 p.al=old
 // Empty scabbards leave fine twin lines on the water.
 for(let k of sides)for(let i=0;i<(p.low?1:3);i++){
  let age=(t*1.648+i*.333)%1,w=(.4+.69*boost)*(1-age)
  let x=k*(.914+.106*i+.234*age)
  p.curve(x,.32,-1.83,x+.29*k,.26+age*.394,-3.18,x+.081*k,.415+age*.779,-5.753,.071*w,
   i===1?honey:teal,.812,0,0,.316,.017)
 }
}
export function volley(p,m){
 let t=m.age,i=m.i
 let take=smooth(t,0,.271)
 let vx=(m.aim-m.origin-m.side*3.1)*.031*(1-take)
 for(let k of (p.low?[0]:[-1,1,0])){
  const pos=p.inkTail,side=pos?.k||1,j=pos?.levels[(m.i||0)%6]||0
  let g=k*(.37-.154*take+.087*j),h=1.134+.287*k*side+.106*j*k
  const x=g+m.side*.071,y=h+.342*(1-take)
  let length=(3.712+take*5.416)*(1+.184*j)
  p.curve(x,y,.187,x-vx,y+.467,-1.86,x-1.42*vx+.16*k,y+.78*(1-take),-length,
   k?.183:.289,green,.872,0,2,.442,.001,8)
  p.curve(x,y+.03,.157,x-vx,y+.513,-1.906,x-1.65*vx+.19*k,y+.806*(1-take),-length*.93,
   .088,k?celadon:honey,.96,2,2,.886,.013,8)
  jian(p,x,y,-.427,k*.4,1.29+.137*take,.77+.11*(1-abs(k)),1,p.low||!!k,t)
 }
 p.curve(0,.073,1.9,0,.082,-3.08,-vx,.092,-7.31,.214,celadon,.774,0,1)
}
