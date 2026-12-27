// 汴京 · 三开彩门。湖面上的灯山按道路的视角展开，内弯和赛道上方均留空。
// 中门的纸影向左轮转，两旁的风盘反行，轮轴速度从一次连续左漂的实际扫幅取得。
import * as T from 'three'
import {PI,TAU,basic,texture,canvas,surface,mesh} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,carved,ovalArc,jewel} from './toolkit.js'
import {tileLayer,post,songPaint as P} from './royalTile.js'
import {buildPart} from './movingPart.js'
import {papercut} from './horseLamp.js'
import {rng,clamp,smooth,mix} from '../data.js'
import {windBell} from './starGate.js'
import {pen,spot} from '../wash/nib.js'
import {fair} from '../paths/horseShadow.js'
const {abs,max,min,pow,cos,sin,atan2,hypot}=Math
const {teal,red,ebony,wood,ink,stone,stoneLip,gold,sun,rim,rock,mint,roof}=P
const lacquer='#93271f',scarlet='#de3d15',celadon='#1c514e',yellow='#ffac38',sides=[-1,1]
function lantern(b,x,y,z,d,j){
 b.lantern(x,y,z,j%4===1?yellow:scarlet,d)
 b.pole(x,z,y-.998*d,d*.619,.026*d,ebony,.137*d,6)
 b.pole(x,z,y-.684*d,.614*d,.109*d,j%3===1?red:rim,.033*d,7)
 for(const h of [-.263,.277])b.pole(x,z,y+h*d,.033*d,.352*d,gold,.357*d,8)
}
function dais(b){
 // 环形风轮底下的看棚，里外三层檐。传动轴后方用黑漆压住湖光。
 for(let [w,d,y,h,f,c] of [[54,17,-12,13,.978,rock],[53.6,16.8,1,.47,1,stoneLip],[50,15,1.47,.53,1,stone],[43,13,2,1.18,1,ebony],[29,12,3,1.19,1,red]]){
  b.clad(y>1.9?skin.wood:skin.brick,0,y,0,w,h,d,c,1,f)
 }
 for(let j=-10;j<=10;j++){
  b.prism(2.494*j,1.31,8.07,.267,1.883,.286,stoneLip)
  jewel(b,j*2.494,3.143,8.07,.211,.237,.211,rim,6,3)
 }
 b.prism(0,2.641,8.09,50,.217,.22,red)
 b.prism(0,1.893,8.132,50,.176,.14,ebony)
 for(let k of sides){
  let mid=k*19.419,y=10.415
  for(let j of sides){
   post(b,mid+3.563*j,4.631,2.44,y-.12,.344,lacquer,1)
   post(b,mid+3.563*j,-3.32,2.44,y-.12,.344,ebony,1)
  }
  b.clad(skin.wood,mid,2.61,-.611,7.59,y-3.12,4.98,wood)
  b.prism(mid,y-.695,0,10.43,.711,9.8,teal)
  b.prism(mid,y-.29,0,10.69,.105,9.91,rim)
  tileLayer(b,mid,y,0,13.139,13.545,3.098,roof,.279,false)
  for(let j=-1;j<=1;j++)lantern(b,mid+j*2.011,7.37+(j?.711:0),4.875,1.823,j+2)
  for(let j of sides)windBell(b,mid+6.259*j,y+.519,6.387,1.283,teal)
  jewel(b,mid,13.714,0,.42,.836,.42,gold,9,5)
  beam(b,[mid,13.309,0],[mid,16.272,0],.178,rim,.023)
  for(let j of [1,2,3])b.pole(mid,0,13.736+j*.478,.138,.022+.332/j,gold,.021,9)
 }
 for(let k of sides){
  for(let z of [-4.127,4.127])post(b,k*11.324,z,3.18,26.847,.547,red)
  const x=k*13.146
  beam(b,[k*11.334,26.11,3.79],[x,22,4.41],.227,rim,.194,6)
  for(let i=0;i<4;i++){
   const xx=x+k*i*1.399,top=25.477-i*1.722
   beam(b,[xx,10.88,4.03],[xx,top+.4,4.03],.041,rim)
   for(let j=0;j<6-i;j++)lantern(b,xx,top-1.773-j*1.841,4.044,1.52,i+j)
  }
  beam(b,[k*11.436,27.214,4.054],[k*17.544,20.091,4.054],.129,teal,.072)
  for(let j=0;j<9;j++)lantern(b,k*14.855,4.39+j*1.896,-2.217,1.711,j)
 }
 b.clad(skin.wood,0,3.58,-2.287,23.324,22.853,5.707,ebony)
 for(let j=0;j<3;j++)b.clad(skin.wood,0,25.621+j*.502,0,25.35+j, .552,10.4+j*.59,[teal,rim,lacquer][j])
 tileLayer(b,0,26.851,0,33.471,14.89,4.179,roof,.613,true)
 for(let k of sides){
  for(let i=0;i<2;i++)windBell(b,k*(16-.475*i),27.353,6.93,1.684,teal)
  for(let j=0;j<=6;j++)lantern(b,k*(1+j*2.12),24.821+.104*j,6.062,1.792,j)
  beam(b,[k*9.079,30.859,.196],[k*9.079,34.495,.196],.18,teal,.081)
  lantern(b,k*9.079,33.291,.19,1.27,7)
  for(let j=1;j<=5;j++){
   let x=k*(1.519+1.195*j)
   lantern(b,x,31.811+j*.187,1.202,1.078,j)
  }
 }
 for(let i=0;i<7;i++)b.pole(0,0,30.655+.611*i,.476,2.131/(1+.31*i),i%2?gold:teal,.652,12)
 jewel(b,0,35.171,0,.685,.989,.685,sun,10,6)
 beam(b,[0,35.78,0],[0,38.274,0],.156,rim,.012)
}
const disc=(b,r,z,y,c,step=72)=>{
 for(let j=0;j<step;j++){
  const p=(i,a,h)=>[a*cos(TAU*i/step),y+a*sin(TAU*i/step),z+h]
  b.quad(p(j,r,0),p(j+1,r,0),p(j+1,r,-.94),p(j,r,-.94),c,.76+.116*sin(j*.617))
 }
}
function wheel(b){
 for(let [r,z,w,c] of [[10.136,4.831,.316,teal],[10.064,5.126,.137,rim],[9.547,5.263,.217,red],[9.236,5.387,.084,sun],[3.711,5.416,.333,lacquer],[3.444,5.781,.136,rim]]){
  ovalArc(b,0,14.982,z,r,r,c,w,0,TAU,64)
 }
 disc(b,10.079,4.984,14.982,teal)
 for(let i=0;i<36;i++){
  let a=i*TAU/36
  jewel(b,9.764*cos(a),14.982+9.764*sin(a),5.342,.113,.113,.168,i%2?gold:sun,6,4)
  if(i%2)continue
  const xy=(j,l,h,w)=>[l*cos(a+j),14.982+l*sin(a+j),h,w]
  chain(b,[xy(-.189,9.927,5.13,.093),xy(-.087,10.56,5.19,.135),xy(.045,10.841,5.34,.128),xy(.161,10.72,5.366,.02)],rim,.064,4)
 }
 for(let i=0;i<10;i++){
  const at=(d,v,h,w)=>[v*cos(TAU*i/10+d),14.982+v*sin(TAU*i/10+d),h,w]
  const c=i%2?scarlet:teal
  chain(b,[at(-.217,1.491,5.68,.11),at(-.132,2.696,5.663,.192),at(0,3.28,5.65,.139),at(.162,2.674,5.637,.08),at(.145,1.18,5.691,.025)],c,.12,6)
 }
 jewel(b,0,14.982,5.51,1.467,1.467,1.149,lacquer,18,9)
 jewel(b,0,14.982,6.387,.814,.814,.631,sun,14,8)
}
function paperSurface(){
 const g=canvas(1024),R=rng(22341),cx=512
 const bg=g.createRadialGradient(cx,cx,0,cx,cx,512)
 for(let [p,c] of [[0,'#f98517'],[.31,'#ffcf41'],[.41,'#ea680b'],[.47,'#ff9c25'],[.67,'#ffe585'],[.92,'#ffb43d'],[1,'#b93211']])bg.addColorStop(p,c)
 g.fillStyle=bg;g.fillRect(0,0,1024,1024)
 g.translate(cx,cx)
 for(let i=0;i<96;i++){
  g.save();g.rotate(TAU*i/96)
  g.fillStyle=i%2?'#ffdb631a':'#cf4b0722'
  g.beginPath();g.moveTo(0,0);g.lineTo(514,0);g.lineTo(514,34);g.closePath();g.fill()
  g.fillStyle=i%6?'#fff8bd55':'#972f1481';g.fillRect(0,0,512,i%6?1.825:4.459)
  if(i%6===0){
   g.strokeStyle='#b54814';g.lineWidth=4
   g.beginPath();g.moveTo(91,0);g.quadraticCurveTo(113,32,183,30);g.quadraticCurveTo(162,3,132,0);g.stroke()
  }
  g.restore()
 }
 for(let j=0;j<28023;j++){
  let x=(R()-.5)*1024,y=(R()-.5)*1024
  g.fillStyle=R()<.5?'#f96d1b40':'#ffeea553'
  g.fillRect(x,y,.5+1.4*R(),.44+4.9*R())
 }
 for(let r of [185,199,202,212,466,475,479,488]){
  g.lineWidth=r%2?6:2.1;g.strokeStyle=r%2?'#b5390e':'#ffec91'
  g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()
 }
 return texture(g.canvas,false,8)
}
function screen(o,base,aim,scale,mat,film){
 const frame=new T.Group()
 frame.rotation.y=aim;frame.position.copy(base);frame.scale.setScalar(scale)
 o.scene.add(frame)
 const wall=mesh(frame,new T.CircleGeometry(9.532,72),mat,0,14.982,5.073)
 const sun=surface(frame,film,156,5,(u,v)=>{
  // 把剪影印在两圈竹篾之间。马蹄向轴心，灯转一周能看见两遍四种步态。
  const z=TAU*u,R=3.592+v*5.771
  return [R*sin(z),14.982+R*cos(z),5.205]
 },true,(u,v)=>[u*2,v])
 wall.renderOrder=-1
 sun.renderOrder=1
}

