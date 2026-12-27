import {contactsBank} from './contactsBank.js'
import {clamp,rng} from '../data.js'

const palette=[
 'wave','silk','bronze','silk','silk',null,'bamboo',null,
 null,'wave',null,null,'bronze','blade',null,'sky',
 'silk',null,null,'drum',null,'silk',null,null,
 null,null,null,'bronze',null,'wave','drum','silk',
 'bronze',null,null,'drum','silk',null,'bronze',null,
 'block',null,null,'beads','bronze',null,null,null,
 'block',null,'drum','block','beads','wave',null,null,
 'silk',null,null,null,null,null,'blade',null,
 'blade','wave','block','block','silk','bronze','drum','wave',
 'beads','bronze','beads','blade','silk','drum','bronze','block',
 'silk','bamboo','wave','silk',
 'silk','bronze','drum','sky','wave','wave','block','bamboo','block','beads','silk','bronze'
]
const pitchSteps=[.749,.841,1,1.12246,1.26,1.4983,1.6818,1.88775,2]
const hints={66:'lamp',68:'strings',70:'rim',71:'drop',73:'shine',74:'whistle',78:'time',79:'gate',80:'latch',87:'skate',92:'arch',93:'pearl',95:'flare'}
const accents={64:'release',65:'feather',66:'lamp',67:'d67',68:'pluck',69:'colour',70:'pull',71:'spill',72:'drop',
 74:'receive',75:'spear',76:'v76',77:'d77',78:'time',80:'receive',81:'feather',82:'breakers',83:'paper',84:'gather84',91:'gather91'}
