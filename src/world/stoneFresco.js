import * as T from 'three'
import {canvas,texture,geom,basic,PI,TAU} from '../util.js'
import {rng,smooth,mix,clamp} from '../data.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
const {sin,cos,abs,exp,max,min}=Math
const both=[-1,1]
const earth='#b19464',ink='#31271e',light='#f4d38c',ash='#63482e'
const lacquer='#903e1f',azurite='#394b3c',iron='#27261d',sand='#ddac66'

function carving(){
 // Painted from the foot of the valley towards the head. Each gesture
 // has its own line of action. The rope links the last three figures.
 const w=3072,h=384,g=canvas(w,h),R=rng(617843)
 const path=(d,c=ink,l=0)=>{
  let p=new Path2D(d)
  if(l){g.lineWidth=l;g.strokeStyle=c;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
 }
 g.lineCap='round';g.lineJoin='round'
 const oval=(x,y,rx,ry,c=ink)=>{
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=c;g.fill()
 }
 const spot=(x,y,r,m,s,fn)=>{
  g.save();g.translate(x,y);g.rotate(r);g.scale(m,s);fn();g.restore()
 }
 const cut=(d,c=ink,u=3,a=light)=>{
  g.save();g.translate(-1.3,-2.1);path(d,a,4.2);g.restore()
  path(d,c);path(d,iron,u)
 }
 const line=(d,c=light,u=2.13)=>path(d,c,u)
 const wave=(x,y,m,k)=>spot(x,y,0,m*k,m,()=>{
  path('M-170 2Q-81 11 -52 -8C-29 -24 -13 -42 11 -36Q32 -31 27 -14C22 -1 -5 -2 -5 -15Q-3 -24 8 -19Q3 -14 10 -11Q18 -10 20 -17C23 -30 -1 -34 -13 -23Q-34 -4 -40 -2Q-73 13 -170 2Z',ash)
  path('M-104 17C-20 17 -57 1 -12 -11C-34 3 -25 24 -104 17Z',ink)
  path('M-7 -2Q9 6 30 -10Q52 -22 76 -19C35 -16 28 18 -7 -2Z',lacquer)
  path('M-142 3Q-55 11 -34 -16',light,2.44)
 })
 const tuft=(x,y,z,c)=>spot(x,y,-.12,z,z,()=>{
  for(let k of [-1,0,1])path('M0 0 Q'+(9*k-13)+' -31 '+(36*k-4)+' -45Q'+(17*k-4)+' -14 0 0Z',c)
  line('M2 0L-37 -28M2 0L41 -26',ash,3.2)
 })
 // Split ridges form one continuous ground behind the figures.
 for(let j=0;j<2;j++)for(let i=0;i<20;i++){
  let x=i*167+R()*84-109,y=255+82*R()+j*38
  let z=.64+R()*1.339
  spot(x,y,0,(R()>.5?1:-1)*z,z,()=>{
   path('M-115 2L-75 -21L-52 -33L-19 -88L-8 -91L9 -137L25 -109L33 -73L57 -106L65 -82L98 -34L141 -5L43 17L-115 2',j?'#8c613d80':'#73533973')
   path('M-115 2L-75 -21L-52 -33L-19 -88L-8 -91L9 -137L25 -109L33 -73L57 -106L65 -82L98 -34L141 -5',j?ink:ash,3.5)
   for(let p=0;p<5;p++)path('M'+(10+p*2)+' '+(-124+p*6)+'l-21 41l-11 6l-19 47',j?ash:earth,1.866)
   path('M57 -104L34 -71L11 -33L53 -64L48 -49Z',ash)
  })
 }
 for(let [x,y,m,d] of [[218,119,.84,1],[522,184,.93,-1],[1152,129,.62,1],[1506,69,.834,-1],[1962,121,.91,-1],[2154,75,.92,1],[2531,146,.95,-1],[2864,109,1.32,-1]])wave(x,y,m,d)

 // A workman's swept knot, brow, nose and pointed chin in profile.
 function head(x,y,a,k=1){
  spot(x,y,a,k,1,()=>{
   cut('M-11 10Q-25 0 -18 -16Q-11 -37 10 -28L19 -21L20 -14L26 -7L22 -4L23 6L17 11L14 18L3 14L3 30L-18 23L-12 9Z',sand)
   path('M-16 14L-28 -9Q-31 -24 -23 -31Q-11 -40 8 -33L20 -27L19 -19Q5 -19 -1 -10L-4 -1L-14 -7L-12 9Z')
   path('M-14 -31L-21 -44Q-14 -48 -4 -44L3 -34L-8 -28Z',iron)
   line('M-26 -16Q-2 -21 18 -24',lacquer,5.39)
   line('M-24 -13L16 -22',light,2.38)
   line('M-7 -8Q-12 -15 -15 -9Q-17 -3 -8 2M10 -11L18 -13M18 -1L22 0',ink,2.62)
   path('M6 1Q12 5 21 3L17 12L9 21L2 15Z')
   path('M-23 -21C-54 -16 -54 -47 -88 -25Q-65 -33 -56 -23Q-48 -10 -26 -11Z',lacquer)
  })
 }
 function link(a,b,r,R,c){
  let x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y)
  spot(a[0],a[1],Math.atan2(y,x),1,1,()=>{
   cut('M3 '+(-r)+' Q'+(.57*h)+' '+(-r*1.14)+' '+h+' '+(-R)+' Q'+(h+1.3*R)+' 0 '+h+' '+R+' L0 '+r+' Q'+(-r)+' 0 3 '+(-r)+'Z',c,2.3)
   line('M8 '+(-r*.714)+' L'+(.89*h)+' '+(-R*.64),light,1.9)
  })
 }
 function arm(a,e,b,c){
  link(a,e,21,13,c)
  link(e,b,11,7,sand)
  oval(...b,11,10,ink);oval(b[0]+1,b[1]-2,9,7,sand)
  for(let j=-1;j<=1;j++)line('M'+(b[0]+4*j)+' '+(b[1]-7)+'l1 6',ash,1.6)
 }
 function leg(a,e,b,c){
  link(a,e,26,19,c)
  link(e,b,16,9,ink)
  for(let j=.23;j<.93;j+=.128){
   let x=mix(e[0],b[0],j),y=mix(e[1],b[1],j)
   line('M'+(x-7)+' '+(y+4)+'l14 -9',earth,2.68)
  }
  spot(...b,0,1,1,()=>cut('M-9 -8L5 -7L19 1L32 -3L25 8L-13 8Z'))
 }
 function worker(x,y,r,s,k,headAngle,elbow1,fist1,elbow2,fist2,knee1,heel1,knee2,heel2,tint){
  spot(x,y,0,s*k,s,()=>{
   leg([12,1],knee1,heel1,azurite)
   leg([-13,0],knee2,heel2,ink)
   let shoulder=[85*sin(r),-85*cos(r)]
   arm(shoulder,elbow1,fist1,tint)
   spot(0,0,r,1,1,()=>{
    head(9,-113,headAngle)
    cut('M-20 -99L-3 -104L26 -96Q44 -74 30 -59L18 -35L27 -10L52 12Q16 40 -12 31L-54 18L-77 0Q-38 8 -28 -18Q-22 -38 -38 -74Q-38 -94 -20 -99Z',tint)
    path('M-25 -98Q11 -83 26 -58L26 -51Q8 -71 -33 -82Z',earth)
    path('M22 -94Q-3 -67 -31 -51L-28 -39Q-1 -58 30 -86Z',sand)
    line('M-41 12 Q-4 21 39 9M-32 21Q8 34 47 14M-22 -28L15 -41',earth,2.44)
    cut('M-28 -27Q7 -14 24 -28L29 -14Q7 -3 -31 -16Z',lacquer,2.24)
    path('M-26 -26Q-41 -42 -78 -22Q-102 -14 -126 -37Q-110 -3 -76 -11Q-42 -27 -26 -17Z',lacquer)
    line('M-39 -21Q-102 0 -125 -25',ink,2.551)
    for(let q of [-1,1])line('M'+q*6+' -4l'+q*5+' 18')
   })
   arm([shoulder[0]-13,shoulder[1]+4],elbow2,fist2,tint)
  })
 }


 function rock(x,y,a,m,s){
  spot(x,y,a,m,s,()=>{
   cut('M-96 0L-78 -44L-61 -55L-66 -103L-37 -112L1 -174L18 -177L41 -109L69 -78L77 -45L95 -4L56 5L-46 13Z',azurite,4.2)
   path('M-92 -1L-60 -42L-31 -57L-53 -89L-18 -86L8 -150L22 -94L12 -64L61 -34L72 -14L-11 4Z',ash)
   line('M-79 -12L-56 -44L-35 -49L-59 -98L-25 -101L9 -159L27 -107L14 -67L58 -41L67 -20',earth,5.86)
   line('M-28 -60L11 -73L-17 -43L23 -39L-16 -19',ink,4.33)
   for(let j=0;j<7;j++)line('M'+(23+j*4)+' '+(-90+j*6)+'l11 22',sand,1.73)
  })
 }
 const rod=(x,y,a,b,s=7)=>{
  line('M'+x+' '+y+'L'+a+' '+b,iron,s*2.21)
  line('M'+(x-2)+' '+(y-3)+'L'+(a-2)+' '+(b-3),earth,s*.71)
 }
 // Two axes attack the same fissure from opposite sides.
 rock(618,329,-.162,1.51,1.53)
 rod(382,180,508,75)
 spot(506,76,1.02,1,1,()=>cut('M-25 -42L23 -42L17 0L31 29Q5 46 -31 31L-16 1Z',azurite))
 worker(331,211,.381,1.087,1,-.286,[61,-90],[121,-91],[54,-36],[77,-52],[97,19],[94,101],[-67,58],[-134,104],lacquer)
 rod(788,193,742,37)
 spot(742,41,-.251,1,1,()=>cut('M-54 -15L32 -17L36 16L-55 19Z',azurite))
 worker(874,224,-.142,1.05,-1,.358,[33,-123],[111,-130],[31,-49],[87,-66],[91,32],[121,98],[-64,34],[-118,102],ink)
 for(let j=0;j<36;j++){
  let a=TAU*R(),r=118+R()*106,x=598+cos(a)*r,y=166+sin(a)*r*.617
  if(y<27||x<517||x>719)continue
  spot(x,y,R()*PI,.23+R()*.672,.24+R()*.736,()=>cut('M-6 -18L14 8L-4 13L-11 -3Z',earth))
 }
 // The third shoulder forces up a long pry. Two men haul in unison
 // while a spray of fragments falls off the far side of the stone.
 rock(1242,304,.164,1.607,1.426)
 rod(1227,316,1587,107,10.468)
 worker(1558,218,.736,1.092,-1,-.427,[111,-47],[87,-36],[46,-15],[43,-69],[83,32],[99,92],[-42,42],[-124,93],azurite)
 for(let j=0;j<3;j++){
  let d='M1182 '+(144+j*7)+'Q1287 '+(19+j*7)+' 1365 '+(85+j*7)+'L2490 '+(205+j*7)+'Q2568 '+(217+j*7)+' 2611 300'
  line(d,iron,6.2);line(d,sand,1.997)
 }
 worker(1988,215,-.283,1.076,-1,.808,[74,-76],[130,-67],[19,-29],[63,-50],[107,46],[149,101],[-55,28],[-74,107],lacquer)
 worker(2402,235,-.594,.983,-1,.886,[49,-76],[133,-48],[7,-28],[76,-38],[121,35],[184,83],[-33,59],[-99,98],ink)
 rock(2724,329,-.194,.928,1.22)
 for(let j=0;j<31;j++){
  let x=R()*w
  if(j%2===0)tuft(x,331+R()*21,.49+R()*.7,ash)
  spot(x,326+R()*15,.042*(R()-.511),.4+R(),.331+R(),()=>path('M-178 0Q8 -27 90 -9Q-12 -10 0 -3Q-60 -7 -178 0Z',iron))
 }
 for(let j=0;j<10;j++)spot(932+R()*404,32+R()*91,cos(j)*.27,.36+R()*.661,.46+R()*.671,()=>{
  path('M-45 3Q-14 -29 -3 -1Q18 -18 39 0Q23 -10 0 8Q-15 -16 -45 3Z',ink)
 })
 for(let j=0;j<2;j++)spot(0,j===0?353:23,0,1,j===0?1:-1,()=>{
  line('M104 13H2967',ink,5.47)
  line('M114 19H2958',sand,2.73)
  for(let x=104;x<2960;x+=63)spot(x,0,0,1,1,()=>{
   line('M0 9L15 1L31 9L47 1L63 9',ash,4.22)
   path('M22 1L31 -5L39 1L31 5Z',iron)
  })
 })
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<2600;j++){
  let x=R()*w,y=R()*h
  g.globalAlpha=R()*.762
  spot(x,y,(R()-.35)*.441,4.81+R()**3*41,.43+R()*2.13,()=>oval(0,0,1,1))
 }
 g.globalAlpha=1
 g.globalCompositeOperation='source-over'
 return texture(g.canvas,false,8)
}


