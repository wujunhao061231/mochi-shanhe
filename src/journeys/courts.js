// 灌口老街。压低檐口，穿斗梁透到檐下；上层挑出去一间半廊，窗沿有连排坐凳。
// 两坡瓦背用立体脊、滴水和挑檐转角。临水人家和竹林茶棚各有自己的开间。
import * as T from 'three'
import {basic,PI,TAU} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {bannerTex} from '../palette.js'
import {chain,beam,jewel,relief} from '../world/toolkit.js'
import {stream} from '../world/runningWater.js'
import {piece} from '../world/fabrication.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {pair,grain,cane,pebble,weave,fly,thatch,coal,tea,rice,reed,ochre,jade,red} from './cobble.js'
import {leaf} from './grove.js'
const {sin,cos,min,max,abs,floor,ceil,round}=Math
const tar='#2b201b',oak='#562f1e',clay='#7b3e2a',cedar='#7e5531',sandal='#945e39',old='#503c32',char='#2f4042',slate='#405255'
const cinnabar='#af3925',teal='#236158',ivory='#e9dcb6',biscuit='#dfcca5',brass='#be9555',indigo='#23434d'
const shades=[char,'#354844','#374147','#344d50','#3a4f50']
export function saddle(b,x,y,z,w,d,h,id=0,show=true){
 const hue=shades[id%shades.length]
 const front=(sign,t,u)=>{
  const v=u*2-1
  const lip=h*.114*Math.abs(v)**5*(1.-.731*t)+.176*h*Math.abs(v)**4*t
  return [x+w*v*.5,y+h*(.647*t+.353*t*t)+lip,z+d*.5*(1-t)*sign]
 }
 for(let k of pair){
  let count=show?20:8
  for(let i=0;i<count;i++){
   let u=i/count,v=u+1/count
   for(let j=0;j<4;j++){
    let a=j*.25,m=a+.25
    const p=front(k,a,u),q=front(k,a,v)
    const c=front(k,m,v),f=front(k,m,u)
    b.quad(p,q,c,f,hue,(.91+.16*a+.07*k)*(i%2?.962:1.088),skin.tile,[u*4,a,v*4,a,v*4,m,u*4,m])
    if(!j){
     const down=(p,t)=>[p[0],p[1]-t,p[2]-.011*k]
     b.quad(p,q,down(q,.187),down(p,.187),slate,.961,skin.wood)
     b.quad(down(p,.19),down(q,.19),down(q,.293),down(p,.293),tar,.847,skin.wood)
    }
   }
  }
  if(show){
   b.detail=true
   const n=ceil(w/.422)
   for(let i=0;i<n;i++){
    const u=(i+.5)/n
    const p=front(k,.011,u),a=front(k,.436,u),m=front(k,1,u)
    p[1]+=.016;a[1]+=.043;m[1]+=.03
    chain(b,[p,a,m],i%3===0?'#5c6356':'#484f48',.065,4)
    let [tx,ty,tz]=p
    beam(b,[tx,ty-.047,tz-.051*k],[tx,ty-.058,tz+.111*k],.089,old,.096,6,skin.rock)
   }
   b.detail=false
  }
  for(let i of [0,1]){
   let arc=Array.from({length:8},(_,q)=>front(k,q/7,i))
   chain(b,arc,slate,.154,6,skin.rock)
   chain(b,arc.map(([x,y,z])=>[x,y-.166,z]),id%2?clay:old,.111,5,skin.wood)
   const fx=x+(i-.5)*(w-1.492)
   const local=(v,u)=>[fx,mix(y-.23,front(k,v,i)[1]-.111,u),z+k*(1-v)*(d-1.614)*.5]
   relief(b,local,6,1,id%2?'#c6b994':biscuit,skin.plaster)
   if(show){
    beam(b,[fx,y-.16,z],[fx,y+h+.251,z],.107,clay,.099,7,skin.wood)
    for(let j of [1.671,3.139]){
     beam(b,[fx,y-.313,z+k*j],[fx,y+h*(1-j*1.483/d),z+k*j],.079,cedar,.079,6,skin.wood)
    }
   }
  }
 }
 b.clad(skin.rock,x,y+h-.028,z,w*.943,.236,.389,'#756f5f')
 for(let k of pair){
  const q=(dx,v)=>[x+k*(.38*w+dx),y+h+.119+v,z]
  chain(b,[q(-.842,0),q(.03,.001),q(.058*w,.11),q(.109*w,.323),q(.132*w,.686),[...q(.118*w,.848),.057]],char,.166,7,skin.rock)
  chain(b,[q(0,-.056),q(.071*w,.099),[...q(.1*w,.276),.061]],id===2?brass:slate,.087,5)
 }
}
export function veranda(b,x,y,z,w,h=1,c=clay,decor=true){
 const n=ceil(w/1.513)
 b.clad(skin.wood,x,y,z,w,h*.131,.203,tar)
 b.clad(skin.rail,x,y+.277*h,z,w,h*.504,.108,c)
 b.clad(skin.wood,x,y+.847*h,z,w+.127,.104,.207,c)
 for(let j=0;j<=n;j++){
  let t=x+w*(j/n-.5)
  b.pole(t,z,y,h,.072,old,.072,6,skin.wood)
  if(decor&&j%2===0)jewel(b,t,y+h,z,.093,.084,.091,brass,6,4)
 }
}
export function cloth(b,x,y,z,w,d,h,c,fray=1){
 const n=ceil(w/.488)
 const p=(u,v)=>[x+w*(u-.5)+v*.066,y-v*h-.101*sin(u*10.71+.589*v)*v,z+v*d+.154*sin(4.61*v)+.13*v*sin(u*12.43)]
 for(let i=0;i<n;i++){
  let u=i/n,k=u+1/n
  for(let j=0;j<5;j++){
   let t=j/5,s=t+.2
   b.quad(p(u,t),p(k,t),p(k,s),p(u,s),i%7?c:fray===1?ivory:ochre,1,fly,[u,t,k,t,k,s,u,s])
  }
  b.quad(p(u,1),p(k,1),p(k,1.063),p(u,1.063),brass,1,fly,[u,1,k,1,k,1,u,1])
 }
}

