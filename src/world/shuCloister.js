import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {orient} from './shuVillage.js'
import {face} from './mortise.js'
import {local} from '../portals.js'

const soot='#262721',slate='#253636',grey='#746d58',silver='#b7ab91',sun='#d59743',gold='#d0a254',jade='#244d49'
const brass='#886443',copper='#73603f',bronze='#514a32',amber='#fec363'
const deep='#45241b',fir='#683424',wood='#883822',red='#a13d20',clay='#c7873e',plaster='#edc37b',cream='#fff0b1'
const {sin,cos}=Math,both=[-1,1]
const xyz=p=>[p.x,p.y,p.z]

function incense(b){
 // The lower edge of the bell has eight lobes. Model the inside of
 // the expanding lip as well as the outside for the view from below.
 const shape=[
  [1.367,.673],[1.583,.568],[1.719,.714],[1.676,.799],[1.54,.87],[1.427,1.107],
  [1.371,1.29],[1.341,1.634],[1.28,2.554],[1.203,2.768],[1.174,3.264],
  [1.05,3.509],[.844,3.648],[.524,3.711],[.151,3.754],[.077,3.802]
 ]
 for(let i=1;i<shape.length;i++){
  const point=(j,a)=>[shape[j][0]*sin(a),shape[j][1]+(j<4?.121-.119*cos(8*a):0),shape[j][0]*cos(a)]
  for(let k=0;k<40;k++){
   const u=TAU*k/40,v=TAU*(k+1)/40
   b.quad(point(i,u),point(i,v),point(i-1,v),point(i-1,u),i===3||i===6||i===9||i===13?gold:i<3?bronze:i%2===0?copper:brass,.734+.31*cos(u-.67)+(k%2)*.103,skin.wall)
  }
 }
 for(let [y,r] of [[1.403,1.382],[1.547,1.366],[2.57,1.316],[2.772,1.251],[3.192,1.223]])b.pole(0,0,y,.057,r,gold,r,24)
 for(let k=0;k<12;k++){
  let p=k*PI/6
  beam(b,[1.365*sin(p),1.558,1.365*cos(p)],[1.303*sin(p),2.574,1.303*cos(p)],.038,brass,.039)
  jewel(b,1.323*sin(p+.261),2.058,1.323*cos(p+.261),.126,.216,.126,gold,6,4)
 }
 for(let k of both){
  let a=k*.44
  chain(b,[[a*1.39,3.612,0],[a*1.757,3.992,0],[a*1.155,4.382,0],[a*.458,4.176,0],[0,3.653,0]],gold,.134,6)
  b.pole(k*.221,0,4.018,1.614,.092,soot,.088,6)
 }
 // The suspended striker sits beside the bell.
 beam(b,[1.639,1.56,0],[4.36,1.56,0],.216,deep,.236,8,skin.wood)
 for(let x of [2.1,3.886]){
  beam(b,[x-.084,1.56,0],[x+.094,1.56,0],.251,bronze,.251,8)
  for(let k of both)beam(b,[x,1.582,0],[x,5.526,k*.673],.032,fir,.032,5)
 }
}
function bracket(b,x,y,z,m=1){
 for(let i=0;i<3;i++){
  let d=(.841+i*.436)*m
  b.clad(skin.wood,x,y+.224*i*m,z,d,.23*m,d*.389,i===1?deep:fir)
  b.clad(skin.wood,x,y+(.116+.224*i)*m,z,d*.334,.159*m,d,i===1?gold:red)
 }
}
function finial(b,x,y,rise,z,w){
 for(let k of both){
  let y1=y+rise
  let ridge=(a,h)=>[x+k*(w+a),y1+h,z]
  chain(b,[ridge(-1,0),ridge(-.213,.128),ridge(.28,.434),ridge(.259,.918),ridge(-.16,1.295)],slate,.247,7)
  beam(b,ridge(-.1,.097),ridge(.3,.992),.33,slate,.11,6)
  jewel(b,...ridge(.22,.782),.153,.17,.382,gold,7,4)
 }
}
function hall(b,chime=false){
 let r=chime?4.861:10.75,ea=chime?3.936:5.418,H=chime?6.193:6.754,bays=chime?2:5
 let w=r*2+2.375,d=ea*2+2.348
 b.clad(skin.brick,0,-18.561,0,w+.613,17.973,d+.578,grey,.881,.945)
 b.clad(skin.brick,0,-1.061,0,w+.07,.872,d+.15,silver,.858,1.016)
 b.clad(skin.wall,0,-.331,0,w+.584,.372,d+.579,silver,1.166)
 if(chime)incense(b)
 else{
  b.clad(skin.plaster,0,.041,-.773,r*1.922,H-.466,ea*1.518,plaster)
  b.clad(skin.wood,0,H-.93,0,r*2.13,.855,ea*2,deep,.86)
  for(let i=0;i<5;i++){
   let W=r*.4,x=(i-2)*W
   b.clad(skin.wood,x,.129,3.43,W-.1,H-.875,.291,red,.863)
   b.clad(skin.lattice,x,1.551,3.626,W-.622,H-3.09,.203,i===2?cream:clay,.948)
   for(let k of [-1.5,-.5,.5,1.5]){
    b.clad(skin.wood,x+k*(W-.481)*.234,.328,3.772,.102,H-1.119,.099,wood)
    b.clad(skin.wood,x+k*(W-.481)*.234,.37,3.616,.678,.971,.164,fir)
   }
   b.clad(skin.lintel,x,H-1.462,3.699,W-.36,.663,.216,jade)
  }
 }
 for(let k of both){
  for(let i=0;i<=bays;i++){
   if(chime&&i===1)continue
   let x=mix(-r,r,i/bays),z=ea*k
   b.pole(x,z,.017,.414,.591,grey,.528,8,skin.wall)
   b.pole(x,z,.422,H-.997,.361,red,.323,10,skin.wood)
   for(let y of [.447,H-1.37,H-1.189])b.pole(x,z,y,.105,.381,gold,.377,8)
   bracket(b,x,H-1.098,z,1.031)
   if(k===1&&(chime||i===1||i===4))b.lantern(x*.831,H-1.961,z+.782,amber,1.266)
  }
  b.clad(skin.lintel,0,H-.629,ea*k,2*r+1.12,.475,.721,jade)
  b.clad(skin.wood,0,H-.207,ea*k,w+.234,.233,.347,red)
  b.clad(skin.lintel,k*r,H-.839,0,.482,.66,d-.39,jade)
  if(chime){
   b.clad(skin.wood,0,H-.756,k*.223,w-.316,.587,.501,deep)
   b.clad(skin.wood,0,H-.761,k*.672,w-.376,.446,.246,fir)
   for(let j=-1;j<2;j++){
    let z=j*ea*.694
    b.pole(k*r,z,0,1.214,.101,red,.099,6)
    b.pole(k*r,z,1.204,.079,.141,sun,.08,6)
   }
   for(let h of [.386,1.071])beam(b,[k*r,h,-ea],[k*r,h,ea],.078,red)
  }
 }
 let rise=chime?4.856:5.02,ridge=chime?.032:.591
 if(chime){
  b.roof(0,H,0,w+1.57,d+1.727,2.56,slate,brass,false,.228)
  H+=2.127
  b.clad(skin.wood,0,H-1.523,0,w-4.214,1.544,d-3.33,wood,.919)
  b.clad(skin.lintel,0,H-.795,0,w-3.67,.529,d-2.778,jade)
  b.roof(0,H,0,w-.596,d+.46,rise,slate,sun,true,ridge)
  b.pole(0,0,H+rise-.095,2.26,.255,slate,.067,9)
  jewel(b,0,H+rise+.279,0,.623,.614,.623,brass)
  jewel(b,0,H+rise+1.31,0,.251,.427,.251,gold)
 }else{
  b.roof(0,H,0,w+2.35,d+2.627,rise,slate,brass,true,ridge)
  finial(b,0,H,rise,0,(w+2.35)*ridge*.5)
  for(let k of both)for(let j of both){
   let q=[k*(w+2.34)*.498,H+rise*.317,j*(d+2.631)*.499]
   beam(b,q,[q[0],q[1]-.79,q[2]],.026,bronze)
   jewel(b,q[0],q[1]-.842,q[2],.128,.176,.128,gold,6,4)
  }
 }
}
export function cloisterModels(make,id){
 if(id!==6)return
 make('hillsideOratory',b=>hall(b))
 make('bellTerrace',b=>hall(b,true))
}

