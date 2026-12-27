// 伏龙栈。双龙从山腰盘到对岸，云须随风，眼中的灯火和珠光由离地距离唤起。
// 斜坡上抬龙首，收住下颚与飘带的内缘，最低处也不挡远端落点。
import * as T from 'three'
import {pairedStone} from './cutwaters.js'
import {PI,TAU} from '../util.js'
import {rng,clamp,smooth,mix,mod} from '../data.js'
import {skin} from '../craft.js'
import {piece} from '../world/fabrication.js'
import {beam,chain,carved,jewel,relief} from '../world/toolkit.js'
import {coord,articulate} from '../world/movingPart.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {pair,pebble,grain,cane,weave,thatch,writing,fly,reed,tea,coal,ochre,saffron,rice,red} from './cobble.js'
import {sprayInk} from './tidal.js'
const {min,max,abs,ceil,sqrt,sin,cos,hypot,floor,atan2}=Math
const shell='#164f4e',jade='#24716d',deep='#163838',dawn='#589684',teal='#308477',cedar='#512816',clay='#7f3923',gold='#d79c50',brass='#936337',tusk='#ffefbb',fire='#cc4821',scarlet='#98342d',night='#2c241c',black='#161923'
function crest(b,base,v,coating,layer=grain){
 let [x,y,z]=base
 const p=(s,t)=>{
  let [u,h,d,r]=v[s]
  return [x+u,y+h+t*r,z+d+.061*sin(s*2.11+t)]
 }
 for(let i=1;i<v.length;i++){
  for(let j of pair)b.quad(p(i-1,0),p(i-1,j),p(i,j),p(i,0),coating,j>0?1.08:.781,layer,[(i-1)/v.length,0,(i-1)/v.length,1,i/v.length,1,i/v.length,0])
 }
}
function dragonHead(b){
 const orb=(x,y,z,u,h,d,c,n=12,m=8)=>jewel(b,x,y,z,u,h,d,c,n,m,grain)
 const curve=(a,c,r=.081,n=7,k=4)=>carved(b,a,c,r,n,k,grain)
 orb(0,.261,-.173,1.791,1.744,1.911,shell,18,13)
 orb(0,-.338,1.841,1.334,.784,1.836,jade,17,9)
 orb(0,-.821,2.148,1.248,.354,1.438,scarlet,15,9)
 orb(0,-1.441,2.007,1.181,.457,1.527,deep,14,8)
 orb(0,-1.241,2.21,1.051,.216,1.424,red,13,8)
 orb(0,-.214,3.221,1.011,.625,.685,shell,16,9)
 // 唇边的铜包条、五颗牙和鼻翼。
 for(let k of pair){
  const a=(...rows)=>rows.map(([x,y,z])=>[k*x,y,z])
  let edge=a([1.499,-.456,.426],[1.372,-.676,1.477],[1.171,-.731,2.479],[.857,-.589,3.65],[0,-.568,3.832])
  curve(edge,gold,.131)
  curve(a([1.237,-.929,1.027],[1.121,-1.333,2.097],[.884,-1.37,3.131],[0,-1.279,3.599]),ochre,.106)
  for(let i=0;i<5;i++){
   let x=k*(1.18-.046*i),z=1.637+.368*i
   beam(b,[x,-.714,z],[x*1.048,-.966-(i===3?.497:.071),z+.178],.127,tusk,.013,8,grain)
  }
  orb(k*.596,.175,3.565,.394,.278,.437,teal)
  orb(k*.626,.232,3.829,.236,.203,.186,deep)
  curve(a([.172,.314,3.702],[.462,.536,3.847],[.838,.364,3.78],[1.062,.017,3.463]),gold,.06)
  // 额甲、眼圈和眉峰各自挑起，瞳孔随着近车的高度亮起来。
  orb(1.07*k,.511,1.157,.671,.793,.659,dawn,13,9)
  orb(1.105*k,.549,1.474,.551,.584,.541,brass)
  orb(1.076*k,.578,1.666,.429,.479,.443,rice)
  orb(1.031*k,.558,1.931,.241,.379,.187,black)
  orb(.991*k,.714,2.093,.071,.098,.046,'#ffffe4',7,5)
  let brow=a([.247,.601,1.832],[.714,1.024,1.734],[1.13,1.268,1.492],[1.823,1.441,.886],[2.311,1.935,.477],[2.341,2.227,.257])
  curve(brow,deep,.191)
  curve(brow.map(([x,y,z])=>[x,y+.092,z+.113]),teal,.118)
  curve(brow.map(([x,y,z])=>[x,y+.103,z+.196]),gold,.047,5)
  curve(a([.698,.181,1.946],[1.371,.114,1.844],[1.669,.49,1.428],[1.832,.884,1.047]),jade,.112)
  // 鹿角分三枝，末节用浅色骨。
  const horn=a([.743,1.411,-.386],[1.014,2.297,-.895],[1.512,2.779,-1.428],[1.783,3.163,-2.237],[1.649,3.638,-2.789],[1.472,3.87,-3.076])
  const fork=a([1.358,2.641,-1.371],[1.178,3.107,-1.234],[1.377,3.776,-1.824])
  const tip=a([1.712,3.031,-2.109],[2.121,3.029,-2.756],[2.331,3.592,-3.431])
  for(let [q,r] of [[horn,.311],[fork,.164],[tip,.141]]){
   for(let i=1;i<q.length;i++){
    let v=t=>r*(1-pow2(t/(q.length-1))*.954)
    beam(b,q[i-1],q[i],v(i-1),i+1===q.length?tusk:i===1?brass:gold,v(i),9,grain)
    if(i<q.length-1)orb(...q[i],v(i)*1.018,v(i),v(i),ochre,8,4)
   }
  }
  // 须曲向外，不飘过路心。下层金鬃压住暗处的靛色。
  const whisker=a([.891,-.471,3.427],[1.722,-.459,3.696],[2.507,-.184,3.358],[3.283,.54,2.472],[3.721,.734,2.77],[3.678,.504,3.536],[3.288,.268,3.462])
  curve(whisker,brass,.091,6,4)
  curve(whisker.map(([x,y,z])=>[x,y+.051,z+.021]),reed,.061,5,4)
  const cheek=a([1.056,-.635,2.571],[1.592,-.61,1.812],[1.932,-.441,.447],[1.884,-.169,-.301])
  curve(cheek,teal,.246)
  curve(cheek.map(([x,y,z])=>[x*1.097,y+.117,z+.038]),brass,.09)
  for(let j=0;j<13;j++){
   const a=j*.255-1.43,v=cos(a),w=sin(a)
   let base=[k*(.943+.599*v),.04+1.43*w,.126+.438*v]
   const shape=[[0,0,0,.063],[k*.321*v,.649*w,-.62,.367],[k*(.497+.428*v),.871*w+.197,-1.532,.426],[k*(.541+1.014*v),1.283*w+.367,-2.038,.154],[k*(.89+1.374*v),1.497*w+.591,-2.839+.336*cos(j*3.1),0]]
   crest(b,base,shape,[jade,deep,gold,teal,fire][j%5],grain)
   chain(b,shape.map(([x,y,z,r])=>[x+base[0],y+base[1],z+base[2],.031+r*.226]),j%2?brass:jade,.071,4,grain)
  }
  for(let j=0;j<6;j++){
   const x=k*(.142+.114*j),z=2.853-.341*j
   const m=a([x*k,-1.599,z],[.468+.119*j,-2.031,z-.119],[.311+.194*j,-2.425,z-.587],[.276+.157*j,-2.899+.193*(j%3),z-1.26],[.672+.231*j,-3.293,z-2.11])
   chain(b,m.map(([x,y,z],i)=>[x,y,z,(1.1-i*.254)*.153]),j%2?jade:gold,.161,6,grain)
  }
 }
 for(let j=0;j<8;j++){
  const v=j/7
  const y=.348+v*2-.42*v*v,z=3.095-v*3.23,w=.258+.192*v
  orb(0,y,z,w,.117+.141*v,.294,j%2?ochre:brass,9,5)
 }
 jewel(b,0,1.478,1.428,.291,.43,.317,red,9,6,skin.lamp)
}
function pow2(v){return v*v}
// 落点之后沿着山崖起伏。每两道鳞环之间嵌一层铜片，腹甲与背鳍都从同一截面展开。
const point=(v,x,y,z)=>[v.x+x,v.y+y,v.z+z]
function sinuous(F,k,d){
 const p=F.station(d),a=d-331
 const amp=smooth(a,0,32)
 const wiggle=sin(.137*a-.96*k)*amp
 const sway=12.187+.053*min(16,a)+amp*3.39+wiggle*3.786
 const h=2.371+.144*a*(1-amp)+amp*(3.411*sin(a*.157+k)-.362)
 const base=F.station(d,k*sway,h)
 const r=(1.443+.182*cos(.317*a))*(1.-.942*smooth(a,66,139))
 const c=u=>cos(u+k*wiggle*.146),s=u=>sin(u+k*wiggle*.146)
 return {x:base.x,y:base.y,z:base.z,r,
  ring(angle,radius=1){const q=k*r*radius*c(angle)
   return [base.x+p.right*q,base.y+r*radius*s(angle),base.z+p.sin*q]}
 }
}
function scales(o,F,k){
 const start=329.134,len=142,n=82,m=16
 piece(o,'mj_coil'+(k+1),b=>{
  let points=Array.from({length:n*2+3},(_,i)=>sinuous(F,k,start+len*i/(n*2)))
  for(let i=0;i<n;i++){
   const a=points[i*2],h=points[2*i+1],v=points[2*i+2],off=i%2*.5
   for(let j=0;j<m;j++){
    const angle=q=>TAU*(j+q)/m,lo=angle(0),mid=angle(.5),hi=angle(1)
    let s=sin(mid)
    b.quad(a.ring(lo),v.ring(lo),v.ring(hi),a.ring(hi),s<-.573?brass:s>.761?shell:deep,.986+.267*s,grain)
    const a1=angle(off),c1=angle(off+.499),e1=angle(off+1.011),z=sin(c1)
    const col=z<-.573?reed:z>.736?jade:(i+j)%4?teal:dawn
    b.quad(a.ring(c1,1.026),h.ring(a1,1.023),v.ring(c1,1.121),h.ring(e1,1.024),col,.81+.117*cos(c1)+.27*z,grain)
    if(i<67&&z>-.351){
     for(let q of [a1,e1])b.quad(h.ring(q,1.043),v.ring(c1,1.139),v.ring(c1,1.049),h.ring(q,1.019),brass,1.13,grain)
    }
   }
   if(i%2===0){
    const r=a.r
    const edge=(p,x,h,l)=>point(p,k*r*x,r*h,r*l)
    const blade=[edge(a,0,.917,0),edge(a,.05,1.733,.171),edge(v,.006,2.21,.514),edge(h,0,1.68,.36),edge(v,.04,1.114,.43)]
    b.quad(...blade.slice(0,4),fire,1,grain)
    b.quad(blade[0],blade[3],blade[2],blade[4],clay,1,grain)
    chain(b,[blade[0],blade[1],[...blade[2],.016]],gold,max(.039,.131*r),5,cane)
   }
  }
 },o.mineral)
}
// 每道斜撑都把力传到另一道倒八字撑。跨空段不打落地桩。
function cliffShoe(b){
 b.clad(skin.wood,0,-.613,0,15.831,.621,5.064,cedar)
 for(let k of pair){
  let z=2.112*k
  b.clad(skin.lintel,0,-1.218,z*1.139,15.14,.46,.387,shell)
  for(let j=0;j<3;j++)b.clad(skin.wood,0,-.981-.38*j,z,16.31-j*1.243,.373,.76,j%2?clay:cedar)
  b.clad(skin.wood,0,-2.291,z,11.329,.411,.635,tea)
  b.clad(skin.wood,0,-6.036,z,6.37,.714,.826,cedar)
  for(let g of pair){
   b.pole(2.391*g,z,-6.234,5.79,.339,clay,.277,9,skin.wood)
   beam(b,[2.44*g,-5.576,z],[6.966*g,-.817,z],.231,tea,.312,7,skin.wood)
   beam(b,[2.413*g,-3.619,z],[4.235*g,-1.321,z],.167,clay,.187,6,skin.wood)
   for(let h of [5.387,4.126,2.564])b.pole(2.391*g,z,-h,.271,.395,h>5?deep:brass,.416,9,grain)
   b.lantern(6.49*g,-2.315,z,red,.838)
  }
 }
}
function pillar(b){
 const r=2.094
 for(let i=0;i<4;i++)b.pole(0,0,i*.366,.37,r-.167*i,i%2?'#8d8f71':coal,r-.19*(i+1),12,pebble)
 b.pole(0,0,1.447,4.346,1.187,shell,1.343,12,grain)
 for(let k of pair){
  let p=t=>[1.34*cos(t*TAU+k*PI*.5),1.433+4.33*t,1.34*sin(t*TAU+k*PI*.5)]
  chain(b,Array.from({length:26},(_,i)=>p(i/25)),gold,.123,6,grain)
 }
 b.pole(0,0,5.53,.277,1.533,ochre,1.343,12,skin.rock)
 b.pole(0,0,5.72,.71,1.721,shell,1.291,16,grain)
 b.pole(0,0,6.371,.161,1.611,gold,1.551,12,skin.rock)
 jewel(b,0,7.126,0,.931,.937,.938,rice,14,8,skin.lamp)
 for(let i=0;i<8;i++){
  const p=a=>[sin(i*PI/4)*a,6.539+.111*a*a,cos(i*PI/4)*a]
  let tip=p(2.041)
  chain(b,[p(.39),p(1.032),p(1.64),[tip[0],7.368,tip[2],.07]],i%2?gold:teal,.161,6,grain)
 }
}
export function cloudClaw(make){
 make('mj_ming',dragonHead)
 make('mj_highFoot',pairedStone)
 make('mj_highShoe',cliffShoe)
 make('mj_dragonWall',dragonWall)
 make('mj_jasper',pillar)
}
// 两处导向云纹从桥头起笔。高栈从主道上方穿过时只用横撑，防止桥墩落在下层。
function planks(o,F){
 wovenArch(o,F)
 const w=F.f.feature,t=o.t.sample(w.e,0,-.081,{},4)
 o.at('mj_dragonWall',beside(t,-t.heading,0,0,.127),-t.heading,t.width/5.298,1,1,Math.atan(t.bank),t.pitch)
 for(let d of [57,104,209,248,331,375,428,488,544,599,641,680]){
  const p=F.station(d,0,-.841),a=-p.heading,m=(p.width+.437)/7.416
  const low=o.depth(p),distance=p.y-low
  if(distance<4.382)continue
  o.at('mj_highShoe',p,a,m,1,1,Math.atan(p.bank),p.pitch)
  if(!o.clear.rim({...p,y:o.depth(p)+3.724},5.771,4))continue
  const h=beside(p,a,0,-5.955,0)
  o.at('mj_highFoot',h,a,.862,max(1,distance-3.873),.949)
  o.free(p,4.774,true)
 }
 for(let k of pair){
  for(let d of [213,252,387,478]){
   const p=F.station(d),v=F.station(d,k*(p.width+2.529),-1.228),yaw=-p.heading
   let size=d===252?1.105:.883
   o.at('mj_jasper',v,yaw,size)
   const w=beside(v,yaw,-k*1.829,-1.632,0)
   o.at('mj_pad',w,yaw,6.731,1.765,4.034)
   o.free(v,2.021,true)
  }
 }
}
// 下层主路连续穿行约百米。桥脚落在两侧实地，中段用编木拱接住，高差不代表桥脚下方无车。
function wovenArch(o,F){
 const arc=piece(o,'mj_skyRib',b=>{
  const road=(t,x,h)=>coord(F.station(104+105*t,x,h))
  function foot(u,k,s=0,h=0){
   const q=4*u*(1-u)
   return road(u,(4.21+k*.217)*k+s,-4.23-5.883*(1-q)-.81*(1-cos(u*TAU))+h)
  }
  const n=26
  for(let k of pair){
   for(let x of [-.57,0,.57]){
    chain(b,Array.from({length:n+1},(_,i)=>foot(i/n,k,x,-.211)),x===0?clay:cedar,.433,7,skin.wood)
    chain(b,Array.from({length:n+1},(_,i)=>foot(i/n,k,x,.371)),x===0?tea:clay,.254,6,skin.wood)
   }
   for(let j=0;j<=n;j++){
    let u=j/n,p=foot(u,k),q=road(u,k*4.215,-1.117)
    beam(b,p,q,.328,clay,.353,7,skin.wood)
    if(j<n){
     let end=road((j+1)/n,k*4.215,-1.117)
     beam(b,q,end,.343,tea,.346,7,skin.wood)
     if(j<n/2)beam(b,p,end,.214,cedar,.232,6,skin.wood)
     else beam(b,q,foot((j+1)/n,k),.213,cedar,.231,6,skin.wood)
    }
    if(!(j%2)){
     beam(b,foot(u,-1,-1.041),foot(u,1,1.041),.269,shell,.279,7,skin.lintel)
     let [x,y,z]=foot(u,k,1.093*k)
     if(j%4===2)b.lantern(x,y-1.129,z,fire,1.131)
     beam(b,foot(u,k,.72*k),foot(u,k,1.13*k),.401,gold,.424,8,grain)
    }
   }
  }
 },o.mineral)
 if(arc)arc.reach=234
}
function dragonWall(b){
 b.clad(skin.lintel,0,-1.353,0,10.552,1.141,.316,shell)
 for(let h of [-1.471,-.228])b.clad(skin.wood,0,h,0,10.747,.139,.526,'#583f30')
 for(let k of pair){
  const u=val=>-1.041+.361*sin(val*2.237)
  const p=(x,y)=>[x*k,y,.223]
  let path=Array.from({length:27},(_,i)=>{
   let f=i/26
   return p(.513+4.681*f,-.857+.211*sin(f*9.716)+.159*f)
  })
  chain(b,path,gold,.056,5,grain)
  for(let j=0;j<3;j++){
   const x=1.51+j*1.427
   let arc=Array.from({length:16},(_,i)=>p(x+(.347-i*.016)*cos(i*.624),-.871+(.29-.012*i)*sin(i*.624)))
   chain(b,arc,reed,.038,4,grain)
  }
 }
 jewel(b,0,-.821,.287,.553,.553,.196,gold,11,7)
 jewel(b,0,-.821,.412,.423,.424,.183,fire,12,7)
}

