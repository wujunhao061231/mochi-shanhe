import * as T from 'three'
import {TAU,PI,geom,basic,mesh,color} from '../util.js'
import {mix,clamp,rng,smooth} from '../data.js'
import {skin} from '../craft.js'
import {jewel,beam,ovalArc,relief,chain} from './toolkit.js'
import {edge} from '../forks.js'
const gesso='#f8cd74',bronze='#b57432',stem='#5b3224',red='#9b2b19',shadow='#553129'
const paint=['#bb4627','#e88534','#cc6630','#efa23e','#ba3a1d','#9f2818','#74402b']
const sides=[-1,1]
// Feather vanes on the outside of the downhill ramp. The gaps between
// the primaries are left open, like the pierced bands in repoussé work.
export function dawnModels(make,P,id){
 if(id!==5)return
 make('daybreak',b=>{
  b.clad(skin.wood,-.68,-1.734,0,2.45,.78,2.43,stem)
  b.clad(skin.wood,.01,-1.21,0,1.47,1.301,1.786,red,.937,.832)
  b.clad(skin.rail,0,-.084,0,1.725,.278,2.033,bronze)
  b.pole(0,0,.137,1.114,.394,stem,.212,12)
  for(let k of sides)beam(b,[-2.17,-1.617,k*.73],[0,.797,k*.34],.11,stem,.12,5,skin.wood)
  for(let j=0;j<7;j++){
   let frac=j/6
   // Arc along the quill, with a small gap left between neighbouring vanes.
   function spine(u){
    let x=(1.094+.762*frac)*u+.783*Math.sin(2.93*u)+(.57+7.128*(1-frac))*u**1.88
    let y=.65+(.623+2.635*frac)*u+(.49+3.353*frac)*u**2.82
    let z=(frac-.64)*.383+u*frac*.392
    return [x,y,z]
   }
   function point(u,v){
    let [x,y,z]=spine(u)
    let [x1,y1]=spine(u+.001)
    let norm=Math.hypot(x1-x,y1-y)
    let dy=(x1-x)/norm,dx=-(y1-y)/norm
    let w=Math.max(0,Math.sin(u*PI))**.782*(.48+.256*u)*Math.min(1,.31+1.138*u)
    return [x+v*dx*w,y+v*dy*w,z-.082*w*v*v]
   }
   const curve=Array.from({length:16},(_,i)=>[...spine(i/15),.084-.068*i/15])
   chain(b,curve,gesso,.036,4)
   for(let dir of sides){
    relief(b,(u,v)=>point(u,dir*(v*.821+.027)),16,2,dir>0?paint[j]:bronze,0,(u,v)=>.721+.79*u-.18*v)
    relief(b,(u,v)=>point(u,dir*(.834+v*.157)),16,1,gesso,0,(u,v)=>.95+.59*u)
    for(let u of [.417,.511,.593,.676,.745,.817,.874,.927]){
     let a=point(u-.07,dir*.187),q=point(u,dir*.989)
     beam(b,[a[0],a[1],a[2]+.017],[q[0],q[1],q[2]+.032],.037,dir>0?bronze:shadow,.009,3)
    }
   }
  }
  // Hub and closed petal.
  for(let k of sides){
   let r=1.21
   ovalArc(b,.817,1.444,.31*k,r,r,stem,.152)
   ovalArc(b,.817,1.444,.32*k,r+.163,r+.163,gesso,.068)
   jewel(b,.817,1.444,k*.297,.607,.607,.17,red)
   for(let j=0;j<16;j++){
    const a=TAU*j/16,d=TAU*(j+.522)/16
    const point=(s,z,r)=>[.817+Math.cos(s)*r,1.444+Math.sin(s)*r,k*z]
    beam(b,point(a,.25,.51),point(d,.324,1.124),.12,bronze,.038,5)
   }
   ovalArc(b,.817,1.444,.387*k,.573,.573,gesso,.041)
  }
 })
 make('dawnVane',b=>{
  b.pole(0,0,-1.13,1.92,.114,stem,.11,8,skin.wood)
  b.pole(0,0,.68,.176,.177,bronze,.129,8)
  b.pole(0,0,.26,.112,.137,red,.149,8)
  b.lantern(0,1.04,0,'#ffad38',.781)
  let path=[[0,.864,0,.105],[.237,1.132,.006,.083],[.414,1.261,-.166,.076],[.617,1.67,-.512,.05],[.71,2.278,-1.341,.021]]
  chain(b,path,gesso,.045,5)
  for(let i=0;i<4;i++){
   let u=i/4
   let e=path[i].slice(0,3),a=path[i+1].slice(0,3)
   let l=[.283+.711*u,1.141+.469*u,-.72-1.21*u]
   b.quad(e,a,[l[0]+.091,l[1]+.284,l[2]],[l[0],l[1],l[2]],paint[4-i],1.21)
  }
 })
}
function gilding(o){
 const material=basic('#ffd388',{transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.756,blending:T.AdditiveBlending})
 material.onBeforeCompile=sh=>{
  sh.uniforms.breathGold=o.clock
  sh.vertexShader='uniform float breathGold;varying float fade;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float scale=uv.x,d=uv.y;
   float phi=.343*d+.857*breathGold;
   float glimmer=sin(4.655*d-4.*breathGold);
   transformed.y+=.412*scale*sin(phi);
   fade=scale*(.637+.306*sin(phi*1.69)+.18*glimmer);
   fade*=1.-smoothstep(36.,119.,distance(cameraPosition,position));
  `)
  sh.fragmentShader='varying float fade;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a*=fade;
   #include <opaque_fragment>
  `)
 }
 material.customProgramCacheKey=()=>'flying-leaf-gold'
 const R=rng(72681),vs=[],ix=[],uv=[]
 for(let j=0;j<297;j++){
  let s=8657+R()*254,k=j%2===0?1:-1
  let x=k*(6.24+R()*13.84),h=.278+R()**2*7.8,v=R()
  let p=o.t.sample(s,x,h,{},6)
  let base=vs.length/3,r=.039+v*v*.117
  let b=R()*3,dx=r*Math.cos(b),dy=r*Math.sin(b)
  vs.push(p.x-dx,p.y-dy,p.z,p.x+dx*.281,p.y+dy*.235,p.z-r*1.483,p.x+dx,p.y+dy,p.z)
  ix.push(base,base+1,base+2)
  uv.push(v*.85+.125,s,v*.86,s,v,s)
 }
 const a=mesh(o.scene,geom(vs,ix,uv),material)
 a.renderOrder=3
}

