import {nearMedian} from '../journeys/scrollRoad.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {local} from '../portals.js'
import {story,balcony} from '../gates.js'
import {edge} from '../forks.js'
import {buildPart,coord} from './movingPart.js'
import {piece} from './fabrication.js'
import {beam,chain,jewel,relief,carved} from './toolkit.js'
import {songPaint as p,post,tileLayer} from './royalTile.js'
import {hexRoof} from './springCourt.js'
const {floor,round,ceil,max,min,abs,cos,sin}=Math
const {ebony,teal,red,wood,lantern,ink,roof,stone,stoneLip,rock,paper,gold,rim,mint}=p
const pair=[-1,1],sepia='#816357',paving='#be9c82',cream='#f0e2b7'

// Return the centre of a paving stone using its actual banked edge.
// The shutters sit independently upright, above a skirt underneath them.
function course(t,s,k,x){
 let q=t.sample(s),w=edge(q,k)
 let v=t.sample(s,k*(w+x))
 v.y=q.y+k*(w+min(6,x))*q.bank-.297-.094*smooth(x,1,7)
 return v
}
export function flagstones(o,k,a,z,name){
 const {t}=o,n=ceil((z-a)/2.941)
 const col=[paving,'#967969','#ac8971','#ac8977','#a58164']
 piece(o,name,b=>{
  const starts=[]
  for(let j=0;j<=n;j++){
   const s=mix(a,z,j/n)
   const at=(x,h)=>{
    let q=course(t,s,k,x)
    return [q.x,q.y+h,q.z]
   }
   starts.push(at)
   if(j===0||nearMedian(t,s,k,82))continue
   let prev=starts[j-1]
   for(let [x,y,u,v,c,slot,scale] of [
    [.128,-4.377,.128,.132,rock,skin.brick,1.314],
    [.147,.131,1.159,.131,paving,skin.wall,.191],
    [1.159,.131,1.144,.041,sepia,skin.wood,.181],
    [1.144,.041,3.417,.041,stone,skin.wall,.477],
    [3.417,.041,3.465,.136,ebony,skin.wall,.181],
    [3.465,.136,5.916,.101,col[j%5],skin.brick,.738],
    [5.916,.101,15.792,.099,stone,skin.wall,2.886],
    [15.792,.099,26.738,.036,sepia,skin.wall,3.738],
    [26.738,.036,26.738,-7.741,rock,skin.brick,2.386]
   ]){
    b.quad(prev(x,y),at(x,y),at(u,v),prev(u,v),c,.963+.026*cos(j*1.361),slot,[0,0,.863,0,.863,scale,0,scale])
   }
   for(let [x,h,c,d] of [[1.137,.127,rock,.083],[3.467,.136,stoneLip,.084],[5.916,.108,rock,.062]]){
    const r=prev(x,h),v=prev(x+d,h+.019),l=at(x,h),w=at(x+d,h+.019)
    b.quad(r,l,w,v,c)
   }
   if(j%2===1){
    beam(b,at(1.141,.054),at(3.442,.054),.026,rock,.026,4)
    beam(b,at(3.428,.142),at(5.904,.115),.038,sepia,.038,4)
   }
  }
 })
}
// A pavilion of lights on an open corner, a drum platform beneath it.
function fanHouse(b){
 b.clad(skin.brick,0,-5.319,0,13.297,5.681,12.62,sepia)
 b.prism(0,.324,0,13.78,.226,12.942,stoneLip)
 for(let u of pair){
  let x=u*5.319
  for(let i=-1;i<=1;i++){
   post(b,x,4.971*i,.481,8.127,.381,red)
   if(i===0)post(b,0,u*4.971,.481,8.127,.37,red)
   if(i!==0)b.lantern(x*.942,6.413,i*5.672,lantern,2.16)
  }
  balcony(b,p,0,.568,u*6.114,13.347)
  b.clad(skin.lintel,0,7.617,u*5.041,12.277,.671,.671,teal)
  b.clad(skin.lintel,u*5.013,7.617,0,.861,.712,11.771,teal)
 }
 tileLayer(b,0,8.511,0,17.077,16.313,3.736,teal,.447,false)
 story(b,p,0,10.265,0,9.762,8.846,5.173,'dusk')
 tileLayer(b,0,15.397,0,14.747,13.129,4.521,roof,.476,false)
 for(let j=0;j<11;j++){
  let a=PI*(.137+.728*j/10)
  let x=3.72*cos(a),y=.46+3.58*sin(a)
  beam(b,[0,.746,.311],[1.093*x,y+.357,.311],.105,wood,.087,6)
  beam(b,[x,y,.341],[x,y+.921,.341],.043,rim,.079,6)
  b.lantern(x,y+.174,.821,j%2?red:lantern,.876)
 }
 b.pole(0,.77,.544,1.711,.711,red,.838,12)
 b.pole(0,.77,2.173,.173,.862,gold,.818,14)
}
function gardenCorner(b,type){
 const outside=3.717,r=2.61,c=type?teal:wood
 b.pole(0,0,-4.217,4.384,outside,sepia,outside,8,skin.brick)
 b.pole(0,0,.096,.176,3.829,stoneLip,3.826,8,skin.wall)
 b.pole(0,0,.27,.356,3.316,c,3.117,8,skin.wall)
 b.pole(0,0,.587,.187,3.378,stoneLip,3.462,8)
 b.pole(0,0,.761,.064,3.114,'#54572e',3.181,8)
 for(let i=0;i<8;i++){
  let a=TAU*i/8,x=3.091*sin(a),z=3.091*cos(a)
  b.pole(x,z,.66,.566,.167,rock,.151,8)
  b.pole(x,z,1.163,.086,.228,rim,.224,8)
  beam(b,[x,1.064,z],[sin(a+PI*.25)*3.091,1.064,cos(a+PI*.25)*3.091],.068,c,.061,5)
  if(i%2===0){
   b.pole(x,z,.865,2.446,.046,wood,.043,6)
   b.lantern(x,2.961,z,type?red:lantern,.717)
  }
 }
}
function fanStand(b){
 for(let k of pair){
  post(b,k*2.933,0,-.217,5.977,.156,ebony,1)
  b.pole(k*2.933,0,5.933,.769,.106,rim,.049,6)
  b.lantern(k*2.912,5.36,.376,lantern,.841)
 }
 for(let t=0;t<3;t++){
  let y=5.816-1.434*t
  b.clad(skin.wood,0,y,0,7.144,.211,.215,wood)
  for(let j=-2;j<=2;j++){
   let x=1.111*j
   b.pole(x,.043,y-.424,.484,.029,wood,.031,6)
   b.lantern(x,y-.612,.038,(j+t)%3?lantern:'#ffcc58',.721+.041*cos(t+j))
  }
 }
 for(let k of pair)beam(b,[2.967*k,5.797,0],[1.949*k,4.482,0],.089,red,.084,5)
}


