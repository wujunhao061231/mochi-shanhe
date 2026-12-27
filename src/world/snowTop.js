// 木胎、贴金莲瓣、缠绳槽和单独的铁尖。冰尜绕自己的铁尖作进动，台座留在墙外。
import {PI,TAU} from '../util.js'
import {mod,smooth,mix} from '../data.js'
import {skin} from '../craft.js'
import {buildPart,articulate} from './movingPart.js'
import {chain,jewel,beam} from './toolkit.js'
import {reel} from '../paths/iceWhip.js'
const {sin,cos,pow,abs}=Math
const gold='#eab14f',dark='#331b1c',cedar='#833725',snow='#eaf5ed',lapis='#154454',iron='#223744',blue='#42a49b',vermilion='#dc3821',wine='#9b1d17'
const point=(d,y,r)=>[r*sin(d),y,r*cos(d)]
function lathe(b,y,rad,rows,n=60){
 for(let [h,r,c,layer] of rows){
  b.pole(0,0,y,h-y,rad,c,r,n,layer||0)
  y=h;rad=r
 }
}
// 金箔嵌上腰的缠枝莲。线条沿着圆柱表面走，中间留出一条绞绳。
function blossom(b,angle){
 const stroke=(data,c,offset=0)=>{
  const p=data.map(([f,y,w])=>point(angle+f,y,1.969+offset).concat(w))
  chain(b,p,c,.046,5)
 }
 for(let k of [-1,1]){
  const lobe=[[0,2.19,.057],[.127,2.235,.081],[.256,2.39,.063],[.316,2.63,.04],[.284,2.791,.046],[.187,2.839,.058],[.133,2.786,.042],[.142,2.67,.024],[.19,2.662,.003]]
  stroke(lobe.map(([d,y,w])=>[k*d,y,w]),gold)
  stroke([[.051*k,2.347,.019],[.213*k,2.499,.034],[.239*k,2.62,.001]],snow,.012)
  stroke([[0,2.273,.033],[.079*k,2.507,.07],[.063*k,2.698,.047],[0,2.956,.013]],blue)
 }
 stroke([[0,2.439,.042],[0,2.568,.081],[0,2.861,.018]],gold,.027)
}
function woodTop(b){
 lathe(b,0,.026,[
  [.223,.155,iron],[.313,.171,gold],[.4,.241,iron],[.494,.44,cedar],[.558,.491,gold],
  [1.182,1.376,vermilion,skin.wood],[1.212,1.439,dark],[1.283,1.519,gold],
  [1.413,1.629,wine],[1.726,1.711,dark],[1.879,1.929,vermilion],
  [1.96,1.972,gold],[2.017,1.947,dark],[2.086,1.95,blue],
  [3.034,1.95,wine,skin.wood],[3.096,1.986,gold],[3.162,2.017,iron],
  [3.253,2.01,vermilion],[3.319,1.96,gold],[3.377,1.791,cedar],
  [3.44,1.49,wine],[3.469,1.347,gold],[3.473,.971,lapis],[3.527,.87,gold],[3.574,.625,vermilion],
  [3.624,.42,dark],[3.628,.073,gold]
 ])
 for(let i=0;i<8;i++)blossom(b,i*PI*.25)
 for(let i=0;i<20;i++){
  const a=i*TAU/20
  chain(b,[point(a,.506,.447).concat(.004),point(a+.138,.91,1.035).concat(.036),point(a+.178,1.217,1.436).concat(.014)],i%2?gold:dark)
  jewel(b,...point(a,3.504,1.131),.06,.06,.06,snow,6,4)
  jewel(b,...point(a,1.928,1.967),.055,.061,.055,lapis,6,4)
 }
 for(let i=0;i<3;i++){
  let strand=[]
  for(let j=0;j<=78;j++){
   const m=j/78,t=m*TAU
   strand.push(point(t,1.451+.093*(i+m),1.676+.021*(i+m)))
  }
  chain(b,strand,i===1?snow:gold,.05,5)
 }
 jewel(b,0,3.643,0,.278,.126,.278,blue,20,8)
}
function stoneDais(b){
 lathe(b,-15.99,2.964,[
  [-.714,2.411,iron,skin.brick],[-.629,2.758,lapis],[-.352,2.783,dark,skin.wood],
  [-.272,2.914,gold],[-.041,2.923,lapis],[-.017,2.908,snow],[.01,2.742,snow],
  [.017,2.621,iron],[.012,2.571,gold],[.014,.629,'#70a8b7'],[.016,.56,snow],[.025,.001,lapis]
 ],32)
 for(let i=0;i<12;i++){
  const a=i*TAU/12
  let p=point(a,-.123,2.921)
  jewel(b,...p,.071,.08,.072,gold,7,4)
  beam(b,point(a,.013,1.242),point(a+.171,.014,2.561),.049,snow,.002,4)
  for(let k of [-1,1]){
   const h=1.83+.619*cos(16*a+k)
   beam(b,point(a+.091*k,-.354,2.744),point(a+.131*k,-h,2.88),.107,'#81bec8',.004,5)
  }
 }
}
export function lacquer(o){
 const s=reel.pivot,b=o.t.sample(s)
 const p=o.t.sample(s,-b.left-3.524,1.051)
 const base=buildPart(o,'xuedun',stoneDais)
 const top=buildPart(o,'xuegua',woodTop)
 o.at(base,p,0,1)
 const tilt=articulate(o,top,p,.123)
 return (r,soft)=>{
  const d=mod(r.me.s,o.t.L)-s
  if(abs(d)>485)return
  const t=r.t,w=r.works?.iceTop,age=w?t-w.t:99
  const spin=soft?0:smooth(age,0,.132)*(1-smooth(age,reel.spin-1.548,reel.spin))
  // 先收摆，再匀速旋转。转慢时进动半径加大，末帧保留余角。
  const a=Math.min(reel.spin,Math.max(0,age)),f=Math.min(a,3.127),g=a-f
  const angle=w&&!soft?23*(f-.094*f*f)+9.48*g-1.758*g*g:0
  const q=soft?0:t*1.667+angle*.542
  const sway=soft?.038:mix(.179+.028*cos(t*1.132),.018,spin)
  tilt(p,.161*t+angle,1,sway*sin(q),sway*cos(q))
 }
}

