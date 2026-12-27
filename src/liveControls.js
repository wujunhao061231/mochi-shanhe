// Set 按按下顺序排列，键盘自动重复不会改变次序。旧键未抬时松开新键，立即恢复旧方向。
function lastTurn(codes){
 let turn=0
 for(const code of codes){
  if(code==='KeyA'||code==='ArrowLeft')turn=-1
  if(code==='KeyD'||code==='ArrowRight')turn=1
 }
 return turn
}
// 只有没有方向按住时，才补取帧间短按，避免已松开的按键多抢一帧。
export const keyboardTurn=(keys,tap)=>lastTurn(keys)||lastTurn(tap)

// 仅对正在驾驶的玩家合并键盘和手柄。回放、对手与车辆物理仍接收明确的踏板输入。
export function liveControls(controller,down,turn=Number(down('ArrowRight','KeyD'))-Number(down('ArrowLeft','KeyA'))){
 const input=controller.merge({
  turn,brake:down('KeyS','ArrowDown'),
  drift:down('Space'),nitro:down('ShiftLeft','ShiftRight'),
  skill:down('KeyE'),guard:down('KeyG'),art:down('KeyZ'),item:down('KeyV'),mend:down('KeyB'),
  up:down('KeyK'),down:down('KeyJ'),coast:down('KeyX')
 },turn!==0)
 // 通用手柄层将 RT 报作 gas。自动给油时改用 RT 收油滑行，保留展翼、采茶等玩法。
 // S / ↓ / LT 优先，持续刹车可切到倒挡。松开后从倒车平顺减速至零再前行。
 input.coast=!input.brake&&(input.coast||!!input.gas)
 input.gas=!input.brake&&!input.coast
 return input
}