let bank=null
export async function prepareHits(decode){
 if(bank||!ASSET.contacts||!window.OfflineAudioContext)return
 try{bank=await decode(new OfflineAudioContext(2,1,48000),ASSET.contacts)}catch{}
}
// A dry sound at the ear for confirmation, with the material and short
// rebound already in the recording. A whole volley can make one report
// and a softer second response, not a separate sound for each blade.
export function contactSounds(ctx,out,decode){
 if(!bank&&ASSET.contacts)decode(ctx,ASSET.contacts).then(b=>bank=b).catch(()=>{})
 let voice94=0,lastFlock=-10
 let next=-3,flight=-3,brace=-3,thud=-3,defend=-3,cueTime=-3,replyTime=-3
 const r=rng(546835),voices=new Set()
 function play(hue,level,pan,rate=1,priority=1,exact=false){
  if(voices.size>=(priority===3?9:priority>1?8:priority?6:4)||!contactsBank[hue])return false
  const [offset,span]=contactsBank[hue]
  const source=ctx.createBufferSource(),amp=ctx.createGain(),dir=ctx.createStereoPanner()
  const now=ctx.currentTime
  source.buffer=bank
  voices.add(source)
  source.playbackRate.value=rate*(exact?1:.977+.043*r())
  const length=span/source.playbackRate.value
  amp.gain.setValueAtTime(level,now)
  amp.gain.setValueAtTime(level,now+length-.043)
  amp.gain.linearRampToValueAtTime(0,now+length)
  dir.pan.value=clamp(pan,-.69,.69)
  source.connect(amp);amp.connect(dir);dir.connect(out)
  source.onended=()=>{source.disconnect();amp.disconnect();dir.disconnect();voices.delete(source)}
  source.start(now,offset,span)
  return true
 }
 return (e,a)=>{
  if(!bank)return false
  const side=e.side||0,k=clamp(e.force||1,.419,1.353)
  const struck=e.mode!=='reply'&&contactsBank['i'+e.val]?'i'+e.val:null
  const tone=e.mode==='reply'?'blade':palette[e.val]||'block'
  const now=ctx.currentTime
  const id=a?.id
  switch(e.type){
   case 'skill':{
    if(id===94){
     // 每次呼鸟只奏一个短句。三群掠过各有自己的拍翅，避免用同一句哨声反复升调。
     const v=['v94','v94_1','v94_2'][voice94]
     voice94=(voice94+1)%3
     return play(v,.191,0,1,2,true)
    }
    const v='v'+id
    if(!contactsBank[v])return false
    // The older cars have pitched melodies. Mix a single quiet kinetic
    // sound underneath. New cars use complete rendered articulations.
    const played=play(v,id<64?.135:id===68||id===70?.265:id===89?.271:id===95?.209:.237,0,1,2,id===68||id===70)
    return played&&id>=64
   }
   case 'bodyNote':{
    if(e.val===63)return play('colour',.194,side*.294,.868,2,true)
    return play(e.pitch===0?'bronze':e.pitch===1?'d77':'shine',.173,side*.342,e.pitch?1.036:.943,2,true)
   }
   case 'gardenTone':{
    if(e.pitch<0)return play('off',.117,side*.317,1.091,2,true)
    if(e.val===22)return play(e.pitch?'pearl':'feather',e.pitch?.176:.113,side*.303,e.pitch?1.107:.912,2,true)
    if(e.val===90)return play('snap',.201,side*.381,.886,2,true)
    if(e.val===28)return play('silk',.156,side*.46,1.136,2,true)
    return play('pour1',.198,side*.359,1.224,2,true)
   }
   case 'dialNote':{
    if(e.val===78)return play(e.pitch===0?'time':e.pitch===1?'shine':'off',e.pitch===0?.181:.123,side*.317,e.pitch===0?.787:e.pitch===1?1.184:.969,2,true)
    return play(e.pitch===1?'spill':'drop',.148,side*.288,e.pitch===1?1.117:.741,2,true)
   }
   case 'arrayTone':
    if(e.val===48)return play(e.pitch<0?'pearl':'d67',.189,side*.28,e.pitch<0?1.06:.924,2)
    return play(e.val===62?'blade':'silk',e.val===62?.214:.162,side*.31,e.val===62?.921:1.087,2)
   case 'silhouette':
    if(e.val===33)return play(['blade','silk','bronze','gather84','latch','lamp'][e.pitch],.167,side*.37,1.062,2)
    return play(e.pitch<0?'off':e.pitch===2?'pull':e.pitch===0?'latch':'receive',e.pitch?.176:.147,side*.412,e.pitch?.924:1.031,2)
   case 'touchTone':{
    const n=e.val,step=e.pitch
    if(e.deck){
     const b=n===58?['colour','shine']:n===83?['paper','feather']:['arch','d67']
     return play(b[+!!step],step?.132:.173,side*.194,step?1.054:.917,2,true)
    }
    let short=n===89?`pour${step}`:hints[n]
    if(step<0)short=n===71?'spill':n===80?'snap':'off'
    if(!short)return false
    const gate=n===79&&step>0,beat=n===68||n===70
    const detune=n===93?[.84,1,1.191][step]:n===87?[1,1.093,1.174][step]:gate?pitchSteps[step-1]:step<1?1:n===66?[.841,1,1.26][step-1]:n===71?[.89,1,1.12][step-1]:1
    cueTime=now
    return play(short,beat?.281:gate?.213:n===87?.231:n===89?.192:.196,side*.241,detune,beat?3:2,true)
   }
   case 'resonate':{
    if(id===94){
     if(now-replyTime>.477)play('r94',.113,side*.242,1,1,true)
     replyTime=now
     return true
    }
    if(id===79||(id===78||id>=84)&&now-cueTime<.261)return true
    if(id===19&&e.text==='采青')return play('paper',.263,-.19,1.114,2)
    let short=accents[id]
    if(!short)return false
    if(now-replyTime<.103)return true
    replyTime=now
    const b=a.focus
    if(id===68&&b?.count>=4)short='sweep'
    if(id===65||id===81){if(e.text==='点水')short='spill'}
    if(id===66&&b?.scene===2)short='v8'
    if(id===69&&b?.fired)short='v69'
    if(id===82&&e.text==='借流')short='spill'
    if(id===83&&b?.fired)short='v83'
    const rate=id===68?(b?.count===3?1.33484:1):id===70?1+.052*(b?.chain||0):id===83?1+.122*(b?.count||0):1
    return play(short,id===68||id===70?.276:.215,side*.213,rate,2,id===68||id===70)
   }
   case 'wardTone':
    if(!contactsBank['d'+e.val])return false
    if(now-defend>.104){
     defend=now;play('d'+e.val,.262,side*.273,1,2)
    }
    return true
   case 'deflect':return now-defend<.077
   case 'beadSeat':
    play('p'+e.val,.289,side*.348,1,2)
    return true
   case 'flyingBrush':
    if(now-flight<.17)return true
    flight=now
    if(e.mode!=='reply'&&contactsBank['f'+e.val]){
     if(e.val===94){
      const n=e.order===1?1:e.order===2?2:0
      play(['f94','f94_1','f94_2'][n],[.102,.108,.124][n],side*.387,1,1,true)
     }else play('f'+e.val,.164,side*.273,e.order?1.081:1,1)
    }else play(tone==='blade'||tone==='bamboo'?'edge':'gust',.119,side*.213,tone==='wave'?.89:1.037,0)
    return true
   case 'landedSpell':{
    const span=now-next
    if(span<.083)return true
    next=now
    const far=clamp(Math.abs(e.range||0)/114)
    if(struck==='i94'){
     // 首次命中保留木质冲击，后两群让位给尾音与下一次展翼。
     const echo=now-lastFlock<1.26
     lastFlock=now
     play(struck,(echo?.152:.279)*(.678+.291*k)*(1-.111*far),side*.276,echo?.891:1,1,true)
     return true
    }
    play(struck||tone,(span<.267?.128:.354)*(.673+.337*k)*(1-.137*far),side*.253,1.111-.112*k)
    return true
   }
   case 'repelled':
    if(now-brace>.242&&now-next>.113){
     brace=now;play('guard',.21,side*.244,1.092)
    }
    return true
   case 'tagged':
    if(now-thud<.116)return true
    thud=now
    play('heavy',.278*(.623+.39*k),side*.116,.971,2)
    play(struck||tone,.193*k,-side*.49,.925,2)
    return true
  }
  return false
 }
}