function timber(b,base,floor,w,z,frame,stilt){
 const top=base+4.111
 b.clad(skin.wood,0,base-.144,.181,w+.231,.291,7.81,oak)
 for(let k of pair){
  b.clad(skin.wood,0,top-.113,k*3.74,w+.457,.263,.302,old)
  for(let x of [-.484*w,-.166*w,.166*w,.484*w]){
   b.clad(skin.wood,x,base-.055,k*3.634,.241,4.248,.276,frame)
   if(floor===0){
    b.clad(skin.rock,x,base-.257,k*3.634,.445,.771,.439,'#796c5b',.974,.863)
   }
   for(let l of pair)beam(b,[x,top-1.051,k*3.638],[x+l*.913,top-.117,k*3.664],.081,frame,.069,5,skin.wood)
  }
 }
 if(stilt){
  for(let k of pair){
   let d=k*4.46
   for(let z of [-3.259,2.985,4.19]){
    b.clad(skin.wood,d,-3.713,z,.346,4.24,.426,tea)
    beam(b,[d,-3.142,z],[d-k*1.616,-.141,z],.139,oak,.151,6,skin.wood)
   }
  }
 }
}
function level(b,base,i,n,col){
 const blush=[ivory,'#cec49f','#dcc697','#e1cda1','#d8d2b4'][n%5]
 const front=i===0?2.283:i>1?3.004:2.731
 const rim=front+.109
 b.clad(skin.plaster,0,base,-.473,10.81,3.992,2*(front+.473),blush)
 for(let k of pair){
  for(let z of [-2.41,.032,1.864]){
   b.clad(skin.wood,5.427*k,base,z,.133,3.951,.164,oak)
  }
  if(i>0){
   b.clad(skin.lattice,k*5.461,base+.993,-.979,.105,1.997,1.552,n===2?'#b28459':char)
   b.clad(skin.wood,k*5.472,base+.826,-.979,.133,.181,1.941,cedar)
  }
 }
 const floor=base+.117
 for(let j=-1;j<=1;j++){
  let x=j*3.517,open=i===0&&(j===0||n===4),w=open?3.101:n===0?2.767:2.97
  const dark=i>0?indigo:tar
  b.clad(skin.wood,x,base+.096,front+.034,3.383,3.516,.081,col)
  const opening=i===0?.241:.765
  const h=3.293-opening
  let type=open?skin.wood:(n+j)%2?skin.lattice:skin.screen
  const lit=n===1?jade:n===2?'#b88651':n===0?'#b89972':indigo
  b.clad(type,x,floor+opening,front+.096,w,h,.097,open?tar:lit)
  const nBars=i===0?4:6
  for(let v=0;v<=nBars;v++){
   let u=x+w*(v/nBars-.5)
   if(!open||v===0||v===nBars)b.prism(u,floor+opening,rim+.051,v%2?.05:.096,h,.116,dark)
  }
  b.clad(skin.wood,x,floor+opening-.118,rim+.051,w+.196,.172,.217,cedar)
  b.clad(skin.wood,x,floor+opening+h-.016,rim+.051,w+.196,.127,.173,old)
  b.clad(skin.lintel,x,floor+3.466,rim+.076,w+.211,.265,.157,n===2?greenInk:oak)
  if(open){
   b.clad(skin.wood,x,floor+.713,rim+.099,2.758,.23,.337,oak)
   b.detail=true
   for(let d of [-1,-.5,.6,1.071]){
    let color=d>0?'#9a743d':'#c4b181'
    b.pole(x+d,rim+.177,floor+.966,.348,.169,color,.124,8,grain)
    b.pole(x+d,rim+.177,floor+1.246,.103,.126,old,.107,8)
   }
   b.detail=false
  }
 }
 b.clad(skin.wood,0,base-.166,3.517,11.56,.332,1.953,oak)
 b.clad(skin.lintel,0,base-.326,4.313,11.596,.261,.304,n%2?jade:cedar)
 if(i>0){
  veranda(b,0,base+.019,4.354,11.011,1.056,n%2?old:clay)
  for(let x of [-4.206,-1.803,.743,3.477]){
   beam(b,[x,base-.129,4.212],[x,base-1.429,2.354],.109,oak,.102,6,skin.wood)
  }
 }
}
const greenInk='#214f49'
export function house(b,n){
 const floors=[2,2,3,1,2][n],cedar=n%2?oak:clay
 for(let i=0;i<floors;i++){
  const base=i*4.111
  level(b,base,i,n,cedar)
  timber(b,base,i,11.257,0,cedar,i===0)
 }
 const y=floors*4.111
 b.clad(skin.wood,0,y-.411,3.804,11.83,.318,.353,cedar)
 b.clad(skin.wood,0,y-.128,4.1,12.29,.281,.619,tar)
 for(let k of pair){
  for(let j=-3;j<=3;j++){
   let x=j*1.832
   b.clad(skin.wood,x,y-.426,k*4.043,.246,.214,1.84,cedar)
   b.clad(skin.wood,x,y-.227,k*4.482,.349,.239,1.792,tar)
   b.clad(skin.wood,x,y-.067,k*4.417,.661,.164,1.728,n%2?jade:old)
  }
 }
 saddle(b,0,y+.077,.141,12.872,10.898,2.142+.184*sin(3.197*n),n)
 for(let k of pair){
  let x=k*3.956
  if(n!==1&&n!==3){
   beam(b,[x,y-.299,4.642],[x,y-.97,4.642],.024,coal)
   b.lantern(x,y-1.437,4.627,n===2?'#e3582e':red,.879)
  }
 }
 const shade=n===2?'#884032':n===1?'#315b64':n===0?'#c6aa79':n===4?'#634d31':'#45736a'
 if(n===1||n===3||n===4)cloth(b,0,3.697,2.951,n===3?10.176:9.317,2.774,1.044,shade,n%2)
 if(n===2||n===0){
  for(let k of pair){
   let x=k*3.58
   cloth(b,x,3.811,3.623,3.184,1.441,.766,shade,1)
   b.lantern(x,2.473,4.911,'#ce4224',.694)
  }
 }
}
// 露台上的茶盏、竹椅与沿栏垂落的花，近处补上盖碗和编箩的篾圈。
function wares(b,n){
 const R=rng(n*59+8620),market=n===0||n===2||n===4
 const g=market?-.22:-.16
 const slat=n%2?oak:cedar
 b.clad(skin.wood,0,g-.187,4.77,11.606,.251,2.343,slat)
 b.clad(skin.wood,0,g-.382,5.842,11.735,.292,.253,tar)
 for(let x of [-5.269,-1.795,1.795,5.269]){
  b.pole(x,5.681,-2.719,2.47,.123,old,.143,6,skin.wood)
  beam(b,[x,-1.589,4.287],[x,g-.291,5.853],.086,oak,.121,5,skin.wood)
 }
 for(let v=0;v<4;v++){
  let w=3.816+.497*v
  b.clad(skin.rock,-1,g-.711+.161*v,6.762-.261*v,w,.174,.486,'#867960')
 }
 for(let k of pair){
  let x=k*3.711,z=5.041
  if(market){
   for(let i=0;i<3;i++){
    let a=x+.913*(i-1),r=.37+.093*R(),h=.441+.641*R(),c=n===0?jade:n===2?cinnabar:sandal
    if((i+n)%2){
     b.pole(a,z,g,.735*h,r*.861,biscuit,r,9,weave)
     b.pole(a,z,g+.727*h,.143,r*1.033,cedar,r,9,cane)
     jewel(b,a,g+.771*h,z,r,.101+.083*R(),r,'#79462c',8,4,weave)
    }else{
     jewel(b,a,g+.416*h,z,r,.547*h,r,c,10,7,grain)
     b.pole(a,z,g+.811*h,.133,r*.563,c,r*.66,8)
     b.pole(a,z,g+.919*h,.111,r*.649,oak,r*.41,8)
    }
    if(i===1){
     b.detail=true
     for(let j=0;j<14;j++)jewel(b,a+.41*sin(j*5.92)*R(),g+.841*h+.179*R(),z+.355*cos(j*2.28)*R(),.105,.099,.115,R()>.25?'#f5ab34':'#bc4f21',6,4)
     b.detail=false
    }
   }
  }else{
   b.pole(x,z,g,.794,.102,sandal,.112,8,skin.wood)
   b.pole(x,z,g+.746,.124,.691,cedar,.652,10,skin.wood)
   jewel(b,x,g+.843,z,.65,.043,.65,sandal,10,3,skin.wood)
   for(let v of pair){
    let u=x+.976*v
    b.clad(weave,u,g+.393,z,.659,.089,.584,reed)
    for(let m of pair){
     let e=u+.267*v,a=z+m*.233
     b.pole(e,a,g,1.048,.048,ochre,.042,5,cane)
     b.pole(u-.259*v,a,g,.466,.048,ochre,.038,5,cane)
    }
    b.clad(weave,u+.267*v,g+.765,z,.077,.231,.563,ochre)
    b.detail=true
    const q=x+.381*v
    b.pole(q,z,g+.874,.137,.061,ivory,.113,9)
    jewel(b,q,g+1.006,z,.113,.056,.113,biscuit,8,5)
    jewel(b,q,g+1.065,z,.034,.031,.034,teal,5,4)
    b.detail=false
   }
   b.lantern(x,1.995,5.376,n===1?'#d77d36':red,.496)
  }
 }
 if(n===1||n===4||n===2){
  let bough=n===2?-.845:1.28
  for(let k=0;k<2;k++){
   let x=bough-3.27+5.24*k,y=4.38,z=4.456
   b.clad(weave,x,y,z,2.383,.432,.416,n===1?ochre:clay)
   for(let j=0;j<21;j++){
    let a=x+(R()-.5)*2.446,l=.425+R()*.993,d=R()*.211
    let p=t=>[a+.119*sin(6*t+j),y+.37+.246*sin(t*PI)-t*l,z+.084+d+.313*t]
    chain(b,[p(0),p(.32),p(.743),p(1)],'#546132',.021,3)
    for(let h=0;h<8;h++){
     let q=p(h*.113)
     leaf(b,q,h*1.92,.254+R()*.177,.241,1.113,.462,h%3?'#365932':'#7a8c34',1.134)
     if(h<2||h===5&&R()>.77){
      let [u,v,w]=q
      jewel(b,u,v+.116,w,.123,.089,.107,n===2?'#f2c986':'#ed8b80',5,3)
     }
    }
   }
  }
 }
}
function sign(b){
 for(let k of pair){
  b.clad(skin.wood,k*.738,-1.879,0,.137,3.74,.184,oak)
  b.clad(skin.wood,0,k*1.797,0,1.72,.149,.237,clay)
  jewel(b,k*.731,-1.831,0,.117,.113,.136,brass,6,4)
  b.pole(k*.636,0,1.829,.477,.036,old,.035,5)
  for(let i=-1;i<=1;i++){
   b.pole(k*.614+.072*i,0,-2.619+.094*abs(i),.791-.094*abs(i),.051,red,.016,5)
  }
 }
 b.clad(skin.wood,0,-1.799,0,1.41,3.631,.131,tar)
 b.clad(skin.wood,0,2.25,0,2.015,.164,.241,oak)
}
const boardPaint=new WeakMap()
export function merchant(o,q,angle,sgn,size,label){
 if(!boardPaint.has(o))boardPaint.set(o,{})
 const set=boardPaint.get(o)
 const plate=set[label]??=o.pack.asset(new T.PlaneGeometry(1.354,3.429),basic('#ffffff',{map:bannerTex(label,o.P,true)}))
 const yaw=angle+sgn*1.402
 o.at('mj_merchant',q,yaw,size)
 for(let k of pair)o.at(plate,beside(q,yaw,0,0,.107*size*k),k===1?yaw:yaw+PI,size)
}
function skyHall(b){
 const w=24.331,y=7.721
 b.clad(skin.wood,0,y-.71,0,w,.65,5.234,tar)
 b.clad(skin.wood,0,y-.099,0,w+.513,.298,5.56,sandal)
 for(let k of pair){
  let x=k*9.698
  for(let j of pair){
   let z=j*1.931
   b.pole(x,z,-1,12.853,.287,clay,.236,10,skin.wood)
   b.clad(pebble,x,-1.318,z,1.264,2.665,1.264,'#7f7c68',1,.731)
   b.pole(x,z,.915,.516,.417,tar,.434,8,skin.lintel)
   beam(b,[x,3.769,z],[x-3.74*k,y-.386,z],.166,cedar,.277,6,skin.wood)
   beam(b,[x,5.597,z],[x+2.157*k,y-.419,z],.193,cedar,.239,6,skin.wood)
   chain(b,[[x,5.121,z],[x-1.971*k,6.634,z],[x-4.367*k,6.881,z]],red,.116,5,skin.lintel)
  }
  for(let i=-6;i<=6;i++){
   let a=i*1.931,z=2.488*k
   b.clad(skin.wood,a,y-.883,z,.217,.336,.92,cedar)
   b.pole(a,z,y,4.169,.123,clay,.136,7,skin.wood)
   if(i%2===0){
    b.clad(skin.wood,a,y+3.821,z,.329,.183,2.191,old)
    b.clad(skin.wood,a,y+4.004,z,.483,.221,2.442,cedar)
    if(abs(i)>1)b.lantern(a,y+2.974,k*3.261,red,.826)
   }
   if(i!==0&&abs(i)<=6&&i%2)b.clad(skin.lattice,a,y+1.129,z,1.867,1.963,.089,old)
  }
  b.clad(skin.lintel,0,y+3.167,2.503*k,24.313,.523,.271,greenInk)
  b.clad(skin.wood,0,y+3.677,2.633*k,24.636,.373,.494,tar)
  veranda(b,0,y+.123,2.672*k,w-.141,1.097,oak)
  b.clad(skin.lintel,0,y-.497,2.643*k,w,.449,.206,greenInk)
  b.clad(skin.wood,0,y-.696,2.75*k,w,.169,.213,clay)
 }
 for(let i=-7;i<=7;i++)b.clad(skin.wood,i*1.541,y-.794,0,.217,.341,5.367,tea)
 saddle(b,0,y+4.171,0,25.941,8.591,2.412,1)
 b.clad(skin.wood,0,y+1.28,2.798,6.951,2.349,.211,tar)
}

