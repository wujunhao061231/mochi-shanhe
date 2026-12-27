import {CARS} from '../data.js'

// The period starts on the first press. Follow-up presses change the
// technique itself and never restart its clock. A reward belongs to a
// single cast. Finishing several gates at once cannot chain casts.
export function beginCast(a,c){
 a.skill=c.duration;a.cool=c.cd;a.rebate=0
}
// The shortest technique can still receive a route bonus, without
// turning a sequence of pickups into a chain of short casts.
export const MIN_INTERVAL=18
// 赛后与画面共用实际返还值。技能已经就绪时，只报动作成功。
export function savedTime(seconds){
 const tenths=Math.floor((seconds||0)*10+.000001)
 return tenths>0?'主技冷却 −'+tenths/10+' 秒':''
}
export function shorten(a,seconds){
 if(!(a.cool>0&&seconds>0))return 0
 const c=CARS[a.id],used=a.rebate||0
 const limit=Math.min(3.6,c.cd-c.duration-8,c.cd-MIN_INTERVAL)
 const saved=Math.min(seconds,a.cool,Math.max(0,limit-used))
 a.rebate=used+saved
 a.cool=Math.max(0,a.cool-saved)
 return saved
}
