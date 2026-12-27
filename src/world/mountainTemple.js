import {PI,TAU,basic,texture,canvas} from '../util.js'
import * as T from 'three'
import {rng,clamp,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,jewel,carved,relief,ovalArc} from './toolkit.js'
import {local} from '../portals.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'

const lime='#efe1c5',red='#8e3020',cedar='#522c21',bark='#361e1a',verdigris='#275b53',pearl='#fbdda2',jade='#679174'
const brass='#d5954b',brown='#785437',ash='#725d53',stone='#988577',tile='#303032',lead='#504849'
const both=[-1,1]
function foundation(b,w,d,y=0,h=23){
 b.clad(skin.brick,0,y-h,0,w+1.361,h-.21,d+1.31,ash,.881,.912)
 b.clad(skin.wall,0,y-.686,0,w+.311,.524,d+.361,stone,.991)
 b.prism(0,y-.311,0,w+.599,.326,d+.53,'#b9a390')
 b.prism(0,y-.061,0,w+.17,.086,d+.186,ash)
}
function bracket(b,x,y,z,front=1){
 b.clad(skin.wood,x,y-.653,z,.61,.276,.651,red,1,1.324)
 for(let j=0;j<3;j++){
  const w=.764+.431*j,dy=y-.371+.197*j
  b.clad(skin.wood,x,dy,z+front*.134*j,w,.119,.367,j===2?red:verdigris)
  for(let k of both){
   b.prism(x+k*w*.417,dy+.116,z+front*.134*j,.177,.098,.247,j===1?red:brass,1,1.35)
  }
  b.prism(x,dy-.047,z+front*(.256+.163*j),.252,.121,.756+.241*j,j===1?jade:red)
 }
 beam(b,[x,y+.113,z],[x,y-.027,z+front*1.423],.123,cedar,.117,5,skin.wood)
}
function fins(b,w,d,h,y,ridge=.591,deep=false){
 b.roof(0,y,0,w,d,h,tile,lead,true,ridge)
 const n=w*ridge*.5
 b.prism(0,y+h+.077,0,n*2+.357,.267,.491,lead)
 b.prism(0,y+h+.317,0,n*2+.639,.095,.517,tile)
 if(n<.713)return
 for(let k of both){
  let cap=(x,v,a=0)=>[k*(n+x),y+h+v,a]
  carved(b,[cap(-.723,.204),cap(-.178,.421),cap(-.151,.697),cap(.186,.741),cap(.57,1.087)],tile,.139,5,4)
  jewel(b,k*(n-.051),y+h+.626,0,.313,.281,.236,lead)
  for(let side of both){
   // The hip carries a raised cap, a row of terminal tiles and a
   // small drop pendant. The cap follows the actual sweeping curve.
   const pt=v=>[k*mix(w*.5,n,v),y+h*(.32*(1-v)**1.7+.49*v+.51*v*v)+.066,side*d*.5*(1-v)]
   chain(b,Array.from({length:13},(_,i)=>pt(i/12)),lead,.114,6,skin.tile)
   for(let i=1;i<(deep?6:4);i++){
    let [x,yy,z]=pt(.056*i)
    b.pole(x,z,yy+.067,.286,.142,tile,.074,5)
    jewel(b,x,yy+.334,z,.078,.083,.093,ash,5,3)
   }
   let [x,h0,z]=pt(.018)
   b.pole(x,z,h0-.79,.691,.026,bark,.028,5)
   b.pole(x,z,h0-1.05,.321,.136,brass,.041,7)
   b.prism(x,h0-1.207,z,.078,.201,.074,red)
  }
 }
}
// Wooden gallery between the plastered core and the outer pillars.
function hall(b,y,bays,floor,ledge){
 const span=3.071,w=bays*span,d=7.814
 b.clad(skin.plaster,0,y,-.517,w-.123,3.863,d-2.973,lime)
 b.clad(skin.wood,0,y-.047,0,w+1.63,.211,d+1.151,cedar)
 for(let k of both){
  let z=k*d*.473
  for(let i=0;i<=bays;i++){
   const x=i*span-w*.5
   b.pole(x,z,y+.287,3.819,.175,red,.141,9,skin.wood)
   b.pole(x,z,y+.131,.303,.264,stone,.223,8)
   b.pole(x,z,y+.436,.043,.212,brass,.219,8)
   b.pole(x,z,y+3.108,.246,.171,verdigris,.171,8)
   bracket(b,x,y+3.895,z,k)
   if(i===bays)break
   const dx=x+span*.5
   b.clad(skin.lintel,dx,y+3.257,z,span-.117,.513,.223,verdigris,1.42)
   b.prism(dx,y+3.132,z,span,.14,.253,red)
   b.prism(dx,y+3.128,z,.716,.091,.276,brass)
   let v=k*(d-2.973)*.5-.517
   b.clad(skin.wood,dx,y+.162,v,2.948,2.959,.198,cedar)
   for(let n=-1;n<=1;n++){
    let cx=dx+n*.89
    b.clad(skin.lattice,cx,y+1.078,v+k*.094,.802,1.625,.119,ledge?pearl:'#eda956')
    b.clad(skin.screen,cx,y+.301,v+k*.091,.773,.697,.112,red)
    let z=v+k*.184
    b.prism(cx,y+2.742,z,.748,.073,.046,brass,.852)
   }
   if(floor&&i===Math.floor(bays*.5))continue
   b.clad(skin.rail,dx,y+.292,z,span-.029,.539,.116,red)
   b.prism(dx,y+.812,z,span,.094,.154,cedar)
  }
 }
 for(let k of both){
  b.clad(skin.wood,k*w*.503,y+.127,-.07,.257,3.73,.268,red)
  b.clad(skin.wood,k*w*.503,y+3.103,0,.271,.513,d,red)
  b.clad(skin.rail,k*w*.501,y+.323,2.706,.138,.498,1.791,red)
  for(let i=0;i<3;i++)b.prism(k*w*.49,y+3.63+i*.12,0,.745+i*.381,.14,d+.441+i*.329,i===1?brass:cedar)
 }
 b.prism(0,y+3.721,0,w+1.63,.411,d+.914,bark)
 if(floor){
  for(let k of both)b.lantern(k*2.217,y+2.47,3.991,'#df421b',.919)
  b.prism(0,y+3.17,3.989,2.907,.969,.182,bark)
  b.prism(0,y+3.226,4.071,2.813,.857,.061,'#213834')
 }
}
function bronzeBell(b,y){
 b.pole(0,0,y+2.916,1.324,.083,brass,.078,8)
 ovalArc(b,0,y+2.983,0,.236,.294,brass,.061,0,PI,14)
 const stamp=(j,t)=>{
  const levels=[[0,1.041],[.136,.962],[.381,.937],[.721,.883],[1.903,.783],[2.199,.744],[2.439,.62],[2.62,.247],[2.65,0]]
  let a=t*TAU,[h,r]=levels[j]
  return [r*Math.cos(a),y+h+(j<2?.057*Math.cos(a*8):0),r*Math.sin(a)]
 }
 for(let j=0;j<8;j++)for(let i=0;i<32;i++){
  let a=i/32,c=(i+1)/32
  b.quad(stamp(j,a),stamp(j,c),stamp(j+1,c),stamp(j+1,a),j===0||j===5?brass:j===3?'#775532':'#8e6c46',.83+.314*Math.sin(a*TAU))
 }
 for(let a of [0,.135,.284,.503,.76,1.812,2.044,2.176]){
  let r=1-.106*a+(a===0?.064:0)
  b.pole(0,0,y+a,.058,r,a===0||a===1.812?brass:brown,r-.007,20)
 }
 for(let j=0;j<14;j++){
  let a=TAU*j/14
  for(let n=0;n<3;n++){
   let r=.889-.034*n
   jewel(b,r*Math.cos(a),y+.973+.312*n,r*Math.sin(a),.089,.069,.077,brass,6,3)
  }
 }
}

