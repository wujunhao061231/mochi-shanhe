import {loadAssets} from '../util.js'
import {driverPad} from '../driverPad.js'
import {keyboardTurn} from '../liveControls.js'
import {saveDriftAngle} from '../driftSetting.js'
import {step,newRace,STEP} from '../physics.js'
import {driveHooks,dispatchCues} from '../driveCues.js'
import {soundstage} from '../acoustics.js'
import {openStage} from './view.js'
import {instruments,stamp,turnKind,brakeKeys} from './hud.js'
import {COURSE_TEST,FREE} from '../handling.js'
import {clamp,damp} from '../data.js'
const $=id=>document.getElementById(id)
const picked=new URL(location.href).searchParams
const settings={track:0,variant:'feibai',car:83,mode:1,laps:1,assist:1,art:6,difficulty:1,legacy:picked.get('mode')==='old'}
const keys=new Set(),tap=new Set(),pad=driverPad()
const motion=['KeyX','KeyS','KeyA','KeyD','ShiftLeft','ShiftRight','Space','ArrowLeft','ArrowDown','ArrowRight']
const down=k=>keys.has(k)||tap.has(k)
function controls(){
 const turn=keyboardTurn(keys,tap)
 const intent=pad.merge({turn,gas:false,brake:down('KeyS')||down('ArrowDown'),
   drift:down('Space'),nitro:down('ShiftLeft')||down('ShiftRight'),skill:false,art:false},turn!==0)
 intent.coast=!intent.brake&&(intent.gas||down('KeyX'))
 intent.gas=!intent.brake&&!intent.coast
 return intent
}
function clear(){
 keys.clear();tap.clear();pad.clear()
}
function sound(){
 let ctx,fx,track,mute=false
 function unlock(){
  if(mute)return
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
    const comp=ctx.createDynamicsCompressor()
    comp.threshold.value=-11;comp.ratio.value=5;comp.connect(ctx.destination)
    fx=ctx.createGain();fx.connect(comp);fx.gain.value=.79
    track=soundstage(ctx,fx)
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }catch{}
 }
 function toggle(){
  mute=!mute;$('audio').classList.toggle('muted',mute)
  unlock()
  if(fx)fx.gain.setTargetAtTime(mute?0:.79,ctx.currentTime,.037)
 }
 function update(r,paused,events){
  if(!track)return
  track.update(r,paused||mute)
  if(paused||mute)return
  for(const e of events){
   if(e.type==='driveCue'){
    if(e.name==='onSuperMiniBoost')track.play('blow',.245,1.39)
    if(e.name==='onMiniBoost')track.play('pass',.136,1.86)
    if(e.name==='onNitroActivate')track.play('zoom',e.tier===2?.226:.12,e.tier===2?1.16:1.37,.19)
    if(e.name==='onDriftStart')track.play('grind',.11,1.57,-.6*e.side)
    if(e.name==='onSkillCast')track.play('pass',.196,1.05,-.46)
   }else if(e.type==='glideWall')track.play('grind',.024+.154*e.force,1.19,.65*e.side)
   else if(e.type==='cutIn')track.play('zoom',.192,1.48)
   else track.event(e,r.me)
  }
 }
 return {unlock,toggle,update}
}
async function boot(){
 await Promise.all([loadAssets(),document.fonts.load('42px Brush','回锋'),document.fonts.load('16px Song','墨驰山河'),document.fonts.load('23px Din','1234567890')])
 const audio=sound()
 const lap=newRace(settings),t=lap.map
 const stage=openStage($('view'),t),hud=instruments($('meter'),t)
 let ready=true,paused=false,high=false,trial=0,refresh=true,dirty=true,last=0,time=0,acc=0,r=lap,record=0
 let storage
 function loadTime(){
  storage='mochi.huifeng.4.'+(settings.legacy?'compare':'free')
  record=0
  try{record=Number(localStorage.getItem(storage))||0}catch{}
 }
 loadTime()
 const angle=$('driftAngle')
 // 试玩链接可以临时指定角度，原有偏好留给普通入口。手动调节后以滑块为准。
 const value=Number(picked.get('angle'))
 let previewAngle=Number.isInteger(value)&&value>=FREE.minSetting&&value<=FREE.maxSetting?value:null
 angle.min=FREE.minSetting;angle.max=FREE.maxSetting;angle.defaultValue=FREE.slip
 $('angleReset').textContent='恢复 '+FREE.slip+'°'
 function setAngle(n){
  r.me.driftSetting=n
  angle.value=n
  angle.style.setProperty('--fill',(n-angle.min)/(angle.max-angle.min)*100+'%')
  $('angleValue').value=n+'°'
  angle.setAttribute('aria-valuetext',n+' 度')
  $('angleTip').textContent=n<FREE.slip?'侧滑较小，弧线较宽':n>FREE.slip?'侧滑较大，弧线较紧':'角度越大，过弯越紧'
 }
 function tune(n){
  previewAngle=null
  setAngle(saveDriftAngle(n))
 }
 angle.oninput=()=>tune(angle.valueAsNumber)
 $('angleReset').onclick=()=>tune(FREE.slip)
 function close(){
  $('menu').hidden=true;paused=false;last=0;dirty=true;clear()
  $('intro').hidden=!ready
  if(navigator.userActivation?.hasBeenActive)audio.unlock()
 }
 function reset(spot=0){
 
  trial=spot;ready=true;refresh=dirty=true;acc=0
  r=newRace(settings);r.phase='run'
  if(r.me.freeDrive&&previewAngle!=null)r.me.driftSetting=previewAngle
  if(spot){
   const b=t.turns[spot-1]
   r.practice=spot
   r.me.s=b.practice
  }
  $('start').querySelector('span').textContent=spot?'试跑第 '+spot+' 弯':'点击发车'
  close()

 }
 function switchMode(){
  settings.legacy=!settings.legacy
  loadTime()
  reset(trial)
  show(.016,[])
 }
 function menu(){
  const finish=r.phase==='finish'
  paused=true;clear();audio.update(r,true,[])
  $('menu').hidden=false;$('intro').hidden=true
  $('angleTuning').hidden=settings.legacy
  if(!settings.legacy)setAngle(r.me.driftSetting)
  $('title').textContent=finish?trial?'练习完成':'完赛':'暂歇'
  $('mark').textContent=trial?'第 '+trial+' 弯起跑　／　分弯练习':'墨驰山河　／　回锋'
  $('score').replaceChildren()
  if(finish){
   const val=document.createElement('strong')
   val.textContent=stamp(r.me.done)
   $('score').append(val,(trial?'分段用时  ·  ':'')+'漂移 '+r.stats.drifts+' 次　最高 '+Math.round(r.stats.speed)+' km/h')
  }
  $('resume').textContent=finish?trial?'再练一次':'再跑一圈':'继续试车'
  $('lap').hidden=finish&&!trial
 }
 function pause(){
  if(r.phase==='finish')reset(trial)
  else if(paused)close()
  else menu()
 }
 function begin(){
  ready=false;$('intro').hidden=true
  if(trial){r.me.v=COURSE_TEST.rollIn;r.me.gear=5}
  audio.unlock()
 }
 function show(dt,events){
  stage.draw(r,dt,time,high,events,refresh)
  hud(r,ready,trial,record,events,dt,refresh)
  dirty=refresh=false
 }
 function frame(ms){
  const dt=last?clamp((ms-last)/1000,0,.094):0
  last=ms
  const p=pad.read(navigator)
  if(p.pause){if(ready&&!paused)begin();else pause()}
  if(p.view){high=!high;dirty=true}
  if(!paused){
   time+=dt
   if(ready&&controls().drift&&!down('Space'))begin()
   if(!ready){
    acc+=dt
    while(acc+1e-9>=STEP&&r.phase==='run'){
     const input=controls();r.liveInput=input
     step(r,input,STEP)
     acc-=STEP;tap.clear();pad.consume()
    }
   }else{
    // 站车只预打方向。按下发车才启动计时与自动给油。
    r.liveInput=controls();r.liveInput.gas=false;const wheel=r.liveInput.turn
    r.me.tyreAngle=damp(r.me.tyreAngle,.496*wheel,12.3,dt)
    tap.clear();pad.consume()
   }
   const events=r.events
   dispatchCues(events)
   audio.update(r,ready,events)
   show(dt,events);events.length=0
   if(r.phase==='finish'){
    if(!trial&&(!record||record>r.me.done)){
     record=r.me.done;try{localStorage.setItem(storage,String(record))}catch{}
    }
    menu()
   }
  }else if(dirty)show(0,[])
  requestAnimationFrame(frame)
 }
 const count=t.turns.length
 $('turns').style.setProperty('--columns',Math.ceil(count/2))
 $('shortcuts').textContent='1–9 选弯　0 第 10 弯'+(count>10?'　Shift + 1–'+(count-10)+' 选 11–'+count+' 弯':'')
 for(const b of t.turns){
  const direction=(b.side>0?'右':'左')+' '+Math.abs(b.deg)+'°',kind=turnKind(b)
  const key=b.n>10?'Shift + '+(b.n-10):String(b.n%10)
  const tip=b.pin?brakeKeys(b):b.tip
  const title='第 '+b.n+' 弯 · '+direction+' '+kind+(tip?' · '+tip:'')+'  ['+key+']'
  const btn=document.createElement('button'),pin=document.createElement('button')
  if(b.pin)btn.classList.add('hairpin')
  btn.innerHTML='<b>'+String(b.n).padStart(2,'0')+'</b><span>'+kind+'</span><small>'+direction+'</small>'
  pin.textContent=b.n
  for(const target of [btn,pin]){
   target.setAttribute('aria-label',title)
   target.title=title
   target.onclick=()=>reset(b.n)
  }
  $('turns').append(btn);$('mapPick').append(pin)
 }
 window.MochiDrive=driveHooks
 window.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return
  if(e.code==='Tab'&&e.shiftKey)return
  const code=e.code
  if(paused&&e.target===angle&&code.startsWith('Arrow'))return
  if(paused&&e.target===$('angleReset')&&(code==='Enter'||code==='Space'))return
  const digit=/^(Digit|Numpad)[0-9]$/.test(code)
  if(!motion.includes(code)&&!['Escape','Tab','Minus','KeyR','KeyM','KeyC','Enter','KeyP'].includes(code)&&!digit)return
  if((code==='Enter'||code==='Space')&&paused&&e.target.matches?.('#turns button'))return
  e.preventDefault()
  if(e.repeat)return
  if(code==='Escape'||code==='KeyP'||code==='Enter'&&paused)return pause()
  if(code==='KeyM')return audio.toggle()
  if(code==='KeyR')return reset(trial)
  if(code==='Enter'&&ready&&!paused)return begin()
  if(code==='Minus'&&t.turns.length>=11)return reset(11)
  if(code==='Tab')return switchMode()
  if(digit){
   const n=(+code.slice(-1)||10)+(e.shiftKey?10:0)
   if(n<=t.turns.length)reset(n)
   return
  }
  if(code==='KeyC'){high=!high;dirty=true;return}
  if(paused)return
  keys.add(code);tap.add(code);audio.unlock()
 })
 window.addEventListener('keyup',e=>keys.delete(e.code))
 window.addEventListener('resize',()=>{dirty=true})
 function away(){clear();if(!paused&&!ready)menu()}
 window.addEventListener('blur',away)
 document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden)away()})
 const go=$('start')
 go.onclick=()=>{if(ready&&!paused)begin()}
 const compare=$('compare');if(compare)compare.onclick=switchMode
 $('pause').onclick=pause;$('audio').onclick=audio.toggle
 $('lap').onclick=()=>reset(0);$('resume').onclick=pause
 if(__DEV__){
  window.testDrive={get r(){return r},get frame(){return stage},get ready(){return ready},get paused(){return paused},
   begin,reset,show,step:input=>step(r,input),get trial(){return trial}}
 }
 r.phase='run'
 const launch=Number(picked.get('turn'))
 reset(launch>0&&launch<=t.turns.length&&Number.isInteger(launch)?launch:0)
 show(.016,[])
 $('wait').hidden=true
 requestAnimationFrame(frame)
}
boot().catch(error=>{
 console.error(error)
 $('wait').querySelector('small').textContent='请在支持 WebGL 2 的桌面浏览器中打开。'+error.message
})
