import {skin} from '../craft.js'
import {chain,beam,relief,ovalArc,jewel} from './toolkit.js'
import {TAU,PI} from '../util.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {local} from '../portals.js'
import {rng,smooth,mix} from '../data.js'

const both=[-1,1]
const black='#3a2622',red='#813429',umber='#62392a',brass='#c88134',jade='#1d5148',cream='#ffe1a1'
export function cloudCarving(make,p,id){
 if(id!==5)return
 make('cloudShelf',b=>{
  // Painted flared bracket arms extending from the edge of the break.
  b.clad(skin.lintel,0,-1.681,-1.283,11.368,1.278,3.371,jade,1.533)
  b.clad(skin.wood,0,-2.718,-1.768,10.737,1.045,3.719,red,.864,1.201)
  b.clad(skin.rail,0,-3.211,-2.101,8.217,.671,4.217,black,1.034,1.16)
  for(let [h,w,a,c] of [[-.467,11.362,.097,cream],[-1.493,11.644,.124,brass],[-1.72,12.014,.173,umber],[-2.152,11.023,.077,black],[-2.683,10.483,.089,brass]]){
   b.prism(0,h,.438,w,a,.268,c)
  }
  for(let k of both){
   for(let j=0;j<4;j++){
    let x=k*(4.378-j*.942),y=-2.79-j*.328
    b.clad(skin.wood,x,y,-1.637,.861,.341,5.21-.216*j,umber)
    b.prism(x,y+.136,.879-.103*j,.894,.164,.316,brass)
    b.prism(x,y-.156,.763-.117*j,.536,.341,.424,black)
   }
   beam(b,[k*3.13,-4.553,-1.467],[k*5.118,-1.232,-.173],.327,red,.268,8,skin.wood)
   for(let i=0;i<3;i++){
    const x=k*(5.311+i*.32),y=-.675+i*.314,z=-.962-i*.121
    beam(b,[x-k*.746,y-.619,z],[x+k*1.565,y+.187,z],.318,red,.263,6,skin.wood)
    beam(b,[x-k*.732,y-.293,z],[x+k*1.622,y+.418,z],.114,brass,.041,5)
   }
   const curl=(x,y,phase,r)=>{
    let knots=[]
    for(let i=0;i<34;i++){
     let a=i/33,s=TAU*1.44*a+phase
     let w=r*(1-.96*a)
     knots.push([k*(x+Math.cos(s)*w),y+Math.sin(s)*w,-.78,.118*(1-.817*a)])
    }
    chain(b,knots,cream,.114,4)
   }
   curl(7.183,.361,3.574,1.083)
   curl(8.23,.616,4.287,.644)
   b.pole(k*6.953,-.968,-2.11,2.393,.11,brass,.083,7)
   b.lantern(k*6.953,-2.613,-.968,'#db3216',1.59)
   b.prism(k*6.953,-4.462,-.953,.117,1.121,.126,red)
   b.pole(k*5.34,-.917,-.562,1.607,.244,black,.243,8)
   b.pole(k*5.34,-.917,.925,.312,.322,brass,.317,8)
   jewel(b,k*5.34,1.249,-.912,.335,.468,.342,cream)
  }
  jewel(b,0,-1.342,.685,.841,.827,.26,red,18,7)
  ovalArc(b,0,-1.342,.874,.77,.77,brass,.094)
  for(let k of both){
   let path=[[0,-1.51,1,.085],[k*.261,-1.472,1,.081],[k*.493,-1.044,1,.049]]
   chain(b,path,cream,.074,5)
  }
 })
 make('crossBrace',b=>{
  for(let k of both){
   b.clad(skin.wood,0,-.684,k*.392,3.426,.37,.318,red)
   b.prism(0,-.537,k*.562,3.452,.066,.054,brass)
   beam(b,[.24,-.541,.46*k],[-1.877,-3.104,.466*k],.114,black,.141,6,skin.wood)
  }
  b.clad(skin.wood,1.317,-.719,0,.237,.462,1.643,black)
  b.prism(1.32,-.418,0,.265,.094,1.743,brass)
 })
}
function cloudSeat(o){
 let {t,at,terrain,ridge,lights}=o
 const cut=t.forks[1].feature,p=t.sample(cut.e,0,0,{},2)
 const k=p.width/4.681
 at('cloudShelf',p,-p.heading,k,1,1,0,p.pitch)
 let base=t.sample(cut.e+8.31,0,-3.289,{},2)
 let y=terrain.at(base.x,base.z)-7.37
 at('huangshiCliff3',{...base,y},-p.heading-.69,18.641,base.y-y,21.162)
 at('huangshi2',{...base,y:base.y-14},-p.heading-.018,11.113,15.482,16.421)
 for(let side of both){
  let lamp=local(p,side*6.958*k,-2.561,-.954)
  lights.push(lamp)
  for(let i=0;i<2;i++){
   let a=local(base,side*(9.634+i*4.449),-4.421-i*9.16,-7-i*5)
   at('huangshiCliff2',{...a,y},-p.heading,10.113,a.y-y,10.362)
   if(!i)at('tree_venerable1',{...a,y:a.y-.671},-p.heading+side*.716,side*1.157,1,1.155)
  }
 }
 for(let [s,x,w,h,type,trees] of [[2017,-34,14,14,1,0],[2038,32,15,2,2,1],[2142,-63,31,23,1,2],[2223,39,18,6,0,2],[2253,-23,11,14,1,1],[2337,-31,16,18,2,1],[2391,24,11,8,3,2]]){
  let q=t.sample(s,x,0,{},2)
  let high=ridge.stone(q,w,q.y+h,type,-q.heading+.63)
  if(!high||!trees||high.y<q.y-4)continue
  at('huangshi4',{...high,y:high.y-5.3},-q.heading,4.37,6.354,3.55)
  at(trees===1?'tree_venerable1':'tree_cloudPine',{...high,y:high.y-.824},-q.heading-.516,-Math.sign(x)*1.432,1.172,1.25)
 }
}
export function highRoad(o){
 cloudSeat(o)
 steepSteps(o)
}