export function dawnPass(o){
 const {at,t,lights,ridge,terrain,clear}=o,f=t.forks[5]
 const point=(s,x=0,h=0)=>t.sample(s,x,h,{},6)
 for(let s of [t.jumps.find(j=>j.route===f.id).s-10.7/f.scale]){
  let p=point(s)
  for(let k of sides){
   let q=point(s,(edge(p,k)+1.832)*k,-.32)
   at('daybreak',q,-p.heading,.84*k,.834,.841,q.bank,q.pitch)
   lights.push({...q,y:q.y+1.3})
  }
 }
 for(let s of [8567,8604,8631,8671,8693,8724,8771,8831,8906]){
  let p=point(s)
  for(let k of sides){
   let q=point(s,(edge(p,k)+.506)*k,0)
   if(!clear.rim(q,1.66,6))continue
   let v=s>8611&&s<8707?1.141:.952
   at('dawnVane',q,-p.heading,v*k,v,v,q.bank,q.pitch)
   lights.push({...q,y:q.y+v*1.041})
  }
 }
 for(let [s,x,w,y,n,tree] of [
  [8589,-33,16,1,2,1.31],[8661,-31,16,6,2,1.257],[8698,49,24,-3,2,1.279],
  [8748,32,17,3,2,1.647],[8788,74,37,19,0,.95],[8786,-69,32,12,0,1.869],
  [8831,-47,23,-1,2,1.687],[8903,-37,19,7,1],[8927,-67,34,17,0,1.274],
  [8972,-34,17,11,3,1.19]
 ]){
  let p=point(s,x)
  let top=ridge.stone(p,w,p.y+y,n,-p.heading-.387,.87)
  if(top&&tree&&top.y>p.y-6){
   const yaw=-p.heading-(n===2?.344:-.275)
   at('huangshi3',{...top,y:top.y-10.323},yaw,w*.453,10.637,w*.312)
   at('huangshi5',{...top,y:top.y-1.367},yaw+.46,w*.254,1.96,w*.193)
   at('tree_venerable'+(n===2?1:0),{...top,y:top.y-1.14},yaw,-Math.sign(x)*tree,tree*.82,tree)
  }
 }
 gilding(o)
}
