// 主路与护栏共用顶点桩号。相对于桥塔的高度缓存一次，车身、轨迹和镜头
// 仍读取连续方程。不要把上一场桥面的变形当成本场的基准。
import * as T from 'three'
import {bridgeForm,towers,leftBank,rightBank} from './anlan.js'
const {abs,min,max,floor,ceil,sin,cos}=Math
export function cableSeat(t){
 let first=floor(leftBank/t.step)-2,last=ceil(rightBank/t.step)+2
 const list=[],table=Array.from({length:last-first+1},()=>({y:0,bank:0}))
 const lines=[],offset=[]
 let used=null,working=false
 function row(i,x){
  lines.push(i<first||i>last?-1:i-first)
  offset.push(x)
 }
 function sew(m){
  const p=m.geometry.attributes.position.setUsage(T.DynamicDrawUsage)
  if(p.count!==lines.length)throw Error('索桥桩号不同步 '+p.count+' / '+lines.length)
  const ids=new Int16Array(lines),x=new Float32Array(offset)
  const y=Float32Array.from(ids,(_,i)=>p.getY(i))
  list.push({p,ids,x,y})
  lines.length=offset.length=0
  if(__DEV__)m.userData.tower=true
 }
 function tick(r){
  const an=r?.works?.an
  if(!an)return
  if(an===used&&!working&&!an.active)return
  if(!used&&!an.active)return
  used=an;working=an.active
  for(let j=0;j<table.length;j++){
   const q=table[j]
   if(an.active)bridgeForm(an,(first+j)*t.step,q)
   else q.y=q.bank=0
  }
  for(const {p,ids,x,y} of list){
   const a=p.array
   for(let k=0;k<p.count;k++){
    const i=ids[k]
    if(i>=0)a[3*k+1]=y[k]+table[i].y+x[k]*table[i].bank
   }
   p.needsUpdate=true
  }
 }
 return {row,sew,tick}
}
// 从弧长分段求垂缆两端的位置。在端点间分摊伸长，木护栏承受完整的位移，
// 桥头两处承缆石不动；上方主缆只需顺着跨中荷载略微变形。
export function tieCables(){
 const patches=[]
 function hold(geo,pins,refs){
  const pos=geo.attributes.position.setUsage(T.DynamicDrawUsage)
  if(pos.count!==refs.length)throw Error('吊索端点缺失 '+pos.count+' / '+refs.length)
  let base=Float32Array.from(refs,(_,i)=>pos.getY(i))
  const a=new Int16Array(pos.count),b=new Int16Array(pos.count),f=new Float32Array(pos.count)
  refs.forEach(([u,v,m],i)=>{a[i]=u;b[i]=v;f[i]=m})
  patches.push({pos,pins,base,a,b,f})
 }
 let working=false
 function tick(r){
  const an=r.works?.an
  if(!an||!working&&!an.active)return
  working=an.active
  const q={}
  for(let {pos,pins,base,a,b,f} of patches){
   for(let m of pins){
    if(!working){m.h=0;continue}
    bridgeForm(an,m.s,q)
    m.h=(q.y+m.x*q.bank)*m.factor
   }
   let out=pos.array
   for(let i=0;i<pos.count;i++){
    const l=pins[a[i]].h,r=pins[b[i]].h
    out[i*3+1]=base[i]+l+(r-l)*f[i]
   }
   pos.needsUpdate=true
  }
 }
 return {tick,hold}
}

