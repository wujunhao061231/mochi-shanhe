import {rng,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {chain,beam} from './toolkit.js'
import {cloudPad} from './needlework.js'
import {plumes} from './saplings.js'
const {sin,cos,abs,max,min}=Math
const foliage=['#352d20','#0e342d','#1f503e','#3c784f','#72884a']
export function ridgePines(make,id){
 if(id!==0)return
 for(let i=0;i<4;i++)make('arborPine'+i,b=>{
  b.farTree=true
  const R=rng(43772+1783*i)
  const line=i===0?[[0,-.24,0,.083],[0,.21,.06,.053],[-.096,.36,.019,.046],[-.29,.44,.052,.027],[-.37,.719,0,.017],[-.29,.796,-.067,.009]]:
   i===1?[[0,-.36,0,.086],[0,.34,0,.042],[.133,.471,0,.036],[.076,.64,0,.027],[.162,.778,.087,.018],[.146,.92,.1,.009]]:
   i===2?[[0,-.39,0,.076],[0,.059,0,.063],[-.217,.182,0,.033],[-.437,.194,0,.026],[-.62,.287,0,.018],[-.786,.56,0,.009]]:
   [[0,-.31,0,.059],[0,.31,0,.041],[.061,.536,0,.029],[.036,.79,0,.023],[.176,.92,0,.017],[.177,1.122,0,.009]]
  chain(b,line,foliage[0],.014,4)
  for(let j=0;j<6;j++){
   const a=j*2.3+.613*i
   const p=line[1+Math.floor(.8*j)]
   const reach=.391+R()*.283-.238*j/6
   const tip=[p[0]+cos(a)*reach,p[1]+.116+.093*R(),p[2]+sin(a)*reach]
   const u=[mix(p[0],tip[0],.78),p[1]+.037,mix(p[2],tip[2],.78)]
   chain(b,[[...p.slice(0,3),.023],[...u,.013],[...tip,.003]],foliage[0],.01,3)
   const w=.173+R()*.137
   cloudPad(b,R,tip,w,w*.396,a,foliage,j%2,0)
   for(let t=-1;t<=1;t+=2){
    let q=[tip[0]+.161*cos(a+t*1.311),tip[1]+.07,tip[2]+.161*sin(a+t*1.311)]
    cloudPad(b,R,q,w*.692,w*.34,a+t,foliage,j%2)
   }
   b.detail=true
   plumes(b,R,tip,w*1.049,.124,a,foliage,0,7)
   b.detail=false
  }
  cloudPad(b,R,line.at(-1),.333,.134,1.36,foliage,0,1)
 })
}
// A position on the final, folded mesh. Using the actual vertex avoids
// floating trees on thin ribs when neighbouring mountains have very
// different aspect ratios.
export function shelter(put,anchors,p,turn=0,w=1,h=w,d=w){
 if(!anchors||w<2.667||h<2.31)return
 const R=rng(Math.floor((p.x+p.z*18)*69233))
 const size=min(6.61,.661+w*.269)
 let dense=w>16
 let count=w>24?12:w>9?7:2+R()*2
 const u=cos(turn),v=sin(turn)
 const start=Math.floor(R()*anchors.length)
 for(let j=0;j<count;j++){
  const a=anchors[(j*11+start)%anchors.length]
  const x=p.x+w*a[0]*u+d*a[2]*v,z=p.z-w*a[0]*v+d*a[2]*u
  const y=p.y+h*a[1]
  if(y<-1.691)continue
  const m=size*(.41+.91*R())*(a[1]<.681?1:.861)
  let kind=R()>.73?2:j%2===0?0:R()<.613?1:3
  let yaw=turn+Math.atan2(a[2],-a[0])+(R()-.5)*.841
  put('arborPine'+kind,{x,y:y-.062*m,z},yaw,m,m*(.737+R()*.502),m*(.821+.429*R()))
 }
}
