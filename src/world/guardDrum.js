import {TAU,PI} from '../util.js'
import {clamp,smooth,mod} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {beam,chain,carved,relief,jewel,ovalArc} from './toolkit.js'
import * as T from 'three'

const black='#2a211d',lime='#8f896f',red='#a6331f',lacquer='#6b2918',gold='#d6a550'
const dark='#242124',verdigris='#25484a',shirt='#843621',sleeve='#d6c7a3'
export function drumModels(make,id){
 if(id!==6)return
 make('shuBeatStand',b=>{
  b.clad(skin.brick,0,-16,0,10.911,18.553,7.215,'#796c5b')
  b.clad(skin.wall,0,2.391,0,11.382,.334,7.623,black)
  b.clad(skin.wood,0,2.721,0,11.524,.36,7.646,lacquer)
  for(let k of [-1,1]){
   for(let i=0;i<=4;i++)b.pole(k*5.422,i*1.688-3.333,3.033,1.214,.183,lacquer)
   for(let j of [0,1])b.prism(k*5.422,3.334+j*.746,0,.182,.128,6.93,red)
   b.pole(k*3.252,-1.033,2.928,7.87,.274,red,.236,9)
   for(let j=0;j<4;j++)b.pole(k*3.252,-1.033,3.8+j*2.122,.141,.291,gold,.291,9)
   for(let j of [-1,1])beam(b,[k*3.252,5.736,-1.033],[k*3.252,3,j*1.744-1.033],.157,black,.23,5,skin.wood)
   chain(b,[[k*1.421,8.409,-1.033],[k*2.05,9.779,-1.033],[k*2.17,10.087,-1.033]],gold,.102)
   b.lantern(k*4.513,8.66,-1.033,'#cf401f',1.216)
   b.pole(4.513*k,-1.033,8.831,1.277,.037,black)
  }
  b.clad(skin.lintel,0,9.708,-1.033,9.715,.591,.587,verdigris)
  b.roof(0,10.346,-1.033,10.357,4.391,1.36,dark,gold,false,.731)
  let cy=6.763
  function drum(a,u,r){
   return [r*Math.cos(a),cy+r*Math.sin(a),u]
  }
  let sections=[[-2.341,2.055],[-2.243,2.179],[-2.125,2.167],[-1.641,2.31],[-1.043,2.386],[-.487,2.321],[.093,2.186],[.182,2.221],[.321,2.097]]
  for(let j=1;j<sections.length;j++){
   const at=(i,q)=>drum(q*TAU,...sections[i])
   relief(b,(v,u)=>at(v<.5?j-1:j,u),1,39,j===1||j===8||j===4?gold:j===2||j===7?black:red,skin.wood,(v,u)=>.821+.24*Math.sin(TAU*u+.14))
  }
  for(let k of [-1,1]){
   let z=k>0?.322:-2.342
   relief(b,(v,u)=>drum(u*TAU,z,v*2.121),1,37,'#e3c283',skin.drum)
   for(let j=0;j<35;j++)jewel(b,...drum(TAU*j/35,z+.026*k,1.973),.071,.072,.063,black,5,3)
   ovalArc(b,0,cy,z,.383,.383,red,.081)
   ovalArc(b,0,cy,z,1.756,1.756,lacquer,.041,0,TAU,37)
   for(let i=0;i<5;i++){
    let a=i*TAU/5
    carved(b,[[a,.47],[a+.06,.776],[a+.32,1.347],[a+.712,1.41],[a+.856,1.004],[a+.592,.894],[a+.451,1.22]].map(([a,r],j)=>[...drum(a,z+k*.034,r),[.019,.089,.166,.097,.069,.149,.028][j]]),lacquer,.06,4,2)
   }
  }
 })
 make('shuDrummer',b=>{
  for(let a of [-1,1]){
   b.prism(a*.142,0,.004,.161,.121,.355,black)
   b.pole(a*.139,.004,.078,.481,.081,black,.106,6)
  }
  b.pole(0,0,.431,.451,.357,shirt,.196,9)
  b.pole(0,0,.75,.743,.24,dark,.264,8)
  for(let j=0;j<7;j++)b.pole(0,0,.789+j*.091,.074,.281,j===1?gold:verdigris,.274,10,skin.cloth)
  b.pole(0,0,1.38,.146,.321,shirt,.303,9)
  jewel(b,0,1.652,.025,.169,.217,.164,'#c38f63',8,4)
  jewel(b,0,1.773,-.028,.227,.214,.239,dark,9,5)
  b.pole(0,-.011,1.753,.069,.265,gold,.241,9)
  carved(b,[[0,1.898,0,.069],[0,2.081,0,.079],[0,2.173,-.119,.116],[0,1.957,-.274,.062],[0,1.66,-.25,.031]],red,.055,5,2)
 })
 make('shuMallet',b=>{
  beam(b,[0,0,0],[0,-.17,.361],.115,shirt,.137,8)
  beam(b,[0,-.17,.361],[.041,.112,.626],.132,sleeve,.087,7)
  jewel(b,.041,.112,.626,.081,.116,.097,'#b3805a',6,3)
  beam(b,[.064,-.021,.652],[.171,.413,1.196],.038,black,.049,6)
  jewel(b,.171,.413,1.196,.12,.121,.154,red,8,5)
  chain(b,[[.121,.283,1.01,.055],[.138,.214,.843,.049],[.188,-.082,.842,.044],[.147,-.125,.649,.016]],red,.043)
 })
}

