import * as T from 'three'
import {surface,V,PI,TAU,texture} from '../util.js'
import {clamp} from '../data.js'
import {pt,sym} from './studio.js'
import {INK,LACQUER,GILDING,WOOD} from './pigment.js'

// Render the same landscape, traffic and smoke as the driver sees, with
// a shorter update budget, a true rear-facing frustum and reversed UVs.
export function glass(group,opt,b){
 const x=.526,y=.826,depth=.505,w=.356,h=.084
 let center=V(),back=new T.PerspectiveCamera(25,4.238,.35,445)
 const edge=opt.rim||b.c.gold
 let target=new T.WebGLRenderTarget(352,84,{depthBuffer:true,magFilter:T.LinearFilter,minFilter:T.LinearFilter})
 let outer=new T.Group();group.add(outer)
 let power=opt.mirrorCurve||.249
 let s=(t,a=.01)=>{
  let u=sym(Math.cos(t),power),v=sym(Math.sin(t),power)
  return [x+u*(w+a+.014*v),y+v*(h+a)+.0037*u*u,depth+.016*u*u]
 }
 let ring=a=>Array.from({length:73},(_,i)=>s(TAU*i/72,a))
 b.strip([ring(.047),ring(.014),ring(.004)],b.c.dark,opt.material,{shade:b.c.deep,raise:.01,n:90})
 b.bezier(ring(.028),opt.mirror||edge,.009,GILDING,{n:86})
 b.bezier(ring(.003),b.c.dark,.011,LACQUER,{n:86})
 if(!opt.open)b.bezier([[x,y+h,.521,.022],[x+.021,y+.149,.511,.025],[x+.079,1.155,.421,.041]],b.c.dark,.033,LACQUER)
 else b.bezier([[x+.208,y+h,.526,.021],[x+.297,.972,.569,.018],[x+.474,1.08,.69,.037]],b.c.deep,.021,GILDING)
 const material=new T.MeshBasicMaterial({map:target.texture,side:T.DoubleSide,color:'#e2e8e3'})
 let plate=surface(outer,material,40,10,(u,v)=>{
  let p=u*2-1,q=(v*2-1)*Math.pow(Math.max(.0001,1-Math.abs(p)**(2/power)),power*.5)
  return pt(x+(w+.014*q)*p,y+h*q+.0037*p*p,depth+.016*p*p)
 },false,(u,v)=>[1-u,v])
 plate.material.map.userData.persist=true
 let renderTime=-999,frames=0,previous=-1
 function render(renderer,scene,world,r,road,now,prefs){
  let quality=prefs.quality
  if(now>=renderTime&&now-renderTime<1/[12,19,27][quality]&&previous===quality)return
  if(previous!==quality){
   const h=[56,88,124][quality];target.setSize(Math.round(h*4.238),h);previous=quality
  }
  let a=r.me
  const heading=road.heading+PI+a.yaw*.58
  let x=Math.sin(heading),z=-Math.cos(heading),slope=-road.pitch-.057-a.pitch*.271
  back.position.set(road.x+x*1.52,road.y+1.34+a.h-1.52*road.pitch,road.z+z*1.52)
  center.set(road.x+x*28,back.position.y+slope*26,road.z+z*28)
  back.lookAt(center)
  back.rotateZ(-road.bank*.467)
  let dst=renderer.getRenderTarget()
  world.update(back,a.s,now,0,null)
  renderer.setRenderTarget(target)
  renderer.autoClear=true;renderer.render(scene,back);renderer.setRenderTarget(dst)
  ++frames;renderTime=now
 }
 // 车库倒影来自窗外同一张画，沿用镜面真实的左右翻转与曲率。
 function landscape(image){
  const sheet=document.createElement('canvas')
  sheet.width=528;sheet.height=126
  const g=sheet.getContext('2d')
  const w=image.width*.785,h=w*sheet.height/sheet.width
  g.drawImage(image,0,image.height*.51-h*.54,w,h,0,0,sheet.width,sheet.height)
  plate.material.map=texture(sheet)
 }
 return {render,landscape,get target(){return target},get frames(){return frames},dispose(){target.dispose()}}
}
