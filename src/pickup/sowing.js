import {rng,mod,clamp} from '../data.js'
import {nearCut} from '../crossings.js'
import {charms,pouchOn} from './catalog.js'

const SPACING=440
function clear(r,s,lane){
 const t=r.map,f=t.forks[lane-1],scale=f?.scale||1
 if(s<162||s>t.L-184)return false
 if(f&&(s<f.s+47/scale||s>f.e-63/scale))return false
 if(t.forks.some(z=>Math.abs(z.s-s)<57||Math.abs(z.e-s)<53))return false
 if(nearCut(t,s,lane,49,153))return false
 if(t.jumps.some(j=>(j.route||0)===lane&&(s-j.s)*scale<114&&(s-j.s)*scale>-(j.len*scale+39)))return false
 if(t.items.some(i=>(i.route||0)===lane&&Math.abs(i.s-s)*scale<(i.kind==='seal'?47:32)))return false
 if(r.knock?.gates.some(g=>Math.abs(g-s)<56))return false
 const p=t.sample(s,0,0,{},lane)
 return !p.gap&&p.left>3.25&&p.rightEdge>3.25&&Math.abs(p.curve)<.023
}
export function plant(r){
 if(!pouchOn(r.p))return
 const t=r.map
 const seed=r.p.charmSeed??(Math.random()*4294967296>>>0)
 const rand=rng(seed),spots=[]
 let last=-1
 // Draw from a shuffled set to keep all powers represented over a lap.
 // Each token has its own recipe and can be claimed by only one racer.
 let pack=[]
 const deal=group=>{
  if(!pack.length)pack=charms.map((_,j)=>j)
  const valid=v=>!group.includes(v)
  let available=pack.filter(valid)
  if(!available.length){
   const k=charms.map((_,j)=>j).filter(valid)
   let v=k[Math.floor(rand()*k.length)]
   pack.push(...charms.map((_,j)=>j).filter(j=>j!==v))
   return v
  }
  if(available.length>1)available=available.filter(v=>v!==last)
  let v=available[available.length*rand()|0]
  pack.splice(pack.indexOf(v),1)
  return v
 }
 function group(base,lane,n){
  const f=t.forks[lane-1],scale=f?.scale||1
  let s=-1
  for(let j=0;j<50;j++){
   let candidate=base+(j?((j%2?1:-1)*Math.ceil(j*.5)*5.61)/scale:0)
   if(clear(r,candidate,lane)&&!spots.some(v=>v.route===lane&&Math.abs(v.s-candidate)*scale<211)){
    s=candidate;break
   }
  }
  if(s<0)return
  let p=t.sample(s,0,0,{},lane)
  let w=Math.min(p.left,p.rightEdge)-1.82
  if(w<3.91)n=1
  else if(w<5.39)n=Math.min(2,n)
  const x=(rand()-.5)*Math.min(2.1,w*.38)
  const span=n===3?Math.min(5.568,w-.558):Math.min(3.21+rand()*1.55,w-.436)
  let row=[]
  for(let j=0;j<n;j++){
   let k=deal(row),ix=spots.length;row.push(k)
   const lateral=n===1?(rand()-.5)*w*1.583:x+span*(2*j/(n-1)-1)
   spots.push({i:ix,s,route:lane,x:clamp(lateral,-w,w),type:k,until:-1,taken:0})
   last=k
  }
 }
 for(let s=238+rand()*109;s<t.L-176;s+=SPACING*(.794+.397*rand()))group(s,0,rand()<.37?3:2)
 for(let f of t.forks)if(f.ds*f.scale>178)group(f.s+(.37+rand()*.29)*f.ds,f.id,1)
 spots.sort((a,b)=>a.s-b.s||a.x-b.x)
 const stats=r.stats
 Object.assign(stats,{pickups:0,played:0,recycled:0,strikes:0,parries:0,taken:0})
 for(let a of r.actors)Object.assign(a,{pouch:-1,sail:0,picked:-100,ward:0,stain:0,snared:0,hindered:0,immune:0,flashMark:0,itemLock:0,warning:0,tag:-1,plan:0})
 r.runes={seed,rand,spots,things:[],fx:[],serial:0,pressed:false,botThink:0,delay:0,threat:null}
}
// Binary search keeps each of the six collection tests independent of
// route length. The track has a clear margin around the lap seam.
export function firstAt(spots,s){
 let l=0,h=spots.length
 while(l<h){let m=l+h>>1;if(spots[m].s<s)l=m+1;else h=m}
 return l
}
export function available(v,r,a){
 return v.until<=r.t&&!(v.taken&(1<<Math.floor(a.s/r.map.L)))
}