// 巷内两架晒伞绳。伞尖、伞骨、收绳和外圈沿同一张曲面，左右低垂处均留在护栏外。
function parasol(b,hue,j){
 const a=.23*j,r=1.629,z=0
 function p(v,u){
  const t=u*TAU+a,s=sin(t),c=cos(t),e=v*(1+.032*cos(7*t))
  return [e*r*c,.111-.641*v*v-.101*v+.258*c*v,r*e*s]
 }
 b.pole(0,0,-1.241,1.539,.033,ochre,.061,6,cane)
 b.pole(0,0,-1.338,.183,.076,old,.074,7,cane)
 for(let i=0;i<28;i++){
  const s=i/28,t=(i+1)/28
  const c=i%7===0?i>21?rice:reed:hue
  for(let [f,m] of [[.007,.311],[.311,.669],[.669,.761],[.761,.942],[.942,1]]){
   let color=f>.92?i%2?reed:brass:f>.649&&f<.721?j%2?rice:ochre:c
   b.quad(p(f,s),p(m,s),p(m,t),p(f,t),color,1+.106*cos(TAU*t+a),grain,[s,0,s,m,t,m,t,0])
  }
  let points=[p(.021,s),p(.49,s),p(.791,s),p(1,s)].map(([x,y,z])=>[x,y-.037,z])
  chain(b,points,j%2?oak:clay,.016,3,cane)
  if(i%2===0)beam(b,[0,-.652,0],points[1],.018,ochre,.023,4,cane)
  if(i%4===1){
   let [x,y,z]=points[3]
   b.pole(x,z,y-.237,.237,.019,old,.014,4)
   jewel(b,x,y-.243,z,.081,.084,.081,reed,6,4)
   b.quad([x-.069,y-.274,z],[x+.067,y-.274,z],[x+.173,y-.872,z+.253],[x+.013,y-.899,z+.224],j%2?red:jade,1,fly)
  }
 }
}
function shadeRopes(b){
 for(let k of pair){
  b.pole(k*9.781,0,-3.791,15.823,.172,oak,.114,8,skin.wood)
  b.pole(k*9.781,0,-2.893,3.747,.489,'#766c5a',.347,8,skin.rock)
  b.pole(k*9.781,0,9.994,.923,.162,ochre,.172,8,weave)
  jewel(b,k*9.781,12.059,0,.243,.317,.241,red,8,4)
  beam(b,[k*9.781,7.832,0],[k*8.278,10.398,0],.063,tea,.088,6,cane)
 }
 chain(b,Array.from({length:21},(_,i)=>[(i-10)*.979,10.17+.011*(i-10)**2,0]),tea,.043,5,cane)
}
function dripper(b){
 for(let k of pair){
  b.clad(pebble,0,-3.6,k*.498,.756,3.451,.147,'#837664',1,.813)
  b.pole(0,k*.501,-.844,.917,.125,cedar,.127,7,skin.wood)
 }
 b.clad(pebble,0,-2.447,0,.643,1.967,1.04,'#7a7962')
 b.clad(skin.rock,0,-.577,0,.817,.238,1.22,'#967855',.9,1.172)
 b.clad(skin.wood,0,-.141,0,1.776,.107,1.297,oak)
 for(let k of pair)b.clad(cane,0,-.018,k*.586,1.717,.133,.119,ochre)
}
function hangUmbrellas(o,F){
 const R=rng(97156)
 for(let d of [94,106,173]){
  const p=F.station(d),angle=-p.heading+.026
  o.at('mj_sunRope',p,angle)
  for(let i=-2;i<=2;i++){
   let x=i*3.712,top=10.17+.011*(x/.979)**2
   let m=(i+2+floor(.147*d))%4
   let sc=.814+R()*.194
   const q=beside(p,angle,x,top-.167,0)
   o.at('mj_sunOil'+m,q,angle+R()*TAU,sc)
  }
 }
}
export function courtyardKit(make){
 for(let j=0;j<5;j++){
  make('mj_street'+j,b=>house(b,j))
  make('mj_ware'+j,b=>wares(b,j))
 }
 ;['#b64429','#de9d3b','#397478','#c76436'].forEach((v,j)=>make('mj_sunOil'+j,b=>parasol(b,v,j)))
 make('mj_sunRope',shadeRopes)
 make('mj_dripper',dripper)
 make('mj_merchant',sign)
 make('mj_skyHall',skyHall)
 make('mj_flume',b=>{
  b.clad(skin.wood,0,-.131,0,1,.142,.218,cedar)
  for(let k of pair)b.clad(cane,0,.001,k*.107,1,.129,.042,old)
 })
}
export function bindShop(o,p,k,id,scale,sy,label=null){
 o.at('mj_street'+id,p,p.theta,scale,sy,scale)
 o.at('mj_ware'+id,p,p.theta,scale,sy,scale)
 if(label){
  const d=id===3?.742:1.
  const q=beside(p,p.theta,k*4.826*scale,(id===3?2.447:4.037)*sy,6.318*scale)
  merchant(o,q,p.theta,k,sy*d,label)
  const bar=beside(q,p.theta,0,2.342*sy*d,-1.567*scale)
  o.at('mj_flume',bar,p.theta+PI*.5,5.331*scale,sy,scale)
 }
}
// 沿水沟起六道短水花。水面深处铺石，流丝仅在水面上方。
function rill(o,F){
 const melt=stream(o,67318)
 for(let k of pair){
  const a=k===1?6.461:54.56,z=k===1?F.len-6:218
  function rail(d,u,h=0){
   let fee=k===1?7.312:min(5.267,1.91+.124*min(d-a,z-d))
   const p=o.pos(F.s(d),k,.248+fee*u,h-.39,7)
   return [p.x,p.y,p.z]
  }
  piece(o,'mj_rill'+(k+2),b=>{
   let n=ceil(z-a)
   for(let i=0;i<n;i++){
    let s=mix(a,z,i/n),e=mix(a,z,(i+1)/n)
    const deck=(x,h,u,v,c,g,l)=>b.quad(rail(s,x,h),rail(e,x,h),rail(e,u,v),rail(s,u,v),c,g,l)
    deck(0,.059,1,.017,'#378779',.918,0)
    deck(.789,.043,.983,.038,'#236057',.947,0)
    for(let r of [0,1]){
     deck(r,.188,r,-4,'#7d7b5f',1,skin.wall)
     deck(r-.033,.189,r+.033,.201,'#9a896d',1,pebble)
    }
   }
  },o.mineral)
  for(let j=0;j<11;j++){
   const f=(j+.5)*.091
   melt.panel((t,u)=>rail(mix(a,z,t),f+.047*u+.016*sin(j+t*21.16),.116),2,118,j%2?.273:.571,.0417+.002*j,j%3?'#46ac9e':'#55b4b5',0)
  }
  for(let d=a+22;d<z-10;d+=42.77){
   let spot=(t,u)=>rail(d+u*.633+t*.328,.955-t*.349,1.142*(1-t*t)+.103)
   melt.panel(spot,7,12,1.093,1.046,'#aadcc7',0)
   melt.beads((t,R)=>spot(.927,(R()-.5)*1.887),51,.459,'#b5efcf',.684)
   const q=o.pos(F.s(d),k,k===1?7.821:.248+min(5.267,1.91+.124*min(d-a,z-d))*.955+.616,.855,7)
   o.at('mj_dripper',q,q.theta+PI*.5)
  }
 }
 melt.seal()
}
export function sideRow(o){
 const R=rng(320728),F=passages(o,7)
 rill(o,F)
 hangUmbrellas(o,F)
 let crossing=142
 const p=F.station(crossing),a=-p.heading
 o.at('mj_skyHall',p,a)
 const lintel=o.pack.asset(new T.PlaneGeometry(6.734,1.941),basic('#fff',{map:bannerTex('春水茶坊',o.P)}))
 o.at(lintel,beside(p,a,0,10.153,2.967),a)
 for(let k of pair){
  let z=beside(p,a,9.967*k,-1.153,0)
  o.free(z,4.351,true)
  o.pad(z,a,4.71,6.154,'mj_pad')
 }
 const text=['竹里春','灌口茶','染坊','和记','春水居','清音阁','蜀锦','青城山','天府茶','花市']
 for(let k of pair){
  let next=k===1?26:85
  for(let j=0;j<24&&next<(k===1?F.len-22:194);j++){
   const n=[4,3,0,2,1,0,3,2,4,0,3,4,2,1,3,0][(j+(k>0?0:7))%16]
   let scale=.827+.293*R(),w=12.874*scale,depth=11.51*scale
   const d=next,inside=k===1
   if(d>crossing-13.13&&d<crossing+13.33){next=crossing+13.48;continue}
   const p=F.verge(d,k,depth*.5+(inside?4.571+R()*2.733:2.476+R()*.513),w,depth,-.393+R()*.761)
   if(!p||!o.free(p,3.173*scale)){next+=3.416;continue}
   next+=w*(inside?1.121:1.081)+1.793
   F.lot(p,w-.832,depth-.921,'mj_pad',.552,1.971)
   bindShop(o,p,k,n,scale,scale*(.919+R()*.197),j%3===0?null:text[(j+(k>0?0:6))%10])
  }
 }
}
