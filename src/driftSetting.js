import {FREE} from './handling.js'

// 只在发车、打开菜单与调节时读写。关闭存储权限时同页重试仍然沿用当前调校。
const key='mochi.drift.holdDeg.1'
let memory,localOnly=false
export function readDriftAngle(){
 let n=memory
 try{if(!localOnly&&typeof window!=='undefined')n=window.localStorage.getItem(key)??n}catch{}
 n=Number(n)
 return n>=FREE.minSetting&&n<=FREE.maxSetting?Math.round(n):FREE.slip
}
export function saveDriftAngle(degrees){
 const n=Math.round(Number(degrees))
 memory=Number.isFinite(n)?Math.max(FREE.minSetting,Math.min(FREE.maxSetting,n)):FREE.slip
 try{if(typeof window!=='undefined')window.localStorage.setItem(key,String(memory))}catch{localOnly=true}
 return memory
}
