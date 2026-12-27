// 回龙索道。上游栈头是楔木绞盘，下游落在谷口。两股篾索留在车道外，
// 来回的吊篮从实测绳长反求位置并随绳的速度摆动。下层口侧不跨绳、不加横梁。
import * as T from 'three'
import {rng,clamp,smooth,mix,mod} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {bannerTex} from '../palette.js'
import {relief,beam,chain,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {articulate,coord} from '../world/movingPart.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {pair,pebble,cane,grain,weave,fly,coal,tea,ochre,reed,rice,jade,red,saffron} from './cobble.js'
import {eastEave} from './cableTowers.js'
import {courtyards} from './courtyards.js'
const {min,max,abs,sqrt,sin,cos,floor,ceil,hypot,atan2,acos}=Math
const pine='#74371d',ebony='#412b1d',raw='#915227',cinnabar='#ab3822',ink='#153d3a',celadon='#5d9381',dark='#242f30',shade='#35474a'
function drum(b){
 for(let k of pair){
  const z=k*.42,pt=(a,r,h=z)=>[r*cos(a),r*sin(a),h]
  for(let j=0;j<3;j++){
   const arc=Array.from({length:33},(_,i)=>pt(i*PI/16,1.87+.151*j))
   chain(b,arc,[raw,tea,ebony][j],.111,6,cane)
  }
  for(let i=0;i<16;i++){
   const a=(i+.5)*PI/8
   beam(b,pt(a+.056*k,.301),pt(a,1.951),.132,raw,.077,6,skin.wood)
   if(i%2===1){
    beam(b,pt(a,1.613,-.527),pt(a,1.613,.533),.092,tea,.091,6,cane)
    jewel(b,...pt(a,1.623,.527*k),.157,.157,.173,ochre,7,4,grain)
   }
  }
 }
 for(let i=0;i<6;i++){
  let z=(i-2.5)*.139
  chain(b,Array.from({length:25},(_,j)=>[1.88*cos(j*PI/12),1.88*sin(j*PI/12),z]),i%3?ochre:reed,.097,5,weave)
 }
 beam(b,[0,0,-.93],[0,0,.933],.293,ebony,.293,11,skin.wood)
 for(let k of pair){
  beam(b,[0,0,k*.37],[0,0,k*.634],.59,ink,.53,12,grain)
  jewel(b,0,0,k*.651,.287,.287,.152,red)
 }
}
function load(b,type){
 const a=type===1?celadon:type===2?cinnabar:ochre
 // 吊架顶部的滑靴和扣环，底板留出拉杆，迎风一侧有布角。
 b.clad(skin.wood,0,-.448,0,.433,.67,1.411,ebony)
 for(let z of [-.417,.417])beam(b,[-.29,.17,z],[.29,.17,z],.214,tea,.221,8,grain)
 for(let k of pair){
  for(let v of pair){
   beam(b,[.111*k,-.3,v*.346],[1.147*k,-3.183,v*1.817],.059,tea,.053,5,cane)
   beam(b,[1.149*k,-2.991,v*1.819],[1.131*k,-4.476,v*1.816],.096,raw,.116,6,cane)
  }
  b.clad(cane,0,-4.431,k*1.812,2.641,.157,.237,raw)
  b.clad(cane,0,-3.218,k*1.799,2.512,.112,.213,tea)
  b.clad(cane,1.163*k,-3.289,0,.177,.217,3.971,ebony)
  b.clad(skin.wood,k*.843,-4.707,0,.171,.336,4.184,ebony)
  for(let i=-2;i<=2;i++){
   let x=.439*i
   beam(b,[x,-4.517,k*1.82],[x,-3.156,k*1.82],.048,tea,.041,5,cane)
  }
 }
 b.clad(weave,0,-4.386,0,2.338,1.154,3.581,'#bc8847',1,.987)
 b.clad(weave,0,-4.094,0,2.448,.238,3.613,a)
 if(type===1){
  for(let j=-1;j<=1;j++){
   let z=j*1.14
   b.pole(0,z,-3.369,1.131,.563,ochre,.624,10,weave)
   b.pole(0,z,-2.322,.156,.699,reed,.661,10,cane)
   jewel(b,0,-2.294,z,.601,.347,.589,j===0?'#365227':'#647733',9,5)
  }
 }else{
  for(let j=-1;j<=1;j++)for(let side of pair){
   let z=j*1.121
   b.clad(weave,side*.534,-3.336,z,1.014,.763,1.105,type===0?reed:'#a65836',1,.941)
   b.clad(cane,side*.534,-3.357,z,.083,.842,1.149,ink)
  }
 }
 b.lantern(0,-5.089,0,red,.712)
 const ribbon=(v,s)=>[(s-.5)*.416,-5-.926*v+.157*sin(v*5.74),2.145+3.84*v]
 for(let i=0;i<9;i++){
  let t=i/9,u=t+1/9
  b.quad(ribbon(t,0),ribbon(u,0),ribbon(u,1),ribbon(t,1),type===0?cinnabar:jade,1,fly,[0,t,0,u,1,u,1,t])
 }
 b.clad(cane,0,-5.049,2.112,.346,.862,.091,raw)
}
function bank(b){
 for(let v of pair){
  for(let k of pair){
   const x=2.716*k,z=1.379*v
   b.clad(skin.rock,x,-2.344,z,1.622,3.364,1.541,'#7f7862',1,.747)
   b.clad(skin.wood,x,.867,z,.673,12.131,.717,pine,1,.862)
   for(let h of [1.132,1.62,8.716,9.437,11.367]){
    b.clad(weave,x,h,z,.773,.346,.793,h<2?ink:ochre)
    b.clad(cane,x,h+.068,z,.787,.106,.81,raw)
   }
   beam(b,[x,3.041,z],[x-k*3.108,8.362,z],.191,raw,.226,6,skin.wood)
   beam(b,[x,9.617,z],[x+k*1.482,11.982,z],.208,pine,.167,7,skin.wood)
  }
  b.clad(skin.wood,0,8.266,v*1.363,7.673,.54,.577,ebony)
  b.clad(skin.lintel,0,11.836,v*1.446,9.841,.573,.604,ink)
  b.clad(skin.wood,0,12.387,v*1.461,9.317,.459,.737,raw)
  b.clad(cane,2.666*v,10.777,0,.671,.431,4.19,tea)
  b.lantern(v*4.03,10.619,1.692,red,1.336)
 }
 b.clad(skin.wood,0,12.737,0,10.267,.377,4.356,ebony)
 eastEave(b,0,13.064,0,11.261,6.56,2.266,shade,tea,.472)
}
export function slingKit(make){
 make('mj_traction',drum)
 for(let i=0;i<3;i++)make('mj_hold'+i,b=>load(b,i))
 make('mj_dock',bank)
 make('mj_quay',quay)
 make('mj_tread',b=>{b.clad(skin.wood,0,-.21,0,1.988,.456,2.119,tea)})
}
// 起索台由塔外的短栈和靠山的歇脚棚组成。篮框只经过临江的一侧。
function quay(b){
 b.clad(skin.wood,0,-.532,0,11.89,.412,6.32,ebony)
 for(let k of pair){
  const x=k*5.043
  for(let z of [-2.927,0,2.927]){
   b.clad(skin.wood,x,-1.732,z,.314,3.158,.316,pine)
   b.clad(cane,x,1.129,z,.371,.187,.363,ochre)
  }
  for(let h of [.626,1.037])b.clad(skin.wood,x,h,0,.189,.137,6.123,ebony)
  b.clad(skin.lintel,0,-.584,3.17*k,11.967,.356,.131,ink)
  b.clad(cane,0,-.311,3.263*k,11.947,.078,.228,tea)
  for(let j of pair){
   beam(b,[x*.218,-3.651,k*2.321],[x,-.493,k*2.321],.168,tea,.218,7,skin.wood)
   b.lantern(x*.952,-1.719,k*3.128,red,1.14)
  }
 }
 for(let j=0;j<18;j++)b.clad(skin.wood,(j-8.5)*.633,-.191,0,.613,.218,6.517,j%3===1?pine:raw)
}
function depot(o,site,i){
 const {base,a,d,k}=site
 if(k===1&&i<2)return
 const side=k*(i===2?-1:1),end=i===3||i===0
 const q=beside(base,a,side*9.253,.861,end?-.342:-.851)
 if(o.occupied(q,a,12.14,6.891,1.338)||o.depth(q)>q.y+.147)return
 o.free(q,6.112,true)
 o.at('mj_quay',q,a)
 const root=beside(q,a,0,-.594,0)
 o.pad(root,a,7.364,5.418,'mj_pad')
 if(end||d===245)o.at('mj_teaTent',q,a,.978)
 o.at('mj_oldTea',beside(q,a,-side*1.678,.056,-.667),a+.106*side,1.136)
 if(!end)o.at('mj_oldTea',beside(q,a,side*2.718,.056,-.251),a-.169*side,.611)
 const bridge=beside(base,a,side*3.417,.651,0)
 o.at('mj_tread',bridge,a)
 let ivy=beside(q,a,-side*2.467,-.632,2.788)
 o.at('mj_ivy'+(i%3),ivy,a,.71)
}
function shore(o,F,k,d){
 const p=F.station(d),base=F.station(d,(p.width+11.076+(k===1?(d===115?-1.517:2.321):.584))*k,-.314)
 const a=-p.heading-k*PI*.5
 let height=base.y-o.depth(base)
 o.at('mj_dock',base,a)
 o.free(base,5.089,true)
 const lower=beside(base,a,0,-1.973,0)
 const rock=max(5.626,height+6.714)
 o.at('mj_highFoot',lower,a,1.052,rock,.816)
 const gear=beside(base,a,0,10.381,4.261)
 const knot=beside(gear,a,0,2.197,2.717)
 return {d,k,p,base,a,gear,knot,turn:articulate(o,o.model.mj_traction,gear,a,1)}
}
function hoist(o,F,k){
 const bars=(k===1?[115,164,252,329]:[81,158,245,341]).map(d=>shore(o,F,k,d))
 bars.forEach((q,i)=>depot(o,q,i))
 const stages=[]
 let length=0
 piece(o,'mj_harness'+(k+1),b=>{
  for(let i=0;i<bars.length;i++){
   let site=bars[i]
   const at=(x,y,z)=>coord(beside(site.base,site.a,x,y,z))
   for(let d of pair){
    // 两道绳轮吊臂。索上悬篮从靠路一侧经过，留出摆幅。
    beam(b,at(2.661*d,4.482,1.522),at(.27*d,10.439,3.815),.156,pine,.199,7,skin.wood)
    beam(b,at(2.681*d,8.561,1.189),at(0,10.427,3.317),.187,tea,.19,7,skin.wood)
   }
   beam(b,at(0,10.384,-2.144),at(0,10.384,5.044),.234,dark,.276,9,grain)
   // 绳轮外侧留出完整悬篮的净空。滑靴走挑梁顶端的槽轮，吊架可以平顺越塔。
   for(let x of [-.967,.967]){
    beam(b,at(x,11.744,1.56),at(x,11.934,6.839),.126,ink,.13,7,skin.wood)
    beam(b,at(x,11.935,6.748),at(x,11.935,7.121),.268,ochre,.266,12,grain)
    beam(b,at(x,11.936,6.211),at(x,10.752,4.416),.103,tea,.113,6,cane)
   }
   beam(b,at(0,14.728,0),at(0,16.318,0),.144,pine,.187,8,skin.wood)
   jewel(b,...at(0,16.174,0),.248,.147,.248,ochre)
   const s=site.knot
   if(i===bars.length-1)continue
   const end=bars[i+1],q=end.knot
   const d=hypot(q.x-s.x,q.z-s.z),h=q.y-s.y,drop=d*(i===1?.0584:.0432)
   const pos=(t,z=0,h0=0)=>[mix(s.x,q.x,t)+z*(q.z-s.z)/d,s.y+h*t-4*drop*t*(1-t)+h0,mix(s.z,q.z,t)-z*(q.x-s.x)/d]
   const n=ceil(d*.671)
   let last=pos(0),v=length,index=[length]
   for(let j=0;j<=n;j++){
    let t=j/n,x=pos(t)
    if(j>0){
     length+=hypot(last[0]-x[0],last[1]-x[1],last[2]-x[2])
     beam(b,last,x,.111,tea,.111,6,weave)
     if(j%3===1)beam(b,pos(t-.0063),pos(t+.0063),.142,ochre,.14,7,cane)
     index.push(length)
    }
    last=x
   }
   stages.push({pos,d,h,drop,start:v,length,heading:atan2(s.x-q.x,s.z-q.z),index,n})
   // 另一股是固定承重索，吊在塔顶外侧；红色短穗给高速下坠一个高度参照。
   const rail=(t,a=0)=>{
    let q=pos(t,-6.978*k+a,3.619+2.77*4*t*(1-t))
    for(const [side,tie] of [[0,site],[1,end]]){
     const root=coord(beside(tie.base,tie.a,0,16.197,a))
     const raw=pos(side,-6.978*k+a,3.619)
     for(let i=0;i<3;i++)q[i]+=(root[i]-raw[i])*(side?t:1-t)
    }
    return q
   }
   for(let m of [-.159,.159])chain(b,Array.from({length:35},(_,i)=>rail(i/34,m)),ochre,.091,5,cane)
   const num=i===1?11:6
   for(let j=1;j<num;j++){
    const u=j/num,v=rail(u)
    let [x,y,z]=v
    beam(b,rail(u,-.351),rail(u,.351),.118,ink,.103,5)
    beam(b,v,[x,y-1.195,z],.031,tea,.027,5)
    b.lantern(x,y-1.271,z,j%3===1?saffron:red,j%2?1.174:.861)
    let tail=(t,r)=>[x+(r-.5)*.418+.247*sin(t*3.24+j),y-1.621-2.542*t,z+.871*t+.271*t*sin(6.51*t+j)]
    for(let e=0;e<6;e++){
     const a=e/6,b1=a+1/6
     b.quad(tail(a,0),tail(b1,0),tail(b1,1),tail(a,1),j%2===0?jade:red,.924,fly,[0,a,0,b1,1,b1,1,a])
    }
   }
  }
 },o.mineral)
 const get=(x,phi=0)=>{
  let u=0
  while(stages[u+1]&&stages[u].length<x)u++
  const {pos,index,n,d,h,drop,heading}=stages[u]
  let i=clamp(floor(n*(x-index[0])/(index[n]-index[0])),0,n-1)
  while(i>0&&index[i]>x)i--
  while(i<n-1&&index[i+1]<x)i++
  const t=(i+clamp((x-index[i])/(index[i+1]-index[i])))/n
  const [X,Y,Z]=pos(t)
  let yaw=heading
  const prev=stages[u-1],next=stages[u+1]
  if(prev)yaw=mix(.5*(prev.heading+heading),heading,smooth(t,0,.08))
  if(next)yaw=mix(yaw,.5*(next.heading+heading),smooth(t,.92,1))
  return {q:{x:X,y:Y,z:Z},yaw,pitch:atan2(h-4*drop*(1-2*t),d)}
 }
 const carriages=[]
 const span=length-16
 for(let j=0;j<3;j++){
  let z=8+span*(.139+.353*j)
  const {q,yaw}=get(z)
  carriages.push({id:j,z,move:articulate(o,o.model['mj_hold'+(k>0?j:(j+1)%3)],q,yaw,1.107)})
 }
 const speed=11.141
 return {
  // 选用同一根篾索往返，三篮用一条牵引绳串接，前后保持净空。
  step(time,depth){
   const phase=time*speed/(span*.191)+.751*k
   const position=span*.121*sin(phase)
   for(let {turn,gear,a} of bars)turn(gear,a,1,k*position/1.879,0)
   for(let {id,z,move} of carriages){
    const d=z+position,x=get(d)
    const bank=.087*sin(2.814*time+.493*id)+.039*cos(phase)
    const pitch=.077*sin(phase)+.046*sin(time*2.231+id)
    move(x.q,x.yaw,1.082,bank,pitch)
   }
  },get,bars,length
 }
}
export function haulWay(o){
 const F=passages(o,6)
 const down=hoist(o,F,-1),back=hoist(o,F,1),center=F.station(219)
 return (r,eye)=>{
  if(abs(eye.x-center.x)+abs(eye.z-center.z)>604)return
  down.step(r.t);back.step(r.t)
 }
}
