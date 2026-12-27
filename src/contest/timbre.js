// Short acoustic gestures for the racing line. Use the same room as the
// car and the track. Remote powers never each start a complete sound;
// only the nearest incoming strike gets a directional pass.

const voices=[
 '水','翎','钟','绸','雪','刃','竹','铃','蹄','水','翎','水','弦','纸','玉','星',
 '织','绸','玉','鼓','水','纸','雪','竹','星','木','雨','钟','纸','墨','埙','织',
 '鼓','纸','笙','鼓','绸','玉','钟','埙','铃','雨','雨','铃','玉','水','蹄','炉',
 '石','铃','印','木','竹','墨','钟','石','绸','钟','石','玉','埙','笙','刃','木',
 '弦','水','铃','木','弦','玉','鼓','水','织','钟','笙','刃','绸','蹄','钟','玉','织','竹','石','纸',
 '翎','钟','鼓','雪','埙','水','墨','木','石','铃','笙','炉'
]
const notes=[196,220,293.66,329.63,392,440,494,587.33,659.26,784,880]
export function timbres({ctx,fx,room,noise,string,drum,gust,bell,hit}){
 let last=-3,deflect=-3,strike=-3
 // A rubbed clay or reed tone. Keep the air column separate from the
 // articulation, with a slightly wandering, breath-limited attack.
 function hollow(f,level,len,reed=false){
  const at=ctx.currentTime
  for(let j=0;j<3;j++){
   const o=ctx.createOscillator(),g=ctx.createGain()
   const pitch=f*[1,reed?2.003:2.912,reed?3.003:4.09][j]
   o.frequency.setValueAtTime(pitch*(.956+.008*j),at)
   o.frequency.exponentialRampToValueAtTime(pitch*1.004,at+.036)
   o.frequency.exponentialRampToValueAtTime(pitch*.988,at+len)
   g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(level*[1,.326,.116][j],at+.053)
   g.gain.exponentialRampToValueAtTime(.00001,at+len*(1-.19*j))
   g.connect(fx);g.connect(room);o.connect(g);o.start(at);o.stop(at+len+.02)
   o.onended=()=>{g.disconnect();o.disconnect()}
  }
  gust(810,2310,len*.671,.067)
 }
 function air(side,low,high,loud,len,delay=0){
  const at=ctx.currentTime+delay
  let out=ctx.createStereoPanner(),v=ctx.createGain(),pass=ctx.createBiquadFilter(),wind=ctx.createBufferSource()
  wind.buffer=noise;wind.playbackRate.value=.811
  out.pan.setValueAtTime(-side*.72,at)
  out.pan.linearRampToValueAtTime(side*.66,at+len*.841)
  pass.type='bandpass';pass.Q.value=.894
  pass.frequency.setValueAtTime(low,at);pass.frequency.exponentialRampToValueAtTime(high,at+len)
  v.gain.setValueAtTime(.00001,at)
  v.gain.linearRampToValueAtTime(loud,at+len*.277)
  v.gain.exponentialRampToValueAtTime(.00001,at+len)
  wind.connect(pass);pass.connect(v);v.connect(out);out.connect(fx)
  wind.start(at,.213);wind.stop(at+len+.004)
  wind.onended=()=>{wind.disconnect();out.disconnect();pass.disconnect();v.disconnect()}
 }
 function material(id,echo,degree){
  const family=voices[id],key=(id*3+Math.floor(id/7))%5
  const note=notes[key+Math.min(3,degree)],upper=notes[key+3],loud=echo?.054:.082
  const side=id%2?1:-1
  if(echo&&ctx.currentTime-last<.112)return
  last=ctx.currentTime
  // 音频库解码前也遵循羽声和低弦的配器。
  if(id===94){
   air(side,241,1216,echo?.068:.125,.365)
   string(146.832,echo?.039:.067,.679)
   if(!echo)string(293.665,.047,.931,.113)
   return
  }
  switch(family){
   case '钟':bell(id===38?[293.66,329.63,392,440,587.33][Math.min(4,degree)]:note,.782*loud,echo?1.112:1.671);break
   case '刃':
    air(side,326,2546,echo?.211:.176,echo?.299:.684)
    bell(echo?[587.33,740,880,988][degree%4]:392,echo?.029:.049,echo?.512:1.374)
    if(!echo)string(220,.067,1.184,.057)
    break
   case '铃':case '玉':
    bell(upper,loud*.612,echo?.856:1.218)
    if(!echo)string(notes[key+5],.068,1.03,.117)
    break
   case '鼓':
    if(id!==19)drum(.678+.096*degree+.064*key)
    air(side,1173,234,.144,.528)
    break
   case '蹄':case '石':case '印':
    hit(177,.247,.342,'lowpass',.731)
    hit(family==='石'?2313:1271,.109,.101,'bandpass',1.11,1.944)
    if(family==='印')drum(.573)
    else string(note,loud,.629,.029)
    break
   case '埙':case '笙':hollow(note,loud*.937,echo?.686:1.137,family==='笙');break
   case '竹':case '木':
    hit(1072+271*key,.143,.113,'bandpass',.843,3.372)
    string(note,loud,.376);string(upper,loud*.847,.484,.067)
    break
   case '弦':string(196,.136,1.427);string(392,.067,.71,.044);break
   case '绸':case '翎':case '纸':case '雪':
    air(-side,392,1640,.124,.571)
    air(side,1711,420,.127,.742,.072)
    string(upper,loud*.729,1.28,.091)
    break
   case '炉':case '墨':case '雨':case '水':
    air(side,1698,287,echo?.11:.193,.717)
    if(family==='雨')air(-side,2107,3163,.058,.445,.177)
    if(family==='炉')hit(207,.29,.429,'lowpass')
    string(note,loud,.93)
    if(!echo)string(notes[key+2],loud*.791,.656,.128)
    break
   default:
    string(note,loud,1.255)
    string(upper,loud*.908,1.076,.051)
    if(!echo)string(notes[key+4],loud*.839,1.077,.132)
  }
 }
 // Secondary accents. Let the short willow flick follow the steering
 // direction; reserved low notes for recovery and protection keep the
 // incoming reed and the pitch of the pickup easy to distinguish.
 function flourish(k,side){
  switch(k){
   case 0:
    air(side,426,2481,.229,.319)
    air(side,2871,612,.133,.309,.044)
    string(392,.065,.539,.046);string(587.33,.048,.533,.131)
    break
   case 1:
    air(1,241,1387,.169,.513);air(-1,626,2314,.14,.631,.102)
    hollow(329.63,.069,.768)
    string(659.26,.062,.74,.204)
    break
   case 2:
    bell(293.66,.047,1.373)
    air(-1,516,224,.169,.558)
    air(1,334,974,.123,.624,.217)
    string(220,.066,1.187,.074)
    break
   case 3:
    air(1,2246,398,.171,.643);air(-1,2198,327,.151,.509,.115)
    string(293.66,.077,.724,.063);string(392,.071,.634,.226)
    string(587.33,.061,.924,.443)
    break
   case 4:
    air(-1,1457,211,.192,.715)
    air(1,1742,431,.16,.812,.141)
    hit(263,.276,.393,'lowpass')
    string(196,.092,.873);string(392,.069,1.171,.085)
    break
   case 5:
    hollow(293.66,.056,1.19,true)
    string(440,.069,1.109,.159);string(659.26,.054,1.146,.343)
    air(1,827,2278,.109,.578,.153)
    break
  }
 }
 return (e,a)=>{
  const t=ctx.currentTime
  switch(e.type){
   case 'touchTone':
    if(e.val===70)drum(.631)
    else if(e.val===68)string(587.33,.139,.229)
    else if(e.val===79&&e.pitch>0)bell(notes[e.pitch],.052,.71)
    else if(e.pitch>0)string(notes[Math.min(9,3+e.pitch)],.074,.423)
    else hit(473,.17,.094,'bandpass',1,2)
    return true
   case 'art':flourish(e.tech,e.side||1);return true
   case 'skill':material(a.id,false,0);return true
   case 'resonate':
    if(a.id!==12)material(a.id,true,a.focus?.count||1)
    return true
   case 'incoming':
    // Short inhaled reed from the attacking side. No full E sounds
    // for remote drivers. Pitch distinguishes front from rear.
    air(-e.side,e.front?1275:727,e.front?1763:403,e.hard?.184:.117,.354)
    if(e.hard)string(e.front?494:329.63,.047,.371)
    return true
   case 'crossfire':air(-e.side,429,1965,.132,.383);return true
   case 'brace':air(-e.side,283,1421,.151,.353);return true
   case 'caught':
    bell(784,.071,.954);string(392,.077,.27)
    air(e.side,2384,376,.148,.291)
    return true
   case 'riposte':air(e.side,214,2244,.214,.435);string(659.26,.072,.71);return true
   case 'borrow':air(e.side,2679,518,.123,.691);string(493.88,.072,.711);return true
   case 'graze':air(-e.side,3481,308,.161,.25);return true
   case 'clash':
    if(t-strike>.151&&e.range<69){
     strike=t;air(e.side,1967,181,.146,.263)
     hit(1151,.144,.139,'bandpass',.96,1.667);string(440,.051,.423,.058)
    }
    return true
   case 'waterReturn':{
    air(-e.side,472,1978,.424,.361)
    string(739.99,.061,.565,.119);string(1108.73,.045,.792,.244)
    return true
   }
   case 'landedSpell':
    if(t-strike>.186){
     strike=t
     hit(1271,.088,.169,'bandpass',1.127,1.94)
     string(494,.061,.683)
    }
    return true
   case 'tagged':
    air(e.side,2174,166,.223,.344);hit(276,.277,.337,'lowpass',.716)
    string(196,.083,.315)
    return true
   case 'deflect':
    if(t-deflect>.187){deflect=t;bell(587.33,.062,1.137)}
    return true
   case 'scatter':
    air(1,3163,121,.237,.471);air(-1,1337,266,.178,.373,.025)
    string(220,.074,.466);string(196,.106,.441,.064);return true
   case 'reform':
    air(-1,258,1717,.167,.491)
    string(293.66,.087,.891);string(440,.091,1.034,.069);string(659.26,.061,.931,.145)
    return true
  }
  return false
 }
}