export function mountainModels(make,p,id){
 if(id!==5)return
 for(let i=0;i<3;i++)make('summitHouse'+i,b=>{
  let wide=i===2,w=wide?5:3
  foundation(b,w*3.071+2.8,11.824)
  hall(b,0,w,true,false)
  fins(b,w*3.071+5.14,11.817,wide?3.264:2.717,4.104,.61,wide)
  if(i){
   hall(b,4.959,3,false,true)
   b.prism(0,5.671,0,10.332,2.85,6.13,cedar)
   fins(b,14.219,11.996,3.244,9.084,.38,true)
  }
 })
 make('bellCourt',b=>{
  foundation(b,7.251,7.224)
  bronzeBell(b,1.043)
  for(let k of both){
   for(let j of both){
    let x=k*2.624,z=j*2.624
    b.pole(x,z,.023,5.761,.244,red,.201,10,skin.wood)
    b.prism(x,.034,z,.831,.414,.831,stone,1,.769)
    b.pole(x,z,.465,.131,.283,brass,.323,8)
    for(let d=0;d<3;d++)b.pole(x,z,3.619+.22*d,.094,.23,d===1?red:brass,.23,8)
    bracket(b,x,4.827,z,j)
    b.prism(k*3,.772,0,.163,.171,6.118,red)
    b.clad(skin.rail,k*3,.227,0,.131,.559,5.936,cedar)
    b.prism(j*2.12,.782,k*3,1.857,.152,.199,cedar)
    for(let t of [1.3,2,2.93])b.prism(j*t,.032,k*3,.21,.946,.209,red)
    beam(b,[x,3.372,z],[x-k*1.169,4.432,z],.136,red,.105,5)
    beam(b,[x,3.583,z],[x,4.499,z-j*1.211],.123,cedar,.18,5)
   }
   b.clad(skin.lintel,0,4.27,2.614*k,5.266,.459,.243,verdigris,1.292)
   b.clad(skin.lintel,k*2.614,4.27,0,.311,.452,5.266,verdigris)
  }
  b.clad(skin.wood,0,4.674,0,6.773,.423,6.772,cedar)
  beam(b,[-2.47,4.437,0],[2.47,4.437,0],.239,bark,.261,8,skin.wood)
  beam(b,[1.347,2.007,2.33],[1.347,2.007,-.922],.174,cedar,.177,8,skin.wood)
  for(let z of [1.519,-.516])beam(b,[1.347,2.067,z],[1.347,4.76,z],.043,brown,.037,5)
  fins(b,9.096,9.096,3.224,5.13,.07)
  // A small octagonal crown over the lower eaves.
  b.pole(0,0,6.478,1.71,2.176,cedar,1.792,8,skin.lattice)
  for(let j=0;j<8;j++){
   let a=TAU*j/8
   b.pole(2*Math.sin(a),2*Math.cos(a),6.577,1.811,.137,red,.114,7,skin.wood)
  }
  fins(b,6.773,6.773,3.04,8.124,.041)
  for(let n=0;n<4;n++)b.pole(0,0,11.118+.211*n,.223,.367-.074*n,brass,.292-.082*n,9)
  jewel(b,0,12.043,0,.186,.255,.186,brass)
 })
 make('chillPavilion',b=>{
  foundation(b,6.115,6.115)
  for(let k of both)for(let side of both){
   b.prism(k*2.266,.03,side*2.266,.55,.311,.55,stone)
   b.pole(k*2.266,side*2.266,.281,3.51,.187,cedar,.151,8,skin.wood)
   b.prism(0,3.327,side*2.266,5.244,.347,.233,cedar)
   b.prism(k*2.266,3.327,0,.233,.347,5.244,cedar)
   beam(b,[k*2.266,2.384,side*2.266],[k*1.379,3.36,side*2.266],.086,red,.108,6,skin.wood)
   b.prism(k*2.361,.453,0,.379,.212,4.671,cedar)
   b.prism(k*2.358,.721,0,.161,.231,4.741,red)
  }
  for(let i=0;i<8;i++){
   let a=i*TAU/8
   b.pole(2.17*Math.sin(a),2.17*Math.cos(a),3.572,.42,.186,ash,.266,5)
  }
  fins(b,8.073,8.073,3.125,3.819,0)
  b.pole(0,0,6.83,.718,.313,lead,.071,8)
  jewel(b,0,7.61,0,.111,.182,.111,stone)
 })
 make('huizhouTile',b=>{
  b.clad(skin.brick,0,-12,0,8.012,12.673,.919,ash)
  b.clad(skin.plaster,0,.649,0,8.047,2.637,.676,lime)
  b.clad(skin.brick,0,3.165,0,8.235,.184,.937,lead)
  b.roof(0,3.362,0,8.361,1.141,.359,tile,lead,false,.961)
  for(let x of [-3.896,3.896]){
   b.clad(skin.wall,x,.157,0,.261,3.365,.736,'#b5a690')
   b.prism(x,3.459,0,.338,.29,1.07,lead)
  }
  for(let x of [-1.764,1.764]){
   b.prism(x,1.337,.34,1.397,1.119,.154,ash)
   b.clad(skin.lattice,x,1.397,.433,1.239,.997,.042,'#8c8a6f')
   b.prism(x,1.311,.422,1.536,.089,.302,stone)
  }
 })
 make('huizhouZhaobi',b=>{
  foundation(b,8.417,3.187,0,12)
  b.clad(skin.plaster,0,.024,0,8.268,4.177,.872,lime)
  b.clad(skin.brick,0,.12,0,8.427,.837,1.143,ash)
  b.clad(skin.brick,0,3.989,0,8.511,.353,1.234,lead)
  b.roof(0,4.319,0,9.011,2.26,.816,tile,lead,false,.81)
  for(let k of both)b.prism(k*3.787,.166,0,.491,4.263,1.372,lead)
  b.prism(0,1.145,.487,5.861,2.537,.162,ash)
  b.clad(skin.screen,0,1.31,.596,5.51,2.214,.07,'#c6b78d')
 })
}