function reel(b){
 // 两侧是分开的八面纱罩。装浮挑檐、桁木连杆，八道遮片掩住换面接缝。
 for(let [r,y,h,c,self] of [[9.742,-12,12.911,rock,9.521],[9.94,.886,.633,stoneLip,9.907],[9.189,1.479,.84,teal,8.561],[8.876,2.281,.61,rim,7.948],[8.721,2.802,2.292,lacquer,8.572],[9.273,5.075,.688,teal,9.671],[9.831,5.68,.284,gold,9.774],[8.54,5.94,.749,red,8.41],[8.469,17.71,.395,gold,8.579],[9.821,18.058,.649,teal,9.224],[8.984,18.566,.924,red,8.767]]){
  b.pole(0,0,y,h,r,c,self,8,y<2?skin.brick:skin.wood)
 }
 const v=(i,r,y)=>[r*cos(i*PI/4),y,r*sin(i*PI/4)]
 for(let i=0;i<8;i++){
  let x=8.326*cos(i*PI/4),z=8.326*sin(i*PI/4)
  post(b,x,z,5.931,18.464,.267,red,1)
  for(let h of [6.8,17.546]){
   beam(b,v(i,8.361,h),v(i+1,8.361,h),.142,rim)
   beam(b,v(i,8.362,h+.255),v(i+1,8.362,h+.255),.084,wood)
  }
  for(let k of [-1,1]){
   beam(b,v(i,8.327,15.691),v(i+k*.247,7.967,17.582),.174,lacquer,.118,5)
   beam(b,v(i,8.327,8.42),v(i+k*.247,7.967,6.96),.145,red,.182,5)
  }
  for(let j=0;j<3;j++){
   const u=(i+j/3-.24)*PI/4
   lantern(b,9.162*cos(u),16.777,9.162*sin(u),1.779,j*2+i)
  }
  lantern(b,8.61*cos(i*PI/4),3.678,8.61*sin(i*PI/4),1.49,i)
  for(let r=0;r<=1;r++){
   const at=(q,u)=>v(i+q,(r?7.2:11.755)*(1-.78*u),18.855+r*4.172+(r?3.283:4.806)*(.283*(1-u)**4+.253*u+.75*u*u))
   const path=[]
   for(let h=0;h<8;h++){
    let a=h/8,m=(h+1)/8
    b.quad(at(0,a),at(1,a),at(1,m),at(0,m),r?celadon:roof,.71+.26*sin(a))
    path.push(at(0,a))
   }
   path.push(at(0,1))
   chain(b,path,rim,.143,5)
   beam(b,at(0,0),at(1,0),.163,teal)
   if(!r){
    windBell(b,...at(0,0),1.471,teal)
    beam(b,v(i,8.276,18.053),at(0,0),.274,red)
   }
  }
 }
 b.pole(0,0,23.06,1.187,5.545,teal,5.339,8)
 b.pole(0,0,26.26,.437,1.648,red,1.17,8)
 jewel(b,0,27.417,0,.875,.974,.875,sun)
 b.pole(0,0,28,1.879,.236,rim,.028,8)
}
function flank(o,s,x,eye,size,base,stills,march){
 const p=o.t.sample(s,x),q=o.t.sample(eye)
 p.y=.321
 const aim=atan2(q.x-p.x,q.z-p.z)
 o.at(buildPart(o,'lampReel',reel,o.wood,318),p,aim,size,size,size)
 const f=new T.Group()
 f.position.copy(p);f.rotation.y=aim;f.scale.setScalar(size)
 o.scene.add(f)
 const body=(m,r,dy,lo,hi,uScale)=>{
  const g=surface(f,m,72,8,(u,v)=>[r*sin(TAU*u),lo+(hi-lo)*v+dy,r*cos(TAU*u)],false,(u,v)=>[u*uScale,v])
  return g
 }
 body(base,7.14,0,6.441,18.24,2)
 const line=body(stills,7.206,0,7.132,17.476,1)
 line.renderOrder=1
 const arm=body(march,7.188,0,6.69,8.032,4)
 arm.renderOrder=0
 return line
}
function linen(){
 let g=canvas(512),R=rng(77372)
 let c=g.createLinearGradient(0,0,0,512)
 for(let [u,h] of [[0,'#9d170b'],[.14,'#ec5409'],[.29,'#ffb130'],[.58,'#fff2a8'],[.826,'#ff9721'],[1,'#bb2107']])c.addColorStop(u,h)
 g.fillStyle=c;g.fillRect(0,0,512,512)
 g.fillStyle='#ff711824'
 for(let i=0;i<12177;i++)g.fillRect(R()*512,R()*512,R()*2.61,.414+R()*2.381)
 for(let j=0;j<21;j++){
  g.fillStyle='#c6541751'
  g.fillRect(512*j/21,0,4.81,512)
  g.fillStyle='#ffdf8a88'
  g.fillRect(512*j/21+4,0,1.572,512)
 }
 return texture(g.canvas,true,8)
}
function embroider(){
 const g=canvas(512,142)
 for(let j=0;j<2;j++){
  const x=113+j*256
  pen(g,[[x-138,38,1],[x-68,80,16],[x+4,109,11],[x+126,43,2]],'#ab2e16',518+j,7,.92)
  pen(g,[[x-138,45,1],[x-63,88,6],[x+4,115,6],[x+129,52,2]],'#ffdf6e',381+j,7,.95)
  for(let i=-2;i<=2;i++){
   spot(g,x+27*i,61-4*i*i,26-4*abs(i),'#ffeb8c',PI/2-.499*i,.412)
  }
 }
 return texture(g.canvas,true,8)
}
function stage(o,at,x,eye,scale){
 const p=o.t.sample(at,x),q=o.t.sample(eye,1.936)
 p.y=.32
 const yaw=atan2(q.x-p.x,q.z-p.z)
 o.at(buildPart(o,'lampHill',dais,o.wood,398),p,yaw,scale,scale,scale)
 o.at(buildPart(o,'lampWheel',wheel,o.wood,384),p,yaw,scale,scale,scale)
 return {p,yaw}
}
export function hill(o){
 const film=papercut()
 const mat=basic('#fff',{map:paperSurface(),side:T.DoubleSide})
 const lamp=basic('#ffffff',{map:film,transparent:true,alphaTest:.191,side:T.DoubleSide,depthWrite:false})
 const strip=basic('#fff',{side:T.DoubleSide,map:linen()})
 const edge=basic('#fff',{transparent:true,side:T.DoubleSide,map:embroider(),depthWrite:false})
 const left=flank(o,1944,37,1878,1.14,strip,lamp,edge)
 const right=flank(o,2123,47,2055,1.055,strip,lamp,edge)
 const size=1.187
 const {p,yaw}=stage(o,2047,46,1991,size)
 screen(o,p,yaw,size,mat,lamp)
 return (r,s,fx)=>{
  if(s<1448||s>2498)return
  const b=r.me.roadArt?.lamp
  const tail=b?.maxTail||0
  let wheel=smooth(tail,0,17)
  const u=b?.ride?1-smooth(r.t-b.ride,.39,4.651):1
  film.offset.x=(r.t*.099+.324*tail/11+(b?.done?.38*smooth(r.t-b.done,0,1.528):0))%1
  left.rotation.y=-.239*r.t-wheel*1.62
  right.rotation.y=.316*r.t+wheel*.9
  edge.map.offset.x=(r.t*.178+wheel*.486)%1
  strip.color.setRGB(.98+wheel*.14,.81+wheel*.279,.87+wheel*.08)
  mat.color.setRGB(.91+.42*u*wheel,.764+.388*u*wheel,.763+.331*u*wheel)
 }
}
