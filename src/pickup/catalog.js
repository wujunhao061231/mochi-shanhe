// The number is also the atlas cell. Descriptions belong in the guide,
// never over the track.
export const WIND=0,CLOUD=1,BELL=2,DRAGON=3,GROVE=4,FAN=5
export const charms=[
 {name:'东风令',cue:'东风',seal:'风',color:'#15736e',light:'#85efdf',ink:'#103c43',desc:'补充 18% 氮气，持续加速两秒多。出弯时使用，直道上更容易追上前车。'},
 {name:'踏云符',cue:'踏云',seal:'云',color:'#5d578c',light:'#d5c4ff',ink:'#313256',desc:'在地面起跳，越过竹阵和前车。升空时可按空格回旋，落地后再次冲刺。'},
 {name:'金钟罩',cue:'金钟',seal:'钟',color:'#a66924',light:'#ffdd8b',ink:'#592e19',desc:'化解眼下的阻碍，四秒内再格挡一次。成功格挡补充氮气，未被击中也能回气。'},
 {name:'墨蛟笔',cue:'墨蛟',seal:'蛟',color:'#304d75',light:'#92c2f0',ink:'#172036',desc:'向前放出墨蛟，命中后拖慢一辆车。墨蛟只追同一路线的前车，侧移或起跳可以躲开。'},
 {name:'青竹阵',cue:'竹阵',seal:'竹',color:'#59753f',light:'#d2ed86',ink:'#233d30',desc:'在车尾布下竹阵，绊住第一个压过的对手。竹阵会留在原来那条路上，绕开或起跳即可通过。'},
 {name:'芭蕉扇',cue:'芭蕉',seal:'扇',color:'#a9352c',light:'#ff9770',ink:'#561e29',desc:'向前扇出一阵风，推开扇形范围内的赛车，打断短冲刺。侧向避开、起跳或开盾可以抵挡。'}
]
export const pouchOn=p=>!!p.charms&&(p.mode===0||p.mode===3)
export const offense=id=>id>=DRAGON
export function resetHindrance(a){
 a.snared=0;a.stain=0;a.hindered=0;a.winded=0
}
