import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,carved,chain,jewel,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {wireFish} from './twinFish.js'
import {orient,residence} from './shuVillage.js'
import {inscription} from './inscribed.js'
const stubble='#91582c',reed='#b99558',dry='#d3b568',willow='#737337',damp='#6f4b29',bark='#39261b',red='#bd3421',citrus='#d48535'
const earth='#77705c',ash='#b3ab8e',gold='#ddac5b',rust='#7f2d17',ox='#522b20',paper='#efddad',indigo='#235363',blue='#49726e'
const {sin,cos,max,abs}=Math,both=[-1,1]
const xyz=p=>[p.x,p.y,p.z]

function cane(b,a,z,r,c,n){
 beam(b,a,z,r,c,r*.851,6,skin.wood)
 const at=t=>a.map((x,k)=>mix(x,z[k],t))
 for(let j=1;j<n;j++){
  let u=j/n,R=r*(1.071-.129*u)
  beam(b,at(u),at(u+.022),R,ox,R,6)
 }
}
function bench(b){
 b.clad(skin.wood,0,.941,0,5.274,.152,1.171,stubble)
 for(let x of [-2.31,-.391,2.31]){
  for(let k of both)b.clad(skin.wood,x,0,k*.413,.146,.97,.129,damp)
  b.clad(skin.wood,x,.347,0,.124,.128,1.077,bark)
 }
 b.clad(skin.wood,0,.821,.491,4.971,.143,.161,ox)
 for(let i=0;i<10;i++){
  let x=i*.17-1.681,d=sin(i*5.177)*.097
  b.clad(skin.wood,x,1.096,d,.162,.031,1.031,i%3?dry:willow)
 }
 for(let i=0;i<4;i++)b.pole(1.183+i*.313,.146,1.09,.316,.144,[indigo,rust,citrus,paper][i],.122,9)
 b.pole(-2.177,-.123,1.08,.472,.216,ox,.206,8)
 for(let i=0;i<7;i++){
  let x=-2.27+i*.038
  beam(b,[x,1.381,-.113],[x+(i-3)*.073,1.999+.073*cos(i),-.173+.197*sin(3.714*i)],.017,dry,.02,4)
 }
}

// A shallow splint tray. The rim and the split strips are separate so
// sunrise can show through a loaded stack or a tray hanging on the peg.
function hamper(b){
 b.pole(0,0,.071,.951,.68,stubble,.831,12,skin.wood)
 for(let i=0;i<13;i++){
  let u=i/13,r=mix(.686,.844,u)
  b.pole(0,0,.056+.964*u,.053,r,i%2?reed:dry,r+.012,14)
 }
 for(let i=0;i<18;i++){
  let x=cos(TAU*i/18),z=sin(TAU*i/18)
  beam(b,[x*.693,.034,z*.693],[x*.838,1.117,z*.838],.033,damp,.032,4)
 }
 b.pole(0,0,1.012,.102,.87,willow,.866,18)
 b.pole(0,0,1.071,.049,.881,dry,.882,18)
 b.pole(0,0,.076,.846,.638,bark,.027,12)
}
function tray(b){
 for(let k=0;k<3;k++)ovalArc(b,0,0,.119-.051*k,1.677+k*.04,1.667+.04*k,k===1?damp:dry,.069,0,TAU,24)
 for(let i=-11;i<=11;i++){
  let x=i*.139,z=Math.sqrt(1.673**2-x*x)
  b.quad([x-.058,-z,0],[x-.058,z,0],[x+.058,z,.022],[x+.058,-z,.022],i%2?reed:dry)
  b.quad([-z,x-.053,.057],[-z,x+.053,.057],[z,x+.053,.057],[z,x-.053,.057],i%3?willow:stubble)
 }
 for(let k of both)beam(b,[k*-1.12,-1.23,.148],[k*1.12,1.23,.148],.067,ox,.067,4)
}