function rubbed(o){
 // Leave gaps in worn ochre. The rim is a shallower, brighter cut on
 // the upper lip and holds a narrow stripe of shade along the bottom.
 const mat=basic('#fff',{map:carving(),transparent:true,side:T.DoubleSide,depthWrite:false})
 mat.onBeforeCompile=s=>{
  s.uniforms.granite={value:o.walls.map}
  s.fragmentShader='uniform sampler2D granite;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   vec4 stamp=texture2D(map,p);
   vec2 stepUV=vec2(.0006,.0041);
   float lip=texture2D(map,p-stepUV).a-texture2D(map,p+stepUV).a;
   float stone=texture2D(granite,vec2(3.1,.641)*p).r;
   float fibre=texture2D(granite,vec2(16.13,5.821)*p).g;
   float face=texture2D(granite,vec2(63.713,17.163)*p).r;
   float weight=smoothstep(-.011,.058,min(p.x,1.-p.x)+fibre*.033-.016);
   weight*=smoothstep(.008,.081,min(p.y,1.-p.y)+stone*.028-.013);
   float dry=smoothstep(.177,.543,.417*fibre+.411*stone+.257*face);
   vec3 slab=vec3(.703,.479,.246)*(.57*stone+.491*fibre+.36*face);
   vec3 grain=stamp.rgb*(.591+.497*fibre+.396*face);
   diffuseColor.rgb=mix(slab,grain,stamp.a);
   diffuseColor.rgb+=max(0.,lip)*vec3(.64,.44,.215);
   diffuseColor.rgb*=1.-.843*max(0.,-lip);
   diffuseColor.a=weight*mix(.621*dry,.767+.208*dry,max(stamp.a,abs(lip)));
  `)
 }
 mat.customProgramCacheKey=()=>'stone-rubbing'
 return o.light.receive(mat)
}
export function fiveHewn(o){
 const {t,terrain,at}=o,R=rng(63823),H=19.9,N=79,M=10
 const vs=[],ix=[],uv=[]
 const far=(p,u,x,h,k)=>{
  let q=local(p,-x,h,0)
  if(k)q.y=min(p.y-15,terrain.at(q.x,q.z)-8.76)
  return [q.x,q.y,q.z]
 }
 const material=rubbed(o)
 piece(o,'quarryBank',b=>{
  let old
  for(let j=0;j<=N;j++){
   const u=j/N,s=mix(10103.41,10253.75,u),p=t.sample(s)
   let w=p.width+7.47+.972*sin(s*.163)+.327*cos(s*.513)+1.19*sin(s*.072)
   let cut=sin(.063*s+.54),dip=2.93*sin(.184*s+.731)
   let shoulders=smooth(min(u,1-u),0,.119)
   let plateau=(1-shoulders)*5.378
   if(j%4===0)o.reserved.push({...local(p,-w,0,0),radius:8.43})
   let points=[]
   for(let i=0;i<=M;i++){
    let v=i/M
    let y=-2.18+v*H+.167*cos(.042*s+2.83*v)+.083*R()
    let x=w+plateau+.877*v+.153*R()+.116*sin(12*v+cut)
    let q=far(p,u,x,y),paint=local(p,-x+.044,y,0)
    let n=vs.length/3
    vs.push(paint.x,paint.y,paint.z);uv.push(u,v)
    points.push(q)
    if(i&&j)ix.push(n-M-2,n-M-1,n,n-M-2,n,n-1)
   }
   let crown=H+5.61+10.442*shoulders+3.71*cut+dip+.892*R()
   let above=[
    far(p,u,w+.647+plateau,H-1.968),far(p,u,w+.191+plateau,H-1.34),
    far(p,u,w+1.67+plateau,H+1.753+.62*R()),far(p,u,w+2.449+plateau,crown-2.41),
    far(p,u,w+4.237+plateau,crown),far(p,u,w+7.541+plateau,crown+.63),
    far(p,u,w+11.352+plateau,crown-.873),far(p,u,w+18.2+plateau,crown-8.341),
    far(p,u,w+19.71+plateau,-4,true)]
   let below=[far(p,u,w+7.36+plateau,0,true),far(p,u,w+1.31+plateau,-10),far(p,u,w-.266+plateau,-3.409)]
   let wall=[...below,...points,...above]
   if(j)for(let i=1;i<wall.length;i++){
    b.quad(wall[i-1],wall[i],old[i],old[i-1],i===M+8||i===M+9?'#fbe1a2':i<M+5?'#94785f':'#7e5e46',.77+.161*R())
   }
   let q=far(p,u,w+19.811+plateau,1)
   if(!j||j===N)for(let i=1;i<wall.length;i++)b.quad(wall[i-1],wall[i],q,q,ash)
   old=wall
  }
 },o.walls)
 const art=o.pack.asset(geom(vs,ix,uv),material)
 art.reach=240
 if(__DEV__)art.tag='wuDing'
 at(art,{x:0,y:0,z:0})
 for(let [s,x,r,h,c,tree] of [[10102,-32.18,12.337,33.65,0,1.438],[10114,-39.717,15.5,44.817,1,1.364],
  [10144,-31.23,10.817,47.714,2,1.531],[10152,-37.91,13.171,56,1,0],
  [10186,-33.71,10.71,41.16,0,1.817],[10234,-36.77,13.941,46.866,0,1.717],
  [10257,-29.583,11.371,32.883,2,1.461],[10262,-21.439,6.17,17.63,2,1.263]]){
   let p=t.sample(s,x)
   o.buttress(p,r,p.y+h,c,-p.heading+.764,.873,tree)
 }
 let q=t.sample(10101.47,-16.833)
 q.y=t.sample(10101.47).y-1.134
 // Two stepped feet below the free edge. Both descend to the riverbed.
 o.buttress(q,4.254,q.y-1.931,3,-q.heading+.773,1.051)
 const foundation=t.sample(10104,-20.923)
 o.buttress(foundation,6.439,q.y+4.987,3,-q.heading+.999,1.06)
 inscription(o,q,'五丁开山',-1,6.137,14.711,'#eac078','蜀',.774,'#77492b')
}

