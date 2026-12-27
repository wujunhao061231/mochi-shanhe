import {nearMedian} from './journeys/scrollRoad.js'
import {coloursOf} from './journeys/atlas.js'
import {winterSlat,frostCurl} from './world/bronzeTread.js'
import {cutMark,inlayColours} from './roadCut.js'
import {nearCut} from './crossings.js'
import * as T from 'three'
import {rng,mix,clamp} from './data.js'
import {canvas,texture,basic,PI,TAU} from './util.js'
import {skin} from './craft.js'
import {edge} from './forks.js'

function relief(g,R,n,amount=.1){
 const w=g.canvas.width,h=g.canvas.height
 g.save();g.globalCompositeOperation='source-atop'
 for(let i=0;i<n;i++){
  g.fillStyle=R()<.52?'#221503':'#ffeed7'
  g.globalAlpha=amount*R()
  g.fillRect(w*R(),h*R(),R()**3*32+1,R()*2.61+.14)
 }
 g.restore()
}
function ornament(g,x,y,size,k){
 g.save();g.translate(x,y);g.scale(size,size)
 g.strokeStyle=k;g.lineWidth=3.21
 g.stroke(new Path2D('M-79 15Q-63 3 -37 2C-20 0 -35 -10 -19 -16C-7 -22 1 -16 -1 -9C-2 -2 -12 -5 -9 -10M-21 0Q-17 9 -2 6C11 3 11 -8 19 -8Q32 -9 35 2Q39 9 64 4L88 -2Q79 11 21 13Q.3 13 -18 16Q-43 21 -56 14M6 1C9 15 29 6 19 1'))
 g.restore()
}
function turning(p,id){
 const g=canvas(480,252),R=rng(30818+id)
 let c=(s,k,w=0)=>{
  if(w){g.strokeStyle=k;g.lineWidth=w;g.stroke(s)}else{g.fillStyle=k;g.fill(s)}
 }
 let cut=new Path2D('M10 14H349Q374 68 465 121V133Q396 160 349 237H10L23 126Z')
 let wood=['#164a49','#612e25','#15524b','#14283e','#203b36','#59271c','#273b23','#342b48','#164155','#4a3322',...coloursOf('wood')][id]
 let tone=g.createLinearGradient(0,13,0,237)
 tone.addColorStop(0,p.rock);tone.addColorStop(.144,wood)
 tone.addColorStop(.895,wood);tone.addColorStop(1,'#212025')
 c(cut,'#231a13',18);c(cut,'#dfb77e',12);c(cut,tone)
 g.save();g.clip(cut)
 for(let j=0;j<252;j+=2){
  g.fillStyle=R()>.5?'#d1a36413':'#230e0014';g.fillRect(0,j,480,1.796*R())
 }
 c(new Path2D('M27 27H343Q374 82 441 127Q360 176 344 223H26L36 126Z'),'#eed4a0',2)
 let inkArrow=new Path2D('M36 14 Q122 26 193 116 L186 130Q130 177 31 213Q69 172 106 128L121 112Q56 34 36 14Z')
 for(let j=0;j<2;j++){
  g.save();g.translate(36+j*141,11)
  for(let n=0;n<27;n++){
   g.save();g.translate(12*R()-6,13*R()-6)
   c(inkArrow,n<16?'#d2421684':'#ffb927aa')
   g.restore()
  }
  c(inkArrow,'#ffebac')
  c(new Path2D('M57 29Q132 59 189 119Q128 175 46 204Q130 148 151 116Z'),'#fff7d5')
  g.restore()
 }
 c(new Path2D('M347 68L415 126L344 178L381 125Z'),'#e49b3e')
 g.restore()
 relief(g,R,4541,.133)
 return texture(g.canvas)
}
function laneSurface(pad,id){
 if(id===3)return pad?frostCurl():winterSlat()
 const w=512,h=1024,g=canvas(w,h),R=rng(13435+Number(pad))
 let [main,trim,edge]=inlayColours(id,pad)
 const draw=(cmd,fill,k,l=2)=>{
  let q=new Path2D(cmd)
  if(fill){g.fillStyle=fill;g.fill(q)}
  if(k){g.lineWidth=l;g.strokeStyle=k;g.stroke(q)}
 }
 if(pad)draw('M0 0H512V892L256 1024L0 892Z',main)
 else{g.fillStyle='#36221e';g.fillRect(0,0,w,h)}
 g.save();g.globalCompositeOperation='source-atop'
 for(let n=0;n<32;n++){
  let y=32*n
  let gr=g.createLinearGradient(0,y,0,y+32)
  gr.addColorStop(0,trim);gr.addColorStop(.063,pad?'#317369':main);gr.addColorStop(.822,main);gr.addColorStop(1,pad?'#113931':'#47271e')
  g.fillStyle=gr;g.fillRect(0,y,w,31.6)
  for(let j=0;j<91;j++){
   g.fillStyle=R()>.51?'#e1ac781c':'#140b011e'
   g.fillRect(R()*512-80,y+1+R()*29,70+R()*132,2.12*R())
  }
  if(n%3===0)for(let x of [21,491]){
   g.beginPath();g.arc(x,y+16,6.5,0,TAU);g.fillStyle='#372215';g.fill()
   g.beginPath();g.arc(x,y+13,4.6,0,TAU);g.fillStyle='#efcb80';g.fill()
  }
 }
 for(let turn of [-1,1]){
  g.save()
  if(turn<0){g.translate(w,0);g.scale(-1,1)}
  for(let x of [4,37,44]){
   g.fillStyle=trim;g.fillRect(x,0,x<10?8:3,h)
  }
  for(let j=0;j<8;j++){
   g.save();g.translate(18,j*128)
   draw('M-5 0H5V36H-5V13H-1 M-5 36V81H5V56H0 M0 81V115H-5V92H4V128',null,'#f1cd86bb',2.3);g.restore()
  }
  g.restore()
 }
 for(let j=0;j<(pad?2:3);j++){
  let y=pad?j*302+9:j*228+9
  g.save();g.translate(256,y)
  for(let side of [-1,1]){
   g.save();g.scale(side,1)
   ornament(g,102,45,.68,trim+'a6')
   ornament(g,128,212,.667,trim+'ac')
   let blade='M0 10 C41 77 126 104 214 110Q169 143 107 134 L153 155 Q86 148 31 108L74 157Q27 143 0 123Z'
   draw(blade,trim,'#171d26',12);draw(blade,trim)
   draw('M0 15 Q64 102 210 110 Q117 134 0 76Z',pad?'#e5ffec':'#fff5bf')
   draw('M0 92Q44 119 77 125 L35 121L48 138Q20 125 0 110Z',pad?'#0f7e77':'#ad4426')
   g.restore()
  }
  draw('M0 37L24 79L0 110L-24 79Z',main,trim,3)
  draw('M0 46L14 79L0 103L-14 79Z',pad?'#bfffe3':'#ffcc64')
  draw('M0 137Q12 176 40 202L0 186L-39 202Q-17 184 0 137Z',trim)
  g.restore()
 }
 cutMark(g,id,pad,main,trim,edge)
 relief(g,R,11796,.173)
 g.restore()
 return texture(g.canvas,false,8)
}
export function inlay(pad,clock,id){
 const carved=pad&&id===3
 let m=basic('#fff',{side:T.DoubleSide,map:laneSurface(pad,id),alphaTest:carved?.015:.44,transparent:carved,depthWrite:!carved,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2})
 m.onBeforeCompile=sh=>{
  sh.uniforms.pulse=clock
  sh.fragmentShader='uniform float pulse;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    ${carved?'diffuseColor.rgb/=max(.17,diffuseColor.a);diffuseColor.a=smoothstep(.015,.91,diffuseColor.a);':''}
    float u=abs(vMapUv.x-.5), v=vMapUv.y;
    float front=fract(pulse*1.21-v+.216*u);
    float roll=pow(1.-front,6.);
    float edge=1.-smoothstep(.017,.048,abs(u-.422));
    diffuseColor.rgb*=1.+roll*${id===3&&!pad?'.252':'.51'};
    diffuseColor.rgb+=${id===3?pad?'vec3(.21,.371,.486)':'vec3(.47,.27,.067)':pad?'vec3(.16,.94,.83)':'vec3(.97,.52,.12)'}*(edge*(.19+.79*roll)+roll*.278);
  `)
 }
 m.customProgramCacheKey=()=>'lane'+id+'_'+Number(pad)
 return m
}

export function markerModels(make,p,id){
 make('stoneLamp',b=>{
  if(id===0){b.clad(skin.brick,0,-.711,0,1.471,.483,1.669,p.rock,1,.938);b.clad(skin.rail,0,-.241,0,1.516,.222,1.663,p.stone)}
  let stone=p.stone,cap=id===3?'#dfecfa':p.roof
  b.prism(0,-.68,0,.775,1.57,.78,stone,.84,.84)
  b.prism(0,.85,0,.93,.176,.93,p.rock)
  b.pole(0,0,1,1.147,.266,stone,.213,6)
  b.pole(0,0,2.073,.33,.26,p.rock,.701,8)
  b.prism(0,2.359,0,1.042,.183,1.05,stone)
  b.clad(skin.lattice,0,2.51,0,.724,.823,.723,id===7?'#eec6e9':'#ffc371',1.5)
  for(let i of [-1,1])for(let j of [-1,1]){
   b.prism(.36*i,2.55,.36*j,.091,.781,.091,cap)
  }
  b.prism(0,3.293,0,1.461,.13,1.462,cap)
  b.prism(0,3.414,0,1.396,.388,1.38,cap,.83,.34)
  b.pole(0,0,3.758,.284,.167,p.rim,.037,8)
 })
 make('pointer',b=>{
  b.clad(skin.wood,0,-2.367,-.157,.357,.204,2.439,p.wood)
  b.prism(0,-2.35,-.157,.256,2.72,.257,p.wood)
  for(let y of [-.367,.337]){
   b.prism(-.095,y,-.123,1.91,.132,.129,p.roof)
   b.pole(0,-.165,y,.091,.197,p.rim)
  }
 })
 make('pennon',b=>{
  b.prism(0,-.77,0,.54,1.411,.51,p.stone)
  b.pole(0,0,.526,5.645,.085,'#432d25',.056,7)
  b.pole(0,0,5.831,.89,.171,p.rim,.023)
  b.prism(-.744,5.689,0,1.876,.106,.103,p.wood)
  for(let i of [1.4,5.43,5.827])b.pole(0,0,i,.072,.11,p.rim)
 })
}

function fabric(pack,id,p,clock){
 const schemes=[
  ['#23716b','#f0dcb6'],['#ae3121','#ffe2a4'],['#12716b','#ffdda4'],['#8c2c28','#ffdb95'],
  ['#d6cdb5','#234336'],['#993b1d','#ffe5ac'],['#bc8836','#fff2b0'],['#473f75','#f2d6ac'],
  ['#bb341e','#ffdc7d'],['#232d4e','#e6ebd2'],
 ...coloursOf('scheme')
 ]
 let [ink,gold]=schemes[id]
 const g=canvas(192,512),R=rng(861695)
 let path='M3 0H189V507L95 433L3 507Z'
 g.fillStyle=ink;g.fill(new Path2D(path))
 g.strokeStyle=gold;g.lineWidth=7;g.stroke(new Path2D(path))
 g.save();g.globalCompositeOperation='source-atop'
 for(let j=0;j<192;j+=2){g.fillStyle=j%4?'#d5bf7714':'#663f171c';g.fillRect(j,0,1,512)}
 g.strokeStyle=gold;g.lineWidth=2;g.stroke(new Path2D('M16 14H176V479L96 412L16 479Z'))
 for(let y of [57,68,347,364])g.fillRect(18,y,155,y===347?4:2)
 for(let y of [104,302])ornament(g,92,y,.79,gold)
 g.save();g.translate(96,209);g.rotate(PI*.25)
 g.strokeStyle=gold;g.lineWidth=5;g.strokeRect(-49,-49,98,98)
 g.lineWidth=2;g.strokeRect(-55,-55,110,110);g.restore()
 g.font='67px Brush,serif';g.fillStyle=gold;g.textAlign='center';g.textBaseline='middle'
 g.fillText(('山汴沙关雨松蜀云泉禾'+coloursOf('character').join(''))[id],96,209)
 relief(g,R,7207,.12);g.restore()
 let mat=basic('#fff',{side:T.DoubleSide,map:texture(g.canvas),alphaTest:.397})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.windTime=clock
  sh.vertexShader='uniform float windTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  float hem=1.-uv.y;
  float phase=windTime*4.27-hem*7.3+.93*uv.x+.168*instanceMatrix[3].x+.2*instanceMatrix[3].z;
  transformed.z+=hem*(.226*sin(phase)+.09*cos(phase*1.78))-.119*hem;
  transformed.x+=hem*.137*cos(.67*phase);
  transformed.y+=hem*(.129+.103*cos(phase*1.29));
  `)
 }
 mat.customProgramCacheKey=()=>'pennant'
 let sheet=new T.PlaneGeometry(1.486,3.635,4,11)
 sheet.translate(-.807,3.832,.018)
 return pack.asset(sheet,mat)
}
export function makeMarkers({t,at,pack,P,clock,lights,clear}){
 const {id,L,sample}=t
 const guide=pack.asset(new T.PlaneGeometry(2.79,1.483),basic('#fff',{side:T.DoubleSide,map:turning(P,id),alphaTest:.45,alphaToCoverage:true}))
 const flag=fabric(pack,id,P,clock)
 if(__DEV__){flag.tag='silkGuide';guide.tag='turnGuide'}
 function direct(q,side,ratio=1){
  let yaw=-q.heading-side*.786
  at('pointer',q,yaw,-side*ratio,ratio,1)
  at(guide,q,yaw,-side*ratio,ratio,1)
 }
 function lamp(q,side,index,sc=1,point=false){
  const th=-q.heading+(side>0?PI:0)
  if(id===3&&(point&&index%3!==0||!point&&(index%3!==0||index>=69&&index<80||index>=205&&index<230||index>280&&index<308)))return
  if(id===5&&(point||index%3!==2||side<0&&index%6===2))return
  if(id===4&&(point||index%3!==2||side>0&&index%6===2))return
  if(id===2&&(point||index%4!==1||side>0&&index%8===5))return
  if(id===0&&(index%5!==2||side>0&&index%10===2))return
  if(id===8&&q.y<-.41||id===9&&(index%4!==1||side>0&&index%8===1))return
  let style=['stone','paper','silk','silk','stone','stone','silk','stone','paper','silk',...coloursOf('style')][id]
  if(id===3){
   let strip=Math.floor(index/21)%6
   if(!point&&(strip===1||strip===5||strip===3&&index%4!==0))return
   style=point?index%5===0?'silk':'stone':strip===0||strip===3?'stone':strip===4?'paper':'silk'
  }
  if(id===10){
   if(point||q.wash>0)return
   if(index%4!==1&&index%2===0){
    if(side<0&&index%4!==2||side>0&&index%4!==0)return
    const yaw=-q.heading+side*.513
    const foot={...q,x:q.x-.305*side*q.right,z:q.z-.305*side*q.sin}
    at('ci_smallLight',foot,yaw,.894)
    lights.push({x:foot.x+.681*Math.sin(yaw),y:q.y+2.812,z:foot.z+.681*Math.cos(yaw)})
    return
   }
   if(side>0||index%6!==1)return
  }
  if(id===11){
   if(point||side<0&&index%3!==1||side>0&&index%3!==2)return
   style=index%2?'stone':'silk'
  }
  if(id===6){
   if(point||index%3!==2||side>0&&index%6===2)return
   style=q.y>285||q.y<31?'paper':index%5===0?'silk':'stone'
  }
  if(id===9&&index%8===5)style='stone'
  if(id===5&&index%4===0)style='silk'
  if(id===0&&index%3===1||id===8&&index%4===1)style='silk'
  if(id===1&&index%9===2)style='silk'
  if(id===1&&index%3!==0&&!point)return
  if(id===4&&index%5===2||id===7&&index%5===3)style='silk'
  if(style==='silk'){
   at('pennon',q,th,sc);at(flag,q,th,sc)
  }else{
   const low=style==='stone'
   if(low&&(id===3||id>=5))q={...q,x:q.x+q.right*side*.236,z:q.z+q.sin*side*.236}
   at(low?'stoneLamp':'pole',low?q:{...q,y:q.y+.471},th,sc)
   if(id===1||id===3||id===7||id===8)lights.push({
    x:q.x+side*q.right*(low?0:.954*sc),z:q.z+side*q.sin*(low?0:.954*sc),
    y:q.y+(low?2.911:4.36)*sc+(low?0:.471)})
  }
 }
 let stride=[39,18,47.4,24,42,47,45,55,41,39,...coloursOf('stride')][id]
 for(let j=0,s=0;s<L;s+=stride,j++){
  if(nearCut(t,s,0,9,11))continue
  let road=sample(s)
  for(let side of [-1,1]){
   if(nearMedian(t,s,side,66)||s<64||t.forks.some(f=>f.side===side&&Math.abs(f.s-s)<48||f.exitSide===side&&Math.abs(f.e-s)<39))continue
   if(s>105&&id!==1&&id!==3&&j%3===(side<0?2:1))continue
   if(id===1&&(s>=6513&&s<=8549))continue
   if(id===11&&(s>9394&&s<9839||s>8678&&s<=9197||s>3366&&s<3637))continue
   if(id===6&&s>=3918&&s<=5030)continue
   if(id===10&&(s>=4536&&s<=4614||side>0&&s>=4211&&s<=4264||side<0&&s>=4385&&s<=4428))continue
   if(road.curve*side<-.00864)continue
   let pos=side*(edge(road,side)+(id===1?1.159:id===0?1.024:id===4?.989:.716)),q=sample(s,pos)
   if(clear.rim(q,2.034,0))lamp(q,side,j)
  }
 }
 // 窄隔墙两侧的车道方向相反。沿外圈按转角采样，从进弯到回程都看得见下一面引导牌。
 // 直线间距若沿用在弯心，则相邻两块牌可能已经相差 70 度，车内视野会断一截。
 for(const a of t.hairpins||[]){
  const side=-a.side
  for(let i=0;i<7;i++){
   const s=a.s-3.5+i*(a.len+6.5)/6
   const p=sample(s),q=sample(s,side*(edge(p,side)+1.658),2.174)
   if(a.key==='song'&&i>4||a.key==='song1'&&i<2)continue
   if(clear.rim(q,2.55,0))direct(q,side,i===0||i===6?1.121:1.008)
  }
 }
 let last=-37,direction=0
 for(let s=43;s<L-38;s+=6.373){
  if(t.hairpins?.some(a=>s>=a.s-25&&s<=a.e+23))continue
  if(id===3&&(s>4606&&s<4635||[4910,5116,5342].some(d=>s>d-19&&s<d+7)))continue
  const f=sample(s+11.33),k=Math.abs(f.curve)
  if(k<.00617||nearCut(t,s,0,14,12))continue
  let side=-Math.sign(f.curve)
  if(nearMedian(t,s,side,66))continue
  if(side!==direction)last=-57
  let interval=k>.014?18:k>.009?23:31
  if(s-last<interval)continue
  if(t.forks.some(f=>f.side===side&&Math.abs(s-f.s)<107||f.exitSide===side&&Math.abs(s-f.e)<82))continue
  const station=id===3&&s>8565&&s<8580?8553.12:id===3&&s>8588&&s<8603?8608.03:id===3&&s>8611&&s<8630?8631.44:id===7&&s>6179&&s<6184?6192.37:id===6&&s>3525&&s<3532?3576.231:s
  const escort=id===3&&station>549&&station<925&&side<0
  const p=sample(station),q=sample(station,side*(edge(p,side)+(escort?6.56:1.143)),escort?2.638:2.159)
  if(!clear.rim(q,2.55,0))continue
  direct(q,side,k>.015?1.071:1)
  direction=side;last=s
 }
 return {lamp,direct}
}

