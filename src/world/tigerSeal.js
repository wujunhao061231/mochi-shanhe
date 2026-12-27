// 剑门木栈。左踏虎符，绞车抬起右栈。机关高度和横坡完全使用行车采样。
import * as T from 'three'
import {foot,plank,latchHold} from '../roadGames.js'
import {flank,apron} from '../leaps.js'
import {PI,TAU,surface,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {mix,mod,smooth,clamp} from '../data.js'
import {spot,pen,arcPen} from '../wash/nib.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,carved,relief,chain,jewel,ovalArc} from './toolkit.js'
import {gilt,cream,pitch,cinna,cobalt,sea,leaf,groundInk,path,flightMark,press,woodskin,ruyi,wake} from './inkmarks.js'
const {sin,cos,abs,min,max}=Math
const both=[-1,1],sun='#ecb65c',jade='#276560',soot='#342321',old='#633424',red='#a43723',fir='#9b5230'

function tiger(g,x,y,k){
 g.save();g.translate(x,y);g.scale(k,k)
 for(let j of both){
  g.save();g.scale(j,1)
  pen(g,[[0,-98,4],[67,-72,53],[85,-13,59],[72,56,44],[0,107,2]],pitch,85,12,.864)
  pen(g,[[5,-84,.6],[51,-75,16],[92,-103,21],[98,-63,13],[75,-37,.8]],gilt,33,7,1)
  pen(g,[[80,-42,.7],[82,-78,16],[61,-56,.3]],cinna,89,12,.98)
  pen(g,[[123,-37,1],[101,-21,17],[104,28,23],[57,73,1]],gilt,137,15,1)
  pen(g,[[133,0,.8],[104,55,14],[59,79,.75]],gilt,119,11,1)
  pen(g,[[127,54,.8],[70,83,8],[39,111,11],[12,98,.34]],cream,77,11,.893)
  pen(g,[[7,24,.41],[28,1,17],[52,-15,14],[71,-31,15],[53,-32,9],[45,-22,.3]],cream,107,12,1)
  pen(g,[[32,23,1],[57,2,22],[91,-13,.5]],gilt,429,14,1)
  spot(g,56,9,8.98,cream,-.6,.834);spot(g,56,9,4.1,pitch,1.68,.662)
  pen(g,[[31,36,1],[66,20,8],[78,24,6],[57,38,.6]],cream,119)
  pen(g,[[0,61,8],[23,49,13],[42,56,9],[24,74,3]],gilt,73,9,1)
  pen(g,[[42,60,.6],[36,84,13],[23,95,.2]],cream,63,11,1)
  pen(g,[[3,73,.6],[11,87,9],[22,77,.1]],cinna,84,11)
  g.restore()
 }
 for(let [x,y] of [[37,-79],[26,-57],[39,-34]]){
  pen(g,[[-x-3,y+4,1],[-.424*x,y-2,12],[.716*x,y-1,9],[x,y-5,.6]],gilt,52)
 }
 pen(g,[[-7,-90,.5],[0,-70,14],[-2,-30,11],[1,-4,.3]],cream,70)
 pen(g,[[-23,29,1],[-14,32,13],[4,44,21],[21,29,.7]],gilt,99)
 g.restore()
}
function tally(g,w,h){
 woodskin(g,w,h,12,196,['#623527','#64311f','#7e4024','#75321a'])
 g.fillStyle='#162724c3';g.fillRect(18,16,w-36,h-32)
 for(let i of [6,20,39,54]){
  g.strokeStyle=i>37?'#e9bd77':'#ffd383'
  g.lineWidth=i===20?12:3;g.strokeRect(i,i,w-i*2,h-i*2)
 }
 for(let i=0;i<4;i++){
  g.save();g.translate(w*.5,h*.5);g.rotate(PI*i*.5)
  arcPen(g,0,0,194,-.75,.72,gilt,18)
  arcPen(g,0,0,178,-.66,.62,cream,4.31)
  g.translate(172,0)
  g.fillStyle=gilt;g.rotate(PI*.25);g.fillRect(-12,-12,24,24)
  g.fillStyle=cinna;g.fillRect(-8,-8,16,16)
  g.restore()
 }
 for(let k of both){
  g.save();g.translate(256,256);g.scale(k,1)
  for(let u of both){
   g.save();g.scale(1,u)
   pen(g,[[96,192,.1],[176,177,13],[188,122,12],[172,115,9],[142,158,6],[177,160,5]],gilt)
   g.restore()
  }
  g.restore()
 }
 tiger(g,w/2,h/2,1.158)
}
function platform(g,w,h){
 woodskin(g,w,h,39,843)
 for(let k of both){
  g.save();g.translate(w*.5,0);g.scale(k,1)
  g.fillStyle='#231712';g.fillRect(140,0,78,h)
  g.fillStyle=cinna;g.fillRect(149,0,62,h)
  for(let x of [5,138,148,212,224]){
   g.fillStyle=x===5?'#f4cc6944':gilt;g.fillRect(x,0,3,h)
  }
  for(let j=0;j<8;j++){
   g.save()
   g.translate(183,123+j*120);g.rotate(-PI*.25)
   g.fillStyle=cream;g.fillRect(-14,-14,28,28)
   g.fillStyle=pitch;g.fillRect(-9,-9,18,18)
   g.restore()
  }
  for(let y of [51,191,695,842,989]){
   press(g,[[3,y-46,2],[21,y-16,34],[77,y+22,23],[133,y+41,.2]])
   pen(g,[[3,y-44,2],[28,y-18,15],[106,y+35,2]],gilt)
  }
  g.restore()
 }
 spot(g,256,432,151,'#192728d9',0,1.028)
 arcPen(g,256,432,147,-2,4.26,gilt,14)
 tiger(g,256,432,1.047)
}
function spool(b){
 let rim='#452524'
 beam(b,[0,0,-1.48],[0,0,1.16],.336,old,.28,12,skin.wood)
 for(let k of [-1,1]){
  let z=.428*k
  ovalArc(b,0,0,z,2.09,2.09,old,.194,0,TAU,36)
  ovalArc(b,0,0,z,1.84,1.84,sun,.061,0,TAU,36)
  ovalArc(b,0,0,z+.12*k,2.153,2.153,red,.098,0,TAU,36)
  beam(b,[0,0,0],[0,0,.826*k],.674,rim,.427,10)
  beam(b,[0,0,.768*k],[0,0,.86*k],.506,sun,.53,10)
  for(let j=0;j<10;j++){
   let a=TAU*j/10,x=sin(a),y=cos(a)
   beam(b,[.328*x,.328*y,z],[2.37*x,2.37*y,z],.182,j%2?fir:jade,.093,5,skin.wood)
   jewel(b,2.097*x,2.097*y,z+k*.169,.107,.105,.121,sun,6,4)
   beam(b,[2.321*x,2.321*y,0],[2.321*x,2.321*y,k*.627],.117,old,.134,6)
  }
 }
 beam(b,[0,0,-.279],[0,0,.312],1.272,old,1.255,18)
 for(let j=0;j<5;j++)ovalArc(b,0,0,-.224+j*.109,1.244,1.244,sun,.076,0,TAU,23)
 beam(b,[0,0,.88],[0,0,1.257],.257,jade,.091,7)
}
function frame(b){
 b.clad(skin.wood,0,-4.627,0,6.716,4.721,3.13,old,1.04,.92)
 b.clad(skin.lintel,0,.038,0,6.964,.513,3.425,jade)
 b.prism(0,.538,0,6.92,.083,3.496,sun)
 for(let k of both){
  b.pole(k*2.678,-.784,.64,5.17,.294,red,.243,8,skin.wood)
  beam(b,[k*2.84,.426,1.216],[k*.566,3.682,-.72],.22,fir,.211,6,skin.wood)
  b.pole(k*2.678,-.784,4.967,.157,.311,sun)
  b.pole(k*2.678,-.784,.561,.77,.351,old)
  carved(b,[[k*2.66,4.393,-.783],[k*2.898,5.159,-.783],[k*3.391,5.572,-.783],[k*3.713,5.497,-.783]],jade,.157,6,3)
  b.pole(k*3.048,.56,4.28,1.743,.041,sun)
  jewel(b,k*3.048,4.106,.56,.193,.28,.191,sun)
  b.pole(k*3.048,.56,3.193,.761,.129,red,.114)
 }
 for(let z of [-.818,.418]){
  b.prism(0,5.64,z,7.414,.336,.431,fir)
  b.clad(skin.lintel,0,5.913,z,7.728,.359,.611,red)
  b.prism(0,6.274,z,8.061,.059,.637,sun)
 }
 for(let k of both){
  const p=(j,u)=>[9.18*(j-.5),7.229-.916*(1-u*u)+.771*(j-.5)**4*16,-.427+1.468*k*(1-u)]
  relief(b,p,32,6,(j,u)=>Math.round(j*32)%2?jade:'#184740',skin.tile)
  for(let m=0;m<=23;m++){
   let j=m/23
   chain(b,Array.from({length:7},(_,i)=>p(j,i/6)),'#366c5f',.066,5)
  }
  chain(b,Array.from({length:18},(_,i)=>p(i/17,0)),old,.123,6)
  let cap=p(k*.5+.5,1)
  carved(b,[[k*3.051,7.527,-.427],cap,[k*4.933,8.589,-.427],[k*4.931,8.868,-.427],[k*4.69,8.744,-.427]],sun,.101,5,2)
 }
 b.prism(0,3.22,-1.186,5.47,.45,.891,old)
 beam(b,[0,3.57,-1.582],[0,3.57,.512],.231,old,.213,8)
}
function rollerBank(o){
 let roller=buildPart(o,'jianCoil',spool),rack=buildPart(o,'jianCoilRack',frame)
 const lines=[]
 for(let [s,k] of [[foot.s,-1],[plank.s-2.32,1]]){
  const p=o.t.sample(s,k*13.395,-.087)
  const yaw=-p.heading-k*PI*.249
  const q={x:p.x+Math.sin(yaw)*.481,y:p.y+3.57,z:p.z+Math.cos(yaw)*.481}
  o.at(rack,p,yaw)
  const rotate=articulate(o,roller,q,yaw)
  lines.push(f=>rotate(q,yaw,1,f*k*PI*2.264))
 }
 return x=>{for(let fn of lines)fn(x)}
}
export function tigerWorks(o){
 const j=plank,t=o.t,rot=rollerBank(o)
 const press=path(o,leaf(tally),foot.s,foot.x,foot.half*2.03,9.24,.049)
 let penmark=flightMark(gilt,cream),traces=[]
 const trace=Array.from({length:9},(_,i)=>{
  let s=foot.s+16+27.696*i
  let x=mix(foot.x,j.x,smooth(i,0,7))
  return path(o,penmark,s,x,4.435,12.219)
 })
 for(let i=0;i<3;i++)traces.push(path(o,penmark,foot.s-15-14*i,foot.x,5.215,14.871))
 const mat=basic(0xffffff,{map:leaf(platform,512,1024),side:T.DoubleSide})
 o.light.receive(mat,'street')
 const tilt=(u,v,h)=>{
  const p=t.sample(j.s-(1-v)*j.len,j.x+(u-.5)*j.w,.044+h)
  return [p.x,p.y,p.z]
 }
 const decks=[]
 for(let f of [0,1]){
  let m=surface(o.scene,f?basic('#4d3024',{side:T.DoubleSide}):mat,30,f?1:24,(u,v)=>tilt(u,f?1:v,j.h*apron(v)*flank(j,j.x+(u-.5)*j.w)))
  m.geometry.computeBoundingSphere();m.geometry.boundingSphere.radius+=j.h
  m.frustumCulled=true
  if(!f)o.light.cast(m)
  let pos=m.geometry.attributes.position,uv=m.geometry.attributes.uv,base=Array.from({length:uv.count},(_,i)=>tilt(uv.getX(i),f?1:uv.getY(i),0)[1])
  decks.push(q=>{
   const live={...j,h:q}
   for(let i=0;i<uv.count;i++){
    let x=j.x+(uv.getX(i)-.5)*j.w
    pos.setY(i,base[i]+q*apron(uv.getY(i))*flank(live,x))
   }
   pos.needsUpdate=true
   if(f)m.visible=q>.019
   mat.color.setRGB(1,.87+.13*q/j.h,.8+.2*q/j.h).multiplyScalar(.48+.52*q/j.h)
  })
 }
 let prev=-1
 const gold=wake(o,'#ffe489')
 return r=>{
  const a=r.me,b=r.map.jack
  if(!b)return
  const phase=smooth(b.open),elapsed=r.t-b.hit
  if(phase!==prev){rot(phase);for(let d of decks)d(phase*j.h);prev=phase}
  for(let [i,m] of trace.entries()){
   m.visible=phase>.004
   if(m.visible)m.material.opacity=phase*(.658+.342*smooth(sin(5.32*elapsed-1.67*i),-.61,1))*smooth(elapsed,.032*i,.032*i+.143)
  }
  let contact=1-smooth(elapsed,0,.695)
  press.material.color.setRGB(1+.544*contact,1+.472*contact,1+.326*contact)
  for(let i=0;i<3;i++)traces[i].material.opacity=.858+.141*sin(r.t*5.682+i*1.933)
  let act=a.roadArt?.signal
  gold(r,act?.key==='jack'?r.t-act.t:100,act?.stage==='trip'?.958:.684)
 }
}