// The outer rail follows the arc of the road. Only the landing at each
// end is horizontal. Between them the walk is stepped, in groups of six.
function steps(o,a,z,xa,xb,ha,hb,roof=true){
 const {t,terrain}=o,R=rng(a*999),bay=Math.ceil((z-a)/5.437)
 let y1=t.sample(a).y+ha,y2=t.sample(z).y+hb
 function q(u,x,h){
  let s=mix(a,z,u),g=t.sample(s,mix(xa,xb,u)+x)
  return [g.x,mix(y1,y2,u)+h,g.z]
 }
 piece(o,'pilgrimSteps'+a,b=>{
  for(let j=0;j<=bay;j++){
   let u=j/bay,v=(j+1)/bay
   let p=(x,h)=>q(u,x,h),r=(x,h)=>q(v,x,h)
   for(let k of both){
    let [x,y,z]=p(k*1.67,0),H=roof?3.99:1.48
    b.pole(x,z,y-7.88,7.409,.384,deep,.266,7,skin.wood)
    b.pole(x,z,y-.517,H+.517,.177,red,.144,7,skin.wood)
    for(let h of [.064,1.271])b.pole(x,z,y+h,.133,.233,sun,.211,6)
    if(roof){
     b.pole(x,z,y+3.659,.281,.338,deep,.451,6)
     b.pole(x,z,y+3.869,.144,.531,sun,.479,7)
    }else jewel(b,x,y+H,z,.183,.262,.183,grey,5,4)
    if(j<bay){
     for(let h of [-.449,1.147,.389])beam(b,p(k*1.69,h),r(k*1.69,h),h<0?.29:.071,h<0?deep:h>.56?red:fir,undefined,5,skin.wood)
     beam(b,p(k*1.684,-6.87),r(k*1.684,-.637),.163,wood,undefined,5,skin.wood)
     if(roof){
      beam(b,p(k*1.69,3.754),r(k*1.69,3.754),.264,jade,.264,5)
      beam(b,p(k*2.469,4.01),r(k*2.469,4.01),.078,sun)
      b.quad(p(k*2.48,4.094),r(k*2.48,4.094),r(k*.917,4.633),p(k*.917,4.633),slate,1,skin.tile)
      b.quad(p(k*.917,4.633),r(k*.917,4.633),r(0,5.237),p(0,5.237),slate,1.251,skin.tile)
     }
    }
   }
   beam(b,p(-2.14,-.472),p(6.51,-.472),.331,fir,.331,6,skin.wood)
   beam(b,p(-1.67,-.615),p(5.42,-7.16),.237,wood,.275,6,skin.wood)
   let [px,py,pz]=p(1.273,-5.892),terrainY=terrain.at(px,pz)
   if(py>terrainY)b.pole(px,pz,terrainY-4,py-terrainY+5,1.329,grey,.813,7,skin.brick)
   beam(b,p(-1.67,-7.759),p(1.644,-5.39),.247,fir,.247,5,skin.wood)
   if(roof){
    beam(b,p(-2.01,3.665),p(2.01,3.665),.191,deep)
    if(j<bay)beam(b,p(0,5.237),r(0,5.237),.133,slate)
    if(j%3===1){
     let [x,y,z]=p(-2.062,3.233)
     b.lantern(x,y,z,amber,.867)
    }
   }
   if(j===bay)break
   const n=Math.max(5,Math.ceil(Math.abs(y2-y1)/bay/.193))
   for(let i=0;i<n;i++){
    let U=u+i/(n*bay),V=u+(i+1)/(n*bay),d=(y1-y2)/(n*bay)
    b.quad(q(U,-1.861,0),q(V,-1.861,d),q(V,1.86,d),q(U,1.86,0),R()<.416?fir:wood,1,skin.wood)
    b.quad(q(V,-1.861,0),q(V,-1.861,d),q(V,1.86,d),q(V,1.86,0),deep,.788,skin.wood)
    for(let k of both)b.quad(q(U,k*1.862,0),q(V,k*1.862,d),q(V,k*1.862,-.38),q(U,k*1.862,-.38),red,.729,skin.wood)
   }
   let g=t.sample(mix(a,z,u),mix(xa,xb,u))
   o.reserved.push({...g,radius:4.216})
  }
 })
}

