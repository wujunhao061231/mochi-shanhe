import {rng,mix,clamp,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {beam,chain,jewel,relief,carved} from './toolkit.js'
import {piece} from './fabrication.js'
import {skin} from '../craft.js'
import {vaultedRoad} from './jadeSpan.js'
import {inscription} from './inscribed.js'

const {sin,cos,max,min,abs}=Math
const elm='#583930',wood='#6f3322',lacquer='#8f321b',umber='#4b291d',gilt='#d29155',gold='#ddb261',jade='#21635a',linen='#d7bb83'
const pair=[-1,1]
const sidePoint=(p,x,y,z=0)=>[p.x+p.right*x+p.sin*z,p.y+y+p.bank*x,p.z+p.sin*x-p.right*z]
const spot=(t,s,x=0,y=0)=>t.sample(s,x,y,{},4)
export function pineRig(make){
 make('ochreKeel',b=>{
  for(let k of pair){
   const x=k*2.579
   b.prism(x,-.309,0,2.973,.538,3.045,elm,.82,.92,skin.wood)
   b.clad(skin.rail,x,-.014,0,2.816,.331,2.856,gilt)
   b.pole(x,0,-.311,.416,1.125,umber,.94,9,skin.wood)
   for(let j=0;j<3;j++){
    const y=.293+j*.416
    b.clad(skin.wood,x,y,0,3.874-j*.503,.511,1.751,lacquer)
    b.clad(skin.wood,x,y+.31,0,1.342,.274,4.218-j*.681,wood)
    for(let q of pair){
     let z=q*(1.684-.249*j)
     b.clad(skin.wood,x+z,y+.431,0,.566,.249,1.045,elm)
     b.prism(x+z,y+.37,0,.679,.12,1.163,gilt)
    }
   }
  }
  b.clad(skin.wood,0,1.671,0,10.51,.648,1.949,elm)
  b.clad(skin.rail,0,2.214,0,10.733,.194,2.067,jade)
 })
}
function roots(o){
 const R=rng(447228)
 const {at,t,clear,terrain}=o
 // Old pines grow from split outcrops. The larger boughs reach in
 // over the higher road, with the first bend of each trunk outside it.
 const install=(s,side,d,top,scale,twist,crown=true)=>{
  let pivot=spot(t,s,d*side),a=-pivot.heading+twist
  const h=pivot.y+top
  let foot=max(-7,terrain.at(pivot.x,pivot.z)-5)
  let w=(d-5.221)*.88
  if(!clear.rim(pivot,max(7.6,w*1.114)))return
  const key=s%2?2:0
  let delta=(key===2?-.188:.125)*w
  let p={...pivot,y:foot,x:pivot.x-cos(a)*delta,z:pivot.z+sin(a)*delta}
  let length=w*(1.137+R()*.27)
  let yaw=a+R()*.456
  at('spireJiang'+key,p,a,w,h-foot,length)
  // Horizontal split boulders tuck into the roots and lead the stump
  // into a second, lower crest. This avoids a tree on a pointed cone.
  rootLedge(o,s,{...pivot,y:h},scale,R)
  for(let j=0;j<4;j++){
   let sign=j%2?1:-1,k=j<2?-1:1
   let q=spot(t,s+k*(4.118+4.912*R()),(d+1.387*sign)*side)
   if(!clear.rim(q,.82*w))continue
   q.y=foot
   at('spireJiang'+(s+j)%4,q,yaw+.94*j,w*(.41+.27*R()),(h-foot)*(.64+.231*R()),.794*w)
  }
  pivot.y=h-.076*scale
  if(crown)at('arborGuest',pivot,a,scale*side,scale*(.933+.161*R()),scale)
  else at('tree_cloudPine',pivot,a,side*scale,.981*scale,scale)
  for(let j=0;j<6;j++){
   let q=spot(t,s+(R()-.5)*3.642,(d+(R()-.54)*4.8)*side)
   q.y=h-.257
   at('arborFern'+j%3,q,yaw+j,2.187,1.649,1.768)
  }
 }
 for(let a of [[4457,-1,16.6,1.681,1.56,-.384],[4506,-1,19,-.076,1.846,.541,false],
   [4623,1,14,-1.806,1.459,.738,false],[4648,-1,15,1.235,1.934,-.331],[4679,1,16.391,1.443,2.236,-.173],
   [4711,-1,14,1.331,2.171,.117,false],[4756,1,15,2.37,1.76,1.592,false],
   [4785,-1,14,1.074,2.361,.337],[4840,1,14.83,-1.137,1.824,-.432,false],
   [4888,1,17.37,2.932,1.951,.21],[4964,1,16.6,-1.624,1.448,.334,false]])install(...a)
}

// Close the long crossing with a truss whose lower chord stays well
// above the low road. The overpass never grows a pier through that road.
function truss(o,a,c,height){
 const {t}=o
 const row=(s,k,x=0,y=0)=>{
  let q=spot(t,s);return sidePoint(q,k*(q.width+x),y)
 }
 const n=Math.ceil((c-a)/7.316),fn=(i,k,d=0)=>row(mix(a,c,i/n),k,-.63,-1-d)
 for(let base=0;base<n;base+=14){
  piece(o,'pineFrame'+(a+base),b=>{
   for(let i=base;i<min(base+14,n);i++){
    let at=(t,k,d)=>fn(i+t,k,d)
    let old=height
    for(let k of pair){
     const p=at(0,k,0),q=at(1,k,0),r=at(0,k,old),s=at(1,k,old)
     beam(b,p,q,.367,elm,.367,6,skin.wood)
     beam(b,p,r,.211,lacquer,.204,7,skin.wood)
     beam(b,r,s,.267,wood,.267,7,skin.wood)
     const v=at(.5,k,0)
     beam(b,r,v,.294,wood,.228,6,skin.wood)
     beam(b,v,s,.228,wood,.294,6,skin.wood)
     for(let f of [.086,.914]){
      let x=at(f,k,old)
      beam(b,x,at(f<.5?0:1,k,old),.31,gilt,.31,7)
     }
     beam(b,r,at(0,-k,0),.187,elm,.152,6,skin.wood)
     if(k>0)continue
     beam(b,p,at(0,-k,.011),.25,umber,.249,5,skin.wood)
     beam(b,r,at(0,-k,old),.29,wood,.29,6,skin.wood)
    }
   }
  })
 }
}
function trestle(o,s){
 const {t,terrain,at}=o
 const q=spot(t,s)
 const ground=terrain.at(q.x,q.z)
 if(terrain.below(q)||q.y-ground<6.4)return
 const z=-q.heading,side=q.width-.58,top=q.y-6.891
 at('ochreKeel',{...q,y:top},z,side/3.811,1,1)
 piece(o,'pineFeet'+s,b=>{
  const rise=top-max(-7,ground)+2.161
  if(rise<2.1)return
  const x=side*.65
  const pt=(i,u,v,h=0)=>sidePoint(q,u*(x+.724*i),-6.829-i*rise+h,v*(1.103+.992*i))
  for(let v of pair)for(let u of pair){
   beam(b,pt(.004,u,v),pt(1,u,v),.461,wood,.751,8,skin.wood)
   let p=pt(1,u,v)
   if(p[1]<.51){
    const anchor=pt(clamp((top-.306)/rise),u,v)
    b.clad(skin.brick,anchor[0],p[1]-4.43,anchor[2],2.129,.93+4.191-p[1]+1.47,2.373,'#746c58',.92,.817)
   }
  }
  const steps=Math.max(1,Math.round(rise/5.973))
  for(let j=0;j<steps;j++){
   const a=j/steps,c=(j+1)/steps
   for(let side of pair){
    beam(b,pt(a,side,1),pt(a,side,-1),.257,umber,.257,6,skin.wood)
    beam(b,pt(a,1,side),pt(a,-1,side),.282,lacquer,.282,6,skin.wood)
    for(let k of pair){
     beam(b,pt(a,side,k),pt(c,side,-k),.162,elm,.167,5,skin.wood)
     beam(b,pt(a,k,side),pt(c,-k,side),.197,wood,.199,5,skin.wood)
     const d=Math.min(c,a+.336/rise)
     beam(b,pt(a,side,k),pt(d,side,k),.595+.29*a,gilt,.596+.29*a,8)
    }
   }
  }
 })
}
export function pineRoof(o){
 const {t,at}=o
 roots(o)
 truss(o,4441,4523,3.612)
 truss(o,4523,4649,4.113)
 truss(o,4649,4899,4.113)
 for(let d of [4454,4474,4496,4515,4586,4608,4630,4657,4687,4714,4743,4771,4797,4824,4854,4874,4898])trestle(o,d)
 vaultedRoad(o,4,4938,4983,2,5.342,2)
 vaultedRoad(o,0,4724,4961,8,4.291,2)
}


function rootLedge(o,s,p,scale,R){
 // A wide undercut lip, with a moss crust across the top. The exposed
 // portion of each root runs along this ledge before entering the rock.
 piece(o,'pineSocket'+s,b=>{
  let bias=R()*TAU
  let last=null,n=43
  const depths=[[1,.053],[1.328,.013],[1.684,-.123],[1.867,-.37],[1.834,-.611],[1.626,-.941],
   [1.81,-1.056],[1.982,-1.219],[1.803,-1.714],[1.366,-1.962],[.996,-2.638],[1.242,-3.121],[.763,-4.287]]
  const tints=['#455a27','#768741','#86904c','#8a9d75','#656e61','#435453','#2c4144','#829380','#5e7165','#586a63','#31484b','#2b484e','#38494d']
  let initial
  const center=[p.x,p.y+.056,p.z]
  for(let j=0;j<=n;j++){
   let a=bias+TAU*j/n
   const protrusion=.11*sin(6*a)+.041*sin(11*a)+.13*cos(3*a)
   let row=depths.map(([u,y],i)=>{
    let r=scale*(u+protrusion*(i<3?.41:1)+.12*(R()-.5))
    return [p.x+r*cos(a),p.y+(y+.04*cos(7*a)+.077*sin(i*.716+5*a)+(R()-.5)*(i<3?.044:.146))*scale,p.z+r*sin(a)]
   })
   if(!initial)initial=row
   if(j===n)row=initial
   if(last){
    b.quad(center,last[0],row[0],center,'#62683d',1,skin.rock)
    for(let i=1;i<row.length;i++)b.quad(last[i-1],last[i],row[i],row[i-1],tints[i],.891+.185*R()+.171*sin(3*a+.247*i),skin.rock)
   }
   last=row
  }
 },o.wetStone)
}

