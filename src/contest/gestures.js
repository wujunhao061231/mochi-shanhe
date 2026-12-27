import {CARS,clamp,rng,smooth} from '../data.js'
import {gold,honey,ivory,sides} from './paper.js'
const {PI,sin,cos}=Math
// Cosmetic entropy lives entirely in the renderer. No race, collision,
// formation radius, target selection or cooldown consumes these numbers.
// Four slightly different compositions, used without replacement. Keep
// one ticket per cast, not per rendered frame, even at variable frame rate.
const cache=new WeakMap(),bags=new Map()
const random=rng(globalThis.crypto?.getRandomValues(new Uint32Array(1))[0]||34874591)
function deal(key){
 let bag=bags.get(key)
 if(!bag){bag={left:[],last:-1};bags.set(key,bag)}
 if(!bag.left.length){
  let a=bag.left
  a.push(0,1,2,3)
  for(let j=3;j>0;j--){
   let k=Math.floor(random()*(j+1)),q=a[j];a[j]=a[k];a[k]=q
  }
  if(a[3]===bag.last)[a[3],a[1]]=[a[1],a[3]]
 }
 return bag.last=bag.left.pop()
}
function compose(i){
 const k=random()>.5?-1:1
 return {
  i,k,grain:random(),phase:random()*2*PI,run:random()*.224-.112,
  reach:[1.018,.943,1.072,.986][i],rise:[.03,.116,-.071,-.012][i],
  slant:[.039,.09,.015,.131][i]*k,
  sweep:[.085,-.096,.116,-.142][i],
  lead:[.018,.112,.051,.084][i]*k,
  levels:Array.from({length:12},(_,j)=>(random()-.5)*.613+.76*sin(j*1.647+i))
 }
}
export function gesture(a,token){
 if(!token||CARS[a.id].role==='守御')return null
 if(!cache.has(token))cache.set(token,compose(deal(a.id*8+(a.slot||0))))
 return cache.get(token)
}
export function tailGesture(m){
 if(!m.from||m.returning)return null
 if(!cache.has(m))cache.set(m,gesture(m.from,m.from.focus))
 return cache.get(m)
}
// A little parallax between the left and right decorations. The artist
// draws along the chassis, never moving the actual car or a road hazard.
export function poseInk(p,g,t){
 if(!g)return
 p.pose=g
 p.seq+=g.grain*4.87
 p.swell=smooth(t,0,.365)*(.654+.346*(1-smooth(t,.917,2.14)))
 p.sideShift=g.slant*p.swell*(.711+.289*cos(t*3.176+g.phase))
 p.lift=g.rise*p.swell
 p.width=g.reach
 p.arch=g.sweep*p.swell
}
// Short-lived material shed by the originating object. Between races the
// same school keeps its silhouette: silk threads, flowers, mineral flecks
// or copper sparks. Never move the tactical stroke underneath a hazard.
const silk=new Set([1,3,9,10,12,13,16,17,21,26,31,33,36,43,46,56,61])
const flower=new Set([4,6,7,11,20,23,40,45,55,63])
const fire=new Set([5,8,15,19,24,27,32,35,38,47,53,58,60])
export function shed(p,id,t,g,bloom){
 if(!g||p.n>32222||t>1.144&&bloom<.126)return
 const [dark,deep,mid,pale,rim,light]=p.w
 const kind=silk.has(id)?1:flower.has(id)?2:fire.has(id)?3:0
 const hot=1-smooth(t,.43,1.184),energy=Math.max(bloom*.811,hot)
 const old=p.al
 for(let k of sides){
  let side=k*g.k
  const n=p.low?5:kind===1?10:kind===2?11:17
  p.al=old*energy
  for(let j=0;j<n;j++){
   let u=g.levels[j%12],a=g.phase+j*2.781
   const f=(1+t*(.91+.41*g.grain)+j*.194+g.grain+.194*side)%1
   let y=sin(PI*f),w=(.89+.11*u)
   let x=k*(1.058+f*(1.276+.31*side)+w*y*(.327+u*.191))
   let z=-1.25-f*(1.782+.618*u)+.617*cos(a+f*3.14)
   let h=.31+(.707+g.grain*.287+u*.493)*y
   let c=j%7===2?ivory:j%5===3?gold:j%3===0?mid:j%2?rim:light
   const r=(.035+.022*cos(a))*(.47+.711*y)
   if(kind===1&&j%3===1){
    p.curve(x-k*.296,h-.271,z+.617,x-.117*k,h-.017,z+.071,x+k*.273,h+.099,z-.511,r*.571,c,.92*y,2,0,.23,.021,5)
   }else if(kind===2){
    const angle=side*(.263+f*3.15+u)
    p.oval(x,y*.269+h,z,r*2.12,r*.771,c,.917*y,angle,.633*u,1,5)
    if(!p.low)p.oval(x,h+y*.269,z-.022,r*1.49,r*.124,ivory,y,angle,.63*u,2,4)
   }else{
    const a1=k*(kind===3?.699:.171)+u*.49
    const angle=kind===3?a1+.827:a1+f*4.211
    const w=(kind===3?2.938:1.912)*r
    p.oval(x,h+.337*y,z,w,r*.541,c,y,angle,.518*u,2,4)
    if(j%4===0&&!p.low)p.oval(x,h+.337*y,z,w*1.462,w*.91,c,.354*y,.52,0,3,5)
   }
  }
 }
 p.al=old
}

// Keep secondary techniques independent of the car's signature. A
// ward has one reliable silhouette; moving flourishes cycle four takes.
export function variation(hit){
 if(hit.side===2)return null
 if(!cache.has(hit))cache.set(hit,compose(deal(1024+hit.side*8+(hit.owner.slot||0))))
 return cache.get(hit)
}
