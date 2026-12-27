// 水门两侧的护闸铺房。墩头的石挑梁伸到冰面一侧，路面留出净宽。
// 屋面瓦垄出檐，斗拱、木窗、巡廊和冰凌分别建模，砖石与上层雉堞用同一套染色。
import {skin} from '../craft.js'
import {mix,rng} from '../data.js'
import {PI,TAU} from '../util.js'
import {beam,chain,jewel,relief,carved} from './toolkit.js'
import {post,tileLayer} from './royalTile.js'
import {buildPart} from './movingPart.js'
import {icicle} from './hoarfrost.js'
const pair=[-1,1]
const {abs,sin,cos}=Math
export const colours={dark:'#142232',stone:'#6c8097',tile:'#254962',sky:'#92b0c5',wall:'#475b74',ice:'#e9f9ff',
 gold:'#ebb454',glint:'#ffe599',red:'#a6301a',hot:'#ef5730',lamp:'#ffbd58',bronze:'#a86328',teal:'#2e7671',chill:'#6398a1',ebony:'#382227',wood:'#653428'}
const {dark,stone,tile,sky,wall,ice,gold,glint,red,hot,lamp,bronze,teal,chill,ebony,wood}=colours
function gatehouse(b){
 const R=rng(251)
 b.clad(skin.brick,-.227,-2.049,0,6.726,4.41,8.511,stone,.943,.936)
 for(let [y,w,h,c] of [[-2.126,6.998,.36,wall],[-1.86,7.112,.231,sky],[-.747,6.807,.256,dark],[1.841,6.994,.43,tile],[2.246,7.186,.212,ice]]){
  b.clad(skin.wall,-.222,y,0,w,h,w+2,c)
 }
 for(let j=-2;j<=2;j++){
  // 翼梁支在加高的分水尖上。
  const z=j*1.627
  beam(b,[-3.335,-2.119,z],[2.914,-2.119,z],.371,tile,.427,7,skin.wall)
  beam(b,[2.982,-2.125,z],[-3.273,-8.199,z*.583],.416,wood,.62,7,skin.wood)
  beam(b,[.861,-4.422,z*.789],[-3.618,-4.349,z*.789],.3,ebony,.283,6,skin.wood)
  for(let h=0;h<3;h++){
   let L=6.74-h*1.41
   b.clad(skin.wood,-.489-.643*h,-2.54-h*.477,z*.962,L,.487,.512,h===1?red:wood)
  }
 }
 for(let k of pair){
  for(let i=-2;i<=2;i++){
   const x=i*1.388,z=k*4.07
   b.prism(x,-.191,z,.593,1.601,.256,dark)
   b.prism(x,-.091,z+k*.024,.352,1.381,.262,ebony)
   if(i) b.clad(skin.lattice,x,.077,z+k*.055,.193,1.102,.221,lamp,.787)
   b.prism(x,1.295,z,.794,.164,.38,tile)
   b.prism(x,1.433,z+k*.027,.74,.091,.322,ice)
  }
  for(let j=-2;j<=2;j++){
   const z=j*1.552,x=k*3.162-.22
   b.prism(x,-.237,z,.25,1.64,.626,dark)
   b.prism(x+k*.023,-.117,z,.27,1.445,.345,ebony)
   b.clad(skin.lattice,x+k*.089,-.075,z,.216,1.327,.254,j%2?lamp:gold)
  }
 }
 const base=2.43,roof=6.546
 b.clad(skin.wood,0,base,0,5.392,3.791,6.916,wood)
 for(let k of pair){
  const z=k*3.498
  for(let i=-1;i<=1;i++){
   const x=i*1.733
   b.prism(x,base+.451,z,1.561,2.69,.213,ebony)
   b.clad(skin.lattice,x,base+.598,z+k*.074,1.32,2.338,.164,lamp)
   b.clad(skin.wood,x,base+.041,z,1.61,.671,.322,red)
   for(let j of pair)b.prism(x+j*.413,base+.612,z+k*.159,.055,2.438,.083,wood)
   b.prism(x,base+2.517,z+k*.151,1.341,.086,.151,wood)
  }
  b.clad(skin.lintel,0,roof-.88,z,5.764,.756,.338,teal)
  for(let j of pair){
   post(b,j*2.683,z,base,roof,.215,red,0)
   b.lantern(j*2.875,roof-1.728,z+k*.521,hot,1.245)
  }
  for(let j=-1;j<2;j+=2)post(b,j*.863,z,base,roof,.147,wood,1)
  for(let j=-1;j<=1;j++){
   const x=k*2.706,m=j*2.183
   b.prism(x,base+.427,m,.245,2.726,2.039,dark)
   b.clad(skin.lattice,x+k*.07,base+.63,m,.189,2.175,1.863,gold)
   for(let v of pair)b.prism(x+k*.128,base+.628,m+v*.38,.201,2.173,.073,wood)
   if(j!==1)post(b,x,m+1.093,base,roof,.163,red,1)
  }
 }
 b.clad(skin.lintel,0,roof-.639,0,6.07,.64,7.673,tile)
 b.prism(0,roof-.113,0,6.547,.093,8.035,gold)
 tileLayer(b,0,roof,0,9.173,10.051,2.67,'#bdcedf',.39,true)
 // 阴坡留青灰瓦，靠风一侧覆雪。
 for(let k of pair){
  for(let i=-9;i<=9;i++){
   const x=i/9
   const p=u=>[x*4.586*(1-.61*u),roof+.122+2.67*(u*.49+.51*u*u+.32*abs(x)**2*(1-u)**1.7),5.027*k*(1-u)]
   chain(b,Array.from({length:8},(_,j)=>p(j/7)),i%4?ice:sky,.049,5)
   const [a,h,z]=p(0)
   if(R()>.232)icicle(b,a,h-.226,z,.068+.062*R(),R()**2*1.367+.131,.029,k*R()*.103,true,true)
  }
 }
}
function towerToe(b){
 b.clad(skin.brick,-1.13,-21.91,0,4.941,17.371,5.573,wall,.958,.941)
 for(let h of [-19.34,-14.72,-8.051]){
  b.prism(-1.116,h,0,5.2,.323,5.797,tile)
  b.prism(-1.12,h+.328,0,5.224,.13,5.836,sky)
 }
 for(let j=-1;j<=1;j++){
  const z=j*1.638
  b.clad(skin.wall,.887,-16.859,z,1.118,12.457,.771,stone)
  b.prism(.981,-4.53,z,1.257,.214,.965,ice)
 }
 b.clad(skin.wall,-.832,-5.357,0,5.436,1.303,5.983,stone)
 b.clad(skin.wall,-.58,-4.171,0,5.834,1.774,6.322,wall)
}
export function throne(o){
 const turret=buildPart(o,'sluiceTower',gatehouse),base=buildPart(o,'sluiceToe',towerToe)
 for(let [s,k,size] of [[7210.7,1,.886],[7282.585,-1,.97],[7336.415,-1,.97],[7408.48,1,.886]]){
  const p=o.t.sample(s,k*(o.t.sample(s).width+4.138),.13)
  const yaw=-p.heading+(k<0?PI:0)
  o.at(turret,p,yaw,size)
  o.at(base,p,yaw,size,1,size)
  for(let j of pair){
   let d=3.857*j*size,x=1.471*k
   o.lights.push({x:p.x+p.right*x+d*p.sin,y:p.y+4.717*size,z:p.z+p.sin*x-d*p.right})
  }
 }
}

