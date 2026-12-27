import * as T from 'three'
import {rng,mix} from '../data.js'
import {PI,TAU,canvas,texture,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {foamUnderKeel} from './boats.js'

const coal='#302a25',wood='#5c3224',wax='#834329',red='#ae4022',cord='#66452d'
const stone='#736a55',ink='#22302d',eave='#384740',wash='#e7d6ae',gold='#d3a059'
const green='#36675b',blue='#2f5864',rope='#ac8152',twilight='#261f20'
const {cos,sin,abs}=Math

// Shallow draught river trader. The rocker runs up towards both ends,
// more strongly at the bow. All stays end on the deck or the gunwale.
function trader(b,fold){
 const plank=(u,v,k)=>{
  let e=(2*u-1),q=abs(e)**3
  return [e*(10.018+v*(.984+.73*q)),-1.19+.68*q+v*(2.487+q*(1.026+.51*e)),
   k*(1.231+v*(1.302-.16*abs(e)))*(1-(.672+e*.134)*q)]
 }
 for(let k of [-1,1]){
  relief(b,(u,v)=>plank(u,v,k),18,7,(u,v)=>v<.36?coal:v<.723?wood:v<.95?red:green,skin.wood,(u,v)=>.63+.49*v-.07*sin(u*29))
  for(let v of [.47,.59,.763,.956,1]){
   let path=Array.from({length:19},(_,i)=>plank(i/18,v,k))
   chain(b,path,v===1?coal:v===.956?gold:wax,v===1?.109:.051)
  }
 }
 for(let end of [0,1]){
  let f=(u,v)=>plank(end,u,2*v-1)
  relief(b,f,4,1,wood,skin.wood)
  chain(b,[f(.97,0),f(.97,1)],coal,.17)
 }
 relief(b,(u,v)=>plank(u,.935,v*2-1),18,1,wax,skin.wood)
 // Lighter reed canopy seated on a coaming, ribs bound over it.
 const cover=(u,v)=>[-7.931+u*7.638,1.57+.421*(1-u)**2+2.132*sin(v*PI),cos(v*PI)*1.821]
 relief(b,cover,11,9,(u,v)=>u<.15||u>.86?coal:fold?ink:'#99704b',skin.sail,(u,v)=>.848+.193*sin(v*PI))
 for(let m=0;m<9;m++){
  let list=Array.from({length:10},(_,i)=>cover(m/8,i/9))
  chain(b,list,m%2?cord:rope,.072)
 }
 for(let k of [-1,1]){
  b.clad(skin.wood,-4.131,1.234,k*1.82,8.031,.58,.12,wood)
  beam(b,[-8.627,1.986,k*1.27],[-8.942,3.719,k*1.375],.126,wax,.092)
  beam(b,[-8.942,3.719,k*1.375],[-10.024,3.441,k*1.576],.07,wood)
  b.lantern(-9.762,2.823,k*1.512,'#fa6123',.802)
  beam(b,[7.198,1.758,k*1.413],[8.609,1.93,k*5.54],.112,wood,.058)
  beam(b,[8.52,1.88,k*5.301],[10.08,-.224,k*7.817],.088,wax,.232,4)
 }
 // Cargo is lashed in bundles between the masts.
 for(let j=0;j<5;j++)for(let h=0;h<(j===3||j===2?2:1);h++){
  let x=.901+j*1.392
  beam(b,[x,1.79+h*.677,-1.547],[x,1.79+h*.677,1.547],.532,j%2===1?rope:gold,.532,7,skin.sail)
  for(let k of [-1,1])b.prism(x,1.514+h*.671,k*.97,.979,.756,.104,cord)
 }
 for(let [x,side,ht,w] of [[1.272,1,18.136,12.879],[8.124,-1,10.312,6.827]]){
  b.pole(x,0,1.141,ht,.226,wood,.096,8,skin.wood)
  for(let k of [-1,1]){
   beam(b,[x,ht+.975,0],plank(k>0?.92:.045,.963,k),.051,coal,.032,4)
   beam(b,[x,ht*.776,0],plank(side>0?.464:.717,.992,k),.062,cord,.032,4)
  }
  const h0=fold?.782:.256
  const sail=(u,v)=>{
   let t=h0+(1-h0)*v
   return [x+w*((u-.714)*(.984-.198*v*v)+.021*(1-v)),
    1.471+ht*(t*(.794+.154*u)-.033*sin(u*PI)),side*(.283+1.547*sin(u*PI*.91)*(.34+.647*sin(v*PI)))+.51*(u-.74)]
  }
  let n=side>0?9:6
  relief(b,sail,9,n,(u,v)=>v>.93||v<.176?red:side<0?'#c48245':u>.832?'#dca356':'#f4cd91',skin.sail,(u,v)=>.847+.141*sin(PI*u)+.136*cos(v*19))
  for(let i=0;i<=n;i++)chain(b,Array.from({length:10},(_,j)=>sail(j/9,i/n)),i===0||i===n?wood:cord,i===0||i===n?.087:.044)
  for(let u of [0,1]){
   let l=Array.from({length:n+1},(_,i)=>sail(u,i/n))
   chain(b,l,wood,.056)
   beam(b,l[0],plank(side>0?.23:.634,.959,-side),.038,cord)
   beam(b,[x,ht+1.132,0],l[n],.036,coal)
  }
  b.pole(x,0,ht+.763,.272,.245,gold,.258,7)
  b.quad([x,ht+1.095,0],[x-w*.369,ht+1.232,0],[x-w*.248,ht+.582,.01],[x,ht+.462,.01],red,1,skin.cloth,[0,1,1,1,.741,0,0,0])
 }
}

// The top gallery joins the cash office to the ferry. The soffit stays
// above the high chase camera as the deck begins to bank to the east.
export function ferryGate(b){
 let h=9.386,z=4.27
 for(let side of [-1,1]){
  b.clad(skin.lintel,0,h-.417,z*side,36.81,.529,.56,green)
  b.clad(skin.wood,0,h-1.067,z*side,36.61,.65,.642,wood)
  for(let i=-7;i<=7;i++){
   let x=i*2.467
   b.prism(x,h+.011,z*side,.165,3.763,.187,wood)
   b.prism(x,h+2.826,z*side,.285,.334,1.995,wax)
   b.clad(skin.lintel,x,h+2.986,(z+.591)*side,1.216,.238,1.168,green)
   if(i!==7){
    let q=x+1.225
    b.clad(skin.rail,q,h+.163,z*side,2.344,.805,.128,red)
    b.prism(q,h+.937,z*side,2.47,.116,.154,wood)
    let lattice=abs(i)>4||abs(i)<2
    if(lattice)b.clad(skin.screen,q,h+1.076,z*side,2.391,1.677,.087,'#f0d7a5')
   }
  }
  b.prism(0,h+2.673,z*side,35.317,.306,.391,wood)
  b.prism(0,h+3.226,(z+1)*side,37.617,.31,.345,ink)
  for(let k of [-1,1]){
   for(let x of [10.749,16.261]){
    b.clad(skin.brick,k*x,-8.367,side*z,1.764,9.25,1.834,stone,.972,.926)
    b.clad(skin.wall,k*x,.738,side*z,1.746,.639,1.724,ink,1,.68)
    b.pole(k*x,side*z,1.173,h-1.974,.624,wood,.479,9,skin.wood)
    for(let y of [1.418,1.615,h-2.268,h-1.882])b.pole(k*x,side*z,y,.124,.633,y<4?wax:green,.661,9)
    for(let u of [-1,1]){
     beam(b,[k*x,h-2.112,side*z],[k*x+u*1.651,h-.701,side*z],.263,wood,.201,5,skin.wood)
     beam(b,[k*x,h-2.857,side*z],[k*x+u*1.679,h-.746,side*z],.161,wax,.139)
    }
   }
   b.lantern(k*7.553,h-2.317,side*(z-.08),'#db3e1c',1.382)
   b.lantern(k*13.44,h-2.338,side*z,'#e9471e',1.383)
   // The front board is the size of the calligraphy outside the model.
   b.prism(k*5.009,7.326,z*side,.267,2.507,.413,wax)
  }
 }
 for(let x=-16;x<=16;x+=2)b.prism(x,h-1.016,0,.371,.417,z*2+.661,wax)
 b.prism(0,h-.49,0,35.74,.517,z*2+.39,coal)
 b.prism(0,h+3.13,0,36.881,.358,z*2+1.352,coal)
 b.roof(0,h+3.445,0,39.367,12.844,2.748,ink,eave,true,.839)
 b.roof(0,h+5.947,0,15.84,8.711,1.811,ink,green,true,.683)
 b.clad(skin.plaster,0,h+4.046,0,12.648,2.02,5.891,wash)
 for(let k of [-1,1]){
  b.prism(0,7.342,(z+.343)*k,9.914,2.547,.323,ink)
  for(let y of [7.412,9.653])b.prism(0,y,(z+.522)*k,9.848,.089,.064,gold)
  for(let i of [-2,-1,0,1,2])b.clad(skin.screen,i*2.44,h+4.332,3.015*k,2.279,1.411,.261,wood)
  carved(b,[[14.612*k,h+6.23,0,.145],[16.127*k,h+6.317,0,.167],[16.72*k,h+6.728,0,.191],[16.737*k,h+7.356,0,.076]],ink,.14,6,4)
  for(let j=0;j<3;j++)b.pole(k*(15.468+.37*j),0,h+6.17,.649+.242*j,.164,eave,.093,7)
 }
}
export function jialingModels(make,id){
 if(id!==6)return
 for(let k=0;k<=1;k++)make('riverTrader'+k,b=>trader(b,!!k))
}

function flotilla({t,terrain,at,pack,clock,clear}){
 const rim=foamUnderKeel(pack,clock)
 let hulls=[]
 const ship=(name,s,x,turn,m=1)=>{
  let q=t.sample(s,x)
  let large=name.startsWith('riverTrader')
  let r=(large?14.467:7.56)*m
  if(!clear.rim(q,r)||terrain.at(q.x,q.z)>-2.253)return
  if(hulls.some(p=>Math.hypot(p.x-q.x,p.z-q.z)<p.r+r+.71))return
  let yaw=-q.heading+turn
  q.y=-2.086
  hulls.push({...q,r})
  at(name,q,yaw,m)
  at(rim,{...q,y:-1.974},yaw,(large?10.232:5.31)*m,1,(large?2.211:1.271)*m)
 }
 for(let [s,x,a,m,f=0] of [
  [10687,-68,1.174,1.25],[10739,-59,1.71,1.04,1],[10853,-53,2.046,1.281],[17,-49,1.826,1.153,1],
  [81,-42,1.152,1.053],[107,-86,.274,1.422],[142,-33,2.267,1.16],[219,-64,2.856,1.411],
  [280,47,1.217,1.049],[364,111,.326,1.34],[478,-36,.711,.817],[687,126,1.936,1.216],[938,51,.814,1.213,1],
  [9717,-53,1.714,1.818],[9778,-72,1.931,1.536,1],[9837,-61,1.127,1.632],
  [9918,-41,1.166,1.413],[9977,-82,1.456,1.349,1],[10051,-51,1.746,1.769],
  [10118,32,1.332,1.224],[10161,33,.278,1.384,1]
 ])ship('riverTrader'+f,s,x,a,m)
 for(let [s,x,a,m,rig=0] of [
  [10677,-45,1.174,1.13,1],[10733,-37,1.64,.943],[10774,-46,1.37,1.12],[10811,-38,1.661,1.011,1],
  [10879,-37,1.69,1.36],[28,-75,2.412,1.424,1],[67,-36,1.43,.962],[115,-29,1.953,1.09,1],[188,42,1.16,1.374],
  [197,-34,2.481,1.37],[247,35,1.31,1.281,1],[327,45,1.734,1.21],[553,45,2.076,1.044,1]
 ])ship(rig?'ferry':'skiff',s,x,a,m)
}

export function jialing(o){
 flotilla(o)
}
