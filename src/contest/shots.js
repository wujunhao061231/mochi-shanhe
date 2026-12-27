import {stones,swordCourt} from './paintArena.js'
import {summonFox} from './paperSpirits.js'
import {unleash} from './newSchool.js'
import {wovenTrack,roar,kiteThread} from './riverArts.js'
import {starfall,chord,redSweep} from './ceremony.js'
import {margins} from './tracery.js'
import {blades,surge} from './woodwinds.js'
import {procession,fireFeather,landingSilk,snowTrace} from './porcelain.js'
import {foxPrint} from './spirits.js'
import {stoneHazard,impression,flyingType,abacusShot,wetArc} from './scholar.js'
import {silkSweep} from './stagecraft.js'
import {yang} from './workshop.js'
import {dune,ballWake} from './fields.js'
import {inkFront} from './wet.js'
import {TAU} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {sides,honey,ivory,milk,ink,gold,cinnabar} from './paper.js'
import {totem,tally,bud,loong,ribbon,petal,swell,xiuball,knot,halves,slip,tassel} from './ornament.js'
const {abs,PI,cos,sin}=Math
const floor=PI/2
function echoes(p,m,x,d,t,w){
 const [dark,deep,mid,pale,rim]=p.w
 const id=m.id
 const burst=id===50||id===19
 const ink=id===38?gold:id===2?pale:mid
 let amp=smooth(1-d,0,.43)
 // A wavering water line carries the sound at ground level. The ridge
 // stays open above eye height and under overhead bridges.
 for(let k of sides)for(let j=0;j<(p.low?1:3);j++){
  let line=j===1||j===2
  let r=w*(1-j*.08),q=t*.71+j*.19+(k<0?PI:0)
  p.ring(x,.221+.143*j,0,r,r,.07+(line?.037:.26)*amp,
   line?j===1?honey:deep:ink,.819,floor,.113*k,q,2.98,line?2:0,p.low?12:24,true)
  if(j===0&&!p.low){
   p.ring(x,.663+sin(t*9.36)*.168,0,r*.99,r,.05,pale,amp*.838,floor+.026,q*.09,q+.178,2.914,1,21,true)
  }
 }
 const n=p.low?5:burst?14:10
 for(let i=0;i<n;i++){
  let angle=TAU*i/n+t*.391+(p.inkTail?.phase||0),q=cos(angle)*w,z=sin(angle)*w
  let h=.171+.814*(.5+.413*cos(angle*3+t*9))*(1.11-d)
  p.path([[q*.891,.12,z*.891,.227],[q,h,z,.139],[q*1.031,h+.617*amp,z,.003]],i%3?ink:honey,.838*amp,0)
 }
}
function trail(p,m,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 const w=m.w
 switch(m.id){
  case 1:return fireFeather(p,m,t)
  case 4:return snowTrace(p,m,d,t)
  case 16:return wovenTrack(p,m,t)
  case 21:return kiteThread(p,m,t)
  case 48:return stoneHazard(p,m,t)
  case 50:return impression(p,m,t,d)
  case 56:return foxPrint(p,m,t,d)
 }
 p.ring(0,.085,0,w,w*.979,.077,mid,.821,floor,.19,1.646*t,5.37,0,21,true)
}
function flare(p,m,d,t){
 const [dark,deep,mid,pale,rim]=p.w
 let x=m.width
 const height=.816
 // Curvature increases towards the tips while the active front stays
 // within the longitudinal collision interval.
 const n=p.low?1:3
 for(let j=0;j<n;j++){
  const thin=j===1
  let stroke=thin?.046:.319
  for(let i=0;i<=19;i++){
   const u=i/19,l=2*u-1,dx=l*x
   let h=(height+.212*j)*(1-l*l*.639)+.121*sin(t*6+l*6+j+(p.inkTail?.phase||0))
   let z=-1.494*l*l-.48*j+.181*sin(l*3+t)
   p.edge(dx,h,z,.036,stroke*sin(u*PI),stroke*1.241*sin(u*PI),j===0?deep:j%2?honey:mid,thin?.946:.813,u*1.71,thin?2:0,!i)
  }
 }
 switch(m.id){
  case 35:
   for(let k of sides)p.ring(k*.521,1.372,0,.731,.731,.166,deep,.926,.21,t,t*9,5.69,0,13,true)
   break
  case 44:yang(p,m,d,t);break
 }
}
export function attack(p,m){
 const [dark,deep,mid,pale,rim,light]=p.w
 let t=m.age,d=t/m.life,k=m.side||1
 if(m.id>=64)return unleash(p,m)
 if(m.id===19&&m.mode==='fan')return roar(p,m,t,d)
 if(m.id===12&&m.mode==='fan')return chord(p,m,t,d)
 if(m.id===9&&m.mode==='fan')return surge(p,m,t,d)
 if(m.id===40&&m.mode==='back')return dune(p,m,t,d)
 if(m.id===29&&m.mode==='back')return inkFront(p,m,d,t)
 if(m.mode==='swordRain')return swordCourt(p,m)
 if(m.mode==='board')return stones(p,m)
 if(m.mode==='foxGate')return summonFox(p,m,t)
 if(m.mode==='trail'){
  margins(p,m,p.w[1],p.w[4]);trail(p,m,d,t);return
 }
 if(m.mode==='ring'){echoes(p,m,0,d,t,m.radius);return}
 if(m.mode==='fan'||m.mode==='back'){flare(p,m,d,t);return}
 if(m.mode==='slice'){
  if(m.id===13)return redSweep(p,m,t,k)
  if(m.id===3)return landingSilk(p,m,t,k)
  if(m.id===36)return silkSweep(p,m,t,k)
  if(m.id===32)totem(p,0,1,0,.916,t,32)
  else ribbon(p,-k,.117,.696,.341,2.98,.341,t*1.54,mid,rim,1.31)
  p.curve(-k*2,.169,-2,k*1.936,.857,-.43,.348*k,1.93,1.43,.161,deep,.918)
  p.curve(-k*1.91,.217,-2,k*2.126,.956,-.48,.349*k,1.96,1.51,.042,honey,.944,2)
  return
 }
 switch(m.mode){
  case 'dragon':return procession(p,m,t)
  case 'leaf':return blades(p,m,t,k)
  case 'tiger':
   tally(p,k,0,1.112,0,1.148,t)
   p.curve(k*.42,.767,.019,k*1.758,1.06,-2,k*2.941,.71,-5.31,.418,deep,.822,0)
   if(d<.81){
    let x=m.origin-m.x
    p.path([[0,.14,0,.038],[x,.141,0,.093]],cinnabar,.821,0,1)
    p.ring(x,.112,0,1.62,2.44,.071,gold,.845,floor,0,t*2,4.171,2,14,true)
   }
   break
  case 'bead':return abacusShot(p,m,t,d)
  case 'knot':
   knot(p,0,1.07,0,1.206,t,t*1.93+(p.inkTail?.phase||0))
   for(let j of sides)ribbon(p,j,0,1,0,6.171,.105,t*2.12,j>0?mid:deep,honey,.827)
   break
  case 'fall':return starfall(p,m,t,d)
  case 'ball':
   ballWake(p,m,t,k)
   xiuball(p,0,1.09+.182*sin(t*6.39),0,.858,t*1.58)
   break
  case 'type':return flyingType(p,m,t,d)
  case 'arc':return wetArc(p,m,t,d)
 }
}
