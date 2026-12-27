import * as T from 'three'
import {TAU,PI,surface,basic} from '../util.js'
import {stalls,swivel,folding} from '../fans.js'
import {rng,mix,clamp,smooth,mod} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {skin} from '../craft.js'
import {silk} from './fanPainting.js'
import {leaf,path,groundInk,gilt,cream,pitch,sea,press,wake} from './inkmarks.js'
import {buildPart} from './movingPart.js'
import {beam,chain,jewel,carved} from './toolkit.js'
const {max,min,sin,cos,abs,atan,sign}=Math
const bronze='#c78b37',roof='#275257',umber='#542e24',red='#b7381a'
function anchor(b){
 b.pole(0,0,-.71,1.223,.653,roof,.522,10,skin.wood)
 b.pole(0,0,.426,5.561,.227,red,.192,12,skin.wood)
 for(let y of [.491,.913,1.419,3.731,5.232,5.39,5.803])b.pole(0,0,y,.103,.281,bronze,.274,10)
 for(let k of [-1,1]){
  beam(b,[0,.341,0],[0,.341,k*.81],.263,umber,.219,8)
  jewel(b,0,.341,k*.816,.304,.296,.1,gilt,10,6)
  for(let j=0;j<3;j++){
   let d=j*.34
   carved(b,[[0,5.761-d,0],[k*.441,5.914-d*.84,0],[k*.886,6.19-.541*d,0],[k*.858,6.57-.341*d,0],[k*.731,6.627-.391*d,0],[k*.671,6.39-.39*d,0]],j===1?roof:bronze,.059,5,2)
  }
 }
 b.pole(0,0,5.89,.887,.1,umber,.077)
 jewel(b,0,6.367,0,.244,.282,.244,red)
 jewel(b,0,6.856,0,.114,.116,.116,gilt)
}
function medallion(g){
 g.translate(216,216)
 for(let j=0;j<8;j++){
  g.save()
  g.rotate(j*TAU/8)
  pen(g,[[6,-5,8],[19,-54,26],[6,-110,55],[0,-161,1]],'#9f3924',784+j)
  pen(g,[[6,-16,1],[4,-64,41],[0,-108,41],[-6,-133,2]],gilt,639+j)
  pen(g,[[0,-23,1],[4,-77,13],[0,-133,3]],cream,43+j)
  g.restore()
 }
 spot(g,0,0,34,cream,0,1)
 arcPen(g,0,0,174,.31,TAU+.31,gilt,16);arcPen(g,0,0,181,1,TAU+1,cream,5)
}
function fan(o,f,i,k,map,pole){
 let p=o.t.sample(f.s),edge=(p.width+.129)*k
 let root=new T.Group(),truss=new T.Group()
 root.position.set(p.x,p.y,p.z);root.rotation.y=-p.heading
 o.scene.add(root)
 truss.matrixAutoUpdate=false
 // Following the bank through a shear keeps the folded lower rib on the ground.
 truss.matrix.set(1,0,0,0,p.bank,1,-p.pitch,0,0,0,1,0,0,0,0,1)
 root.add(truss)
 let g=new T.Group();truss.add(g);g.position.set(edge,.132,0)
 let m=basic(0xffffff,{map,vertexColors:true,side:T.DoubleSide,transparent:true,forceSinglePass:true})
 let ribs=basic('#e4b665',{side:T.DoubleSide,transparent:true,forceSinglePass:true})
 // Fabric is a pleated radial net. Inner and outer folds run to one pin.
 const folds=38,R=5.46
 const point=(u,v,z=0)=>{
  const j=Math.round(u*folds),theta=PI*.5*u
  const rad=.062+.926*v
  return [rad*sin(theta),rad*R*cos(theta),z+rad*(j%2?.227:-.211)]
 }
 let face=surface(g,m,folds,9,point,false,(u,v)=>[.992*(.06+.925*v)*sin(PI*.5*u),.992*(.06+.925*v)*cos(PI*.5*u)])
 const tone=[]
 for(let v=0;v<=9;v++)for(let j=0;j<=folds;j++){
  let value=j%2?1.253:.663
  tone.push(value,value,value*(j%2?1.018:.927))
 }
 face.geometry.setAttribute('color',new T.Float32BufferAttribute(tone,3))
 face.renderOrder=1
 // Dark bamboo ribs behind the paper, then gilt tips and the fan outline.
 const P=[],Q=[],colors=[]
 function stroke(a,b,w,c){
  const base=P.length/3
  let [x,y,z]=a,[i,j,k]=b
  let d=Math.hypot((i-x)*6,j-y)||1,dx=w*(y-j)/(6*d),dy=w*(i-x)*6/d
  P.push(x-dx,y-dy,z,x+dx,y+dy,z,i+dx,j+dy,k,i-dx,j-dy,k)
  Q.push(base,base+1,base+2,base,base+2,base+3)
  for(let j=0;j<4;j++)colors.push(...new T.Color(c).toArray())
 }
 for(let j=0;j<=folds;j++){
  let u=j/folds
  if(j%2){
   stroke(point(u,0,.034),point(u,.286,.034),.053,bronze)
   stroke(point(u,.286,.021),point(u,1,.021),.013,'#d28252')
  }else if(j===folds||!j){
   stroke(point(u,0,.458),point(u,1,.462),.062,umber)
   stroke(point(u,.016,.493),point(u,.989,.493),.021,gilt)
  }
  if(j>0)stroke(point(u,1,.043),point((j-1)/folds,1,.043),.037,bronze)
 }
 let shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(P,3))
 shape.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 shape.setIndex(Q);ribs.vertexColors=true;ribs.color.set('#ffffff')
 const frame=new T.Mesh(shape,ribs);frame.renderOrder=2;g.add(frame)
 if(k>0||i===0){
  let q=o.t.sample(f.s,k*((k>0?p.rightEdge:p.left)+.932))
  o.at(pole,q,-q.heading)
 }
 const dark=groundInk(leaf(g=>{
  g.fillStyle='#78331866';g.fillRect(0,18,255,222)
  for(let i=0;i<4;i++){
   g.fillStyle=i%2?'#c69451':'#563624'
   g.fillRect(0,6+i*6,256,4);g.fillRect(0,224+i*6,256,4)
  }
  for(let i=0;i<8;i++){
   g.save();g.translate(15+i*32,129);g.scale(1,3.4);g.rotate(PI*.25)
   g.strokeStyle=cream;g.lineWidth=2.4;g.strokeRect(-7,-7,14,14);g.restore()
  }
 },256))
 let floor=surface(g,dark,1,1,(u,v)=>[u,-.056,.611-1.52*v])
 floor.renderOrder=-5
 return r=>{
  let desired=swivel(r.works,o.t,f,i,r.t,k)
  const width=desired-edge
  g.scale.x=width/.988
  let s=mod(r.me.s,o.t.L),dx=k*(r.me.x-desired)
  let a=smooth(f.s-s,-4.6,6.98)+smooth(s-f.s,9.4,16.1)
  const fade=1-(1-a)*smooth(dx,-1.81,.865)
  m.opacity=ribs.opacity=.063+.937*fade
  g.visible=abs(s-f.s)<380
 }
}

