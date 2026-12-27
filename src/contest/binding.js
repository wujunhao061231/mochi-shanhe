import {CARS,clamp,smooth} from '../data.js'
import {resetHindrance} from '../pickup/catalog.js'
import {splash,parting} from './brushwork.js'
import {aboveFence} from '../guardrail.js'

// 车身只保留短时墨痕。撞栏不会累计撞击次数、打断技能或触发重生。
export function bind(a){
 return Object.assign(a,{washBeat:0,washCause:0,washSide:0,posted:null,lockSlot:-1,lockETA:0,lockX:0,lockRange:0,calls:[],fray:0,brushHit:0,weak:0,scatter:0,rebound:0,dryDelay:0,
  railGrace:0,rubbing:0,pressVel:0,crowdGrace:0,sealGrace:0,guardBeat:0,veil:0,
  parryArc:0,parryHeld:false,parryLock:0,reply:0,answerTo:-1,replySide:1,skimLock:0,threatSerial:-1,reading:0,readBy:-1,readTime:0,readLine:0,warnTick:-1,foeMode:'',foeDir:0,foeX:0,threatWidth:0,
  dragTime:0,dragLoad:0,hinderGrip:0,leash:0,blindBoost:0,shielded:0,smokeTime:0,forge:0,brace:0,omen:0,eta:0,evasive:0,foe:-1})
}
export const absent=a=>!!(a.done||a.out||a.scatter||a.rebound>.59||a.isGhost)
export const untouchable=(a,time=0)=>!!(a.shield>time||a.rebound>time||a.scatter>time||a.skill>time&&a.id===5)
export function mend(a,by=1){
 a.fray=Math.max(0,(a.fray||0)-by)
 if(!a.fray)a.dryDelay=0
}
export function cleanse(a){
 resetHindrance(a)
 a.foxBind=null;a.eclipse=null
 a.dragTime=a.dragLoad=a.hinderGrip=a.leash=a.blindBoost=a.smokeTime=0
}
export function bruise(r,a,amount,kind,side=0){
 if(kind==='body'||absent(a)||untouchable(a)||a.isGhost||amount<=0||aboveFence(a))return 0
 const gate=kind==='rail'?'railGrace':'sealGrace'
 if(a[gate]>0)return 0
 a[gate]=kind==='rail'?.457:.398
 // Human and rival use the same mass and absorption law.
 let cost=amount/Math.pow(CARS[a.id].mass,.57)
 if(kind==='rail'&&a.id>=67&&amount>.058)cost*=cushion(r,a,side||Math.sign(a.x||1),kind)
 let b=a.focus
 if(a.brace>0)cost*=.39
 if(a.skill>0&&b){
  const n=b.count
  if(a.id===25&&b.count>0){
   b.count--;b.msg='承托';b.glow=.63;cost*=.273
  }else if(a.id===41&&b.count>0){
   b.count--;b.msg='禾穗卸力';b.glow=.656;cost*=.215
  }else if(a.id===57&&b.count>0){
   b.count--;b.msg='龟甲卸力';b.glow=.667;cost*=.152
   a.shield=Math.max(.7,a.shield);a.nitro=Math.min(100,a.nitro+9)
  }else if(a.id===54)cost*=.583
  if(b.count<n)parting(r,a,side||Math.sign(a.x||1),kind)
 }
 a.fray=clamp((a.fray||0)+cost,0,.892)
 // 车速损失只由接触瞬间和贴墙摩擦承担，不再叠加技能的持续减速。
 if(kind!=='rail')a.weak=Math.max(a.weak||0,smooth(cost,.085,.601)*.75)
 a.brushHit=Math.max(a.brushHit,kind==='rail'?.13:.368);a.dryDelay=kind==='rail'?.72:1.41
 return cost
}
export function railPressure(r,a,strength,normal,speed=Math.abs(a.v)){
 if(speed<4||aboveFence(a)||a.railGrace||untouchable(a)||absent(a))return
 const d=Math.sign(a.x||1)
 const load=(.016+.116*strength)*smooth(speed,3,41)
 if(strength>.15)splash(r,'rail',a,a.id,d,.14+.55*strength,.357,.73,d*CARS[a.id].width,speed*.662)
 bruise(r,a,load,'rail',d)
}
const timers=['washBeat','brushHit','weak','dryDelay','railGrace','crowdGrace','sealGrace','guardBeat','rebound',
 'veil','dragTime','hinderGrip','leash','blindBoost','shielded','smokeTime','forge','brace','omen','reading','reply','parryArc','parryLock','skimLock']
