// Measurements are half length, half width, wheelbase and relative mass.
// Pigments run from lampblack to thin wash, then the contrast line.
import {objects} from './fleet/objects.js'
export const scrolls=[
 {
  name:'丹顶云鹤',sub:'折纸白鹤',sigil:'鹤',element:'羽',type:'滑翔',
  palette:['#1a242f','#2d3d49','#899fa5','#f6f3dc','#b92728'],fx:'#ffe9ce',
  size:[2.413,1.033,2.841,.875],vmax:294,power:19.88,grip:1.093,slide:1.09,
  skill:'鹤唳长空',cue:'展翅',duration:8,cd:19,flux:8,
  effect:'展开双翼滑翔。滞空半秒以上，落地时将飞行时间换成冲刺，顺风抖落一点散墨。',
  story:'折痕从一枚朱红的鹤顶分向两肩。宣纸的正面留白，反面染墨。纸翼借风向上折起，落地时露出黑色的飞羽。'
 },{
  name:'鱼灯锦鲤',sub:'徽州鱼灯',sigil:'鲤',element:'河',type:'拾取',
  palette:['#3f2328','#98242a','#ed6735','#fff1ba','#efbc48'],fx:'#ff9b5e',
  size:[2.16,1.044,2.552,.92],vmax:285,power:22.14,grip:1.076,slide:1.146,
  skill:'鱼跃龙门',cue:'鱼跃',duration:9,cd:17,flux:6,
  effect:'鱼灯吸引附近墨珠，三枚鱼鳞次第亮起。鳞齐便修复车身并冲刺。拾珠可提前点亮。',
  story:'沿着徽州鱼灯的竹篾骨架，糊上半透明的橘红鱼鳞。灯火从鱼腹透出来，尾鳍一左一右，像游在夜色里。'
 },{
  name:'桐弦流泉',sub:'古琴',sigil:'弦',element:'音',type:'升挡',
  palette:['#241621','#512528','#994d39','#ddae73','#efe4c0'],fx:'#ffd795',
  size:[2.451,1.002,3.143,1.04],vmax:307,power:18.73,grip:.963,slide:.955,
  skill:'七弦和鸣',cue:'和鸣',duration:9,cd:21,flux:7,
  effect:'七弦自行奏响，升挡会催动琴音。第二、四弦弹出音刃，末弦横扫前路。',
  story:'沿车身绷起七根琴弦，左肩点出十三枚徽。桐色长板两头收窄，车尾留出音孔。拨弦时，微光顺着弦身颤动。'
 },{
  name:'剪纸迎春',sub:'窗花剪纸',sigil:'春',element:'纸',type:'闪避',
  palette:['#471520','#8d1327','#db2525','#fdae6b','#fff0bf'],fx:'#ff8573',
  size:[2.015,.984,2.49,.787],vmax:281,power:22.93,grip:1.14,slide:1.24,
  skill:'双剪穿花',cue:'穿花',duration:5,cd:14,flux:6,
  effect:'双剪先后扫向两侧，合拢时护身。出招时按住方向，可顺势侧闪。',
  story:'把对折红纸剪成花窗，再摊开成一辆灵巧的小车。窗棂的孔洞能透过风景，急转时两层红纸交错开合。'
 },{
  name:'青玉合璧',sub:'玉璧',sigil:'璧',element:'玉',type:'格挡',
  palette:['#142c2c','#21655c','#5ead88','#d4efbd','#f4ce82'],fx:'#a6f6c7',
  size:[2.23,1.109,2.757,1.214],vmax:288,power:19.6,grip:1.1,slide:.892,
  skill:'双璧相合',cue:'合璧',duration:7,cd:28,flux:5,
  effect:'两枚玉璜合拢护身，碰撞会反震回气。每次挡下攻势还会弥合散墨。未用的玉璜归还氮气。',
  story:'璧的圆孔贯穿前后。两半青玉悬在深青的墨底上，谷粒般的小点沿环面排开。受力时玉环相合，再缓缓分开。'
 },{
  name:'曜变星河',sub:'建盏',sigil:'星',element:'星',type:'蓄力',
  palette:['#141327','#232349','#565b91','#8cbee0','#c1dbf3'],fx:'#8dadff',
  size:[2.329,1.086,2.868,1.129],vmax:304,power:19.32,grip:.974,slide:.99,
  skill:'星落盏中',cue:'星落',duration:5,cd:25,flux:9,
  effect:'在同路前车脚下标出星影，片刻后落星。车手可以变道躲开。自身氮气过低时会引来一道星光补气。',
  story:'深色釉面在火里生出点点斑纹。车身由数片盏壁悬合而成，窑火一动，片与片的缝隙间便透出蓝紫的光。'
 },{
  name:'蜀锦流云',sub:'蜀锦织造',sigil:'锦',element:'锦',type:'连喷',
  palette:['#291d39','#722245','#c26454','#f9cca4','#36b2aa'],fx:'#ff9fa7',
  size:[2.344,1.067,2.802,.946],vmax:290,power:21.07,grip:1.073,slide:1.224,
  skill:'经纬连梭',cue:'连梭',duration:9,cd:20,flux:7,
  effect:'绣带落在车后，飞梭再织三道斜锦，牵住追兵。漂移出弯能提前过梭。',
  story:'朱红与石绿相间的经纬带从车头织到车尾，细金线挑出云纹。入弯时，锦带像来回穿梭的梭子那样错开。'
 },{
  name:'刺桐千帆',sub:'福船',sigil:'帆',element:'帆',type:'尾流',
  palette:['#192333','#263b54','#bd6038','#eac681','#fdedbd'],fx:'#fcd381',
  size:[2.5,1.111,3.055,1.18],vmax:306,power:18.52,grip:.949,slide:.912,
  skill:'顺风满帆',cue:'满帆',duration:8,cd:17,flux:8,
  effect:'张帆起势，风满便放出两轮冲刺。贴近前车借尾流，风来得更快。',
  story:'高起的船艏劈开墨浪，两侧木板收拢成龙骨。后轮上方撑开扇形帆，风一来，帆面就从帆骨之间鼓起。'
 },{
  name:'桂影流光',sub:'月宫桂树',sigil:'桂',element:'月',type:'守线',
  palette:['#292032','#434064','#827aa4','#ffedb7','#fbc449'],fx:'#fce384',
  size:[2.302,1.021,2.786,.893],vmax:294,power:20.54,grip:1.12,slide:1.093,
  skill:'月满西楼',cue:'月满',duration:8,cd:21,flux:7,
  effect:'月华先护住车身，再分三次修复、回气。平稳疾行会加快月相轮转。',
  story:'桂枝从一弯淡月下探出。四瓣小花散在绛紫和淡金之间，月相随行车渐圆，花朵也跟着夜风摇晃。'
 },{
  name:'岭南醒狮',sub:'广东醒狮',sigil:'狮',element:'鼓',type:'震退',
  palette:['#3b1823','#9f2524','#e04b28','#f8dec1','#f9b735'],fx:'#ffb544',
  size:[2.212,1.126,2.592,1.249],vmax:287,power:22.73,grip:.971,slide:.979,
  skill:'醒狮擂鼓',cue:'醒狮',duration:4,cd:23,flux:10,
  effect:'擂鼓震开前车，近处的对手受力更大。顺着转向去摘路上的青叶，采青成功可回气并冲刺。',
  story:'狮头上的铜镜、眼眶和卷毛由红金笔触层层围合。鼓点落下时，狮眼睁圆，额前的绒球上下跳动。'
 },{
  name:'紫砂松风',sub:'宜兴紫砂',sigil:'茗',element:'汽',type:'蓄放',
  palette:['#2c2227','#673634','#ac5b42','#dba27b','#bdd9ad'],fx:'#bfefbb',
  size:[2.149,1.084,2.622,1.11],vmax:295,power:20.33,grip:1.116,slide:1.051,
  skill:'松风煮茗',cue:'松风',duration:6,cd:18,flux:6,
  effect:'炉火自起，茶沸时解缚、修复、回气并冲刺。漂移时沸得更快。',
  story:'温润的紫泥围成鼓腹，壶把落到车肩两侧。壶钮下透出一股青烟，蓄力时烟气渐浓，松手便沿车尾散去。'
 },{
  name:'沙燕纸鸢',sub:'北京风筝',sigil:'燕',element:'鸢',type:'空技',
  palette:['#152337','#1d5064','#489896','#f6da95','#e74d34'],fx:'#8debf0',
  size:[2.201,1.052,2.633,.838],vmax:292,power:21.54,grip:1.038,slide:1.107,
  skill:'双燕回风',cue:'回风',duration:6,cd:21,flux:7,
  effect:'牵出一对风筝线，借风跃起。落地时双燕再甩一回，回旋落地能多补一口气。',
  story:'沙燕风筝舒展的两翅托起前轮，燕尾从车后分成两股。竹骨借风弯曲，尾梢的彩纸随着转向划出弧线。'
 },{
  name:'芙蓉出水',sub:'工笔荷花',sigil:'荷',element:'莲',type:'净化',
  palette:['#173b41','#216e65','#59ab86','#ffebd9','#e86888'],fx:'#ffc4db',
  size:[2.276,1.062,2.72,.965],vmax:282,power:21.15,grip:1.18,slide:1.19,
  skill:'步步生莲',cue:'生莲',duration:8,cd:24,flux:6,
  effect:'莲开解缚，三瓣可各挡一次攻势。落瓣在前方生莲，先压过花心的车回气并获得护持。',
  story:'车底以一张卷曲的荷叶承重，浅粉花瓣一层叠着一层。平时含苞，转向时外层先开，里层稍后才舒展。'
 },{
  name:'竹简长歌',sub:'简牍书法',sigil:'简',element:'书',type:'连招',
  palette:['#251f25','#5e412b','#ac8141','#f4d28b','#b03527'],fx:'#fdd47f',
  size:[2.404,1.065,2.912,1.047],vmax:299,power:20.69,grip:1.032,slide:1.09,
  skill:'下笔成章',cue:'成章',duration:10,cd:22,flux:6,
  effect:'竹简展开，三笔成章后解缚并刷新副技能。出弯、落地或拾珠能催笔。',
  story:'削竹成简，以玄色细绳编缀。木简一片片错开，露出笔画。三笔成章，车尾的朱印随之落下。'
 }
]

scrolls.push(...objects)
import {stage} from './fleet/stage.js'
scrolls.push(...stage)
import {workshop} from './fleet/workshop.js'
scrolls.push(...workshop)
import {study} from './fleet/study.js'
scrolls.push(...study)
import {legends} from './fleet/legends.js'
scrolls.push(...legends)
import {echoes} from './fleet/echoes.js'
scrolls.push(...echoes)
import {tides} from './fleet/tides.js'
scrolls.push(...tides)
