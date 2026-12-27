// 汴京 · 鳌山走马。挑灯看车尾，出戏看整车。跟踪一笔左漂穿过的宽度，
// 入弯、收势和出弯全部由驾驶者掌握，纸马既不改横向速度，也不替车手打方向。
import {smooth,mix,CARS} from '../data.js'
import {shorten} from '../contest/tempo.js'
import {notice} from '../workScore.js'
const {abs,min,max,sin}=Math
export const fair={open:1842,mark:1932,close:2122,lit:4.252,release:10.517,angle:.61,ride:6.45,dust:.457}
const rear=a=>a.x-.342*CARS[a.id].length*sin(a.yaw)
export function foldHorse(b){
 if(!b)return
 if(b.active){b.active=false;b.track=0;b.turn=0}
 if(b.lit)b.over=true
}
export function lightHorse(r,a,log,s,q,ready,dt){
 if(s<fair.open||q>fair.close+1)return
 const b=log.lamp??={far:fair.open,active:false,track:0,turn:0,span:0,best:0,tail:0,maxTail:0,lit:0,done:0,ride:0,over:false}
 if(b.over||s<=b.far)return
 const skipped=b.far<q-.12
 b.far=s
 if(!ready||skipped&&b.active||a.hit||a.rebound>.5||a.railSide||a.brake||a.crowdGrace>.032||a.dodge>.001)return foldHorse(b)
 const pulling=a.gas&&a.v>17&&a.driftTime>0&&a.slideDir<0&&a.slipAngle<-.095&&s<fair.close
 if(pulling){
  if(!b.active){
   b.active=true;b.start=r.t;b.outer=b.x=a.x;b.rim=rear(a);b.span=b.tail=b.turn=b.track=0
  }
  // 不累计摆尾来回扫过的里程。横向位移跳变（如挤撞、栏杆修正）不能点灯。
  if(abs(a.x-b.x)>(abs(a.vx)+1.65)*dt+.014)return foldHorse(b)
  b.outer=max(b.outer,a.x);b.rim=max(b.rim,rear(a))
  b.x=a.x;b.span=max(0,b.outer-a.x);b.tail=max(0,b.rim-rear(a))
  b.best=max(b.best,b.span);b.maxTail=max(b.maxTail,b.tail)
  b.turn+=max(0,-r.map.rows[Math.floor(s/r.map.step)].curve)*(s-q)
  b.track+=dt
  if(!b.lit&&b.tail>=fair.lit){
   b.lit=r.t;b.at=s
   notice(r,a,s,'ao','lit',a.x)
  }
  if(b.lit&&!b.done&&b.track>.585&&b.span>=fair.release&&b.turn>=fair.angle){
   b.done=r.t;b.awake=s
   notice(r,a,s,'ao','spin',a.x)
  }
 }else if(b.active){
  if(s<fair.close&&a.driftTime>0&&a.slideDir<0&&a.gas)return
  const safe=a.gas&&!a.air&&a.v>15&&!a.brake&&a.slideDir<=0
  if(safe&&b.lit){
   b.credit=shorten(a,b.done?.8:.39)
   if(b.done){
    b.ride=r.t;b.out=s;b.side=a.x>=0?-1:1
    notice(r,a,s,'ao','leap',a.x)
   }
  }
  foldHorse(b)
 }
}
// 截断只针对命中纸马主人、且出手时就已锁定他的定向车技。
// 一拨多剑只折一匹纸马，不给全局无敌帧，其他车手和地面的机关仍能命中。
export function takesShadow(r,a,m){
 const b=a.roadArt?.lamp
 if(!b?.ride||!m||m.paperAim!==a.slot||a.scatter||a.done||a.out||m.route!==a.route||m.from===a)return 0
 if(b.caught)return +(m.from.slot===b.attacker&&m.id===b.art&&m.cast>0&&b.cast===m.cast&&r.t-b.caught<2.64)
 if(r.t<b.ride||r.t-b.ride>=fair.ride)return 0
 b.caught=r.t;b.attacker=m.from.slot;b.cast=m.cast;b.art=m.id;b.source=m.n
 notice(r,a,a.s-a.roadArt.lap*r.map.L,'ao','tear',a.x)
 return 2
}
// 上层车手先争外侧灯带，在三处略有区别的落笔点主动侧切。
// 遇车、失速、过墙时仍由常规避让接管。
export function screenLine(r,u,s,line){
 const a=u.me
 if(s<1752||s>2164||u.skill<.414||u.blocked||a.air||a.route)return line
 const j=1914+8.2*u.bias
 const x=mix(5.34+u.bias*1.33,-8.52+u.bias*1.63,smooth(s,j-13,j+54))
 return mix(line,x,smooth(s,1752,1880)*(1-smooth(s,2017,2164))*smooth(u.skill,.401,.659))
}
export function dancePilot(a,u,s,c){
 if(s<1898||s>2055||a.air||a.route||u.blocked||a.hit||a.wall||u.skill<.563||a.v<37||c.brake||!c.gas)return
 if(s<1914+u.bias*8.2||a.x<-8.728||a.roadArt?.lamp?.over)return
 if(a.x+.143*a.vx<-8.43||s>2019){c.drift=false;return}
 c.drift=true;c.turn=min(c.turn,-.864)
 c.nitro=false
}
