// 机关图案印在路面上，随着纵坡和弯道采样。纵向 v=1 对应毛笔画的上缘。
import * as T from 'three'
import {PI,TAU,canvas,texture,basic,surface} from '../util.js'
import {clamp,mix,rng,smooth} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
const {cos,sin,min,max,abs}=Math
export const gilt='#ffce6e',cream='#fff7c2',umber='#5e3627',cinna='#c23e1b',cobalt='#21544f',pitch='#111e20',sea='#81eaca'
export function leaf(draw,w=512,h=w,scale=1){
 const g=canvas(w*scale,h*scale)
 g.scale(scale,scale)
 draw(g,w,h)
 return texture(g.canvas,false,8)
}
export function groundInk(map,opacity=1){
 return basic(0xffffff,{map,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3,transparent:true,depthWrite:false,opacity})
}
export function path(o,map,s,x,w,d,h=.043,route=0,depth=0){
 const fn=(f,t)=>typeof f==='number'?f:f(t)
 let m=map.isMaterial?map:groundInk(map)
 const sheet=surface(o.scene,m,4,Math.max(7,Math.ceil(d*.924)),(u,v)=>{
  let p=o.t.sample(s+d*(v-.5),fn(x,v)+(u-.5)*fn(w,v),fn(h,v),{},route)
  return [p.x,p.y,p.z]
 })
 sheet.renderOrder=depth-19
 return sheet
}
// A feather drifting along a lane. The two thin fibres intentionally leave the tip bare.
export function flightMark(c=gilt,ink=cream,wide=1){
 return leaf((g,w,h)=>{
  g.translate(128,0)
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   pen(g,[[7,67,1],[35,117,38],[67,154,41*wide],[114,159,.45]],pitch,33,14,.64)
   pen(g,[[2,42,1],[28,100,27],[71,141,32*wide],[112,153,.5]],c,86,16,1)
   pen(g,[[3,36,1],[31,93,13],[76,132,10],[115,145,.5]],ink,42,8,1)
   pen(g,[[2,102,1],[30,166,11],[56,186,.2]],c,107,6,.96)
   pen(g,[[2,165,.6],[14,214,5],[46,248,.1]],c,102,4,.72)
   g.restore()
  }
  pen(g,[[0,13,.5],[0,89,29],[0,148,.1]],ink,31,14,1)
 },256,256)
}
export function press(g,a,ink=cream,R=37,f=1){
 pen(g,a.map(([x,y,w])=>[x,y,w+7*f]),pitch,R,11,.87)
 pen(g,a,ink,R+54,10,1)
}
// A shallow cloud scroll.
export function ruyi(g,x,y,s,c=gilt,angle=0){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s)
 pen(g,[[-79,18,0],[-26,-9,10],[-31,-26,8],[-20,-38,8],[-8,-33,7],[1,-48,12],[24,-53,12],[39,-35,11],[35,-15,6],[17,-13,4],[18,-26,5],[26,-24,.13]],c,133,8,1)
 pen(g,[[35,-11,0],[49,-27,8],[61,-24,12],[61,-7,8],[21,2,6],[-1,30,5],[-22,38,.14]],c,157,6)
 g.restore()
}
export function woodskin(g,w,h,n,seed,colors=['#713b20','#954d24','#7e4024','#914e21']){
 let R=rng(seed),b=h/n
 g.fillStyle='#421e15';g.fillRect(0,0,w,h)
 for(let j=0;j<n;j++){
  let y=b*j
  g.fillStyle=colors[Math.floor(R()*colors.length)];g.fillRect(0,y+1.3,w,b-2.9)
  g.fillStyle='#ffdf8999';g.fillRect(0,y+2.6,w,1.74)
  g.fillStyle='#241613a8';g.fillRect(0,y+b-3.276,w,2.23)
  for(let i=0;i<78;i++){
   let x=w*R(),u=y+b*R(),d=w*(.21+.91*R())
   g.globalAlpha=.061+.173*R()
   pen(g,[[x-.5*d,u,.01],[x-.13*d,u+R()*2,.36+3.2*R()],[x+.16*d,u-1+2*R(),1*R()],[x+.5*d,u,.01]],R()<.48?cream:'#2a1813',74,0,.9,16)
  }
  g.globalAlpha=1
  for(let x of [31,w-31]){
   spot(g,x,y+.5*b,7.1,'#251b15',0,1)
   spot(g,x-.7,y+.5*b-.6,5.2,'#c58139',0,1)
   spot(g,x-1.8,y+.5*b-2.1,3.2,gilt,-.417,.563)
  }
 }
}
// White droplets and larger rice flakes form the wake. A fixed batch avoids
// new geometries each crossing and keeps the view clear above bonnet height.
export function wake(o,shade=cream,n=68){
 const geom=new T.PlaneGeometry(1,1)
 const glow=leaf(g=>{
  spot(g,33,32,30,'#ffffff3a',0,.438)
  pen(g,[[0,34,.73],[22,31,14],[43,33,21],[62,31,.59]],'#ffffff',195,5,.98)
 },64)
 const ink=groundInk(glow)
 ink.color.set(shade);ink.fog=false
 const drops=new T.InstancedMesh(geom,ink,n),obj=new T.Object3D(),R=rng(95127)
 o.scene.add(drops);drops.frustumCulled=false;drops.visible=false;drops.renderOrder=2
 const set=Array.from({length:n},(_,i)=>[i%2?1:-1,.91+1.625*R(),R(),R(),R(),R()]),p={}
 return (r,d,amount=1,a=r.me)=>{
  drops.visible=d>=0&&d<.794&&amount>.004
  if(!drops.visible)return
  let j=0
  for(let [k,x,l,h,v,z] of set){
   let e=(d-.21*l)/(.365+.219*h)
   if(e<0||e>1)continue
   o.t.sample(a.s+1.873+z*6.041-e*(4.667+5.102*z),a.x+k*(1.106+.354*z+x*e),a.h+.071+4*e*(1-e)*(.474+1.564*v)*amount,p,a.route)
   obj.position.set(p.x,p.y,p.z)
   obj.rotation.set(z*.51,-p.heading,k*(1.424-2.683*e),'YXZ')
   obj.scale.set((.089+.485*l)*amount,(.061+.124*v)*(1-.733*e)*amount,1)
   obj.updateMatrix()
   drops.setMatrixAt(j++,obj.matrix)
  }
  drops.count=j;drops.instanceMatrix.needsUpdate=true
 }
}

