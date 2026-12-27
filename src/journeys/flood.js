// 春潮破杩。赛道没有吸引车头的目标点。横漂真正扫过金绳才解开竹索。
// 车手、浪、岸边杩槎与路面用同一条波前。后车能借上前车的浪；错过
// 主峰可走第二道白水，不能原地等浪刷氮气。
import {smooth,clamp,mix,mod} from '../data.js'
import {notice,ink} from '../workScore.js'
import {burst} from '../moves.js'
const {abs,sin,cos,min,max,floor,sign}=Math

export const dams={
 entry:3427,cord:3476,close:3567,gate:3558,
 release:5.66,slip:.102,hold:.301,delay:.584,
 distance:46.35,period:13.53,reach:3918,
 wake:38.6,span:15.64,train:3,gift:23.4
}
const c=dams
export const channelX=s=>-4.027*cos((s-3548)*.01684)
export const springFront=(w,t)=>w.start+(t-w.at)*w.rate
export function frontFit(w,t,s,x){
 if(!w||t<w.at||s>c.reach||s<w.start-18)return 0
 const head=springFront(w,t)-s
 const dx=x-channelX(s)
 const lag=head+.046*dx*dx
 const train=clamp(floor(lag/c.wake+.5),0,c.train-1)
 const reach=1-smooth(abs(lag-train*c.wake),c.span*.44,c.span)
 const span=1-smooth(abs(dx),5.61,12.04)
 return span*reach*(1-smooth(s,c.reach-32,c.reach))
}
function ride(r,a,b,s,d,ready){
 const w=r.works?.flood
 if(!w||!ready||!a.gas||a.brake||a.v<13||a.hit||d<=0||d>1.85)return
 const amp=frontFit(w,r.t,s,a.x)
 b.fit=amp
 if(!amp)return
 b.ride+=d*amp
 // 落在白水上才有推力，上坡减速后即使主峰过了也有一次回接机会。
 burst(a,.174,amp*(a.bot?.658:.744))
 if(b.caught||b.ride<c.gift)return
 b.borrowed=w.who!==a.slot
 b.caught=r.t
 ink(a,11)
 notice(r,a,s,'kai',b.borrowed?'share':'catch',a.x)
}
// 同一笔横切要连续。离地、停住、倒退、离开赛道、技能换位都不能把两次
// 半笔并成一次。已通过的里程与每圈的奖励仍保留，后车可独立借水。
function followStroke(r,b,q,dt){
 if(b.active&&(abs(r.t-b.frame-dt)>.00001||abs(q-b.last)>.078))b.active=0
 b.frame=r.t
}
function cut(r,a,b,log,s,q,ready,dt){
 const slide=ready&&a.gas&&!a.hit&&!a.brake&&!a.air&&a.slideDir<0&&a.driftTime>0&&a.v>=16&&
  a.slipAngle< -c.slip&&a.crowdGrace<=.035&&!a.dodge&&a.x> -11.37
 if(!slide||s-q>=1.78){b.active=0;return}
 if(!b.active){
  b.active=r.t;b.outer=b.lastX=a.x;b.start=s;b.ticks=0
 }
 if(abs(b.lastX-a.x)>(abs(a.vx)+1.557)*dt+.021){b.active=0;return}
 b.outer=max(b.outer,a.x);b.lastX=a.x
 const shift=b.outer-a.x
 b.ticks+=dt
 b.best=max(b.best,shift)
 if(s<c.cord||b.ticks<c.hold||shift<c.release||a.x>1.72)return
 b.cut=r.t;b.at=s;b.mark=shift
 const prev=r.works.flood
 if(prev&&r.t-prev.at<c.period&&springFront(prev,r.t)<c.reach+c.wake*c.train){
  // 后到者一样能横切绳尾，主浪已被放走时使用绳尾的余力。
  ink(a,6)
  burst(a,.47,.641)
  notice(r,a,s,'kai','slack',a.x)
  return
 }
 const wave=r.works.flood={start:s+6.193,rate:clamp(a.v+.328,39.845,73.61),at:r.t,who:a.slot,lap:log.lap}
 b.opened=wave.at
 notice(r,a,s,'kai','part',a.x)
}
function sluice(r,a,log,s,q,ready,dt){
 const b=log.works??={active:0,last:c.entry,opened:0,cut:0,best:0,ride:0,caught:0,fit:0}
 b.fit=0
 const d=s-max(q,b.last)
 followStroke(r,b,q,dt)
 if(d<=0||a.v<=0)b.active=0
 if(d<=0)return
 b.last=s
 if(!b.cut&&s<c.close)cut(r,a,b,log,s,q,ready,dt)
 ride(r,a,b,s,d,ready)
 if(!b.gift&&b.ride>76.18&&b.fit>.43){
  b.gift=r.t
  ink(a,9)
  burst(a,.826,1.091)
  notice(r,a,s,'kai','crest',a.x)
 }
}

