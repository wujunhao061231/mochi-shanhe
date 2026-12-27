import {coloursOf} from './journeys/atlas.js'
import {decode} from './acoustics.js'

export const pieces=['青绿长风','汴水灯鼓','燃沙舞','烽火照关','雨过汀洲','松风万壑','锦江鼓阵','云阶摘星','刺桐潮生','稻浪新晴',...coloursOf('music')]

// A decoded song is much larger than its MP3. Keep only the lobby and
// the current course. The version number cancels stale decodes on a restart.
export function soundtrack(ctx,bus){
 const buffers=new Map()
 const sourceFor=id=>id<0?'lobby':'theme'+id
 let active=null,wanted=null,version=0,paused=null,menuPosition=0
 function load(id){
  if(buffers.has(id))return buffers.get(id)
  const src=ASSET[sourceFor(id)]
  if(!src)return
  if(id>=0)for(let k of buffers.keys())if(k!==-1&&k!==id)buffers.delete(k)
  const p=decode(ctx,src).catch(error=>{console.warn('音轨解码未完成',id,error);return null})
  buffers.set(id,p)
  return p
 }
 function stop(remember=false,time=.58){
  ++version
  wanted=null
  if(!remember)paused=null
  if(!active)return
  const {song,gain,id,start,offset}=active,t=ctx.currentTime
  const cursor=(t-start+offset)%song.buffer.duration
  if(id<0)menuPosition=cursor
  if(remember)paused={id,offset:cursor}
  gain.gain.cancelScheduledValues(t);gain.gain.setValueAtTime(gain.gain.value,t)
  gain.gain.linearRampToValueAtTime(0,t+time)
  song.stop(t+time+.007)
  active=null
 }
 function follow(id,play=true,release=.136){
  if(!play){
   if(wanted!==null)stop(true,release)
   return
  }
  if(wanted===id)return
  const ofs=paused?.id===id?paused.offset:id===-1?menuPosition:0
  stop()
  wanted=id
  let n=version
  const data=load(id)
  data?.then(buffer=>{
   if(n!==version||!buffer)return
   let song=ctx.createBufferSource(),gain=ctx.createGain(),start=ctx.currentTime
   gain.gain.setValueAtTime(0,start)
   // Let the pickup of the menu piece speak before the first downbeat.
   gain.gain.linearRampToValueAtTime(id<0?1.174:1,start+(ofs?.135:id<0?.092:.531))
   song.buffer=buffer;song.loop=true
   let water=null
   song.connect(gain)
   if(id===8){
    water=ctx.createBiquadFilter()
    water.type='highshelf'
    water.frequency.value=1810
    water.gain.value=0
    gain.connect(water);water.connect(bus)
   }else gain.connect(bus)
   song.onended=()=>{song.disconnect();gain.disconnect();water?.disconnect()}
   song.start(start,ofs)
   active={song,gain,start,offset:ofs,id,water}
  })
 }
 // The waterline follows the car rather than the playhead. Keep the
 // low pulse clear while softening just the upper partials underwater.
 function submerge(r){
  const b=active?.water
  if(!b)return
  const m=r?.me,t=r?.map
  const y=t?.id===8?t.sample(m.s,m.x,0,{},m.route).y+m.h:3
  const amount=Math.min(1,Math.max(0,(-y-.21)/8.69))
  b.gain.setTargetAtTime(-5.83*amount,ctx.currentTime,.163)
 }
 return {follow,submerge,stop,load,get cursor(){return active?Math.max(0,ctx.currentTime-active.start+active.offset)%active.song.buffer.duration:null},get state(){return {playing:active?1:0,track:wanted,offset:active?.offset??paused?.offset??0,submersion:active?.water?.gain.value||0,mode:active?active.id===-1?'lobby':'race':''}}}
}
