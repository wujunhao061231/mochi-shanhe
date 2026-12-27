import {screened} from '../fallShade.js'
import {splash} from '../contest/brushwork.js'
import {ward} from '../contest/duel.js'
import {bruise,absent,cushion} from '../contest/binding.js'
import {charms,WIND,CLOUD,BELL,DRAGON,GROVE,FAN,resetHindrance} from './catalog.js'
import {firstAt,available} from './sowing.js'
import {burst,signal} from '../moves.js'
import {impactSpeed} from '../dynamics.js'
import {clamp,smooth,mod} from '../data.js'
import {flight} from '../grade.js'
import {nearCut} from '../crossings.js'

const scale=(r,a)=>a.route?r.map.forks[a.route-1].scale:1
const alive=a=>!absent(a)
const separation=(r,a,b)=>mod(b.s-a.s+r.map.L*.5,r.map.L)-r.map.L*.5
function flourish(r,a,type,style,life=.657,follow=false){
 const p=r.runes
 p.fx.push({s:a.s,x:a.x,route:a.route,type,style,age:0,life,caster:a,owner:follow?a:null,id:++p.serial})
}
function notify(r,type,k,text='',side=0){
 r.events.push({type,text:text||charms[k].cue,val:k,side})
}
function gain(a,n){a.nitro=clamp(a.nitro+n,0,100)}
function targetAhead(r,a){
 let best=null,dist=143,k=scale(r,a)
 for(let b of r.actors){
  if(b===a||!alive(b)||a.route!==b.route||screened(r,b)||b.h>2.74)continue
  let delta=separation(r,a,b)*k
  if(delta<1.472||delta>dist||Math.abs(b.x-a.x)>12.78)continue
  dist=delta;best=b
 }
 return best
}
// The ring around the held badge closes only when an opponent is in
// reach on the same deck. The crest reports an opportunity, never a hit.
export function inReach(r,a){
 const id=a.pouch
 if(id<DRAGON)return null
 let mark=null,dist=Infinity,k=scale(r,a),chosen=id===DRAGON?targetAhead(r,a):null
 for(let b of r.actors){
  if(b===a||!alive(b)||a.route!==b.route||b.h>1.83||id===DRAGON&&b!==chosen)continue
  const dz=separation(r,a,b)*k,dx=Math.abs(a.x-b.x)
  if(Math.abs(dz)>dist)continue
  if(id===GROVE){
   if(dz>-14||dz<-87||dx>2.79)continue
  }else{
   const v=id===FAN?Math.max(114,67+a.v):Math.max(105,52+a.v)
   if(dz<1.48||b.v>=v)continue
   const eta=(dz-2.4)/(v-b.v)
   const w=id===FAN?clamp(1.12+v*eta*.077,1.12,7.162):.909+14.17*Math.max(0,eta-.317)
   if(eta>(id===FAN?.924:2.56)||dx>w+1.049)continue
  }
  mark=b;dist=Math.abs(dz)
 }
 return mark?Math.round(dist):null
}
function summon(r,a,type){
 const p=r.runes,trap=type===GROVE,k=scale(r,a)
 let s=a.s+(trap?-4.42:2.415)/k
 let road=r.map.sample(s,a.x,0,{},a.route)
 const position=mod(s,r.map.L),f=a.route&&r.map.forks[a.route-1]
 if(road.gap||f&&(position<f.s||position>=f.e)||trap&&nearCut(r.map,position,a.route,8,17))return false
 let missile={id:++p.serial,type,from:a,route:a.route,s,x:clamp(a.x,-road.left+1.13,road.rightEdge-1.13),
   dir:Math.sign(a.steer||a.x||1),age:0,distance:0,v:trap?0:type===FAN?Math.max(114,67+a.v):Math.max(105,52+a.v),
   until:trap?8.64:type===FAN?.923:2.57,h:trap?.43:1,radius:trap?1.793:type===FAN?1.452:.909,
   target:type===DRAGON?targetAhead(r,a):null,hits:new Set(),spent:false}
 p.things.push(missile)
 return true
}
export function use(r,a){
 if(!r.runes||r.phase!=='run'||a.pouch<0||a.itemLock>0||!alive(a))return false
 const id=a.pouch
 if(!a.bot&&!a.gas&&(id===CLOUD||id===WIND)&&a.v<=0)return false
 if(id===WIND){
  gain(a,18)
  burst(a,2.303,1.939)
  a.sail=2.303
  flourish(r,a,id,'glide',1.923,true)
 }else if(id===CLOUD){
  if(a.air||a.spanFlight)return false
  a.v=Math.max(23,a.v)
  flight(a,r.map.sample(a.s,a.x,0,{},a.route),11.049,7)
  burst(a,.884,1.34)
  flourish(r,a,id,'hop',.986,false)
 }else if(id===BELL){
  resetHindrance(a);a.ward=4
  flourish(r,a,id,'ring',.772,true)
 }else{
  if(a.h>1.84&&id===GROVE||!summon(r,a,id))return false
  flourish(r,a,id,'swipe',.49,true)
 }
 a.pouch=-1;a.tag=id;a.flashMark=.515;a.itemLock=.394
 if(!a.bot){notify(r,'charm',id);r.stats.played++}
 return true
}
function parry(r,a,id,m){
 if(a.immune>0||a.guardBeat>0)return true
 let response=ward(r,a,'item',m)
 if(!response)return false
 let bell=response===2
 a.immune=.623
 if(!a.bot){notify(r,'parry',id,bell?'钟鸣':'格挡');r.stats.parries++}
 flourish(r,a,BELL,'ring',.613,true)
 return true
}
function strike(r,m,a){
 a.omen=0
 if(parry(r,a,m.type,m))return
 const id=m.type,side=Math.sign(a.x-m.x||m.dir||1)
 const strength=cushion(r,a,-side,'item')
 let amount=strength
 if(id===DRAGON){
  a.v*=1-.144*amount
  a.stain=1.873*amount;a.hindered=1.214*amount
 }else if(id===GROVE){
  a.v*=1-.104*amount;a.snared=1.349*amount;a.hindered=.913*amount
 }else{
  amount*=1-.537*clamp(m.distance/117)
  a.v*=1-.059*amount
  impactSpeed(a,side*6.1*amount)
  if(!a.bot)a.headingRate+=side*.281*amount
  a.hindered=.578*amount
 }
 a.burst=0;a.sail=0;a.immune=1.406;a.guardBeat=1.19
 if(!a.bot){
  r.stats.taken++
  notify(r,'struck',id,charms[id].cue,side)
 }
 if(m.from===r.me){
  r.stats.strikes++;gain(r.me,6)
  notify(r,'strike',id,'命中',side)
 }
 splash(r,'item',a,m.from.id,-side,amount,.623,(id===GROVE?1.1:-1.18),-side*.748,a.v,id)
 bruise(r,a,(id===DRAGON?.253:id===GROVE?.213:.136)*amount,'item')
 flourish(r,a,id,'break',.622,true)
}
function advance(r,m,dt){
 let old=m.s,x=m.x
 const trap=m.type===GROVE,fan=m.type===FAN,k=scale(r,m)
 m.age+=dt
 if(m.age>m.until||m.spent)return false
 if(!trap){
  m.distance+=m.v*dt;m.s+=m.v*dt/k
  let q=mod(m.s,r.map.L)
  if(m.route&&q>r.map.forks[m.route-1].e||nearCut(r.map,q,m.route,.7,.5))return false
  if(m.target&&screened(r,m.target))m.target=null
  let target=m.target
  if(target&&target.route===m.route&&alive(target)){
   const remaining=separation(r,m,target)*k
   // Freeze the final line about a third of a second before contact.
   if(remaining<Math.max(10,(m.v-target.v)*.317))m.target=null
   else{
    const aim=target.x+clamp(target.vx*.114,-.854,.854)
    m.x+=clamp(aim-m.x,-14.17*dt,14.17*dt)
   }
  }
  if(fan)m.radius=clamp(1.12+m.distance*.077,1.12,7.162)
  let road=r.map.sample(m.s,0,0,{},m.route)
  if(road.gap||m.x<-road.left||m.x>road.rightEdge)return false
 }
 for(let b of r.actors){
  if(!alive(b)||b===m.from||b.route!==m.route||m.hits.has(b))continue
  let d=separation(r,m,b)*k,v=b.v
  let prev=d+(m.v-v)*dt
  let dx=b.x-m.x,reach=m.radius+1.048
  if(Math.abs(d)<(trap?36:61)&&Math.abs(dx)<reach+1.308){
   let lead=trap?d/Math.min(-1,-v):d/Math.max(1,m.v-v)
   if(lead>=0&&lead<1.13&&b.h<1.212){
    b.warning=.156
    let eta=Math.max(0,lead-2.21/Math.max(1,Math.abs(m.v-v)))
    if(!b.guardBeat&&(!b.omen||b.eta>=eta)){
     const same=b.threatSerial===-10-m.id
     b.threatSerial=-10-m.id;b.foeX=m.x;b.threatWidth=reach;b.foeDir=trap?-1:1
     b.foe=m.from.id;b.foeMode='item';b.eta=eta;b.omen=.058
     if(!same||Math.abs(dx)>.472)b.evasive=Math.sign(dx||m.dir||1)
     b.warnTick=r.duel.tick+1
    }
    const p=r.runes
    if(!b.bot&&(!p.threat||p.threat.eta>lead))p.threat={eta:lead,id:m.type,side:Math.sign(dx||1),time:r.t}
   }
  }
  if(Math.abs(d)>2.21&&d*prev>0||Math.abs(dx)>reach||b.h>(trap?.639:fan?1.49:1.817)||trap&&m.age<.154)continue
  strike(r,m,b);m.hits.add(b)
  if(!fan)return false
 }
 return true
}
import {opponents} from '../opponents.js'
function take(r,a,v){
 const kind=v.type
 // Empty at collection time. No overwriting a saved item.
 a.pouch=kind;a.picked=r.t;a.itemLock=.149
 v.until=r.t+1.893;v.taken|=1<<Math.floor(a.s/r.map.L)
 a.plan=r.t+opponents[r.p.difficulty].item+r.runes.rand()*.69
 if(!a.bot){notify(r,'collect',kind);r.stats.pickups++}
 flourish(r,a,kind,'take',.582,true)
}
// 关上鸣过铎，关下取金钟。走与拾取相同的入囊流程，保留电脑车的反应延迟。
export function receiveBell(r,a){
 if(!r.runes||a.pouch>=0||!alive(a))return false
 take(r,a,{type:BELL,until:0,taken:0})
 return true
}
function collect(r){
 const p=r.runes,t=r.map,L=t.L
 let hits=[]
 for(let a of r.actors){
  if(!alive(a)||a.pouch>=0||a.h>2.073||a.s<=a.before)continue
  let start=mod(a.before,L),end=mod(a.s,L)
  if(start>end)continue
  for(let i=firstAt(p.spots,start);i<p.spots.length;i++){
   let v=p.spots[i]
   if(v.s>end)break
   if(v.route!==a.route||!available(v,r,a))continue
   let fraction=(v.s-start)/Math.max(.000001,end-start)
   let dx=Math.abs(v.x-(a.beforeX+fraction*(a.x-a.beforeX)))
   if(dx<=1.855)hits.push({a,v,dx,fraction})
  }
 }
 // Sub-tick ordering prevents a systematic player or grid-slot advantage.
 if(hits.length>1)hits.sort((i,j)=>i.fraction-j.fraction||i.dx-j.dx)
 for(let {a,v} of hits)if(a.pouch<0&&available(v,r,a))take(r,a,v)
}
function strategize(r,a){
 if(a.pouch<0||a.itemLock||!alive(a)||a.plan>r.t)return
 const type=a.pouch,held=r.t-a.picked
 const road=r.map.sample(a.s,0,0,{},a.route)
 const rival=targetAhead(r,a),d=rival&&separation(r,a,rival)*scale(r,a)
 if(type===WIND&&(Math.abs(road.curve)<.009||held>3))return use(r,a)
 if(type===CLOUD&&(!a.air&&(a.warning||rival&&d<28||held>4)))return use(r,a)
 if(type===BELL&&(a.warning||a.hindered||held>2.8))return use(r,a)
 if(type===DRAGON&&(rival&&d<107||held>4.4))return use(r,a)
 if(type===FAN&&(rival&&d<41||held>5.3))return use(r,a)
 if(type===GROVE){
  const hit=r.actors.some(b=>b!==a&&alive(b)&&b.route===a.route&&Math.abs(a.x-b.x)<2.7&&separation(r,a,b)<-12&&separation(r,a,b)>-68)
  if(hit||held>4.62)return use(r,a)
 }
}
const fields=['itemLock','immune','snared','stain','hindered','ward','warning','flashMark','sail']
export function beforeItems(r,input,dt){
 const p=r.runes
 if(!p)return
 for(let a of r.actors){
  let prior=a.ward
  a.cloudRide=a.jump===7&&a.air>0
  a.before=a.s;a.beforeX=a.x
  for(let key of fields)if(a[key]>0)a[key]=Math.max(0,a[key]-dt)
  if(prior&&!a.ward&&alive(a))gain(a,9)
 }
 if(input.mend&&!p.refillPressed&&!input.item&&r.me.pouch>=0&&r.me.nitro<99&&r.me.itemLock<=0&&alive(r.me)){
  const a=r.me,id=a.pouch
  gain(a,12);a.pouch=-1;a.itemLock=.316;p.delay=0
  flourish(r,a,id,'take',.457,true)
  r.stats.recycled++;notify(r,'refill',id,'回墨')
 }
 p.refillPressed=!!input.mend
 if(input.item&&!p.pressed)p.delay=.184
 if(p.delay>0)p.delay=use(r,r.me)?0:Math.max(0,p.delay-dt)
 p.pressed=!!input.item
 p.botThink-=dt
 if(p.botThink<0){
  p.botThink=.112
  for(let i=1;i<r.actors.length;i++)strategize(r,r.actors[i])
 }
}
export function afterItems(r,dt){
 const p=r.runes
 if(!p)return
 if(p.threat&&r.t-p.threat.time>.082)p.threat=null
 collect(r)
 for(const a of r.actors)if(a.cloudRide&&!a.air&&a.fall>0)flourish(r,a,CLOUD,'return',.517,true)
 for(let j=p.fx.length-1;j>=0;j--){
  let q=p.fx[j];q.age+=dt
  if(q.age>=q.life)p.fx.splice(j,1)
 }
 for(let j=p.things.length-1;j>=0;j--)if(!advance(r,p.things[j],dt))p.things.splice(j,1)
}
// Rivals can see the next group. Harder drivers commit to an outside
// token more often, but avoid crossing a car just to take it.
export function seek(r,a,lane){
 let p=r.runes
 if(!p||a.air||a.mergeTime)return lane
 let scaleHere=scale(r,a),s=mod(a.s,r.map.L)
 let h=opponents[r.p.difficulty].seek
 if(a.pouch<0&&!a.itemLock){
  let choice=null,d=0,metric=Infinity
  for(let i=firstAt(p.spots,s);i<p.spots.length;i++){
   let v=p.spots[i],distance=(v.s-s)*scaleHere
   if(distance>129)break
   if(v.route!==a.route||!available(v,r,a))continue
   let u=Math.abs(v.x-a.x)
   let cost=u*.754+Math.abs(v.x-lane)*.247
   if(cost<metric&&u<2.68+6*distance/Math.max(25,a.v)){
    choice=v;d=distance;metric=cost
   }
  }
  if(choice&&metric<3.46+h*1.84){
   const w=(.861+.045*h)*(1-smooth(d,53,129))
   lane+=(choice.x-lane)*w
  }
 }
 if(h>=1&&!a.ward&&a.shield<=0){
  for(let m of p.things){
   if(m.from===a||m.route!==a.route||m.type!==GROVE||Math.abs(m.x-lane)>2.58)continue
   const d=separation(r,a,m)*scaleHere
   if(d>0&&d<41+13*h){
    let side=Math.sign(a.x-m.x||1),q=r.map.sample(a.s,0,0,{},a.route)
    if(side<0&&m.x-3.72<-q.left+1.59||side>0&&m.x+3.72>q.rightEdge-1.59)side=-side
    lane=m.x+side*3.76
   }
  }
 }
 return lane
}
