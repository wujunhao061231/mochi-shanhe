import {mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {sources} from '../springs.js'
import {ridgeAt} from './azureLedge.js'
import {piece} from './fabrication.js'
import {stream} from './runningWater.js'
const {cos,sin,abs,min,max}=Math
const sides=[-1,1]
const ink='#172f37',green='#2b6f6a',deep='#305552',stone='#78958c',blue='#55a394',
  copper='#be8746',gold='#e7bc6f',white='#f6e4bb',black='#162425',terra='#a85431',
  wood='#926443',oak='#4d3932',brass='#dca256'

// A hollow cast head. The taper on the snout, brow, barbels and each
// individual crest is independent of the profile of the stone it grows from.
function chi(b){
 const contour=(rows,c)=>{
  for(let i=1;i<rows.length;i++)relief(b,(v,u)=>{
   const [x,y,r,h]=rows[i-1].map((x,k)=>mix(x,rows[i][k],v))
   return [x,y+h*cos(TAU*u),sin(TAU*u)*r]
  },1,22,c,0,(v,u)=>.973+.283*cos(TAU*u)+.061*sin(TAU*u*5))
 }
 contour([[.07,.021,.689,.574],[.35,.117,.87,.729],[1.37,.138,.968,.798],
   [2.237,.29,1.139,1.378],[3.104,.327,1.402,1.524],[4.268,.246,1.526,1.277],
   [5.03,.045,1.133,1.225],[7,0,1.401,1.386],[12.87,0,1.497,1.594]],deep)
 for(let q of [.057,.131,.27,.43]){
  let width=.68+.358*q,h=.632+q*.121
  contour([[q-.049,.07,width,h],[q,.07,width+.011,h+.038],[q+.092,.07,width+.016,h-.017]],q<.14?gold:copper)
 }
 jewel(b,.055,.026,0,.095,.6,.702,black,18,8)
 const stroke=(points,c,r=.05,n=6)=>carved(b,points,c,r,n,4)
 for(let k of sides){
  const line=(points,c,r=.05,n=6)=>stroke(points.map(([x,y,z,w])=>[x,y,z*k,w]),c,r,n)
  // Octagonal flanges anchor the spout in the cutting.
  for(let j=0;j<5;j++){
   const x=4.81+j*.257,w=[1.771,1.914,1.996,1.95,2.47][j]
   beam(b,[x,0,0],[x+.29,0,0],w,[copper,ink,brass,green,deep][j],w+.06,12,0)
  }
  jewel(b,2.416,.741,k*1.071,.691,.419,.451,ink,12)
  jewel(b,2.357,.738,k*1.346,.389,.316,.211,gold,12)
  jewel(b,2.271,.738,k*1.526,.137,.191,.073,ink,9)
  jewel(b,2.212,.816,k*1.58,.053,.071,.035,white)
  line([[1.331,.851,.639,.06],[1.799,1.15,1.161,.171],[2.671,1.058,1.389,.207],[3.429,1.123,1.431,.247],[4.211,1.627,1.659,.103],[4.153,1.836,1.758,.022]],blue)
  line([[1.391,.731,.761],[1.794,1.204,1.274],[2.611,1.148,1.585],[3.277,1.21,1.614],[4.213,1.595,1.747,.011]],gold,.054)
  // Split antler rising back towards the hill.
  line([[2.512,1.367,.627,.393],[2.931,2.397,.964,.247],[3.541,2.84,1.133,.19],
   [4.498,2.875,1.243,.117],[5.526,3.654,1.391,.037]],copper,.178,8)
  line([[3.499,2.81,1.124,.193],[3.434,3.329,1.189,.118],[3.844,3.863,1.322,.013]],gold)
  line([[4.37,2.836,1.251,.114],[4.722,3.443,1.197,.071],[4.722,3.775,1.214,.011]],gold)
  for(let i=0;i<4;i++){
   let h=sin(PI*i/5)*.31-.52*i+.606
   line([[2.676,h,1.01,.313],[3.549,h,1.376,.358],[4.483,h+.123,1.544,.27],
    [5.668,h+.677,1.67,.147],[5.91,h+.442,1.741,.043],[5.763,h+.311,1.773,.024]],i%2?green:blue)
   line([[2.624,h-.234,1.124],[3.957,h-.229,1.71],[4.787,h+.13,1.813],[5.662,h+.668,1.812,.016]],copper,.069)
  }
  jewel(b,.627,.72,.49*k,.449,.312,.357,blue)
  jewel(b,.383,.831,.573*k,.232,.134,.237,black)
  line([[-.018,.437,.55,.118],[.491,.658,.786,.202],[1.054,.448,.918,.183],[1.722,.719,1.09,.147],[2.01,.644,1.146,.04]],copper)
  for(let i=0;i<5;i++){
   let x=.492+i*.304,z=.711+.087*i
   line([[x,.225,z,.097],[x,.019,z+.103,.083],[x-.071,-.127-(i===1?.267:0),z+.159,.016]],white)
  }
  line([[.181,-.103,.717,.107],[1.173,-.058,1.044,.132],[2.418,-.139,1.243,.144],
    [2.494,.206,1.334,.086],[2.294,.24,1.343,.036]],black)
  line([[.146,-.34,.648,.118],[.828,-.46,.917,.181],[1.591,-.334,1.053,.153],[2.184,-.308,1.217,.063]],green)
  line([[.483,.437,.732,.127],[.33,.25,1.255,.111],[1.271,-.126,1.732,.094],
   [1.456,-.868,1.946,.083],[.553,-1.377,2.141,.074],[-.374,-.971,2.15,.064],[-.231,-.497,2.164,.058],[.147,-.649,2.164,.022]],gold)
  for(let i=0;i<4;i++){
   let y=-.11*i,z=i*.221
   line([[1.561,-.396+y,z,.215],[2.017,-1.038,z+.166,.18],[3.246,-1.574+y,z+.324,.161],
    [3.577,-2.126+y,z+.365,.094],[3.189,-2.393+y,z+.356,.043],[3.007,-2.19+y,z+.358,.012]],i%2?copper:green)
  }
 }
 for(let i=0;i<7;i++){
  let x=1.686+i*.388,h=.628+.093*i+sin(i*.457)*.691
  stroke([[x,h-.183,0,.248],[x+.281,h+.433,0,.171],[x+.729,h+.599,0,.089],[x+.863,h+.806,0,.018]],i%2?gold:blue)
 }
}

export function spoutModels(make){
 make('dragonTongue',chi)
 make('jadeDrain',b=>{
  b.clad(skin.rock,0,-16.317,0,7.77,23.34,6.21,'#7a9187')
  for(let k of sides){
   for(let j=0;j<9;j++){
    let h=.22+.78*j
    b.clad(skin.brick,-.035,h,k*3.139,7.726,.717,.177,j%2?'#708b83':'#6e8882')
   }
   for(let m=0;m<3;m++){
    b.clad(skin.rock,0,1.068+m*2.297,k*3.196,7.916,.291,.367,stone)
   }
  }
  for(let [i,w,h] of [[6.9,7.945,.62],[7.36,8.341,.521],[7.707,8.881,.276],[7.916,9.455,.394]]){
   b.clad(skin.rock,0,i,0,w,h,w*.787,i===7.707?green:stone)
  }
  for(let k of sides){
   for(let j=-2;j<=2;j++){
    const z=j*1.115
    b.clad(skin.rock,k*3.964,-2.657,z,.841,9.811,.979,j%2?'#769387':'#609b8b')
    b.clad(skin.wood,k*3.982,5.948,z,.973,.257,.993,copper)
    beam(b,[k*4.021,6.192,z],[k*4.39,7.356,z],.257,stone,.367,6)
   }
  }
 })
}

// Newtonian time along a strip. Gravity spreads the small channels as
// they strike the pavement. The tall stream breaks on a rock first.
function spill(o,w,a,b,fan,lift,amount,seed,mode){
 const t=o.t,R=w.random
 const [s,x,y]=a,[d,h,f]=b
 let long=mode===2
 let start=long?.239:.811
 const route=(u,offset,side)=>{
  const prog=1-(1-u)**(long?.875:1)
  let fade=u*u
  let spread=long?.61+.461*u:mix(start,1,fade)
  let kx=long?.79*sin(u*PI)*cos(offset*11.34+seed):.106*sin(7.886*u+offset*16.34)
  let z=mix(s,d,prog)+offset*fan*spread
  let l=mix(x,h,prog)+kx*fade+side
  let g=mix(y,f,fade)+u*(1-u)*lift+.137*sin(offset*14.113+seed)*u
  return ridgeAt(t,z,l,g)
 }
 let rate=long?.424:mode===1?.831:.88
 w.panel((u,k)=>route(u,k,-.117),14,22,amount*.76,rate,'#4bb8bd',0)
 w.panel((u,k)=>route(u,k*.77,0),12,18,amount*.43,rate*1.13,'#8ae3ea',1)
 let cols=['#dbfeef','#bde1d5','#e3fff9','#9aebe3','#afedec']
 const n=long?81:mode===3?11:36
 for(let i=0;i<n;i++){
  let center=2*(i+.39*R())/n-1,wide=R()**3
  let width=(.009+.083*wide)*(long?.598:1)
  let wiggle=R()*.16+.025,shift=R()*TAU
  let lean=(R()-.618)*(long?1.634:1.327)
  let opacity=amount*(.272+.612*R())
  let side=(R()-.48)*.534
  let steps=long?21:14
  w.panel((u,k)=>{
   let widthNow=width*(.61+.951*u)
   let nu=center*(.54+.424*u)+wiggle*.342*sin(4.73*u+shift)+k*widthNow
   let q=route(u,nu,lean*u+side)
   q[1]+=k*(1-u)*.058+u*(1-u)*sin(center*93.11)*.43
   q[0]+=k*widthNow*fan*.758
   return q
  },2,steps,opacity,rate*(.753+R()*.427),cols[i%5],i%4===0?1:0)
 }
 const strike=(u,r)=>ridgeAt(t,d+(u-.5)*fan*1.716,h+(r()-.5)*(long?1.162:1.476),f+.074)
 w.beads(strike,long?277:mode===3?57:126,long?1.313:.923,'#eafef9',.867)
 w.beads(strike,long?52:mode===3?11:27,long?1.391:.921,'#cff6e9',.78,1)
}
function gush(o){
 const {t,at}=o
 const p=sources[0],s=p.s
 const neck=t.sample(s+.239,8.673,7.11)
 at('dragonTongue',neck,-neck.heading+.411,1.326)
 const wall=t.sample(s+2.41,17.872,-.76)
 at('jadeDrain',wall,-wall.heading+.046,1.24,1.383,1.228)
 let w=stream(o,3132)
 spill(o,w,[s+.239,8.764,7.114],[s,p.x,-.063],1.268,2.377,1.14,7,0)
 w.seal()
}

function cataract(o){
 const {at,t,wetStone}=o
 const p=sources[1],s=p.s
 let w=stream(o,53109),R=w.random
 // Staggered mineral ledges interrupt this fall high above the road.
 for(let i=-5;i<=5;i++){
  let size=.71+.531*R()
  let a=t.sample(s+i*2.693,16.662+1.267*Math.cos(i*1.779),5.37+1.113*R()-i*i*.029)
  at('qStone'+(i+9)%4,a,-a.heading+.361*R(),3.4*size,2.136*size,3.454*size)
 }
 piece(o,'cascadeLip',b=>{
  let n=35
  const rim=(u,z,y)=>ridgeAt(t,s+(u-.5)*23.31,z+.35*cos(8.03*u)+.281*cos(39.35*u+.31*y),y)
  for(let i=0;i<n;i++){
   let u=i/n,v=(i+1)/n
   const bed=(x,h)=>6.186+h+.2*cos(x*13.681)+.361*sin(x*19.62)+.103*R()
   const layers=[[22,-15.329],[13.253,-9.264],[12.661,-6.132],[12.887,-4.341],[12.112,-3.693],[12.245,-2.417],[11.585,-2.187],[11.026,-.728],[10.349,-.319],[10.218,.315],[10.489,.613],[10.775,.493],[16.728,.689],[21.701,.497]]
   let row=layers.map(([x,y])=>rim(u,x,bed(u,y))),next=layers.map(([x,y])=>rim(v,x,bed(v,y)))
   if(i&&b.row)row=b.row
   for(let j=1;j<layers.length;j++){
    let tint=[7,10,12].includes(j)?'#859461':j%4===1?'#416879':'#26565e'
    b.quad(row[j-1],next[j-1],next[j],row[j],tint,.826+.451*R(),skin.rock)
   }
   b.row=next
  }
 },wetStone)
 spill(o,w,[s+2,16.91,32.431],[s,11.674,6.62],8.913,2.642,1.04,3.241,2)
 spill(o,w,[s+.71,11.838,7.397],[s,p.x,-.081],5.436,1.201,.91,1.264,1)
 for(let k of sides)spill(o,w,[s+k*7.07,12.47,6.067],[s+k*7.394,9.327,-.147],.87,.231,.83,4.147,3)
 w.seal()
}

function mill(o){
 const {t,at}=o
 const p=sources[2],s=p.s
 const a=t.sample(s-4.65,-14.42,5.732)
 at('wheelBed',a,-a.heading-PI*.5,1)
 at('waterWheel',a,-a.heading-PI*.5,1)
 const w=stream(o,14862)
 spill(o,w,[s,-7.84,7.772],[s,p.x,-.058],.81,1.647,1.317,4.18,0)
 spill(o,w,[s-9.935,-15.11,21.463],[s-10.477,-14.511,-2.213],2.479,1.961,.837,5.761,2)
 w.seal()
}
export function waterworks(o){
 gush(o)
 cataract(o)
 mill(o)
}
