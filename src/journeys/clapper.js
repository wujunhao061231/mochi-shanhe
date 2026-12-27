// 主桥原有的两串墨珠和中间一块踏板。一个命中对应一槌，沿用 crossItems 的
// 车宽、腾空、回收和跨圈判定。只做声画反馈，不改变赛车速度和补气值。
export const beatMark=item=>{
 if(item.route||item.s<2920||item.s>3320)return -1
 if(item.kind==='pad')return item.s>3080&&item.s<3140?3:-1
 if(item.kind!=='drop')return -1
 if(item.s>=2927&&item.s<2960)return Math.round((item.s-2932.6)/11)
 if(item.s>=3279&&item.s<3311)return 4+Math.round((item.s-3284.2)/11)
 return -1
}
export const sideBeat=[-1,1,-1,0,1,-1,1],hitTime=.083
export function drumOnBridge(r,item){
 if(r.me.bot)return
 const n=beatMark(item)
 if(n<0||n>6)return
 const notes=r.works.reedNotes??=Array(7).fill(-50)
 notes[n]=r.t
 r.events.push({type:'turnWork',key:'ridge',stage:n===3?'skin':n%4===0?'hide':n%4===1?'rim':'echo',s:item.s,x:sideBeat[n]*9,delay:hitTime})
}
