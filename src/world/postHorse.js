// An articulated postal horse in side elevation. +X is forward, +Z points
// towards the race. All joints are in the same local frame as the saddle.
import * as T from 'three'
import {mix,smooth,clamp,mod} from '../data.js'
import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {relief,carved,beam,chain,jewel} from './toolkit.js'
import {articulate,buildPart} from './movingPart.js'
import {gallop,positionOf,horseEdge,curtain,postRoad} from '../courier.js'
const {cos,sin,atan2,acos,sqrt,hypot,max,min}=Math
const black='#241c25',welt='#402229',tan='#8b4732',chestnut='#b1623b'
const pale='#d6d2c7',milk='#fff3d8',cap='#273147',mist='#76a9b7'
const apricot='#da9a42',gold='#ffcc6e',lake='#133e54',seal='#791f22',red='#c93929',silk='#f4532c'
const horse=[['#6c2d24','#8e4734',black],['#c4c8c3',pale,'#3b3c4c']]
const both=[-1,1],park={x:0,y:-3900,z:0}
const at=(x,y,z=0)=>({x,y,z})
// Cross-sections permit full silhouettes from above and behind.
function sweep(b,form,col,steps=11,z=0,lum=1){
 relief(b,(u,v)=>{
  let [x,y,w,h,bank=0]=form[Math.round(u*(form.length-1))]
  return [x+bank*cos(v*TAU),y+h*cos(v*TAU),z+w*sin(v*TAU)]
 },form.length-1,steps,col,0,(u,v)=>lum*(.901+.325*cos(v*TAU)+.094*sin(6*u)))
}
function horseBody(b,n){
 const [shade,coat,mane]=horse[n]
 const lip=n?'#867375':'#543339'
 sweep(b,[[-.97,1.237,.045,.077],[-.914,1.219,.171,.243],[-.758,1.187,.291,.404],[-.611,1.18,.34,.443],[-.362,1.173,.314,.438],[-.116,1.186,.29,.386],[.147,1.188,.313,.403],[.354,1.209,.336,.435],[.487,1.25,.296,.424],[.597,1.281,.249,.319],[.688,1.33,.22,.274],[.765,1.397,.129,.197],[.811,1.422,.044,.071]],coat,14)
 sweep(b,[[.248,1.317,.244,.261,-.039],[.524,1.491,.244,.351,-.093],[.663,1.633,.21,.368,-.083],[.817,1.807,.176,.296,-.071],[1.067,1.932,.156,.214,-.038],[1.216,1.982,.133,.142]],coat,11)
 sweep(b,[[.997,1.939,.079,.161],[1.117,1.913,.161,.218,-.017],[1.241,1.901,.19,.229,-.037],[1.384,1.857,.172,.18,-.03],[1.497,1.779,.127,.141],[1.657,1.668,.11,.127],[1.714,1.632,.116,.129],[1.79,1.60,.087,.079],[1.802,1.588,.051,.032]],u=>u>.681?lip:coat,12)
 carved(b,[[.349,1.597,0,.087],[.623,1.957,.024,.094],[.938,2.159,0,.073],[1.173,2.148,-.018,.085],[1.317,2.103,-.014,.041]],mane,.073,7,2)
 const saddle=(s,side,v)=>{
  let [x,y,z]=s
  return [x,y-v*.197,side*(z+.017*v)]
 }
 const blanket=[[-.648,1.588,.186],[-.519,1.526,.271],[-.111,1.478,.341],[.18,1.455,.314],[.38,1.516,.261]]
 for(let k of both){
  const a=(x,y,z)=>[x,y,k*z]
  const chain2=(path,c,r=.022)=>chain(b,path.map(([x,y,z,w])=>[x,y,z*k,w??r]),c,r,4)
  for(let j=0;j<8;j++){
   let u=j/8,base=a(.54+.659*u,1.819+.317*sin(u*1.962),.032)
   const spin=.039*sin(2.214*j)
   b.quad(base,a(base[0]+.076,base[1]+.081,.026),a(base[0]-.213,base[1]+.165+spin,.116),a(base[0]-.229,base[1]+.162+spin,.089),mane,.759+.353*u)
  }
  chain2([[1.109,2.055,.079,.079],[1.106,2.191,.134,.071],[1.187,2.387,.189,.004]],mane)
  b.quad(a(1.151,2.203,.154),a(1.099,2.235,.116),a(1.183,2.36,.188),a(1.19,2.34,.195),tan)
  jewel(b,...a(1.312,1.941,.181),.048,.036,.024,black,7,4)
  jewel(b,...a(1.325,1.952,.206),.013,.012,.009,milk,5,3)
  jewel(b,...a(1.715,1.676,.10),.043,.021,.012,black,7,4)
  chain2([[1.175,2.107,.126],[1.204,1.922,.212],[1.303,1.762,.182],[1.599,1.604,.127],[1.672,1.759,.048]],seal,.027)
  chain2([[1.345,2.069,.094],[1.237,1.966,.193],[1.311,1.786,.194],[1.483,1.709,.141]],apricot,.014)
  jewel(b,...a(1.302,1.78,.194),.056,.061,.03,gold,8,4)
  chain2([[1.606,1.567,.129],[1.382,1.45,.184],[.937,1.472,.269],[.511,1.819,.187]],welt,.013)
  // Breastplate, recurved pad and cylindrical letter tube.
  chain2([[.322,1.63,.141],[.473,1.473,.312],[.566,1.226,.299],[.717,1.109,.149],[.779,1.17,0]],seal,.047)
  for(let j=0;j<4;j++){
   jewel(b,...a(.49+.051*j,1.426-.093*j,.324-.026*j),.032,.048,.022,gold,6,3)
  }
  chain2([[-.611,1.381,.279],[-.763,1.495,.234],[-.967,1.254,.134],[-.931,1.064,.179]],welt,.034)
  for(let j=1;j<blanket.length;j++){
   let l=blanket[j-1],r=blanket[j]
   const panel=(u,v,c)=>b.quad(saddle(l,k,u),saddle(l,k,v),saddle(r,k,v),saddle(r,k,u),c)
   panel(-.23,.814,seal);panel(.814,.94,gold);panel(.94,1.374,lake);panel(1.374,1.55,apricot)
  }
  let p=a(-.611,1.476,.281),q=a(-.277,1.604,.284)
  beam(b,p,q,.082,seal,.082,9,skin.wood)
  for(let side of [0,.68,.93]){
   const m=t=>p.map((x,j)=>mix(x,q[j],t))
   beam(b,m(side),m(side+.09),.093,gold,.098,7)
  }
  for(let j=0;j<6;j++){
   let x=-.51+j*.104
   b.quad(a(x,1.242,.36),a(x+.029,1.228,.36),a(x+.011,1.097+.052*cos(j),.381),a(x-.014,1.194,.379),j%2?red:gold)
  }
 }
 jewel(b,-.077,1.563,0,.438,.135,.334,welt,12,6)
 jewel(b,-.386,1.692,0,.098,.136,.301,seal,9,5)
 jewel(b,.219,1.663,0,.114,.113,.271,seal,9,5)
 // Distinct white blaze and lifted nape.
 b.quad([1.371,2.067,-.061],[1.371,2.067,.061],[1.657,1.809,.031],[1.657,1.801,-.026],n?mist:milk)
}
function rider(b){
 // The coat opens below the girdle. Its tail and the knot on the
 // shoulders stream back along the gallop. Boots follow the stirrups.
 jewel(b,-.151,1.793,0,.248,.226,.234,lake,10,6)
 const part=(p,q,r,c,R=r,n=8)=>beam(b,p,q,r,c,R,n)
 const neck=[.144,2.294,0]
 part([-.174,1.817,0],neck,.148,lake,.201)
 part([-.085,1.939,0],[-.045,2.012,0],.188,welt,.19,11)
 part([-.019,2.034,0],[.113,2.251,0],.174,red,.207,9)
 part([.109,2.257,0],[.182,2.355,0],.156,seal,.131,10)
 jewel(b,.212,2.427,0,.119,.168,.131,'#d2996e',10,7)
 jewel(b,.176,2.518,0,.164,.14,.157,cap,12,5)
 b.pole(.193,0,2.471,.039,.209,black,.237,15)
 b.pole(.182,0,2.51,.108,.234,cap,.125,14)
 b.pole(.182,0,2.607,.036,.141,apricot,.101,12)
 jewel(b,.173,2.663,0,.068,.072,.072,red,8,5)
 part([.089,2.691,.024],[.014,2.828,.019],.024,gold)
 for(let j=0;j<5;j++){
  let y=2.796+j*.016
  b.quad([.082,2.63,.029],[.031,2.796,.019],[.014-.186*j,y+.051*sin(j),.021],[-.141-.126*j,y-.024,.024],j%2?red:silk)
 }
 for(let k of both){
  const p=(x,y,z)=>[x,y,z*k]
  part(p(-.138,1.789,.145),p(.159,1.461,.361),.144,lake,.112)
  part(p(.113,1.503,.354),p(-.086,1.083,.429),.093,cap,.064,8)
  part(p(-.036,1.287,.416),p(-.089,1.202,.441),.096,apricot,.091,7)
  part(p(-.121,1.106,.438),p(.112,1.099,.438),.081,black,.048,8)
  chain(b,[p(-.031,1.68,.297),p(.019,1.32,.438),p(.05,1.052,.487),p(-.023,1.039,.413),p(-.078,1.131,.367)],apricot,.018,4)
  let shoulder=p(.073,2.194,.201),elbow=p(.098,1.988,.288),grip=p(.511,1.82,.185)
  part(shoulder,elbow,.116,red,.094)
  part(elbow,grip,.081,seal,.057)
  part(p(.317,1.905,.246),p(.396,1.87,.226),.083,gold,.071)
  jewel(b,...grip,.05,.051,.044,tan,6,4)
  jewel(b,...shoulder,.139,.103,.152,seal,9,5)
  // Diagonal leather satchel strap and fur-lined collar.
  chain(b,[p(-.068,1.982,.177),p(.009,2.191,.226),p(.174,2.273,.174)],apricot,.023,5)
  chain(b,[p(.195,2.465,.134),p(.153,2.346,.138),p(.246,2.326,.071)],black,.013,4)
  jewel(b,...p(.303,2.439,.081),.011,.008,.009,black,5,3)
 }
 // A long document case behind the shoulder.
 part([-.129,1.76,-.251],[-.21,2.442,-.238],.063,welt,.066)
 part([-.201,2.387,-.238],[-.218,2.478,-.231],.077,apricot)
}
// All four legs have different phases of the same collected gallop.
// Keep the hoof stationary during stance and clear it over the following
// stride. Solve the knee (foreleg) or the hock (hind leg) by triangle.
// Pin the foot in the world frame during contact. A short blend into
// the next bound rounds off the transition without sliding on a bend.
function planted(guide,d,along,side){
 const pose=laneFrame(guide.track,guide.distance+d)
 const {turn:u,grade:q}=pose
 const x=(pose.p.x-guide.p.x)/horseSize+cos(u)*cos(q)*along+sin(u)*side
 const z=(pose.p.z-guide.p.z)/horseSize-sin(u)*cos(q)*along+cos(u)*side
 const y=(pose.p.y-guide.p.y)/horseSize+sin(q)*along
 const a=guide.turn,h=guide.grade,l=x*cos(a)-z*sin(a)
 return {x:cos(h)*l+y*sin(h),y:cos(h)*y-l*sin(h),z:x*sin(a)+z*cos(a)}
}
export function legPose(phase,front,side,wave,angle,stride,guide){
 const u=mod(phase-(front?.387:0)-(side>0?.164:0),1),hold=.218
 const reach=front?.104:-.048
 const jointX=front?.471:-.612,jointY=(front?1.268:1.191)
 const hipX=jointX*cos(angle)-(jointY-1.22)*sin(angle),hipY=1.22+wave+jointX*sin(angle)+(jointY-1.22)*cos(angle)
 let air=clamp((u-hold)/(1-hold)),loop=TAU*air
 let foot=jointX+reach+stride*(.5*hold-u)
 if(u>hold){
  const half=stride*.5*hold
  foot=jointX+reach-half*cos(PI*air)-.146*sin(loop)
 }
 const tuck=Math.pow(sin(PI*air),2)
 let y=.076+(front?.396:.285)*tuck+.061*sin(loop*2)*tuck
 const mount=side*(front?.166:.193)
 let z=mount
 if(guide){
  const when=u>.652?u-1:u
  const grab=1-smooth(Math.abs(when-hold*.5),hold*.5,hold*.5+.046)
  if(grab>.00001){
   const d=(hold*.5-when)*postRoad.speed/2.097
   const world=planted(guide,d,jointX+reach,mount)
   foot=mix(foot,world.x,grab)
   y+=world.y*grab
   z=mix(z,world.z,grab)
  }
 }
 const fore=front?1:-1
 const x=foot-.074+.023*tuck
 const up=y+.093
 const dx=x-hipX,dy=up-hipY
 const a=front?.636:.646,b=front?.652:.572
 const len=hypot(dx,dy)
 const tilt=atan2(dy,dx)
 const step=acos(clamp((a*a+len*len-b*b)/(2*a*len),-.9999,.9999))
 const alpha=tilt+fore*step
 let h=len>a+b?len*a/(a+b):a
 let cx=hipX+h*cos(alpha),cy=hipY+h*sin(alpha)
 return {hipX,hipY,cx,cy,x,up,foot,y,z,tuck,hit:u<=hold,u,extension:len/(a+b)}
}
export const horseSize=1.616
export function hoofLine(t,d){
 const road=t.sample(d),x=horseEdge(d,road.left),h=curtain(d)
 // A parallel, narrow ramp, not another branch for the cars.
 const pt=t.sample(d,x)
 pt.y=road.y-road.bank*road.left+.796-7.92*(1-h)
 return pt
}
export function laneFrame(t,d){
 const p=hoofLine(t,d),to=hoofLine(t,d+.849),back=hoofLine(t,d-.849)
 let dx=to.x-back.x,dz=to.z-back.z,run=hypot(dx,dz),dy=to.y-back.y
 return {p,turn:atan2(-dz,dx),grade:atan2(dy,run),span:hypot(run,dy)/1.698}
}
export function strideFrame(t,d,time,i){
 const line=laneFrame(t,d),phase=gallop(time,i),u=TAU*phase
 const stride=postRoad.speed*line.span/(horseSize*2.097)
 const bump=.063*cos(u+.953)+.024*cos(u*2+.851)
 const angle=.079*sin(u+.76)
 const mode=-.423*angle
 const saddleOffset=bump+.011*cos(u*2+.419)
 return {...line,track:t,distance:d,phase,u,stride,bump,angle,mode,saddleOffset}
}
function legs(o,n,front,side){
 const [shade,coat,mane]=horse[n]
 const bx=(name,fn,shades=n)=>articulate(o,buildPart(o,'postal'+name+shades,fn,o.wood,146),park)
 const upper=bx(front?'chest':'rump',b=>{
  const r=front?.147:.183,h=front?.137:.181
  beam(b,[-.057,0,0],[1,0,0],r,coat,.078,8)
  jewel(b,.234,.0,.0,.357,h,h*.914,coat,9,5)
  jewel(b,1,0,0,.117,.088,.084,shade,7,5)
 })
 const lower=bx('leg',b=>{
  beam(b,[0,0,0],[.71,.0,.0],.086,shade,.043,8)
  beam(b,[.699,0,0],[1,0,0],.047,n?milk:black,.058,7)
  jewel(b,1,0,0,.116,.071,.058,n?milk:mane,7,4)
 })
 const foot=bx('hoof',b=>{
  beam(b,[-.087,.136,.0],[-.006,.026,0],.049,n?milk:tan,.064,6)
  b.pole(.008,0,-.077,.099,.084,black,.063,8)
  b.pole(.008,0,-.065,.022,.083,'#674945',.079,8)
 })
 const z=side*(front?.166:.193)
 const place=(show,x,y,a,h,za,zb,m)=>{
  const len=hypot(a-x,h-y)
  show(at(x,y,za),0,[hypot(len,zb-za),1,1],atan2(h-y,a-x),0,m)
 }
 return (pose,m)=>{
  const p=legPose(pose.phase,front,side,pose.bump,pose.angle,pose.stride,pose)
  place(upper,p.hipX,p.hipY,p.cx,p.cy,z,z,m)
  place(lower,p.cx,p.cy,p.x,p.up,z,z,m)
  foot(at(p.foot,p.y,p.z),0,1,.213*p.tuck,0,m)
  return p
 }
}
const obj=new T.Object3D(),tmp=new T.Vector3()
export function mounted(o,n,i,woven){
 const member=(name,draw,reach=177)=>articulate(o,buildPart(o,'postal'+name,draw,o.wood,reach),park)
 const bodies=member('horse'+n,b=>horseBody(b,n))
 const person=member('coats',rider)
 const hair=member('tail'+n,b=>{
  for(let j=0;j<4;j++){
   let w=(j-1.5)*.059
   chain(b,[[0,.0,0,.072],[-.247,.111+w,0,.081],[-.679,.049+w,w,.061],[-1.052+.073*cos(j),-.124+2*w,w*1.46,.022],[-1.212+.171*sin(j),-.114+2.41*w,w,.004]],horse[n][2],.056,4)
  }
 })
 const joints=[]
 for(let front of [0,1])for(let side of both)joints.push(legs(o,n,front,side))
 const cape=woven.cut(12,.459,seal,red,1.763,false,0)
 const ribbon=woven.cut(16,.12,red,apricot,1.723)
 const vane=woven.cut(14,.126,apricot,silk,2.147)
 const flag=member('pennon',b=>{
  beam(b,[-.332,1.496,-.121],[-.743,3.084,-.147],.032,welt,.021,6)
  jewel(b,-.742,3.121,-.146,.053,.088,.056,gold,7,5)
  b.pole(-.747,-.149,3.116,.163,.041,red,.007,6)
 })
 const shadow=member('shadow',b=>{
  for(let j=0;j<12;j++){
   let pt=k=>[cos(k*PI/6),.016,sin(k*PI/6)*.293]
   b.quad([0,.016,0],pt(j),pt(j+1),[0,.016,0],'#7992ab')
  }
 },93)
 let prev=false
 return (time,visible,flakes)=>{
  if(!visible&&!prev)return
  prev=visible
  const s=positionOf(time,i)
  const q=strideFrame(o.t,s,time,i),{u,bump,angle,mode}=q
  let a=cos(angle),l=sin(angle)
  obj.position.copy(visible?q.p:park)
  obj.rotation.set(0,q.turn,q.grade,'YXZ')
  obj.scale.setScalar(horseSize)
  obj.updateMatrix()
  let m=obj.matrix
  bodies(at(1.22*l,bump+1.22*(1-a)),0,1,angle,0,m)
  const x=1.861*sin(mode),y=q.saddleOffset+1.864*(1-cos(mode))
  person(at(x,y),0,1,mode,0,m);flag(at(x,y),0,1,mode,0,m)
  hair(at(-.901,bump+1.406-.901*l),.14*sin(.444*u),1,.049+.18*sin(u-.37),0,m)
  shadow(at(0,0,0),0,1,0,0,m)
  for(let [k,leg] of joints.entries()){
   const foot=leg(q,m)
   if(!visible||!flakes||foot.u<.12||foot.u>.841||s<543||s>934)continue
   const pan=foot.u-.12
   for(let j=0;j<7;j++){
    const seed=i+4.132*k+j*2.395
    const back=pan*q.stride*(1.246+sin(seed)*.273)
    const c=(k%2?.182:-.212)+pan*.744*sin(seed)
    const f=(k>1?.574:-.62)-back
    const h=.038+sin(pan*PI/.75)*(.354+.217*cos(seed*2))
    tmp.set(f,h,c).applyMatrix4(m)
    const size=(1.1-pan)*(.031+.032*sin(seed+.136))
    const dx=tmp.x-q.p.x,dz=tmp.z-q.p.z
    flakes.leaf(q.p,dx*q.p.right+dz*q.p.sin,tmp.y-q.p.y,dz*q.p.right-dx*q.p.sin,size,size*1.731,seed+pan*3,pan+seed,k%2,.62-.74*pan)
   }
  }
  for(let k=0;k<=cape.count;k++){
   const d=k/cape.count
   const f=.042*sin(.917*u-9*d)
   tmp.set(-.033-1.329*d,2.261+bump*(1-d)+d*(-.509+.099*cos(.79*u-4.38*d)+f),.146*d*sin(.416*u+5.71*d)).applyMatrix4(m)
   cape.section(k,tmp,.481+.532*sin(2.23*d),d*.274*sin(.517*u+3.24*d))
  }
  for(let strip of [vane,ribbon]){
   const narrow=strip===ribbon
   for(let k=0;k<=strip.count;k++){
    const d=k/strip.count,w=.798*u-9*d
    const h=(narrow?2.664:3.026)+bump*(1-.773*d)+d*(.129*sin(w)-.173)
    tmp.set((narrow?-.61:-.73)-d*(narrow?1.713:2.044),h,-.134+d*.231*cos(.513*w)).applyMatrix4(m)
    strip.section(k,tmp,1-.394*d,PI*.5+.24*sin(w))
   }
  }
 }
}