import {workshop} from './world/stonecut.js'
import {kilnFinish} from './journeys/blueWash.js'
export function crossingLine(id,p,stamp){
 if(id===10){
  const z=workshop(3317,1536,192)
  kilnFinish(z)
  const {g,dot,r}=z
  dot(768,96,91,91,'#1e3453')
  dot(768,96,85,85,'#e6ad5e')
  dot(768,96,82,82,'#173e6b')
  stamp(g,768,96,127,'驰')
  relief(g,r,23614,.318)
  return texture(g.canvas,false,8)
 }
 const ink=['#17403c','#723022','#5f321e','#263447','#243336','#64391d','#463024','#412c3b','#193f43','#293141',...coloursOf('ink')][id]
 const g=canvas(1536,192),R=rng(1666+id)
 const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const bleached='#fff1c9',edge=p.rim
 rect(ink,0,0,1536,192)
 for(let i=0;i<48;i++){
  for(let j=0;j<3;j++){
   if((i+j)%2===0||i>17&&i<30)continue
   rect(bleached,32*i+1,48+j*32,30,31)
  }
 }
 for(let y of [4,13,36,152,173,184])rect(edge,0,y,1536,y===13||y===173?2:5)
 for(let i=0;i<64;i++)for(let y of [24,166]){
  g.save();g.translate(24*i+9,y)
  g.scale(1,.427);g.rotate(.785)
  rect(bleached,-5,-5,10,10);g.restore()
 }
 for(let k of [-1,1]){
  g.save()
  g.translate(768,96);g.scale(k,1)
  ornament(g,121,-3,.774,edge)
  for(let h of [-1,1]){
   g.beginPath();g.moveTo(77,h*29);g.lineTo(112,h*29);g.lineTo(145,h*39);g.lineTo(194,h*39)
   g.strokeStyle=edge;g.lineWidth=2;g.stroke()
  }
  g.restore()
 }
 g.beginPath();g.arc(768,96,86,0,TAU);g.fillStyle=ink;g.fill()
 g.lineWidth=3.36;g.strokeStyle=edge;g.stroke()
 stamp(g,768,96,129,'驰')
 relief(g,R,26619,.384)
 return texture(g.canvas,false,8)
}
