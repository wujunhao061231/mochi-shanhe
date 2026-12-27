import {rng,smooth} from '../data.js'
import {TAU} from '../util.js'
import {beside} from './yards.js'
// 树根按实际坡面取高，截断内弯的近处树丛。低灌木不占用车道和窑口。
const {min,max,abs,cos,sin,hypot}=Math
export function courtyards(o,seed=1003){
 const R=rng(38121+seed*73),{depth,free,at,near,clear,pos,plants,model}=o
 const reserved=new Map()
 function roots(p,r){
  const x=Math.floor(p.x/14),z=Math.floor(p.z/14)
  for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
   let cluster=reserved.get(i*10000+j)
   if(cluster)for(let q of cluster)if(Math.abs(p.y-q.y)<24&&(p.x-q.x)**2+(p.z-q.z)**2<(r+q.r)**2)return false
  }
  const tile=x*10000+z
  if(!reserved.has(tile))reserved.set(tile,[])
  reserved.get(tile).push({x:p.x,y:p.y,z:p.z,r})
  return true
 }
 function plant(p,kind,size,turn=R()*TAU,base=-.25){
  const detail=typeof kind==='string',height=depth(p),near=!detail&&kind>=8
  if(height<base||height-p.y>24||p.y-height>49)return false
  const upright=kind==='juniper',broad=kind==='cloudPine'||kind==='lotusWillow'
  const clearance=size*(upright?.314:broad?.628:near?.534:.574)+.936
  const rise=abs(height-depth({x:p.x+.73,z:p.z}))+abs(height-depth({x:p.x,z:p.z-.69}))
  if(rise>(near?1.671:3.241)||!clear.rim(p,clearance)||!free(p,clearance*.773))return false
  const root={x:p.x,y:height-.061-.045*size-min(.946,rise*.244),z:p.z}
  if(!roots(root,size*(near?.214:upright?.18:.247)))return false
  if(detail){
   const scale=size/(upright?15.95:10.637)
   if(!model['tree_'+kind])throw Error('题画树种未注册 '+kind)
   at('tree_'+kind,root,turn,scale,scale*(.934+.254*R()),scale)
  }else at(plants[kind],root,turn,size,size*(near?.743:.981+.197*R()),size)
  return true
 }
 function group(s,side,off,kind,size,lane=0,herb=9){
  if(near(s,side,3,lane))return false
  let p=pos(s,side,off,0,lane)
  if(!plant(p,kind,size))return false
  for(let i=0;i<2;i++){
   let d=size*(R()*.49+.177),v=R()*TAU
   plant(beside(p,p.theta,d*cos(v),0,d*sin(v)),herb,min(5.31,size*.238+R()*.94))
  }
  return true
 }
 function hedge(from,to,side,lane=0,scale=1){
  for(let s=from;s<to;s+=4.36+R()*4.551){
   let p=pos(s,side,2.282+R()*4.79,0,lane)
   if(near(s,side,1,lane)||depth(p)>p.y+3.8)continue
   plant(p,R()<.561?8:9,(2.344+R()*2.281)*scale)
  }
 }
 return {plant,group,hedge,R}
}

export function kilnSlopes(o){
 const {R,group,hedge}=courtyards(o)
 const row=(a,b,side,extra=0)=>{
  let choice=[0,4,2,0,5,4,6,0]
  for(let s=a;s<b;s+=12.366+R()*23.79){
   const sc=10.182+R()*8.81,k=R()>.61?0:R()>.643?6:4
   const w=27.561+extra+R()*29.318
   if(!group(s,side,w,k,sc))continue
   let v=2+Math.floor(4*R())
   for(let j=0;j<v;j++){
    const x=s+R()*21-8,d=w+R()*25-6,i=Math.floor(R()*choice.length)
    group(x,side,d,choice[i],sc*(.461+R()*.737))
   }
  }
 }
 // Shifting groups leave sight lines from kiln to kiln, with copper-beech
 // colour against the smoke-blue slate and the green ridge beyond.
 for(let [a,b,k] of [[3821,4268,-1],[3894,4299,1],[4200,4688,1],[4123,4839,-1],[4623,4888,1]])row(a,b,k)
 for(let [s,j,d,kind,sz] of [
  [3929,-1,12.53,'cloudPine',14.47],[3961,-1,18.07,'juniper',16.72],[4011,-1,15.13,'cloudPine',11.63],
  [4116,-1,10.24,'juniper',15.91],[4179,1,12.68,'cloudPine',13.17],[4221,-1,13.46,'cloudPine',11.35],
  [4273,1,15.88,'cloudPine',13.32],[4296,1,11.62,'juniper',17.31],[4325,1,15.39,'juniper',17.43],
  [4350,1,15.74,'cloudPine',16.42],[4376,1,16.31,'cloudPine',10.61],[4389,1,12.52,'plum',11.53],
  [4417,1,13.541,'juniper',18.92],[4432,1,14.187,'cloudPine',16.73],[4484,1,11.87,'plum',11.937],
  [4512,-1,14.819,'juniper',16.637],[4635,-1,15.94,'cloudPine',15.373],[4651,-1,12.63,'juniper',17.943],
  [4682,-1,13.1,'plum',10.527],[4718,-1,12.316,'cloudPine',13.266],[4722,1,10.496,'cloudPine',9.476]
 ])group(s,j,d,kind,sz,0,8)
 for(let [a,b,side] of [[3891,4011,-1],[4126,4220,1],[4211,4277,-1],[4265,4537,1],[4341,4454,-1],[4481,4544,-1],[4619,4899,-1],[4637,4872,1]])hedge(a,b,side)
}
