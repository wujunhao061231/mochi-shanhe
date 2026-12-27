// 发卡弯去、回程共用同一面矮墙。顺着入弯切线建模，转角留圆头。
// 外岸至弯心的朱砂由疏到密，青金笔锋标出出弯，装饰不修改车头或抓地。
import * as T from 'three'
import {medianBed} from './medianBeds.js'
import {regional,crest} from './returnCrests.js'
import {buildPart} from './movingPart.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {pen,spot} from '../wash/nib.js'
import {basic} from '../util.js'
import {leaf,groundInk,path,ruyi} from './inkmarks.js'
import {beam,jewel} from './toolkit.js'
const {PI,cos,sin}=Math,brass='#dcab61',paper='#fff0b9',cinnabar='#bf341e'
const themes=[
 ['#254746','#547977','#bfd5bc','#227275'],
 ['#522325','#993b23','#e9934d','#2c625c'],
 ['#6a3b2f','#b16b3b','#e9c68e','#167274'],
 ...regional
]
function coping(b,id,d,side,key){
 const wood=id===1||id===5||id===9||id===11
 const [deep,body,light,jade]=themes[id]
 // 两车道相隔约 1.1 米，内层石基盖到路面之下，两面共用同一段墙。
 const box=(w,y,h,c,slot=0)=>b.clad(slot,0,y,(d-3)*.5,w,h,d+3,c)
 box(id>2?1.136:1.068,-2.7,2.95,deep,skin.brick)
 box(.92,.244,.622,body,wood?skin.wood:id===3||id===8?skin.brick:skin.wall)
 box(.995,.798,.077,id===4||id===10||id===11?jade:brass)
 box(1.053,.886,.111,deep)
 box(1.042,.994,.042,light)
 for(let k of [-1,1]){
  const outward=k===-side,paint=outward?cinnabar:jade
  for(let z=2,i=0;z<d-1;z+=4.75,i++){
   b.prism(k*.466,.289,z,.033,.455,3.988,deep)
   b.clad(skin.rail,k*.488,.342,z,.026,.34,3.932,i%3===0?light:body)
   const x=k*.516,dz=outward?1:-1
   for(let j=0;j<2;j++){
    const m=z-.36+j*.72
    for(let h of [1,-1])b.quad([x,.523,m-.39*dz],[x,.523+h*.209,m+.122*dz],
     [x,.523+h*.209,m+.482*dz],[x,.523,m-.038*dz],i%3===0?paint:paper,1.06)
   }
  }
 }
 const count=Math.max(1,Math.round((d-3)/([0,0,0,6.2,12.7,9.7,8.3,13.22,11.31,10.7,8.9,7.46][id]||9.5)))
 for(let i=0;i<=count;i++){
  const z=1+(d-3)*i/count
  b.prism(0,.097,z,1.048,1.061,.619,deep)
  b.prism(0,1.143,z,1.078,.129,.731,light,1,.84)
  if(id>=3)crest(b,id,key,i,z)
  else if(id===0){
   // 莲瓣望柱
   b.pole(0,z,1.264,.158,.284,jade,.196,8)
   for(let j=0;j<6;j++){
    let a=PI*j/3
    jewel(b,.18*cos(a),1.496,z+.18*sin(a),.118,.201,.118,light,6,4)
   }
   jewel(b,0,1.595,z,.154,.195,.154,brass,8,5)
  }else if(id===1){
   // 宋市小灯龛
   b.pole(0,z,1.266,.501,.285,'#ffbb58',.31,6)
   for(let j=0;j<6;j++)b.pole(.284*cos(PI*j/3),z+.284*sin(PI*j/3),1.266,.497,.029,body,.026,5)
   b.pole(0,z,1.759,.24,.45,jade,.092,6)
   jewel(b,0,2.027,z,.081,.117,.081,brass)
  }else{
   // 覆钵、宝珠与青金间色
   b.pole(0,z,1.252,.086,.336,jade,.327,8)
   b.pole(0,z,1.335,.242,.327,light,.067,8)
   jewel(b,0,1.61,z,.083,.123,.083,jade)
  }
 }
 for(let [y,r,h,c,end] of [[-2,.47,2.27,deep,.468],[.245,.413,.611,body,.432],[.825,.441,.094,brass,.461],[.915,.46,.12,light,.39],[1.017,.381,.411,cinnabar,.269],[1.428,.283,.09,brass,.317]])b.pole(0,-3.166,y,h,r,c,end,24)
 jewel(b,0,1.626,-3.166,.186,.226,.186,light,12,6)
}
// 手绘掉头箭。深底、金沿、朱笔，悬在外岸，入口不立跨路横梁。
function sign(o,id){
 const [deep,,,jade]=themes[id]
 const paint=leaf((g,w,h)=>{
  const wisp=(x,y)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x+432,y);g.lineTo(x+453,y+18);g.lineTo(x+453,y+234);g.lineTo(x+432,y+254);g.lineTo(x,y+254);g.lineTo(x-20,y+234);g.lineTo(x-20,y+18);g.closePath()}
  wisp(39,16);g.fillStyle=deep;g.fill()
  g.strokeStyle=brass;g.lineWidth=7;g.stroke()
  g.save();g.clip()
  for(let n=0;n<44;n++)pen(g,[[3,n*7,1.2],[245,n*7+2,2],[502,n*7,.1]],jade,63+n,5,.33)
  g.restore()
  ruyi(g,73,227,.65,brass)
  ruyi(g,442,54,.61,brass,PI)
  const strokes=[
   [[385,240,1],[371,209,14],[365,103,23],[326,65,21],[229,59,22],[187,84,21],[169,146,25],[167,211,9]],
   [[97,139,.5],[137,172,14],[169,202,23],[209,156,15],[252,126,.3]]
  ]
  for(const a of strokes){
   pen(g,a.map(([x,y,r])=>[x,y,r+10]),paper,139,16,.99)
   pen(g,a,'#e34a28',87,14,1)
  }
  spot(g,300,213,4.7,cinnabar,-.4,.7)
 },512,288)
 const face=o.pack.asset(new T.PlaneGeometry(5.78,3.251),basic(0xffffff,{map:paint,alphaTest:.46,alphaToCoverage:true}))
 const posts=buildPart(o,'hairpinPosts',b=>{
  for(let k of [-1,1]){
   b.pole(1.59*k,0,-.61,3.71,.121,deep,.109,8)
   b.pole(1.59*k,0,1.05,.117,.159,brass,.156)
   b.pole(1.59*k,0,1.557,.207,.141,cinnabar,.135)
  }
  beam(b,[-1.89,1.322,0],[1.89,1.322,0],.088,brass)
 })
 return (pin,d)=>{
  const s=pin.before?pin.before(d):pin.s-d,dir=-pin.side
  const twin=pin.key==="song1"
  const p=o.t.sample(s,dir*(edge(o.t.sample(s),dir)+(twin?.55:2.236))),yaw=-p.heading-dir*(twin?.051:.333)
  o.at(posts,p,yaw,twin?.134:1,1,1)
  o.at(face,{...p,x:p.x+sin(yaw)*.185,z:p.z+cos(yaw)*.185,y:p.y+3.21},yaw,-pin.side,1,1)
 }
}
function streak(ink){
 return groundInk(leaf((g,w,h)=>{
  for(let j of [0,1,2]){
   const y=j*68
   const a=[[6,132+y,.4],[63,76+y,14],[130,31+y,18],[193,76+y,15],[251,127+y,.5]]
   pen(g,a.map(([x,y,r])=>[x,y,r+7]),'#372c24',983+j,7,.74)
   pen(g,a.map(([x,y,r])=>[x,y,r+4]),paper,198+j,12,.97)
   pen(g,a,ink,572+j,10,.99)
  }
 },256,288),.952)
}
export function turningWalls(o){
 if(!o.t.hairpins?.length)return
 const {t,at}=o,id=t.id,board=sign(o,id),brake=streak('#d64422'),exit=streak('#19816d')
 for(let a of t.hairpins){
  const p=t.sample(a.base??a.s,a.side*(a.axis||15.5035))
  const wall=buildPart(o,'foldWall'+a.n,b=>{
   const cut=a.profile>0?36:0
   coping(b,id,a.wall+.24-cut,a.side,a.key)
   if(cut)for(let i=2;i<b.v.length;i+=3)b.v[i]+=cut
   if(a.rib)medianBed(b,t,a,p,themes[id])
  },o.wood,354)
  at(wall,p,-p.heading)
  board(a,a.before?Math.min(121,Math.max(42,a.runIn-9)):Math.min(a.wall-14,108))
  // 车手可以深刹晚切，也可提前收油，内外线共用同一个切点。
  for(let d of [78,42,11])for(let k of [1,-1]){
   const s=a.before?a.before(d):a.s-d,side=a.side*k
   const span=a.before?12/t.sample(s).scale:12
   path(o,brake,s,v=>side*(edge(t.sample(s+span*(v-.5)),side)-2.29),3.46,span,.051)
  }
  const end=a.after?a.after(31):a.e+31
  for(let k of [-1,1])path(o,exit,end,k*(a.half?a.half-3.7:11.64),2.79,a.after?11/t.sample(end).scale:11,.053)
 }
}
