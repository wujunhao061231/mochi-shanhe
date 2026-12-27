// 彩楼下的两幅地画。横挑金线起笔，双白卷云收笔，循迹区只占部分铺面。
import * as T from 'three'
import {fair} from '../paths/horseShadow.js'
import {PI,TAU} from '../util.js'
import {leaf,path,press,ruyi,groundInk} from './inkmarks.js'
import {pen,arcPen,spot} from '../wash/nib.js'
import {clamp,mix,rng,smooth} from '../data.js'
const {sin,cos,max,min,abs}=Math
const sun='#fff3af',pearl='#fffceb',ink='#301d20',red='#c83314',dye='#8c1716',jade='#14423f',gold='#ffbd46',tinsel='#fff099'
const both=[-1,1]
function knot(g,x,y,s,warm){
 g.save();g.translate(x,y);g.scale(s,s)
 let z=warm?gold:pearl
 for(let r of [48,39,34]){
  g.beginPath();g.arc(0,0,r,0,TAU)
  g.fillStyle=r===48?ink:r===39?z:warm?dye:jade;g.fill()
 }
 for(let j=0;j<8;j++){
  g.rotate(PI/4);spot(g,0,-18,13,z,PI/2,.34)
 }
 spot(g,0,0,7,sun,0,1)
 g.restore()
}
function bridle(g,w,h){
 let R=rng(557)
 g.save();g.translate(w*.5,h*.51)
 const n=[[-511,11,.36],[-360,3,29],[-80,-1,56],[169,4,62],[398,11,44],[507,7,.14]]
 press(g,n,dye,194,3)
 for(let y of [-21,-5,17]){
  pen(g,n.map(([x,h,r])=>[x,h+y+.004*x,r*(y<0?.238:.18)]),y===-5?pearl:gold,43-y,6,.953)
 }
 for(let k of both){
  g.save();g.scale(k,1)
  for(let j=1;j<4;j++)knot(g,j*109,-.541*j,.448+.11*j,true)
  ruyi(g,382,-33,1.17,gold,-.356)
  ruyi(g,367,-39,1.029,sun,-.366)
  g.restore()
 }
 for(let i=0;i<131;i++)spot(g,968*R()-481,R()*84-41,.212+R()*2.816,sun)
 knot(g,0,0,1.361,true)
 g.restore()
}
function unwind(g,w,h){
 g.save();g.translate(w*.5,h*.548)
 for(let k of both){
  g.save();g.scale(k,1)
  for(let j of [-1,1]){
   let y=44*j
   let pts=[[12,y+62,.1],[162,y+54,17],[284,y+16,36],[399,y-54,28],[488,y-121,.067]]
   press(g,pts,j<0?gold:pearl,689+j,2.23)
   pen(g,pts.map(([x,y,w])=>[x,y-7,w*.513]),j>0?sun:pearl,329,7,.93)
  }
  ruyi(g,299,-84,1.13,ink,-.447);ruyi(g,295,-86,1.09,sun,-.447)
  g.restore()
 }
 knot(g,0,48,1.119,false)
 g.restore()
}
function pathInk(g,w,h){
 const R=rng(77456)
 g.translate(w*.5,0)
 for(let i=0;i<161;i++){
  let j=i/160,k=i%2?1:-1
  const y=h*j,f=sin(PI*j),x=k*R()*91
  spot(g,x,y,R()*7.418*f,i%3?gold:sun,PI*.5,.21+R()*.482)
 }
 for(let j=-1;j<=1;j++){
  let a=Array.from({length:21},(_,i)=>{
   const f=i/20
   return [21*cos(TAU*f-.126)+j*(40+33*sin(f*9.61)),f*h,.24+(j?7:31)*sin(PI*f)**.62]
  })
  pen(g,a.map(([x,y,w])=>[x,y,w*2.28]),j?red:dye,8142+j,8,.84,6)
  pen(g,a,j?sun:gold,1617+j,8,.916,4)
 }
 // 一缕御风。边缘用成对的鬃尾笔，留白处看得到石板缝。
 for(let k of both){
  for(let j=0;j<3;j++){
   g.save();g.translate(0,332+j*628+96*k);g.scale(k*.925,.881)
   ruyi(g,37,0,1.023,sun,-1.618)
   g.restore()
  }
 }
}
function foot(g){
 g.translate(128,119)
 for(let i=0;i<3;i++){
  let r=83-i*7
  arcPen(g,0,0,r,.038*PI,1.003*PI,gold,5.932,.876)
 }
 for(let k of both){
  pen(g,[[k*83,13,12],[k*78,-22,21],[k*61,-68,15],[k*44,-88,.092]],sun,629,7,.951)
  spot(g,k*59,43,8.81,ink,PI*.47,.451)
 }
}
export function inkRoad(o){
 const start=path(o,leaf(bridle,1024,256),fair.mark,4.21,16.943,9.738,.053,0,6)
 const end=path(o,leaf(unwind,1024,416),1994,-10.34,15.93,10.472,.057,0,7)
 start.material.fog=end.material.fog=false
 const pigment=groundInk(leaf(pathInk,256,2048),.614)
 const x=t=>mix(6.11,-11.533,.473*t+.527*t*t)
 path(o,pigment,1962.77,t=>x(t),t=>4.639+.713*sin(t*PI),59.391,.052,0,5)
 const imprint=leaf(foot,256,256)
 let row=Array.from({length:8},(_,i)=>{
  const s=1936+i*7.367,u=(s-1933)/59.391
  const m=path(o,imprint,s,x(u)+(i%2?-.846:.787),1.566,2.936,.06,0,6)
  return {s,m}
 })
 return (r,s,fx)=>{
  const b=r.me.roadArt?.lamp
  if(s<1490||s>2240)return
  const k=fx?smooth(b?.maxTail||0,1.5,13):0
  for(let [j,e] of row.entries()){
   const t=s-e.s+(b?.lit?41:10)
   e.m.material.opacity=fx?.112+(.68+.21*k)*smooth(t,-24,0)*(1-smooth(t,21,83)):.394
  }
  pigment.opacity=.526+k*.268
  pigment.color.setRGB(1+.421*k,.97+.217*k,.897-.413*k)
  end.material.color.setRGB(1+k*.41,1+k*.382,.986-.164*k)
 }
}
