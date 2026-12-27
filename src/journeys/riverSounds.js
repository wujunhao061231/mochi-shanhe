// 车轮边的干声短，渠外的余音交给环境声场。音乐开关不控制机关反馈。
import {sluiceClips as scores} from './springBank.js'
import {clamp} from '../data.js'
let wave=null,loading=null
export async function prepareRiver(decode,live=null){
 if(wave||!ASSET.sluice||!live&&!window.OfflineAudioContext)return
 if(loading)return loading
 const c=live||new OfflineAudioContext(2,1,48000)
 loading=decode(c,ASSET.sluice).then(b=>{wave=b}).catch(()=>{}).finally(()=>{loading=null})
 return loading
}
export function riverSounds(ctx,output,decode){
 const values={hide:.104,rim:.102,echo:.109,skin:.146,rush:.096,hoof:.096,wheel:.122,porcelain:.073,breeze:.073,dip:.089,flow:.111,bank:.132,part:.242,slack:.117,catch:.106,share:.123,crest:.166,sweep:.192,turn:.224,spiral:.183,inlet:.078,throat:.111,reach:.126,down:.144,sag:.19}
 const motion={hoof:[.062,.417],porcelain:[-.357,.136],rush:[-.21,.197],wheel:[-.31,.484],breeze:[.317,-.39],catch:[.51,-.31],share:[-.41,.379],sweep:[-.47,.553],turn:[.34,-.667],spiral:[.13,-.521]}
 const voices=new Set()
 let last=-11,lastKey=''
 return e=>{
  if(e.type!=='turnWork'||!['kai','sha','ping','an','barrel','ridge'].includes(e.key))return false
  if(!wave){prepareRiver(decode,ctx);return e.key==='ridge'}
  const name=e.key==='barrel'?(e.stage==='bank'?'throat':'inlet'):e.stage==='slack'?'share':e.stage==='spiral'?'turn':e.stage
  if(!scores[name])return false
  const t=ctx.currentTime+(e.delay||0)
  if(voices.size>=4||lastKey===name&&t-last<.216)return true
  const [offset,span]=scores[name],play=ctx.createBufferSource(),vol=ctx.createGain(),pos=ctx.createStereoPanner()
  const level=values[e.stage]||.123
  play.buffer=wave
  const rate=e.key==='barrel'?(e.stage==='dip'?.901:e.stage==='flow'?1.096:1.337):e.stage==='slack'?1.09:e.stage==='spiral'?.881:1
  const [before,after]=motion[e.stage]||[clamp((e.x||0)*.043,-.42,.42),0]
  pos.pan.setValueAtTime(before,t)
  pos.pan.linearRampToValueAtTime(after,t+span*.504)
  vol.gain.setValueAtTime(level,t)
  vol.gain.setValueAtTime(level,t+span/rate-.051)
  vol.gain.linearRampToValueAtTime(0,t+span/rate-.001)
  play.connect(vol);vol.connect(pos);pos.connect(output)
  play.playbackRate.value=rate
  play.onended=()=>{voices.delete(play);play.disconnect();vol.disconnect();pos.disconnect()}
  voices.add(play);play.start(t,offset,span)
  last=t;lastKey=name
  return true
 }
}

