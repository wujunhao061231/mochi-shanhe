// Public car order. Keep pigment and combat within the same school.
const attack='攻势',swift='疾行',ward='守御',craft='辅助',field='控场',choice='换势'
const leaves=[
 [attack,'双龙卷'],[swift,'焰翎'],[ward,'兽面纹'],[swift,'飞天绸'],
 [attack,'落梅径'],[swift,'太阳轮'],[attack,'竹刃'],[craft,'蝶群'],
 [swift,'马蹄'],[attack,'潮头'],[swift,'纸羽'],[craft,'鱼灯'],
 [attack,'七弦'],[attack,'剪影'],[ward,'玉璧'],[attack,'星雨'],
 [attack,'锦网'],[swift,'风帆'],[ward,'月桂'],[attack,'狮吼'],
 [craft,'茶雾'],[attack,'燕线'],[ward,'莲瓣'],[craft,'简卷'],
 [craft,'星轨'],[ward,'斗拱'],[swift,'蓑雨'],[attack,'合虎'],
 [ward,'折扇'],[attack,'砚池'],[attack,'陶音'],[attack,'盘长'],
 [attack,'傩面'],[craft,'灯影'],[swift,'笙簧'],[attack,'腰鼓'],
 [attack,'水袖'],[ward,'螺钿'],[attack,'编钟'],[craft,'博山烟'],
 [attack,'流沙'],[ward,'稻穗'],[ward,'油纸伞'],[attack,'绣球'],
 [ward,'两仪'],[craft,'筒车'],[swift,'飞檄'],[swift,'风箱'],
 [attack,'棋枰'],[swift,'连环'],[attack,'朱印'],[attack,'活字'],
 [attack,'算珠'],[attack,'悬毫'],[ward,'星衡'],[craft,'太湖石'],
 [attack,'狐影'],[ward,'玄甲'],[craft,'五色石'],[swift,'司南'],
 [craft,'海市'],[swift,'如意芝'],[attack,'越剑'],[craft,'药葫芦'],
 [attack,'长弓'],[choice,'鲲尾'],[choice,'走马灯'],[ward,'榫卯'],
 [attack,'琵琶'],[craft,'点蓝'],[swift,'龙舟'],[choice,'铜漏'],
 [field,'糖画'],[ward,'菱镜'],[attack,'空竹'],[attack,'红缨'],
 [craft,'绒花'],[ward,'牦牛'],[field,'晷影'],[choice,'九宫'],
 [field,'蚕丝'],[swift,'竹蜻蜓'],[field,'石犀'],[choice,'画卷'],
 [ward,'孔雀翎'],[attack,'雷钺'],[attack,'彩鞠'],[swift,'冰刃'],
 [field,'法螺'],[craft,'茶筅'],[field,'墨斗'],[ward,'蟠根'],
 [choice,'拱桥'],[craft,'步摇'],[attack,'唢呐'],[choice,'铁花']
]
export function catalogue(cars){
 if(cars.length!==leaves.length)throw Error('Incomplete garage')
 leaves.forEach(([role,brush],id)=>{
  const c=cars[id]
  c.role=role;c.brush=brush
  // Speed is a real tradeoff for choosing an offensive power. Spells
  // don't also grant the full acceleration curve of a sprint skill.
  c.force=role===swift?.91:role===ward?.37:role===craft?.44:role===choice?.31:.21
 })
}
