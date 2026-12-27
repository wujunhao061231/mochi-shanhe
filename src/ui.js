import {DRIFT,NITRO} from './handling.js'
import {MIN_INK,SHORT,LONG} from './nitro.js'
import {spread,volumes,leafOf,volumeStart,plateStyle,searchCollection,titles} from './shelf.js'
import {sheetURL} from './util.js'
import {pieces} from './score.js'
import {charmURL} from './pickup/engrave.js'
import {charms} from './pickup/catalog.js'
import {comparePanel,spec,stats} from './comparison.js'
import {skillIcon,secondaryMark} from './marks.js'
import {ARTS,CARS,COURSES,CN,fmt,MODES} from './data.js'
import {sealLabel,sealNames} from './seals.js'
import {describe} from './profile.js'
import {menuMark} from './menuMarks.js'
import {icon} from './ink.js'
import {circuit,trackFor} from './track.js'
import {challengeKey,scrollKey,bendKey,threeGradeKey,earlierKey,formerKey,hallKey,single,grid,titleVerse,verses} from './challenges.js'
const commands=['开始竞速','挑战计时','自由漫游','开始淘汰赛','挑战漂移','入画集字']
export const by=id=>document.getElementById(id)
export const root=by('ui')
export const action=(key,inside,cls='',extra='')=>'<button type="button" class="'+cls+'" data-act="'+key+'" '+extra+'>'+inside+'</button>'
export const circle=(key,ic,t,cls='')=>action(key,icon(ic),'round '+cls,'title="'+t+'" aria-label="'+t+'"')
export const CTA=(key,txt,cls='')=>action(key,'<span>'+txt+'</span>'+icon('go'),'wash '+cls)
const tag=(text,cls='')=>sealLabel(text,text!=='竞速'&&text!=='最佳',cls)
export const head=(title,note='',end='')=>'<div class="head">'+circle('back','back','返回')+'<h1>'+title+'</h1>'+(note?'<span class="eyeline">'+note+'</span>':'')+'<div class="h-r">'+end+'</div></div>'
const wordmark='<div class="brand"><div class="word"><i aria-label="墨驰山河" role="img"></i>'+tag('竞速')+'</div><div class="motto">以墨为迹 <b></b> 驭风而行</div></div>'
function tools(p){
 const player=ASSET.lobby?action('melody','<i aria-hidden="true"></i><span>一笔开山</span>','melody','title="播放大厅曲《一笔开山》" aria-label="播放大厅曲《一笔开山》" aria-pressed="false"'):''
 return '<div class="tools">'+player+circle('sound',p.sound?'sound':'mute',p.sound?'关闭声音':'开启声音')+circle('full',document.fullscreenElement?'shrink':'expand','切换全屏')+'</div>'
}
const tabs=[['cars','车库'],['tracks','地图'],['album','风物图鉴'],['guide','驾驶指南'],['settings','设置']]
export function home(p){
 const c=CARS[p.car],t=COURSES[p.track]
 root.className='home'
 const buttons=tabs.map(([k,n],i)=>action(k,menuMark(i)+'<span>'+n+'</span>'+icon('right'),'entry')).join('')
 const hero='<div class="car-choice">'+action('prev',icon('left'),'switch','aria-label="上一辆"')+
   action('cars','<strong>'+c.name+'</strong>','carname','aria-label="当前赛车 '+c.name+'，打开车库"')+
   action('next',icon('right'),'switch','aria-label="下一辆"')+
   '<div class="folio-number">'+num(p.car+1)+' <i></i> '+CARS.length+'</div></div>'
 const track=action('tracks',circuit(p.track)+'<div><small>'+MODES[p.mode].name+' · '+(p.mode===2?'自由':(single(p.mode)?1:p.laps)+' 圈')+' · 自动给油</small><b>'+t.name+icon('right')+'</b></div>','quick','title="更换地图与模式"')
 root.innerHTML=wordmark+'<nav class="foyer" aria-label="大厅">'+CTA('start','开始游戏','race-btn')+buttons+'</nav>'+hero+track+tools(p)
}
export function seated(id,saved,detail){
 const car=CARS[id]
 root.className='seated'
 root.innerHTML='<div class="seat-sheet">'+
 '<div class="seat-title">'+circle('unseat','back','退出预览 · Esc')+
 '<div class="seat-caption" aria-live="polite"><small>'+num(id+1)+' / '+CARS.length+'　·　'+car.sub+'</small><h1>'+car.name+'</h1></div></div>'+
 '<div class="seat-swap">'+circle('seat-prev','left','上一辆 · ←')+circle('seat-next','right','下一辆 · →')+
 '<span><kbd>A</kbd> <kbd>D</kbd> 或拖动转向</span></div></div>'+ 
 '<div class="seat-right">'+
 CTA('seat-use',saved?'返回车外':'选用这辆','seat-choose')+action('seat-focus',icon('lens')+(detail?'全景':'细看')+' <kbd>V</kbd>','seat-detail','aria-pressed="'+detail+'"')+'</div>'
}
export function inspect(p){
 const labels=['斜前','正侧','车尾','俯看',...(p.car===0?['瓷锋','水轮','尾纹']:p.car===1?['朱漆','焰轮','长翎']:['车首','悬轮','尾饰'])]
 root.className='inspect'
 root.innerHTML=head(CARS[p.car].name,'拖动旋转 · 滚轮缩放',circle('reset','restart','重置视角'))+
 '<div class="inspect-views qy-views">'+labels.map((txt,i)=>action('lens-'+i,txt,'lens')).join('')+action('seat','入座','lens enter-seat','title="入座 · C"')+'</div>'+action('back','返回车库','border-btn inspect-back')+action('beckon','点睛 <kbd>G</kbd>','awake','title="预览车身动态"')
}