// 只响应真实的过桥与落地。六车各自计算，把最大一股风写给龙首，不叠加六份雾。
const foams=['#a5e9d1','#e1faed','#ffdc88','#fff8d3','#59c5b0'].map(x=>new T.Color(x))
export function crossingDragons(o){
 const F=passages(o,4),draw=sprayInk(o.scene,688)
 const throats=[]
 planks(o,F)
 for(let k of pair){
  scales(o,F,k)
  let a=F.station(330),q=F.station(330,k*12.185,3.513)
  const angle=-a.heading-k*.242
  let move=articulate(o,o.model.mj_ming,q,angle,1.072)
  throats.push({k,move,q,angle})
 }
 const R=rng(916711)
 const fog=Array.from({length:177},(_,i)=>[R(),R(),R(),R(),foams[i%5]])
 function plume(r,eye,prefs){
  const p=throats[0].q
  if(abs(eye.x-p.x)+abs(eye.z-p.z)>381)return draw.seal()
  let n=0,wind=0,pay=0,at=0
  for(let a of r.actors){
   if(a.route!==4)continue
   const s=mod(a.s,r.map.L),d=(s-F.f.s)*F.f.scale
   if(d<106||d>553)continue
   n=max(n,smooth(d,118,225)*(1-smooth(d,335,408)))
   if(a.spanFlight&&a.air)wind=max(wind,smooth(d,252,303))
   const ago=r.t-a.cloudTouch
   if(ago>=0&&ago<1.72){
    const u=(1-smooth(ago,.08,1.697))
    if(u>pay){pay=u;at=ago}
   }
  }
  const t=r.t
  for(let {k,q,angle,move} of throats){
   const x=sin(t*1.871+k*.153),y=cos(t*2.17+.232*k)
   const h=.347*n+.158*x+.567*wind+.271*pay
   const pen=beside(q,angle,.13*y,h,0)
   const yaw=angle-k*(.023*x+.068*n),pitch=.037*y-.074*n-.042*wind
   move(pen,yaw,1.072,.061*x*k,pitch)
   if(!prefs.fx)continue
   const mouth=beside(pen,yaw,0,-1.074-4.2*pitch,4.077)
   for(let j of pair){
    const at=beside(pen,yaw,1.164*j,.666-2.223*pitch+.062*x*k*j,2.196)
    draw.put(at.x,at.y,at.z,0,.121,1,.29+.243*n,.94,foams[2],.322+.53*n)
   }
   if(n<=0&&!pay)continue
   for(let [phase,s,v,u,col] of fog){
    // 雾在柱头外侧回卷，跨过桥头时向身后逸散。玩家高度只控制起伏。
    let f=(phase+t*(.573+.213*u))%1
    let phi=TAU*v-f*6.14+1.73*t
    let radius=(.174+f*(.29+1.323*s))*(1+.77*n)
    let a=f*(3.432+8.813*n+3.736*wind)
    let lateral=k*(2.442*f*f+.241*f)+radius*sin(phi)
    const away=beside(mouth,yaw+k*.199,lateral,radius*cos(phi)+f*(-.86+3.27*f-1.886*s),a)
    if(f<.943)draw.put(away.x,away.y,away.z,k*3*f,2.816*f,1,.034+.134*u*(1.08-f),1.207+1.968*v,col,(.231+.347*s)*n*(1-smooth(f,.513,.9)))
    if(pay&&s<.546){
     const d=362+min(129,at*(81+66*v))-9+phase*12
     let m=7.814+3.015*at+2.34*s
     const tag=F.station(d,k*m,(1+at*(4.61+5.93*phase))+6.657*u)
     draw.put(tag.x,tag.y,tag.z,-k,2.15,3,.09+.206*u,1.917+1.26*phase,col,.722*pay)
    }
   }
  }
  draw.seal()
 }
 return plume
}
