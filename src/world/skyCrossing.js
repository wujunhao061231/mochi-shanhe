import {mix,rng,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {min,max,abs,sin,cos,ceil}=Math
const both=[-1,1],lacquer='#723327',chestnut='#704d45',larch='#885942',red='#b9432a',bronze='#b3833d',shadowBlue='#233d40'
const pt=p=>[p.x,p.y,p.z]
const sample=t=>(s,x,h)=>pt(t.sample(s,x,h))

// The lower road crosses at s=6768. Its downhill sight line is open
// all the way through the fork, beneath an overhanging timber truss.
function lip(o){
 const {t}=o,top=t.spans.find(w=>w.soar).s-.16
 const p=sample(t)
 piece(o,'ledgeCantilever',b=>{
  for(let side of both){
   for(let [x,c] of [[2.376,chestnut],[7.21,lacquer]]){
    let X=x*side
    const slant=z=>-35.831+30.844*((z-6720)/65)**.814
    for(let j=0;j<10;j++){
     let d=6720+6.5*j,e=d+6.5
     beam(b,p(d,X,-2.236),p(e,X,-2.236),1.361,c,1.361,6,skin.wood)
     beam(b,p(d,X,slant(d)),p(e,X,slant(e)),1.01,teal,1.02,6,skin.wood)
     if(j>0)beam(b,p(d,X,slant(d)),p(d,X,-2.138),.568,c,.671,7,skin.wood)
     if(j<9)beam(b,p(d,X,slant(d)),p(e,X,-2.549),.512,larch,.498,6,skin.wood)
     if(j>0&&x>4){
      beam(b,p(d,X,slant(d)+.106),p(d,X+.94*side,slant(d)+.106),.582,bronze,.566,8)
      if(j%2===1)beam(b,p(d,X,-2.988),p(d,side*10.51,-1.809),.752,teal,.611,6)
     }
    }
    beam(b,p(6784.471,X,-2.239),p(top,X,-2.239),1.381,c,1.381,6,skin.wood)
   }
   for(let d=6698;d<top;d+=4.96){
    beam(b,p(d,side*9.121,-1.38),p(min(d+4.98,top),side*9.121,-1.38),.592,teal,.592,6,skin.wood)
    beam(b,p(d,side*9.378,-1.659),p(min(d+4.979,top),side*9.378,-1.659),.151,brass,.151,5)
   }
  }
  for(let d=6700;d<top;d+=3.247){
   beam(b,p(d,-9.14,-1.781),p(d,9.14,-1.781),.579,verm,.579,6,skin.wood)
   if(d<6729)beam(b,p(d,-4.19,-15.589),p(d,4.19,-2.167),1.534,chestnut,1.177,6,skin.wood)
  }
 })
}

// Same angled joinery as the high cloud walk, on shorter rock seats.
// Every column terminates inside the rock, even on a banked turn.
export function supports(o,stations){
 let {t,at}=o
 for(let [s,h] of stations){
  let p=t.sample(s),yaw=-p.heading
  let w=(Math.min(p.left,p.rightEdge)-.937)/9.35
  let tilt=abs(p.bank)*10.8*w+abs(p.pitch)*4.211
  let rise=5.961+tilt*.843
  let top=p.y-rise
  const foot=top-h-13.842
  at('skySleeve',{...p,y:foot},yaw,w,top-foot,1.233)
  at('skyYoke',{...p,y:top},yaw,w,(rise-.781-tilt)/6.5,1.131)
  at('skyJoin',{...p,y:p.y-(s>7050&&s<7178?.51:0)},yaw,w,1+.874*tilt,1,p.bank,p.pitch)
 }
 for(let j=0;j<stations.length-1;j+=4)piece(o,'highRibs'+stations[j][0],b=>{
  for(let i=j;i<Math.min(j+4,stations.length-1);i++){
   let s0=stations[i][0],s1=stations[i+1][0]
   const n=ceil((s1-s0)/7.1),p=sample(t)
   for(let k of both){
    for(let y=0;y<n;y++){
     let s=mix(s0,s1,y/n),d=mix(s0,s1,(y+1)/n)
     const x=k*5.937
     beam(b,p(s,x,-1.735),p(d,x,-1.735),.643,shadowBlue,.664,6,skin.wood)
     beam(b,p(s,k*8.601,-1.411),p(d,k*8.601,-1.411),.427,chestnut,.421,6,skin.wood)
     if(y%2===0)beam(b,p(s,x,-1.735),p(s,x*1.64,-1.426),.476,verm,.382,6,skin.wood)
    }
   }
  }
 })
}
export function skyCrossing(o){
 lip(o)
 overpass(o)
 pineStairs(o)
 supports(o,[[6903,6],[6915,5],[6932,7],[6963,11],[6991,8],[7017,12],[7053,12],[7092,12],[7133,13],[7174,10],[7209,12],[7247,13]])
}

// The road at the bottom passes under the same eroded arch seen
// from the crest. Each edge is shared with the soffit below.
function naturalSpan(o,id,A,s1,s2,ceiling,thick=14){
 const {t}=o,R=rng(95651+id*97)
 const n=48,m=16,vari=Array.from({length:n+1},()=>R())
 const pal=['#a19598','#8b7678','#90858a','#a89f95','#70666e','#706066','#a6989c']
 const lo=t.sample(A)
 const point=(j,v,k)=>{
  let u=j/n,x=u*2-1
  let s=mix(s1,s2,u),pow=Math.pow(1-x*x,.647)
  let q=t.sample(s)
  let top=q.y-6.219-(2+3.78*vari[j])*(k!==0?1:0)
  let y=lo.y+ceiling*pow-7.843+6.86*vari[j]*u+2.67*sin(j*.34+v*6.8)
  let slit=sin(j*1.133)*.068+sin(j*.672)*.069+.293*vari[j]
  let r=(.856+.086*cos(j*.798+v*.961)+.112*sin(j*1.33+v*.512)+slit-.109*v)*thick
  let p=t.sample(s,k*r)
  return [p.x,mix(y,top,v),p.z]
 }
 piece(o,'naturalBow'+id,b=>{
  for(let j=0;j<n;j++){
   let sparse=j%6===0||vari[j]<.14
   for(let k of both){
    for(let i=0;i<m;i++){
     let c=pal[sparse?4:i===13?5:i===8?6:i===3?1:(j%4===0?2:j%3===0?3:0)]
     b.quad(point(j,i/m,k),point(j+1,i/m,k),point(j+1,(i+1)/m,k),point(j,(i+1)/m,k),c,.814+.346*vari[j])
    }
    for(let y of [0,1])b.quad(point(j,y,k),point(j,y,0),point(j+1,y,0),point(j+1,y,k),y?'#78907c':'#625667',.84+.19*vari[j])
   }
  }
 },o.rock)
}
function peakSeat(o,list,side=0){
 const {t,at,terrain}=o,R=rng(67923+list[0][0])
 for(let [s,r,h=11,x=0,d=1.037] of list){
  let p=t.sample(s,x,0,{},side),yaw=-p.heading
  let bottom=max(-18,min(terrain.at(p.x,p.z)-13.78,p.y-54.61))
  if(!side&&s>7457&&s<7570)bottom=Math.max(bottom,t.sample(5785).y+57)
  const cap=p.y-h
  const N=max(1,ceil((cap-bottom)/(r*11.584)))
  for(let j=0;j<N;j++){
   const base=mix(bottom,cap,j/N)-.466*r
   const top=mix(bottom,cap,(j+1)/N)
   let w=r*(1+.092*(1-(j+1)/N))
   at('wuling3',{...p,y:base},yaw+(.5-R())*.498,w,top-base,w*d)
  }
 }
}
function overpass(o){
 const seats=[
  [7274,17,9,3,1.23],[7302,17,11,1],[7334,17,9,-3,1.115],[7443,18,10,2,1.029],
  [7457,25,10,2,1.082],[7496,13,11,-3,1.127],[7535,12,8,4,1.068],[7570,18,12,-3],
  [7618,22,11,2],[7656,21,10,1,1.121],[7693,21,9,-2],[7734,23,12,4,1.165],
  [7769,23,10,1,1.208],[7799,17,9,0,.966],[7893,27,10,1,.89],[7941,26,13,1,1.043],
  [7975,17,11,1,1.296],[8016,18,10,1,.957],[8048,16,11,-1],[8083,17,13,-1],[8117,18,12,1],
  [8154,14,13,-2],[8186,15,13,0],[8227,19,15,1],[8269,17,12,1],[8312,16,12,0],
  [8356,21,14,3],[8395,18,12,0],[8437,19,14,0],[8476,17,14,-2]
 ]
 peakSeat(o,seats)
 peakSeat(o,[[7906,15,16,0,1.162],[7941,16,14,0,1.12],[7982,19,16,0,1.059],[8038,21,15,0,1.134],[8097,16,13,-1,1.076],[8145,13,15,0],[8194,14,16,-1],[8249,12,14,0],[8281,11,14,-2]],4)
 peakSeat(o,[[11902,22,12,0,1.314],[11948,21,11,-4,1.115],[11992,18,14,-2],[12029,12,12,-1],[12064,16,9,-3],[12106,22,13,0,1.075],[12142,20,11,2,1.097]])
 naturalSpan(o,0,5780,7457,7570,73,15.1)
 naturalSpan(o,1,6126,7799,7893,98,13.018)
 let plan=seats.map(([s,r,h])=>[s,h])
 plan.push([7356,11],[7385,9],[7413,7],[7828,11],[7855,12],[7876,11])
 supports(o,plan.sort((a,b)=>a[0]-b[0]))
 supports(o,[[11902,12],[11948,11],[11992,14],[12029,12],[12064,9],[12106,13],[12142,11]])
 // The smaller gallery takes its own curved branch towards the moon.
 const p=(s,x,h)=>pt(o.t.sample(s,x,h,{},4))
 piece(o,'highGallery',b=>{
  for(let k of both){
   for(let s=7834;s<8300;s+=8){
    let x=k*3
    beam(b,p(s,x,-1.648),p(s+8,x,-1.648),.762,chestnut,.767,6,skin.wood)
    beam(b,p(s,x,-2.438),p(s+8,x,-2.438),.5,bronze,.51,6,skin.wood)
    beam(b,p(s,x,-1.917),p(s,k*5.861,-1.313),.546,teal,.443,6,skin.wood)
   }
   for(let s of [7906,7941,7982,8038,8097,8145,8194,8249,8281]){
    beam(b,p(s,k*2.583,-29),p(s,k*2.583,-1.712),1.353,chestnut,1.112,6,skin.wood)
    for(let q of both)beam(b,p(s,k*2.583,-18.133),p(s+q*18,k*2.583,-2.449),.757,verm,.654,6,skin.wood)
   }
  }
 })
}
function pineStairs(o){
 const seats=[[6136,10,9,0],[6179,12,12,-2],[6222,18,10,2],[6265,18,12,3],[6313,17,13,1],[6359,21,9,-4],[6402,18,13,-3],[6446,16,8,3],[6491,23,9,-2],[6534,16,9,-2],[6582,19,11,-6],[6626,22,11,5],[6665,22,12,-2]]
 peakSeat(o,seats)
 supports(o,seats.map(([s,r,h])=>[s,h]))
}