function shed(b,stage){
 const r=rng(67382+stage)
 const tall=stage===2,drop=stage===0
 const roof=drop?willow:tall?red:indigo
 const W=9.814,H=5.919
 b.clad(skin.brick,0,-16.455,-.221,19.946,15.814,7.892,earth,.86,.962)
 b.clad(skin.wood,0,-.692,0,20.227,.677,9.462,damp)
 for(let j=0;j<35;j++){
  let a=-W+(2*j+1)*W/35
  b.clad(skin.wood,a,-.195,0,.551,.211,9.344,j%3?stubble:reed)
 }
 for(let x of [-9.261,-4.633,4.633,9.261]){
  for(let z of [-3.59,3.363]){
   if(z>0&&abs(x)<5)continue
   cane(b,[x,0,z],[x,H-.069,z],.216,damp,7)
   b.pole(x,z,-.068,.522,.339,ash,.281,7,skin.brick)
   beam(b,[x,H-2.391,z],[x,H-.422,.417*z],.123,damp)
   for(let i=0;i<4;i++)b.pole(x,z,H-1.19+i*.08,.073,.227,reed,.227,7)
  }
  cane(b,[x,H-.522,-4.428],[x,H-.522,4.778],.23,willow,8)
  if((tall||drop)&&abs(x)>5)b.lantern(x,H-1.575,4.242,drop?citrus:red,1.283)
 }
 for(let z of [-4,3.81]){
  cane(b,[-10.399,H-.305,z],[10.399,H-.305,z],.224,willow,17)
  cane(b,[-9.21,1.147,z],[9.21,1.147,z],.083,damp,10)
  if(z<0)b.clad(skin.lattice,0,1.178,z-.08,18.847,3.962,.137,stage===0?stubble:paper,.641)
 }
 // Six linked reed screens hang over the rafters with a shallow bow.
 const at=(u,v)=>[(u-.5)*21.469,H+.65-1.876*(v-.731)**2+.126*cos(u*6*TAU)-.83*v,-4.707+9.453*v]
 for(let k=0;k<=48;k++){
  let u=k/48,high=(k%8===0)
  let A=at(u,1)
  if(high)chain(b,Array.from({length:9},(_,i)=>at(u,i/8)),damp,.112,6)
  if(k===48)break
  let v=(k+1)/48
  let c=drop?k%4===0?willow:k%2?reed:stubble:k%8===2?paper:k%8===3?citrus:roof
  for(let j=0;j<8;j++){
   let s=j/8,t=(j+1)/8
   b.quad(at(u,s),at(v,s),at(v,t),at(u,t),c,.816+.233*r(),skin.cloth)
  }
  let B=at(v,1),h=drop?.273+r()*.3:.674+.154*sin(PI*(k%8)/8)
  let leg=q=>[q[0],q[1]-h,q[2]+.17]
  b.quad(A,B,leg(B),leg(A),c,1.109,skin.cloth)
 }
 if(!tall){
  for(let k=0;k<4;k++){
   let x=5.793+.973*k
   b.clad(skin.paper,x,1.873,-3.328,.842,3.145,.072,[paper,citrus,rust,indigo][k],.943)
   b.clad(skin.wood,x,1.787,-3.328,.949,.093,.129,reed)
  }
 }
 for(let j=0;j<4;j++){
  let x=(j<2?1:-1)*(5.554+j*.614)
  cane(b,[x,.091,-.416],[x,5.121,-.416],.113,damp,4)
  beam(b,[x,4.631,-.417],[x,4.631,2.327],.086,stubble)
 }
 let k=stage===1?-1:1
 let point=(x,h)=>[k*(1.367-.374*x),h,3.014+.332*x]
 beam(b,point(-6,5.31),point(4.96,5.31),.15,willow)
 for(let x of [-3.155,2.28]){
  let p=point(x,5.31)
  beam(b,p,point(x,3.454),.041,dry)
  beam(b,p,[p[0],5.945,p[2]],.089,damp)
 }
}
function store(b){
 const R=rng(658752)
 for(let i=0;i<23;i++){
  let a=i*.439,c=i%4?willow:reed
  let x=1.175*cos(a)*R(),z=.918*sin(a)*R()
  cane(b,[x,0,z],[x*2.379+1.252,4.623+3.166*R(),z*1.815],.109,c,6)
 }
 for(let j=0;j<5;j++)b.pole(.417,0,1.822+.109*j,.117,1.016,stubble,1.117,10)
 for(let j=0;j<3;j++)b.pole(.779,0,3.563+.092*j,.089,1.499,damp,1.5,10)
}

export function shopModels(make,id){
 if(id!==6)return
 make('splitCane',store)
 make('wovenTray',tray)
 make('reedHamper',hamper)
 make('paintBench',bench)
 for(let i=0;i<3;i++){
  make('stoolCarp'+i,b=>wireFish(b,i))
  make('rushShop'+i,b=>shed(b,i))
 }
}

