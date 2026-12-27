import {ROAD} from './handling.js'
import {journeys} from './journeys/atlas.js'
import {tune} from './contest/tuning.js'
import {catalogue} from './contest/book.js'
import {scrolls} from './scrolls.js'
export const CARS = [
  {
    name:'青花游龙',sub:'青花瓷',type:'均衡',element:'水',sigil:'龙',paint:'#f1f6f0',trim:'#1a4069',metal:'#b0bab8',graphic:'#1447a5',fx:'#53dcff',
    vmax:287,power:19.8,grip:1.04,slide:.98,skill:'龙汲沧海',duration:6,cd:25,
    effect:'聚拢墨珠，双浪交错卷住前车，减速并拨向两侧。首次命中时借回浪补气、冲刺。',
    story:'青花瓷的钴蓝游于白釉之下，海水纹从车首沿腰线挑起。四道水涡悬作车轮，进弯时落墨，疾冲时才在尾后扬起双浪。'
  },{
    name:'丹漆朱雀',sub:'描金漆器',type:'爆发',element:'火',sigil:'凤',paint:'#ac191b',trim:'#551523',metal:'#dca75b',graphic:'#f2bf61',fx:'#ff7537',
    vmax:298,power:21.2,grip:.91,slide:.89,skill:'凤舞九天',duration:4,cd:27,
    effect:'朱翼齐张，四秒疾驰。车后依次落下三枚火羽，压上火羽的追兵会被烧去一部分推力。',
    story:'点朱为喙，描金作羽。翎片一层层搭起车身，冲刺时从车肩向外展开，落地又轻轻收拢。'
  },{
    name:'青铜饕餮',sub:'商周青铜器',type:'防御',element:'山',sigil:'鼎',paint:'#286057',trim:'#1c3737',metal:'#be965e',graphic:'#c19c5a',fx:'#51f0bb',
    vmax:292,power:18.9,grip:.97,slide:.82,skill:'金城铁壁',duration:7,cd:28,
    effect:'七秒内抵住撞击，碰撞时回气。拦下第一道攻势时，双耳震开，两侧的车会被回纹推开。',
    story:'把青铜礼器的双耳移到车顶两侧。方折的墨线朝中轴合拢，构成一对兽眼。碰撞时，护身的回纹浮起一层金光。'
  },{
    name:'九色灵鹿',sub:'敦煌壁画',type:'飞跃',element:'风',sigil:'鹿',paint:'#efcb87',trim:'#175d5e',metal:'#bd8036',graphic:'#764029',fx:'#ffcf56',
    vmax:283,power:21.8,grip:1,slide:1.09,skill:'飞天踏云',duration:3,cd:17,
    effect:'跃起越过前车，落地时散开两道飞天绸，推开身旁的赛车并冲刺。',
    story:'取意敦煌壁画中的九色鹿。赭石、石绿和浅金交织成飘带，转向时甩向弯外，飞跃时托起两侧的鹿角。'
  },{
    name:'月白疏梅',sub:'水墨花鸟',type:'漂移',element:'雪',sigil:'梅',paint:'#d9e4e3',trim:'#6f1c29',metal:'#b7b9b4',graphic:'#a30f36',fx:'#fe91c6',
    vmax:278,power:20.2,grip:1.15,slide:1.27,skill:'踏雪无痕',duration:7,cd:20,
    effect:'落下两簇白梅，让压过花影的追兵打滑。漂移时回气翻倍，出弯再落一簇。',
    story:'一枝梅沿轮拱挑出，疏花落在月白纸上。车轮也由五瓣梅花叠成。入弯时车身侧倾，枝梢的花瓣跟着摇动。'
  },{
    name:'玄金逐日',sub:'太阳神鸟金饰',type:'极速',element:'日',sigil:'日',paint:'#1e2528',trim:'#16191e',metal:'#ccaa68',graphic:'#efc061',fx:'#ffe99a',
    vmax:309,power:17.9,grip:.88,slide:.95,skill:'金乌巡天',duration:5,cd:30,
    effect:'日轮护身，循着弯道疾行五秒。方向和漂移仍由你掌握。',
    story:'灵感来自太阳神鸟金饰。四只金鸟绕着一轮红日飞行，玄色长羽从车头铺到车尾。车速越高，金鸟飞得越快。'
  },{
    name:'龙泉听竹',sub:'龙泉青瓷',type:'轻灵',element:'竹',sigil:'竹',paint:'#83c6ab',trim:'#163e40',metal:'#d7ba83',graphic:'#153f3b',fx:'#84ffcf',
    vmax:279,power:22.4,grip:1.156,slide:1.218,skill:'竹风回旋',duration:8,cd:19,
    effect:'竹刃一前一后交叉削出，接着连斩三次。顺弯起漂，下一斩会提早到来。',
    story:'用龙泉青瓷的梅子青染出竹叶，层层叠成敞篷小车。两列空心竹节撑着车身，叶尖随风向后轻颤。'
  },{
    name:'苗银灵蝶',sub:'苗族银饰',type:'回能',element:'银',sigil:'蝶',paint:'#4f3965',trim:'#231528',metal:'#d1d9de',graphic:'#d8dcdd',fx:'#e4bbfe',
    vmax:302,power:19.35,grip:1.073,slide:1.03,skill:'银蝶回光',duration:8,cd:15,
    effect:'蝶翼一振，立刻解缚、修复、回气。入弯刹车时再存下余速，松刹便冲刺。',
    story:'循着苗族银饰的蝶形勾出银丝，盘成涡纹和翅脉。前后两双蝶翼错落开合，翼缘悬着一滴暖白。'
  },{
    name:'三彩追骥',sub:'唐三彩',type:'越岭',element:'土',sigil:'马',paint:'#ca6d29',trim:'#164237',metal:'#f7d996',graphic:'#fae4b7',fx:'#ffc367',
    vmax:288,power:22.1,grip:.996,slide:.957,skill:'骏马踏关',duration:8,cd:23,
    effect:'踏亮蹄印，护身起势。八秒内抓地更稳，落地或驶出支路时再冲一次。',
    story:'唐三彩陶马身上的琥珀、乳白与松绿流到车肩。高轮大步越过山坳，鬃毛被风掀起，落地时轻轻一颠。'
  },{
    name:'蓝染惊涛',sub:'蓝印花布',type:'节奏',element:'海',sigil:'潮',paint:'#163f7c',trim:'#0c243c',metal:'#e9e3d7',graphic:'#f1eddb',fx:'#70caff',
    vmax:305,power:19.2,grip:1.003,slide:.914,skill:'潮生三叠',duration:7,cd:22,
    effect:'低潮推开前车，随后三道浪逐次涌出。每次浪起都能补气，末浪最强。',
    story:'借蓝印花布的靛蓝与留白画浪。两道卷波在车尾抱出一滴水，白点随着浪脊起伏，转向时潮头朝弯外翻去。'
  }
]
// Footprint and turning inertia. Half extents exclude mirrors and visual
// trim. The same body dimensions drive contact, wall clearance and tyres.
const dimensions=[
 [2.323,1.045,2.746,1],[2.36,1.069,2.823,.992],[2.27,1.099,2.72,1.2],
 [2.31,1.052,2.645,.942],[2.123,1.009,2.524,.95],[2.47,1.081,3.036,1.05],
 [2.126,1.01,2.54,.81],[2.451,1.07,2.957,1.126],[2.129,1.109,2.665,1.23],[2.492,1.109,3.009,.905]
]
for(const v of scrolls){
 let [soot,trim,paint,pale,metal]=v.palette
 CARS.push({...v,trim,paint,metal,graphic:pale})
 dimensions.push(v.size)
}
catalogue(CARS)
CARS.forEach((c,i)=>{
 let [length,width,wheelbase,mass]=dimensions[i]
 // Touring final drive, shared by the road, gearbox and the six grid slots.
 // Use one measured top speed in the garage and on the track.
 Object.assign(c,{length,width,wheelbase,mass,vmax:Math.round(c.vmax*.891)})
 tune(c,i)
 // Shorter gearing on every transmission. Trim the long-legged end
 // a little more so a clean interception can catch a speed car.
 c.vmax-=Math.round(24+.148*(c.vmax-257))
 c.vmax=Math.round(c.vmax*ROAD.baseSpeed)
 c.power*=ROAD.output
})
// A current must be propelling the car. A spell can remain armed or
// orbit the car for seconds without actually applying an impulse.
export const trailing=a=>!a.brake&&a.v>4&&(!!a.boost||!!a.gas&&a.burst>0&&a.burstMode>0)
export const firing=a=>!a.brake&&(a.boost||a.burst>0||(a.skill>0&&[0,1,3,5].includes(a.id)))
export const COURSES=[
 {name:'千里江山',sub:'青绿山水',place:'江南',scene:'晴岚',difficulty:1,source:'《千里江山图》',caption:'穿过朱门，在层叠的石青石绿间，傍水过长桥。',strategy:'长桥向右，顺势长漂。沿青绿长卷向左折返，乘鹤上云津，再踏浮舟穿桥而归。',landmarks:['烟波渡','层峦叠翠','飞瀑台','松云长桥'],milestones:[0,1821,2991,5117],color:'#226c6c',ink:'#3ab8af',width:10.73,km:8.55,grip:1.04,surface:.93},
 {name:'汴京灯市',sub:'市井长卷',place:'汴京',scene:'落霞',difficulty:2,source:'《清明上河图》《金明池争标图》',caption:'万家灯火映汴水。穿过商街，随舟出城，越过仙桥入金明池。',strategy:'穿彩扇左折，过灯楼右折。到汴河埠看灯选桥，循龙舟的鼓点驰入金明池。',landmarks:['汴河码头','灯市长街','汴河埠','金明池'],milestones:[0,3191,5173,6971],color:'#a44127',ink:'#ed9250',width:9.47,km:10.09,grip:.994,surface:.98},
 {name:'鸣沙飞天',sub:'丝路壁画',place:'敦煌',scene:'金昼',difficulty:2,source:'莫高窟与鸣沙山',caption:'沿赭石崖壁追风，迎着飞舞的彩绸，越过一重重沙丘。',strategy:'绕烽台急折，沿月牙泉换向。借双鼓踏上彩绸，按住 X 滑沙，听到雷鸣再松开。',landmarks:['飞天崖','月泉沙海','千佛长廊','沙岭云梯'],color:'#a46527',ink:'#db9f45',milestones:[0,1904,3765,7307],width:10.12,km:10.83,grip:.948,surface:1.086},
 {name:'长城霁雪',sub:'关山夜雪',place:'燕山',scene:'月夜',difficulty:3,source:'燕山长城',caption:'雪落雉堞，月照山关。沿烽火台的灯光盘旋上山。',strategy:'外道靠左赶超驿骑接信，内道穿关抄近。烽台点按冲刺引火，西岭听落雪选辙。',milestones:[0,1649,3149,11378],landmarks:['燕山关','银岭回廊','烽火连天','月照雄关'],color:'#284267',ink:'#729dd4',width:9.07,km:11.696,grip:.912,surface:.85},
 {name:'富春烟雨',sub:'浅绛山水',place:'富春江',scene:'细雨',difficulty:2,source:'《富春山居图》',caption:'江面起了一层薄雾。白墙黛瓦藏在竹影后，水珠在长廊檐口排成一串。',strategy:'雨巷宜早收油。出廊走主桥，沿着青绿墨带换边三次，抄纸成卷。',landmarks:['沙洲烟树','听雨廊','水墨人家','归帆浦'],color:'#35534d',ink:'#85ada4',width:9.91,km:7.42,grip:.887,surface:.9},
 {name:'黄山丹枫',sub:'丹枫云海',place:'黄山',scene:'秋晓',difficulty:3,source:'黄山奇松与云海',caption:'枫红从山麓一路烧到峰顶。路旁的松枝探出峭壁，山路在云海间盘旋。',strategy:'石笋门前靠右切近道，或向左绕峰攒气。等两路交汇再加速。',landmarks:['丹枫岭','卧云栈道','群峰竞秀','松海曙色'],color:'#743723',ink:'#ed9051',width:9.36,km:9.72,grip:.984,surface:1.044},
 {name:'剑门蜀道',sub:'蜀道雄关',place:'剑阁',scene:'清晨',difficulty:3,source:'剑门关与古蜀道',caption:'沿崖攀升，竹影掠过车窗。过关之后，云间栈道将群峰与山下的江水连在一起。',strategy:'关前顶风，借前车尾流穿关，等蜀旗回落再抽头超车。下山前留出制动距离。',landmarks:['剑门关','翠云廊','凌云栈','嘉陵渡'],color:'#29533b',ink:'#a5db81',width:9.96,km:10.88,grip:1.017,surface:1.022},
 {name:'天门云梯',sub:'武陵奇峰',place:'武陵',scene:'暮霭',difficulty:3,source:'天门山与武陵峰林',caption:'从云海出发，穿过天门洞。层层山道在脚下交错，目光沿崖壁追向淡紫色的晚霞。',strategy:'左上扶摇廊，右下落星谷。过谷底后留气登天风云阶。',landmarks:['悬泉台','九曲云盘','月影天门','流霞涧'],color:'#554168',ink:'#e794bb',width:9.74,km:12.16,grip:.992,surface:.961},
 {name:'刺桐帆影',sub:'海丝古港',place:'泉州',scene:'海晴',difficulty:2,source:'泉州古港与闽南红砖厝',caption:'飞檐与双塔送行，福船从桥下穿过。沿着海潮沉入碧色水廊，鱼群从身边游向沉船。',strategy:'下潜时收好车头，出水后的长坡适合连喷。',landmarks:['刺桐古埠','万帆渡','鲛宫水廊','双塔归潮'],color:'#146875',ink:'#56b8be',width:10.39,km:9.86,grip:1.018,surface:.92},
 {name:'龙脊梯田',sub:'稻浪水田',place:'龙胜',scene:'晨雾',difficulty:3,source:'龙脊梯田与山地木寨',caption:'顺着层层水田拾级而上。山谷里水车不歇，稻浪掠过木寨，风雨桥从薄雾中伸出。',strategy:'左上晒谷台，右走七星埂。下山前留气冲龙背云桥。',landmarks:['风雨长桥','七星水田','金穗岭','木寨听泉'],color:'#706630',ink:'#d5b95a',width:9.65,km:11.58,grip:.975,surface:1.053}
]
COURSES.push(...journeys.map(j=>j.course))
export const MODES=[
 {name:'竞速赛',desc:'与五位对手同场，率先冲线。',icon:'flag'},
 {name:'计时赛',desc:'挑战自己留下的最快车影。',icon:'clock'},
 {name:'漫游',desc:'不限时自由行驶，沿途收集画印。可从暂停界面退出。',icon:'compass'},
 {name:'淘汰赛',desc:'六车五关。每关淘汰最后一辆车，抢先进门即可晋级。',icon:'cup'},
 {name:'泼墨漂移',desc:'在限时内漂移得分。在弯中打方向，松开空格收笔。连续过弯可叠加分数，漂过弯心可续时。',icon:'brush'},
 {name:'寻章集字',desc:'循路标收齐八字。漏字可按 B 补笔一次，消耗 60% 氮气。',icon:'seal'}
]
const digits='一二三四五六七八九十'.split('')
export const CN=Array.from({length:99},(_,i)=>i<10?digits[i]:(i<19?'十':digits[Math.floor((i+1)/10)-1]+'十')+((i+1)%10===0?'':digits[i%10]))
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(x,b))
export const mix=(a,b,p)=>a+(b-a)*p
export const damp=(a,b,rate,dt)=>mix(a,b,1-Math.exp(-rate*dt))
export const mod=(v,n)=>(v%n+n)%n
export const smooth=(x,a=0,b=1)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
export function fmt(t,digits=2){
 if(!Number.isFinite(t))return '––:––.––'
 const u=Math.pow(10,digits),m=Math.floor(Math.max(0,t)*u+.00001),f=n=>String(n).padStart(2,'0')
 return f(Math.floor(m/60/u))+':'+f(Math.floor(m/u)%60)+(digits?'.'+String(m%u).padStart(digits,'0'):'')
}
export const ARTS=[
 {name:'折柳',seal:'柳',cd:7,desc:'向所按方向侧移，短暂免受挤撞。没有方向输入时向赛道中心移动。'},
 {name:'燕起',seal:'燕',cd:13,desc:'在平路起跳，越过前车。腾空时按空格并转向，可以完成空中回旋。'},
 {name:'化劲',seal:'劲',cd:12,desc:'两秒内格挡碰撞，成功后回复氮气。适合车流密集的窄路。'},
 {name:'聚气',seal:'气',cd:14,desc:'立即补充 32% 氮气。接在漂移出弯后使用，便于衔接冲刺。'},
 {name:'逐风',seal:'风',cd:15,desc:'立刻提速，疾驰两秒。适合出弯或抢占分路，冲刺时别收油。'},
 {name:'回春',seal:'春',cd:17,desc:'洗去干扰，修复墨痕，一秒内减轻碰撞。'}
]