function steepSteps(o){
 const {at,t,ridge,terrain,lights}=o,R=rng(8746)
 // A footpath climbs in three flights towards the pavilion to the left
 // of the carriageway. Landings have another base block spanning the joints.
 let line=[[1294,-47,-21],[1325,-29,-16],[1341,-22,-11],[1360,-16.48,-5.1],
  [1374,-16.7,-2.77],[1390,-20.21,1],[1401,-15.66,1.67],[1421,-15.9,7.1],
  [1433,-21.37,11.672],[1444,-22.84,11.99],[1458,-18.12,14.86],[1473,-25,18.14],[1484,-33,21.68],[1503,-47,25.7]]
 let hue=['#99816a','#9e856f','#8b7465','#ac8e72','#887569']
 let points=line.map(([s,x,h])=>{
  let p=t.sample(s,x)
  return {...p,y:t.sample(s).y+h}
 })
 // Each stone stringer is laid along its own chord. The rails rest on
 // the treads rather than following a smoothed arc below the stairs.
 for(let i=1;i<line.length;i++){
  let [s,x,h]=line[i],first=points[i-1],q=points[i]
  let yaw=Math.atan2(q.x-first.x,first.z-q.z)
  let f={...first,right:Math.cos(yaw),sin:Math.sin(yaw)}
  let len=Math.hypot(f.x-q.x,f.z-q.z)
  let diff=q.y-f.y,n=Math.max(Math.ceil(len/.551),Math.ceil(Math.abs(diff)/.276)),span=len/n
  let rise=diff/n
  let l=(j,x=0,h=0,y=j*rise)=>local(f,x,h+y,-j*span)
  let L=(...p)=>{let v=l(...p);return [v.x,v.y,v.z]}
  for(let j of [0,.5]){
   let p=l(j*n,-2,-1.22),y=terrain.at(p.x,p.z)-9
   let w=Math.abs(line[i][1])<18?6.521:9.316
   at('huangshiCliff2',{...p,y},-yaw+.27,w,p.y-y,len*.741+4)
   at('huangshi2',{...p,y:p.y-12.312},-yaw,4.232,12.542,len*.586+3.82)
  }
  if(i===2||i===5||i===8||i===11){
   let p=l(1,-1.149,.088)
   at('stoneLamp',p,-yaw,.894)
   lights.push({...p,y:p.y+2.534})
   if(i===11){
    let b=l(n*.6,-3.74,-.929)
    at('tree_venerable1',b,-yaw-.135,1.014,1.13,1.36)
   }
  }
  if([4,6,7,9,11].includes(i)){
   let n0=Math.floor(n*.43)
   at('resident'+(i%5),l(n0,.296,.064),-yaw+2.946,1.063)
   if(i===4||i===9)at('resident'+(i%4),l(n0+4,-.34,.085),-yaw+2.64,1.108)
  }
  piece(o,'cliffTrail'+i,b=>{
   for(let j=0;j<=n;j++){
    let h=j*rise
    let bound1=j-1.086,bound2=j+.088,lx=-1.451+.056*R(),rx=1.476+.037*R()
    let pt=(s,x,y=0)=>L(s,x,y,h)
    let a=pt(bound1,lx),z=pt(bound1,rx),c=pt(bound2,rx),d=pt(bound2,lx)
    let a1=pt(bound1,lx,-1.263),z1=pt(bound1,rx,-1.263),c1=pt(bound2,rx,-1.263),d1=pt(bound2,lx,-1.263)
    let stone=hue[Math.floor(R()*5)]
    b.quad(a,z,c,d,stone,1.012+R()*.273,skin.wall)
    b.quad(z,c,c1,z1,stone,.79,skin.brick)
    b.quad(a,d,d1,a1,stone,.63,skin.brick)
    if(rise>0||!j)b.quad(a,z,z1,a1,stone,.846,skin.rock)
    if(j===n||rise<0)b.quad(d,c,c1,d1,stone,.727,skin.rock)
   }
   for(let k of both){
    let m=Math.ceil(len/2.586),x=k*1.248,prev
    for(let j=0;j<=m;j++){
     let J=j*n/m
     let p=l(J,x)
     b.pole(p.x,p.z,p.y-.27,1.458,.119,black,.097,8)
     b.pole(p.x,p.z,p.y+1.087,.122,.136,brass,.122,6)
     if(j){
      for(let a of [1.05,.561]){
       let mid=(prev+J)*.5
       chain(b,[L(prev,x,a),L(mid,x,a-.176),L(J,x,a)],a>1?black:umber,.044,4)
      }
     }
     prev=J
    }
   }
  })
 }
 let p=points[12]
 at('chillPavilion',{...p,y:p.y+.123},-p.heading+.67,1.568)
 for(let i=0;i<2;i++)at('resident'+(3+i),local(p,i*2.847-1,.242,1.356),-p.heading+.717+.7*R(),1.041)
 const step=t.sample(1379,-20.117)
 at('huangshi3',{...step,y:step.y-12.24},-step.heading+.285,5.878,12.687,7.21)
 inscription(o,{...step,y:step.y-.35},'卧云',-1,4.911,7.862,'#b72613','山',.75,'#c6ac88')
 for(let [s,x,w,h,n,k,tree] of [
  [1257,29,14,12,2,.91,1],[1309,-41,17,8,2,1.14,1],[1346,-61,28,48,1,.89,0],[1381,-42,19,26,0,.81,0],
  [1392,37,16,3,3,1.16,1],[1411,-47,24,36,0,.864,1],[1441,-58,26,45,1,.94,0],[1451,-37,16,24,1,1.04,0],
  [1498,-67,31,48,2,.72,1],[1537,-33,15,14,2,.913,1],[1592,-72,35,22,1,.819,0],[1621,29,13,-2,2,.911,1]
 ]){
  let p=t.sample(s,x),a=ridge.stone(p,w,p.y+h,n,-p.heading-.432,k)
  if(a&&tree){
   let sc=.91+R()*.553
   at('huangshi4',{...a,y:a.y-5.451},-a.heading-.48,4.714,5.981,4.251)
   at('tree_venerable1',{...a,y:a.y-.521},-a.heading-.347,-Math.sign(x)*sc,sc,sc)
  }
 }
}
