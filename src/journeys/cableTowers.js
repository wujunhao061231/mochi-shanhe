// 以竹索和木排为构造母题。落桥第一跨上不立横梁，第二跨才让车手穿过桥楼。
import * as T from 'three'
import {mainStilt} from './cutwaters.js'
import {mix,smooth,rng,mod} from '../data.js'
import {TAU,PI,basic} from '../util.js'
import {skin} from '../craft.js'
import {bannerTex} from '../palette.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {beside} from './yards.js'
import {tieCables} from './cableSeat.js'
import {bridgeForm,towers} from './anlan.js'
import {pebble,cane,grain,weave,writing,fly,jade,tea,coal,reed,rice,red,ochre,saffron,pair} from './cobble.js'
const {sin,cos,max,min,round,abs,sqrt,ceil,hypot}=Math
const cypress='#472b1c',cedar='#78371e',chestnut='#9f6641',vermillion='#af3923',glass='#315052',tile='#374544'
export const hipped={tile,glass,chestnut,vermillion,cypress,cedar}
// 两坡脊各有收笔的小钩。飞檐下只画细白线，不在屋瓦上满铺金漆。
export function eastEave(b,x,y,z,w,d,h,glaze=tile,lip=reed,tip=.54,rich=true){
 b.roof(x,y,z,w,d,h,glaze,lip,rich,tip)
 const a=w*tip*.5
 b.clad(skin.rock,x,y+h-.092,z,a*2+.472,.318,.33,'#898366',1,.841)
 for(let k of pair){
  const p=(u,v)=>[x+k*(a+v),y+h+u,z]
  const n=min(1,h*.543)
  let j=1.163*n
  chain(b,[p(.114,-.44),p(.29,.21),p(.477*n,j*.61),p(1.175*n,j*.901),[...p(1.392*n,.64*j),.024]],glaze,.148,7,cane)
  chain(b,[p(.139,-.647),p(.589*n,.23),[...p(.859*n,.847*n),.067]],lip,.093,6)
  for(let l of pair){
   let q=t=>[x+k*mix(w*.497,a,t),y+h*(.32*(1-t)**1.7+t*.49+t*t*.51)+.047,z+l*d*.489*(1-t)]
   chain(b,Array.from({length:9},(_,p)=>q(p/8)),glaze,.105,6,skin.rock)
   const [u,v,r]=q(.016)
   chain(b,[[u-.122*k,v-.101,r-.104*l],[u+.082*k,v+.127,r+.028*l],[u+.354*k,v+.532,r+.242*l,.043]],lip,.134,6)
   if(rich){
    beam(b,[u-.285*k,v-.294,r-.138*l],[u-.285*k,v-.937,r-.138*l],.026,coal)
    jewel(b,u-.285*k,v-.916,r-.138*l,.114,.169,.114,ochre,7,5)
   }
  }
 }
}
function archTower(b){
 // 一组扁木柱、撑拱和防雨帽。两根缆绳穿过横销，尖头与桩帽之间留出斜撑位置。
 for(let side of pair){
  const x=side*.853
  for(let v of pair){
   const z=v*1.831
   b.clad(skin.wall,x,-2.951,z,1.101,4.023,1.18,'#757464',.925,.774)
   b.pole(x,z,.486,15.929,.396,cedar,.313,10,skin.wood)
   b.pole(x,z,1.021,.46,.548,coal,.471,10,skin.rock)
   for(let y of [1.842,5.611,10.34,13.942,15.313]){
    b.pole(x,z,y,.287,.446,cypress,.437,10)
    b.pole(x,z,y+.106,.082,.458,ochre,.462,10,cane)
   }
   for(let i=0;i<3;i++){
    b.clad(skin.wood,x,15.763+i*.281,z,1.061+i*.61,.308,1.167+i*.479,i%2?vermillion:glass)
   }
  }
  for(let d of [1.973,6.436,10.981]){
   b.clad(skin.wood,x,d-.453,0,.618,.426,5.11,tea)
   for(let v of pair)beam(b,[x+side*.046*v,d,1.843*v],[x+side*.066*v,d+3.854,-1.843*v],.154,chestnut,.151,7,skin.wood)
  }
 }
 for(let j of [2.011,6.449,11.012,14.981,16.339]){
  for(let k of pair)b.clad(skin.wood,0,j,1.788*k,3.372,.41,.59,j>14?vermillion:cypress)
 }
 b.prism(0,15.742,0,2.729,.713,4.856,cypress)
 b.clad(skin.lintel,0,16.493,0,3.411,.475,5.844,glass)
 b.clad(skin.wood,0,16.953,0,4.477,.394,6.156,cedar)
 eastEave(b,0,17.267,0,6.52,8.546,1.633,tile,'#dbb36a',.321)
 b.pole(0,0,18.931,1.189,.198,coal,.112,9)
 jewel(b,0,19.725,0,.284,.392,.284,reed,9,6)
 for(let side of pair){
  b.pole(0,side*2.856,10.79,3.91,.117,red,.109,7)
  jewel(b,0,13.38,side*2.843,.422,.565,.423,red,10,6,skin.lamp)
  b.pole(0,side*2.856,10.123,1.479,.105,red,.153,7)
  b.pole(0,side*2.856,11.236,.2,.191,reed,.174,7)
 }
}
function cap(b){
 // 总跨 26 米。立柱在道路以外，横枋用深浅两种色的燕尾榫收边。
 b.clad(skin.wood,0,9.864,0,27.954,.961,5.04,cypress)
 b.clad(skin.lattice,0,10.841,0,25.554,2.569,4.811,'#ac703a')
 b.clad(skin.lintel,0,13.292,0,26.87,.434,5.266,glass)
 b.clad(skin.wood,0,13.61,0,27.427,.317,5.419,cedar)
 for(let l of pair){
  b.clad(skin.lintel,0,9.892,l*2.516,25.471,.535,.203,glass)
  b.clad(skin.wood,0,10.51,l*2.515,26.641,.234,.28,ochre)
  b.clad(skin.wood,0,13.083,l*2.581,25.7,.161,.23,red)
  for(let j=-6;j<=6;j++){
   let x=1.731*j
   b.prism(x,10.493,2.432*l,.248,2.921,.418,cypress)
   b.prism(x,13.362,2.641*l,.669,.323,.831,glass)
   b.prism(x,13.613,2.683*l,1.221,.257,1.442,chestnut)
  }
  for(let k of pair){
   let v=(x,y,z)=>[k*x,y,l*z]
   beam(b,v(12.853,6.949,1.827),v(9.109,10.294,1.827),.288,cedar,.289,8,skin.wood)
   chain(b,[v(12.7,8.074,2.04),v(11.5,9.138,2.04),v(9.719,9.746,2.04),v(8.221,9.88,2.04)],ochre,.104,7)
   b.pole(7.716*k,2.365*l,8.694,1.256,.078,tea,.076,6)
   jewel(b,7.716*k,8.693,2.365*l,.382,.588,.376,'#ec8a32',12,6,skin.lamp)
   b.pole(7.716*k,2.365*l,7.539,.619,.084,red,.133,7)
  }
 }
 b.prism(0,10.58,2.711,9.8,2.581,.492,cedar)
 b.prism(0,10.714,2.883,9.533,2.329,.261,reed)
 eastEave(b,0,13.826,0,29.573,8.921,2.636,tile,reed,.612)
}
function hanging(b){
 const p=(t,u)=>[1.38*(u-.5)+.517*t*t-.157*sin(4*t),-2.932*t+.143*sin(u*5.223)+t*t*.186*sin(u*4.74),.177*sin(2.117*u+t*4.72)+.568*t]
 beam(b,[-1.041,0,0],[1.058,0,0],.066,ochre,.061,6,cane)
 for(let j=0;j<12;j++)for(let k=0;k<7;k++){
  let a=j/12,f=(j+1)/12,d=k/7,e=(k+1)/7
  const gold=j===1||j===10||k===0||k===6||(j===5||j===6)&&k===3
  b.quad(p(a,d),p(f,d),p(f,e),p(a,e),gold?reed:red,.888+.131*cos(2*d+j*.435),fly,[d,a,d,f,e,f,e,a])
 }
}
export function archKit(make){
 make('mj_stilt',mainStilt)
 make('mj_arch',archTower)
 make('mj_gallery',cap)
 make('mj_tie',hanging)
 make('mj_jaw',b=>{
  b.prism(0,-1.012,0,27.551,.78,2.738,cypress)
  for(let i of [-1,1]){
   b.clad(skin.wood,0,-1.527,i*1.19,28.154,.516,.497,cedar)
   b.clad(skin.lintel,0,-1.89,i*1.163,27.491,.421,.534,glass)
   for(let k of pair){
    beam(b,[12.772*k,-6.71,1.073*i],[6.892*k,-1.281,1.073*i],.316,tea,.391,9,skin.wood)
    beam(b,[13.177*k,-5.256,1.138*i],[8.471*k,-1.002,1.138*i],.231,cedar,.269,9,skin.wood)
   }
  }
 })
}
function foundation(o,s,i){
 const p=o.t.sample(s),yaw=-p.heading,w=(p.width+2.674),sx=w/13.173
 o.at('mj_jaw',beside(p,yaw,0,-.473,0),yaw,sx,1,1,Math.atan(p.bank),p.pitch)
 for(let k of pair){
  const q=beside(p,yaw,k*w,0,0)
  o.free(q,4.436,true)
  let [low]=o.sampleLot(q,yaw,5.368,8.664)
  let height=max(6.29,p.y-low+1.946)
  let foot=beside(q,yaw,0,-3.413,0)
  o.at('mj_stilt',foot,yaw,1,height-3.242,1)
  // 每座桥塔有缆孔，红缨在栏杆之外。
  o.at('mj_arch',q,yaw)
 }
 if(i===1||i===4){
  o.at('mj_gallery',p,yaw,sx,1,1)
  const img=bannerTex(i===1?'万里安澜':'岷江春信',o.P)
  const plaque=o.pack.asset(new T.PlaneGeometry(9.344*sx,2.117),basic('#ffffff',{map:img}))
  o.at(plaque,beside(p,yaw,0,11.879,3.031),yaw)
 }
}
function ropes(o,kit,j){
 const {t}=o
 const a=towers[j],z=towers[j+1]
 const W=z-a,N=ceil(W/5.682),dense=N*2
 const pins=[],refs=[]
 const data=piece(o,'mj_anlan'+j,b=>{
  function pin(s,x,h,k=1){
   const p=t.sample(s,x,h)
   pins.push({s,x,factor:k,h:0})
   return {v:[p.x,p.y,p.z],i:pins.length-1}
  }
  function rod(p,q,r,c,layer=cane,sides=6,tail=r){
   const i=b.v.length
   beam(b,p.v,q.v,r,c,tail,sides,layer)
   for(let j=i;j<b.v.length;j+=12){
    refs.push([p.i,p.i,0],[q.i,q.i,0],[q.i,q.i,0],[p.i,p.i,0])
   }
  }
  // 细篾脊的扭向随主缆走，两个相邻吊点间等分两段。
  for(let k of pair){
   let prev=[]
   for(let i=0;i<=dense;i++){
    let u=i/dense,s=mix(a,z,u),base=t.sample(s),w=base.width
    const drop=4*u*(1-u)
    const x=k*(w+2.673-1.313*drop)
    const y=15.08-10.928*drop-base.bank*x
    const pull=.647*drop
    let here=[]
    for(let l of [-1,0,1]){
     const arg=TAU*(i*.326+l*.318)
     const pos=pin(s,x+.144*cos(arg),y+.139*sin(arg),pull)
     if(i)rod(prev[l+1],pos,.18,l===0?reed:l<0?ochre:'#98764a')
     here.push(pos)
    }
    const rail=pin(s,k*(w+.424),.079),strap=pin(s,k*(w+.553),1.217)
    if(i){
     rod(prev[3],rail,.157,tea,skin.wood)
     rod(prev[4],strap,.086,'#c99453')
    }
    here.push(rail,strap)
    if(i%2===0){
     const cuff=pin(s,x,y-.197,pull)
     rod(rail,strap,.156,cypress,skin.wood,8)
     rod(strap,cuff,.079,'#a46d38',cane,6)
     rod(pin(s,k*(w+.737),-.882),pin(s,x+.281*k,y-.177,pull),.067,reed,cane,6)
     const band=pin(s,k*(w+.572),1.456)
     rod(strap,band,.179,red,cane,7)
     rod(pin(s,k*(w+.724),-1.317),pin(s,k*(w+.34),.037),.157,cedar)
     const L=pin(s,x,y-.373,pull),H=pin(s,x,y+.317,pull)
     rod(L,H,.377,tea,cane,9)
     rod(pin(s,x,y-.136,pull),pin(s,x,y+.019,pull),.39,reed,cane,8)
     if(i>4&&i<dense-4&&(i/2+j+(k>0?2:0))%8===3){
      const p=t.sample(s,x+k*1.073,y+.14)
      o.at('mj_tie',p,-base.heading-k*PI/2,.914,.887,.914)
      rod(pin(s,x,y+.132,pull),pin(s,x+k*1.66,y+.184,0),.057,ochre)
     }
     // 木面下短梁、角撑和压绳。下层赛道经过时也能看见两组索具。
     if(k===1){
      rod(pin(s,-w-1.411,-1.753),pin(s,w+1.411,-1.753),.284,cypress,skin.wood,8)
      rod(pin(s,-w-1.346,-1.674),pin(s,w+1.346,-1.674),.184,chestnut,cane)
     }
     rod(pin(s,k*(w+1.161),-1.775),pin(s,k*(w+.529),1.017),.107,tea)
    }
    prev=here
   }
  }
 },o.mineral)
 kit.hold(data.geo,pins,refs)
}
export function bridgeOver(o){
 const kit=tieCables()
 for(let j=0;j<towers.length;j++){
  foundation(o,towers[j],j)
  if(j<towers.length-1)ropes(o,kit,j)
 }
 return kit.tick
}

