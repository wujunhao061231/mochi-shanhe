// 杩槎是一组三脚木架。迎水面铺篾席，用压梁和石笼稳住脚。
// 最接近水口的四组随竹索松开向外倾，视线和轮迹之间不悬挂横绳。
import {PI,TAU} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {articulate} from '../world/movingPart.js'
import {piece} from '../world/fabrication.js'
import {stream} from '../world/runningWater.js'
import {beside} from './yards.js'
import {dams} from './flood.js'
import {cane,pebble,fly,weave,writing,coal,tea,ochre,red,aqua,jade,rice,saffron,reed,pair} from './cobble.js'
const {sin,cos,abs,pow,min,max,exp,sqrt,floor}=Math
function wound(b,x,y,z,r,n,fibre,fall=.051){
 for(let j=0;j<n;j++){
  let pts=[]
  for(let i=0;i<=12;i++){
   const a=TAU*i/12
   pts.push([x+r*cos(a),y+j*.137+fall*cos(a+.54),z+r*.864*sin(a)])
  }
  chain(b,pts,j%3?fibre:ochre,.081,5,cane)
 }
}
function stake(b,p,q,w=.279,paint=tea){
 beam(b,p,q,w,paint,.916*w,11,skin.wood)
 const at=v=>p.map((x,i)=>mix(x,q[i],v))
 for(let [j,h,c] of [[.073,.14,coal],[.162,.187,ochre],[.843,.932,red],[.933,.954,reed],[.987,1.008,'#aa7346']]){
  beam(b,at(j),at(h),w*1.04,c,w*1.036,11,cane)
 }
 const v=at(1.006)
 jewel(b,...v,.981*w,.235*w,.981*w,reed,11,3,cane)
}
function tripod(b){
 const A=[-2.671,-.738,.84],B=[2.461,-.811,.872],C=[.211,-.837,-2.416]
 stake(b,A,[.76,8.32,.34],.331,'#775235')
 stake(b,B,[-.858,8.838,.26],.323,'#704b28')
 stake(b,C,[.235,8.035,.872],.351,'#8f603d')
 // 红布拴在结上。顶端两条篾箍厚薄略有差别。
 wound(b,.018,5.994,.373,.892,5,reed,.16)
 wound(b,-.183,6.734,.417,.677,2,red,.1)
 const apron=(t,u,z=0)=>{
  const r=2.829+.29*cos(t*3.97)
  return [(u-.5)*r*2,.584+t*3.471+.16*cos(5*u+2.11),1.22-.396*t-.141*cos(4.892*u)+z]
 }
 relief(b,apron,5,12,(t,u)=>u<.15?'#997747':'#b39961',weave,(t,u)=>.818+.177*u+.11*sin(u*6.1),.51)
 for(let k=0;k<=12;k++){
  const x=k/12
  const q=(v)=>apron(v,x,.122)
  const poles=[q(-.077),q(.317),q(.649),q(1.049)]
  chain(b,poles,k%3?ochre:tea,k%3?.054:.089,5,cane)
 }
 for(let y of [.041,.388,.911]){
  let q=Array.from({length:8},(_,k)=>apron(y,k/7,.221))
  chain(b,q,y>.8?reed:tea,y>.8?.126:.107,8,cane)
 }
 beam(b,[-3.185,1.431,.24],[3.262,1.623,.216],.24,tea,.241,9,skin.wood)
 for(let s of pair){
  beam(b,[s*2.075,.547,.19],[.141,.591,-2.413],.178,'#664723',.182,7,cane)
  beam(b,[s*1.576,2.24,.298],[.221,2.021,-1.624],.132,'#996332',.143,7,cane)
  const p=(v,u)=>[s*(.34+v*.826+.411*sin(4.41*v+1.74))+.643*(u-.5),6.604-2.139*v+.103*(u-.51),1.19-.416*v+.15*sin(5.73*v+u)]
  // 整条布带的根部固定，散尾留一小截飞白。
  for(let j=0;j<9;j++){
   let t=j/9,h=t+1/9
   b.quad(p(t,0),p(h,0),p(h,1),p(t,1),s>0?red:'#ed6c33',.88+.128*cos(t*8),fly,[0,t,0,h,1,h,1,t])
  }
 }
}
function frame(b){
 b.prism(0,-.314,0,7.42,.361,5.871,coal,.94,1,skin.wood)
 for(let j=0;j<11;j++){
  const x=(j-5)*.638
  b.clad(skin.wood,x,.051,0,.613,.169,5.873,'#ae7e52',.794+.119*sin(x*2.72))
 }
 for(let s of pair){
  b.clad(skin.wood,s*3.138,-.862,0,.431,.64,6.177,tea)
  for(let k of pair){
   b.pole(s*3.121,k*2.464,-1.279,1.914,.237,tea,.255,9,cane)
   b.pole(s*3.121,k*2.464,.419,.136,.263,reed,.258,9,cane)
  }
 }
}
function retainingPin(b){
 for(let dir of pair)b.pole(dir*2.93,0,-1.1,1.13,.327,tea,.312,8,skin.wood)
 beam(b,[-2.932,-.83,0],[2.93,-.24,0],.182,'#876039',.127,7,skin.wood)
 beam(b,[2.932,-.918,-.079],[-2.93,-.23,-.079],.152,tea,.126,7,skin.wood)
}
export function gateModels(make){
 make('mj_tripod',tripod)
 make('mj_base',frame)
 make('mj_pin',retainingPin)
}

