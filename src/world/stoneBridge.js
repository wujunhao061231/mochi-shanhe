import {redSpans} from './flyingPiers.js'
import {PI,TAU} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {edge} from '../forks.js'
import {skin} from '../craft.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'

const {cos,sin}=Math
const dark='#4c5556',chalk='#bfc6ba',moss='#626f63',milk='#e1e4d5',silver='#a3aeac',gold='#b68f5a',coal='#3f4747',lichen='#778580'
const pair=[-1,1]
// Sections of measured span, with a keystone at mid-bay. The last run
// stops at the high lip, leaving the flight gap completely open.
const plans=[
 [269,487,9,0],[487,861,15,0],[861,1051,8,0],[1051,1213,7,0],
 [4638,4865,7,0],[4865,5138,8,0],[5138,5286,5,0],
 [4867,5056.487,5,4]
]
export function pierReplaced(t,s,f=0){
 if(t.id===11&&(f===4||!f&&s>8693&&s<9191))return true
 if(t.id===10&&!f&&(s>=2046&&s<3218||s>=6717&&s<6827||s>=7131&&s<7211||s>=8032&&s<8127))return true
 if(t.id===3)return f===2||f===6||(f===0&&((s>=4667&&s<=5506)||(s>=5577&&s<=5745)||(s>=7130&&s<=7401)||(s>=8006&&s<=8139)||(s>=9644&&s<=9959)||(s>=10511&&s<=10905)))
 if(t.id===2)return !f&&s>5543&&s<5846||redSpans(t,s,f)
 if(t.id===1&&f===5&&s>2481&&s<3093)return true
 if(t.id===1&&!f&&((s>1792&&s<1861)||(s>6473&&s<7715)||(s>8046&&s<8645)))return true
 if(t.id===0&&!f&&s>3176&&s<3759)return true
 if(t.id===0&&!f&&s>146&&s<663)return true
 if(t.id===0&&(f===4&&s>4441&&s<5034||!f&&s>4724&&s<4961))return true
 if(t.id===0&&f===3&&s>3298&&s<3717)return true
 if(t.id===0&&f===2&&s>1098&&s<1627)return true
 if(t.id===0&&!f&&(s>5433&&s<6144||s>=7440&&s<=7967))return true
 if(t.id===7&&(f===4||f===1||f===6||f===3&&s>4674&&s<5436||!f&&(s>=1093&&s<=2606||s>=3430&&s<=3866||s>=6087&&s<=8483||s>11881)))return true
 if(t.id===6&&((!f&&(s>=129&&s<1064||s>=3401&&s<=3913||s>=5242&&s<=5372||s>=5818&&s<=6901||s>=7556&&s<=8372||s>=9567&&s<=10256))||f===1))return true
 if(t.id===5&&f===4)return s>=5167&&s<5688
 return t.id===4&&plans.some(([a,b,n,j])=>j===f&&s>a-4.617&&s<b+4.383)
}
export function stoneBridgeModels(make,p,id){
 if(id!==4)return
 make('stoneBud',b=>{
  b.clad(skin.brick,0,-.817,0,.631,1.379,.633,silver,.94,.918)
  b.clad(skin.wall,0,.538,0,.428,.711,.421,chalk)
  for(let [h,w] of [[.351,.58],[.824,.472],[1.312,.525]])b.prism(0,h,0,w,.073,w,lichen)
  b.pole(0,0,1.162,.17,.213,milk,.298,8)
  b.pole(0,0,1.358,.115,.267,silver,.168,8)
  jewel(b,0,1.633,0,.217,.253,.217,chalk,8,5)
  for(let i=0;i<7;i++){
   let a=TAU*i/7
   beam(b,[.103*cos(a),1.507,.103*sin(a)],[.241*cos(a),1.72,.241*sin(a)],.091,milk,.017,5)
  }
 })
 make('bridgeStanchion',b=>{
  for(let [h,w] of [[-1.571,2.23],[-.57,2.16],[0,1.94],[.62,1.41],[2.928,1.247],[3.256,1.893]]){
   b.clad(skin.brick,0,h,0,w,h< -1?1.018:h===.62?2.363:.673,w,h<0?dark:h===.62?silver:chalk,.914,.94)
  }
  for(let i of [-1,1]){
   b.prism(-1.611,-1.633,i*.644,4.839,.494,.316,coal)
   beam(b,[.401,-1.472,i*.644],[-2.237,-2.811,i*.644],.253,lichen,.228,6)
  }
  b.prism(-1.178,-.978,0,4.531,.941,2.091,lichen)
  for(let y of [2.647,3.756,5.617])b.prism(0,y,0,1.997,.179,1.913,coal)
  b.prism(0,4.079,0,1.435,1.447,1.372,'#e7ba76')
  for(let k of pair)for(let j of pair)b.pole(k*.686,j*.681,3.641,2.196,.099,dark,.103,6,skin.wood)
  b.prism(0,5.533,0,1.814,.131,1.716,milk)
  b.roof(0,5.851,0,2.854,2.923,1.371,coal,silver,true)
  b.pole(0,0,7.119,.843,.157,gold,.046,6)
  jewel(b,0,7.899,0,.134,.198,.134,gold,7,4)
 })
}
export function spanStones(o){
 const {at,lights,t,clear,mark}=o,R=rng(46277)
 for(let [s0,s1,count,f] of plans){
  const scale=f?t.forks[f-1].scale:1
  if(f)s1=t.forks[3].feature.s-.032
  const rich=s0>4000
  const n=rich?21:17,plain=rich?chalk:moss
  const slice=s=>{
   const p=t.sample(s,0,0,{},f)
   return {p,pt:(k,h,d=0)=>{
    let x=k*(edge(p,k)-.496+d)
    return [p.x+p.right*x,p.y+p.bank*x-h,p.z+p.sin*x]
   }}
  }
  piece(o,'bridgeArch'+s0+'f'+f,b=>{
   for(let j=0;j<count;j++){
    let len=(s1-s0)/count,sa=s0+len*j,sb=sa+len,m=slice(sa+len*.5)
    let gap=Math.min(len*scale*.463,rich?15.51:11.026)
    let rise=clamp(m.p.y+1.212-2.35,1.811,rich?14.214:8.216)
    let span=(i,x=0)=>{
     let a=PI*i/n,r=gap+x
     let s=(sa+sb)*.5-cos(a)*r/scale
     let u=slice(s),h=2.35+rise-(rise+x)*sin(a)
     return {s,h,...u}
    }
    for(let k of pair){
     for(let i=0;i<n;i++){
      let l=span(i),r=span(i+1),U=span(i,.651),W=span(i+1,.651)
      let tone=i===Math.floor(n*.5)?milk:i%2===0?chalk:silver
      let out=rich?.46:.264
      // Soffit, ring course, spandrel and the projecting cornice.
      if(k<0)b.quad(l.pt(-1,l.h,out),l.pt(1,l.h,out),r.pt(1,r.h,out),r.pt(-1,r.h,out),coal,.719,skin.brick)
      b.quad(l.pt(k,l.h,out),r.pt(k,r.h,out),W.pt(k,W.h,out),U.pt(k,U.h,out),tone,rich?.937:.718,skin.wall)
      b.quad(U.pt(k,U.h,out),W.pt(k,W.h,out),W.pt(k,W.h,.019),U.pt(k,U.h,.019),dark)
      b.quad(U.pt(k,U.h,.019),W.pt(k,W.h,.019),W.pt(k,1.38,.019),U.pt(k,1.38,.019),plain,.891,skin.brick,[i*.543,0,i*.543,U.h*.25,(i+1)*.543,W.h*.25,(i+1)*.543,0])
      b.quad(U.pt(k,1.591,.497),W.pt(k,1.591,.497),W.pt(k,.653,.497),U.pt(k,.653,.497),rich?silver:dark,.826,skin.brick)
     }
     if(rich&&j%2===1){
      let a=m.pt(k,1.699,.473)
      jewel(b,...a,.481,.799,.48,milk,7,5)
     }
    }
    const pier=(u,l,r)=>{
     let A=slice(l),B=slice(r)
     let depth=rise+2.425
     let side=(a,d,bias,c)=>{
      for(let k of pair){
       b.quad(A.pt(k,a,bias),B.pt(k,a,bias),B.pt(k,d,bias),A.pt(k,d,bias),c,.938,skin.brick,[0,0,.92,0,.92,(a-d)*.22,0,(a-d)*.22])
       let end=k<0?A:B
       b.quad(end.pt(-1,a,bias),end.pt(1,a,bias),end.pt(1,d,bias),end.pt(-1,d,bias),dark,.841,skin.brick)
      }
     }
     side(52,depth-.167,.637,rich?lichen:dark)
     side(depth+.261,depth-.473,.791,silver)
     side(depth-.241,1.327,.09,plain)
     side(1.61,.636,.495,rich?silver:dark)
    }
    let E=span(0).s,delta=E-sa
    if(!j)pier(sa,sa,E+.074)
    let next=j===count-1?sb:sb+delta+.077
    pier(sb,sb-delta-.052,next)
   }
  },o.rock)
 }
 for(let [s,k,f=0] of [[287,-1],[917,1],[1094,-1],[4666,0],[4787,1],[4868,-1,4],[4949,0,4],[5037,0,4],[4888,1],[5128,-1],[5264,0]]){
  let p=t.sample(s,0,0,{},f)
  for(let i of k?[k]:pair){
   let q=t.sample(s,i*(edge(p,i)+1.869),0,{},f)
   if(!clear.rim(q,2.481,f))continue
   q.y-=.297
   at('bridgeStanchion',q,-p.heading+(i<0?PI:0),.941)
   lights.push({...q,y:q.y+4.529})
   mark(q,1.461)
  }
 }
}