function stall(o,s,k,stage,d,h,m,y){
 let {t,at,reserved,terrain}=o
 let q=orient(t.sample(s,k*d),y,k)
 q.y=t.sample(s).y+h
 let yaw=-q.heading
 const Q=(x,y,z)=>local(q,x*m,y*m,z*m)
 at('rushShop'+stage,q,yaw,m)
 let pos=Q(1.367*k,3.258,3.014)
 at('stoolCarp'+stage,pos,yaw+.726*k,-k*.498*m,.498*m,.498*m,-k*.074)
 at('paintBench',Q(-.73,0,2.139),yaw,m)
 for(let [x,z,scale] of [[-7.5,3.196,.957],[-6.08,2.784,.657],[-6.846,1.287,.919],[7.86,.335,.693]]){
  at('reedHamper',Q(x,0,z),yaw,m*scale)
 }
 for(let [x,z,a,i] of [[-3.913,2.311,.776,2],[.93,1.148,.394,3],[4.418,4.012,-.548,0],[7.849,4.058,.643,5]]){
  at('resident'+(i+stage)%6,Q(x,.006,z),yaw+a,1.056*m)
 }
 for(let x of [-8.868,-5.473])at('wovenTray',Q(x,1.857,-2.429),yaw-.187,.96*m,.96*m,.96*m,0,-.274)
 if(stage===0)at('splitCane',Q(6.937,0,1.647),yaw-.611,.721*m)
 let back=Q(0,-2.662,-4.263)
 o.buttress(back,8.668*m,back.y,3,yaw,.771)
 reserved.push({...q,radius:m*12})
 piece(o,'shopLanding'+s,b=>{
  for(let x of [-8.286,-3.17,3.17,8.3]){
   let p=Q(x,-12.666,3.76),base=terrain.at(p.x,p.z)-5
   if(base<p.y)b.pole(p.x,p.z,base,p.y-base+1.322,1.323*m,earth,1.137*m,7,skin.brick)
  }
  let curb=(u,h)=>{
   let z=t.sample(s-k*u*m),v=k*((k===1?z.rightEdge:z.left)+.861)
   return [z.x+z.right*v,z.y+v*z.bank+h,z.z+z.sin*v]
  }
  for(let j=-3;j<3;j++){
   let p=xyz(Q(j,.016,4.567)),r=xyz(Q(j+1,.016,4.567))
   b.quad(p,r,curb(j+1,-.056),curb(j,-.056),j%2?reed:damp,1,skin.wood)
   beam(b,p,curb(j,-.135),.124,ox)
  }
 })
}


export function bambooShops(o){
 const {t,at,terrain}=o,R=rng(641713)
 const slab=t.sample(9048,14.73,-.23)
 o.buttress(slab,2.981,slab.y-.558,3,-slab.heading)
 inscription(o,slab,'竹灯坊',1,3.349,6.618,'#f3d595','竹',.967,'#845639')
 for(let s of [9072,9079,9081,9084,9088,9093,9108,9149,9153,9200,9203,9224,9241,9249,9263,9279]){
  let k=s>9199||s<9108?1:-1
  let p=t.sample(s,k*(12.411+3.427*R()))
  p.y=terrain.at(p.x,p.z)-.217
  if(p.y<t.sample(s).y-4.71)continue
  at('splitCane',p,-p.heading+TAU*R(),.836+.586*R())
  o.reserved.push({...p,radius:2.791})
 }
 stall(o,9129,1,0,17.233,.85,1.19,.036)
 stall(o,9179,-1,1,17.573,.893,1.232,-.046)
 stall(o,9235,1,2,17.586,.919,1.281,.039)
 // The long roofs of the uphill lane appear behind the workshops.
 for(let [s,x,i,m,delta] of [[9114,35.84,3,1.3,15.6],[9144,34.394,0,1.423,16.177],[9166,21.263,1,1.089,6.15],[9188,22.817,0,1.141,7.15],[9223,36.766,2,1.413,17.556],[9254,37.383,0,1.334,19.36],[9274,23.11,3,1.057,7.743]])residence(o,s,x,i,m,delta,.14*sin(.161*s))
 for(let [s,x,y,w,n,size] of [
  [9071,-44,13,17,0,1.38],[9101,-31,-5,12,3,1.261],[9123,-33,2,14,2,1.726],
  [9141,-23,-2,7.186,3,1.411],[9162,-42,-5,18,0,1.872],[9202,-61,14,29,0,2.181],
  [9229,-36,1.14,14.275,3,1.327],[9261,-32,-2,13,1,1.614],[9271,-47,6,19,2,1.223],
  [9307,31,14,13,1,1.736],[9327,21,9,6.377,3,1.117],[9347,47,36,21,0,1.614],
  [9403,-36,6,16,0,1.38],[9419,-25,1,8.116,3,1.568],[9486,22,5,6.721,1,1.167],
  [9503,40,15,16,2,1.347],[9543,63,22,27,2,1.698],[9581,33,7,14,3,1.314]
 ]){
  let q=t.sample(s,x)
  o.buttress(q,w,t.sample(s).y+y,n,-q.heading+R(),.825,size)
 }
}

