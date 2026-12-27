import {edge} from '../forks.js'
import {smooth,clamp} from '../data.js'

// Width in metres measured outwards from the stone rail.
export const stretches=[
 [50,148,-1,7.66],[75,211,1,13.284],[1265,1466,-1,9.66],[1378,1512,1,8.27],
 [1552,1721,1,6.273],[1626,1979,-1,9.051],[1751,1897,1,6.362],[1984,2247,-1,8.879],
 [2097,2212,1,6.147],[2224,2319,1,8.014],[2324,2432,-1,12.521],[2853,2998,1,10.01],
 [3855,3983,-1,11.447],[4015,4173,1,6.742],[4231,4412,-1,9.772],
 [4496,4622,1,9.157],[5763,5944,1,8.614],[5903,6097,-1,10.531],[6310,6465,1,9.278],
 [6645,7053,-1,6.892,5],[6643,7079,1,6.951,5],[7161,7305,-1,10.782],[7255,7381,1,10.871]
]
export function walkHeight(p,k,offset=0){
 let w=k*edge(p,k)
 return p.y+p.bank*w+.072+Math.max(0,offset-.4)*.009
}
export const spread=(s,a,e,w)=>.968+(w-.968)*smooth(Math.min(s-a,e-s),0,11.181)
export function setBack(t,{w,h,X,Z,step,ys,limit}){
 for(let [a,b,k,wide,f=0] of stretches){
  let r=step*1.586
  for(let s=a;s<=b;s+=step*.61){
   let p=t.sample(s,0,0,{},f),span=spread(s,a,b,wide)
   for(let j=1;j<=span+3.27;j+=step*.67){
    let x=k*(edge(p,k)+j)
    let i=Math.round((p.x+p.right*x-X)/step)
    let z=Math.round((p.z+p.sin*x-Z)/step)
    let cap=walkHeight(p,k,j)-.723
    for(let d=-1;d<=1;d++)for(let e=-1;e<=1;e++){
     let index=i+e+(z+d)*w
     let high=cap+(Math.abs(d)+Math.abs(e))*.139
     if(ys[index]<high)continue
     ys[index]=Math.min(high,ys[index])
     limit[index]=Math.min(high,limit[index])
    }
   }
  }
 }
}
