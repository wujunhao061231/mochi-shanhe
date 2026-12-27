import {CARS,clamp} from './data.js'
import {pose,propel} from './dynamics.js'

// Bench run with the same transmission, tyre load and aero drag used in
// a race. Standing start, full throttle and auto box on a level surface.
const readings=typeof __GARAGE__==='undefined'?[]:__GARAGE__
function zeroToHundred(car,id){
 let a=pose({id,s:0,v:0,vx:0,x:0,acc:0,steer:0,yaw:0,gas:true,drift:0,driftTime:0,slip:0,travel:0,wheel:0,skill:0})
 // A flat test road, independent of course winds and surface events.
 let r={p:{manual:false,mode:1},map:{id:-1,L:2000,course:{grip:1}},t:0},road={grade:0,bank:0,curve:0,pitch:0,grip:1,scale:1,vertical:0,twist:0,material:'slate'}
 let ticks=0
 while(a.v<100/3.6&&ticks<1800){propel(r,a,{gas:true},1/120,road,car,0);ticks++;r.t=ticks/120}
 return Number((ticks/120).toFixed(2))
}
// 数字保留实测值，条长按同一车库的范围换算。零百用时越短，动力条越长。
function scaleBar(samples,from,to){
 const low=Math.min(...samples),high=Math.max(...samples)
 return value=>low===high?(from+to)/2:from+(to-from)*(value-low)/(high-low)
}
export function values(id){
 if(!readings[id]){
  const times=CARS.map(zeroToHundred)
  const speed=scaleBar(CARS.map(car=>car.vmax),62,96),pull=scaleBar(times,94,46)
  CARS.forEach((car,i)=>{
   readings[i]=[
    ['极速',car.vmax,'km/h',speed(car.vmax)],
    ['零百',times[i],'s',pull(times[i])],
    ['操控',Math.round(car.grip*84),'',car.grip*84],
    ['漂移',Math.round(car.slide*76),'',car.slide*76]
   ]
  })
 }
 return readings[id]
}
export function spec(id){
 let c=CARS[id]
 return '<div class="weights"><span>车重 <b>'+Math.round(c.mass*1360)+' kg</b></span><i></i><span>轴距 <b>'+c.wheelbase.toFixed(2)+' m</b></span></div>'
}
export function stats(id){
 let array=values(id)
 return '<div class="stats" title="极速和零百的条长用于全车库横向比较。零百为平路静止起步、自动换挡、不使用氮气或技能，加速到 100 km/h 的用时。">'+array.map(([name,n,u,w])=>'<div><span>'+name+'</span><i><u style="width:'+clamp(w,0,100).toFixed(2)+'%"></u><em></em></i><b>'+(u==='s'?n.toFixed(2):n)+' '+u+'</b><small></small></div>').join('')+'</div>'
}
export function comparePanel(root,id){
 const base=values(id)
 const rows=[...root.querySelectorAll('.stats>div')],desc=root.querySelector('.overline')
 let orig=desc.innerHTML
 const show=target=>{
  let ref=values(target)
  let cancel=target===id
  desc.innerHTML=cancel?orig:'对比　'+CARS[target].name
  rows.forEach((node,j)=>{
   let [label,n,u,w]=base[j],diff=n-ref[j][1]
   let flag=node.querySelector('em'),v=node.querySelector('small')
   let better=(u==='s'?-diff:diff)>0,eq=Math.abs(diff)<.0001
   let c=better?'#246751':eq?'#885830':'#b53524'
   flag.style.left=clamp(ref[j][3],0,100)+'%'
   flag.style.background=c;flag.style.opacity=cancel?'0':'1'
   v.style.color=c
   v.textContent=cancel?'':eq?'＝':(diff<0?'−':'+')+Math.abs(diff).toFixed(u==='s'?2:0)
  })
 }
 root.querySelectorAll('.vehicle').forEach(el=>{
  const i=Number(el.dataset.index)
  el.addEventListener('pointerenter',()=>show(i))
  el.addEventListener('focus',()=>show(i))
  el.addEventListener('pointerleave',()=>show(id))
  el.addEventListener('blur',()=>show(id))
 })
}
