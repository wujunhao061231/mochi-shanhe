// 物理步只发事件，渲染帧统一分发。每次动作只回调一次。
// cue 含事件名、车辆编号、模拟时刻、速度（m/s）和当下的剩余氮气。
// 在这里绑定额外的音效或美术表现，例如 driveHooks.onExitBoost = cue => ...。
// 不要在帧回调里改物理状态，也不要按键持续期间重复创建粒子系统。
import {smooth} from './data.js'

// 后轮有角度而车还没有横移时先保持安静。承载、真实横向速度与侧偏共同控制外轮的声像和墨迹。
// 物理、镜头和方向键不读取这个量。
export function driftSweep(a){
 if(!a.driftTime||a.air||a.wall||a.hit||a.rubbing||a.scatter||a.h>.112)return 0
 return smooth(a.normal??1,.076,.833)*smooth(Math.abs(a.slipAngle),.061,.384)*
  smooth(a.vx*Math.sign(a.slipAngle),.635,10.21)
}
// 页面内可从 window.MochiDrive 订阅以下六个回调。物理步入队，渲染前分发。
export const driveHooks={
 OnDriftStart:null,       // 同一笔起漂一次，side 左 -1、右 +1
 OnDriftHold:null,        // 进入定圆时一次，angle 真实夹角（弧度）
 OnMiniBoost:null,        // 普通回锋或跳台落地，landing 标记来源
 OnSuperMiniBoost:null,   // 长漂反打回正后的强化小喷
 OnNitroActivate:null,    // tier 1/2，splash 为泼墨，spent 为实际消耗
 OnSkillCast:null,        // slot 为 primary 或 secondary，cost 为本次耗墨
 onDriftStart:null,  // side 为 -1 左 / +1 右，style 为 hand / brake / trail / push / glide
 onDriftShift:null,  // 漂移中改变打法，style 为 line / switch / flick（同向甩尾）/ hand（回抓）
 onSwallow:null,     // 过弯接燕，style 为 catch / fold / rise
 onDriftEnd:null,    // duration、meters、qualified、reason
 onExitBoost:null,   // 车头对齐后触发，duration 为小喷时长
 onNormalNitro:null, // 飞白，spent 为本次消耗，duration 为持续时间
 onFullNitro:null,   // 朱砂，带额外推力和镜头反馈
 onNitroLow:null     // 未到第一格，保留原来的漂移与氮气
}
export function cue(r,name,data={}){
 if(r.me.bot)return
 const a=r.me
 r.events.push({type:'driveCue',name,car:a.id,time:r.t,speed:a.v,ink:a.nitro,...data})
}
export function dispatchCues(events){
 for(const e of events){
  if(e.type!=='driveCue')continue
  for(const name of [e.name,'O'+e.name.slice(1)]){
   const listener=driveHooks[name]
   if(typeof listener==='function'){
    try{listener({...e,name})}catch(error){console.error(name,error)}
   }
  }
 }
}
