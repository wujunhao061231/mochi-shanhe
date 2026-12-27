// 千里江山 · 卷尾回锋。弯内回收的距离来自实际短半径。
// 前车让绢上的水纹流动，后车须在同一幅绢上才可借水。没有横向牵引。
import {burst} from '../moves.js'
import {ink,notice} from '../workScore.js'
import {smooth,mix} from '../data.js'
const {max,floor}=Math
export const reel={s:8007,e:8293,begin:8053,exit:8236,finish:8269,angle:.352,tail:2.84}
export function shore(s){
 return 6.227+1.976*smooth(s,8046,8133)-3.648*smooth(s,8173,8288)
}
export function innerSweep(t,a,u,s,line){
 if(s<7924||s>8272)return line
 const choice=(a.slot+floor(a.s/t.L)+1)%5
 const side=choice===2||choice===0||u.skill>.719&&choice===1
 if(!side||u.skill<.31)return line
 // 先让开跳台，落笔后渐次往回收，给外线及身边对手留空间。
 const want=8.33+smooth(s,8064,8151)*(2.93+2.4*u.skill)
 const safety=1-smooth(s,8165,8272)
 return mix(line,want,smooth(s,7941,8061)*safety*(.83+.169*u.skill))
}
// 同圈的几辆车可以前后开屏。每辆车最多铺一道波，只能借一次别人的水纹。
// 画面从最远的波头接着走，连续触发不会使屏风瞬间合起或把波头拉回来。
function spread(t,a,lap,s,time){
 const w=t.silkWave
 const waves=(t.silkTrail??=[]).filter(v=>time-v.t<=reel.tail)
 waves.push({owner:a.slot,t:time,lap,seed:s})
 t.silkTrail=waves
 const together=w&&time-w.t<3.15
 t.silkWave={owner:a.slot,t:time,lap,seed:s,
   opened:together?w.opened:time,
   forward:together?max(s,w.forward+(time-w.t)*133):s}
}
function borrowed(t,a,lap,s,time){
 if(!t.silkTrail)return false
 for(const w of t.silkTrail){
  const age=time-w.t
  if(w.owner===a.slot||w.lap!==lap||age<.108||age>reel.tail)continue
  if(s>=w.seed-26&&s<=w.seed+5+age*81)return true
 }
 return false
}
export function onSilk(r,a,log,s,q,ready){
 if(s<reel.begin||q>reel.finish+1)return
 const b=log.reel??={start:-99,touch:-99,end:-99,angle:0,far:reel.begin,awake:false,wave:false,dry:false}
 if(b.dry)return
 if(a.wall||a.rubbing||a.rebound>.59){b.dry=true;return}
 if(a.brake||a.hit){
  b.angle=0
  if(b.awake)b.dry=true
 }
 const from=max(q,b.far)
 if(s<=from)return
 b.far=s
 const t=r.map,p=t.sample(s),w=p.rightEdge
 const inside=a.x>shore(s)+.28&&a.x<w-1.964
 const pressing=ready&&a.v>=17&&a.gas&&!a.brake&&!a.hit&&a.h<.166&&!a.railSide
 const valid=pressing&&inside
 if(valid&&s<=reel.exit){
  b.touch=r.t
  if(b.start<0){b.start=r.t;b.inkS=s}
  // 光进内线即能省路。只有朝弯心真漂过约二十度，画卷才会展开。
  const sweep=max(0,p.curve)*p.scale*(s-from)
  if(!b.awake&&a.driftTime&&a.slideDir===1&&a.slipAngle>.155){
   b.angle+=sweep
   if(b.angle>=reel.angle){
    b.awake=true;b.at=r.t;b.point=s
    spread(t,a,log.lap,s,r.t)
    notice(r,a,s,'folding','spread',a.x)
   }
  }
  if(!b.wave&&!b.awake&&borrowed(t,a,log.lap,s,r.t)){
   b.wave=true
   ink(a,7)
   notice(r,a,s,'folding','wake',a.x)
  }
 }
 if(!b.awake||b.dry)return
 if(a.wall||a.hit||a.rubbing||a.brake||r.t-b.at>5){b.dry=true;return}
 if(s>=reel.exit||s>b.point+11&&!a.driftTime&&a.slipAngle<.151){
  b.dry=true
  if(!pressing)return
  b.end=r.t;burst(a,1.784,1.983)
  notice(r,a,s,'folding','out',a.x)
  r.stats.silkCuts=(r.stats.silkCuts||0)+1
 }
}
