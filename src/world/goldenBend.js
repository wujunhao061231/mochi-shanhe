// 从车尾扫过的宽度驱动两侧谷架、簸箕和前方的风浪。
import {highFarm} from './ridgeFarm.js'
import {gust} from './looseGrain.js'
import {mod} from '../data.js'
import {weave} from './bambooMat.js'
import {drying} from './autumnTray.js'
export function goldenBend(o){
 highFarm(o)
 const roll=weave(o),sway=drying(o),lift=gust(o)
 return (r,eye,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,r.map.L),fx=prefs?.fx!==false
  const w=r.works.huskWaves
  let front=w?.at(-1)
  if(w&&w.length>1)for(const u of w)if(u.owner===0&&r.t-u.t<1.49)front=u
  roll(s,r,front,fx)
  lift(r,s,front,fx,prefs?.camera>=2,eye)
  if(s<6426||s>7380)return
  sway(s,r.t,w,fx)
 }
}