export function hillside(o){
 let {t,at,terrain}=o
 face(o,8199,8428,1,0,31.648,8.179)
 function stage(s,x,h,m=1,a=0,bell=false){
  let q=orient(t.sample(s,x),a,1)
  q.y=t.sample(s).y+h
  let turn=-q.heading
  if(bell)t.terrace=local(q,0,m*1.767,0)
  at(bell?'bellTerrace':'hillsideOratory',q,turn,m)
  o.reserved.push({...q,radius:m*(bell?9:16)})
  const project=(x,h,z)=>local(q,x*m,h*m,z*m)
  const front=bell?4.364:5.977
  const side=bell?5.697:11.26
  const r=project(0,-4.319,-1.794),top=r.y
  o.buttress(r,(bell?7.735:11.79)*m,top,2,turn,.887)
  piece(o,'pilgrimStone'+s,b=>{
   for(let i=-1;i<=1;i++){
    let p=project(i*side*.882,-15.81,front*.741)
    let g=terrain.at(p.x,p.z)
    if(p.y>g)b.pole(p.x,p.z,g-7,p.y-g+8,m*3.46,grey,m*2.512,8,skin.brick)
   }
  })
  if(!bell){
   for(let [u,z,c,Y] of [[-5.64,4.864,4,.277],[4.25,4.777,1,.839],[5.54,5.019,0,-.637]]){
    at('resident'+c,project(u,.035,z),turn+Y,m)
   }
  }
 }
 stage(8249.87,18.964,2.793,1.214,.156,true)
 stage(8272,38.98,26.776,1.31,-.113)
 stage(8304.44,34.911,23.963,1.075,.031)
 stage(8334.441,20.894,1.691,1.176,.047)
 stage(8382.401,36.73,20.763,1.397,-.148)
 steps(o,8199,8243,15.44,14.69,.318,1.775)
 steps(o,8255,8322,14.793,15.905,3.643,-.452)
 steps(o,8346,8392,16.446,14.334,3.451,.43,false)
 steps(o,8392,8438,14.334,13.434,.43,-.141)
 // A descending sandstone wall joins the raised path to the terrace.
 for(let [s,x,y,r,tree] of [[8202,24,4,7,1.386],[8233,25,4,8,1.543],[8288,23,11,6.615,1.434],[8320,24,21,7,1.662],[8357,23,8,7,1.221],[8403,33,21,14,2.131],[8423,23,9,7,1.381],[8440,19,5,5.687,1.13]]){
  let q=t.sample(s,x)
  o.buttress(q,r,t.sample(s).y+y,1,-q.heading+s*.071,.951,tree)
 }
}