export function drumCourt(o){
 const {t,at,model,reserved}=o
 const stand=t.sample(3315,20.61)
 stand.y=t.sample(3315).y-.141
 let yaw=-stand.heading-.524
 // Shift into the drum's own frame. Two players flank the suspended
 // barrel and strike from the same side as the approaching driver.
 const q={...stand,heading:-yaw,right:Math.cos(yaw),sin:-Math.sin(yaw)}
 at('shuBeatStand',stand,yaw)
 reserved.push({...q,radius:7.414})
 let arms=[]
 const obj=new T.Object3D()
 model.shuMallet.animated=true
 for(let k of [-1,1]){
  let man=local(q,k*1.215,3.063,2.314),face=yaw+PI+k*.441
  at('shuDrummer',man,face,1.383)
  for(let j of [-1,1]){
   const place={x:man.x+Math.cos(face)*j*.317,y:man.y+1.886,z:man.z-Math.sin(face)*j*.317}
   at('shuMallet',place,face,1.394)
   let which=(k===-1&&j===1?0:k===1&&j===-1?1:k===1?2:3)
   arms.push({arm:model.shuMallet.data.at(-1),place,face,which,j})
  }
 }
 for(let k of [-1,1]){
  const p=local(q,k*4.215,3.061,1.46)
  at('shuDrummer',p,yaw-.22,1.324)
  for(let j of [-1,1])at('shuMallet',local(q,4.215*k+j*.319,4.855,1.46),yaw-.22,1.36,1.12,1.22,j*.38,1.143)
 }
 let last=0,start=-1000
 return r=>{
  if(!r)return
  const s=mod(r.me.s,t.L)
  if(last<3262&&s>=3262&&s-last<24)start=r.t
  last=s
  if(s<3094||s>3398)return
  let u=r.t-start
  for(let {arm,place,face,which,j} of arms){
   let d=u-[.022,.511,.772,.771][which]
   let strike=(1-smooth(Math.abs(d),.012,d>0?.26:.146))
   obj.position.copy(place)
   obj.rotation.set(-.916+.661*strike+.062*Math.cos(r.t*4.25+which),face,j*.066,'YXZ')
   obj.scale.set(1.384,1.432,1.478)
   obj.updateMatrix()
   arm.mat.copy(obj.matrix)
  }
 }
}
