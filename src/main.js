import {driverPad} from './driverPad.js'
import {keyboardTurn,liveControls} from './liveControls.js'
import {dispatchCues,driveHooks} from './driveCues.js'
import {firstStrokes} from './prime.js'
import {spread,volumes,leafOf,volumeStart} from './shelf.js'
import {atlas,trialPage,trialHint} from './atlas.js'
import {segments} from './segments.js'
import {trackFor} from './track.js'
import * as T from 'three'
import {use as useTool} from './pickup/clash.js'
import {bruise,railPressure} from './contest/binding.js'
import {sweep,ward,spread as paintTest} from './contest/duel.js'
import {STEP,cast,newRace,step,restore,finishSave,saveSeals,keyFor} from './physics.js'
import {driver} from './cabin/index.js'
import {visitCabin} from './cabin/visit.js'
import {seated} from './ui.js'
import {displayRatio,racingRatio} from './renderScale.js'
import {raceView} from './view.js'
import {raceHUD} from './hud.js'
import {dragonProof,independent,proofAction,angle,mark as markLens} from './atelier/cobalt/salon.js'
import {showroom} from './show.js'
import {loadAssets,sheetURL} from './util.js'
import {printPage,home,garage,collection,by,inspect,root,tracks,album,settings,guide,techniques,pauseMenu,results} from './ui.js'
import {mixer} from './audio.js'
import {pieces} from './score.js'
import {initInk,homeFx} from './ink.js'
import {paintVista,clearVista} from './panorama.js'
const still=window.matchMedia('(prefers-reduced-motion: reduce)')
import {opponents,driverClass} from './opponents.js'
import {mod,CARS,COURSES,MODES,clamp,ARTS} from './data.js'