// 飞沙堰。两处急流随弯向分别把砂推向左右岸。刚被切开的水口会保留数秒，
// 后车可过淤砂。外抛力只在可见砂带内起作用，不校正车辆朝向。
export const gyres=[
 {s:5218,side:1,wide:102,off:0},
 {s:5521,side:-1,wide:83,off:2.735}
]
export const sandAxis=(v,s,t)=>v.side*(.885+.033*(s-v.s)+2.785*sin(.0391*(s-v.s)-1.294*t+v.off))
export function fanShape(v,s,x,t){
 const len=1-smooth(abs(s-v.s),.437*v.wide,v.wide)
 const cross=1-smooth(abs(x-sandAxis(v,s,t)),2.65,6.41)
 return len*cross
}
export const rinseFactor=(v,t)=>!v?0:smooth(t-v.t,.01,.219)*(1-smooth(t-v.t,3.121,4.657))
export function sediment(r,a,road){
 if(a.air||a.h>.081||a.route||a.v<.33||a.scatter)return
 const s=mod(a.s,r.map.L)
 if(s<5106||s>5614)return
 const i=s<5380?0:1,v=gyres[i]
 const load=fanShape(v,s,a.x,r.t)
 if(!load)return
 const cutting=a.driftTime>.039&&a.slideDir===-v.side&&a.vx*v.side<-.75
 const clean=rinseFactor(r.works.plumes?.[i],r.t)
 const mass=load*(1-.944*clean)*smooth(a.v,3.94,47)
 road.waterLoad=mass*v.side*(cutting?.714:4.249)
 road.foamRun=mass*(cutting?.363:2.481)
}
function spinWater(r,a,log,s,q,ready,dt){
 const i=s<5380?0:1,v=gyres[i],side=v.side
 if(abs(s-v.s)>v.wide+13)return
 const sw=log.sand??={count:0,passed:0,tail:[]}
 const b=sw.tail[i]??={active:0,best:0,last:0,wet:0,cut:0,track:0,past:false}
 if(b.cut||b.past)return
 const ok=s>b.last&&s-q<=1.73&&ready&&!a.hit&&a.crowdGrace<.041&&a.v>16&&a.gas&&!a.brake&&!a.dodge
 followStroke(r,b,q,dt)
 if(!ok)b.active=0
 b.last=max(b.last,s)
 if(!ok)return
 const load=fanShape(v,s,a.x,r.t)
 if(load>.1)b.wet+=(s-q)*load
 if(!b.cleared&&load>.223&&rinseFactor(r.works.plumes?.[i],r.t)>.637){
  b.cleared=true;sw.passed++
 }
 if(!a.driftTime||a.slideDir!==-side||a.slipAngle*side>-.086){b.active=0;return}
 if(!b.active){b.active=r.t;b.x=b.max=side*a.x;b.track=0}
 const x=a.x*side
 if(abs(x-b.x)>(abs(a.vx)+1.864)*dt+.017){b.active=0;return}
 b.x=x;b.max=max(x,b.max);b.track+=load*(s-q)
 const shift=b.max-x
 b.best=max(b.best,shift)
 if(shift<4.74||b.track<6.89||r.t-b.active<.27||x>.65)return
 b.cut=r.t;b.at=s;b.lip=a.x;b.width=shift
 sw.count++
 const readyBefore=r.works.plumes??=[null,null]
 const relay=rinseFactor(readyBefore[i],r.t)>.51
 if(!relay)readyBefore[i]={t:r.t,at:s,who:a.slot,x:a.x}
 ink(a,relay?9:12)
 burst(a,sw.count===2?1.285:.71,sw.count===2?1.279:.854)
 notice(r,a,s,'sha',sw.count===2?'turn':side>0?'sweep':'spiral',a.x)
}

