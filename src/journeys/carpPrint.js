// 以青花鱼藻纹指引起漂和松手。两尾从两边相向而游，木板落点用水草圈起来。
import {pen,arcPen,spot} from '../wash/nib.js'
import {leaf,ruyi} from '../world/inkmarks.js'
import {PI,TAU} from '../util.js'
import {rng,smooth,mix} from '../data.js'
const {sin,cos,sqrt,max,abs}=Math
const rice='#fff9d2',white='#e4f0f0',dye='#1f548f',navy='#071e49',azure='#74dffd',ochre='#d99733',gold='#ffe49a',light='#96ddd1',deep='#154177'
export function porcelainFish(g,x,y,sz,a,dir=1,hot=false){
 g.save();g.translate(x,y);g.rotate(a);g.scale(dir*sz,sz)
 let c=hot?gold:white,d=hot?'#6d2121':dye,lit=hot?rice:azure
 function shape(z,ink,t=0){
  let path=new Path2D(z)
  if(!t){g.fillStyle=ink;g.fill(path)}else{g.lineWidth=t;g.strokeStyle=ink;g.stroke(path)}
 }
 // 双叉绸尾。背鳍用斜飞白，鳞片在腹线上方逐层叠压。
 shape('M-48 28C-57 69 -94 81 -115 72C-75 98 -33 53 -46 87Q-47 101 -38 140C-28 107 7 85 -27 53Q-43 42 -28 20',lit)
 pen(g,[[-43,22,13],[-56,59,8],[-82,76,3],[-111,73,.19]],c,948,9)
 pen(g,[[-43,39,5],[-27,69,6],[-28,88,7],[-39,125,.13]],c,912,8)
 pen(g,[[-45,35,.1],[-34,56,3],[-38,82,1],[-34,103,.1]],d,527,4)
 shape('M-36 -22C-37 -85 23 -84 38 -132C45 -86 29 -77 30 -60C32 -33 -2 4 -36 24Z',c)
 shape('M5 -81Q20 -75 28 -68Q24 -99 38 -124',d)
 for(let j=0;j<8;j++)pen(g,[[6-j*6,-24+j*8,.24],[23-j*5,-49+j*8,1.6],[32-j*4,-85+j*6,.13]],d,778+j,6)
 const body='M18 -143C-5 -144 -66 -92 -56 -48C-47 -9 -68 14 -46 42Q-27 54 -20 19C-16 -18 5 -21 38 -69C68 -118 45 -137 18 -143Z'
 shape(body,navy,6);shape(body,c)
 g.save();g.clip(new Path2D(body))
 pen(g,[[52,-117,.4],[36,-89,27],[2,-54,13],[-18,-3,.15]],lit,731,17,.934)
 pen(g,[[-12,-133,.3],[-43,-88,14],[-48,-48,8],[-41,29,.21]],lit,842,9,.971)
 for(let j=0;j<11;j++){
  const cy=-98+j*11,cx=2-44*sin(j*.144)
  for(let i=-3;i<=3;i++){
   let h=cy+i*4.316,xx=cx+(i+.5*(j%2))*14
   pen(g,[[xx-8,h-2,.11],[xx-5,h+5,1.6],[xx,h+9,1.17],[xx+7,h+3,.21]],d,76+j*86+i,5,.713)
  }
 }
 g.restore()
 shape('M-15 -125C-27 -96 18 -73 38 -69C65 -115 47 -134 24 -142Q13 -144 -15 -125',c)
 pen(g,[[-16,-124,.4],[-15,-106,3],[-4,-90,5],[13,-80,3],[37,-69,.17]],d,416,11)
 shape('M-51 -66Q-77 -94 -86 -49Q-69 -62 -49 -51',lit)
 shape('M8 -71C27 -66 54 -62 47 -24Q33 -44 1 -55',c)
 for(let i=1;i<7;i++)pen(g,[[7,-71+i*2,.41],[21,-69+i*3,1.2],[50-i*3,-29-i*2,.09]],d,26+i,3)
 for(let [r,color] of [[10.5,navy],[7.6,gold],[5.2,navy],[1.6,rice]]){
  g.beginPath();g.arc(r===1.6?15:18,r===1.6?-121:-118,r,0,TAU);g.fillStyle=color;g.fill()
 }
 pen(g,[[8,-139,.12],[24,-138,2.9],[46,-140,1.3],[51,-153,.2]],d,147,5)
 pen(g,[[-10,-130,.27],[-33,-112,3],[-46,-113,.95],[-29,-119,.12]],lit,98,3)
 pen(g,[[27,-148,.36],[61,-157,3],[69,-138,1.7],[64,-143,.18]],gold,99,7)
 g.restore()
}
function curls(g,x,y,s,flip=1){
 g.save();g.translate(x,y);g.scale(s*flip,s)
 for(let i=0;i<5;i++){
  pen(g,[[-41,48+13*i,.4],[-15,25+13*i,i===1?6:3],[2,7+11*i,1],[37,9+11*i,3],[67,4+11*i,.3]],i%2?azure:rice,201+i,6)
 }
 g.restore()
}
export function twinCarp(landing){
 return leaf((g,w,h)=>{
  const R=rng(landing?11785:1951),alpha=(y)=>landing?smooth(y/h,0,.273):1-smooth(y/h,.797,1)
  let run=g.createLinearGradient(0,0,0,h)
  for(let j=0;j<6;j++){
   const v=[0,.172,.33,.621,.78,1][j]
   run.addColorStop(v,(landing?[deep,dye,navy,'#23787b',dye,navy]:[navy,dye,deep,dye,'#1d4a6f',dye])[j]+Math.round(alpha(v*h)*[182,161,129,73,97,126][j]).toString(16).padStart(2,'0'))
  }
  g.fillStyle=run;g.fillRect(0,0,w,h)
  for(let j=0;j<1457;j++){
   let y=h*R(),x=w*R(),r=R()**3
   g.globalAlpha=alpha(y)*(.083+r*.32)
   g.fillStyle=R()>.62?navy:j%2?white:azure
   g.fillRect(x,y,.117+R()**3*4.4,max(1,minH(y,h,R())))
  }
  for(let k of [-1,1]){
   g.save();g.translate(w*.5,0);g.scale(k,1)
   g.globalAlpha=.931
   for(let dx of [24,42,53]){
    let x=w*.5-dx
    pen(g,[[x,0,landing?.12:11],[x-1,h*.185,8],[x,h*.66,5],[x,h,landing?11:.22]],dx===42?gold:rice,6973+dx,10)
   }
   const count=landing?9:14
   for(let j=0;j<count;j++){
    let y=h*(.58+j)/count
    g.globalAlpha=.92*alpha(y)
    if(j%2)ruyi(g,w*.5-102,y,.732,light,PI*.633)
    else curls(g,w*.5-145,y,.573)
    for(let i=0;i<9;i++){
     let x=w*.5-87-68*R()
     spot(g,x,y+54*R(),1.7+R()*3.76,i%2?gold:white,.711,.828)
    }
   }
   g.restore()
  }
  g.globalAlpha=1
  if(landing){
   // 从空中看两条鱼沿着外圈追逐，让出木台正中。白沫越薄越接近落点。
   g.save();g.translate(w*.5,h*.617);g.scale(1,1.124)
   for(let k=0;k<11;k++){
    let start=.316*k+R()*6,r=232+k*8.141
    arcPen(g,0,0,r,start,start+(k%3?2.051:5.911),k%4===0?gold:k%3?white:light,k%2?4.1:14)
   }
   for(let j of [0,1]){
    g.rotate(PI)
    porcelainFish(g,131,19,1.212,-.481,-1,!!j)
    for(let i=0;i<3;i++)curls(g,-28+40*i,109+i*21,.651+i*.22)
   }
   for(let k of [0,1])arcPen(g,0,0,41+k*9,3.455-k,9.723-k,k?gold:rice,5)
   g.restore()
  }else{
   // 约 5179 米起漂，5228 米收漂。笔迹指向切入线，金色窄弧指明收键位置。
   const x0=w*.758,y0=h*.812,x1=w*.37,y1=h*.334
   for(let i=0;i<17;i++){
    let d=(R()-.5)*155,x=x0+d,y=y0+R()*127
    pen(g,[[x-66,y+521,.08],[x+7,y+91,9+R()*9],[x+33,y-401,11+R()*5],[x1+127+d,y1+282,11+R()*6],[x1+d,y1,6.13],[x1+35+d,y1-196,.06]],i%3?azure:navy,58+i,9,.351)
   }
   for(let k of [-1,1])pen(g,[[x0+119*k,y0+197,.08],[x0+125*k,y0,5.23],[x0+96*k+43,y0-425,10.71],[x1+96*k+108,y1+313,6.75],[x1+96*k,y1+84,.42]],k<0?white:gold,5614+k,12)
   for(let [x,y,k] of [[x0,y0,0],[x1,y1,1]]){
    for(let i=0;i<4;i++)arcPen(g,x,y,166+i*6,.31-.211*i,2.16+i*1.36,i%3?white:gold,i%2?8:3.7)
    porcelainFish(g,x+4,y,1.173,k?.183:-.272,1,!!k)
    for(let i=0;i<32;i++){
     const phi=R()*TAU
     spot(g,x+cos(phi)*211,y+sin(phi)*202,R()*7+.41,i%4?gold:white,phi,.913)
    }
   }
   let y=h*.334
   pen(g,[[56,y+18,.3],[220,y,10.41],[453,y-24,19.72],[634,y,9.7],[w-56,y+18,.14]],rice,973,17,.992)
   for(let j of [-1,1]){
    curls(g,w*.5+j*203,101,1.019,j)
    pen(g,[[w*.5+j*303,254,.07],[w*.5+j*142,138,15.36],[w*.5+j*3,94,9.171]],rice,46+j,17)
    pen(g,[[w*.5+j*264,169,.1],[w*.5+j*116,68,22],[w*.5,43,5.663]],gold,117+j,18)
   }
  }
  g.fillStyle=rice;g.fillRect(0,landing?h-20:11,w,9)
  g.fillStyle=gold;g.fillRect(0,landing?h-33:27,w,6)
 },896,landing?1632:3072)
}
const minH=(y,h,r)=>Math.min(h-y,r*r*174)