// Short flights stay level even when the road below is banked.
function approach(o,p,yaw,w,drop,length,id,sc){
 const {t,at,reserved}=o
 let n=Math.ceil(length/.389),dh=drop/n,run=length/n
 let height=Math.max(5,drop+2)
 let pt=(x,y,z)=>[p.x+Math.cos(yaw)*x+Math.sin(yaw)*z,p.y+y,p.z+Math.cos(yaw)*z-Math.sin(yaw)*x]
 let h=.843*sc,z0=0
 let steps=piece(o,'stoneStair'+id,b=>{
  for(let j=1;j<=n;j++){
   let z=run*(j-.5),v=-j*dh
   const step=(x,y,d)=>pt(x*w*.5,y,z+d*run*.5)
   b.quad(step(-1,v,1),step(-1,v,-1),step(1,v,-1),step(1,v,1),j%4?'#b6ab92':'#d1bf9c',.876+.047*(j%5))
   b.quad(step(-1,v,-1),step(-1,v+dh,-1),step(1,v+dh,-1),step(1,v,-1),stone,.731)
   for(let k of both)b.quad(step(k,v,-1),step(k,v,1),step(k,-height,1),step(k,-height,-1),ash,.876,skin.brick)
  }
  for(let k of both){
   let base=k*(w*.5+.131),last
   for(let i=0,m=Math.ceil(n/4);i<=m;i++){
    let z=length*(i/m),h=drop*i/m
    let top=pt(base,.811*sc-h,z),cap=pt(base,1.034*sc-h,z)
    let [x,y,Z]=pt(base,-.391-h,z)
    b.pole(x,Z,y,1.416*sc,.127*sc,stone,.104*sc,6,skin.wall)
    jewel(b,...cap,.136*sc,.162*sc,.136*sc,'#b8af9a',7,4)
    if(last)beam(b,last,top,.099*sc,stone,.11*sc,5,skin.wall)
    last=top
   }
   beam(b,pt(base,-.113,0),pt(base,-drop-.113,length),.221,ash,.211,4,skin.wall)
  }
 })
 if(steps)steps.reach=154
 for(let j=0;j<=length;j+=3.41){
  let [x,y,z]=pt(0,-drop*j/length,j)
  reserved.push({x,y,z,radius:w*.67+1.482})
 }
}
function lintel(pack,tag){
 const g=canvas(512,154)
 g.fillStyle='#17332e';g.fillRect(0,0,512,154)
 for(let i of [3.14,10.61]){
  g.lineWidth=i<9?4:1.36;g.strokeStyle='#c68b4e';g.strokeRect(i,i,512-i*2,154-i*2)
 }
 g.font='115px Brush,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fbd98c'
 for(let j=0;j<tag.length;j++)g.fillText(tag[j],256+(tag.length*.5-.5-j)*126,79)
 return pack.asset(new T.PlaneGeometry(2.79,.848),basic('#fff',{map:texture(g.canvas)}))
}