const settingsKey=dragonProof?'mochi-long-1':'mochi-huifeng-drive-1'
const p={car:0,pins:[],track:0,mode:0,art:0,charms:true,manual:false,feats:true,roadbook:true,shake:1,taps:true,finals:true,clickVol:.785,endVol:.895,fxVol:.92,musicVol:.407,song:0,sound:true,effects:true,music:true,quality:1,laps:1,difficulty:1,assist:1,camera:0,fx:true}
const store={p,best:{},practice:{},ghost:{},seals:{},medals:{},total:0}
try{
 let saved=JSON.parse(localStorage.getItem(settingsKey)||'{}')
 if(!saved.p){
  let previous=JSON.parse(localStorage.getItem('mochi-save-1')||'{}')
  if(previous.p)saved={p:previous.p,seals:previous.seals,total:previous.total}
 }
 Object.assign(p,saved.p)
 // Carry earlier explicit mute and volume choices into the split buses.
 if(saved.p&&saved.p.taps==null){
  p.taps=p.finals=!!p.effects
  if(p.fxVol!==.92)p.clickVol=p.endVol=p.fxVol
 }
 for(const k of ['fxVol','clickVol','endVol','musicVol'])p[k]=Number.isFinite(p[k])?clamp(p[k],0,1):.75
 for(let k of ['best','seals','medals','ghost','total','practice'])if(saved[k])store[k]=saved[k]
 for(let [key,min,max] of [['shake',0,2],['art',0,ARTS.length-1],['song',0,1],['car',0,CARS.length-1],['track',0,COURSES.length-1],['mode',0,MODES.length-1],['quality',0,2],['laps',1,3],['assist',0,2],['difficulty',0,opponents.length-1],['camera',0,3]])p[key]=clamp(+p[key]|0,min,max)
}catch{}
// 旧存档里的油门开关已停用。自动给油与自动换挡互相独立。
delete p.auto
delete p.legacy
p.assist=0
p.pins=Array.isArray(p.pins)?[...new Set(p.pins.filter(i=>Number.isInteger(i)&&!!CARS[i]))]:[]
delete p.cobalt
// Migrate the former common technique to all unconfigured cars.
p.kit=CARS.map((_,i)=>{
 const art=p.kit?.[i]
 return Number.isInteger(art)&&ARTS[art]?art:p.art
})
function equipCar(i){
 p.car=mod(i,CARS.length)
 p.art=p.kit[p.car]
}
if(dragonProof)Object.assign(p,{car:0,track:0,mode:1,camera:0,manual:false,laps:1})
equipCar(p.car)
const audio=mixer(p),controller=driverPad()
let latched=new Set(),optionTab=0,leaf=0
let inside=null,race=null,view=null,paused=false,acc=0,keys=new Set(),events=[]
let state='home',modal='',pageIndex=0,renderer,show,ctx,w,h,dpr,loadTicket=0
let hud,leg=0,trialStart=false,assembling=false
const pages=()=>segments(trackFor(p.track))
let old=0,time=0,drag=null,prevRender=-100
const overlay=by('overlay'),stage=by('stage'),loading=by('loading')
function save(){
 try{localStorage.setItem(settingsKey,JSON.stringify(store))}
 catch{
  try{
   const ghost={},k=keyFor(p)
   if(store.ghost[k])ghost[k]=store.ghost[k]
   localStorage.setItem(settingsKey,JSON.stringify({...store,ghost}))
  }catch{}
 }
}
function resize(){
 // 相机、场景和仪表共用浏览器实际摆放画布的尺寸。嵌入、全屏和缩放时
 // clientRect 允许小数，直接读取 window 的整数宽高会把两层画面错开。
 const box=stage.getBoundingClientRect()
 w=box.width||innerWidth;h=box.height||innerHeight
 dpr=displayRatio(p.quality,devicePixelRatio)
 renderer.setDrawingBufferSize(w,h,view?racingRatio(w,h,p.quality,dpr,race.p.track):dpr)
 show.resize(w,h);view?.resize(w,h)
 ctx.canvas.width=Math.round(w*dpr);ctx.canvas.height=Math.round(h*dpr)
 ctx.setTransform(ctx.canvas.width/w,0,0,ctx.canvas.height/h,0,0)
 prevRender=-100
}
let tuneButton=null,preview=false
const listening=()=>preview&&state==='tracks'&&ASSET['theme'+p.track]?p.track:-1
function reflectTune(){
 if(!tuneButton)return
 let a=audio.state
 let playing=p.sound&&p.music&&p.musicVol>0&&a.playing&&(state==='tracks'?a.track===p.track&&preview:a.mode==='lobby')&&audio.context?.state==='running'
 let selected=playing?'true':'false'
 if(tuneButton.getAttribute('aria-pressed')===selected)return
 tuneButton.setAttribute('aria-pressed',selected)
 if(state==='tracks'){
  tuneButton.title=playing?'结束试听，续播大厅曲':'试听《'+pieces[p.track]+'》'
  tuneButton.querySelector('small').textContent=playing?'在听':'试听'
 }else tuneButton.title=(playing?'暂停':'播放')+'大厅曲《一笔开山》'
 tuneButton.setAttribute('aria-label',tuneButton.title)
}
function boardCabin(id=p.car){
 if(dragonProof||inside||modal||!['cars','inspect'].includes(state))return
 release();cancelDrag()
 inside=visitCabin(p,id)
 ctx.clearRect(0,0,w,h)
 drawUI()
}
function leaveCabin(adopt){
 const id=inside.id
 release();cancelDrag()
 inside.dispose();inside=null
 if(adopt&&id!==p.car)choose(id)
 else drawUI()
}
function drawUI(){
 if(inside){seated(inside.id,inside.id===p.car,inside.detail);prevRender=-100;return}
 if(state==='home')home(p)
 if(state==='cars')garage(p,leaf,assembling)
 if(state==='inspect'){dragonProof?independent(p):inspect(p);markLens()}
 if(state==='tracks'){tracks(p,store);updateVista()}else clearVista()
 if(state==='atlas')atlas(p,leg,store)
 if(state==='album')album(store,pageIndex)
 tuneButton=root.querySelector('.melody')
 reflectTune()
 const paperPage=state==='album'||state==='tracks'||state==='atlas'
 stage.style.visibility=paperPage?'hidden':'';ctx.canvas.style.visibility=paperPage?'hidden':''
 show.setPage(state);prevRender=-100
}
function release(){
 keys.clear();latched.clear();controller.clear()
 for(let b of root.querySelectorAll('.held'))b.classList.remove('held')
}
function updateVista(){
 if(state==='tracks')paintVista(by('vista'),p.track,!still.matches&&!modal&&!document.hidden)
}
function modalTo(next,tab=0){
 release()
 modal=next
 updateVista()
 if(next==='settings')settings(p,state==='race',optionTab)
 else if(next==='catalog')collection(p)
 else if(next==='arts')techniques(p)
 else if(next==='print')printPage(store,pageIndex-CARS.length,tab)
 else if(next==='guide')guide(tab,p.car)
 else if(next==='pause')pauseMenu(race)
 else if(next==='finish'){if(race.trial)trialPage(race);else results(race)}
 else{overlay.className='';overlay.innerHTML=''}
 if(next){root.inert=true;overlay.querySelector('.dialog').scrollTop=0}
 else root.inert=false
 prevRender=-100
}
function go(page){
 if(inside){cancelDrag();inside.dispose();inside=null}
 if(dragonProof)page='inspect'
 if(view){view.dispose();view=null;audio.stop();if(renderer.getPixelRatio()!==dpr)renderer.setDrawingBufferSize(w,h,dpr)}
 if(race){saveSeals(store,race);save();race=null}
 modalTo('');paused=false;release();loadTicket++
 if(page!=='inspect'&&page!=='cars')assembling=false
 state=page;preview=false
 if(page==='home'||page==='cars')show.reset()
 stage.style.cursor=''
 by('lake').style.display=''
 loading.classList.add('hidden')
 show.change(p.car)
 if(page==='atlas')leg=mod(leg,pages().length)
 if(page==='album')pageIndex=p.car
 if(page==='cars')leaf=leafOf(p.car)
 drawUI()
 if(!dragonProof&&page==='inspect')angle(show,0)
}
function choose(i){
 equipCar(i);leaf=leafOf(p.car)
 show.change(p.car);drawUI();save()
 if(state==='inspect')angle(show,0)
}
function option(name,i){
 const check=['sound','music','effects','taps','finals','fx','manual','feats','roadbook'].includes(name)
 if(name==='section'){optionTab=i;modalTo('settings');return}
 if(name==='art'&&ARTS[i]){p.kit[p.car]=p.art=i;modalTo('');save();drawUI();return}
 if(check||['quality','camera','shake'].includes(name)){
  p[name]=check?!!i:i
  if(race&&name==='fx')race.p.fx=p.fx
  if(name==='sound'&&i===1)audio.unlock()
  if(name==='music'&&i===1&&p.sound)audio.unlock()
  if(name==='quality')resize()
  save();modalTo('settings');if(state!=='race')drawUI()
 }else if(['track','mode','level','lap','charms'].includes(name)){
  if(name==='charms')p.charms=!!i
  else if(name==='level')p.difficulty=driverClass(i)
  else if(name==='lap')p.laps=i+1
  else p[name]=i
  save();drawUI()
 }
}
function pause(on=true){
 if(state!=='race'||!race||race.phase==='finish')return
 paused=on
 modalTo(on?'pause':'')
 old=performance.now()
}
function dismiss(){
 if(modal==='finish')go(race?.trial?'atlas':'home')
 else if(modal==='pause')pause(false)
 else if(paused)modalTo('pause')
 else modalTo('')
}
function act(k){
 if(state==='loading')return
 if(k==='audition'&&state==='tracks'){
  preview=!preview
  if(preview){
   p.music=true;p.sound=true
   if(!(p.musicVol>0))p.musicVol=.407
   audio.unlock();save()
  }
  audio.update(null,false,modal,[],listening());reflectTune()
  return
 }
 if(k==='melody'){
  // A first click on the song name is itself the audio unlock gesture.
  let active=tuneButton?.getAttribute('aria-pressed')==='true'
  p.music=!active
  if(p.music){p.sound=true;if(!(p.musicVol>0))p.musicVol=.407;audio.unlock()}
  audio.update(null,false,modal)
  save();drawUI();root.querySelector('[data-act="melody"]')?.focus({preventScroll:true})
  return
 }
 if(k.startsWith('listen-')&&modal==='settings'){
  if(p.sound){audio.unlock();audio.preview(Number(k.slice(7)))}
  return
 }
 audio.unlock();audio.click(k)
 if(inside&&k!=='full'){
  if(k==='seat-use'||k==='unseat'||k==='back')leaveCabin(k==='seat-use')
  else if(k==='seat-focus'){const focus=document.activeElement?.dataset?.act==='seat-focus'
   inside.lens(!inside.detail);drawUI()
   if(focus)root.querySelector('[data-act="seat-focus"]')?.focus({preventScroll:true})}
  else if(k==='seat-prev'||k==='seat-next'){
   const focus=document.activeElement?.dataset?.act===k
   inside.shift(k==='seat-next'?1:-1);drawUI()
   if(focus)root.querySelector('[data-act="'+k+'"]')?.focus({preventScroll:true})
  }
  return
 }
 if(k==='seat'){boardCabin();return}
 if(dragonProof&&state==='inspect'&&proofAction(show,k))return
 if(k==='atlas'){
  if(!race?.trial)leg=0
  go('atlas')
 }
 else if(k==='scout'&&state==='atlas')beginLoading(true)
 else if(k==='advance'&&race?.trial){leg=mod(leg+1,pages().length);go('atlas')}
 else if(k==='restart'&&race?.trial)retryRun()
 else if(k==='restart'||dragonProof&&k==='start')beginLoading()
 else if(k==='start'&&state==='home')go('tracks')
 else if(k==='pickcar'&&state==='tracks'){assembling=true;go('cars')}
 else if(k==='launch'&&state==='cars'&&assembling)beginLoading()
 else if(k==='resume')pause(false)
 else if(k==='pause')pause()
 else if(k==='dismiss')dismiss()
 else if(k==='next')choose(p.car+1)
 else if(k==='prev')choose(p.car-1)
 else if(k==='back')go(state==='inspect'?'cars':state==='atlas'||state==='cars'&&assembling?'tracks':'home')
 else if(k==='sound'){p.sound=!p.sound;if(p.sound)audio.unlock();save();drawUI()}
 else if(k==='beckon'&&(state==='inspect'||state==='cars'))show.summon()
 else if(k==='catalog')modalTo('catalog')
 else if(k==='pin'&&state==='cars'){
  const at=p.pins.indexOf(p.car)
  if(at!==-1)p.pins.splice(at,1)
  else p.pins.push(p.car)
  save();drawUI()
 }
 else if(k==='camera'){p.camera=[3,2,0,1][p.camera];save()}
 else if(k==='full'){
  const d=document
  if(d.fullscreenElement)d.exitFullscreen()
  else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen().catch(()=>{})
  else d.documentElement.webkitRequestFullscreen?.()
 }
 else if(k==='reset'){if(state==='inspect')angle(show,0);else show.reset()}
 else if(k==='settings'||k==='guide'||k==='arts'){if(k==='settings')optionTab=state==='race'?1:0;modalTo(k)}
 else if(['cars','home','inspect','tracks','album'].includes(k))go(k)
 else if(k==='open-entry'){
  if(pageIndex<CARS.length){equipCar(pageIndex);go('cars')}
  else{p.track=pageIndex-CARS.length;go('tracks')}
  save()
 }
 else if(k.includes('-')){
  let [key,i]=k.split('-');i=Number(i)
  if(key==='leg'&&state==='atlas'){
   leg=mod(i,pages().length);drawUI()
  }
  else if(key==='scroll'&&state==='atlas'){
   p.track=mod(p.track+(i?1:-1),COURSES.length);leg=0;save();drawUI()
  }
  else if(key==='lens'&&state==='inspect')angle(show,i)
   else if(key==='print')modalTo('print',i)
  else if(key==='car')choose(i)
  else if(key==='pick'){modalTo('');choose(i)}
  else if(key==='folio'||key==='leaf'){leaf=key==='folio'?mod(i,volumes):mod(leaf+(i?1:-1),volumes);drawUI()}
  else if(key==='entry'){pageIndex=i;drawUI()}
  else if(key==='help')modalTo('guide',i)
  else option(key,i)
 }
}
function beginLoading(scout=false){
 if(state==='loading')return
 trialStart=scout
 modalTo('')
 clearVista();state='loading';release()
 let ticket=++loadTicket
 const v=COURSES[p.track]
 loading.classList.remove('hidden')
 loading.style.setProperty('--destination','url('+sheetURL('sky'+p.track)+')')
 loading.innerHTML='<div class="load-page"><h2>'+v.name+'</h2><div>'+(dragonProof?'自动给油　 S 刹车或倒车　 A D 转向　 空格 漂移　 Shift 加速　 E 技能':scout?pages()[leg].name+'　·　'+trialHint(pages()[leg],p.car):p.mode>=3?MODES[p.mode].desc:v.strategy)+'</div><i></i></div>'
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(ticket===loadTicket)startStage(ticket).catch(problem)
 }))
}
// Queue shader builds together, under the load painting. The game clock
// and input only start after the renderer has finished compiling them.
// Upload the printed panels while the loading page is still up. Waiting
// until they enter the frustum can stall the first run through a corner.
// Live maps such as the mirror and shadows are owned by their passes.
function primePaper(scene){
 const pages=new Set()
 function prepare(tex){
  if(tex?.isTexture&&!tex.isRenderTargetTexture&&!tex.isVideoTexture&&tex.image?.width&&tex.image?.height)pages.add(tex)
 }
 scene.traverse(o=>{
  const mat=o.material
  if(!mat)return
  for(let m of Array.isArray(mat)?mat:[mat]){
   prepare(m.map)
   if(m.uniforms)for(const uniform of Object.values(m.uniforms))prepare(uniform?.value)
  }
 })
 for(let img of pages)renderer.initTexture(img)
}
async function startStage(ticket){
 makeStage()
 const ready=renderer.compileAsync(view.scene,view.camera)
 const cab=view.cockpit
 const panels=renderer.compileAsync(cab.scene,cab.eye)
 // The mirror is linear, unlike the sRGB window. Queue both program
 // variants before the first draw, including meshes out of view at start.
 const previous=renderer.getRenderTarget()
 let mirror
 try{
  renderer.setRenderTarget(cab.rear.target)
  mirror=renderer.compileAsync(view.scene,view.camera)
 }finally{renderer.setRenderTarget(previous)}
 // Scenery or a plume just outside the first camera can enter the
 // scene on a bend, just as the driver needs low input latency.
 primePaper(view.scene)
 primePaper(cab.scene)
 await Promise.all([ready,panels,mirror])
 if(ticket!==loadTicket)return
 // RT colour-space variants must actually draw to the mirror at least
 // once. Submit while the loading painting is still visible.
 view.resize(w,h)
 firstStrokes(renderer,view.scene,view.camera,cab.rear.target)
 view.render(time,.001,null,[],3)
 const gl=renderer.getContext()
 const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
 if(fence){
  gl.flush()
  let begin=performance.now()
  while(ticket===loadTicket&&!document.hidden&&performance.now()-begin<540&&gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED){
   await new Promise(requestAnimationFrame)
  }
  gl.deleteSync(fence)
 }
 if(ticket===loadTicket)enterStage()
}
function launch(){
 makeStage();renderer.compile(view.scene,view.camera);enterStage()
}
import {openStudy} from './paths/study.js'
function prepareRun(){
 return openStudy(newRace({...p,mode:2,laps:1,segment:leg},null))
}
function retryRun(){
 if(!race?.trial)return
 modalTo('');release()
 const fresh=prepareRun(),a=race.me
 // The landscape and car rigs hold the original sampler. Its clock is
 // the live race. Replace the buffers on that race, keep its sampler.
 if(race.map.chart&&race.map.chart===fresh.map.chart){
  if(race.map.jack){
   // 重试分段时保留视口引用，换回本轮刚初始化的锁扣和栈板状态。
   Object.assign(race.map.jack,fresh.map.jack)
   Object.assign(race.map.jumps.at(-1),fresh.map.jumps.at(-1))
  }
  fresh.map=race.map
 }
 for(let key of Object.keys(a))delete a[key]
 Object.assign(a,fresh.me)
 fresh.me=a;fresh.actors[0]=a
 // Keep the actor and race references held by the view, while dropping
 // one-run flags added after the start, including loom, sun and inputs.
 for(let key of Object.keys(race))if(!(key in fresh))delete race[key]
 Object.assign(race,fresh)
 events=[];paused=false;acc=0
 hud=raceHUD(race,p)
 old=performance.now()
}
function makeStage(){
 if(race){saveSeals(store,race);save()}
 if(view){view.dispose();view=null}
 audio.start();release();paused=false;acc=0;events=[]
 race=trialStart?prepareRun():newRace(p,store.ghost[keyFor(p)],__DEV__?window.probe?.roster:null)
 trialStart=false
 if(dragonProof)race.me.nitro=100
 const ratio=racingRatio(w,h,p.quality,dpr,race.p.track)
 if(renderer.getPixelRatio()!==ratio)renderer.setDrawingBufferSize(w,h,ratio)
 view=raceView(renderer,race,p)
}
function enterStage(){
 state='race';hud=raceHUD(race,p)
 stage.style.visibility=ctx.canvas.style.visibility=''
 stage.style.cursor='default';by('lake').style.display='none'
 ctx.clearRect(0,0,w,h);resize()
 view.render(time,.001,ctx)
 hud.draw(ctx,w,h,0,[])
 loading.classList.add('hidden')
 old=performance.now()
}
function input(){
 if(state!=='race'||paused||modal||document.hidden||race.phase==='finish')return {gas:false,turn:0}
 return liveControls(controller,(...codes)=>codes.some(c=>keys.has(c)||latched.has(c)),keyboardTurn(keys,latched))
}
function run(dt){
 if(!view)return
 const pad=controller.read(document.hidden?null:navigator)
 if(pad.pause&&(!modal||modal==='pause'))pause(!paused)
 if(!paused&&!modal&&!document.hidden){
  if(pad.view)act('camera')
  let ctrl=input()
  race.reverse=keys.has('KeyQ')||pad.look
  acc+=dt
  while(acc>=STEP){
   step(race,ctrl);acc-=STEP
   if(controller.consume()||latched.size){latched.clear();ctrl=input()}
  }
  events=race.events.splice(0)
  dispatchCues(events)
  if(events.some(e=>e.type==='seal')){saveSeals(store,race);save()}
  if(events.some(e=>e.type==='finish')){
   finishSave(store,race);save();paused=true;modalTo('finish')
  }
 }
 audio.update(race,paused,modal,events)
 view.render(time,dt,ctx,events)
 hud.draw(ctx,w,h,paused?0:dt,events);events=[]
}
function cancelDrag(){
 if(drag&&stage.hasPointerCapture(drag.id))stage.releasePointerCapture(drag.id)
 drag=null;show.drag(false);inside?.release()
}
function controls(){
 document.addEventListener('input',e=>{
  let f=e.target.dataset.vol
  if(!['fxVol','musicVol','clickVol','endVol'].includes(f))return
  let v=clamp(+e.target.value,0,100)
  p[f]=v*.01;e.target.style.setProperty('--level',v+'%');e.target.nextElementSibling.textContent=v+'%'
  save()
 })

 document.addEventListener('click',e=>{
  let b=e.target.closest('[data-act]')
  if(b&&!b.disabled){
   if(e.detail&&document.activeElement===b)b.blur()
   act(b.dataset.act)
  }
  else if(e.target.closest('[data-role]')&&modal==='catalog')audio.click('mode')
  else if(e.target===overlay&&modal!=='finish')dismiss()
 })
 stage.addEventListener('pointerdown',e=>{
  audio.unlock()
  if(e.button!==0||!e.isPrimary||drag||!['home','cars','inspect'].includes(state)||modal)return
  stage.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,x:e.clientX,y:e.clientY}
  if(inside)inside.grip()
  else show.drag(true)
 })
 stage.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  if(inside)inside.drag((e.clientX-drag.x)/Math.max(86,w*.108))
  else show.move(e.clientX-drag.x,e.clientY-drag.y)
  drag.x=e.clientX;drag.y=e.clientY
 })
 stage.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)cancelDrag()})
 stage.addEventListener('wheel',e=>{
  if(modal)return
  if(inside){
   if(Math.abs(e.deltaY)>1.5&&inside.detail!==(e.deltaY<0)){inside.lens(e.deltaY<0);drawUI()}
  }else if(state==='inspect')show.zoom(-e.deltaY*.001)
 })
 window.addEventListener('resize',resize)
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(([box])=>{
  const {width,height}=box.contentRect
  if(width>0&&height>0&&(Math.abs(width-w)>.015||Math.abs(height-h)>.015))resize()
 }).observe(stage)
 document.addEventListener('fullscreenchange',()=>{resize();if(state!=='race')drawUI()})
 window.addEventListener('keyup',e=>keys.delete(e.code))
 function loseFocus(){
  release();cancelDrag()
  if(!paused&&state==='race')pause()
  audio.update(race,true,modal,[],listening())
 }
 window.addEventListener('blur',loseFocus)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)loseFocus();updateVista()})
 still.addEventListener?.('change',updateVista)
 window.addEventListener('keydown',e=>{
  let key=e.code
  if(modal){
   if(e.isComposing||e.keyCode===229)return
   if(modal==='finish'&&race?.trial&&key==='KeyR'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();act('restart');return}
   if(!e.repeat&&(key==='Escape'||key==='KeyP'&&modal==='pause'))dismiss()
   else if(key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){
    if(modal==='finish')act('restart')
    else if(modal==='pause')act('resume')
   }
   return
  }
  if(state==='loading'||e.metaKey||e.altKey||e.ctrlKey)return
  if(key==='KeyF'&&!e.repeat){act('full');return}
  if(inside){
   if(key.startsWith('Arrow'))e.preventDefault()
   if(key==='KeyA'||key==='KeyD')keys.add(key)
   if(e.repeat)return
   if(key==='Escape'||key==='KeyC')act('unseat')
   else if(key==='KeyV')act('seat-focus')
   else if(key==='ArrowLeft'||key==='ArrowRight')act(key==='ArrowLeft'?'seat-prev':'seat-next')
   else if(key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();act('seat-use')}
   return
  }
  if(!e.repeat&&key==='KeyC'&&(state==='cars'||state==='inspect')&&!dragonProof){act('seat');return}
  if(state==='race'){
   if(key==='Space'||key.startsWith('Arrow'))e.preventDefault()
   if(key==='KeyW'||key==='ArrowUp')return
   keys.add(key)
   if(e.repeat)return
   latched.add(key)
   if(key==='Escape'||key==='KeyP')pause()
   if(key==='KeyR'){if(race.trial)retryRun();else restore(race)}
   if(key==='KeyC')act('camera')
   return
  }
  if(e.repeat)return
  if(state==='tracks'&&key.startsWith('Arrow'))document.activeElement?.blur?.()
  if(key==='Escape'){act('back');return}
  if(state==='home'||state==='cars'||state==='inspect'){
   if(state==='inspect'&&!dragonProof&&['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(key)){
    proofAction(show,key==='ArrowLeft'||key==='KeyA'?'prev':'next')
    return
   }
   if(key==='ArrowLeft'||key==='KeyA')act('prev')
   if(key==='ArrowRight'||key==='KeyD')act('next')
  }
  if((state==='cars'||state==='inspect')&&key==='KeyG')act('beckon')
  if(state==='cars'){
   if(key==='KeyZ'&&!e.ctrlKey&&!e.metaKey)act('arts')
   if(key==='PageUp'||key==='PageDown'){e.preventDefault();act(key==='PageUp'?'leaf-0':'leaf-1')}
   if(key==='KeyT'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();act('catalog')}
   if(/^Digit[1-8]$/.test(key)){
    const slot=Number(key.at(-1))-1,id=volumeStart(leaf)+slot
    if(slot<spread&&id<CARS.length)choose(id)
   }
  }
  if(state==='album'&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key)){
    e.preventDefault()
    const step=pageIndex<CARS.length?2:1
    const d=key==='ArrowUp'?-step:key==='ArrowDown'?step:key==='ArrowLeft'?-1:1
    pageIndex=mod(pageIndex+d,CARS.length+COURSES.length);drawUI()
  }
  if(state==='inspect'&&/^Digit[1-7]$/.test(key))act('lens-'+(Number(key.at(-1))-1))
  if(state==='atlas'){
   if(e.repeat)return
   if(key.startsWith('Arrow')||key==='Enter'||key==='Space')e.preventDefault()
   if(key==='ArrowUp'||key==='ArrowDown'){
    leg=mod(leg+(key==='ArrowUp'?-1:1),pages().length)
    drawUI()
   }
   if(key==='ArrowLeft'||key==='ArrowRight')act(key==='ArrowLeft'?'scroll-0':'scroll-1')
   if(key==='Enter'||key==='Space')act('scout')
   return
  }
  if(state==='tracks'){
   if(key==='KeyL')act('atlas')
   if((p.mode===0||p.mode===3)&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&/^(?:Digit|Numpad)[1-5]$/.test(key))act('level-'+(Number(key.at(-1))-1))
   if(key==='ArrowLeft'||key==='ArrowRight'||key==='KeyA'||key==='KeyD'){
    e.preventDefault()
    act('track-'+mod(p.track+(key==='ArrowRight'||key==='KeyD'?1:-1),COURSES.length))
   }
   if(key==='ArrowUp'||key==='ArrowDown'||key==='KeyW'||key==='KeyS'){
    e.preventDefault()
    act('mode-'+mod(p.mode+(key==='ArrowUp'||key==='KeyW'?-1:1),MODES.length))
   }
  }
  if(key==='Enter'&&document.activeElement?.tagName!=='BUTTON'){
   if(state==='home'||dragonProof&&state==='inspect')act('start')
   else if(state==='tracks')act('pickcar')
   else if(state==='cars')act(assembling?'launch':'home')
  }
 })
}
// A bookmark can open the relevant itinerary before a trial. Resolve
// only a known course and its stable record, never an array index or
// instructions from the URL. Opening a bookmark alone saves nothing.
function openChapter(){
 const query=new URLSearchParams(location.search)
 const look=query.get('look')
 // Opening a portrait bookmark should not change the saved garage
 // selection, nor should it bypass the normal map/car choice to race.
 if(look&&/^[1-9]\d?$/.test(look)&&CARS[Number(look)-1]){
  equipCar(Number(look)-1)
  state='inspect'
  return query.get('detail')==='wheel'?5:0
 }
 const course=query.get('course')
 if(course&&/^[1-9]\d?$/.test(course)&&COURSES[Number(course)-1]){
  p.track=Number(course)-1
  state='tracks'
  return
 }
 const record=query.get('leg')
 if(!record||record.length>48||!/^\d{1,2}\./u.test(record))return
 const id=Number(record.split('.',1)[0])
 if(!COURSES[id])return
 const z=segments(trackFor(id)).find(m=>m.record===record)
 if(!z)return
 const car=query.get('car')
 if(car&&/^[1-9]\d?$/.test(car)&&CARS[Number(car)-1])equipCar(Number(car)-1)
 p.track=id;leg=z.index;state='atlas'
}
async function start(){
 window.MochiDrive=driveHooks
 document.documentElement.style.setProperty('--skill-ink','url('+sheetURL('inkMarks')+')')
 if(ASSET.catalog)document.documentElement.style.setProperty('--cameos','url('+sheetURL('catalog')+')')
 for(let i=0;i<volumes;i++){
  const src=sheetURL('folio'+i)
  if(src)document.documentElement.style.setProperty('--leaf'+i,'url('+src+')')
 }
 by('lake').style.backgroundImage='url('+ASSET.lake+')'
 document.documentElement.style.setProperty('--patterns','url('+sheetURL('emblems')+')')
 document.documentElement.style.setProperty('--dragon','url('+sheetURL('dragon')+')')
 ctx=by('fx').getContext('2d')
 renderer=new T.WebGLRenderer({canvas:stage,antialias:true,alpha:true,powerPreference:'high-performance'})
 await Promise.all([audio.prepare(),loadAssets(),document.fonts.load('48px Brush'),document.fonts.load('28px Song'),document.fonts.load('20px Din')])
 initInk();show=showroom(renderer)
 document.documentElement.style.setProperty('--river-mist','url('+sheetURL('sky4')+')')
 if(ASSET.cobalt)document.documentElement.style.setProperty('--water-study','url('+sheetURL('cobalt')+')')
 let lens=0
 if(dragonProof)state='inspect'
 else lens=openChapter()??0
 resize();show.change(p.car)
 drawUI()
 if(state==='inspect'){
  angle(show,lens)
  const detail=new URLSearchParams(location.search).get('detail')
  if(!dragonProof&&(detail==='seat'||detail==='helm')){
   boardCabin()
   if(detail==='helm'){inside.lens(true);drawUI()}
  }
 }
 controls()
 if(__DEV__)window.probe={T,driveHooks,useTool,newRace,cast,bruise,railPressure,sweep,ward,paintTest,driver,show,renderer,audio,go,act,p,store,get inside(){return inside},get state(){return state},get modal(){return modal},get r(){return race},get hud(){return hud},get view(){return view},frameLocked:false,pause(flag=true){paused=flag},run,step,launch,async warmStart(){await startStage(loadTicket)},keys,input,render(){view?.render(time,1,ctx);hud?.draw(ctx,w,h,0,[])}}
 loading.classList.add('hidden')
 function frame(t){
  requestAnimationFrame(frame)
  if(__DEV__&&window.probe.frameLocked)return
  if(document.hidden||state==='loading')return
  let inactive=paused||modal||state==='album'||state==='tracks'||state==='atlas'
  if(inactive&&t-prevRender<(state==='tracks'&&!modal?97:310))return
  let dt=clamp((t-old)/1000,0,.11)
  if(!paused)time+=dt
  old=t;prevRender=t
  if(state!=='race'){audio.update(null,false,modal,[],listening());reflectTune()}
  if(inside)inside.render(renderer,w/h,time,dt,keys,still.matches)
  else if(state==='race')run(dt)
  else if(state!=='album'&&state!=='tracks'&&state!=='atlas'){show.render(time,dt);homeFx(ctx,time,w,h)}
 }
 requestAnimationFrame(frame)
}
function problem(e){
 state='error';console.error(e)
 loading.className='';loading.innerHTML='<div class="error-desc">画面未能载入，请在启用 WebGL 2 的浏览器中重新打开。<br><button data-act="home">返回</button></div>'
}
start().catch(problem)