export function tickWear(a,dt){
 if(a.pressVel)a.pressVel=Math.abs(a.pressVel)<.036?0:a.pressVel*Math.exp(-7.77*dt)
 for(let key of timers)if(a[key]>0)a[key]=Math.max(0,a[key]-dt)
 if(a.posted)for(let i=0;i<3;i++)a.posted[i]=Math.max(0,a.posted[i]-dt)
 if(a.fray&&!a.dryDelay)a.fray=Math.max(0,a.fray-dt*(.196+.049*smooth(a.v,5,55)))
}

// One source for the car's automatic ward and both painters of the
// targeting brush. Manual G counters are optional and handled first.
// The lookahead is only used to colour a predicted incoming stroke.
export function cover(a,inTime=0){
 if(a.immune>inTime||a.guardBeat>inTime)return 'immune'
 const b=a.skill>inTime&&a.focus,id=a.id
 if(untouchable(a,inTime))return 'guard'
 if(a.veil>inTime)return 'veil'
 if(b){
  if(!b.fired&&b.count>0&&(id===84||id===91||id===92))return id===84?'peacock':id===91?'pine':'bridge'
  if(id===85&&b.storm&&b.age+inTime>=b.chargeAt+.293&&b.age+inTime<b.chargeAt+b.arcLife)return 'thunder'
  if(id===67&&!b.fired&&b.count>0)return 'mortise'
  if(id===73&&!b.fired&&b.coating&&b.reflect>b.age+inTime)return 'mirror'
  if(id===22&&b.petals>0)return 'lotus'
  if(id===28&&b.charge>.24)return 'fan'
  if(id===42&&!b.fired&&!b.unfurled)return 'rain'
  if(id===44&&!b.fired&&!b.count)return 'yin'
  if((id===25||id===41||id===57)&&b.count>0)return 'layer'
 }
 if(a.shielded>inTime)return 'shelter'
 if(a.ward>inTime)return 'bell'
 return ''
}

// A slip, a blow and a hard collision consume the same reserve.
// Values below 1 are partial absorption; follow-through remains visible.
export function cushion(r,a,side,kind){
 const b=a.skill&&a.focus
 if(!b||b.fired||aboveFence(a)&&kind==='rail')return 1
 const id=a.id
 let scale=1
 if(id===71){
  if(b.water>=1&&b.age>=(b.spilledAt??-1)+.382){
   b.water=Math.max(0,b.water-1);b.count=Math.floor(b.water);b.charge=b.water/3
   b.msg='漏刻';b.glow=.437;b.spilledAt=b.age
   if(!a.bot)r.events.push({type:'touchTone',val:id,pitch:-1,side})
  }
  return 1
 }
 if(id===91&&b.count>0&&kind==='rail'){
  b.count--;b.msg='松针';scale=.213
 }else if(id===67&&b.count>0){
  b.count--;b.msg='退榫'
  a.nitro=clamp(a.nitro+8,0,100);scale=.219
 }else if(id===73&&b.coating>0){
  b.coating=0;b.fired=true;b.msg='卸光';b.count=1;scale=.429
 }else if(id===76&&b.count>0){
  b.count--;b.msg='落绒';scale=.393
 }else if(id===77&&b.count>0){
  b.count--;b.msg='抵角';scale=.412
 }else return 1
 b.glow=.568
 parting(r,a,side,kind)
 return scale
}