function bloom(o,f,i,img){
 let p=o.t.sample(f.s)
 const arms=[0,1,2].map((j)=>{
  const s=f.s-[.23,15.67,30.07][j]
  const q=o.t.sample(s),size=j===0?4.199:3.469
  let petal=path(o,img,s,0,size,j===0?10.131:9.781,.054)
  return (r,near)=>{
   petal.visible=near
   if(!near)return
   const x=folding(f,r.t+.241*j)
   petal.position.set(x*q.right,x*q.bank,x*q.sin)
   petal.material.opacity=j===0?.988:(.754+.188*cos(7.112*r.t+j*2.61))
  }
 })
 return r=>{
  let near=abs(mod(r.me.s,o.t.L)-f.s)<241
  for(let fn of arms)fn(r,near)
 }
}
export function fanFestival(o){
 let pole=buildPart(o,'silkPin',anchor)
 const tokens=leaf(medallion,432)
 const tick=[]
 for(let [i,f] of stalls.entries()){
  let map=silk(i)
  for(let k of [-1,1])tick.push(fan(o,f,i,k,map,pole))
  tick.push(bloom(o,f,i,tokens))
 }
 let paper=wake(o,'#edac74',48),gold=wake(o,'#fff2a1',74)
 return r=>{
  for(let fn of tick)fn(r)
  const a=r.me.roadArt?.signal,d=a?.key==='silkFan'?r.t-a.t:21
  paper(r,a?.stage==='touch'?d:21,.854)
  gold(r,a?.stage==='touch'?21:d,a?.stage===3?1.013:.69)
 }
}
