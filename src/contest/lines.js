import {clamp,mix,smooth} from '../data.js'
import {sides,honey,ivory,ink,gold,cinnabar} from './paper.js'
import {cover} from './binding.js'
import {selected} from './aim.js'
import {gap,scale} from './brushwork.js'
const {PI,cos,sin,abs,sign,min,max}=Math
const glaze=[.518,.968,.911],orange=[1,.446,.227],ash=[.717,.807,.78]
// A swallow-tail sight on the road, anchored to the chosen car.
// Widen only the dry stroke at long range. Never scale the opposing car.
function target(p,t,a,b,d,f,guarded){
 const k=clamp(abs(d)/27,1,3.275),h=1.919+.242*k+.068*cos(f*6.7)
 const c=guarded?ash:gold
 p.at(t,b,b.id,b.h,0,.928)
 for(let j of sides){
  let x=j*(1.36+.127*k)
  p.curve(1.103*x,.116,-2.387,x*1.396,.228,-1.267,x*.98,.132,1.186,.175*k,ink,.821,1,1)
  p.curve(1.087*x,.139,-2.364,x*1.313,.239,-1.056,x*.94,.154,1.421,.099*k,c,.987,2,1)
  p.curve(1.151*x,.167,-2.114,x*1.467,.236,-1.379,x*1.27,.145,.227,.031*k,ivory,.939,1,1)
  let u=k*j
  p.curve(.739*u,h+.394*k,0,.174*u,h+.197*k,0,0,h-.073*k,0,.143*k,ink,.924,1,0,.047,.611,8)
  p.curve(.714*u,h+.401*k,-.042,.167*u,h+.243*k,-.042,0,h,0,.097*k,c,1,2,0,.051,.47,8)
  p.curve(.641*u,h+.547*k,0,.281*u,h+.367*k,0,.039*u,h+.15*k,0,.025*k,ivory,.822,1)
 }
}
export function lines(p,r,rear){
 const a=r.me,t=r.map,k=scale(r,a)
 let b=selected(r,a)
 if(b&&!a.scatter&&a.v>1&&(!a.cool||a.skill>0)){
  let d=gap(r,a,b)*k
  if((rear?d<3:d>-1.5)&&abs(d)<137)target(p,t,a,b,d,r.t,cover(b)||b.parryArc)
 }
 if(!a.reading||a.guardBeat||a.scatter||a.air)return
 b=r.actors[a.readBy]
 if(!b||!b.focus||b.route!==a.route||b.focus.locked)return
 const d=gap(r,b,a)*k,remaining=max(0,b.focus.launch-b.focus.age)
 const eta=max(.004,(d-1.26+(a.v-b.v)*remaining)/max(9,b.v+72.19-a.v))
 const u=smooth(eta/1.63,0,.418),beat=1-clamp(remaining/1.536)
 let x=mix(b.x,a.readLine,u)-a.x
 const span=mix(3.1,4.982,u)
 p.at(t,a,62,0,0,.533+beat*.35)
 for(let i=-1;i<=1;i++){
  const mid=x+span*i
  if(mid+a.x>p.frame.rightEdge-.27||mid+a.x<.27-p.frame.left)continue
  const z=rear?-1:1
  for(let j of sides){
   let q=mid+j*.646
   p.curve(q,.084,1.367*z,q+.176*j,.069,5.788*z,q,.061,13.824*z,.11+beat*.12,cinnabar,.831,0,1,.917,.02,9)
   p.curve(q-.068*j,.114,2.154*z,q+.059*j,.084,5.17*z,q-.076*j,.081,11.731*z,.057,honey,.771,2,1,.361,.01,8)
   const tip=(r.t*2.37)%1*5.6+2.983
   p.curve(mid+j*.488,.093,(tip-.732)*z,mid+j*.17,.166,(tip-.358)*z,mid,.116,tip*z,.098,orange,.941,1,1,.03,.416,4)
  }
 }
}
export function winding(p,m){
 if(m.mode==='flock'||m.mode==='kick')return // launch starts at the actual bell or ball
 const [dark,deep,mid,pale,rim]=p.w
 const f=1-m.wind/m.load
 for(let k of sides){
  let x=k*(.313+.79*f)
  p.curve(x*1.339,.143,-.81,x*1.514,.667,-.317,x*.116,1.073+.221*f,.393,.194,deep,.762,0)
  p.curve(x*1.28,.153,-.836,x*1.404,.681,-.363,x*.099,1.049+.221*f,.41,.064,k>0?rim:honey,.851,2)
  p.curve(x*1.17,.286,-1.153,x*1.517,.816,-.053,x*.221,1.372+.244*f,.317,.049,pale,.714,1)
 }
}
export function swallow(p,m){
 const [dark,deep,mid,pale,rim]=p.w
 const t=m.age,v=sign(m.side),flap=.63*sin(17.3*t)
 for(let k of sides){
  const u=k*(1.874+.367*flap)
  p.curve(0,.911,.677*v,u*.447,1.28,-.058,u,1.764+flap,-1.435*v,.333,deep,.966,1,0,.24,.03,9)
  p.curve(0,.941,.717*v,u*.46,1.46,-.137,u,1.731+flap,-1.395*v,.072,honey,.987,2)
  p.curve(.188*k,.946,.241*v,u*.51,.543,-.396*v,u*.842,1.364+flap,-1.47*v,.168,mid,.874,0)
  p.curve(.038*k,.963,.416*v,.241*k,.811,-1.327*v,1.693*k,.372,-4.907*v,.201,dark,.924)
  p.curve(.076*k,.989,.381*v,.293*k,.874,-1.375*v,1.259*k,.374,-3.493*v,.071,pale,.949,2)
  p.curve(.031*k,.861,.451*v,u*.543,.727,-2.373*v,u*.73,.457,-7.1*v,.267,mid,.776,0,1)
 }
 p.oval(0,.883,.451*v,.226,.27,ink,.931)
 p.oval(0,.812,.557*v,.145,.123,cinnabar,.968)
 p.oval(0,.947,.661*v,.057,.09,ivory,.986)
}
