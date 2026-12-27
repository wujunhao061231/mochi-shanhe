// 每一轮留在路面上的余迹分别记车。第一道完整触发，后车第一次压到的
// 也是完整效果。第二次起只收很小的过路代价，格挡与擦边都不会消耗首击。
const repetitions={
 1:[.313,.141],4:[.493,.231],16:[.287,.137],21:[.53,.281],29:[.535,.293],
 31:[.674,.392],40:[.576,.217],48:[.527,.242],56:[.626,.341],72:[.273,.111]
}
export function afterFirst(m,a){
 if(!m.cast||m.returning)return 1
 const row=repetitions[m.id]
 if(!row)return 1
 const i=m.from.slot
 const marks=a.washMemory||(a.washMemory=[])
 const old=marks[i]
 if(!old||old.cast!==m.cast||old.id!==m.id){
  marks[i]={id:m.id,cast:m.cast,n:1}
  return 1
 }
 return row[Math.min(1,old.n++-1)]
}