export function dengSquare(o){
 if(o.t.id!==1)return
 const {t,at}=o
 const house=buildPart(o,'marketTower',fanHouse)
 const square=buildPart(o,'candleJoy',fanStand)
 const trees=[0,1].map(i=>buildPart(o,'floorTree'+i,b=>gardenCorner(b,i)))
 let R=rng(43163)
 for(let k of pair){
  for(let a=3213;a<4421;a+=106)flagstones(o,k,a,min(a+106,4421),'shopApron'+k+'_'+a)
 }
 for(let [s,x] of [[3675,-11],[3905,-10.5],[4019,-21.7],[3531,21.8]]){
  let k=Math.sign(x),q=course(t,s,k,abs(x))
  at(house,q,-q.heading-k*PI*.5)
  for(let j of [-3.4,2.416]){
   const p1=local(q,-k*5.171,.53,j)
   at('resident'+(j>0?2:1),p1,-q.heading-k*PI*.46,1.1)
  }
 }
 for(let [s,f] of [[3662,0],[3695,1],[3918,1],[3947,0],[4014,1],[4051,1],[4089,0]]){
  let q=course(t,s,-1,7.96)
  at(trees[f],q,-q.heading)
  q.y+=.68
  at(f?'tree_lotusWillow':'tree_plum',q,-q.heading+R()*PI,.826,1.111,.826)
  for(let j=0;j<6;j++){
   let pos=local(q,4.589+R()*.393,-.597,(j-3)*1.41+.617*R())
   at('resident'+floor(R()*6),pos,-q.heading+R()*.626+1.126,.974+.157*R())
  }
 }
 for(let [s,x] of [[3690,-4.51],[3883,17],[3898,17],[3910,-2.68],[3968,-16],[4041,-4.31],[4070,-3.746]]){
  let k=Math.sign(x),q=course(t,s,k,abs(x))
  at(square,q,-q.heading-k*PI*.5)
  o.lights.push(local(q,-k*.25,3.087,0))
 }
}