// 脚手架倾向背水侧。只更新靠近水口的几个活动件；落下后的姿态仍由比赛时钟决定。
export function spillway(o){
 const R=rng(77471),parts=[],t=o.t
 const anchor=t.sample(dams.gate)
 const spray={value:{x:0,y:0,z:.0001}},river=stream(o,6319,spray)
 for(let side of pair){
  const bank=(d,x,y=0)=>o.pos(d,side,x,y)
  const rim=(d,x,y=0)=>{
   let p=bank(d,x,y)
   return [p.x,p.y,p.z]
  }
  const platforms=[]
  for(let j=-6;j<8;j++){
   const d=dams.gate+j*7.36,depth=5.673
   const p=bank(d,depth,-.823+.09*sin(j))
   if(o.occupied(p,p.theta,7.63,6.431,.813))continue
   o.free(p,4.147,true)
   const size=.848+R()*.129,active=j>=-2&&j<=3
   let [low]=o.sampleLot(p,p.theta,7.456,5.634)
   for(let k of pair){
    const q=beside(p,p.theta,0,-.237,k*2.193)
    const height=max(1.294,p.y-low+1.473)
    o.at('mj_pin',q,p.theta,1,height,1)
   }
   o.at('mj_base',p,p.theta)
   const pos=beside(p,p.theta,0,.167,0)
   if(!active){
    o.at('mj_tripod',pos,p.theta,size)
   }else{
    const tilt=articulate(o,o.model.mj_tripod,pos,p.theta,size)
    parts.push({tilt,p:pos,size,j,side,yaw:p.theta})
   }
   const load=beside(p,p.theta,0,.234,1.918)
   o.at('mj_net',load,p.theta,.98,.824,.817)
   platforms.push({p,d,size,active})
   for(let n=0;n<3;n++){
    const d0=d+R()*2.31-1.88
    let off=2.6+R()*2
    let level=-.766+R()*.218
    const curve=(x,w)=>{
     const aa=d0+7.36*x-.86*x*x
     return rim(aa,off-.636*x-1.123*sin(PI*x)+w*(.736+.491*x),level+x*3.354*(1.-x)-.984*x)
    }
    if(active){
     river.panel(curve,4,11,.777,.791+R()*.438,n===0?'#16ada3':'#d1fbef',1)
     river.beads((f,rand)=>curve(f,rand()-.534),52,1.195,rice,.773)
    }
   }
  }
  // 竹索连在相邻杩槎的静桩和腰梁上。开杩处每组之间留出绳尾。
  piece(o,'mj_bonds'+side,b=>{
   for(let i=1;i<platforms.length;i++){
    const a=platforms[i-1],q=platforms[i]
    if(q.d-a.d>9)continue
    for(let k of [0,1]){
     if(k&&(a.active||q.active))continue
     let v=[]
     for(let j=0;j<=7;j++){
      let f=j/7
      let pt=beside(a.p,a.p.theta,0,k?a.size*6.38:.201,k?.361:2.363)
      let en=beside(q.p,q.p.theta,0,k?q.size*6.38:.201,k?.35:2.363)
      v.push([mix(pt.x,en.x,f),mix(pt.y,en.y,f)-(.713+.411*k)*4*f*(1-f),mix(pt.z,en.z,f)])
     }
     chain(b,v,reed,.083,6,cane)
     chain(b,v.map(p=>[p[0],p[1]+.131,p[2]]),k?red:ochre,.063,6,cane)
    }
   }
  },o.mineral)
 }
 river.seal();river.show(false)
 let lastAge=-100
 return (r,eye)=>{
  const stage=r.works?.flood
  const age=stage?r.t-stage.at:-80
  if((anchor.x-eye.x)**2+(anchor.z-eye.z)**2>630**2)return
  if(!stage&&lastAge===-80)return
  if(lastAge>12&&age>=13)return
  lastAge=age
  const stream=smooth(age,.074,.756)*(1-smooth(age,5.917,8.363))
  river.show(stream>.002)
  spray.value.z=max(.0001,stream)
  spray.value.y=.652
  spray.value.x=-.537
  for(let {tilt,p,yaw,j,size,side} of parts){
   const t=age-.121-abs(j+.34)*.127-.037*side
   const raised=smooth(t,0.,.69)*(1-smooth(t,8.646,10.673))
   const wobble=t<.638?0:exp(-4.09*(t-.638))*sin(9.246*(t-.638))
   const beta=.724*raised+.126*wobble
   const q=beside(p,yaw,0,.424*sin(beta),-.539*sin(beta))
   tilt(q,yaw,size,.031*side*raised,-beta)
  }
 }
}

