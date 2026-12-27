import {nearMedian} from '../journeys/scrollRoad.js'
import * as T from 'three'
import {PI,TAU,basic,canvas,texture,geom} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {edge} from '../forks.js'
import {skin} from '../craft.js'
import {story,vault} from '../gates.js'
import {shopCarving} from './shopDetail.js'
import {foamUnderKeel} from './boats.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {onRoad} from '../portals.js'
import {nearCut} from '../crossings.js'

const deep='#351d1a',tile='#272732',wall='#e8c497',dark='#502724',wood='#8b472e',maroon='#92321f'
const lamp='#ff902c',mill='#ebba66',rust='#b64428',ink='#173a40',leaf='#38665a'
const pair=[-1,1],sin=Math.sin,cos=Math.cos

// A family of small, working shop fronts. The four bays have different
// window schedules and workshops, but share a consistent eave height.
const shopnames=['云锦','香茗','书坊','春灯','纸伞','面食','陶作','花铺']
function stall(b,kind){
 const cloth=[ink,'#a53e28','#baa168','#963222','#63716c','#b46535','#276a6e','#c15142'][kind]
 const upper=[1,1,2,2,0,1,0,1][kind]
 b.clad(skin.brick,0,-11,-.33,12.762,11.076,10.127,'#896452')
 b.clad(skin.wood,0,-.614,.838,13.025,.774,10.393,wood)
 b.prism(0,.023,5.942,13.04,.221,.753,'#ba986e')
 b.clad(skin.plaster,0,.217,-1.522,11.25,4.51,6.73,kind===2||kind===5?'#b98667':'#d8a378')
 for(let n=-2;n<=2;n++){
  let x=n*2.676
  b.clad(skin.wood,x,.035,4.089,.223,4.453,.258,dark)
  b.prism(x,.188,4.089,.387,.347,.412,'#a07d54')
  if(n<2){
   let opening=(n===-1||n===0)&&(kind!==2||n===0)
   if(opening)b.prism(x+1.33,.24,1.954,2.666,3.64,.316,deep)
   else b.clad(kind===6?skin.screen:skin.lattice,x+1.331,.641,1.987,2.581,3.181,.394,mill)
  }
  b.prism(x,3.51,4.011,.503,.327,1.412,wood)
  b.prism(x,3.782,4.011,.87,.184,1.942,dark)
 }
 b.clad(skin.wood,0,4.135,3.96,12.331,.506,.717,dark)
 // A shallow droop on every fabric awning, and a hand-bound valance.
 for(let i=0;i<8;i++){
  let x=-5.511+i*1.384;let c=i%2?cloth:kind%3===0?'#e0ad6b':cloth
  b.quad([x,4.529,3.371],[x+1.393,4.529,3.371],[x+1.393,3.81,5.577],[x,3.81,5.577],c,1,skin.cloth)
  b.quad([x,3.837,5.579],[x+1.382,3.837,5.579],[x+1.363,3.429,5.696],[x+.024,3.429,5.696],c,.911,skin.cloth)
  if(i%2===kind%2)b.prism(x+.666,3.49,5.715,1.28,.039,.034,mill)
 }
 // A tea counter, book stacks, silk bolts or nesting paper lanterns.
 b.clad(skin.wood,-.491,.271,3.61,6.792,1.025,1.67,'#9f4c30')
 b.prism(-.517,1.254,3.714,7.091,.126,1.923,'#bf8652')
 const strips=['#b72f1b','#e2a760','#527772','#b79677','#7a3f29','#e6be84']
 if(kind===0||kind===7){
  for(let j=0;j<6;j++){
   b.clad(skin.cloth,j*.943-3.425,1.381,3.387,.804,1.57+.331*(j%3),.326,strips[j])
   b.clad(skin.cloth,j*.943-3.425,.577,4.731,.763,.811,.039,strips[5-j])
  }
 }else if(kind===1||kind===5||kind===6){
  for(let j=-2;j<=2;j++){
   let k=j*.987-.549,c=kind===6?'#658383':kind===5?'#a86438':'#557054'
   b.pole(k,4.115,1.383,.326,.147,c,.361,7)
   b.pole(k,4.115,1.701,.347,.361,c,.186,7)
   b.pole(k,4.115,2.049,.096,.191,mill,.151,7)
  }
 }else if(kind===2){
  for(let n=-2;n<=2;n++)for(let j=0;j<(n+4)%3+2;j++)
   b.prism(n*1.041-.223,1.38+j*.151,4.094,1.001,.162,.591,j%2?ink:wall)
 }else if(kind===3){
  for(let j=-2;j<=2;j++)b.lantern(j*1.361-.28,2.716+(j%2)*.232,3.447,j%2?'#da3c22':'#f98927',.879)
 }else for(let n=-1;n<=1;n++){
  let h=2.617+.197*n,x=n*1.726
  b.pole(x,3.153,.49,h-.41,.051,wood,.047,5)
  b.pole(x,3.153,h-.273,.413,.943,[rust,ink,mill][n+1],.047,12,skin.paper)
 }
 for(let i=0;i<upper;i++){
  let y=4.441+i*3.86,w=10.836-.997*i
  b.clad(skin.plaster,0,y,-.444,w,4.107,7.536,i?'#a76c50':wall)
  for(let j=-2;j<=2;j++){
   let x=j*(w-.682)/4
   b.prism(x,y,3.471,.211,4.054,.306,dark)
   if(j===2)continue
   b.clad(i||kind===0?skin.screen:skin.lattice,x+(w-.649)*.125,y+.659,3.452,(w-.684)*.226,2.534,.231,mill)
  }
  for(let k of pair)b.clad(skin.screen,k*w*.5,y+.873,-.554,.211,2.31,5.88,ink)
  b.prism(0,y-.047,4.131,w+.439,.324,2.13,wood)
  b.clad(skin.rail,0,y+.265,4.916,w+.221,1.103,.236,maroon)
  b.clad(skin.lintel,0,y+3.313,3.551,w+.475,.659,.551,wood)
  if(upper===2&&!i)b.roof(0,8.286,-.29,13.772,11.977,2.71,tile,wood)
 }
 let y=4.4+3.871*upper
 b.clad(skin.wood,0,y-.246,.01,12,.46,9.484,dark)
 b.roof(0,y,0,13.992,11.794,2.46+(kind%3)*.542,kind===4?ink:tile,kind%3?wood:mill,false,.671)
 for(let k of pair){
  let x=k*4.976,z=5.511
  b.lantern(x,2.79,z,kind%3?'#e6391f':'#ee9d3d',1.136)
  if(!upper)continue
  b.lantern(k*4.691,7.011,4.847,'#ec441f',.893)
 }
 b.clad(skin.wood,3.989,5.724,5.861,.146,.181,3.946,deep)
 beam(b,[3.989,4.464,4.163],[3.989,5.732,7.352],.083,wood,.083,4)
 b.pole(3.989,7.659,5.682,.323,.097,mill,.038,5)
 shopCarving(b,kind,upper,y,2.46+(kind%3)*.542)
}

