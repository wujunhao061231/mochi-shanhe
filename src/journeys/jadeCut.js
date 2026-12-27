// 灌口的石路与竹排。用同一组河卵石、沿口和斜纹竹篾收住两种不同的路面。
// 细部只在烘焙时绘制。路心少铺装饰，驾驶时可把入弯线、沙沫及车辙区分出来。
import {workshop,chisels,tooth} from '../world/stonecut.js'
import {TAU,texture,imgs} from '../util.js'
const {sin,cos}=Math
const jade='#396f67',umber='#725037',milk='#faf0c5',ebony='#203632',reed='#e6bb65',malachite='#164a46'

function trim(z,plank){
 const {g,r,h,w,rect,dot,line,strip,sides,path}=z
 sides(dir=>{
  strip(0,0,219,h,[[0,ebony+'ac'],[.49,jade+'16'],[1,ebony+'00']],true)
  rect(0,0,81,h,ebony)
  strip(47,0,37,h,[[0,'#324f45'],[.62,'#2c6157'],[1,'#153633']],true)
  for(let y=0;y<h;y+=32){
   for(let i=0;i<=1;i++){
    let v=y+i*16,d=1-2*i
    path('M50 '+v+'l12 '+d*7+'l17 '+d*(-8)+'l0 4l-17 '+d*8+'l-12 '+d*(-7)+'Z',i?'#a48852':'#f0ce82')
   }
  }
  for(let x of [47,77,85]){
   rect(x,0,3,h,umber)
   rect(x,0,1.5,h,reed)
  }
  rect(92,0,1.7,h,ebony+'8b')
  for(let y=0;y<h;y+=64){
   const d=r()*4
   rect(0,y,46,62,plank?'#776544':'#718276')
   line(4,y+1,44,y+1,milk+'96',1.5)
   for(let i=0;i<3;i++){
    let x=8+15*i,v=y+12+d+32*(i%2),a=(r()-.5)*.95,w=6+r()*2,l=11+r()*4
    const c=['#cfc6a7','#617568','#928468','#294a49','#bdaf8d'][r()*5|0]
    dot(x+.5,v+1,w+.3,l+.7,ebony,a)
    dot(x,v,w,l,c,a)
    dot(x-.6,v-2,w*.873,l*.794,milk+'37',a+.025)
    dot(x-w*.42,v-l*.36,w*.316,.91,milk+'ae',a)
   }
   line(9,y,9,y+64,ebony+'40',2.6)
  }
  // 每隔数块石板浮起一尾线刻鱼，分尾两笔互相咬合。
  for(let y=128;y<h;y+=512){
   g.save();g.translate(64,y);g.scale(1,.93*dir)
   let d='M0 -63C-28 -44 -27 -20 0 15Q22 43 8 82Q38 49 6 7C-14 -19 -8 -36 -3 -45C12 -32 22 -25 8 0Q32 -25 0 -63Z'
   path(d,malachite,7.6);path(d,milk)
   path('M-3 16Q-32 46 -10 80Q-14 44 1 33Z',reed)
   path('M5 27Q6 53 -14 73L-1 56L-4 70Q17 54 5 27Z',malachite)
   dot(3,-38,2.4,3.15,malachite);g.restore()
  }
  for(let i=0;i<1740;i++){
   let x=80+r()*86,y=r()*h
   line(x,y,x+r()*3-1,y+r()*7,r()<.5?milk+'4b':ebony+'25',r()*1.35)
  }
 })
}
function joints(z,y,steps){
 let {r}=z,x=0,pts=[[0,y]]
 for(let j=1;j<=steps;j++){
  x+=z.w/steps
  pts.push([x,y===0||y===z.h?y:y+r()*4-2+sin(x*.017+y*.083)*1.7])
 }
 return pts
}
function printStone(z,above,below,x,l){
 const {g,r,dot,line,path}=z
 const start=x*4,end=l*4
 const A=above.slice(start,end+1),B=below.slice(start,end+1)
 const p=A.concat(B.slice().reverse())
 const [a,b]=A[0],w=A.at(-1)[0]-a,h=B[0][1]-b
 const ink=['#9eafa7','#a0aca3','#939f9a','#a7b3a6','#a5afa1','#9baaa0','#a9af9f','#98a597'][8*r()|0]
 g.beginPath()
 for(let [u,v] of p)g.lineTo(u,v)
 g.closePath();g.fillStyle=ink;g.fill()
 g.save();g.clip()
 chisels(z,a,b,w,h,ebony,milk)
 let tilt=(r()-.5)*.58,R1=1.16+r()*1.7
 for(let j=0;j<17;j++){
  const sx=a+r()*w,sy=b+r()*h
  dot(sx,sy,w*.175*r()+4,1+r()*7,r()<.5?milk+'0c':ebony+'0b',tilt)
 }
 for(let j=0;j<8;j++){
  const sx=a+r()*w,sy=b+r()*h
  const seam=sin(j*.61)*.15
  if(j===0&&r()<.5){
   g.save();g.translate(sx,sy);g.rotate(tilt)
   path('M-214 0L-95 5L-37 -2L-13 4L27 2L84 -5L117 -9L207 -6',milk+'49',1.48)
   g.restore()
  }
  line(sx,sy,sx-11+r()*58,sy+seam*34,r()<.5?ebony+'28':milk+'42',r()+.38)
 }
 g.restore()
 let n=0
 for(let [x,y] of A.slice(1)){
  const [u,v]=A[n++]
  line(u,v,x,y,ebony+'91',1.228)
  line(u,v+1.55,x,y+1.65,milk+'87',1.06)
  const s=u+r()*(x-u)
  dot(s,v,R1*r()+.4,r()*1.9,ebony+'65')
 }
 line(a,b,B[0][0],B[0][1],ebony+'89',1.58)
 line(a+1.63,b+1.12,B[0][0]+1.77,B[0][1],milk+'85',1.24)
}
export function jadeRoad(){
 const z=workshop(2313,1536,3072)
 const {g,w,h,r,rect}=z
 rect(0,0,w,h,'#737a6d')
 const edges=Array.from({length:33},(_,i)=>joints(z,i*96,128))
 for(let j=0;j<32;j++){
  let x=0
  while(x<32){
   let u=x+(x===0?(j%2?2:5):3+(r()*3|0))
   if(u>29)u=32
   printStone(z,edges[j],edges[j+1],x,u)
   x=u
  }
 }
 trim(z,false)
 g.save();g.globalCompositeOperation='soft-light'
 for(let i=0;i<2;i++){
  g.globalAlpha=.73;g.drawImage(imgs.rockwash,0,i*1536,1536,1536)
 }
 g.restore();tooth(z,15.84)
 return texture(g.canvas,true,8)
}
function lashing(z,x,y){
 const {g,r,path,dot,strip}=z
 g.save();g.translate(x,y)
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  for(let i=0;i<4;i++){
   let v=-12+i*6
   path('M-24 '+v+'l46 -11l.4 5.2l-46 11.4Z','#3a271b')
   path('M-24 '+v+'l46 -11l.4 3.4l-46 11Z',i<2?'#ce9958':'#ac7843')
   path('M-24 '+v+'l46 -11l.4 .92l-46 11Z',milk+'9e')
  }
  g.restore()
 }
 dot(0,-3,4,7,umber,.42)
 g.restore()
}
export function lacedDeck(){
 const z=workshop(7454,1536,2048)
 const {g,r,w,h,dot,rect,line,strip}=z
 rect(0,0,w,h,'#422f22')
 const cut=(x,y)=>r()<.5?x:y
 for(let a=0;a<h;a+=32){
  const yellow=cut('#968057','#827153'),high=cut('#c5ac73','#b89e6d')
  strip(0,a,w,31.5,[[0,'#57402c'],[.106,yellow],[.36,high],[.61,'#ad9362'],[.873,yellow],[1,'#59442e']])
  const phase=r()*201
  for(let x=phase;x<w;x+=165+r()*52){
   const d=r()*3.8-1.9
   g.save();g.translate(x,a);g.transform(1,0,d*.062,1,0,0)
   for(let j=0;j<3;j++){
    line(j,3,j,29,j===2?milk+'6c':'#48391f84',1.7)
    dot(j,5,4.1,1.6,milk+'5b',-.28)
   }
   for(let k=0;k<11;k++){
    const l=7+r()*27,b=3+r()*25
    line(-l,b,-.5,b+d,cut(ebony+'56',milk+'73'),.71+r()*.61)
   }
   g.restore()
  }
  rect(0,a,w,32,cut('#71370e','#fce6a3')+(r()<.313?'19':'0e'))
  for(let j=0;j<68;j++){
   let x=w*r(),y=a+r()*29
   line(x,y,x+r()*185,y+r()*1.83-.93,cut('#33150337','#f6ebb535'),.6+r()*.773)
  }
 }
 for(let x of [121,209,w-209,w-121]){
  strip(x-23,0,46,h,[[0,ebony+'85'],[.22,umber],[.48,reed],[.73,'#7c6439'],[1,ebony+'64']],true)
  for(let j=22;j<h;j+=64)lashing(z,x,j)
 }
 trim(z,true);tooth(z,21)
 return texture(g.canvas,true,8)
}
