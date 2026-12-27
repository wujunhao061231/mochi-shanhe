// 弯内台地上的近景。按分隔带最宽位置摆放，出弯方向留空。
// 下方坐标沿着两段平行道路的中线，负 z 朝向转弯的最远端。
import {beam,chain} from './toolkit.js'
import {skin} from '../craft.js'
import {vase,bowl} from '../journeys/ceramic.js'
import {rng} from '../data.js'
const {cos,sin,PI}=Math
const both=[-1,1],gold='#d6aa5e',ochre='#a76935',ink='#243638',teal='#3d6754',pole='#734525',red='#b73520'
function seedling(b,x,z,m,n,R){
 const root=[x,.42,z]
 for(let i=0;i<n;i++){
  const phi=2*PI*(i+.33*R())/n
  const h=(.733+.54*R())*m,r=(.204+.316*R())*m
  const at=(v,w=0)=>[x+r*v*v*cos(phi)+w*sin(phi),.42+h*v*(1.64-.723*v),z+r*v*v*sin(phi)-w*cos(phi)]
  const c=i%3===1?'#677634':i%3?'#9fa44d':'#94a24f'
  for(let j=0;j<3;j++){
   const t=j/3,u=t+1/3
   b.quad(at(t,-.058*m*(1-t)),at(t,.058*m*(1-t)),at(u,.058*m*(1-u)),at(u,-.058*m*(1-u)),c,.86+.16*j)
  }
  if(i%3)continue
  const tip=at(.714)
  const ear=(v)=>[tip[0]+r*v*cos(phi),tip[1]+h*(.312*v-.19*v*v),tip[2]+r*v*sin(phi)]
  const grain=i===0?'#f7da7a':'#d8ae48'
  beam(b,root,tip,.018*m,teal,.011*m,3)
  beam(b,tip,ear(.54),.018*m,grain,.062*m,4)
  beam(b,ear(.54),ear(1),.062*m,grain,.007*m,4)
 }
}
function paddies(b){
 const R=rng(886),edge='#8b7041'
 // 六道秧畦相互错落，露出水和一掌宽的泥埂。
 for(let h=0;h<6;h++){
  const z=-4.5+4.568*h,w=[4.16,5.25,5.051,4.417,3.387,2.333][h]
  b.prism(0,.396,z+1.438,2*w+.327,.194,.396,edge,.926,.91)
  for(let i=-w;i<w;i+=.816+.266*R()){
   seedling(b,i+.34,z+.441+.392*R(),1.046+.527*R(),6,R)
   seedling(b,i+.28,z-1.491+.385*R(),.875+.491*R(),5,R)
  }
 }
}
function celadon(b){
 const white='#deeadd',mineral='#1f4576',foot='#193849',line='#7cb2ad'
 // 三足浅盘承青花，主瓶肩外是两只镂空耳。
 b.pole(0,0,.411,.39,2.619,foot,2.877,40)
 b.pole(0,0,.8,.111,2.913,gold,2.922,40)
 b.pole(0,0,.911,.287,2.811,mineral,2.317,40)
 bowl(b,0,1.16,0,3.616,1.78,1,44)
 vase(b,0,2.36,0,2.642,8.871,0,56)
 for(const k of both){
  const curve=(i,t)=>[k*(1.027+1.32*sin(t*PI)+.864*t),10.96-2.992*t,i*.142]
  for(let j of [-1,1])chain(b,Array.from({length:23},(_,n)=>curve(j,n/22)),j===1?white:line,.176,7)
  for(let j=0;j<3;j++){
   const u=.162+j*.26
   beam(b,curve(-1,u),curve(1,u),.224,mineral,.224,9)
  }
 }
 for(let i=0;i<16;i++){
  const a=PI*i/8
  const pt=(r,y,w)=>[r*cos(a)-w*sin(a),y,r*sin(a)+w*cos(a)]
  for(let k of both)chain(b,[pt(1.468,4.41,0),pt(1.773,5.755,.172*k),pt(2.131,7.19,.243*k),pt(2.674,8.41,0)],i%2?white:gold,.041,4)
 }
 for(let k of both){
  const z=6.122*k
  b.pole(0,z,.427,.38,1.977,foot,1.87,18)
  b.pole(0,z,.804,.104,1.82,gold,1.953,18)
  vase(b,0,.907,z,1.797,k>0?4.22:3.232,k>0?1:2,26)
 }
}
function weir(b){
 // 杩槎三足夹木，横梁扣在绳结下，束篾与竹笼的方向垂直。
 const timber='#694624',end='#e6c17b'
 for(let z of [-6.88,0,6.88]){
  for(let k of both){
   let post=(t,x,w)=>[k*2.843+x*(1-1.218*t),.404+5.217*t,z+w*(1-1.218*t)]
   for(let [x,w] of [[2.44,0],[-1.737,-2.129],[-1.737,2.129]]){
    const p=t=>post(t,k*x,w)
    beam(b,p(0),p(1),.312,timber,.227,8,skin.wood)
    beam(b,p(.962),p(1.028),.248,end,.26,8)
    beam(b,p(1.028),p(1.04),.262,ochre,.002,8)
    for(let v of [.091,.13,.637])beam(b,p(v),p(v+.028),.346,gold,.351,8)
   }
   for(let n=0;n<7;n++)b.pole(k*2.843,z,4.149+.133*n,.127,.673,n%3?gold:'#ac532f',.665,12)
  }
  for(let h of [2.961,3.776])beam(b,[-4.42,h,z],[4.42,h,z],.265,pole,.261,9,skin.wood)
 }
 for(let k of both){
  const x=k*2.84
  beam(b,[x,3.52,-8.938],[x,3.52,8.938],.287,timber,.282,9,skin.wood)
  beam(b,[x,2,-8.793],[x,2,8.793],.162,ochre,.136,7,skin.wood)
  b.pole(x,0,4.29,3.331,.127,timber,.078,7,skin.wood)
  for(let i=0;i<6;i++){
   const ribbon=(n,s)=>[x+k*(.069+n*.409),7.569-.112*n+s*(1-.152*n),.32*sin(.939*n)]
   b.quad(ribbon(i,0),ribbon(i,-1.48),ribbon(i+1,-1.48),ribbon(i+1,0),red,1.061,skin.cloth)
  }
 }
}
function gauge(b){
 const jade='#306966',chalk='#d6cfab'
 for(let [y,w,d,h,c] of [[.28,5.89,3.72,.58,ink],[.853,5.176,3.24,.366,chalk],[1.213,4.834,3,.94,jade],[2.144,5.23,3.337,.352,gold]]){
  b.clad(skin.rock,0,y,0,w,h,d,c,1,.96)
 }
 b.clad(skin.rock,0,2.49,0,3.79,7.772,2.23,'#687877',1,.948)
 for(let k of both){
  for(let j=0;j<15;j++){
   const side=j%3===0
   b.prism(k*.68,2.864+.467*j,1.128,side?1.327:.787,side?.153:.085,.104,side?red:chalk)
   b.prism(k*1.86,2.864+.467*j,0,.148,side?.156:.089,side?1.611:.817,side?red:chalk)
  }
 }
 b.roof(0,10.133,0,6.89,4.896,1.879,ink,jade,true,.384)
 for(let k of both)b.lantern(k*2.557,9.264,.239,red,.874)
}
export function terraceEnds(o,a,spot,draw,yaw){
 const {at}=o
 switch(a.key){
 case 'che':{
  // 缩短水车引槽，保留原水车的活动轮辐和竹斗。
  const p=spot(.111,-40.11,4.788)
  at('waterWheel',p,yaw+PI*.5,.727,.727,.437)
  at('wheelBed',p,yaw+PI*.5,.727,.727,.437)
  break
 }
 case 'fen':draw('fieldSeed',paddies,spot(0,0),yaw,1);break
 case 'dao':at('cedarTower',spot(0,-54,.444),yaw-.213,.587);break
 case 'qing':draw('firedJar',celadon,spot(0,-42),yaw,1);break
 case 'yu':
  draw('riverGauge',gauge,spot(0,2),yaw,1)
  for(let k of both)at('mj_signal',spot(k*3.617,8.62,.429),yaw-k*.743,.491)
  break
 case 'yan':
  draw('threeTrunkWeir',weir,spot(0,-59),yaw,1)
  for(let z of [-67,-62,-57,-52,-47]){
   for(let k of both)at('mj_net',spot(k*.991,z,.33),yaw+PI*.5,.89,1,1.16)
   at('mj_net',spot(0,z,1.61),yaw+PI*.5,.876,.875,.97)
  }
  break
 }
}