export function alcoves(o){
 const {t,at,terrain,pack,reserved,clear}=o
 const R=rng(1584)
 let seq=0,labels={}
 t.templeBells=[]
 function place(s,x,key,m=1,tag='',rise=null,yaw=0,stairs=false){
  let q=t.sample(s,x),a=t.sample(s),k=Math.sign(x),y=terrain.at(q.x,q.z)
  let hall=key.startsWith('summit'),bell=key==='bellCourt',pavilion=key==='chillPavilion'
  const wall=key==='huizhouTile'||key==='huizhouZhaobi'
  let z=m*(hall?6.112:bell?3.846:pavilion?3.278:1.114)
  const width=m*(hall?key==='summitHouse2'?10.771:7.425:bell?5.037:4.225)
  const turn=-q.heading-k*PI/2+yaw
  if(!clear.rim(q,Math.max(width,z)+.716))return
  q.y=rise!=null?a.y+rise:Math.max(a.y-1.57,y-.716)+.517
  at(key,q,turn,m)
  function relative(x,y,z){
   return {x:q.x+m*(Math.cos(turn)*x+Math.sin(turn)*z),y:q.y+y*m,z:q.z+m*(Math.cos(turn)*z-Math.sin(turn)*x)}
  }
  reserved.push({...q,radius:width+1.017})
  if(!wall){
   // Keep the building readable from the approaching side of the bend.
   let lookBack=hall?56:bell?33:23
   let cam=t.sample(s-lookBack,0,3.13)
   for(let a=.15;a<.972;a+=.101)reserved.push({x:mix(cam.x,q.x,a),y:mix(cam.y,q.y,a),z:mix(cam.z,q.z,a),radius:(.81+.17*a)*width})
  }
  if(bell)t.templeBells.push({s,side:k,x:q.x,z:q.z,y:q.y+1.52*m})
  if(tag){
   let item=labels[tag]||(labels[tag]=lintel(pack,tag))
   at(item,relative(0,3.661,4.118),turn,m)
  }
  if(stairs){
   const p=relative(0,0,z/m)
   let dist=Math.min(18.6,Math.abs(x)-edge(a,k)-z-2.93)
   let step=t.sample(s,k*(edge(a,k)+2.951))
   let drop=q.y-Math.max(step.y-.86,terrain.at(step.x,step.z)-.37)
   if(drop>.143&&dist>1.734)approach(o,p,turn,m*(hall?3.811:2.792),drop,dist,seq++,m)
  }
  if(hall||pavilion){
   let n=hall?3:2
   for(let i=0;i<n;i++){
    let p=relative((i%2?1:-1)*(1.464+R()*(hall?2.51:.442)),hall?.182:.025,(hall?4.911:1.726)+.64*R())
    at('resident'+Math.floor(R()*5),p,turn+(R()-.72)*1.118,1.061+.141*R())
   }
  }
  return q
 }
 place(88,23.8,'bellCourt',1.14,'',3.77,.166,true)
 place(109,45.8,'summitHouse2',1.246,'松云寺',15.63,.109,false)
 place(126,26,'summitHouse0',1.081,'入山门',3.043,.064,true)
 place(152,33.7,'summitHouse1',1.256,'听松阁',7.834,-.046,true)
 for(let i=0;i<13;i++){
  const s=53+8.016*i
  if(s>74&&s<102||s>113&&s<135||s>139)continue
  place(s,15.126,'huizhouTile',1,'',.293)
 }
 place(179,17.9,'huizhouZhaobi',1.018,'',.19,.51)
 place(183,-22.3,'chillPavilion',1.14,'',1.59,-.14,true)
 place(711,25.427,'chillPavilion',1.133,'',6.154,.193,true)
 place(1824,32.3,'summitHouse0',1.28,'云谷亭',8.392,.157,true)
 place(2226,-24.113,'chillPavilion',1.112,'',5.93,-.28,true)
 place(2692,-23.26,'huizhouZhaobi',1.266,'',5.144,-.31,true)
 place(4568,24.427,'chillPavilion',1.162,'',1.876,.053,true)
 place(4645,26.42,'summitHouse0',1.164,'望莲台',3.475,.091,true)
 place(4671,31.66,'summitHouse2',1.515,'玉屏楼',6.739,.21,true)
 place(4694,24.7,'summitHouse0',1.045,'松海堂',6.039,.043,true)
 place(4714,32.781,'summitHouse1',1.036,'枫林阁',15.729,.24,false)
 place(4740,24.333,'bellCourt',1.314,'',10.439,.145,true)
 place(4800,20.241,'huizhouZhaobi',1.33,'',5.606,.27,true)
 place(5240,-25.82,'chillPavilion',1.128,'',.917,-.316,true)
 place(5752,-23.388,'chillPavilion',1.22,'',9.661,-.138,true)
 place(7449,-18.674,'huizhouZhaobi',1.14,'',4.184,-.471,true)
 place(7606,21.45,'bellCourt',1.369,'',2.365,.671,true)
 place(7645,23.871,'summitHouse1',1.177,'听泉楼',1.64,.512,true)
 place(7678,-20.91,'summitHouse0',1.026,'松谷庵',6.826,-.453,true)
 place(7812,-21.42,'chillPavilion',.886,'',1.525,-.161,true)
 place(7923,24.903,'chillPavilion',1.247,'',10.375,.219,true)
 for(let j=0;j<4;j++)place(9411+j*8.433,17.971,'huizhouTile',1.062,'',3.536,.031)
 place(9456,25.749,'summitHouse0',1.027,'归云堂',12.796,.146,true)
 place(9490,19.557,'huizhouZhaobi',1.104,'',4.358,.324,true)
 place(9561,36.287,'summitHouse1',1.476,'丹枫庵',9.568,.135,true)
 place(9613,22.746,'chillPavilion',1.194,'',6.234,.323,true)
}
