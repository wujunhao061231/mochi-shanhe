
import {addTurnStudies} from './journeys/turnStudy.js'
import {screened} from './fallShade.js'

// Selected stretches on the main road complement every optional path.
// The last number is the view used for the hand-bound picture index.
import {journeys,addition} from './journeys/atlas.js'
const chapters=[
 [['烟波长桥',2024,2572,2208,'白鹭掠过，雾开一跨。靠鼓帆一侧冲刺可以回气，背风一侧更稳。'],
  ['鹤渡云津',5334,6036,5521,'起跳后按住 X 展翼，鹤群收翅时松开 X，落在桥心借风出弯。'],
  ['石青回廊',6091,7043,6441,'龙首、飞瀑和水车下的泉眼能洗去部分受阻效果。进弯想要抓地，就沿干燥一侧走。'],
  ['浮舟归浦',7337,8066,7571,'循着舟上的灯火驶上浮桥，顺浪纹回气，从来时的桥下穿过。']],
 [['鱼灯巡街',3268,4324,3476,'每排接一颗墨珠点灯。亮两盏后，驶上左侧跳台，越过屋脊，向右落到加速纹。'],
  ['汴河埠',5239,5655,5326,'循金灯跃过升桥，从金纹梁下飞过可短暂护身、缩短车技冷却。贴地走中线能收三颗墨珠。'],
  ['仙桥入苑',6791,7693,7356,'穿过城头鼓楼和池边彩门，循着金鱼筝爬升。桥顶从龙首下掠过，回程从桥下穿行。'],
  ['五殿回廊',7702,8606,7822,'三座水转花台，顺着金色水纹走右、左、右。借力回气，过中轴最稳。'],
  ['金明争标',8744,9720,9051,'鼓响追金色水纹。循着水纹借风，超车夺标。领先冲过第二道门，护身三秒。'],
  ['水门归城',9742,10021,9804,'从来时的城墙下穿回灯市。出城门后左转，回正车头冲向终点。']],
 [['月牙泉',2050,2660,2217,'靠左入水，在金色弦月处轻点 Shift，踏出三朵水花。右岸有干路。'],
  ['鹿王出画',4076,4587,4266,'让开蹄迹，沿同侧跑满 131 米。别擦墙、别放主技，鹿王会为你披上护身彩绸。'],
  ['风穿沙门',4880,5400,4956,'对准风口，首道也能靠左飞越。点按 Shift 冲开沙帘，后车也能借道。'],
  ['双鼓踏歌',5502,5950,5604,'走主路，压上金圈短按 S。到了鼓心，松开 S。连跳两面鼓，额外回气。'],
  ['西海行舟',6140,6745,6397,'顺着石脊驶入风蚀谷。帆影落在路上时，抬头找一找沙海上空的四艘船。'],
  ['琵琶天弦',7494,8090,7744,'看绸尾辨风，逆风微调车头。至少拨响三根弦，居中落地可缩短主技冷却。'],
  ['滑沙听雷',8205,9057,8441,'沿赭色沙带按住 X 滑行，别踩刹车。听到低沉的沙鸣，松开 X 借势冲下沙丘。'],
  ['三兔共耳',9085,9530,9206,'金、青、朱三笔处，按住空格，依次向左、右、左换边。双白弧处收漂，三兔合环能借力上坡。'],
  ['飞天织路',9847,10531,9973,'驶上彩绸，松开方向稳行 53 米，护身 1.8 秒。花开换边，回气 12 点。']],
 [['驿骑传书',539,1027,689,'沿墙走左侧金纹，赶过驿骑接信补气。合流前送到关山驿，两封可护身，三封余力更足。'],
  ['燕山望阙',1430,2134,1676,'城楼前减速，穿过门洞再加速。仰望山脊，能看见另一段城墙的灯火。'],
  ['夜传烽火',3115,3752,3289,'在首段金纹点按 Shift 引火，别刹车，连过后两座烽台。三烽全亮，可护身并缩短主技冷却。'],
  ['盘龙雪垄',4471,4745,4551,'金纹处向左漂，朱绳处换右，白弧处收漂。车尾抽响冰尜，沿冰痕漂移更保速，后车也能借道。'],
  ['转龙射球',4766,5461,4856,'沿羽纹稳住方向，弓弦拉满便会放箭。朱羽射天球补气，青羽射地球护身。'],
  ['麒麟照壁',8401,8718,8548,'压过云纹为麒麟点睛，沿金线接齐右侧三颗墨珠。下一段可借力踏过 83 米新雪。'],
  ['西岭逐雪',8749,9584,9028,'顺着浅辙跑更省力。先听右山落雪，贴左过弯。第二道雪从左坡来，提前向右过渡。'],
  ['飞渡寒川',9610,10591,9862,'循月纹飞下木栈。摆正车头落在河心，沿冰下的金光穿拱，惊起卧龙。'],
  ['月下归关',10314,11276,10553,'过木桥后保持在主路，向右绕过分水墩，从最宽的中门穿出。抬头能看见来时的跳台。']],
 [['并鳞开堰',261,815,553,'走主桥，车轮分压金线两侧，开闸补气。并车合力能护身，连开三道借水冲出。'],
  ['富春雨市',1634,2247,1734,'从雨中人家穿向临水街巷。湿滑石路上，刹车宜早。'],
  ['荡帘成卷',4738,5405,5159,'走主桥，先沾一侧的墨，再沿青绿笔锋换边三次。墨成山水，纸燕齐飞，得一层短暂护身。']],
 [['莲峰石梁',4255,4917,4363,'穿过峰林间的天然石梁，稳住下坡的节奏。']],
 [['剑门石阙',3210,3636,3201,'顺着蜀旗进关。顶风时别收油，过关后留氮气爬坡。'],
  ['青冥借风',5317,5829,5505,'走主路加速，靠左起跳再向左修正。收齐三羽，最多缩短主技冷却 3.6 秒。'],
  ['凌云栈',6017,6767,6143,'听七声编钟。见到太阳神鸟轮，向左漂移，唤起四只金鸟带路。'],
  ['飞梭渡',7664,8162,7739,'左漂过梭，出弯松开空格，半秒内按 Shift。飞梭连喷结束时返还 12% 氮气。'],
  ['双鲤回锋',9248,9608,9304,'先向右漂过红鲤，按住空格不松，持续向左反打。青鲤亮起，获得 3.2 秒护身。'],
  ['江楼变脸',10073,10551,10403,'走主路沿画壁跳上江堤。听到第二声锣，或见脸谱转金，向左起漂半秒，攒出二段喷射。']],
 [['回雁环',11115,11570,11232,'内圈可收墨珠。走外圈压上雁翎栈，到青金双线向右切，落在雁纹上借风出弯。'],
  ['五音桥',1348,1661,1404,'靠左跃坡听上行，靠右贴地听下行。沿同一侧敲响四磬，回气并缩短车技冷却。'],
  ['丹凤朝阳',6026,6661,6512,'闻钟收油过左弯。出弯对准木桥中央的跳台，跟着彩凤飞出峡谷，凌空时可蓄气。'],
  ['天风云阶',6681,7298,6734,'起跳后按空格回旋，穿过铜环正中，再稳稳落在金线上。摘星最多缩短主技冷却 3 秒。'],
  ['桂影灯廊',7321,8343,7697,'从走马灯下驶向满月。岔口走右侧主路，沿着月洞窗转入桂灯长廊。'],
  ['天门穿洞',8429,9352,8583,'循左侧红绸跃上跳台，穿过天门霞光。出洞收油，沿悬崖连过右弯。']],
 [['鲛宫水廊',3231,5786,3637,'从港外下潜，贴着鱼群与珊瑚穿过整段海底路。']],
 [['盘田岭',1472,1854,1566,'先缓后急。沿田埂大弧线爬坡，过弯心再收回方向。'],
  ['扬谷回风',6857,7130,6902,'靛边右漂，双白线松方向，驶离竹席时再松空格。横漂越远，谷风越强。'],
  ['飞越七星',4214,4620,4268,'从镜一般的水田上方飞越。落地前稍稍回正方向。']]
]
const words={
 荷风堤:'顺着粉白莲灯压入低堤。轮下泛起水花时，减小转向幅度。',
 云中渡:'循白羽上坡，越过高低两段云桥。落地前向左留出余地。',
 听泉径:'两帘飞瀑下，靠左借水雾甩开锁定，靠右走干地。已经出手的攻击仍需躲开。',
 松间栈道:'从古松下驶入绳桥，掠过主路上方，从对侧汇回。',
 虹桥:'借木桥的上拱越过断口，飞跃前将车身摆正。',
 鹊桥:'沿桥心踏过两道风纹。中途别碰栏杆，喜鹊会在下坡时护你一程。',
 灯影坊:'从灯排下穿过市集。路窄弯多，收油贴着弯心走。',
 竹影巷:'竹影深处藏着一段木路，紧弯前别把氮气用完。',
 鼓楼道:'车过鼓架，声传对街。先踩中亮起的鼓心能蓄气、缩短主技冷却。独行时接自己的回声。',
 鸣沙脊:'走右侧沙脊，腾空后轻点漂移键，回旋拨响凤首箜篌。居中落地，可短暂护身。',
 石窟小径:'从石窟外沿斜切进缓弯，出洞后先回正，再并入主路。',
 古道关:'穿过土关登上高桥，在桥的另一侧回到古道。',
 飞天栈道:'飘带后有一处下落断口。松开漂移，直落下层栈道。',
 月泉岸:'月牙金饰引向短桥。弯后迅速衔接加速，穿过最后一段水岸。',
 北门关:'过外门顺右弯入关，城内略向左收，穿过内门后向右汇回。',
 云中雪径:'循红缨右上箭楼，越过城墙横飞雪壑，落地后接左弯。',
 烽台岭:'烽火之后城墙中断。顺山势跃下，落地不必急着开氮气。',
 隐龙洞:'低头入山腹。暗处留意外侧引弯牌，别过早加速。',
 凌霄台:'冲向高处的跳台，车身腾空以后再决定是否回旋。',
 第六水门:'金纹左漂，白弧收漂，走城墙左边的近道。洞前补一次短左漂。正赛在上层鸣过铎，过门还能收金钟。',
 关山道:'红缨之间是归程的捷径。木桥出口窄，松油再合流。',
 渔舟汀:'沿着银鱼跃起的金色浅滩，或借前车分开的水路减阻。走满 103 米，回气并缩短主技冷却。',
 幽篁径:'竹铃响处是长左弯。入林先收油，过弯心后顺着竹影放开。',
 雨廊:'月门后湿滑的双弯相接。把连喷留给出廊一刻。',
 鹭洲桥:'白羽引向断桥，低处是另一段木栈。稳住车尾再落地。',
 白墙巷:'从白墙之间斜入右巷。最后一道窄口藏着急弯，出弯后向左汇回。',
 悬壁栈:'剑门石阙之后左转，上悬壁木栈。过铜铃时贴着廊柱之间的光带，出栈接上坡。',
 引泉埂:'刚过跳台向右，顺着竹渠穿过稻田。过最后一道水帘再加速。',
 枫林径:'绕开枫树下的急弯。靠外入、贴内出，借势上坡。',
 穿云关:'白羽之后是上升气流。冲上断桥，飞越云雾中的石峰。',
 鳌鱼洞:'循着石灯穿过三道天光。第三道光后松油，贴右出洞。',
 仙人桥:'绳桥凌空横过山路。从右侧上桥，左侧下桥。',
 松谷岩:'古松之间栈道断开。顺坡落入深谷，再用氮气接回主路。',
 石笋门:'出枫林向右靠，贴内侧穿石隙，出隙后等两路相汇再冲刺。外道绕峰，可以顺着长弯漂移蓄气。',
 霞光顶:'金轮下是山顶的起跳线。下坡速度很快，落地后留出刹车距离。',
 横剑桥:'循立剑入桥，在空中穿越峡谷。对准金色落点，顺坡出弯。',
 古柏道:'古柏夹道，青石间有车辙。出弯后踩住石路中央的加速带。',
 猿猱径:'从铜锣旁切上小路。桥中央的跳台适合接一记回旋。',
 一线天:'石峰之间向右下潜，穿过上方行车的栈道，从左边回到山腰。',
 悬泉阁:'跨出悬泉阁外的断木，低处的瀑影下藏着落脚点。',
 金牛关:'认准金角石牛，从右侧进关。顺坡穿过山腹，见天光时反打入左弯。',
 天索桥:'看绸带辨风向。桥心收窄，过第三座桥架前侧风转向。',
 云下涧:'走彩绸下的低路，跃入山涧。到下层后，顺着水势出弯。',
 扶摇廊:'沿纸鸢先靠右再靠左，加速穿过两处风眼。连中可延长加速、缩短主技冷却。',
 落星谷:'贴着右侧星灯下行，连穿两段幽暗石廊，抵达谷底。',
 揽月台:'跃上月桥，空中稍向左收金桂。稳稳落地，得两秒护身，接急左弯。',
 归雁桥:'追随归雁越过断口。过桥要连续换向，别把转向打得太满。',
 燕尾巷:'红砖厝旁的侧巷更短也更窄，第一座屋檐前就要准备转弯。',
 福船飞渡:'从帆下起跳，掠过大船上空。越过船桅再准备合流。',
 珊瑚峡:'循着亮珠穿行海扇之间。低处连弯，稳住横摆再加速。',
 沉舟径:'绕过断桅与旧船身。先探谷底，再随缓坡回到水廊。',
 潮间滩:'退潮后的浅滩可以贴水而过。收好车尾，直至轮下水花散去。',
 双塔门:'随巷口的灯笼左转，穿过石塔之间最紧的一段弯。',
 归航落桥:'从悬灯之间滑向港湾。朝着低处的落点，稳稳跃下。',
 水车坪:'循着木轮的转动掠过水渠。木路抓地略弱，轻打方向。',
 晒谷台:'沿晒谷架攀上高台，压过两道借风纹，越过七星埂。',
 七星埂:'从稻束之间切入田埂。三段收窄的弯道，宜把加速留在弯后。',
 龙背云桥:'向着云端起跳，从梯田上方飞过。长坡后还有一次窄弯。',
 金穗落谷:'金黄稻穗标出陡降入口。越出断崖，落上山腰下层的公路。',
 吊脚楼:'幔布后是架在木柱上的寨子。短巷上下起伏，别忙着开氮气。',
 听泉廊:'寻着竹管引水的方向上桥。木柱成排，先把车摆回中间。',
 竹筏汊:'在归程前的竹筏旁切入窄道，留一段氮气冲向终点。'
}
import {turns} from './paths/routes.js'
import {rivers} from './newArcs.js'
import {workshops} from './workshops.js'
for(let j of journeys){chapters.push(j.chapters);Object.assign(words,j.guide)}
const series=new WeakMap()
export function segments(t){
 if(t.chart)return segments(t.chart)
 if(series.has(t))return series.get(t)
 const list=t.forks.map(f=>{
  const {name,s,e,id,side}=f
  return {name,s,e,lane:id,side,f,text:words[name],gain:f.gain,view:f.s+.13*f.ds,gate:f.s}
 })
 for(let [name,s,e,view,text] of chapters[t.id])
  list.push({name,s,e,lane:0,side:0,f:null,text,gain:0,view,gate:s})
 if(t.id===5||t.id===6){
  const shu=t.id===6
  const {s,e}=list.find(z=>z.name===(shu?'悬壁栈':'石笋门'))
  const text=shu?'留在宽道，一口气绕过山脊。沿外侧接住墨珠，出弯再上跳台。':'在石笋门前留在左路。沿长弯绕峰，循着墨珠收回车头，在两路交汇前出弯。'
  list.push({name:shu?'蜀岭盘关':'丹霞回峰',s,e,lane:0,side:0,f:null,text,gain:0,view:s+(shu?.39:.55)*(e-s),gate:s})
 }
 for(let [stamp,name,kind,s,e,view,text] of workshops[t.id]||[])
  list.push({name,s,e,lane:0,side:0,f:null,text,gain:0,view,gate:s,work:stamp,method:kind})
 addTurnStudies(t,list)
 list.sort((a,b)=>a.s-b.s||a.side-b.side)
 for(let [i,z] of list.entries()){
  const prepare=z.f?247:175
  let limit=21
  for(let f of t.forks)if(f.e<=z.s)limit=Math.max(limit,f.e+(z.name==='天门穿洞'?26:34))
  // The downhill merge at the Kylin wall leaves only 65 m to the
  // timing line. Start on the clear main lane above the returning branch
  // so that braking for the turn is also part of the approach.
  z.begin=z.returnPin?z.begin:z.name==='麒麟照壁'?8249:Math.max(limit,z.s-prepare)
  z.end=Math.min(t.L-8,z.returnPin?z.end:z.e+(z.f?67:36))
  z.meters=Math.round(z.f?z.f.len:t.distance(z.s,z.e))
  z.span=z.f?.feature||t.spans.find(w=>!w.route&&w.s>=z.s&&w.s<z.e)||null
  z.index=i
  z.kind=z.span?({skim:'贴水',drop:'落谷',leap:'飞渡',soar:'登云'})[z.span.kind]:z.f?.parent?'借风':z.name==='鲛宫水廊'||z.f?.kind==='reef'||z.f?.kind==='wreck'?'潜海':z.f?.kind==='sky'?'跃坡':z.f?.shape.overIn||z.f?.shape.overOut?z.name==='一线天'?'下穿':'跨越':z.f?.surface==='timber'?'木栈':z.f?'捷径':'主路'
  z.rise=[]
  for(let j=0;j<=100;j++)z.rise.push(t.sample(z.s+(z.e-z.s)*j/100,0,0,{},z.lane).y)
  z.top=Math.max(...z.rise)
  z.bottom=Math.min(...z.rise)
  z.alt=Math.round(z.top-z.bottom)
  z.record=t.id+'.'+list.slice(0,i).filter(v=>!v.work).length
  if(z.work){
   z.record=t.id+'.'+z.work
   z.kind=z.method
   if(z.returnPin){z.changed=true;continue}
   z.begin=z.work==='ao'?1732:z.work==='cang'?4553:z.work==='yanzhen'?289:Math.min(z.begin,z.s-105)
   // 发车点避开上一道弯，给试跑留足进弯前的加速空间。
   const launch={hui:1532,dengHui:3879,fengHui:941,bi:2691}[z.work]
   if(launch)z.begin=launch
   z.changed=true
   continue
  }
  const page=addition(t.id)?.tags[z.name]
  if(page){z.kind=page[0];z.record=t.id+'.'+page[1]}
  if(t.id===0){
   // 从进弯切点起步，过第一座红阁前还有 140 米可估计节奏。
   if(z.name==='鹤渡云津')z.begin=5194
   const tags={'荷风堤':'涉水','云中渡':'飞渡','烟波长桥':'借风','听泉径':'藏踪','松间栈道':'跨越','鹤渡云津':'展翼','石青回廊':'涤尘','浮舟归浦':'逐浪'}
   z.kind=tags[z.name]||z.kind
   // Keep the historic chapter anchors stable in bookmarks and medals.
   const key={'鹤渡云津':'he','石青回廊':'qing','浮舟归浦':'zhou'}[z.name]
   if(key)z.record='0.'+key
  }
  if(t.id===1){
   const key={鱼灯巡街:'deng',仙桥入苑:'xian',五殿回廊:'dian',金明争标:'biao',水门归城:'gui'}[z.name]
   const index=['虹桥','鹊桥','灯影坊','竹影巷','汴河埠','鼓楼道'].indexOf(z.name)
   z.record='1.'+(key||index)
   if(z.name==='汴河埠'){z.kind='升桥';z.times='1.sheng'}
   if(z.name==='鱼灯巡街')z.kind='观灯'
   if(z.name==='仙桥入苑')z.kind='跨越'
   if(z.name==='五殿回廊')z.kind='借力'
   if(z.name==='金明争标')z.kind='竞渡'
   if(z.name==='水门归城')z.kind='下穿'
  }
  if(t.id===2){
   const key={鹿王出画:'lu',风穿沙门:'feng',双鼓踏歌:'gu',西海行舟:'zhou',琵琶天弦:'xian',滑沙听雷:'sha',三兔共耳:'tu',飞天织路:'zhi'}[z.name]
   const old=['鸣沙脊','石窟小径','月牙泉','古道关','飞天栈道','月泉岸'].indexOf(z.name)
   z.record='2.'+(key||old)
   z.kind={月牙泉:'踏水',鹿王出画:'礼让',风穿沙门:'破风',双鼓踏歌:'弹跃',西海行舟:'蜃景',琵琶天弦:'奏乐',滑沙听雷:'滑行',三兔共耳:'接力',飞天织路:'驭绸'}[z.name]||z.kind
   if(z.name==='月牙泉')z.times='2.shui'
   if(z.name==='三兔共耳')z.times='2.tu2'
   if(z.name==='鸣沙脊')z.times='2.yue'
  }
  if(t.id===3){
   const old=['北门关','云中雪径','烽台岭','盘龙雪垄','隐龙洞','凌霄台','关山道'].indexOf(z.name)
   const key={第六水门:'liu',驿骑传书:'post',燕山望阙:'guan',夜传烽火:'feng',转龙射球:'ice',麒麟照壁:'lin',西岭逐雪:'xue',飞渡寒川:'han',月下归关:'gui'}[z.name]
   z.record='3.'+(key||old)
   z.kind={第六水门:'水关',驿骑传书:'接信',夜传烽火:'接力',盘龙雪垄:'抽尜',转龙射球:'冰嬉',麒麟照壁:'观壁',西岭逐雪:'循辙',飞渡寒川:'落谷',月下归关:'下穿'}[z.name]||z.kind
   if(z.name==='盘龙雪垄')z.times='3.long3'
   if(z.name==='转龙射球')z.times='3.ice2'
   if(z.name==='北门关')z.times='3.bei'
   if(z.name==='云中雪径')z.times='3.yun'
   if(z.name==='关山道')z.times='3.shan2'
   if(z.name==='麒麟照壁')z.times='3.qilin'
  }
  if(t.id===4){
   // Keep six existing bookmarks even if we insert another trial
   // between the bridge and its low bypass.
   const old=['渔舟汀','富春雨市','幽篁径','雨廊','鹭洲桥','白墙巷'].indexOf(z.name)
   const key={并鳞开堰:'lin',荡帘成卷:'zhi'}[z.name]
   z.record='4.'+(key||(old>=0?old:z.name))
   const metric={渔舟汀:'yu',幽篁径:'zhu',白墙巷:'bai'}[z.name]
   if(metric)z.times='4.'+metric
   z.kind={并鳞开堰:'开堰',荡帘成卷:'抄纸',渔舟汀:'分水'}[z.name]||z.kind
  }
  if(t.id===5){
   const old=['枫林径','穿云关','鳌鱼洞','莲峰石梁','仙人桥','松谷岩','霞光顶'].indexOf(z.name)
   z.record='5.'+(old>=0?old:z.name)
   if(z.name==='石笋门'||z.name==='丹霞回峰'){
    // Both legs start after the ramp and finish on the same stripe.
    z.record=z.f?'5.shi':'5.wan'
    z.kind=z.f?'切弯':'长弯'
    z.begin=991
    z.end=z.e+67
   }
  }
  if(t.id===7){
   if(z.name==='回雁环'){z.kind='回环';z.record='7.huan';z.begin=11079}
   else if(z.name==='五音桥'){z.kind='奏乐';z.record='7.qing';z.qing=true}
   // Previous records were keyed by chronological order. Preserve all
   // eight historical keys, including those behind the new chapter.
   else if(z.name==='桂影灯廊')z.record='7.gui'
   else if(z.name==='丹凤朝阳'){z.kind='凌空';z.record='7.feng';z.phoenix=true}
   else {
    const old=['天索桥','云下涧','扶摇廊','落星谷','天风云阶','揽月台','天门穿洞','归雁桥'].indexOf(z.name)
    z.record='7.'+(old>=0?old:z.name)
    if(z.name==='天风云阶')z.wheel=true
    if(z.name==='揽月台')z.moon=true
    // Keep shared links valid, but the new approach and exit make the
    // longer time trial incomparable with runs that started at 8651.
    if(z.name==='天门穿洞'){z.kind='凌空';z.times='7.rays'}
   }
  }
  if(t.id===6){
   // Retain the practice records of all eight original routes.
   if(z.name==='悬壁栈'||z.name==='蜀岭盘关'){
    z.kind=z.f?'飞栈':'盘山'
    z.record=z.f?'6.zhan':'6.pan'
    z.begin=3868;z.end=z.e+60
   }
   else if(z.name==='青冥借风'){z.kind='集羽';z.record='6.yu';z.plumes=true}
   else if(z.name==='飞梭渡'){z.kind='连喷';z.record='6.suo';z.weave=true}
   else if(z.name==='双鲤回锋'){z.kind='换向';z.record='6.li';z.carp=true}
   else if(z.name==='金牛关')z.record='6.7'
   else if(z.name==='江楼变脸'){z.kind='合拍';z.record='6.gong';z.opera=true}
   else {
    const old=['横剑桥','古柏道','猿猱径','剑门石阙','一线天','凌云栈','悬泉阁'].indexOf(z.name)
    if(old>=0)z.record='6.'+old
   }
  }
  if(t.id===9){
   const old=['水车坪','晒谷台','七星埂','飞越七星','龙背云桥','金穗落谷','吊脚楼','听泉廊','竹筏汊'].indexOf(z.name)
   if(old>=0)z.record='9.'+old
   if(z.name==='引泉埂'){z.kind='水渠';z.record='9.qu';z.begin=5141}
   if(z.name==='盘田岭'){z.kind='上坡';z.record='9.tian'}
   if(z.name==='扬谷回风'){z.kind='扬谷';z.record='9.feng';z.begin=6812}
  }
 }
 // Leave records from untouched practice lanes in their original brackets.
 for(let z of list){
  if(t.hairpins?.length)z.newCourse=true
  if(turns[t.id]?.some(([s,e])=>z.begin<e&&s<z.end))z.redrawn=true
  if(rivers[t.id]?.some(([s,e])=>z.begin<e&&s<z.end)||
     list.some(v=>v.work&&z.begin<v.e&&v.s<z.end))z.changed=true
 }
 series.set(t,list)
 return list
}

