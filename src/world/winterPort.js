import {rng,mix,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {icicle} from './hoarfrost.js'

const {sin,cos,abs,hypot}=Math
const pair=[-1,1]
const ink='#182338',rock='#37445c',blue='#526986',jade='#23908d',glass='#9fdfdd'
const gold='#e9b055',honey='#ffda8c',paper='#ffe6ad',ruby='#b43f21',red='#7a2e1c'
const white='#e9f6ff',frost='#b9d7ec',glaze='#789ab9',shade='#203953',dark='#351c17'
const stone=['#3f5576','#486081','#586e83','#415271','#546988','#6d7995','#475c77']
const uv=(w,h)=>[0,0,w,0,w,h,0,h]

// Construct around the *lower* longitudinal axis. The two lips of the
// tunnel lie on opposite grades and in different curves. The tympanum
// is open so the face and beard of the dragon are visible in silhouette.
function port(o,inner){
 const {t,lights}=o,f=t.forks[3]
 const s=f.s+f.ds*(inner?.758:.241),dir=inner?1:-1
 const R=rng(inner?213:7411)
 const at=(x,y,z=0)=>{
  const p=t.sample(s+dir*z/f.scale,x,y,{},4)
  return [p.x,p.y,p.z]
 }
 const w=6.038,hip=5.187,arch=7.683
 piece(o,'winterMouth'+(inner?1:0),b=>{
  const a=(angle,r,z)=>at((w+r)*cos(angle),hip+(arch+r)*sin(angle),z)
  for(let i=0;i<41;i++){
   const u=i*PI/41,v=(i+1)*PI/41,edge=.077*R()+.026
   let tone=R()*.238+.781
   // Deep soffit with two bands of alternately tapered voussoirs.
   b.quad(a(u,0,-1.48),a(v,0,-1.48),a(v,0,2.61),a(u,0,2.61),blue,tone*.653,skin.brick,uv(.15,1.67))
   for(let [j,[r,R2,d,c]] of [[0,.223,2.711,ink],[.223,.339,2.79,glaze],[.339,.451,2.872,gold],[.451,.791,2.767,jade],[.791,.914,2.853,glass],[.914,1.966,2.596+edge,stone[(i*3+4)%7]],[1.966,2.271,2.481,rock],[2.271,2.433,2.612,frost]].entries()){
    const z=d+edge*.266
    const l=j===5?u+.0014:u,h=j===5?v-.0014:v
    b.quad(a(l,r,z),a(h,r,z),a(h,R2,z),a(l,R2,z),c,j!==5?.972:tone,skin.wall)
    b.quad(a(l,r,z),a(h,r,z),a(h,r,z-.355),a(l,r,z-.355),c,.714)
    b.quad(a(l,R2,z),a(h,R2,z),a(h,R2,z-.358),a(l,R2,z-.358),c,1.071)
    if(j===5){
     for(let t of [l,h])b.quad(a(t,r,z),a(t,R2,z),a(t,R2,z-.39),a(t,r,z-.39),rock,.72)
     b.quad(a(u,1.966,z),a(v,1.966,z),a(v,1.966,-1.087),a(u,1.966,-1.087),blue,.761,skin.brick)
    }
   }
   if(i%2===0){
    const flower=a((u+v)/2,.617,2.967)
    jewel(b,...flower,.116,.132,.114,honey,6,4)
   }
   b.quad(a(u,1.9,1.39),a(v,1.9,1.39),a(v,0,1.39),a(u,0,1.39),ink,.517)
   if(i>1&&i<39){
    const Y=2.414+.147*R(),n=R()*2
    b.quad(a(u,2.358,2.691),a(v,2.358,2.691),a(v,Y,2.581),a(u,Y,2.501),white,.936)
    for(let j=0;j<n;j++){
     const point=a(mix(u,v,R()),2.232,2.713)
     icicle(b,...point,.047+.094*R(),.187+1.062*R()**3,.071*(R()-.5),0,true,j%4===0)
    }
   }
  }
  for(let k of pair){
   // Staggered ashlar abutment. The foot disappears below the bank.
   for(let j=-3;j<5;j++){
    let y=hip*j/5+1.012
    if(j===4)y=hip
    let x=5.946,z=2.74
    for(let i=0;i<4;i++){
     const h=y-(j===4?.882:1.113)
     const X=x+(i===0?2.427:1.297+R()*2.181)
     const Z=z-(i===0?0:.28+.457*R())
     let c=stone[Math.floor(R()*7)]
     b.quad(at(k*x,h,Z),at(k*X,h,Z),at(k*X,y,Z),at(k*x,y,Z),c,.974,skin.brick,uv((X-x)*.32,.348))
     for(let e of [x,X])b.quad(at(k*e,h,Z),at(k*e,y,Z),at(k*e,y,-1.6),at(k*e,h,-1.6),c,.667,skin.brick,uv(.28,1.62))
     b.quad(at(k*x,y,Z),at(k*X,y,Z),at(k*X,y,-1.61),at(k*x,y,-1.61),j===4?frost:blue,.951)
     x=X;z=Z
    }
   }
   for(let h of [.51,4.63,5.165]){
    const v=at(7.122*k,h,2.94)
    beam(b,at(5.871*k,h,2.86),at(8.62*k,h,2.86),.12,h>1?frost:ink,.134,6)
    beam(b,at(5.871*k,h-.171,2.86),at(8.613*k,h-.171,2.86),.071,gold,.07,5)
   }
   const xy=(dx,y,z=0)=>at(k*(7.121+dx),y,3.317+z)
   // Gilt lozenge and scaled lamp, inset a fraction behind the lens.
   beam(b,xy(0,1.664),xy(0,3.623),.413,honey,.407,9,skin.lamp)
   for(let j of [-1,1]){
    let band=Array.from({length:19},(_,i)=>xy(j*.71*sin(PI*i/18),.811+i/18*3.439,.276))
    chain(b,band,glaze,.141,7)
    chain(b,band.map(([x,y,z])=>[x+.053,y,z+.079]),gold,.056)
   }
   for(let j=0;j<8;j++){
    let a=TAU*j/8
    beam(b,xy(.416*cos(a),1.631,.415*sin(a)),xy(.416*cos(a),3.622,.415*sin(a)),.041,red)
   }
   for(let h of [1.614,3.613]){
    let p=xy(0,h)
    b.pole(p[0],p[2],p[1]-.083,.184,.557,shade,.51,8)
    b.pole(p[0],p[2],p[1]+.103,.054,.517,gold,.522,8)
   }
   let [x,y,z]=xy(0,2.719)
   lights.push({x,y,z})
  }
 })
}
export function snowPorts(o){
 port(o,false);port(o,true)
}