function tradeSigns(pack,clock){
 let g=canvas(1024,1024),R=rng(52865)
 const red='#a3311e'
 for(let i=0;i<8;i++){
  g.save();g.translate(i%4*256,Math.floor(i/4)*512)
  let dyed=i===0||i===3||i===4||i===6
  let paper=dyed?i%2?'#9f2412':'#193e41':'#f9d597'
  let black=dyed?'#ffe4ac':i%2?'#472617':'#213b38'
  g.fillStyle=paper;g.fillRect(5,3,246,480)
  g.lineWidth=7;g.strokeStyle=dyed?'#e6ab56':red
  g.strokeRect(16,12,224,461);g.lineWidth=2;g.strokeRect(26,23,204,437)
  g.fillStyle=black
  g.font='164px Brush,serif';g.textAlign='center';g.textBaseline='middle'
  let [a,b]=shopnames[i]
  g.fillText(a,129,151);g.fillText(b,129,321)
  for(let side of [-1,1]){
   g.save();g.translate(128,0);g.scale(side,1)
   g.beginPath();g.moveTo(0,38);g.lineTo(66,38);g.lineTo(66,64)
   g.lineTo(44,64);g.lineTo(44,48);g.lineTo(91,48);g.lineTo(91,86)
   g.lineWidth=5;g.stroke()
   g.restore()
  }
  for(let n=0;n<18;n++){
   let l=8+13.56*n
   g.fillStyle=dyed?'#cc7436':'#b34c22';g.fillRect(l,483,9,10+R()*19)
  }
  g.globalCompositeOperation='source-atop'
  for(let j=0;j<1003;j++){
   g.fillStyle=R()<.5?'#27171121':'#e3b6813e'
   g.fillRect(R()*252,R()*481,.331+R()**3*56,.28+R()*1.874)
  }
  g.restore()
 }
 let mat=basic(0xffffff,{map:texture(g.canvas),side:T.DoubleSide,alphaTest:.334})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.wind=clock
  sh.vertexShader='uniform float wind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float amp=1.-clamp(position.y/3.61+.5,0.,1.);
   float t=wind*3.18+instanceMatrix[3].x*.173;
   transformed.z+=amp*(.286*sin(t-amp*5.)+.176*sin(t*1.431+position.x*2.03));
   transformed.x+=.089*amp*cos(t*.712);
   transformed.y+=amp*.059*sin(t+position.x);
  `)
 }
 mat.customProgramCacheKey=()=>'trade'
 return shopnames.map((name,i)=>{
  const g=new T.PlaneGeometry(1.839,3.61,4,7)
  let uv=g.attributes.uv
  for(let j=0;j<uv.count;j++)uv.setXY(j,(i%4+.004+.992*uv.getX(j))*.25,(1-Math.floor(i/4)+.006+.988*uv.getY(j))*.5)
  const set=pack.asset(g,mat);set.reach=126
  if(__DEV__)set.tag=name
  return set
 })
}
// A low-detail roofline is the second row behind the street.
function roofs(b){
 for(let [x,y,w,d] of [[-12.5,6.38,11.93,11.36],[.23,11.17,13.916,14.27],[13.7,8.09,10.61,10.416]]){
  b.clad(skin.plaster,x,-9,-2,w,y+9,d,'#aba386')
  for(let i=-1;i<=1;i++){
   b.clad(skin.lattice,x+i*w*.298,y-3.724,d*.5-1.979,w*.26,2.514,.229,lamp)
   b.prism(x+i*w*.308,y-4.164,d*.5-1.796,.122,3.84,.092,maroon)
  }
  b.prism(x,y-4.061,d*.5-2,w+.622,.446,1.39,wood)
  b.roof(x,y,-2,w+2.271,d+2.71,3.447,tile,'#605041',false,.621)
 }
}
export function marketModels(make,p,id){
 if(id!==1)return
 for(let j=0;j<8;j++)make('stall'+j,b=>stall(b,j))
 make('lanes',roofs)
}
export function eveningMarket({t,at,pack,clear,terrain,clock,lights,stations}){
 if(t.id!==1)return
 const R=rng(355243),crowd=rng(7831)
 const places=tradeSigns(pack,clock)
 const fronts=[]
 function house(s,side,kind,lane){
  if(!lane&&nearMedian(t,s,side,105))return
  let a=t.sample(s,0,0,{},lane)
  let w=edge(a,side)
  if(w>a.width+.536)return
  if(nearCut(t,s,lane,31,26))return
  if(lane===4&&Math.abs(s-6228)<18||!lane&&Math.abs(s-6212)<13) return
  let p=t.sample(s,side*(w+8.76+R()*.934),0,{},lane)
  let yaw=-p.heading-side*PI*.5
  if(!clear.rim(p,10.71,lane)||fronts.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<12.47))return
  if(!lane&&stations.some(x=>Math.abs(x-s)<22.13))return
  let h=.924+R()*.133
  p.y-=.416
  fronts.push(p)
  at('stall'+kind,p,yaw,1,h,1)
  const local=(x,y,z)=>({x:p.x+cos(yaw)*x+sin(yaw)*z,y:p.y+y*h,z:p.z-sin(yaw)*x+cos(yaw)*z})
  let mouth=!lane&&t.forks.some(f=>Math.abs(f.s-s)<101||Math.abs(f.e-s)<52)
  if(!mouth&&Math.abs(p.curve)<.00883&&(kind%2&&R()>.26||R()>.651))at(places[kind],local(3.989,3.913,6.943),-a.heading,1,h,1)
  for(let k of pair)lights.push(local(4.976*k,2.836,5.781))
  if(kind>0&&kind<7&&crowd()>.47)at(crowd()>.5?'resident0':'resident1',local(1.34,.166,2.451),yaw+.59*(crowd()-.5),1.08)
  if(crowd()<.69){
   const number=crowd()>.29?2:1,x=-3.67+crowd()*4.35
   for(let i=0;i<number;i++){
    let type=i===0&&crowd()<.21?2:[0,1,4,3][Math.floor(crowd()*4)]
    const place=local(x+i*(type===2?1.979:1.471),.215,5.469+crowd()*.396)
    at('resident'+type,place,yaw+(.5-crowd())*1.731,1.021+crowd()*.121)
   }
  }
 }
 function street(start,end,k,sequence,lane=0,step=14.841){
  let f=t.forks[lane-1]
  for(let n=0,s=start;s<end;s+=step/(f?.scale||1),n++){
   let j=sequence[n%sequence.length]
   if(j==='-')continue
   house(s,k,+j,lane)
  }
 }
 for(let args of [
  [128,376,1,'106152-76'],[207,434,-1,'7-21160-'],[471,762,1,'561-0-76'],
  [798,1024,-1,'0042-2-2'],[1152,1323,-1,'0017-2-'],
  [2154,2421,1,'5-71--36'],[2570,2871,-1,'16-23-6'],[2969,3116,1,'15307'],
  [2529,3031,1,'3331746--0',2,15.743],[2663,2998,-1,'1-35567433',2,15.843],
  [3227,3917,1,'53734-117-326'],[3218,3654,-1,'432331716573'],
  [3710,3966,-1,'2021--0-7'],[3924,4422,1,'43147405-0-0'],[4123,4398,-1,'67--56-3112'],
  [4604,4878,1,'-52---7-'],[4800,5028,1,'6175-677'],[4696,4928,-1,'517-12-',3,17.387],
  [5888,6096,-1,'7-26653'],[6058,6326,1,'4-3-12',4,17.01],[6157,6351,-1,'1-7-66'],
  [6471,6532,1,'0044'],[9936,10061,1,'004432-1'],[9943,10064,-1,'71-02-']
 ])street(...args)
 for(let [a,z,k] of [[118,417,-1],[184,457,1],[604,957,1],[1021,1353,-1],[2218,2491,1],[2497,3079,1],[2562,3098,-1],[3228,4503,1],[3176,4332,-1],[4391,4834,1],[5859,6533,-1],[6439,6540,1],[9951,10053,1]]){
  for(let s=a;s<z;s+=39.192){
   let p=t.sample(s,k*(43+R()*7.3))
   if(!clear.rim(p,23.016)||terrain.at(p.x,p.z)<-1)continue
   p.y-=1
   let h=1.07+.717*R()
   if(t.hairpins?.some(a=>k===-a.side&&Math.abs(s-a.mid)<58))continue
   at('lanes',p,-p.heading-k*PI*.5,1,h,1)
  }
 }
 return fronts
}