// Main and branch extents are included. This same transform is used
// during the terrain bake and to draw the interactive paths.
export function bounds(t){
 let {x0,x1,z0,z1}=t.bounds
 for(let f of t.forks)for(let a of f.rows){
  x0=Math.min(x0,a.x);x1=Math.max(x1,a.x)
  z0=Math.min(z0,a.z);z1=Math.max(z1,a.z)
 }
 const size=Math.max(x1-x0,z1-z0)*1.17
 return {size,x:(x1+x0-size)*.5,z:(z1+z0-size)*.5}
}

export function beginRun(r){
 if(!Number.isInteger(r.p.segment))return
 const z=segments(r.map)[r.p.segment]
 if(!z)return
 r.trial={z,elapsed:0,fault:false,entered:0,passed:false,clean:0,first:0,picked:null}
 r.total=z.end
 r.me.s=z.begin;r.me.x=0
 r.me.gear=1;r.me.nitro=z.work==='yanzhen'?0:56
 r.count=1.62;r.prevStep=2
 r.currentArea=Math.floor(z.begin*4/r.map.L)
 for(let i=0;i<r.map.items.length;i++)if(r.map.items[i].kind==='seal')r.collection.add(i)
}
import {sampleStudy} from './paths/study.js'
export function inspectRun(r,prev,dt){
 const q=r.trial,z=q.z,a=r.me
 const at=f=>r.t-dt*Math.min(1,Math.max(0,(a.s-f)/Math.max(.000001,a.s-prev)))
 if(!q.entered&&prev<z.s&&a.s>=z.s){
  q.entered=at(z.s)
  q.picked=a.route?r.map.forks[a.route-1].name:'主路'
  q.fault=a.route!==z.lane
  q.first=r.stats.hits
 }
 // A diverging roadway within a main-line segment changes the time.
 if(q.entered&&a.s<=z.e&&a.route&&a.route!==z.lane){
  q.fault=true;q.picked=r.map.forks[a.route-1].name
 }
 if(q.study&&!q.passed)sampleStudy(r,prev,dt)
 if(q.entered&&!q.passed){
  if(r.map.id===0&&z.lane===3&&a.s>prev&&screened(r,a))q.mist=(q.mist||0)+dt
  q.elapsed=Math.max(0,r.t-q.entered)
  if(a.s>=z.e){
   q.elapsed=at(z.e)-q.entered
   q.passed=true
   q.clean=r.stats.hits-q.first
  }
 }
 if(a.s>=z.end||(q.fault&&q.entered&&r.t-q.entered>1.265)){
  r.phase='finish'
  a.done=q.elapsed||r.t
 }
}
export const trialKey=(z,aid)=>(z.times||z.record)+'.'+aid+(z.newCourse?'.s2':z.redrawn?'.p1':z.changed?'.z1':'.v5')
export function registerRun(r,store){
 const q=r.trial
 if(q.fault||!q.passed||q.elapsed<=.12||!Number.isFinite(q.elapsed))return
 const key=trialKey(q.z,r.p.assist)
 store.practice??={}
 const best=store.practice[key]
 q.bestBefore=best?.time
 q.isBest=!best||q.elapsed<best.time
 if(q.isBest)store.practice[key]={time:q.elapsed,id:r.me.id}
}
