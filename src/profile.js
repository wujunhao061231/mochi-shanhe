import {mix,clamp,mod,smooth} from './data.js'

// Sample the same centre line as the suspension and steering. Height and grade
// both refer to the deck, independent of which camera follows the player.
export function describe(t){
 if(t.profile)return t.profile
 let low=Infinity,high=-Infinity,up=0,down=0
 for(let p of t.rows){
  low=Math.min(low,p.y);high=Math.max(high,p.y)
  up=Math.max(up,Math.tan(p.pitch));down=Math.max(down,-Math.tan(p.pitch))
 }
 let range=high-low
 let points=Array.from({length:157},(_,i)=>{
  let x=i/156,y=t.sample(t.L*x).y
  return [x,(high-y)/range]
 })
 let outline='M'+points.map(([u,v])=>(u*156).toFixed(1)+' '+(1+v*32).toFixed(1)).join('L')
 let card='<svg class="profile" viewBox="0 0 156 34" preserveAspectRatio="none"><path d="'+outline+'V35H0Z" fill="currentColor" opacity=".13"/><path d="'+outline+'" fill="none" stroke-width="1.8" stroke="currentColor"/></svg>'
 return t.profile={low,high,up,down,range,points,card}
}
export function gradient(t,a){
 let p=t.sample(a.s,0,0,{},a.route)
 return {height:Math.round(p.y),grade:Math.round(Math.tan(p.pitch)*100)}
}
export function forecast(t,a,carGrip=1){
 // Find the first sustained corner. Read through a merge onto the main
 // line, accounting for the different metre scales of the two alignments.
 let f=a.route?t.forks[a.route-1]:null,s=mod(a.s,t.L)
 let max=clamp(a.v*3.048+41,106,276)
 let min=Infinity,peak=0,hand=0,angle=0,dmax=0,tail=-1
 let safe2=Infinity,station=0,local=Infinity,work=0
 for(let l=0;l<=max;l+=6){
  let ref=s+l,route=0
  if(f){
   let len=(f.e-s)*f.scale
   if(l<=len){ref=s+l/f.scale;route=f.id}
   else ref=f.e+(l-len)
  }
  let pos=t.sample(ref,0,0,{},route)
  let curve=pos.curve,k=Math.sign(curve)
  // Integrate available deceleration along the approach. A later, tighter
  // corner must not silence the warning for a nearer bend in the same direction.
  let friction=pos.grip*carGrip
  let braking=clamp((23.76*friction+.107*a.v)+19.8*Math.sin(pos.pitch),16,44)
  if(l>0)work+=12*braking
  if(!hand&&Math.abs(curve)>.00566){hand=k;min=l}
  if(hand){
   if(k!==hand||Math.abs(curve)<.0031){
    if(tail<0)tail=l
    if(l-tail>=18)break
   }else tail=-1
   if(k===hand){
    let speed2=(74.8*friction-9.81*pos.bank*k)/Math.max(.001,Math.abs(curve))
    let available=speed2+Math.max(0,work-2*braking*(a.v*.577+11))
    if(available<safe2){safe2=available;station=l;local=speed2}
    angle+=Math.abs(curve)*6
    if(Math.abs(curve)>peak){dmax=l;peak=Math.abs(curve)}
   }
  }
 }
 if(!hand||peak<.006||angle<.166||dmax<4&&angle<.19)return null
 let sharp=angle>=2.09||peak>.0201?3:angle>1.07||peak>.01047?2:1
 return {min,peak,hand,sharp,dmax,angle,safe2,station,local}
}

export function brakeAlert(bend,car){
 if(!bend||bend.sharp<2||car.air>0)return false
 const speed=car.v*car.v
 return speed>bend.local*1.122&&speed>bend.safe2*(1+.183*car.drift)
}