// 宝瓶口。两股水在石门内并到一起。顺水入槽，压进窄口，再沿同一条水纹
// 走出石壁。石门不替玩家转向，偏早放手仍可改选另一股水。
export const mouth={open:9473,neck:9618,fork:9668,release:9774}
export const inlet=s=>5.449-4.607*smooth(s,9512,9623)+5.039*smooth(s,9652,9774)
export const neckX=s=>2.561*cos((s-9478)*.01839)
export function powered(r,a,log,s,q,ready,dt){
 if(s>=dams.entry&&s<=dams.reach)return sluice(r,a,log,s,q,ready,dt)
 if(s>=5106&&s<5622)return spinWater(r,a,log,s,q,ready,dt)
 if(s<mouth.open||q>mouth.release)return
 const b=log.intake??={end:0,last:mouth.open,d:0,cut:0,at:0,side:0,charge:0,throat:0}
 b.amp=0
 if(b.end||s<=b.last)return
 const d=s-max(b.last,q)
 b.last=s
 if(!ready||a.hit||a.brake||!a.gas||a.v<17||d<=0||s-q>1.816)return
 const mid=neckX(s)
 if(!b.side&&s<mouth.neck)b.side=a.x<mid?-1:1
 if(!b.side)return
 if(s>mouth.neck-24&&s<mouth.fork+4)b.side=a.x<mid?-1:1
 const amp=1-smooth(abs(a.x-(mid+inlet(s)*b.side)),2.146,4.66)
 b.amp=amp;b.d+=d*amp
 if(s<mouth.neck)b.charge+=d*amp
 if(s>mouth.neck-19&&s<mouth.fork+13)b.throat+=d*amp
 if(s<mouth.neck+24&&b.charge>38&&!b.at){
  b.at=r.t
  notice(r,a,s,'ping','inlet',a.x)
 }
 if(s>=mouth.neck&&s<mouth.fork+12){
  if(b.charge>27&&b.throat>10.33&&amp>.311&&!b.cut){
   b.cut=r.t
   ink(a,9)
   notice(r,a,s,'ping','throat',a.x)
  }
  }
 if(b.cut&&amp>.01)burst(a,.161,.367+amp*.716)
 if(s>=mouth.release&&b.cut&&b.d>138){
  b.end=r.t
  burst(a,1.121,1.067)
  notice(r,a,s,'ping','reach',a.x)
 }
}
export function floodLine(r,u,s,line){
 if(s<3312||s>9882||u.skill<.39||u.blocked)return line
 const a=u.me,bias=1.693*u.bias
 let pick=0,aim=0
 if(s<=3913){
  const begin=3462+bias*6
  aim=mix(4.89,-5.477,smooth(s,begin-12,begin+56))+bias
  if(s>3576)aim=mix(aim,channelX(s)+bias,smooth(s,3577,3618))
  pick=smooth(s,3325,3428)*(1-smooth(s,3803,3913))
 }else if(s>=4930&&s<=5674){
  const v=gyres[s<5383?0:1]
  aim=v.side*mix(4.84,-5.08,smooth(s,v.s-58,v.s+13))+bias
  pick=smooth(s,v.s-191,v.s-89)*(1-smooth(s,v.s+35,v.s+145))
 }else if(s>=9357&&s<=9882){
  aim=neckX(s)+(a.roadArt?.intake?.side||(u.bias>=0?-1:1))*inlet(s)+.55*bias
  pick=smooth(s,9362,9475)*(1-smooth(s,9763,9867))
 }
 return pick?mix(line,aim,pick*smooth(u.skill,.321,.757)):line
}
export function pullPilot(r,a,u,s,g){
 if(a.air||a.route||a.hit||a.wall||u.skill<.471||u.blocked||a.v<23||g.brake||!g.gas)return
 let dir,start,stop
 if(s>3431&&s<3568){dir=-1;start=3459;stop=3555}
 else if(s>5106&&s<5622){
  const v=gyres[s<5380?0:1]
  dir=-v.side;start=v.s-51;stop=v.s+38
 }else return
 if(s<start+7*u.bias||s>stop)return
 const ahead=dir*(a.x+.177*a.vx)
 if(ahead>6.966){g.drift=false;return}
 g.turn=dir*.891;g.drift=true;g.nitro=false
}

