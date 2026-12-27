import * as T from 'three'
import {texture,imgs,PI,TAU} from '../util.js'
import {rng,mix,clamp} from '../data.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {ribbon,haze,ricePaper} from './mapleFalls.js'

// All the drops are stepped in the direction of the bedding planes.
// Each downstream point is the lip of the next basin, relative to the
// carriageway. The same point is used to place the sound field.
export function cascades(o){
 const {t,pack,at,clock,terrain,ridge}=o
 t.falls=[]
 const R=rng(137243),grain=texture(imgs.rockwash,true)
 grain.wrapS=grain.wrapT=T.MirroredRepeatWrapping
 const water=ricePaper(clock,false,grain),fog=ricePaper(clock,true,grain)
 const stream=(s,x,h,f,turn,levels,gain=.78,size=1,back=true)=>{
  let p=t.sample(s,x,0,{},f),yaw=-p.heading+turn
  p.y=t.sample(s,0,0,{},f).y+h
  let base={...p,heading:-yaw,right:Math.cos(yaw),sin:-Math.sin(yaw)}
  let pose=(x,y,z)=>local(base,x*size,y*size,z*size)
  let line=pack.asset(ribbon(levels,R),water)
  let foam=pack.asset(haze(levels,R),fog)
  line.reach=321;foam.reach=219
  if(__DEV__)line.tag='wave'+s
  at(line,p,yaw,size)
  at(foam,p,yaw,size)
  let near=levels.reduce((a,b)=>Math.abs(b[1]*size+h)<Math.abs(a[1]*size+h)?b:a)
  t.falls.push({...pose(near[0],near[1],near[2]),s,lane:f,gain,banks:levels.map(([x,y,z,r])=>({...pose(x,y,z),r:r*size}))})
  if(!back)return pose
  let xyz=(x,y,z)=>{let p=pose(x,y,z);return [p.x,p.y,p.z]}
  piece(o,'grotto'+s,b=>{
   let lips=[]
   for(let j=0;j<levels.length;j++){
    let [x,y,z,w]=levels[j],n=14
    let width=.69*w+3.276
    for(let [dy,dz] of [[-.357,-1.02],[-1.466,-1.17],[-2.281,-1.82]]){
     let points=[]
     for(let i=0;i<=n;i++){
      let u=i/n-.5
      let Y=y+dy+sinBank(i+j)*.101
      let Z=z+dz-.694*R()+Math.pow(Math.abs(2*u),3)*2.11
      points.push(xyz(x+2*u*width,Y,Z))
     }
     lips.push(points)
    }
   }
   let strip=(front,back,col)=>{
    for(let i=1;i<front.length;i++)b.quad(front[i-1],front[i],back[i],back[i-1],col,.866+.247*R())
   }
   let wall=[],west=[],east=[]
   for(let row of lips){
    west.push(row[0]);east.push(row.at(-1))
    let x=(row[7][0]-base.x)*base.right+(row[7][2]-base.z)*base.sin
    wall.push(xyz(x/size,(row[7][1]-base.y)/size,-26.121))
   }
   for(let i=1;i<lips.length;i++)strip(lips[i-1],lips[i],i%3===1?'#b39a61':i%3===2?'#6f7161':'#4e4f3b')
   for(let edge of [west,east])strip(edge,wall,'#6f634a')
   for(let k of [0,lips.length-1]){
    let line=lips[k]
    for(let i=1;i<line.length;i++)b.quad(line[i-1],line[i],wall[k],wall[k],'#66764c')
   }
  },o.walls)
  for(let [i,[x,y,z,w]] of levels.entries()){
   if(i===levels.length-1)continue
   for(let k of [-1,1]){
    let scale=(i<2?7.821:4.921)+R()*5.331
    let q=pose(x+k*(w*.517+scale*.831),y+1,z-scale*.812)
    let high=q.y+scale*(i===0?.813:.264)
    let pillar=ridge.stone(q,scale,high,(i+1)%3,yaw+.746*k,.881)
    if(pillar&&(i===0||i===2))ridge.pine(pillar,yaw+TAU*R(),1.187+R()*.457,k,true)
   }
  }
  let [X,Y,Z,W]=levels[0],q=pose(X,Y-1.147,Z-13.827)
  ridge.stone(q,16.827,q.y,3,yaw-.51,1.114)
  return pose
 }
 // The peaks here stand on a valley floor over a hundred metres below
 // the deck. Use a broad foot below the mist and a separate upper scarp.
 o.buttress=(p,r,h,type,angle,depth=.83,tree=0)=>{
  if(!o.clear.rim(p,r*Math.max(1,depth)*1.534))return
  let floor=Math.min(h-7.74,terrain.at(p.x,p.z)-13)
  let shoulder=Math.max(floor,h-8.271*r)
  if(shoulder>floor+.013){
   at('jianCliff3',{...p,y:floor},angle,r*1.041,shoulder-floor+r*2.018,r*depth*1.042)
  }
  at('jianCliff'+type,{...p,y:shoulder},angle,r,h-shoulder,r*depth)
  let q={...p,y:h}
  if(tree)ridge.pine(q,angle-.889,tree,1,true)
  return q
 }
 const bend=stream(3682,-29.44,-5.6,0,1.187,[
  [-1.54,69.217,-13.582,5.281],[1.618,59.281,-9.432,9.421],[.611,46.181,-7.624,14.197],
  [-.826,16.655,-3.221,10.573],[1.051,10.794,.652,13.141],[.057,4.044,6.73,17.665],
  [-2.361,-1.341,12.548,13.331],[-3.571,-69.814,18.691,10.653],[-5.31,-150.7,22.25,11.9]
 ],.915)
 for(let [x,y,z,w] of [[-23,53,-17,13],[-16,43,-10,14],[18,81,-17,17],[14,37,-9,9.557],[17,12,2,9.342],[22,-23,12,7.342],[-11,2,4,4.214]]){
  let p=bend(x,y,z),q=ridge.stone(p,w,p.y,2,.762,.946)
  if(y>26&&q)ridge.pine(q,TAU*R(),1.534,1,true)
 }
 for(let [x,y,z,w,i,r,d,m] of [
  [-16,54,-7,10.84,2,-2,.813,1.29],[-21,69,-18,12.963,0,-2.41,.924,1.63],[-13,33,-3,8.764,3,-1.07,.73],
  [-19,33,-1,9.14,0,-2.272,.593,1.56],[-11,12,3.4,5.873,2,-1.48,.893,1.28],
  [11.7,54,-9,8.479,2,.651,.781],[14,79,-18,11.651,0,.781,.891,1.462],
  [26,62,-20,13.24,1,1.028,.714,1.443],[14.98,13,2,7.341,3,.061,.981,1.28],
  [11.346,29,-1,7.14,0,.367,.883],[2.88,69,-26,18.341,3,-1.415,.63,1.716],
  [-12,78,-43,25.84,1,-1.946,.881,2.464],[28,89,-46,29.48,2,.875,.692,2.041],
  [-47,43,-31,26.42,1,-1.287,.866,1.478],[48,52,-23,20.61,1,.983,.62],
  [12,-1,7,5.043,3,.877,.712],[-12,-8,8,6.71,2,-2.617,.863]
 ]){
  let p=bend(x,y,z)
  o.buttress(p,w,p.y,i,r,d,m)
 }
 return stream
}
function sinBank(d){return Math.sin(d*.827)+.72*Math.sin(d*2.131)}
