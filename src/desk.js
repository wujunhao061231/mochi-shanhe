// One small recording reel of original tactile menu sounds. Its first
// decode can finish after a gesture, so retain only the last pending action.
import {deskBank} from './deskBank.js'
import {rng,clamp} from './data.js'
export function ending(r){
 if(!r||r.fail||r.trial?.fault)return 'close'
 if(r.trial)return r.trial.isBest?'prize':'record'
 if(r.scroll)return r.scroll.count===8?'prize':'record'
 if(r.brush)return r.brush.stars>=3?'prize':'record'
 if(r.p.mode===1)return r.isBest?'prize':'record'
 if(r.p.mode===2)return 'record'
 return r.place===1?'prize':'record'
}
// Decode the short reel before the first gesture, without opening an
// output device. Playback still starts only in a user-activated context.
let prepared
export async function prepareDesk(decode){
 if(prepared||!ASSET.desk||!window.OfflineAudioContext)return
 try{
  prepared=await decode(new OfflineAudioContext(2,1,48000),ASSET.desk)
 }catch{}
}
export function deskVoices(ctx,clicks,endings,decode,p){
 const R=rng(41548)
 let buffer=prepared,last=-3,serial=0,pending=null,tap=null,coda=null,current=''
 const fading=new Set()
 const enabled=final=>p.sound&&!document.hidden&&(final?p.finals&&p.endVol>0:p.taps&&p.clickVol>0)
 function fade(slot,span){
  if(!slot)return
  const t=ctx.currentTime,g=slot.amp.gain
  g.cancelScheduledValues(t);g.setValueAtTime(g.value,t)
  g.linearRampToValueAtTime(0,t+span)
  slot.src.stop(t+span+.003)
 }
 function hush(){
  pending=null
  fade(coda,.089);coda=null
  fade(tap,.024);tap=null
  for(const s of fading)fade(s,.024)
  fading.clear()
 }
 function sound(name,level,ratio,final=false){
  if(!enabled(final))return
  const time=ctx.currentTime
  if(!buffer){pending={args:[name,level,ratio,final],time};return}
  const [offset,length]=deskBank[name]
  const slot={src:ctx.createBufferSource(),amp:ctx.createGain()}
  const {src,amp}=slot
  const gap=time-last
  // A held navigation key makes a quiet flutter instead of a chord.
  if(!final&&gap<.034&&name!=='launch')return
  if(final){
   fade(coda,.058);coda=slot
  }else{
   fade(coda,.113);coda=null
   if(tap){
    fade(tap,gap>.17?.19:.042)
    fading.add(tap)
   }
   tap=slot
   level*=clamp(.416+gap*3.412,.487,1)
   last=time
  }
  current=name
  src.buffer=buffer
  src.playbackRate.value=ratio
  amp.gain.value=level
  src.connect(amp);amp.connect(final?endings:clicks)
  src.onended=()=>{
   if(coda===slot)coda=null
   if(tap===slot)tap=null
   fading.delete(slot)
   src.disconnect();amp.disconnect()
  }
  src.start(time,offset,length)
 }
 if(!buffer)decode(ctx,ASSET.desk).then(b=>{
  buffer=b
  if(pending&&ctx.currentTime-pending.time<.256)sound(...pending.args)
  pending=null
 }).catch(()=>{console.warn('界面音效加载未完成')})
 function click(key){
  if(!enabled())return
  const [k,n]=key.split('-')
  if(['sound','effects','music','taps','finals'].includes(k))return
  const tint=.995+.010*R()
  const i=++serial
  if(['restart','launch','scout','advance'].includes(k))return sound('launch',.864,1)
  if(k==='unseat')return sound('return',.678,tint)
  if(k==='seat'){
   if(!n)return sound('mount',.693,tint)
   if(n==='use')return sound('seal'+(i%2),.696,tint)
   return sound('tray'+(i%3),n==='focus'?.413:.591,tint)
  }
  if(k==='start'||k==='pickcar')return sound(k==='start'?'open':'mount',.902,tint)
  if(['back','dismiss','home','resume'].includes(k))return sound('return',.845,tint)
  if(['album','tracks','atlas','catalog','track','scroll','help','folio','leaf','guide','leg','open','entry'].includes(k))
   return sound('leaf'+((n===undefined?i:Number(n)||0)%2),k==='track'?.592:.695,tint)
  if(['next','prev','car','lens','beckon','camera'].includes(k))
   return sound('tray'+(i%3),k==='camera'?.462:.77,tint)
  if(['cobalt','art','arts','pick','cars','inspect','full'].includes(k))
   return sound('seal'+(i%2),.776,tint)
  sound('key'+(i%4),.922,tint)
 }
 function codaFor(style,track){
  const n=[-4,1,1,-2,1,-2,-2,-2,2,-4][track]||0
  // Tie the final open fifth to the departing piece when music is on.
  sound(style,style==='close'?.875:.887,style==='close'||!p.music?1:2**(n/12),true)
 }
 function finish(r){codaFor(ending(r),r.p.track)}
 function preview(i){
  if(i===0)click('mode')
  else if(i>=1&&i<=3)codaFor(['','prize','record','close'][i],p.track)
 }
 return {click,finish,hush,preview,get current(){return current}}
}
