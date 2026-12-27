import {PAD as P} from './handling.js'

// 使用浏览器的标准手柄映射。左摇杆保留连续值，十字键和键盘为满舵。
// RT / LT 是油门与刹车，A 漂移，X 氮气，Y 主技，B 副技。
// LB 格挡，RB 道具，十字键上下换挡，左摇杆按下回墨，
// 右摇杆按住后视，View 切视角，Menu 暂停。键盘仍可同时使用。
const mapping={drift:0,art:1,nitro:2,skill:3,guard:4,item:5,brake:6,gas:7,view:8,pause:9,mend:10,rear:11,up:12,down:13}
export function stick(raw){
 const x=Number.isFinite(raw)?Math.abs(raw):0
 return x<P.deadZone?0:Math.sign(raw)*Math.min(1,(x-P.deadZone)/(P.fullStick-P.deadZone))
}
export function driverPad(){
 let index=-1,held=0,latched=0,locked=0
 const state={turn:0,look:false,pause:false,view:false}
 const down=i=>!!(((held&~locked)|latched)&(1<<i))
 function clear(){
  latched=0
  // 切场景和暂停不能把上一页按下的按钮带进下一次物理步。
  locked=held&~((1<<6)|(1<<7))
 }
 function read(host){
  state.turn=0;state.look=state.pause=state.view=false
  let pads
  try{pads=host?.getGamepads?.()}catch{}
  let pad=pads?.[index]
  if(!pad||!pad.connected||pad.mapping!=='standard'){
   pad=null
   for(let i=0;i<(pads?.length||0);i++){
    if(pads[i]?.connected&&pads[i].mapping==='standard'){pad=pads[i];break}
   }
  }
  if(!pad){held=latched=locked=0;index=-1;return state}
  if(pad.index!==index){index=pad.index;held=latched=locked=0}
  let bits=0
  for(let i=0;i<16;i++){
   const b=pad.buttons[i]
   if(b&&(b.pressed||b.value>((i===6||i===7)?P.trigger:.5)))bits|=1<<i
  }
  const press=bits&~held
  locked&=bits;held=bits
  // 与键盘一样，渲染帧短于一次物理步时保留瞬时操作。
  latched|=press&~((1<<8)|(1<<9))
  state.pause=!!(press&(1<<9))
  state.view=!!(press&(1<<8))
  state.look=down(11)
  state.turn=down(14)||down(15)?Number(down(15))-Number(down(14)):stick(pad.axes[0])
  return state
 }
 function merge(keys,digital){
  if(index<0)return keys
  if(!digital)keys.turn=state.turn
  for(let name of actions)if(down(mapping[name]))keys[name]=true
  return keys
 }
 function consume(){
  const changed=latched!==0
  latched=0
  return changed
 }
 return {read,merge,consume,clear}
}
const actions=Object.keys(mapping).filter(k=>!['rear','pause','view'].includes(k))
