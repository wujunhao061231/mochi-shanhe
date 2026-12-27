// 海扇。每个枝杈与母枝共享端点和切线，以多边截面生长。红树向两侧摊开，
// 银枝细长如羽，青紫的礁花低伏在岩脚。近处才画出纤枝顶端的散点。
import {rng} from '../data.js'
import {TAU,PI} from '../util.js'
import {beam,jewel,chain,relief} from './toolkit.js'
const {cos,sin}=Math
const hues=[
 ['#6b3226','#ad3824','#ea5229','#ff7745','#ffb463','#ffebba'],
 ['#7e603c','#a86537','#dc9241','#ffca67','#fff1b5','#fffceb'],
 ['#3d354d','#664770','#935f91','#c182a4','#faafa9','#ffedce']
]
export function seaFan(b,kind){
 const R=rng([8777,39417,12334][kind]),colors=hues[kind]
 let vein=0
 function frond(p,a,w,l,depth,turn){
  const twig=depth<=1,sides=twig?4:5,joints=twig?2:3
  const twist=(R()-.49)*.42,tide=(.6+R()*.78)*turn
  let last,tip
  for(let i=0;i<=joints;i++){
   let f=i/joints
   let angle=a+tide*f
   const t=a+.5*tide*f,run=l*f
   const q=[p[0]+sin(t)*run,p[1]+cos(t)*run,p[2]+(twist*f+.077*sin(f*PI))*l]
   const r=w*(1-f*(depth===0?.841:.33)+.143*sin(PI*f))
   const ring=[]
   for(let k=0;k<sides;k++){
    const v=TAU*k/sides+.421*vein
    ring.push([q[0]+cos(v)*r*cos(angle),q[1]-cos(v)*r*sin(angle),q[2]+sin(v)*r])
   }
   if(last)for(let k=0;k<sides;k++){
    const h=(k+1)%sides
    const idx=depth===0?(i===joints?4:3):depth===1?3:depth===2?2:depth===3?1:0
    b.quad(last[k],last[h],ring[h],ring[k],colors[idx],.969+.19*sin(TAU*k/sides-.54)+.13*f)
   }
   last=ring;tip=q
  }
  vein++
  const bend=a+tide
  if(!depth){
   if(R()>.286){
    b.detail=true
    const s=.0175+R()*.0181
    jewel(b,...tip,s,s*1.38,s,colors[R()>.48?4:5],4,2)
    b.detail=false
   }
   return
  }
  let side=R()>.5?1:-1
  const half=(.287+R()*.441)*side
  let main=kind===1?.829:kind===0?.766:.673
  const tall=bend*(kind===1?.64:.811)
  frond(tip,tall-.123*side,w*.674,l*(main+R()*.137),depth-1,-tide*.553+(R()-.51)*.417)
  if(R()<.79||depth>2)frond(tip,bend*.782+half,w*.548,l*(.511+R()*.327),depth-1,-side*(.11+.29*R()))
  if(depth>1&&R()>.757)frond(tip,bend*.57-1.51*half,w*.443,l*(.474+R()*.372),depth-2,side*.244)
 }
 for(let i=-2;i<=2;i++){
  const k=i/2
  let x=i*.035,a=k*(kind===0?1.294:kind===1?.776:1.146)
  const h=(i===0?.751:.568+R()*.183)*(kind===1?1.18:kind===0?1.017:.826)
  frond([x,0,.077*cos(i*5)],a,.081+R()*.026,h,i===0||i===-2?4:3,.248*(R()-.58)-k*.211)
 }
}
export function seaBloom(b,seed){
 const colors=seed===1?['#672d26','#cd602e','#ff9d62','#ffdca2','#fbf0ce']:['#473e4e','#995379','#da859e','#f7b192','#fff8d1']
 const R=rng(1864+seed)
 for(let i=0;i<6;i++){
  const theta=i*2.43
  const w=i?.47+.224*R():1.052,h=i?.47+.335*R():.902
  const d=i>0?.861+.33*R():0
  const count=i?13:28
  const axis=(q,v)=>{
   const a=TAU*q
   const lip=sin(a*5+theta)*.066
   let r=w*(v**.781)*(.811+.193*cos(theta+3*a)+.068*sin(theta+8*a))
   return [d*cos(theta)+r*cos(a),h*(.17+v**.48*(.662+lip))+.066*sin(PI*2*v)*v,d*sin(theta)+r*sin(a)]
  }
  relief(b,(v,q)=>axis(q,v),5,count,(v,q)=>v>.967?colors[3]:v>.63?colors[2]:v>.34?colors[1]:colors[0],0,(v,q)=>.866+.21*sin(q*TAU*2.17+v*2))
  for(let j=0;j<(i?4:6);j++){
   const a=R(),k=axis(a,R()*.24+.47),r=.065+.067*R()
   const q=[k[0]+.124*cos(TAU*a),k[1]+.101+.197*R(),k[2]+.124*sin(TAU*a)]
   beam(b,k,q,r*.63,colors[2],r,6)
   beam(b,q,[q[0],q[1]+.023,q[2]],r,colors[4],r*.72,6)
   beam(b,[q[0],q[1]+.018,q[2]],[q[0],q[1]+.024,q[2]],r*.71,colors[0],.007,6)
  }
  chain(b,Array.from({length:count+1},(_,j)=>axis(j/count,1)),colors[4],.019,3)
 }
}
