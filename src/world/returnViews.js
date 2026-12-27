// 外弯对景。每一处单独决定朝向、留白和观看距离。视觉动势只发生在隔墙和车道外。
// 用进弯切线建局部坐标，正 z 为来路，负 z 为山头。
import {buildPart} from './movingPart.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,jewel,chain,carved} from './toolkit.js'
import {terraceEnds} from './terraceEnds.js'
import {bankFlock} from './egrets.js'
const {PI,sin,cos,min,max}=Math
const both=[-1,1],tile='#26383a',slate='#465350',plaster='#ece5c9',cedar='#5f4132',brown='#78513a',ochre='#b27e43'
const brass='#d0a35a',paper='#ffe2a5',red='#9f3527',deep='#3d2825',snow='#c6d8dd',jade='#376b64',black='#262929'
function lamp(b,x,y,z,m,pigment=red){
 b.pole(x,z,y+1.191*m,.49*m,.028*m,brass)
 for(let [pos,h,r,e,c]of [[0,.16,.16,.22,brass],[.15,.24,.22,.456,pigment],[.39,.54,.456,.456,pigment],[.93,.21,.456,.22,pigment],[1.14,.12,.22,.183,brass]])
  b.pole(x,z,y+pos*m,h*m,r*m,c,e*m,10,c===pigment?skin.lamp:0)
 for(let i=0;i<10;i++){
  const a=i*PI*.2
  const pt=(f,g)=>[x+cos(a)*g*m,y+f*m,z+sin(a)*g*m]
  chain(b,[pt(.16,.232),pt(.39,.464),pt(.93,.464),pt(1.142,.223)],brass,.011*m,4)
 }
 b.pole(x,z,y-.417*m,.463*m,.069*m,red,.022*m,6)
}
// 雪道山口置一架双面皮鼓。正看为铜钉、兽面纹与朱漆横梁，侧面可辨木胎的鼓腹。
function passDrum(b){
 const iron='#374150',bark='#673329',steel='#587386'
 b.clad(skin.brick,0,-29,0,12.3,29.27,7.64,iron,1,.864)
 b.clad(skin.wall,0,.113,0,11.921,.976,7.183,steel)
 b.prism(0,1.084,0,12.17,.169,7.519,snow)
 for(const k of both){
  const x=k*4.096
  b.pole(x,0,1.07,11.01,.398,bark,.329,12,skin.wood)
  b.pole(x,0,1.117,.699,.673,iron,.502,8)
  for(const y of [1.85,2.12,3.13,9.68,10.18])b.pole(x,0,y,.141,.439,brass,.446,12)
  for(const s of both)beam(b,[x,1.442,2.691*s],[x,5.031,0],.193,bark,.159,8,skin.wood)
  beam(b,[x,6.061,0],[x*.72,6.061,0],.212,brass)
  lamp(b,5.11*k,7.734,.12,1.244,'#f6ae58')
 }
 for(const y of [2.773,9.877,10.418])b.clad(skin.wood,0,y,0,12.661,.388,.479,bark)
 b.roof(0,10.77,0,14.32,6.261,2.527,steel,snow,true,.648)
 const pt=(a,r,z)=>[r*cos(a),6.252+r*sin(a),z],n=36
 for(let i=0;i<n;i++){
  let u=i*PI*2/n,v=(i+1)*PI*2/n
  for(let k of both){
   for(let [d,f,r,R,c] of [[0,1.378,3.234,3.072,bark],[1.378,1.522,3.072,3.031,brass],[1.522,1.554,3.031,2.819,deep],[1.554,1.607,2.819,2.504,red],[1.607,1.636,2.504,0,paper]]){
    b.quad(pt(u,r,k*d),pt(v,r,k*d),pt(v,R,k*f),pt(u,R,k*f),c,.925+.093*cos(u),c===bark?skin.wood:0)
   }
   jewel(b,...pt(u,2.684,k*1.615),.074,.074,.047,brass,6,3)
   if(i%3===0){
    let f=[pt(u,1.491,1.647),pt(u+.275,2.499,1.65),pt(u+.328,1.781,1.655),pt(u+.581,1.743,1.647)]
    b.quad(...f,red)
   }
  }
 }
 for(let k of both){
  const list=[]
  for(let i=0;i<=19;i++){
   const t=i/19,a=k*PI/2+t*1.77*PI
   list.push([k*.731+.973*(1-t*.835)*cos(a),6.303+.976*(1-t*.817)*sin(a),1.676,.031+.093*(1-t)])
  }
  carved(b,list,red,1,4)
 }
}
// 富春弯外的茶寮。通透的临江一面、后墙月洞、竹帘与晒匾都用实体构件。
function teaLoft(b){
 const edge='#596357',oat='#c9a56d',plum='#8d3e28'
 b.clad(skin.brick,0,-24.6,0,25.661,25.15,10.77,slate,1,.91)
 b.clad(skin.wall,0,.46,0,24.714,.731,10.58,plaster)
 for(let i=0;i<9;i++){
  const w=5.587+.337*i,y=.997-.289*i
  b.clad(skin.wall,0,y,w,5.35,.306,.361,i%2?slate:edge)
  for(let k of both)b.prism(k*2.781,y,w,.215,.64,.393,slate)
 }
 b.clad(skin.wood,0,1.051,0,24.091,.229,10.16,cedar)
 for(const side of both){
  b.clad(skin.plaster,6.52*side,1.228,-3.272,9.874,5.531,.392,plaster)
  b.clad(skin.plaster,10.862*side,1.228,0,.481,6.44,8.534,plaster)
  for(const z of [-2.86,2.86]){
   b.prism(10.877*side,7.646,z,.662,.421,3.173,tile)
   b.prism(10.877*side,7.616,z*.459,.77,1.31,2.337,plaster)
   b.prism(10.877*side,8.911,z*.459,.87,.297,2.527,tile)
  }
 }
 for(let j=0;j<32;j++){
  const p=(u,r)=>[cos(u)*r,3.631+sin(u)*r,-3.055],u=j*PI/16,v=(j+1)*PI/16
  b.quad(p(u,2.091),p(v,2.091),p(v,1.842),p(u,1.842),edge)
 }
 for(let j=-2;j<=2;j++){
  for(let k of both){
   const x=5.213*j,z=3.917*k
   b.pole(x,z,1.223,5.213,.147,cedar,.136,10,skin.wood)
   b.pole(x,z,1.221,.279,.232,slate,.179,8)
   beam(b,[x,5.263,z],[x+1.142,6.344,z],.128,brown)
   beam(b,[x,5.263,z],[x-1.143,6.344,z],.128,brown)
  }
  if(j===2)continue
  let x=j*5.213+2.606,drop=j===0?6:j===-1?11:19
  for(let i=0;i<drop;i++)b.prism(x,6.13-i*.112,3.865,4.409,.093,.056,i%4?oat:ochre)
  for(let k of both)b.prism(x+1.719*k,6.076-drop*.112,3.92,.052,drop*.112,.097,cedar)
  b.prism(x,6.019-drop*.112,3.92,4.52,.115,.143,cedar)
  lamp(b,x,3.897,4.549,.951,plum)
  b.clad(skin.wood,x,1.291,4.362,4.788,.991,.191,brown)
  b.clad(skin.rail,x,1.372,4.462,4.72,.841,.059,ochre)
  for(let m=0;m<3;m++){
   const X=x+(m-1)*1.173
   b.pole(X,2.449,2.187,.184,.449,ochre,.524,12)
   b.pole(X,2.449,2.367,.112,.464,'#728547',.241,12)
  }
 }
 b.clad(skin.wood,0,6.211,3.838,24.694,.407,.458,cedar)
 b.roof(0,6.481,0,27.291,12.36,3.441,tile,edge,true,.682)
}
// 石笋上的两株枫树从两条弯道看过去刚好一红一金。
function stoneSpur(b){
 for(let [x,z,w,h,d] of [[0,0,12,1.1,9],[-4,1.2,5,-.1,6],[3.1,-2,5,.4,5],[1.08,3.1,4.21,-.587,4.12]]){
  for(let j=0;j<8;j++){
   const u=j*PI/4,v=u+PI/4
   const p=(a,r,y)=>[x+w*.535*r*cos(a),h+y,z+d*.535*r*sin(a)]
   const lo=p(u,1,-1.224+.361*sin(j*1.3)),hi=p(v,1,-1.224+.361*sin((j+1)*1.3))
   b.quad(p(u,1.374,-69),lo,hi,p(v,1.374,-69),'#655952',.849+.171*cos(u),skin.rock)
   b.quad(lo,p(u,.864,0),p(v,.864,0),hi,'#aaa08b',.916+.178*sin(u),skin.rock)
   b.quad(p(u,.864,0),p(v,.864,0),p(0,0,.035),p(0,0,.035),'#878452')
  }
 }
}
export function returnViews(o){
 const {t,at,terrain,clear}=o
 let animation=null
 for(const a of t.hairpins){
  const hub=t.sample(a.base??a.s,a.side*a.axis)
  const yaw=-hub.heading
  const spot=(x,z,y=0,ground=false)=>{
   let v=local(hub,x,y,z)
   if(ground)v.y=max(v.y,terrain.at(v.x,v.z)-.208)
   return v
  }
  const draw=(name,model,p,az,scale)=>at(buildPart(o,name,model,o.wood,361),p,az,scale)
  if(a.rib)terraceEnds(o,a,spot,draw,yaw)
  if(a.key==='qi'){
   // 七星埂的谷仓依着等高线错落。折回时能看到高处的仓面，回程用最后一株黄栌找直道。
   for(const [x,z,m,h] of [[-39,-42,.968,2.4],[-19,-60,.906,3.8],[6,-62,1.137,4.3],[27,-55,.934,2.04],[45,-48,.821,1.64],[58,-30,1.11,1.13],[62,-8,.87,.579]]){
    const p=spot(x,z)
    if(!clear.rim(p,8.85*m))continue
    p.y=terrain.at(p.x,p.z)-.786+h
    at('timberHouse2',p,yaw-x*.013,m,m,m)
   }
  }
  if(a.key==='hua'||a.key==='qi'||a.key==='fen'){
   const garden=a.key==='hua',rice=a.key==='fen'
   const points=garden?[[-31,-48,1.52],[-16,-51,1.134],[-9,-48,.891],[8,-47,1.32],[14,-46,.823],[27,-45,1.218],[40,-35,1.266],[48,-9,1.402]]:
    rice?[[-26,-49,1.148],[-2,-57,1.34],[31,-43,.938],[48,-32,1.146]]:[[-31,-52,.921],[-6,-56,1.234],[20,-53,.804],[45,-32,1.017]]
   for(let [x,z,n] of points){
    const q=spot(x,z)
    q.y=terrain.at(q.x,q.z)-.387
    if(q.y<hub.y-5.733||!clear.rim(q,6.717*n))continue
    const kind=garden?'plum':rice?'cloudPine':'honeyMaple'
    at('tree_'+kind,q,yaw+x*.712,n,n*1.084,n)
   }
  }
  if(a.key==='gu'){
   draw('gateDrum',passDrum,spot(-9,-57,1,true),yaw+.168,1.13)
   for(let [x,z,sz] of [[-22,-64,1.73],[-29,-56,1.421],[8,-74,1.968],[17,-76,2.12]]){
    const p=spot(x,z);p.y=terrain.at(p.x,p.z)-.834
    if(clear.rim(p,sz*6.981+.87))at('tree_snowPine',p,yaw+x*.118,sz)
   }
  }
  if(a.key==='cha'){
   draw('teaGallery',teaLoft,spot(4,-65,1.82,true),yaw-.133,1.073)
   for(let [x,z,m] of [[21,-63,15.83],[31,-65,12.2],[-23,-61,14.12],[-30,-69,20]]){
    const p=spot(x,z);p.y=terrain.at(p.x,p.z)-1.2
    if(clear.rim(p,m*.62))at(x===21?'tree_plum':x<0?'tree_lotusWillow':'tree_cloudPine',p,yaw+x,.108*m,.128*m,.117*m)
   }
  }
  if(a.key==='lu')animation=bankFlock(o,a,hub)
  if(a.key==='song'||a.key==='song1'||a.key==='suo'){
   let maple=a.key==='song',cable=a.key==='suo'
   for(let [x,z,h,w] of (cable?[[29,-62,2.12,.861]]:maple?[[-7,-56,.71,1.419],[-27,-69,4.36,.762],[8,-64,1.07,.97]]:[[2,-61,1.89,1.399],[18,-64,-.412,.851],[-37,-54,.58,.715]])){
    let p=spot(x,z,h,true)
    if(!clear.rim(p,w*8.48))continue
    draw('autumnSpur',stoneSpur,p,yaw+.043*x,w)
    at(cable?'tree_cloudPine':maple?'tree_redMaple':'tree_honeyMaple',{...p,y:p.y+.797*w},yaw+.368*x,w*1.314,w*1.54,w*1.225)
   }
  }
 }
 return animation
}
