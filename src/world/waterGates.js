// 九门口水关的游戏化演绎。中门给回程留宽，另八门沿上层弯道渐收。
// 两岸的台身、分水尖和内外券脸共享同一组拱脚。纵坡只影响墙头，冰面用统一水准。
import {throne} from './sluiceTower.js'
import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {icicle} from './hoarfrost.js'
import {beam,chain,jewel} from './toolkit.js'
const {sin,cos,min,max,abs,hypot}=Math
const pale='#e7f3f8',snow='#d1e8f2',frost='#95c2da',blue='#435976',slate='#586983',dark='#1d3047',fog='#93a6bc',stone='#7d8fa6'
const bronze='#8a5535',amber='#f7ba61',jade='#19726e',wine='#812c22',copper='#b67a3b',wood='#562f23',pitch='#1c212b'
const pair=[-1,1]
const axis=7309.5
function tile(b,p,q,w,z,c=blue,tone=1,slot=skin.brick,repeat=.216){
 const d=(i,j)=>hypot(i[0]-j[0],i[1]-j[1],i[2]-j[2])*repeat
 b.quad(p,q,w,z,c,tone,slot,[0,0,d(p,q),0,d(z,w),d(w,q),0,d(p,z)])
}
// 拱门的起拱线以下留出竖直泄水口，内壁排砖收分。
function streamArch(o,F,lo,hi,index){
 const R=rng(2121+index*7),mid=(lo+hi)*.5,r=(hi-lo)*.5
 const {lip,axis:at}=F,roof=min(lip(lo,1,-6.513)[1],lip(hi,-1,-6.513)[1])
 const y=5.44+.41*cos(index),h=roof-y,N=26
 piece(o,'nineWaters_gate_'+index,b=>{
  for(let i=0;i<N;i++){
   const a=i*PI/N,e=(i+1)*PI/N
   const row=(m,u=0)=>mid+(r+u)*cos(m)
   const arch=(m,k,u=0,z=0)=>at(row(m,u),k,y+(h+u)*sin(m),z-.291)
   for(let j=0;j<4;j++){
    const u=-1+j*.5,v=u+.5
    tile(b,arch(a,u),arch(e,u),arch(e,v),arch(a,v),j%2?slate:blue,.525+.241*abs(u)+R()*.115)
   }
   for(let k of pair){
    const face=(m,p,x)=>arch(m,k,p,x)
    const inset=(u,x=0)=>lip(u,k,-1.473,x-.291)
    tile(b,face(a,1.204,0),face(e,1.204,0),inset(row(e,1.204)),inset(row(a,1.204)),slate,.864+.092*R())
    const cold=i%4===0?fog:i%2===1?stone:slate
    for(let [x,z,d,c] of [[0,.229,.249,dark],[.22,1.07,.477,cold],[1.068,1.227,.51,blue]]){
     const p=face(a,x,d),q=face(e,x,d),u=face(e,z,d),v=face(a,z,d)
     tile(b,p,q,u,v,c,.911+R()*.204,skin.wall,.663)
     tile(b,p,q,face(e,x,0),face(a,x,0),c,.77)
     tile(b,v,u,face(e,z,0),face(a,z,0),c,.822)
     tile(b,v,p,face(a,x,0),face(a,z,0),blue,.74)
    }
    if(sin(a)>.243){
     beam(b,face(a,1.189,.584),face(e,1.189,.584),.107,snow,.12,5)
     if(R()>.18)icicle(b,...face(a,1.241,.634),.04+R()*.146,.179+R()**3*2.13,.14*R(),-.163*R(),true,true)
    }
   }
  }
  for(let k of pair){
   const d=k<0?lo:hi
   const edge=(x,z,off=0)=>at(d+k*off,x,z,-.291)
   tile(b,edge(-1,-6),edge(1,-6),edge(1,y),edge(-1,y),blue,.757)
   for(let f of pair){
    tile(b,edge(f,-6),edge(f,-6,1.205),edge(f,y,1.205),edge(f,y),fog,.945,skin.wall,.564)
    for(let i=0;i<5;i++){
     const z=y-i*1.087
     beam(b,edge(f,z),edge(f,z,1.282),.096,dark,.092,5)
    }
   }
  }
  // 寒水关栅。只装在通车主孔以外，闸边高低错开。
  const z=y+1.443+sin(index)*.668
  if(index!==6)for(let i=-5;i<=5;i++){
   const t=mid+r*.164*i,v=i*r*.164
   const top=y+h*Math.sqrt(1-(v/r)**2)+.14
   beam(b,at(t,-.746,z),at(t,-.746,top),.161,wood,.22,6,skin.wood)
   icicle(b,...at(t,-.746,z),.224,.536+R()*.746,.026,0,true,true)
  }
  if(index!==6)beam(b,at(lo,-.783,z),at(hi,-.783,z),.268,bronze,.26,7,skin.wood)
  if(index!==6)beam(b,at(lo,-.797,z+.284),at(hi,-.797,z+.284),.088,frost,.079,6)
  let p=at(mid,-1,roof+1.457,.601)
  jewel(b,...p,.494,.599,.533,jade,10,5)
  jewel(b,...at(mid,-1,roof+1.457,.946),.294,.355,.296,amber,8,5)
 })
}
function divide(o,F,lo,hi,id,end=0){
 const {axis:p,lip}=F,x=(lo+hi)*.5
 const R=rng(5903+id),a=end<0?lo:lo+1.202,e=end>0?hi:hi-1.202
 piece(o,'nineWaters_stem_'+id,b=>{
  for(let k of pair){
   const count=Math.ceil((e-a)/1.776)
   for(let i=0;i<count;i++){
    const u=mix(a,e,i/count),v=mix(a,e,(i+1)/count)
    tile(b,p(u,k,-12,-.289),p(v,k,-12,-.289),lip(v,k,-1.472,-.289),lip(u,k,-1.472,-.289),blue,.869+.146*R())
   }
   if(end){
    const d=end<0?lo:hi
    tile(b,p(d,-1,-14,-.29),p(d,1,-14,-.29),lip(d,1,-1.471,-.29),lip(d,-1,-1.471,-.29),slate,.74)
    continue
   }
   // 迎水面削出梭形尖，斜肩上雪被和铜箍尾收在同一条线。
   const half=(hi-lo)*.5
   let layers=[[-7.22,1.044,5.92,blue],[-.263,.971,5.41,slate],[.07,.984,5.52,dark],[.287,.981,5.513,fog],
    [4.317,.884,4.316,stone],[4.526,.908,4.48,dark],[4.691,.89,4.426,slate],[4.797,.881,4.441,snow],
    [6.318,.671,2.847,blue],[6.535,.692,2.863,fog],[6.691,.684,2.786,pale],[8.857,.34,.447,snow],[9.247,.19,.004,blue]]
   const front=(i,u,side)=>{
    const [h,wide,depth]=layers[i]
    return p(x+half*u*wide*side,k,h,depth*(1-u)-.342*u)
   }
   for(let i=0;i<layers.length-1;i++)for(let side of pair){
    const col=layers[i+1][3]
    for(let j=0;j<3;j++){
     const u=j/3,v=(j+1)/3
     tile(b,front(i,u,side),front(i,v,side),front(i+1,v,side),front(i+1,u,side),col,.921+side*.066+R()*.056,skin.wall,.476)
     if(i===8){
      const f=front(9,v,side)
      icicle(b,...f,.047+R()*.083,.434+R()**2*1.861,.028,.053,true,true)
     }
    }
   }
   for(let n=0;n<3;n++){
    let h=8.78+n*.623
    beam(b,p(x-1.128,k,h,.083),p(x+1.128,k,h,.083),.124,n===1?copper:dark,.14,6)
   }
   const lamp=p(x,k,10.742,.533)
   const [X,Y,Z]=lamp
   b.pole(X,Z,Y-.841,1.04,.43,wine,.51,10,skin.lamp)
   b.pole(X,Z,Y+.19,.211,.56,copper,.299,10)
   b.pole(X,Z,Y+.36,.153,.318,pale,.01,10)
   b.pole(X,Z,Y-.997,.198,.187,bronze,.477,10)
   b.pole(X,Z,Y-1.504,.527,.117,wine,.049,8)
   beam(b,p(x,k,11.273,-.33),p(x,k,11.273,.792),.113,pitch,.114,6)
   o.lights.push({x:X,y:Y-.32,z:Z})
  }
 })
}
export function nineWaters(o,F){
 throne(o)
 // 主孔净宽 46.4 米。八座分水墩各接一面偏拱，最后收进两端敌台。
 for(let side of pair){
  const order=(a,b)=>side===1?[a,b]:[-b,-a]
  let last=23.2
  for(let i=0;i<4;i++){
   // 第六孔有车道从侧下方斜穿。拱脚和水墩一起向两侧各让 46 厘米。
   const room=side>0&&i===0?.46:0
   let x=30.63+i*24.02-room,end=x+17.41+2*room
   let id=side>0?5+i:4-i
   divide(o,F,...order(last,x),id)
   streamArch(o,F,...order(x,end),side>0?6+i:4-i)
   last=end
  }
  divide(o,F,...order(last,139),side<0?0:9,side)
  piece(o,'nineWaters_lip_'+side,b=>{
   const count=55
   for(let j=0;j<count;j++){
    const x=side*mix(24.21,139,j/count),q=side*mix(24.21,139,(j+1)/count)
    for(let k of pair){
     const rail=(u,d,h=0)=>F.lip(u,k,d,h)
     for(let [d,w,r,c] of [[-1.924,.021,.458,blue],[-2.36,.381,.21,dark],[-2.243,.412,.096,frost],[-3.365,.12,.097,bronze]]){
      beam(b,rail(x,d,w),rail(q,d,w),r,c,r,5,skin.wall)
     }
    }
   }
  })
 }
}

