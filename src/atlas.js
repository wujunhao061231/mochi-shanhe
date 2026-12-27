import {savedTime} from './contest/tempo.js'
import {root,action,CTA,head,modalUI,circle} from './ui.js'
import {icon} from './ink.js'
import {sealLabel} from './seals.js'
import {trackFor} from './track.js'
import {segments,trialKey,bounds} from './segments.js'
import {fmt,CARS,COURSES,CN,clamp,mod} from './data.js'

const charts=new WeakMap()
const num=n=>String(n).padStart(2,'0')
const short=n=>n<1000?Math.round(n)+' m':(n/1000).toFixed(2)+' km'
const side=z=>z.lane?(z.side<0?'左':'右'):'直'
function chart(t){
 if(charts.has(t))return charts.get(t)
 const marks=segments(t),area=bounds(t)
 const xy=p=>[(p.x-area.x)/area.size*1000,(p.z-area.z)/area.size*1000]
 const pt=(s,id)=>xy(t.sample(s,0,0,{},id))
 const pair=p=>p.map(f=>f.toFixed(2)).join(' ')
 function path(a,b,id=0){
  let pts=[],n=Math.ceil((b-a)/5)
  for(let i=0;i<=n;i++)pts.push(pair(pt(a+(b-a)*i/n,id)))
  return 'M'+pts.join('L')
 }
 const through=path(0,t.L)+'Z'
 const branches=t.forks.map(f=>path(f.s,f.e,f.id)).join('')
 const main='<path d="'+through+'" stroke="#fffbee" stroke-width="12"/><path d="'+through+'" stroke="#293f3c" stroke-width="5.4"/>'
 const byways='<path d="'+branches+'" stroke="#fffbee" stroke-width="8"/><path d="'+branches+'" stroke="#9a6533" stroke-width="4"/>'
 // Place a numbered waypoint on a clear side of each route. It remains
 // identical on selection, including when both arms have the same mouth.
 let stations=[]
 for(let lane of [null,...t.forks]){
  let begin=lane?.s||0,end=lane?.e||t.L
  for(let s=begin;s<end;s+=13.87)stations.push(pt(s,lane?.id||0))
 }
 const [x0,y0]=pt(0,0)
 let taken=[[x0,y0],[87,113],[881,898]]
 function spot(x,y,i){
  let cost=1e8,point
  for(let r of [41,58,79,93,122,153]){
   for(let j=0;j<16;j++){
    let a=.39269908*j+i*.411,X=x+Math.cos(a)*r,Y=y+Math.sin(a)*r
    let side=Math.min(X,Y,1000-X,1000-Y)
    let sep=Math.min(...taken.map(([x1,y1])=>Math.hypot(x1-X,y1-Y)))
    let value=r*.727+Math.max(0,64-sep)*9+Math.max(0,47-side)*12
    if(value>cost)continue
    let dist=45
    for(let [u,v] of stations){
     if(Math.abs(u-X)>dist||Math.abs(v-Y)>dist)continue
     dist=Math.min(dist,Math.hypot(X-u,Y-v))
    }
    value+=Math.max(0,33-dist)*4.71
    if(value<cost){cost=value;point=[X,Y]}
   }
  }
  taken.push(point);return point
 }
 let pins=marks.map((z,i)=>{
  let at=z.f?.parent?.446:z.lane?.538:.497
  let [x,y]=pt(z.s+(z.e-z.s)*at,z.lane)
  let [u,v]=spot(x,y,i)
  return {x,y,u,v,d:path(z.s,z.e,z.lane)}
 })
 const o={main,byways,pins,pt,x0,y0,distance:area.size}
 charts.set(t,o)
 return o
}
function mapPrint(t,z){
 const c=chart(t),L=segments(t)
 let [x1,y1]=c.pt(z.s,z.lane),[x2,y2]=c.pt(z.e,z.lane)
 let D=c.pins[z.index].d
 let pre=c.pt(z.s+(z.e-z.s)*.225,z.lane),next=c.pt(z.s+(z.e-z.s)*.248,z.lane)
 let angle=Math.atan2(next[1]-pre[1],next[0]-pre[0])*180/Math.PI
 const leader=c.pins.map(({u,v,x,y},i)=>{
  const on=i===z.index,color=on?'#b62e19':'#6f6147'
  return '<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+color+'" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="5.3" fill="'+color+'"/>'
 }).join('')
 const pins=c.pins.map(({u,v},i)=>action('leg-'+i,num(i+1),'map-dot'+(i===z.index?' now':''),
  'style="left:'+u/10+'%;top:'+v/10+'%" aria-label="'+L[i].name+'" title="'+L[i].name+'"')).join('')
 let bar=250000/c.distance
 return '<div class="atlas-sheet" style="--land:url('+ASSET['contour'+t.id]+')"><svg viewBox="0 0 1000 1000" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
 '<g transform="translate(69 74)"><path d="M0 2L-10 44L0 35L9 44Z" fill="#21342f"/><path d="M0 3L0 35L9 44Z" fill="#c04226"/><text y="-7" font-size="23" font-family="Song" text-anchor="middle" fill="#2b3830">北</text></g>'+
 c.main+c.byways+'<circle cx="'+c.x0+'" cy="'+c.y0+'" r="9" fill="#22342e" stroke="#fff7dc" stroke-width="4"/>'+
 '<path d="'+D+'" stroke="#fff1d8" stroke-width="17"/><path d="'+D+'" stroke="#b72d18" stroke-width="10"/>'+
 '<circle fill="#c53a20" stroke="#fff5d5" stroke-width="4" cx="'+x1+'" cy="'+y1+'" r="10.5"/>'+
 '<circle fill="#fff8e2" stroke="#b3331a" stroke-width="4" cx="'+x2+'" cy="'+y2+'" r="8.5"/>'+
 '<path transform="translate('+pre.join(' ')+') rotate('+angle+')" d="M18 0L-14 -13L-7 0L-14 13Z" fill="#c92e13" stroke="#fff3d3" stroke-width="2"/>'+
 leader+'<g transform="translate('+(955-bar)+' 937)"><path d="M0 -7V2h'+bar+'v-9M'+bar/2+' 2v-6" stroke="#5c5644" stroke-width="2.5"/><text x="'+bar*.5+'" y="-16" font-size="22" font-family="Din" text-anchor="middle" fill="#5c5644">250 m</text></g></svg>'+pins+'</div>'
}
function rise(z){
 let d=z.rise.map((h,i)=>Number((i*3.35).toFixed(2))+' '+Number((38-34*(h-z.bottom)/Math.max(9,z.top-z.bottom)).toFixed(2))).join('L')
 return '<svg class="leg-profile" viewBox="-1 0 340 45" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d="M'+d+'V44H0Z" fill="currentColor" opacity=".17"/><path d="M'+d+'" stroke="currentColor" stroke-width="1.75"/><path d="M0 44H336" stroke="currentColor" stroke-width="1"/></svg>'
}
// 选段与加载页使用同一段提示，比赛中不加文字。
const bridgeTips={
 '0.he':'看到两座红阁，提前按 E 铺桥。循墨过桥，或从另一侧起跳。',
 '11.5':'靠左上栈，顺右弯摆正车头。见到青金龙柱，按 E 沿画桥过谷。',
 '11.7':'从左边进索道，过第一对索塔前按 E 铺桥，沿桥面下山。',
 '11.an':'留在主路。离起跳台约百米时按 E 铺桥，顺着桥面接上竹索桥。'
}
export function trialHint(z,id){
 const cue=bridgeTips[z.record]
 return cue&&[58,83,92].includes(id)?CARS[id].name+' · '+cue:z.text
}
export function atlas(p,index,store){
 const t=trackFor(p.track),list=segments(t),z=list[mod(index,list.length)]
 const current=a=>store.practice?.[trialKey(a,p.assist)]
 const archive=a=>{
  // Keep historical best times visible. Replay traces still require
  // the current rules and geometry to avoid leaving the road.
  const prior=({'3.long3':'3.long','3.long2':'3.long','3.ice2':'3.ice','4.yu':'4.0','4.zhu':'4.2','4.bai':'4.5','3.bei':'3.0','3.yun':'3.1','3.shan2':'3.shan','3.qilin':'3.lin'})[a.times]||a.times||a.record
  const key=prior+'.'+p.assist
  return store.practice?.[(a.times||a.record)+'.'+p.assist+'.p1']||store.practice?.[(a.times||a.record)+'.'+p.assist+'.z1']||store.practice?.[(a.times||a.record)+'.'+p.assist+'.v5']||store.practice?.[(a.times||a.record)+'.'+p.assist+'.v4']||store.practice?.[key+'.v4']||store.practice?.[key+'.v3']||store.practice?.[key]||store.practice?.[a.record+'.'+p.assist]
 }
 const visited=a=>current(a)||archive(a)
 const count=list.filter(visited).length
 const best=visited(z)
 const m=t.course
 const nav=action('scroll-0',icon('left'),'atlas-turn','aria-label="上一卷"')+'<i>卷'+CN[p.track]+'</i>'+
 action('scroll-1',icon('right'),'atlas-turn','aria-label="下一卷"')
 const listHTML=list.map((l,i)=>action('leg-'+i,'<small>'+num(i+1)+'</small><span>'+l.name+'</span><em>'+l.kind+'</em>',
  'atlas-line'+(l===z?' current':'')+(visited(l)?' done':''),'aria-pressed="'+(l===z)+'"')).join('')
 const row=Math.ceil(list.length/3),slot=z.index
 const pos=(slot%3)*50+'% '+Math.floor(slot/3)*100/(row-1)+'%'
 const picture='<div class="leg-pic" style="background-image:url('+ASSET['viewpoint'+p.track]+');background-size:300% '+row*100+'%;background-position:'+pos+'"></div>'
 const guide=trialHint(z,p.car)
 const timing=best?(current(z)?'本段最佳':'旧版纪录')+'　<b>'+fmt(best.time)+'</b>　'+CARS[best.id].name:'单人试跑　·　独立计时'
 let enter=z.lane?side(z)+'岔':'主路',info=z.gain?'少走 '+z.gain+' 米':z.kind
 const label=z.lane&&z.f?.exitSide!==z.side?enter+'入，'+(z.f.exitSide<0?'左':'右')+'侧汇回':enter
 root.className='atlas'
 root.innerHTML=head('行路图','分段试跑',nav)+
 '<div class="atlas-grid"><section class="atlas-index" style="--row-height:'+Math.min(50,504/list.length)+'"><div class="atlas-title">'+sealLabel('行',true)+'<h2>'+m.name+'</h2></div>'+
 '<p>'+m.source+'</p><nav>'+listHTML+'</nav><div class="atlas-progress">试过 <b>'+count+'</b> / '+list.length+' 段</div></section>'+
 '<section class="atlas-plot">'+mapPrint(t,z)+'<div class="atlas-key"><i>主路</i><i>支路</i><i>本段</i></div></section>'+
 '<section class="leg-page">'+picture+'<div class="leg-title"><h2>'+z.name+'</h2><i>'+label+'</i></div>'+
 '<div class="leg-info"><span>全长 <b>'+short(z.meters)+'</b></span><span>高差 <b>'+z.alt+' m</b></span><span>'+info+'</span></div>'+
 rise(z)+'<p>'+guide+'</p><div class="atlas-start"><div>'+timing+'</div>'+CTA('scout','试跑此段')+'</div></section></div>'
}
import {insertStudy,paintStudy} from './studyInk.js'
export function trialPage(r){
 const q=r.trial,z=q.z,fail=q.fault
 let title=fail?'走入'+q.picked:q.isBest&&q.bestBefore?'本段新纪录':'试跑完成'
 let time=fail?'':fmt(q.elapsed)
 let last=q.bestBefore?(q.elapsed<q.bestBefore?'快 ':'慢 ')+Math.abs(q.elapsed-q.bestBefore).toFixed(2)+' 秒':'首次走完'
 if(!fail&&z.name==='鸣沙脊'&&r.me.konghou){
  last=(r.me.konghou.answer>=0?'凤鸣护身':'回旋拨弦')+'　·　'+last
 }
 if(!fail&&z.work==='duo')last=(r.me.roadArt?.highBell?'铎鸣城上':'掠过水关')+'　·　'+last
 if(!fail&&z.name==='盘龙雪垄'){
  const b=r.me.roadArt?.whip
  if(b?.snapped)last=(b.borrowed?'接力抽尜':'一鞭起旋')+'　甩尾 '+b.best.toFixed(1)+' 米　·　'+last
  else if(b?.skated)last='借冰而行　·　'+last
 }
 if(!fail&&z.name==='三兔共耳'){
  const b=r.me.roadArt?.chase
  const name=['掠过花窗','金兔初跃','青兔接力','三兔合环'][b?.count||0]
  const drift=b?.count?'　横移 '+b.marks.reduce((v,p)=>v+p.shift,0).toFixed(1)+' 米':''
  last=name+drift+'　·　'+last
 }
 if(!fail&&z.work==='ao'){
  const b=r.me.roadArt?.lamp
  if(b?.best>.05)last=(b.ride?'纸马出灯':b.lit?'鳌山初明':'掠灯')+'　横移 '+b.best.toFixed(1)+' 米　·　'+last
 }
 if(!fail&&z.work==='cang'){
  const b=r.me.roadArt?.bilge
  last=(b?.count===2?'双潮连跃':b?.count?'借浪跃舱':b?.pressed&3?'合舱未接浪':'平过船舱')+'　·　'+last
 }
 if(!fail&&q.z.name==='扬谷回风'){
  const b=r.me.roadArt?.husk
  if(b?.best>.05)last=(b.big?'满簸借风':b.first?'扬谷':'掠过竹席')+'　横移 '+b.best.toFixed(1)+' 米　·　'+last
 }
 if(!fail&&q.z.name==='回雁环'&&r.me.roadArt?.bow?.kick>=0){
  const b=r.me.roadArt.bow
  last=(b.clear?'雁翎归阵':'越过云栈')+'　'+b.flew.toFixed(2)+' 秒　·　'+last
 }
 if(!fail&&r.map.id===0){
  let story
  if(z.work==='yanzhen')story=r.stats.wingLong?'双燕同归　蓄气':r.stats.wingShort?'金燕借风　冲刺':r.stats.wingTouch?'掠过金燕':'尚未接到金燕'
  if(z.work==='juan')story=r.stats.silkCuts?'开屏借力':r.me.roadArt?.reel?.start>=0?'沿绢切弯':'沿岸过弯'
  if(z.name==='烟波长桥')story='借风回气 '+(r.me.sailSave||0).toFixed(1)+'%'
  if(z.name==='听泉径')story='雾中藏踪 '+(q.mist||0).toFixed(2)+' 秒'
  if(z.name==='鹤渡云津')story=q.inkCrossed?'画桥渡江 '+q.inkCrossed+' 米':r.stats.wings?'展翼借风':'凌空 '+r.stats.longestAir.toFixed(2)+' 秒'
  if(z.name==='石青回廊')story='过泉 '+(r.stats.bathed||0)+' / 3'
  if(z.name==='浮舟归浦')story='顺浪 '+Math.round(r.me.rideLength||0)+' 米'
  if(story)last=story+'　·　'+last
 }
 if(!fail&&r.map.id===11){
  const e=r.me.roadArt||{},w=e.works,h=e.sand,p=e.intake
  const over=q.inkCrossed?'画桥跨越 '+q.inkCrossed+' 米':r.stats.longestAir>0?'凌空 '+r.stats.longestAir.toFixed(2)+' 秒':''
  let story={
   桐花渠:'接水 '+(r.me.canal?.hit||0)+' / 3',
   伏龙栈:r.me.cloudTouch?'踏云唤龙　'+over:over,
   回龙索道:over,
   春潮破杩:w?.gift?'乘浪出堰':w?.opened?'启杩放水':w?.borrowed?'接浪':w?.cut?'续浪':'过杩',
   飞沙回澜:['过飞沙堰','拨开旋水','回澜双分'][h?.count||0],
   云落安澜:over,
   石门引水:p?.end?'水到田间':p?.cut?'过瓶口':'过峡'
  }[z.name]
  if(z.name==='春潮破杩'&&w?.ride>1)story+='　借浪 '+Math.round(w.ride)+' 米'
  if(z.name==='飞沙回澜'&&h?.passed)story+='　借道 '+h.passed+' 处'
  if(z.name==='石门引水'&&p?.d>1)story+='　引水 '+Math.round(p.d)+' 米'
  if(story)last=story+'　·　'+last
 }
 if(!fail&&r.map.id===10){
  const b=r.stats,a=r.me,f=a.raft
  // 试跑收卷时只说这一段的结果，按键和机关说明留在选段页。
  let story={
   晾坯天廊:'凌空 '+b.longestAir.toFixed(2)+' 秒',
   回轮画青:b.painted===3?'三笔成花':'青花 '+(b.painted||0)+' / 3',
   添柴候火:b.fuel===3?'窑火正旺':'引火 '+(b.fuel||0)+' / 3',
   落匣台:b.cases?(b.brokenCases?'双鲤挡撞':'双鲤护身'):'凌空 '+b.longestAir.toFixed(2)+' 秒',
   窑火飞虹:b.kilnRush?'丹火乘风':a.enamel?.paid&&a.enamel.side>0?'青釉回气':'凌空 '+b.longestAir.toFixed(2)+' 秒',
   青碓渠:'甩釉 '+(b.ceramicCuts||0)+' / 3',
   江心穿桥:['掠过三桥','瓷铃应声','双响护身','三响乘风'][b.answered||0]
  }[z.name]
  if(z.name==='柴筏渡'&&f){
   if(f.win){
    const shift=f.arm&&f.arm*f.lip>0?Math.abs(f.lip-f.startX):0
    story=(f.byOther?'接浪':'借浪')+(shift>0?'　横移 '+shift.toFixed(1)+' 米':'　凌空 '+b.longestAir.toFixed(2)+' 秒')
   }else if(f.ridden>.12)story='顺水行排　借力 '+f.ridden.toFixed(1)+' 米'
  }
  if(story)last=story+'　·　'+last
 }
 if(!fail&&r.map.id===4){
  const b=r.stats
  const story={并鳞开堰:'开闸 '+(b.plates||0)+' / 3'+(b.teamPlates?'　合力 '+b.teamPlates:'') ,渔舟汀:(b.shadCount?'鱼跃 ':'分水 ')+Math.floor(b.upstream||0)+' 米',荡帘成卷:b.sheets?'三笔成卷':'换边 '+(b.strokes||0)+' / 3'}[z.name]
  if(story)last=story+'　·　'+last
 }
 if(!fail&&r.map.id===3){
  const b=r.stats
  let story={麒麟照壁:b.wish?'麒麟点睛　踏雪':r.me.lightEye?'接珠 '+(r.me.pearlSight||0)+' / 3':'未触云纹',转龙射球:'天球 '+(b.skyBall||0)+'　地球 '+(b.snowBall||0),夜传烽火:'传烽 '+(b.signalFires||0)+' / 3',西岭逐雪:'循辙 '+Math.round(b.rut||0)+' 米',飞渡寒川:(b.summon?'卧龙出川　':'')+'凌空 '+b.longestAir.toFixed(2)+' 秒'}[z.name]
  if(story)last=story+'　·　'+last
 }
 if(!fail&&r.map.id===2){
  const b=r.stats
  const story={
   月牙泉:b.skips?'连踏三朵水花':'踏水 '+(b.splashes||0)+' / 3',
   鹿王出画:b.shelter?'鹿王护行':r.me.guest?.failed?'施术惊鹿':'未能同行',
   风穿沙门:b.ways?'两道连过':(b.opened?'破帘 '+b.opened+' 次　':'')+'穿风 '+(b.threads||0)+' / 2',
   双鼓踏歌:b.twinBeats?'双鼓连跳':'踏鼓 '+(b.faceBeats||0)+' / 2',
   琵琶天弦:(r.me.lyre?.perfect?'四弦齐鸣':(b.melody?'成曲　':'')+'拨弦 '+(b.chords||0)+' / 4'),
   滑沙听雷:b.thunder?'借沙鸣起势':r.me.sonar?.heard>0?'闻沙鸣未起势':'未听到沙鸣',
   飞天织路:(b.stoles>=2?'双绸':b.stoles?'单绸':'驭绸')+' '+Math.floor(b.riding||0)+' 米'
  }[z.name]
  if(story)last=story+'　·　'+last
 }
 if(!fail&&z.name==='汴河埠')last=(r.stats.silks?'飞过金梁':'凌空 '+r.stats.longestAir.toFixed(2)+' 秒')+'　·　'+last
 if(!fail&&z.name==='五殿回廊')last='花台借力 '+(r.stats.tables||0)+' / 3　·　'+last
 if(!fail&&z.name==='金明争标')last=(r.stats.pennants?'夺标　护身三秒':r.stats.takes?'追上锦标':'借风 '+(r.stats.followed||0).toFixed(1)+' 秒')+'　·　'+last
 if(!fail&&z.wheel)last=(r.stats.starRolls?['摘星',savedTime(r.wheel?.saved)].filter(Boolean).join('　'):r.wheel?.hit?'穿环回旋':'天风云阶')+'　·　'+last
 if(!fail&&z.moon)last=(r.stats.moonCatch?'逐月　护身 2 秒':r.cassia?'已收金桂':'金桂未收')+'　·　'+last
 if(!fail&&z.phoenix)last='最久凌空 '+r.stats.longestAir.toFixed(2)+' 秒　·　'+last
 if(!fail&&z.qing)last=(r.qing?.done?'成曲　':'同侧　')+(r.qing?.hits||0)+' / 5　·　'+last
 if(!fail&&z.opera)last=(r.stats.beats?'合拍起漂':'错过锣点')+'　·　'+last
 if(!fail&&z.carp)last=(r.stats.reversals?'双鲤回锋':r.carp?'红鲤已亮':'双鲤未亮')+'　·　'+last
 if(!fail&&z.weave)last=(r.stats.weaves?'飞梭连喷':r.weft?'引丝未接喷':'未引丝')+'　·　'+last
 if(!fail&&z.plumes)last=(r.stats.plumes===3?'三羽齐收':'借风 '+r.stats.plumes+' / 3')+'　·　'+last
 if(fail)last=z.lane?'从'+side(z)+'侧岔口进入'+z.name:'留在主路，沿线直行'
 let t='<p>'+r.map.course.name+'　·　'+z.name+'</p><strong>'+time+'</strong><div>'+last+'</div>'
 if(!fail)t+='<div class="tryline">均速 '+Math.round(z.meters*3.6/q.elapsed)+' km/h　·　'+(r.stats.airCharge>=.995?'凌空蓄气 +'+Math.round(r.stats.airCharge)+'%　·　':'')+(q.clean?'擦碰 '+q.clean+' 次':'全段无碰撞')+'</div>'
 const controls=action('atlas','行路图','border-btn')+CTA('restart','再试一次')+action('advance','下一段'+icon('right'),'thin')
 modalUI(title,'<div class="try-card">'+t+insertStudy(r)+'</div>','try-page',controls)
 paintStudy(r)
}
