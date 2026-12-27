import {skin} from '../craft.js'
import {mix,smooth,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {buildPart} from './movingPart.js'
import {beam,chain,jewel,relief,ovalArc,carved} from './toolkit.js'
import {songPaint as P} from './royalTile.js'

const {sin,cos,abs,max,min,sqrt,pow}=Math,both=[-1,1]
const {rim,gold,sun,wood,red,teal,mint,roof,blue,ink,rock,stone,stoneLip,paper,lantern,ebony}=P
const station=[2482,2537,2644,2697,2760,2823,2886,2930,3058,3091]
const point=(t,s,x=0,h=0)=>t.sample(s,x,h,{},5)
const arr=p=>[p.x,p.y,p.z]
const strand=(b,n,at,c,r,nodes=5)=>chain(b,Array.from({length:n+1},(_,j)=>at(j/n)),c,r,nodes)

function below(o,n,s){
 const p=point(o.t,s),flare=n===1||n===8
 const r0=flare?.972:1.186,dx=flare?-2.412:0,span=flare?0:2.619
 const cap=point(o.t,s,dx,-2.693)
 let low=Math.max(-6.31,Math.min(cap.y-.89,o.terrain.at(cap.x,cap.z)-.481))
 let height=cap.y-low
 let joint=buildPart(o,'cloudStrut'+n,b=>{
  const w=flare?.86:1.169
  for(let k of flare?[0]:both){
   let x=span*k
   let legs=(y,d,f,mat,c,r=.98)=>b.clad(mat,x,y,0,w*f,d,f*r,c)
   let base=2.672*r0
   legs(.0,height*.54,base,skin.brick,rock,1.37)
   legs(height*.523,height*.481,base*.823,skin.brick,stone,1.257)
   for(let j=0;j<=2;j++){
    let h=j===0?.22:j===1?.504:.953
    let y=h*height,f=base*(j===2?.98:1.116)
    legs(y,.294,f,skin.wall,stoneLip,1.224)
    legs(y-.194,.223,f*.798,skin.wood,blue,1.257)
    legs(y+.274,.113,f*.946,skin.wood,rim,1.227)
   }
   for(let k of both){
    b.prism(x+k*w*base*.396,.215,0,.124,height,base*.862,rock)
   }
   if(height>16){
    for(let side of both){
     let z=side*base*.531,y=height*.755
     b.clad(skin.wood,x,y-1.683,z,1.227,3.314,.215,teal)
     for(let h of both)for(let j of both){
      beam(b,[x+.488*j,y,z+.139*side],[x,y+h*1.295,z+.139*side],.069,rim,.07,5)
     }
     jewel(b,x,y,z+.161*side,.249,.349,.107,gold,9,5)
    }
   }
  }
  let left=-5.184-dx,right=5.184-dx
  for(let j=0;j<3;j++){
   let y=height-1.317+j*.659
   beam(b,[left+j*.136,y,0],[right-j*.136,y,0],.457,j===2?red:wood,.461,8,skin.wood)
  }
  for(let k of both){
   if(height>5.1)beam(b,[span*k,height-4.817,0],[5.149*k-dx,height-.314,0],.463,red,.33,8,skin.wood)
   if(!flare&&height>7)for(let h of [.379*height,.716*height]){
    beam(b,[-2.711,h,0],[2.711,h,0],.52,rock,.52,6,skin.brick)
   }
  }
 })
 o.at(joint,{x:cap.x,z:cap.z,y:low},-p.heading)
}
function span(o,n,left,right){
 const t=o.t,steps=2*Math.ceil((right-left)/7.86)
 const gap=n===1||n===7,crest=gap?2.221:2.601
 const rise=gap?2.774:n===0||n===8?.982:7.447
 piece(o,'loomVault'+n,b=>{
  let at=(j,x,v)=>arr(point(t,mix(left,right,j/steps),n===0&&x>0?x*(.719+.281*smooth(j,0,9)):x,v))
  let chord=j=>-crest-rise*abs(2*j/steps-1)**2.427
  for(let j=0;j<=steps;j++){
   let u=j/steps,p=point(t,mix(left,right,u)),w=p.width
   let h=chord(j)
   if(j%2===0){
    beam(b,at(j,-w-1.176,-1.284),at(j,w+1.176,-1.284),.297,wood,.281,7)
    if(j%4===0)beam(b,at(j,-w+.179,h),at(j,w-.179,h),.231,teal,.233,7)
   }
   for(let k of both){
    let a=(x,y,off=0)=>at(j+off,k*x,y)
    const edge=w-.684
    if(j<steps){
     let next=chord(j+1)
     beam(b,a(w+.204,-1.473),a(w+.204,-1.473,1),.207,red,.201,7)
     beam(b,a(w+.282,-1.13),a(w+.282,-1.13,1),.067,rim,.067,6)
     beam(b,a(edge,h),a(edge,next,1),.412,wood,.405,8,skin.wood)
     beam(b,a(edge+.369,h+.061),a(edge+.369,next+.062,1),.087,rim,.087,5)
     beam(b,a(edge*.388,h-.163),a(edge*.388,next-.163,1),.241,red,.238,7)
    }
    if(j%2)continue
    beam(b,a(edge,h),a(edge,-1.145),.211,red,.182,7,skin.wood)
    if(j<steps&&abs(2*u-1)>.251){
     let high=chord(j+2)
     beam(b,a(edge,h+.091),a(edge,-1.398,2),.142,teal)
     beam(b,a(edge,-1.398),a(edge,high+.091,2),.142,teal)
    }
    if(gap&&j%4===2){
     let p=a(w+.708,-2.688)
     b.lantern(...p,lantern,1.771)
     beam(b,p,a(w+.708,-1.313),.059,ebony)
     o.lights.push({x:p[0],y:p[1],z:p[2]})
    }
   }
  }
 })
}
export function featherRoad(o){
 if(o.t.id!==1)return
 silkWay(o)
 for(let [j,s] of station.entries()){
  // 鹊桥中跨横过灯影坊，桥墩落在两侧岸上。
  if((j===1||j>=6)&&j<station.length-1)below(o,j,s)
  if(j<station.length-1)span(o,j,s,station[j+1])
 }
}


const ruby='#a62d23',coral='#ed6343',moon='#fff2bf',cobalt='#274361',verdigris='#1e6668'
function pairOfNeedles(b){
 const point=t=>[2.168*sin(t*PI)*.618+1.564*t**3,-1.84+t*23.919,0]
 // Tapered hairpins with a blue and gold feather swept off the back.
 for(let k of both){
  const tip=(u,v,d=0)=>[point(u)[0]+v*(.346+.662*sin(u*PI))*(1-.947*u**4),point(u)[1],k*(d+.176+.603*sin(u*PI))]
  relief(b,(u,v)=>tip(u,v*2-1),42,4,(_,v)=>v===1?red:wood,skin.wood)
  for(let h of both)strand(b,34,u=>tip(u,h),rim,.127,8)
  strand(b,34,u=>tip(u,0,.041),red,.159,7)
  relief(b,(u,v)=>{
   let a=tip(u,k)
   return [a[0],a[1],a[2]*(1-2*v)]
  },37,3,ebony,skin.wood)
  for(let j=0;j<4;j++){
   let q=tip(.367+.123*j,0),v=.11*j
   let feather=(t,x,d=0)=>[
    q[0]+(4.86-v)*t+.5*sin(t*PI)+(x-.5)*1.64*sin(t*PI)+d,
    q[1]+t*(1.639+4.916*t)-.316*sin(t*TAU),
    k*(.199+.213*j+.346*x)]
   relief(b,feather,25,5,(u,v)=>v<.5?j%2?blue:cobalt:verdigris,skin.cloth)
   strand(b,24,t=>feather(t,.55,.021),gold,.104)
   for(let u of [0,1])strand(b,21,t=>feather(t,u),rim,.044)
   for(let j=1;j<6;j++)strand(b,3,t=>feather(.107*j+.232+t*.137,t),mint,.051)
  }
 }
 // Glazed shuttle and long pointed tail.
 for(let k of both){
  let c=[1.196,18.941,1.364*k]
  ovalArc(b,...c,1.139,1.612,ebony,.233,0,TAU,29)
  ovalArc(b,c[0],c[1],k*1.563,1.162,1.616,gold,.077,0,TAU,29)
  jewel(b,...c,.824,1.236,.579,mint,16,10)
  jewel(b,.937,19.249,k*1.903,.327,.379,.127,moon,9,6)
  for(let x of [-.63,-.2,.3]){
   beam(b,[x,17.963,1.33*k],[x,14.848+x,1.33*k],.046,rim)
   jewel(b,x,15.344+x,k*1.33,.131,.143,.127,gold,9,5)
   b.pole(x,k*1.33,13.491+x,1.828,.116,red,.057,6)
  }
 }
 for(let i=0;i<5;i++){
  let y=1.721+1.491*i,x=point((y+1.84)/23.919)[0]
  b.clad(skin.wood,x,y,0,2.239,.151,1.814,i%2?red:rim)
 }
}
function silkWay(o){
 let tower=buildPart(o,'weavingPillar',pairOfNeedles)
 let t=o.t
 const at=(s,k,y,d=0)=>point(t,s,k*(point(t,s).width+1.276+d),y)
 const spike=[2549,2697,2886,3028]
 for(let u of [2697,2886])for(let k of both){
  let p=at(u,k,0,.281)
  o.at(tower,p,-p.heading+(k<0?PI:0))
  const A=at(u,k,-1.729,.469),B=at(u,k,-1.729,-1.896)
  o.lights.push(local({...p,bank:0},k*1.231,19,1.339))
  piece(o,'starBolt'+u+'_'+k,b=>{
   beam(b,arr(A),arr(B),.611,wood,.543,8)
   beam(b,arr(A),arr(at(u,k,-3.229,-2.486)),.327,red,.361,8)
  })
 }
 for(let i=0;i<3;i++){
  let l=spike[i],r=spike[i+1]
  piece(o,'featherCables'+i,b=>{
   for(let k of both){
    const yarn=(u,lane=0,n=0)=>{
     let base=i===0?u**2:i===2?(1-u)**2:pow(abs(u*2-1),1.712)
     let d=1.59*base+.577+lane*.283
     let h=1.761+base*15.348+(i===1?1.352:0)+lane*.376
     let ss=mix(l,r,u)
     return arr(at(ss,k,h+n,d))
    }
    const twirl=(u,v,d=0)=>{
     let w=sin(u*TAU*(i===1?5:3)+k*.986)
     let y=-(i===1?2.917:1.581)*sin(u*PI)*.348+.593*w
     return yarn(u,cos(5*TAU*u)*v,.287+y+v*.378+d)
    }
    strand(b,57,u=>yarn(u),ebony,.102,7)
    strand(b,57,u=>yarn(u,1),gold,.076,6)
    relief(b,(u,v)=>twirl(u,v*2-1),130,4,(u,v)=>v===1?gold:i===1?red:ruby,skin.cloth,(u,v)=>.954+.241*cos(u*TAU*5)+.103*v)
    for(let j of both)strand(b,116,u=>twirl(u,j),rim,.051)
    let n=i===1?17:12
    for(let j=1;j<n;j++){
     let u=j/n,h=j%3?1.043:1.693
     let a=yarn(u),p=arr(at(mix(l,r,u),k,-1.47,.139))
     beam(b,a,p,.044,j%2?wood:vermilionTone,.054,5)
     let rail=arr(at(mix(l,r,u),k,-1.263,-1.046))
     beam(b,p,rail,.163,red,.193,6)
     let ball=yarn(u,1.467,0)
     if(j%3===0){
      b.lantern(ball[0],ball[1]-.662,ball[2],j%2?lantern:coral,h)
      beam(b,a,ball,.058,wood,.063,5)
     }else{
      jewel(b,...a,.117,.188,.118,gold,8,5)
     }
    }
   }
  })
 }
}
const vermilionTone='#8a3124'

