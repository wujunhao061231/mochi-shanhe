// 飞白短卷的独立平面试跑线。s 为中心线里程，初始方向 -Z，向右转为正。
// 先拟合平面弧段与直线并解闭合约束，再把道路、护栏和地图取自同一组站点。
import {mod,mix} from '../data.js'
const {sin,cos,atan2,PI,abs,sign}=Math
const L=4260,step=.5,N=L/step,width=15,home=245
// [包角 °，中心线半径 m，两端各自的缓和段长 m，出弯直线长 m，曲率变化幅度]。
// 末直线跨过起终点，起跑向前 245 米才进入完整折返。第 2 至 4 弯可连续换边。
const plan=[
 [180,15.4,8,223.7050567054973,0],
 [-84,64,26,41.57409869798572,0],
 [69,66,27,84.15826389657835,-0.045],
 [-98,61,28,67.42450112023573,-0.095],
 [46,78,27,55.40685631638116,0.12],
 [-46,68,23,161.91283451235833,0],
 [180,15.4,8,245.24276388389325,0],
 [-48,72,18,50.710686181997616,0.08],
 [-64,59,22,169.70835906186957,-0.06],
 [179,65,30,174.81914628793538,-0.076],
 [-88,57,23,51.800424191077035,0],
 [-46,72,18,242.70487269923194,0.12],
 [180,15.4,8,147.0491383910788,0],
 [-78,68,29,69.83008879484377,-0.11],
 [78,61,25,99.38928807592382,0.08],
 [56,71,21,51.43105240339798,0],
 [-112,58,27,65.69692080814794,-0.09],
 [56,69,23,425.9630564230861,0]
]
const delta=(u,v)=>atan2(sin(u-v),cos(u-v))
// 导数为 3q²−2q³。曲率从直线平滑升至 1/r，定圆段连续，出口镜像。
const ramp=q=>q*q*q*(1-.5*q)
// 固定在路边的出入弯参照。相对几何弯起点/终点的距离，车辆运动不读取这些值。
const kinds=['hairpin','chicane','chicane','square','chicane','chicane','hairpin','double','double','hairpin','double','double','hairpin','sweep','square','chicane','square','chicane']
const tips=['深刹折返','左漂入弯','反打换边','甩尾切弯','轻点方向','反打换边','深刹折返','松舵放宽','同向再压','长漂收紧','甩尾切弯','松舵放宽','深刹折返','中段收紧','提早收漂','轻点方向','点刹切弯','出弯开氮']
const cues=[[-11,4.5],[8,17],[9,19],[9,15],[14,22],[8,16],[-12,4],[7,17],[3,11],
 [12,21],[3,11],[7,16],[-12,4],[12,21],[6,13],[9,19],[3,9],[9,17]]
function survey(){
 let s=home,heading=0
 return plan.map(([deg,r,b,run,shape],i)=>{
  const len=abs(deg)*PI/180*r+b
  const a={n:i+1,pin:r<20,deg,side:sign(deg),r,b,shape,kind:kinds[i],tip:tips[i],heading,s,e:s+len,len,run}
  a.entryMark=s+cues[i][0];a.exitMark=a.e-cues[i][1]
  s+=len+run;heading+=deg*PI/180
  return a
 })
}
function bearing(s,turns){
 for(const a of turns){
  if(s<=a.s)return a.heading
  if(s<a.e){
   const u=s-a.s,b=a.b,v=a.e-s
   // 以累计转角为自变量调弯心曲率，保留两端的切向和曲率连续性。
   const f=(u<b?b*ramp(u/b):v<b?a.len-b-b*ramp(v/b):u-.5*b)/(a.len-b)
   return a.heading+a.deg*PI/180*(f+a.shape*sin(2*PI*f)/(2*PI))
  }
 }
 const last=turns[turns.length-1]
 return last.heading+last.deg*PI/180
}
let cache
export function shortScroll(){
 if(cache)return cache
 const turns=survey(),rows=[],bounds={x0:0,x1:0,z0:0,z1:0}
 for(const b of turns){
  const prior=b.n>1?turns[b.n-2].e:0
  b.practice=Math.ceil(Math.max(b.s-160,prior+1))
 }
 const course={name:'回锋',km:L/1000,width,grip:1,surface:1,
  milestones:[0,turns[1].s,turns[6].s,turns[13].s],landmarks:['回锋','连环','回澜','归山']}
 const t={id:12,short:true,variant:'feibai',course,N,L,step,rows,bounds,turns,metres:L,
  forks:[],spans:[],changes:new Set(),zones:[],items:[],jumps:[]}
 let x=0,z=0
 for(let i=0;i<N;i++){
  const s=i*step,h=bearing(s,turns),b=bearing(s+step*.5,turns)
  const curve=(b-bearing(s-step*.5,turns))/step
  const bend=turns.find(a=>s>=a.s&&s<a.e)
  rows.push({x,z,y:0,heading:h,bank:0,pitch:0,vertical:0,twist:0,
   width,left:width,rightEdge:width,curve,arcSide:bend?.side||0,bend:bend?.n||0})
  bounds.x0=Math.min(bounds.x0,x);bounds.x1=Math.max(bounds.x1,x)
  bounds.z0=Math.min(bounds.z0,z);bounds.z1=Math.max(bounds.z1,z)
  x+=sin(b)*step;z-=cos(b)*step
 }
 t.seam=Math.hypot(x,z)
 t.sample=(s,off=0,elevation=0,out={})=>{
  const d=mod(s/step,N),i=Math.floor(d),u=d-i
  const a=rows[i],b=rows[(i+1)%N]
  const h=a.heading+delta(b.heading,a.heading)*u
  const sa=sin(h),ca=cos(h)
  out.x=mix(a.x,b.x,u)+ca*off;out.y=elevation;out.z=mix(a.z,b.z,u)+sa*off
  out.heading=h;out.right=ca;out.sin=sa
  out.pitch=out.bank=out.vertical=out.twist=0
  out.curve=mix(a.curve,b.curve,u);out.width=width;out.left=out.rightEdge=width
  out.span=null;out.gap=false;out.wash=0;out.grip=1;out.scale=1
  out.material='slate';out.arcSide=a.arcSide;out.bend=a.bend;out.cut=0
  return out
 }
 const {x0,x1,z0,z1}=bounds
 t.xy=(s,size=100,lane=0)=>{
  const p=t.sample(s,0,0,{},lane),scale=.9*size/Math.max(x1-x0,z1-z0)
  return [size*.5+(p.x-(x0+x1)*.5)*scale,size*.5+(p.z-(z0+z1)*.5)*scale]
 }
 cache=t
 return t
}
// 不挂载任何近道。保留通用比赛逻辑的查询接口。
export function cutReady(){return false}
export function cutStep(){}
