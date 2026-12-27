import {action,circle,CTA,root} from '../../ui.js'
import {sealLabel} from '../../seals.js'

export const dragonProof=document.documentElement.hasAttribute('data-youlong')

// The study is an independent build. No garage selection or save data
// is imported from the player's regular career.
const lenses=[
 ['斜前',.919,.191,.901,0,.474,0],
 ['正侧',1.571,.137,.869,0,.469,0],
 ['车尾',2.361,.197,.868,0,.499,0],
 ['俯看',.069,1.301,.852,0,.516,0],
 ['瓷锋',.714,.247,1.659,0,.478,-1.559],
 ['水轮',1.421,.079,2.168,-1.054,.429,-1.351],
 ['尾纹',2.788,.18,1.414,0,.681,1.886]
]
let slot=0
export function mark(){
 for(let [i,button] of root.querySelectorAll('.qy-views button:not(.enter-seat)').entries())button.setAttribute('aria-pressed',String(i===slot))
}
export function angle(show,n){
 slot=(n+lenses.length)%lenses.length
 const a=show.view?.userData
 let [yaw,tilt,zoom,x,y,z]=lenses[slot].slice(1)
 if(a&&a.id!==0){
  const spec=a.inspection
  if(slot===0||slot===1||slot===2||slot===3){y=spec?.center??.61;zoom*=spec?.scale??.97}
  if(slot===4){x=0;y=spec?.front??.723;z=-1.686*a.sz;zoom=1.521}
  if(slot===5){
   const wheel=a.wheels[0]
   x=wheel.position.x;y=wheel.userData.radius+.072;z=wheel.position.z;zoom=1.921
  }
  if(slot===6){yaw=2.561;y=spec?.back??.869;z=1.637*a.sz;zoom=1.49}
 }
 show.study(yaw,tilt,zoom,x,y,z)
 mark()
}
export function proofAction(show,k){
 if(k==='next'||k==='prev'||k==='back'){
  angle(show,k==='back'?0:slot+(k==='next'?1:-1));return true
 }
 if(k.startsWith('lens-')){angle(show,Number(k.slice(5)));return true}
 return false
}
export function independent(p){
 const menu=lenses.map(([label],i)=>action('lens-'+i,label,'','title="'+label+'　'+(i+1)+'"')).join('')
 root.innerHTML='<main class="qy-study">'+
  '<header><div class="qy-series">墨驰山河　 <i></i>　水轮试装</div><h1>青花游龙'+sealLabel('试驾',false,'qy-seal')+'</h1>'+
  '<div class="qy-source">青花海水纹　·　双涡悬轮</div></header>'+
  '<aside>'+circle('sound',p.sound?'sound':'mute',p.sound?'静音':'开启声音')+circle('settings','settings','设置')+'</aside>'+
  '<footer><div class="qy-views" role="group" aria-label="检视角度">'+menu+'</div>'+
  '<div class="qy-hint">拖动旋转　 ·　 滚轮缩放　 ·　 数字 1 至 7 切换视角</div>'+
  '<div class="qy-cta">'+action('beckon','点睛 <kbd>G</kbd>','qy-animate')+CTA('start','入画试驾')+'</div></footer></main>'
 mark()
}
