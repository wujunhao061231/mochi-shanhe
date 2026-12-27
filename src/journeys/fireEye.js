// 望火窗 · 券顶在中间裂开一道天井，能同时看到火膛和外侧的窑烟。
// 两道窑眼之间有真实厚度，车手看到的是孔里的炭和火色，不在侧墙上贴光斑。
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {courtyards} from './courtyards.js'
import {mix} from '../data.js'
import {beam,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {roof} from './firedBrick.js'
import {gold,pattern,body,blue,ebony} from './ceramic.js'
const {sin,cos,abs,min,max,ceil,floor}=Math
const pair=[-1,1]
const red='#9b4a34',umber='#613729',night='#322328',shell='#b05d3f',rim='#c7845e',dust='#855043',white='#c5aea1',glow='#ed811e'
const bricks=['#be6a41','#9c5335','#7c4033','#a24825','#c47d54','#975035']
const old=26,hot=27,fire=31
// 内侧用敛口的层层厚砖围住火眼。镜头运动时，孔膛里的轮廓有视差。
function lens(b,x,y,z,r,cool=false){
 const P=(j,w,depth)=>[x+r*w*cos(j),y+r*w*sin(j),z+r*depth]
 const rings=[[1.18,-.096,night],[1.16,.041,red],[1.084,.119,rim],[1.047,.153,red],[1.01,.141,shell],[.79,.16,dust],[.72,.106,red],[.787,-.081,night],[.822,-.299,red],[.69,-.429,glow],[.626,-.57,night]]
 const n=27
 for(let i=0;i<n;i++){
  let u=TAU*i/n,v=u+TAU/n
  for(let j=0;j<rings.length-1;j++){
   let [k,d,c]=rings[j],[w,h]=rings[j+1]
   if(j===4)c=bricks[(i*5+floor(i/7))%bricks.length]
   const strip=j===1||j===8||j===9
   b.quad(P(u,k,d),P(u,w,h),P(v,w,h),P(v,k,d),c,.933+.17*sin(u+PI*.813),strip?(j===1||cool?skin.brick:hot):skin.wall)
  }
  if(i%3===0){
   beam(b,P(u,.756,.144),P(u,1.041,.157),r*.009,umber,.013*r,4)
   jewel(b,...P(u,1.078,.143),r*.031,r*.033,r*.029,gold,5,4)
  }
 }
 if(!cool){
  // 火膛比孔略宽，不露背景。里面有一层交叉堆起的松柴。
  let v=r*.746
  b.quad([x-v,y-v,z-r*.561],[x+v,y-v,z-r*.561],[x+v,y+v,z-r*.561],[x-v,y+v,z-r*.561],glow,1,fire,[0,0,1,0,1,1,0,1])
  for(let i=0;i<5;i++){
   const h=y+r*(-.58+.104*i),a=z-r*(.297+.043*i)
   beam(b,[x-r*.659,h-r*.104,a],[x+r*.635,h+.071*r,a],.071*r,i%2?umber:night,.064*r,7,skin.wood)
  }
 }
}
function lampHouse(b,high){
 // 让火眼前后两层墙真正留洞，正面的方砖逐段切到圆框。
 const h=high?4.493:3.615,r=high?2.156:1.693
 const x0=4.796
 b.clad(skin.brick,0,-3.139,0,x0*2,4.825,3.682,'#663e39')
 b.clad(skin.rock,0,1.473,0,x0*2+.34,.309,3.98,rim)
 b.clad(old,0,.823,-1.541,2*x0,7.449,1.819,red)
 for(let i=0;i<32;i++){
  function edge(j,far){
   let a=TAU*j/32,u=cos(a),v=sin(a)
   const q=far?min(x0/abs(u),(v<0?h-1.621:8.231-h)/abs(v)):r*1.013
   return [u*q,h+v*q,1.735]
  }
  const p=[edge(i,0),edge(i,1),edge(i+1,1),edge(i+1,0)]
  b.quad(...p,shell,.914,old,p.flatMap(([x,y])=>[x,y]))
 }
 for(let k of pair){
  const x=k*x0
  b.quad([x,.94,1.733],[x,.94,-1.17],[x,8.22,-1.17],[x,8.22,1.733],red,.83,old,[0,0,3,0,3,7,0,7])
  b.clad(skin.wood,k*(x0-.219),1.54,1.797,.463,7.841,.569,ebony)
  b.prism(k*(x0-.219),6.863,1.976,.593,.116,.539,gold)
 }
 lens(b,0,h,1.808,r)
 b.clad(skin.wood,0,7.692,0,9.921,.674,4.521,night)
 b.clad(skin.lintel,0,7.716,2.199,9.919,.551,.246,red)
 roof(b,0,8.057,0,10.989,5.873,1.636,.367,false)
}
function vent(b){
 const h=16.119
 b.clad(skin.rock,0,-2.57,0,5.673,3.992,5.713,'#65423d',1,.813)
 b.clad(26,0,1.351,0,4.074,h-1.367,4.131,'#7d392c',1,.473)
 for(let [w,y] of [[4.479,1.419],[3.613,6.721],[2.942,10.861],[2.317,15.289],[2.453,15.907]]){
  b.prism(0,y,0,w,.277,w+.019,umber)
  b.prism(0,y+.241,0,w*.963,.093,w,rim)
 }
 b.prism(0,h+.048,0,1.717,.13,1.71,night)
 b.clad(skin.lattice,0,2.324,1.904,2.273,1.775,.349,'#ea7e33')
}
export function spyModels(make){
 for(let j=0;j<2;j++)make('ci_lens'+j,b=>lampHouse(b,j))
 make('ci_fireVent',vent)
}
function sunrise(o,F,start,end,num){
 
 const C=d=>{
  const p=F.station(d),n=(d-start)/(end-start)
  const v=(x,y)=>[p.x+p.right*x,p.y+y,p.z+p.sin*x]
  const rise=4.28+.617*sin(TAU*n),half=7.671+1.416*sin(n*PI)
  const shell=(u,h=0)=>v((half+h)*cos(PI*u),6.791+(rise+h)*sin(PI*u))
  return {p,v,shell}
 }
 let steps=ceil((end-start)*.26),layers=22
 piece(o,'ci_covered'+num,b=>{
  const strip=(m,points,c,l,x=0,y=0,w=1,h=1,dim=1)=>m.quad(...points,c,dim,l,[x,y,x+w,y,x+w,y+h,x,y+h])
  for(let j=0;j<steps;j++){
   const t=mix(start,end,j/steps),z=mix(start,end,(j+1)/steps),a=C(t),q=C(z)
   for(let i=0;i<layers;i++){
    let u=i/layers,v=(i+1)/layers
    
    for(let d of [0,1.127]){
     let pigment=d?bricks[(i+3)%6]:i%4===1?red:umber
     strip(b,[a.shell(u,d),a.shell(v,d),q.shell(v,d),q.shell(u,d)],pigment,old,i*1.281,t,1.281,z-t,d?1:.91)
    }
   }
   for(let side of pair){
    let r=side>0?0:1,base=a.shell(r),rim=q.shell(r)
    let p=a.shell(r,1.127),v=q.shell(r,1.127)
    b.quad(base,p,v,rim,ebony,1,skin.wood)
    for(let l of [6.261,6.646]){
     const A=(p,y)=>[p[0],p[1]-6.791+y,p[2]]
     b.quad(A(base,l),A(rim,l),A(rim,l+.352),A(base,l+.352),l<6.42?rimColor:ebony,1,skin.wood)
    }
   }
  }
  const open=ceil((end-start)/13.331)
  for(let j=0;j<=open;j++){
   const d=mix(start,end,j/open),outer=j===0||j===open,span=outer?.638:.327,a=C(d-span),c=C(d+span)
   for(let i=0;i<layers;i++){
    const u=(i+.007)/layers,v=(i+.993)/layers,col=bricks[(i+j*3)%6]
    for(let station of [a,c]){
     const h=outer?1.843:1.193
     strip(b,[station.shell(u,-.413),station.shell(v,-.413),station.shell(v,h),station.shell(u,h)],col,skin.wall)
     if(outer){
      strip(b,[station.shell(u,.126),station.shell(v,.126),station.shell(v,.283),station.shell(u,.283)],rim,hot)
      strip(b,[station.shell(u,1.02),station.shell(v,1.02),station.shell(v,1.489),station.shell(u,1.489)],body,pattern,2*u,0,2*(v-u),1)
     }
    }
    strip(b,[a.shell(u,-.413),a.shell(v,-.413),c.shell(v,-.413),c.shell(u,-.413)],col,old,i*1.291,0,1.291,2*span)
    if(outer)strip(b,[a.shell(u,1.843),a.shell(v,1.843),c.shell(v,1.843),c.shell(u,1.843)],tile,skin.wall)
   }
   const center=C(d)
   for(let side of pair){
    const crown=center.shell(side<0?1:0)
    const x=crown[0],z=crown[2]
    const p={x,y:center.p.y,z}
    b.pole(x,z,p.y-4.116,11.181,outer?.731:.594,umber,.512,12,skin.wood)
    b.pole(x,z,p.y-3.62,5.28,.961,dust,.841,10,skin.brick)
    b.pole(x,z,p.y+1.641,.247,.892,shell,.58,12)
    b.pole(x,z,p.y+5.981,.431,.538,dust,.96,10)
    b.pole(x,z,p.y+6.412,.463,.967,umber,.963,10)
    b.pole(x,z,p.y+6.388,.152,.977,gold,.977,10)
    for(let k of pair){
     const p0=C(d+2.267*k).shell(side<0?1:0)
     beam(b,[x,p.y+4.529,z],[p0[0],p0[1]-.417,p0[2]],.162,ebony,.181,7,skin.wood)
    }
    b.pole(x,z,p.y+5.651,.142,.559,gold,.557,12)
    o.free(p,1.436,true)
   }
  }
 },o.model.ci_fireHead.mat)
 const lo=F.s(start),hi=F.s(end)
 o.t.shelters.push({s:(lo+hi)*.5,route:3,back:(hi-lo)*.5,front:(hi-lo)*.5,h:9.24})
}
const rimColor='#9b573e',tile='#614744'
// 砖拱脚间的踏步、煤灰色地坪和向外的排水墩都按道路实际纵坡放样。
function siding(o,F){
 const oldMat=o.model.ci_fireHead.mat
 piece(o,'ci_floorKiln',b=>{
  for(let k of pair){
   const steps=94
   for(let j=0;j<steps;j++){
    const d=mix(32,289,j/steps),e=mix(32,289,(j+1)/steps)
    const front=F.station(d),back=F.station(e)
    const q=(p,w,h)=>[p.x+k*w*p.right,p.y+h+k*p.bank*min(p.width,w),p.z+k*w*p.sin]
    const limit=n=>k<0?15.717+min(4.87,max(0,14.03-abs(n-169)*.42)):17.623
    const w1=limit(d),w2=limit(e),l=e-d
    for(let [r,h,height,slot,c] of [[0,.188,-.367,skin.wall,'#81625a'],[.188,.4,-.464,26,'#704c3f'],[.4,1,-.574,26,'#765149']]){
     let a=front.width+.082,z=back.width+.082,x=mix(a,w1,r),y=mix(a,w1,h),u=mix(z,w2,r),v=mix(z,w2,h)
     b.quad(q(front,x,height),q(back,u,height),q(back,v,height),q(front,y,height),c,.961,slot,[x,d,u,e,v,e,y,d])
     b.quad(q(front,y,height-.45),q(back,v,height-.45),q(back,v,height+.031),q(front,y,height+.031),hue,.863,skin.brick)
     if(j===0||j===steps-1){
      const p=j?back:front
      b.quad(q(p,j?u:x,-6),q(p,j?u:x,height),q(p,j?v:y,height),q(p,j?v:y,-6),dust,.75,skin.brick)
     }
    }
    b.quad(q(front,w1,-7),q(back,w2,-7),q(back,w2,-.562),q(front,w1,-.562),umber,.9,26,[d,0,e,0,e,7,d,7])
    if(j%4===1){
     let z=F.station(d+.118,k*(front.width+1.647))
     b.pole(z.x,z.z,z.y-.487,1.118,.239,night,.209,8,skin.brick)
     b.pole(z.x,z.z,z.y+.613,.231,.214,rim,.117,8)
    }
   }
  }
 },oldMat)
 for(let k of pair){
  for(let d=50;d<269;d+=13.29){
   const p=F.verge(d,k,5.231,1,2)
   if(!p)continue
   F.reserve(p,6.431,8.761)
  }
 }
 // 两侧的砖院开口对着弯心。木柴、破匣和柴棚各自靠墙，弯口留净空。
 for(let [d,k,off,v,type] of [[52,1,5.79,.795,'saggars1'],[95,1,5.323,.834,'saggars0'],[130,1,5.746,1.105,'saggars1'],
    [172,1,7.174,1.147,'mudStore'],[187,-1,5.828,.697,'saggars1'],[171,-1,4.192,.712,'saggars0'],
    [214,1,5.751,.869,'saggars1'],[226,1,5.626,1.112,'saggars0'],[272,1,4.649,.862,'saggars1']]){
  const p=F.verge(d,k,off,9.46*v,3.59*v,type==='mudStore'?-.016:.174)
  if(!p)continue
  o.at('ci_'+type,p,p.theta,v)
 }
}
const hue='#875a46'
function streetLife(o,town,F){
 const {R,plant,hedge}=courtyards(o,3713)
 for(let k of pair){
  for(let s=3160;s<3931;s+=7.27+R()*9.441){
   for(let i=0;i<3;i++){
    const d=i===0?6.26+R()*6.81:i===1?18.77+R()*18.631:37.285+R()*57.375
    const p=o.pos(s,k,d)
    p.y=o.depth(p)
    const kind=i===0?R()>.481?'cloudPine':R()>.394?'juniper':'plum':R()>.481?0:4
    plant(p,kind,i?11.476+R()*13.737:8.17+6.91*R())
   }
  }
  hedge(3145,3397,k)
  hedge(3597,4018,k)
 }
 for(let i=0;i<34;i++){
  let s=F.s(46+6.99*i),p=o.pos(s,1,23.831+R()*44.612,0,3)
  p.y=o.depth(p);plant(p,i%2?0:4,11.13+14.84*R())
 }
}
export function fireEye(o,town){
 const F=passages(o,3)
 sunrise(o,F,67,145,0)
 sunrise(o,F,191,267,1)
 siding(o,F)
 for(let k of pair){
  const order=k<0?[43,76,88,100,112,124,136,203,215,227,239,251,279]:[65,83,117,142,197,241,260]
  for(let i=0;i<order.length;i++){
   const d=order[i]
   let p=F.verge(d,k,7.17,10.923,5.222,-.322)
   if(!p)continue
   F.lot(p,10.566,4.731,'ci_wall',.41,.847)
   const a=p.theta,high=i%2
   o.at('ci_lens'+high,p,a,1)
   o.lightAt(p,a,0,high?4.493:3.615,1.924,2)
   o.lightAt(p,a,0,2.011,1.91)
  }
 }
 for(let [d,k,offset,scale] of [[53,1,18,.911],[98,1,21,1.174],[158,-1,9.41,1.139],[166,-1,17,.962],[181,-1,8.11,1.271],[209,1,21,1.041],[271,-1,17.41,1.109]]){
  const p=F.verge(d,k,offset,5.73*scale,5.76*scale)
  if(!p)continue
  F.lot(p,5.471*scale,5.653*scale,'ci_wall',.914)
  o.at('ci_fireVent',p,p.theta,scale)
  town.smoke(beside(p,p.theta,0,16.317*scale,0),scale*.836)
 }
 for(let v of [[69,1,37,1.681],[131,1,41.38,1.443],[177,1,28.182,1.281],[223,1,35.241,1.681],[259,1,26.754,1.247]]){
  let [d,k,offset,w]=v
  town.oven(F.s(d),k,offset,w,-.148,d===177,-3.431,3)
 }
 streetLife(o,town,F)
}
