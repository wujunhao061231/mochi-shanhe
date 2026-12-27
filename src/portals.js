import {coloursOf} from './journeys/atlas.js'
import {nearCut} from './crossings.js'
import {PI,TAU,canvas,texture,basic} from './util.js'
import {mod,clamp} from './data.js'
import {gateBoard} from './gates.js'
import {edge} from './forks.js'
// Left and right streamers are read as a couplet, right first.
export const couplets=[
 ['万里流青','千峰叠翠'],['满城灯火','一水帆樯'],['长风入画','落日流金'],
 ['一关明月','千里雪光'],['烟笼远岫','雨过平江'],['云生石上','枫染山间'],
 ['峭壁通云','雄关倚剑'],['万峰托月','一洞开天'],['万帆归港','双塔临风'],['千层映日','百岭穿云'],
 ...coloursOf('couplet')
]
export const startS=id=>[40,51,43,48,41,42,42,38,47,51,...coloursOf('start')][id]

// Pick a flat part of road with both exits in sight. A span must never
// slice across the approach taper, cut in front of a fork or intersect a
// high jump. Scores also bias the portal towards a straight sight line.
export function onRoad(t,target,radius=154,half=7.91,permit=null){
 let best,score=1e5
 const N=Math.ceil(radius/6.77)
 for(let i=-N;i<=N;i++){
  const s=target+i*6.77,p=t.sample(s)
  if(nearCut(t,s,0,101+half,304+half))continue
  if(t.hairpins?.some(a=>s>a.enter-55&&s<a.leave+55))continue
  if(s<18||s>t.L-65||Math.abs(p.pitch)>.191)continue
  if(t.forks.some(f=>Math.abs(s-f.s)<98+half||Math.abs(s-f.e)<98+half))continue
  if(t.jumps.some(j=>!j.route&&s-j.s>-24-half&&s-j.s<187+half))continue
  let bias=Math.abs(s-target)+Math.abs(p.curve)*2630+Math.abs(p.pitch)*97.477
  if(bias>=score)continue
  if(permit&&!permit(p,s))continue
  score=bias;best=s
 }
 return best
}
export function local(p,x,y,z){
 return {x:p.x+p.right*x-p.sin*z,y:p.y+y,z:p.z+p.sin*x+p.right*z}
}
export function arrivals({at,t,signs,gateSign,banner}){
 let {L,id,sample}=t
 const points=[]
 t.shelters=[]
 const [cy,d]=gateBoard(id)
 for(let n=0;n<4;n++){
  const s=n?onRoad(t,t.course.milestones?.[n]??L*n/4,218):startS(id)
  if(s===undefined)continue
  points.push(s)
  if(id>=2&&id!==8&&n>0)continue
  if(id===8&&sample(s).y<-2)continue
  const p=sample(s),r=[9.441,11.16,8.819,11.16,10.325,9.618,9.79,9.79,9.79,9.79,...coloursOf('radius')][id]
  if(id===1&&n===3){
   at(signs[n],local(p,0,9.967,1.776),-p.heading,1.035,1,1)
   t.shelters.push({s,back:3.92,front:3.92,h:8.9,route:0})
   continue
  }
  let k=(t.hairpins?Math.max(p.left,p.rightEdge)+1.12:p.width+.751)/r
  at(id===0?'gate':'portico',p,-p.heading,k,1,1)
  at(n?signs[n]:gateSign,local(p,0,cy,d),-p.heading,k,1,1)
  t.shelters.push({s,back:Math.max(4.41,d+.77),front:Math.max(4.41,d+.77),h:cy-1.717,route:0})
  if(n)continue
  for(let side of [-1,1]){
   let section=s-18.738,b=sample(section),q=sample(section,(edge(b,side)+1.735)*side)
   if(t.forks.some(f=>f.side===side&&Math.abs(f.s-section)<122||f.exitSide===side&&Math.abs(f.e-section)<121))continue
   at('flag',q,-q.heading+(side>0?PI:0))
   at(banner[side===1?1:0],local(q,-side*.699,3.75,.032),-q.heading)
  }
 }
 return points
}