const num=n=>String(n).padStart(2,'0')
const cameo=i=>'<i aria-hidden="true" class="cameo" style="'+plateStyle(i)+'"></i>'
const tile=(a,i,id,command='car')=>action(command+'-'+i,cameo(i)+'<b><small>'+num(i+1)+'</small>'+a.name+'</b>','vehicle'+(id===i?' active':''),'data-index="'+i+'" aria-pressed="'+(id===i)+'" title="'+a.name+' · '+a.sub+'"')
export function collection(p){
 let marks=CARS.map((c,i)=>tile(c,i,p.car,'pick')).join('')
 const search='<label class="fleet-find">'+icon('lens')+'<input type="search" aria-label="查找墨车" autocapitalize="off" spellcheck="false" autocomplete="off" placeholder="编号、车名、工艺或技能"><output aria-live="polite"></output></label>'
 const roles='<div class="fleet-roles">'+['','常用','攻势','疾行','守御','辅助','控场','换势'].map(v=>'<button type="button" data-role="'+v+'" aria-pressed="'+(!v)+'">'+(v||'全部')+'</button>').join('')+'</div>'
 modalUI('彩墨车谱',search+roles+'<div class="fleet">'+marks+'</div><p class="fleet-empty" hidden>没有找到这辆车，试试编号或工艺名。</p>','collection')
 searchCollection(by('overlay'),p.car,p.pins)
}
export function garage(p,leaf=leafOf(p.car),assembling=false){
 const c=CARS[p.car]
 root.style.setProperty('--car-ink',c.trim)
 const pinned=p.pins.includes(p.car)
 const keep=action('pin','<i aria-hidden="true"></i>'+(pinned?'常用':'设为常用'),'fold','aria-label="'+(pinned?'移出常用':'设为常用')+'" aria-pressed="'+pinned+'" title="'+(pinned?'移出常用':'可从全车谱的常用页快速选择')+'"')
 const start=volumeStart(leaf)
 const items=CARS.slice(start,start+spread).map((a,j)=>tile(a,start+j,p.car)).join('')
 let nav=Array.from({length:volumes},(_,i)=>action('folio-'+i,num(1+spread*i)+' – '+num(Math.min(CARS.length,spread*(i+1))),i===leaf?'current':'','aria-label="第'+CN[i]+'页" aria-pressed="'+(i===leaf)+'"')).join('')
 root.className='garage'+(assembling?' staged':'')
 const ready=assembling?action('back',circuit(p.track)+'<div><small>'+MODES[p.mode].name+' · '+(p.mode===2?'自由':(single(p.mode)?1:p.laps)+' 圈')+'</small><b>'+COURSES[p.track].name+icon('right')+'</b></div>','quick','title="返回选图"'):''
 root.innerHTML=head(assembling?'选择赛车':'车库','共 '+CN[CARS.length-1]+' 辆',action('catalog',icon('book')+'全车谱 <kbd>T</kbd>','seeall')+ready)+
 '<div class="carinfo"><div class="overline">第'+CN[p.car]+'式　·　'+c.sub+keep+'</div><div class="car-title">'+c.name+tag(c.type)+'</div>'+
 stats(p.car)+spec(p.car)+
 '<div class="skill-card"><div class="skill-title">'+skillIcon(p.car)+'<kbd>E</kbd><h2>'+c.skill+'</h2><small>'+c.role+' · 冷却 '+c.cd+' 秒</small></div><p>'+c.effect+'</p></div>'+action('arts',skillIcon(secondaryMark(p.art))+'<kbd>Z</kbd><span>副技　<b>'+ARTS[p.art].name+'</b></span><small>更换</small>'+icon('right'),'equip')+'</div>'+
 '<div class="drag-tip">'+action('inspect',icon('lens')+'赏车','detail-link')+action('seat','入座 <kbd>C</kbd>','detail-link water-change','title="预览座舱 · C"')+action('beckon',icon('brush')+'点睛 <kbd>G</kbd>','detail-link','title="预览动态 · G"')+'</div>'+
 '<footer><div class="car-shelf"><div class="folios">'+nav+'</div><div class="carRow">'+action('leaf-0',icon('left'),'flip','aria-label="上一页"')+items+action('leaf-1',icon('right'),'flip','aria-label="下一页"')+'</div></div>'+(assembling?CTA('launch',commands[p.mode]):CTA('home','返回大厅'))+'</footer>'
 comparePanel(root,p.car)
}
import {opponents} from './opponents.js'
function chooseLevel(n){
 const buttons=opponents.map((d,i)=>action('level-'+i,d.name,n===i?'chosen':'','aria-pressed="'+(n===i)+'" aria-keyshortcuts="'+(i+1)+'" title="'+(i+1)+'　'+d.hint+'"')).join('')
 return '<div class="option"><span>对手</span><div class="segments ranks" role="group" aria-label="人机难度">'+buttons+'</div></div>'
}
const settingRow=(key,label,options,val,extra='')=>'<div class="option"><span>'+label+'</span><div class="segments '+extra+'">'+options.map((v,i)=>action(key+'-'+i,v,i===val?'chosen':'','aria-pressed="'+(i===val)+'"')).join('')+'</div></div>'
const focusX=[14,29,85,76,62,24,85,17,88,9]
function selection(p,t,m){
 const profile=describe(m)
 const level=['平缓','进阶','险峻'][t.difficulty-1]
 let stats='<strong>'+(m.metres/1000).toFixed(2)+' <em>km</em></strong><span>'+level+'</span><span>'+m.forks.length+' 条支路</span>'
 if(m.hairpins)stats+='<span>'+(m.bendCount||m.turns.length)+' 弯 · '+m.hairpins.length+' 折返</span>'
 const hills=profile.card+' 高差 '+Math.round(profile.range)+' m'
 const path=circuit(p.track,'pan-line').replace('stroke-width="4.5"','stroke-width="2.41"').replaceAll('opacity=".87" stroke-width="2.4"','opacity=".96" stroke-width="1.66" style="color:#ab4523"').replace('r="7"','r="4.33"')
 const name='<small>卷'+CN[p.track]+'　'+t.place+' · '+t.scene+'</small><h2>'+t.name+'</h2>'
 const frame=sheetURL((ASSET['scene'+p.track]?'scene':'sky')+p.track)
 const image='<div class="mist-edge" aria-hidden="true"><div class="vista-image" style="background-image:url('+frame+')"><video muted loop playsinline preload="none" disablepictureinpicture tabindex="-1" id="vista"></video></div></div>'
 return image+'<div class="main-plate">'+name+'<div class="pan-stats">'+stats+'</div><p>'+t.strategy+'</p><span>'+t.source+'</span></div>'+
  action('atlas',path+'<div>'+hills+'</div>','route-plate','aria-label="查看'+t.name+'行路图" title="展开行路图"')
}
function rushOptions(p,t){
 let laps=p.mode>=2?'':settingRow('lap','圈数',['1 圈','2 圈','3 圈'],p.laps-1)
 let level=grid(p.mode)?chooseLevel(p.difficulty):''
 let magic=grid(p.mode)?settingRow('charms','道具',['关','开'],+p.charms,'small-set'):''
 let info=p.mode===5?titleVerse(p.track):p.mode===4?'单圈目标　'+Math.round(trackFor(p.track).metres*.00256)*500+' 分起　·　限时 '+fmt(Math.ceil(trackFor(p.track).metres/53.34)+12,0):p.mode===2?'沿途画印　'+t.landmarks.join('　'):p.mode===3?'一圈五关':''
 return laps+level+magic+(info?'<div class="ruleFoot rule'+p.mode+'">'+info+'</div>':'')
}
function bestNote(p,store,t){
 let record=store.best[challengeKey(p)]
 const previous=!record&&(store.best[bendKey(p)+'.p1']||store.best[scrollKey(p)]||store.best[bendKey(p)]||store.best[threeGradeKey(p)]||store.best[earlierKey(p)]||store.best[hallKey(p)]||store.best[formerKey(p)])
 record=record||previous
 let stampCount=t.landmarks.filter((n,i)=>store.seals[p.track+'-'+i]).length
 let score=record?(p.mode===5?record.count+' / 8 字　'+fmt(record.time):p.mode===4?record.score+' 分':fmt(record.time)):''
 return p.mode===2?'已集画印　'+stampCount+' / 4':record?(previous?'旧版纪录　':'个人最佳　')+score:'暂无纪录'
}
export function tracks(p,store){
 const t=COURSES[p.track]
 // Preserve the rail on every change. Rebuilding several megabytes of
 // illustration URLs while picking modes ties up the render thread.
 if(!root.classList.contains('tracks')){
  const cards=COURSES.map((v,i)=>{
   const thumb='<i class="scrollPic" style="background-image:url('+sheetURL('sky'+i)+');background-position:'+(focusX[i]??50)+'% center"></i>'
   return action('track-'+i,thumb+'<h2>'+v.name+'</h2>','courseCard','title="'+v.name+' · '+v.source+'"')
  }).join('')
  let modes=MODES.map((m,i)=>action('mode-'+i,icon(m.icon)+m.name)).join('')
  const links='<div class="listen-spot"></div>'+action('atlas',icon('book')+'行路图 · 分段试跑','thin atlas-open','title="查看行路图 · L"')+action('help-4',icon('compass')+'玩法说明','thin')
  root.className='tracks'
  root.innerHTML=head('选择地图','山河'+CN[COURSES.length-1]+'卷',links)+
   '<section class="panorama" aria-live="polite"></section><div class="courseList" role="group" aria-label="地图">'+cards+'</div>'+
   '<section class="match"><div class="modeTabs" role="group" aria-label="游戏模式">'+modes+'</div><div class="conditions"><span class="rule-intro"></span><span class="record-text"></span></div></section>'+
   '<footer><div class="race-choice"></div>'+CTA('pickcar','选择赛车')+'</footer>'
 }
 const panorama=root.querySelector('.panorama')
 if(panorama.dataset.map!==String(p.track)){
  panorama.dataset.map=p.track
  panorama.style.setProperty('--hue',t.color)
  panorama.innerHTML=selection(p,t,trackFor(p.track))
  const name=pieces[p.track]
  root.querySelector('.listen-spot').innerHTML=ASSET['theme'+p.track]?action('audition','<i aria-hidden="true"></i><small>试听</small><span>'+name+'</span>','melody audition','aria-pressed="false" title="试听《'+name+'》" aria-label="试听《'+name+'》"'):''
 }
 for(let [cls,j] of [['.courseCard',p.track],['.modeTabs button',p.mode]]){
  const keys=root.querySelectorAll(cls)
  keys.forEach((e,i)=>{
   e.classList.toggle('chosen',i===j)
   e.setAttribute('aria-pressed',i===j)
  })
 }
 root.querySelector('.rule-intro').textContent=MODES[p.mode].desc
 root.querySelector('.record-text').innerHTML=icon(p.mode===2?'seal':'record')+bestNote(p,store,t)
 root.querySelector('.race-choice').innerHTML=rushOptions(p,t)
}
export function album(store,index=0){
 let list=[...CARS,...COURSES],a=list[index],t=index-CARS.length,car=t<0
 let slots=Object.keys(store.seals).length
 let full=!car&&Object.entries(store.best).some(([k,v])=>k.startsWith('5.'+t+'.')&&v.count===8)
 let art=car?'<div class="sample-auto">'+cameo(index)+sealLabel(a.sigil,true,'book-sigil')+'</div>':'<div class="booksky" style="background-image:url('+sheetURL('sky'+t)+')"></div>'
 let right=car?'<div class="entry-bottom book-move">'+skillIcon(index)+'<h3>'+a.skill+'　<small>冷却 '+a.cd+' 秒</small></h3><p>'+a.effect+'</p></div>':
 '<div class="entry-bottom"><h3>沿途画印'+(full?'<span class="verseSmall">'+titleVerse(t)+'</span>':'')+'</h3><div class="stamps">'+a.landmarks.map((n,i)=>action('print-'+i,sealLabel(sealNames[t][i],i%2===1,'land')+'<b>'+n+'</b>',store.seals[t+'-'+i]?'got':'','title="查看'+n+'画印"')).join('')+'</div><small>点击画印查看印样和位置。驾车穿过朱印即可收藏。</small></div>'
 const prior=root.querySelector('.contents.motors')?.scrollTop||0
 root.className='book'
 root.innerHTML=head('风物图鉴','已集画印　'+slots+' / '+(COURSES.length*4))+
 '<div class="book-layout"><div class="index"><div class="index-tabs">'+action('entry-'+(car?index:store.p.car),'墨车',car?'marked':'')+action('entry-'+(car?CARS.length+store.p.track:index),'山河',car?'':'marked')+'</div><div class="contents '+(car?'motors':'places')+'">'+
 (car?CARS:COURSES).map((q,j)=>{let i=car?j:j+CARS.length;return action('entry-'+i,'<i>'+num(j+1)+'</i>'+q.name+(car?'':'<small>'+q.place+'</small>')+icon('right'),i===index?'reading':'')}).join('')+'</div>'+
 '</div><div class="page">'+art+'<div class="title-book"><h2>'+a.name+'</h2><span>'+a.sub+'</span></div><p>'+(car?a.story:'取意于'+a.source+'。'+a.caption)+'</p>'+right+'</div></div>'+
 '<div class="book-actions">'+action('open-entry',car?'去车库 '+icon('right'):'去赛道 '+icon('right'),'border-btn')+'</div>'
 if(car){
  const pane=root.querySelector('.motors'),button=pane.querySelector('.reading')
  pane.scrollTop=prior
  const a=button.offsetTop,b=a+button.offsetHeight
  if(a<prior||b>prior+pane.clientHeight)pane.scrollTop=Math.max(0,a-pane.clientHeight*.371)
 }
}
export function printPage(store,t,i){
 const a=COURSES[t],m=trackFor(t),item=m.items.find(q=>q.kind==='seal'&&q.which===i)
 let collected=!!store.seals[t+'-'+i],pos=m.xy(item.s),k=sealNames[t][i]
 let route=m.forks.find(f=>f.s<item.s&&f.e>item.s)
 const icon=sealLabel(k,i%2===1,'specimen')
 const map=circuit(t).replace('#c83622','#45665b').replace('</svg>','<circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="6.3" fill="#ba351f" stroke="#ffefc5" stroke-width="2.4"/></svg>')
 let line=a.name+'　·　第'+CN[i]+'印'
 const hints=(route?'经过「'+route.name+'」岔口时留在主路。':'')+'在第 '+(item.s/1000).toFixed(2)+' 公里处，靠'+(item.x<0?'左':'右')+'行驶。'
 modalUI(a.landmarks[i],'<div class="spec"><div class="impression">'+icon+'</div><div class="inscribe"><small>'+line+'</small><div>「'+k+'」　'+(i%2?'朱文':'白文')+'</div><p>'+hints+'</p><span class="'+(collected?'acquired':'')+'">'+(collected?'已收入图鉴':'尚未收集')+'</span></div>'+map+'</div>','scrollcase',action('print-'+((i+3)%4),'上一印','thin')+action('open-entry','前往赛道','border-btn')+action('print-'+((i+1)%4),'下一印','thin'))
}
export function modalUI(title,body,cls='',footer=''){
 let overlay=by('overlay')
 overlay.className='reveal '+cls
 overlay.innerHTML='<div class="dialog" role="dialog" aria-modal="true" aria-label="'+title+'"><div class="dialog-head"><h2>'+title+'</h2>'+circle('dismiss','close','关闭')+'</div>'+body+(footer?'<div class="d-foot">'+footer+'</div>':'')+'</div>'
}
export function techniques(p){
 let boxes=ARTS.map((a,i)=>action('art-'+i,skillIcon(secondaryMark(i))+'<div><h3>'+a.name+'　<small>冷却 '+a.cd+' 秒</small></h3><p>'+a.desc+'</p></div>'+(i===p.art?icon('check'):''),'art-item'+(p.art===i?' pickedart':''))).join('')
 modalUI('选择副技','<p class="option-note">'+CARS[p.car].name+'　·　每辆车单独保存，按 Z 施展。</p><div class="art-list">'+boxes+'</div>','techniques')
}
export function settings(p,during,tab=0){
 const toggles=(k,n,v)=>settingRow(k,n,['关','开'],+v)
 const channel=(flag,k,n)=>{
  const v=Math.round(p[k]*100)
  const switcher=['关','开'].map((s,i)=>action(flag+'-'+i,s,i===+p[flag]?'chosen':'','aria-label="'+n+' · '+s+'" aria-pressed="'+(i===+p[flag])+'"')).join('')
  return '<div class="option channel"><span>'+n+'</span><div class="volume"><input type="range" style="--level:'+v+'%" aria-label="'+n+'音量" data-vol="'+k+'" min="0" max="100" value="'+v+'"><output>'+v+'%</output></div><div class="segments">'+switcher+'</div></div>'
 }
 let nav='<div class="segments guideTabs">'+['驾驶','声音','画面'].map((s,i)=>action('section-'+i,s,tab===i?'chosen':'')).join('')+'</div>'
 let body,tip
 if(tab===0){
  body=settingRow('camera','默认视角',['追车','高位','车头','座舱'],p.camera)+(during?'':settingRow('manual','换挡方式',['自动','手动'],+p.manual))
  tip=during?'自动给油。按住 X 收油滑行，按住 S 刹停后倒车，松手恢复前进。':'倒计时结束自动给油。按住 X 收油，按住 S 刹停后倒车。手动挡按 J 降挡、K 升挡。'
 }else if(tab===1){
  body=toggles('sound','全部声音',p.sound)+(ASSET.lobby?channel('music','musicVol','游戏配乐'):'')+channel('effects','fxVol','赛道音效')+channel('taps','clickVol','界面点击')+channel('finals','endVol','赛后结算')
  const samples=['点击','夺冠','完赛','失利'].map((n,i)=>{
   const enabled=p.sound&&(i?p.finals:p.taps)
   return action('listen-'+i,n,'','aria-label="试听'+n+'音效"'+(enabled?'':' disabled'))
  }).join('')
  tip='<div class="option cue-list"><span>试听</span><div class="segments">'+samples+'</div></div>'
 }else{
  body=settingRow('quality','画面质量',['流畅','均衡','精细'],p.quality)+settingRow('shake','镜头震动',['关','标准','强烈'],p.shake)+toggles('fx','速度线与场景特效',p.fx)+toggles('feats','漂移与凌空计时',p.feats)+toggles('roadbook','高程与弯道预告',p.roadbook)
  tip='高程线显示全程起伏。箭头提示下一处弯道的方向，车速偏高时会提醒减速。'
 }
 modalUI('设置',nav+'<div class="optionRows">'+body+'</div><div class="option-note">'+tip+'</div>','settings')
}
export function guide(page=0,selected=0){
 let nav='<div class="segments guideTabs">'+['操作','驾驶技巧','主动技能','副技','玩法','道具','攻防'].map((s,i)=>action('help-'+i,s,page===i?'chosen':'')).join('')+'</div>'
 let entries=[['起步 / 给油','自动'],['刹车 / 倒车','S / ↓'],['左右转向','A D / ← →'],['转向时漂移','空格'],['氮气 ≥'+MIN_INK+'%','点按 Shift'],['主动技能','E'],['副技','Z'],['格挡 / 回锋','G'],['精准格挡后借势','Shift'],['使用道具','V'],['补笔 / 道具回墨','B'],['收油滑行','X'],['切换视角','C'],['按住后视','Q'],['手动降挡 / 升挡','J / K'],['重置车位','R'],['全屏','F'],['暂停 / 继续','Esc / P']]
 let body=''
 if(page===0)body='<div class="keys">'+entries.map(([txt,key])=>'<div><span>'+txt+'</span><kbd>'+key+'</kbd></div>').join('')+'</div><p class="option-note">方向加 S 或 ↓ 减速漂移，单按刹车停稳后倒车。手柄左摇杆转向，LT 刹车，RT 收油，A 漂移，X 氮气。</p>'
 if(page===1){
  let entries=[['完美起步','倒计时结束自动发车。想抢先一步，可提前按住 S 或手柄 LT，金环亮起时松开刹车。'],['漂移与反打','方向加空格起漂，反打可换边。超过 '+DRIFT.minKmh+' km/h，方向加 S 减速漂移。按住空格再松 S 可续漂，轻点 X 收紧。'],['出弯连喷','有效漂移超过 '+DRIFT.exitMin+' 秒，松开漂移键和刹车，车头回正后自动小喷 '+DRIFT.exitSeconds+' 秒。跟着弯道漂过一弯可蓄约一格。'],['氮气冲刺','点按 Shift 消耗整槽。按住漂移键可边漂边喷。小满飞白 '+SHORT+' 秒，大满朱砂 '+LONG+' 秒，极速再高 '+Math.round((NITRO.fullOverNormal-1)*100)+'%。上方看余时，下方蓄新气。'],['飞跃与回旋','凌空时持续回气，单次最多补充 21% 氮气。上升时按空格回旋，方向键决定旋转方向。落地另有冲刺奖励。'],['画印与车影','沿途拾取朱红画印可点亮图鉴。计时赛在本机保留相同赛道、圈数与辅助强度的最快车影。']]
  body='<div class="hints">'+entries.map(([s,d])=>'<div><h3>'+s+'</h3><p>'+d+'</p></div>').join('')+'</div>'
 }
 if(page===2){
  const order=CARS.map((_,i)=>i).sort((a,b)=>Number(b===selected)-Number(a===selected))
  const find='<label class="fleet-find">'+icon('lens')+'<input type="search" aria-label="查找主动技能" autocomplete="off" spellcheck="false" placeholder="查车名、技能或效果"><output></output></label>'
  const notes='<p class="option-note duel-note">点按一次 E 即可施展完整绝技，出手时开始冷却。赛道奖励每次最多减去 3.6 秒。变道、跃起或格挡可躲开攻击。</p>'
  body=notes+find+'<div class="hints six skill-list">'+order.map(i=>{
   const c=CARS[i]
   return '<div class="hint-power'+(i===selected?' mounted':'')+'" data-index="'+i+'">'+skillIcon(i)+'<h3>'+c.name+' · '+c.skill+'</h3><small>'+(i===selected?'当前赛车　':'')+c.role+' · 冷却 '+c.cd+' 秒</small><p>'+c.effect+'</p></div>'
  }).join('')+'</div><p class="empty-skills" hidden>没有找到对应的技能。</p>'
 }
 if(page===3)body='<div class="hints">'+ARTS.map((c,i)=>'<div class="hint-power">'+skillIcon(secondaryMark(i))+'<h3>'+c.name+' · '+c.cd+' 秒</h3><p>'+c.desc+'</p></div>').join('')+'</div><p class="option-note">在车库为每辆车配备一项副技，比赛时按 Z 施展。</p>'
 if(page===4){
  const modes=[
   '与五位电脑对手同场竞速。看清岔口与导航，选择顺手的路线。道具可在选图时开关。',
   '单人冲线。再次挑战相同赛道和圈数时，可以追逐自己的最快车影。',
   '不限时、无对手。收集每张图的四枚朱印，点亮风物图鉴。按 Esc 可退出。',
   '一圈五关。每过一关淘汰最后一车，先进入关门即可晋级。最后两车决胜负。',
   '弯中漂移，松开空格收笔。2.25 秒内转向续漂可叠加至两倍。重撞护栏丢本段分数，顺弯漂过金圈加时。',
   '按金色路标选线，穿过八个大字。漏字可按 B 消耗 60% 氮气补一次。集全后题词收入图鉴。'
  ]
  body='<div class="hints six">'+MODES.map((m,i)=>'<div><h3>'+m.name+'</h3><p>'+modes[i]+'</p></div>').join('')+'</div>'
 }
 if(page===5){
  body='<p class="loot-intro">驶过符牌后按 <kbd>V</kbd> 施展，或按 <kbd>B</kbd> 换取 12% 氮气。金环提示射程，朱色笔锋提示来袭。</p>'+
   '<div class="hints loot-book">'+charms.map((c,i)=>'<div><img alt="" src="'+charmURL(i)+'"><h3 style="color:'+c.color+'">'+c.name+'</h3><p>'+c.desc+'</p></div>').join('')+'</div>'
 }
 if(page===6){
  const notes=[
   ['寻锋','金色燕尾标出同路目标。转向可以偏选相邻车道。剑招首发锁线，珠与结临近收势，落点可以避开。'],
   ['听风','附近出招，屏幕两侧会出现技能图案。上方来自前车，下方来自后车。两笔朱砂收拢，说明招式正冲你而来。'],
   ['掠锋','在笔锋逼近时变道脱身，可多回 8% 氮气。向前的飞刃能斩断对手布下的机关，或与逆向招式相消。'],
   ['卸力','贴地行驶超过 25 公里每小时，按 G 消耗 16% 氮气，挡住约 0.36 秒内的来袭。两次格挡相隔约 3.5 秒。'],
   ['回锋与借势','临近命中前约 0.16 秒格挡，2.2 秒内再按 G 回击来车，或蓄够一半后点按 Shift 借势，冲刺结束时返还 27% 氮气。'],
   ['擦边','轻擦护栏可继续漂移，重撞会短暂减速。贴墙时向路面一侧转向即可脱离。']
  ]
  body='<div class="hints six">'+notes.map(([s,d])=>'<div><h3>'+s+'</h3><p>'+d+'</p></div>').join('')+'</div>'
 }
 modalUI('驾驶指南',nav+'<div class="manual-body">'+body+'</div>','guide')
 if(page===2){
  const wrap=by('overlay'),box=wrap.querySelector('.fleet-find'),list=wrap.querySelector('.skill-list')
  const search=box.querySelector('input'),note=box.querySelector('output')
  const run=()=>{
   const matches=titles(search.value)
   for(const row of list.children)row.hidden=!matches[row.dataset.index]
   const n=matches.filter(Boolean).length
   note.textContent=n+' / '+CARS.length
   list.scrollTop=0;wrap.querySelector('.empty-skills').hidden=n>0
  }
  search.addEventListener('input',run);run()
 }
}
export function pauseMenu(r){
 let title=r.p.mode===2?'暂歇片刻':'比赛暂停'
 modalUI(title,'<div class="pause-state">'+r.map.course.name+'　 ·　 '+(r.trial?r.trial.z.name:MODES[r.p.mode].name)+'　 ·　 '+CARS[r.me.id].name+'</div><div class="pause-actions">'+
 CTA('resume','继续驾驶')+action('restart',icon('restart')+'重新开始','pause-btn')+
 (r.trial?action('atlas',icon('record')+'返回行路图','pause-btn'):action('guide',icon('compass')+'驾驶指南','pause-btn'))+action('settings',icon('settings')+'游戏设置','pause-btn')+action('home',icon('home')+'返回主界面','pause-btn')+'</div>','pause')
}
export function results(r){
 let a=r.me,st=r.stats,tt=r.p.mode===1
 let heading=tt?(r.isBest?'刷新纪录':'计时完成'):['旗开得胜','第二名','第三名','第四名','第五名','第六名'][r.place-1]
 let data=[['最高时速',Math.floor(st.speed),'km/h'],['累计漂移',Math.round(st.drift),'m'],['腾空时间',st.air.toFixed(1),'s'],['画印',st.seals.length,'/ 4']]
 let gap=r.actors.filter(x=>x.done>0&&x!==a&&x.done<a.done).sort((a,b)=>a.done-b.done)
 let info=tt?r.bestBefore?'上次最佳　'+fmt(r.bestBefore):'首次完成 · 已记录车影':r.place===1?'第一名　/　6 辆车':gap.length?'落后首位　'+(a.done-gap[0].done).toFixed(2)+' 秒':'已冲线'
 let times=r.split.length>1?'<div class="splits">'+r.split.map((t,i)=>'第 '+(i+1)+' 圈　'+fmt(t)).join('　　 ')+'</div>':''
 let metric=fmt(a.done||r.t),tip=r.place>2?'试试在弯心松开漂移，再开氮气衔接出弯冲刺。':st.seals.length===4?'本场已集齐四枚画印。':'已收集的画印可在风物图鉴中查看。'
 if(r.knock){
  const passed=r.knock.round-(r.fail?1:0)
  heading=r.fail?'止步第'+CN[passed]+'关':'独占鳌头'
  info=r.fail?'本场第 '+r.place+' 名　·　通过 '+passed+' 关':'五关全部通过　·　第一名'
  tip='本场走过 '+st.cuts+' 条近道，缩短约 '+st.saved+' 米。'
 }
 if(r.scroll){
  const k=r.scroll
  heading=k.count===8?'题成山河':'墨迹未满'
  info=k.count+' / 8 字　·　'+(k.restored?'已补一笔':'未用补笔')
  times='<div class="verse">'+k.letters.map(z=>'<span class="glyph g'+z.state+'">'+z.word+'</span>').join('')+'</div>'
  tip=k.count===8?'八字题词已收入风物图鉴。':'错过「'+k.missed.map(i=>k.letters[i].word).join('、')+'」。留意金色路标，按 B 可补一字。'
 }
 if(r.brush){
  const k=r.brush
  heading=r.fail?'时限已到':['墨意初生','落笔生风','行云流水','笔走龙蛇'][k.stars||0]
  metric=k.score
  info=r.fail?'未能在时限内跑完全程':'获 '+k.stars+' 枚墨印　·　用时 '+fmt(a.done)
  data=[['最长连漂',k.peak,'次'],['命中弯心',k.hits,'次'],['累计漂移',Math.round(st.drift),'m'],['最长单漂',Math.round(st.bestDrift),'m']]
  tip=r.fail?'顺弯漂过金色弯心，每次可延时 2.5 秒。':k.stars<3?'下一枚墨印需要 '+k.targets[k.stars]+' 分。':'三枚墨印全部点亮。'
 }
 if(r.runes)tip='道具　拾取 '+st.pickups+'　　施展 '+st.played+'　　回墨 '+st.recycled+'　　命中 '+st.strikes+'　　格挡 '+st.parries
 if(st.longestSlide>.087||st.longestAir>.079||st.skillHits)times+='<div class="feats-best"><span>最长漂移　'+st.longestSlide.toFixed(2)+' 秒</span><i></i><span>最久凌空　'+st.longestAir.toFixed(2)+' 秒</span>'+(st.airCharge>=.995?'<i></i><span>凌空蓄气　+'+Math.round(st.airCharge)+'%</span>':'')+(st.skillHits?'<i></i><span>'+CARS[a.id].skill+'　'+st.skillHits+' 次</span>':'')+'</div>'
 if(r.actors.length>1&&(st.landedSpells||st.wards||st.grazes||st.clashes)){
  const duel=[['绝技命中',st.landedSpells],['格挡',st.wards],['精准',st.precise],['回锋',st.returns],['借势',st.borrowed],['掠锋',st.grazes],['相消',st.clashes]]
  times+='<div class="feats-best">'+duel.filter(([key,val])=>val>0).slice(0,5).map(([key,val])=>'<span>'+key+'　'+val+' 次</span>').join('<i></i>')+'</div>'
 }
 modalUI(heading,'<div class="result-head"><b>'+r.map.course.name+' · '+CARS[a.id].name+'</b><div class="finish-time">'+metric+(r.isBest?tag('最佳'):'')+'</div><span>'+info+'</span></div>'+
 times+'<div class="result-stats">'+data.map(([s,v,u])=>'<div><span>'+s+'</span><b>'+v+'<i> '+u+'</i></b></div>').join('')+'</div>'+
 '<div class="result-tip">'+tip+'</div>',
 'finish',action('home','返回主界面','thin')+action('tracks','更换赛道','border-btn')+CTA('restart','再来一局'))
}
