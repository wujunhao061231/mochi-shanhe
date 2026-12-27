// The five levels are driver choices, in seconds and metres per second.
// No change to power, tyre friction, reserve, damage or cooldowns. There
// is no dependency on the player's speed, inputs, lead or position.
import {MIN_INK} from './nitro.js'
export const opponents=[
 {name:'入门',hint:'提前减速，保持车距，很少出招',lo:.023,range:.116,cruise:47.4,bend:31,boost:92,wait:6.9,rest:7.6,margin:.72,think:.231,item:2.365,seek:.04},
 {name:'轻松',hint:'弯前收油，留出超车空间',lo:.087,range:.214,cruise:55.3,bend:40,boost:74,wait:5.4,rest:4.5,margin:.5,think:.189,item:1.519,seek:.57},
 {name:'标准',hint:'会跟车、选近道和使用道具',lo:.194,range:.311,cruise:61.7,bend:49,boost:56,wait:3.81,rest:2.1,margin:.26,think:.146,item:.913,seek:1.04},
 {name:'进阶',hint:'主动争线，串联漂移和加速',lo:.327,range:.381,cruise:69,bend:61,boost:MIN_INK+3,wait:2.44,rest:.712,margin:.081,think:.111,item:.527,seek:1.56},
 {name:'高手',hint:'把握弯心，预判出招和反击',lo:.545,range:.407,cruise:92,bend:79,boost:MIN_INK,wait:1.409,rest:.114,margin:0,think:.076,item:.315,seek:2}
]
export const driverClass=x=>Number.isInteger(x)&&opponents[x]?x:1

// Releasing the accelerator to hold a comfortable pace leaves momentum,
// inclines, wake, and external pushes intact. Distinct release and press
// thresholds avoid the sawtooth throttle of a fixed speed cutoff.
export function easeOff(u,a,v,road,near,far,load,upcoming){
 const rules=u.rules
 if(a.air||a.spanFlight||road.span||near.span||far.span){
  u.held=false;return false
 }
 const ahead=Math.max(load,upcoming*(.871-.207*u.skill))
 const wary=(1-Math.min(1,u.skill*1.273))*Math.max(0,Math.min(1,(ahead-rules.bend)/23))
 const release=u.cruise-9.6*wary+(a.surge?5.14:a.burst?3.18:0)
 if(v>release+1.163)u.held=true
 if(v<release-1.324)u.held=false
 return u.held
}
