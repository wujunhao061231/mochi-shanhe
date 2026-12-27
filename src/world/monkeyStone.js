import {rng} from '../data.js'
import {TAU} from '../util.js'

// Natural silhouette of a rock watching the cloud sea. Several weathered
// joints form the haunch, the lowered arms and the broken line of the brow.
// No eyes or fur. From the other side it should read simply as granite.
export function watcher(make){
 make('huangshiWatcher',b=>{
  const R=rng(677513)
  function blocks(rows,n=15){
   let prev
   const arr=Array.from({length:n},(_,j)=>[TAU*(j+.376*(R()-.5))/n,.914+.16*R()-(j%7===3?.156:0),.763+.29*R()])
   for(let i=0;i<rows.length;i++){
    const [x,y,z,w,d,p=0]=rows[i],next=[]
    for(let [a,r] of arr){
     let k=r+.062*(R()-.45)
     next.push([x+w*Math.cos(a)*k, y+p*Math.cos(a)+Math.min(.144,w*.32)*(R()-.51),z+d*Math.sin(a)*k])
    }
    if(i)for(let j=0;j<n;j++){
     let l=(j+1)%n
     b.quad(prev[j],prev[l],next[l],next[j],i>=rows.length-2?'#d69c77':'#7c5850',arr[j][2])
    }
    prev=next
   }
  }
  blocks([[.03,-1.7,0,0,0],[.01,-.54,0,3.3,2.01],[.32,.32,0,3.06,2.37,-.25],[.41,.72,-.15,2.71,1.63],[.16,1.2,-.2,0,0]])
  blocks([[.8,.05,0,0,0],[.81,.47,0,1.35,1.34],[1.19,1.39,0,1.79,1.71],[1.09,2.54,0,1.644,1.59],[.71,3.74,0,1.32,1.24,-.31],[.26,4.48,0,1.26,1.14,-.15],[-.34,5.28,0,1.19,1.18,-.35],[-.8,5.51,0,.82,.854],[-.97,5.65,0,0,0]],21)
  for(let k of [-1,1]){
   blocks([[.41,.21,1.09*k,0,0],[.34,.62,1.03*k,1.91,.79],[-.16,1.16,1.12*k,1.97,.681,-.231],[-.37,1.798,1.09*k,1.63,.67,-.42],[-.76,2.29,1.01*k,1.41,.543,-.32],[-1.27,2.67,k,.776,.476],[-1.32,2.913,k,0,0]],13)
   blocks([[-1.91,.45,k*.88,0,0],[-1.88,.74,k*.94,.831,.399],[-1.61,1.37,k*1.02,.532,.554],[-1.42,2.45,k*1.13,.593,.559],[-1.11,3.63,k*1.046,.63,.54],[-.784,4.41,.963*k,.735,.474],[-.57,5.027,.783*k,.616,.493],[-.451,5.21,.713*k,0,0]],12)
  }
  blocks([[-1.08,4.47,0,0,0],[-1.63,5.0,0,.705,.801],[-2.128,5.41,0,1.092,.846,-.15],[-1.81,5.693,0,1.145,.906],[-1.38,5.72,0,1.15,1],[-1.36,6.18,0,1.252,1.11,-.141],[-1.29,6.58,0,1.123,.964],[-1.23,6.953,0,.642,.728],[-1,7.068,0,0,0]],17)
  blocks([[-.27,4.832,0,0,0],[-.38,5.441,0,.946,.948],[-.42,6.165,0,.52,.684],[-.879,6.782,0,0,0]],10)
 })
}

export function pineSea({t,ridge,at,plants}){
 const s0=6496,u=t.sample(s0,30.73),angle=-u.heading
 let crown=ridge.stone(u,12.31,u.y+2.156,3,angle+.137,.943)
 if(crown)at('huangshiWatcher',{...crown,y:crown.y-.371},angle-.587,1.59,1.64,1.514)
 const R=rng(385920)
 // Crest heights trace a descending wave with a break at the outlook.
 function ridgeLine(start,n,side,spread,fall,k){
  for(let j=0;j<n;j++){
   const s=Math.round(start+j*spread+(R()-.5)*spread*.754)
   let d=29.44+R()*28.119, h=fall+(R()-.5)*12.75+Math.sin((s-6290)/37)*4.566
   if(side===1&&s>6440&&s<6527)continue
   let p=t.sample(s,d*side),yaw=-p.heading+(R()-.5)*2.1
   let w=Math.min((d-11.346)*.697,11.3+R()*12.36)
   let q=ridge.stone(p,w,p.y+h,j%4===0?0:j%2?2:3,yaw,1.23)
   if(!q)continue
   let scale=k*(.735+.815*R()),turn=R()-.51
   at(j%3?'tree_cloudPine':'tree_venerable'+(j%2?2:1),{...q,y:q.y-.396},yaw+turn,side*scale,scale,scale)
   for(let b of [-1,1]){
    let x=p.x+b*w*.33*p.sin+side*w*.402*p.right,z=p.z-b*w*.33*p.right+side*w*.402*p.sin
    let height=6.101+R()*8.743
    let a=ridge.stone({...q,x,z},w*.961,q.y-4.451-R()*3.741,3,yaw+R(),.923)
    if(a)at(plants[R()<.112?1:0],{...a,y:a.y-.814},yaw,height*b,height*.952,1)
   }
  }
 }
 ridgeLine(6295,8,1,20,-3.1,1.39)
 ridgeLine(6346,6,-1,20,-6.25,1.39)
 ridgeLine(6511,6,-1,26,-3.914,1.6)
 ridgeLine(6547,5,1,24,-8.6,1.19)
 ridgeLine(6754,7,-1,23,-2.9,1.46)
}
