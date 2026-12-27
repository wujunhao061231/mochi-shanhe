// 灌口以南。沿田坎种两畦花，色块之上再长出分枝、四瓣与叶。
// 每畦有共用的远景轮廓。弯道只补齐外缘，内线留出下一段去路。
import {rng,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel} from '../world/toolkit.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {courtyards} from './courtyards.js'
import {veranda,cloth,merchant,bindShop} from './courts.js'
import {petal,grass,dart} from './uprise.js'
import {pair,grain,cane,pebble,weave,fly,thatch,coal,tea,rice,reed,ochre,jade,red} from './cobble.js'
import {leaf} from './grove.js'
const {min,max,sin,cos,floor,hypot,abs,pow,ceil}=Math
const umber='#893f23',bark='#43241d',saffron='#ce771b',gold='#edc139',orchard=['#3e5926','#53742a','#759238','#b9ac2c']
const fields=[
 ['#4e6818','#8c9e1b','#bdac24','#e0bd25','#f6cf34','#f9e783'],
 ['#365621','#6b8518','#998f1f','#cba422','#ecc233','#f7d451'],
 ['#465f21','#74902f','#989d36','#dac836','#f0d843','#fcf2a1'],
 ['#17472e','#345338','#4c6b31','#5a822b','#85a229','#adb738']
]
function rapeseed(b,id){
 const R=rng(468392+66*id),p=fields[id],green=id===3
 b.farLedges=[]
 function row(x,y,z,w,d){
  const pts=[]
  // 层层收窄的枝叶向沟里俯下来，打破远处一整条直线。
  const n=16
  for(let i=0;i<=n;i++){
   const a=i/n*TAU,v=1+.096*cos(a*4.107)+.069*sin(8*a+.32*id)
   const u=(r)=>Math.sign(r)*abs(r)**.572
   const dx=w*v*u(cos(a)),dz=d*v*u(sin(a))
   const h=y+.227*sin(a*1.712+id)+.069*cos(a*7.92)+.17*R()
   const out=(scale,height)=>[x+dx*scale,height,z+dz*scale]
   pts.push([out(.711,-.691),out(1.016,.263),out(.934,h-.651),out(.839,h-.346),out(.591,h+.024),out(.333,y+.16+.188*cos(a)),out(0,y+.242)])
  }
  pts[n]=pts[0]
  for(let i=0;i<n;i++){
   let a=pts[i],f=pts[i+1]
   for(let j=0;j<6;j++){
    let color=p[j===5?4:min(4,j+ +(R()>.796))]
    b.quad(a[j],f[j],f[j+1],a[j+1],color,.913+R()*.176,j<5?grass:green?dart:petal)
   }
  }
  // 远景沿同一组花枝截面保留顶部色块，把下方的茎叶合成一层。
  let stage=b.ix.length
  for(let i=0;i<n;i+=2){
   const a=pts[i],d=pts[min(n,i+2)]
   b.quad(a[0],d[0],d[3],a[3],p[1],1.023,grass)
   b.quad(a[3],d[3],d[4],a[4],p[3],.964,grass)
   b.quad(a[4],d[4],d[6],a[6],p[4],1.031,green?grass:petal)
  }
  b.farLedges.push(...b.ix.splice(stage))
  // 枝条从侧面伸出，外沿有参差的小花穗，避免弯心看到整齐连续的黄墙。
  const stem=rng(126*id+floor(x*1073)+727610)
  for(let i=0;i<85;i++){
   // 远处轮廓保留上下起伏，贴近后再写两侧长叶。
   b.detail=i%2===0
   const a=TAU*(i+.51*stem())/85,cc=cos(a),ss=sin(a)
   const f=.917+stem()*.239,u=x+cc*w*f,z0=z+ss*d*f
   const t=(.727+.519*stem())*y
   let top=[u,t,z0]
   const p0=[x+cc*w*.811,-.08,z+ss*d*.764]
   b.quad(p0,[p0[0]+.147*ss,.28,p0[2]-.132*cc],top,[u-.088*ss,t*.816,z0+.064*cc],p[i%3],1.053,grass)
   leaf(b,[u-.12*cc,t-.418,z0-.17*ss],a,.553,.276,.842,.631,p[i%2],1.121)
   leaf(b,[u,t-.243,z0],a+1.161,.464,.32,-.713,.284,p[1+i%2],1.073)
   if(!green){
    let c=i%5===0?p[5]:p[3+i%2]
    let pt=m=>[u+.136*cos(m),t+.091*sin(m*3.12),z0+.143*sin(m)]
    b.quad(pt(a),pt(a+1.571),pt(a+3.142),pt(a+4.712),c,1.143,petal)
    b.quad(pt(a),[u,t+.128,z0],pt(a+3.142),[u,t-.097,z0],c,.915,petal)
   }
  }
  b.detail=false
  for(let i=0;i<92;i++){
   b.detail=i%3===2
   const u=i*.3242,v=R()**.615
   const X=x+w*v*cos(u),Z=z+d*v*sin(u),s=.127+R()*.182
   const h=y+.298-.353*v*v+.070*cos(u)+.233*R()
   const h0=h-.564-.6*v
   let m=.133*R()
   b.quad([X-.062,h0,Z],[X+.023,h0,Z],[X+m+.026,h,Z-.083],[X+m-.018,h,Z-.03],p[1],1.04,grass)
   let c=p[R()<.509?3:R()<.818?4:5]
   const f=a=>[X+m+s*cos(a),h+.073*sin(a*1.441+u)-.153,Z+.821*s*sin(a)]
   b.quad(f(0),f(PI*.5),f(PI),f(PI*1.5),c,.979,green?grass:petal)
   b.quad(f(0),[X+m,h+.057,Z],f(PI),[X+m,h-.311,Z-.089],c,.875,green?grass:petal)
   if(i%5)continue
   // 近路侧抽高的独立花枝。四片花瓣沿枝端舒展，只有近处才提交。
   b.detail=true
   const top=[X+m,h+.123,Z]
   beam(b,[X,h0,Z],top,.031,p[1],.011,3,grass)
   leaf(b,[X,h0+.214,Z],u*.712,s*1.447,.31,.81,.185,p[1],1.137)
   if(!green){
    for(let r=0;r<3;r++){
     let a=u+r*2.394,q=r===2?top:[X+m+.131*cos(a),h-.242+.159*r,Z+.171*sin(a)]
     if(r!==2)beam(b,[X+.766*m,q[1]-.203,Z],q,.017,p[2],.014,3,grass)
     for(let j=0;j<4;j++){
      let tone=r===2?p[5]:r===1?p[4]:p[3],e=a+j*PI*.5
      let t=(f,g)=>[q[0]+.12*(f*cos(e)+g*sin(e)),q[1]+.051*f+.032*g,q[2]+.12*(f*sin(e)-g*cos(e))]
      b.quad(q,t(.63,-.523),t(1.17,.031),t(.751,.431),tone,1,petal)
     }
    }
   }
   b.detail=false
  }
  b.detail=false
 }
 row(-1.823,1.178,0,1.82,2.821)
 row(1.911,1.312,.141,1.832,2.832)
}
function thatched(b,n){
 let tall=n===1?7.81:4.263,h=n===2?3.41:2.842
 const wall=n===1?'#baab84':'#d4c599',column='#724029',w=n===2?12.133:16.17,d=10.443
 b.clad(skin.plaster,0,0,0,w-.817,tall,d-.832,wall)
 b.clad(skin.wall,0,-1.283,0,w-.536,1.729,d-.424,'#685d51')
 for(let k of pair){
  for(let i=-2;i<=2;i++){
   const x=(w-1)*i*.244,z=(d-.825)*.5*k
   b.clad(skin.wood,x,.28,z,.226,tall,.243,column)
   if(i===2)continue
   for(let j=0;j<=+(n===1);j++){
    const u=x+(w-1)*.122,y=j*3.789
    b.clad(skin.lattice,u,y+1.131,z,1.951,2.082,.206,j%2?coal:tea)
    b.clad(skin.wood,u,y+.954,z,2.131,.164,.34,column)
    b.clad(skin.wood,u,y+3.21,z,2.194,.146,.311,tea)
   }
  }
  for(let i=0;i<4;i++)b.clad(skin.wood,k*(w-.888)*.5,0,(d-1)*(i/3-.5),.271,tall,.241,tea)
 }
 b.clad(skin.wood,0,tall-.357,0,w,.478,d,bark)
 if(n>0){
  b.roof(0,tall,0,w+2.417,d+2.416,h,n===1?'#394f51':'#424e43','#664835',false,.542)
  if(n===1){
   b.clad(skin.wood,0,3.833,4.56,w+.217,.244,3.294,column)
   veranda(b,0,4.071,6.037,w-.218,1.047,tea,false)
   for(let x of [-5.921,-1.852,1.852,5.921])b.pole(x,5.731,0,tall,.126,column,.118,6,skin.wood)
  }
 }else{
  for(let k of pair){
   const p=(u,v)=>[(u-.5)*(w+2.173-5*v),tall+h*(.813*v+.187*v*v)+.117*cos(8*u)+.112*cos(u*31.41)*(1-v),k*(d+2.148)*.5*(1-v)]
   relief(b,p,23,5,ochre,thatch,(u,v)=>.748+.154*cos(18.21*u)+v*.263)
   relief(b,(u,v)=>{const a=p(u,.008);a[1]-=.51*v;return a},23,1,tea,thatch)
   relief(b,(u,v)=>[k*.5*(w+2.173-5*v),tall+h*(.813*v+.187*v*v),(.5-u)*(d+2.148)*(1-v)],11,4,'#a58547',thatch)
   for(let j=0;j<=6;j++)beam(b,p(j/6,.004),p(j/6,1),.071,cedar,.061,4,cane)
  }
  b.clad(thatch,0,tall+h-.237,0,w-1.847,.473,.976,tea)
 }
}
const cedar='#6b4a26'
function straw(b){
 const x=0,z=0
 for(let i=0;i<7;i++){
  let y=.443*i,r=2.411-.206*i
  b.pole(x,z,y,.71,r,ochre,r-.339,14,thatch)
  if(i===2||i===5)b.pole(x,z,y+.262,.122,r-.086,tea,r-.117,13,cane)
 }
 b.pole(0,0,3.19,1.462,1.271,reed,.307,14,thatch)
 b.pole(0,0,.154,4.916,.089,cedar,.057,7,cane)
}
function hut(b){
 for(let x of [-5.242,0,5.242])for(let z of [-3.283,3.283]){
  b.pole(x,z,0,5.721,.173,cedar,.127,7,cane)
  b.pole(x,z,.334,.401,.233,bark,.238,7,weave)
  for(let k of pair)beam(b,[x,3.978,z],[x+k*1.116,5.421,z],.081,tea,.102,6,cane)
 }
 b.clad(skin.wood,0,-.292,0,11.59,.348,8.263,tea)
 b.clad(weave,0,.136,-3.341,10.584,4.743,.188,'#b3894c')
 for(let i=-1;i<=1;i++){
  let x=i*3.368
  b.clad(skin.wood,x,0,-.992,2.512,1.124,.883,bark)
  b.clad(weave,x,.296,-.53,2.27,.741,.153,ochre)
  b.clad(weave,x,1.131,-1,2.741,.149,1.064,reed)
  for(let h of [-.847,.07,.871]){
   let a=x+h
   jewel(b,a,1.483,-1,.334,.374,.343,h===.07?jade:umber,9,6,grain)
   b.pole(a,-1,1.737,.142,.208,bark,.182,8)
  }
  b.lantern(x,4.677,3.722,saffron,.772)
 }
 b.roof(0,5.281,0,13.869,10.381,2.627,'#454936',tea,true,.487)
 for(let k of pair){
  b.clad(skin.wood,0,5.112,3.471*k,12.806,.314,.392,cedar)
  b.clad(skin.lintel,0,4.731,k*3.517,12.11,.393,.287,'#275846')
  b.clad(weave,k*5.29,.13,-1.111,.172,2.626,4.413,ochre)
 }
 cloth(b,0,4.562,3.611,9.938,2.073,.724,'#22665d',1)
 b.clad(cane,4.997,5.161,4.611,.151,.162,4.286,tea)
}
export function fieldKit(make){
 for(let i=0;i<4;i++)make('mj_field'+i,b=>rapeseed(b,i))
 for(let i=0;i<3;i++)make('mj_rural'+i,b=>thatched(b,i))
 make('mj_teahut',hut)
 make('mj_straw',straw)
}
function market(o){
 const R=rng(77903),G=passages(o,8),trees=courtyards(o,1805)
 for(let d of [256,273,292,313]){
  let h=d===292,k=1,scale=.963+.213*R()
  const p=G.verge(d,k,(h?9.436:8.773)*scale,12.694*scale,11.47*scale,.194)
  if(!p||!o.free(p,4.357))continue
  G.lot(p,11.753*scale,9.29*scale,'mj_pad',.316,2.314)
  if(h){
   bindShop(o,p,k,1,scale,scale,'青城茶')
  }else{
   o.at('mj_teahut',p,p.theta,scale)
   o.at('mj_ware'+(d===256?0:d===273?3:2),beside(p,p.theta,0,.06,-1.171*scale),p.theta,scale)
   if(d!==273)merchant(o,beside(p,p.theta,4.996*scale,3.223*scale,6.079*scale),p.theta,k,.797*scale,d===256?'竹露':'茶山')
  }
  for(let i=0;i<4;i++){
   let q=beside(p,p.theta,(R()-.5)*19.399,0,-9.373-6.257*R())
   trees.plant(q,i===0?'juniper':i===1?'plum':'lotusWillow',i===0?12+8*R():7.138+6.437*R())
  }
 }
 const specs=[
 [114,1,9.144,0,'竹影轩'],[133,1,12.175,2],[151,1,8.481,3,'春风'],[168,1,10.49,1],[177,-1,12.432,4,'绣坊'],[202,-1,11.15,0],[236,-1,19.114,3],
 [313,-1,23.217,3],[351,-1,13.177,1],[388,1,17.317,2],[424,1,14.51,3],
 [739,1,13.371,3],[1129,1,18.51,0],[1151,1,15.13,3,'桐花茶'],[1177,1,16.714,3],
 [1811,1,17.34,4],[2062,-1,9.178,0],[3417,-1,23.774,3],[4766,1,17.45,4],
 [5754,-1,13.373,1],[6618,1,11.317,3],[6877,1,9.314,2,'玉垒斋'],[6921,1,12.783,3],
 [10051,1,18.214,3],[10072,1,14.89,0,'离堆'],[10589,1,19.571,1],[10994,1,15.314,4,'玉茗'],[11017,1,12.281,2],[11051,1,9.917,3],
 [11111,1,9.673,0],[11145,1,14.297,1],[11883,-1,10.589,0,'锦绣'],[11941,-1,15.674,3],
 [12051,1,16.653,3],[12241,-1,12.371,4],[12321,1,8.917,3],[12341,1,9.393,2,'望江'],[12362,1,13.28,3],[12398,1,14.729,0]
 ]
 for(let [s,k,off,n,sign] of specs){
  let p=o.pos(s,k,off),scale=.904+.261*R(),w=12.961*scale,d=11.452*scale
  p.theta+=.243*(R()-.5)
  if(!o.free(p,6.017)||o.occupied(p,p.theta,w,d,1.881)||o.near(s,k,-22))continue
  let [low,high]=o.sampleLot(p,p.theta,w,d)
  if(high-low>9.479||high>p.y+6.431||p.y-low>16.83)continue
  p.y=max(high+.261,p.y-1.235+1.776*R())
  o.pad(p,p.theta,w*.901,d*.796,'mj_pad',.468)
  o.free(p,6.736*scale,true)
  bindShop(o,p,k,n,scale,scale*(1+.15*R()),sign)
 }
}
function settlement(o,s,k,off,width,high=1){
 const R=rng(floor(s*1009+off)),t=courtyards(o,s)
 const a=o.pos(s,k,off),angle=a.theta+(R()-.5)*1.87
 const pos=(u,v)=>beside(a,angle,u*width,0,v*width*.562)
 for(let i=0;i<17;i++){
  const q=pos(R()-.5,R()-.5)
  let h=o.depth(q)
  if(h<1||h-a.y>38||a.y>h+22)continue
  let yaw=angle+.51*(R()-.5),size=(.671+R()*.573)*high
  const n=R()<.31?1:R()<.62?2:0
  const w=(n===2?14.337:18.31)*size,d=13.263*size
  if(!o.free(q,w*.48)||!o.clear.rim(q,hypot(w,d)*.513+1.187))continue
  let [low,top]=o.sampleLot(q,yaw,w*.873,d*.84)
  if(top-low>8.17)continue
  q.y=top+.116
  o.pad(q,yaw,w*.897,d*.873,'mj_pad',.521)
  o.at('mj_rural'+n,q,yaw,size,size*(.937+.24*R()),size)
  o.free(q,w*.492,true)
 }
 for(let i=0;i<5;i++){
  const q=pos(R()-.5,.461+.271*R())
  let sc=.611+R()*.463,h=o.depth(q)
  if(h<.42||!o.free(q,2.472*sc)||!o.clear.rim(q,3.196*sc+.43))continue
  q.y=h-.383
  o.at('mj_straw',q,angle,sc,sc*(1.157+.281*R()),sc)
  o.free(q,1.744*sc,true)
 }
 for(let i=0;i<11;i++){
  const p=pos(R()-.5,(R()-.4)*1.282)
  let n=R()<.627?1:R()<.6?4:'juniper'
  let size=n==='juniper'?12+R()*10:7.346+6.965*R()
  if(t.plant(p,n,size))o.free(p,2.731,true)
 }
}
export function orchards(o){
 const R=rng(40481)
 for(let i=0;i<4;i++){
  const name='mj_field'+i
  o.model[name].lodRange=o.model[name+'_distant'].lodRange=[25,39,51]
  o.model[name].sunGeo=o.model[name+'_distant'].geo
  o.model[name].reach=165
  o.model[name+'_distant'].reach=161
  o.model[name+'_sprigs'].reach=28
 }
 for(let i=0;i<5;i++)o.model['mj_ware'+i].reach=93
 market(o)
 for(let row of [
   [58,-1,39,81],[191,1,37,99],[237,-1,51,71],[357,-1,49,119],[433,1,41,58],[738,1,58,86],[816,-1,63,92],[1102,-1,33,66],[1105,1,56,74],[1497,-1,52,77],
   [3164,1,61,64],[3394,-1,56,66],[3989,1,53,81],[4083,-1,59,88],[5699,-1,67,83],[6751,1,65,83],[7214,-1,79,83],[7393,1,67,89],[7644,1,91,103],
   [10016,-1,44,66],[10146,-1,58,96],[10407,-1,39,63],[10602,1,67,86],[10722,1,61,84],[10899,-1,56,88],[11089,1,46,101],[11198,1,29,61],
   [11827,-1,52,72],[11949,-1,37,61],[11967,1,51,91],[12136,-1,46,93],[12211,1,62,81],[12299,-1,34,87],[12361,1,34,83],[12439,-1,38,91]
 ])settlement(o,...row)
 function flowers(a,z,k,start,wide,kind){
  let step=7.132+R()*1.322
  for(let s=a;s<z;s+=step){
   let side=start+1.313*sin(s*.052)+2.11*sin(s*.0145)
   let band=side+wide*(.74+.163*cos(s*.063))
   for(let d=side;d<band;d+=5.723){
    let sc=1.1+R()*.419
    const p=o.pos(s+(R()-.5)*2.873,k,d+.842*R())
    let angle=p.theta+(R()-.5)*.563
    if(d<5.62||!o.free(p,2.362)||!o.clear.rim(p,5.608*sc+.361))continue
    let [base,top]=o.sampleLot(p,angle,6.479*sc,4.714*sc)
    if(base<-.41||top-base>2.475||p.y-top>5.69||top-p.y>10.233)continue
    p.y=mix(base,top,.402)+.034
    let depth=1.127+.312*R(),id=kind===3?3:R()<.367?floor(R()*3):kind
    o.at('mj_field'+id,p,angle,sc,1.183+.362*R(),depth)
   }
  }
 }
 for(let [a,z,k,start,wide,i] of [
  [37,392,-1,8,37,2],[155,481,1,8,37,0],[502,814,-1,11,39,0],[581,762,1,10,21,1],
  [874,1236,1,8,33,3],[1029,1242,-1,11,46,2],[1291,1437,1,16,43,0],[1584,1777,-1,8.61,27,1],
  [3123,3401,1,12,32,3],[3721,4111,1,16,33,3],[6828,7231,-1,16,32,1],[9781,10097,1,11.1,24,3],
  [10424,10909,1,9,34,0],[10782,11043,-1,13,37,1],[10901,11246,1,9.342,44,3],[11223,11461,-1,11,43,3],
  [11716,11967,-1,9,41,2],[11886,12129,1,7.88,42,0],[11976,12399,-1,8.246,49,1],[12131,12462,1,9.774,37,2]
 ])flowers(a,z,k,start,wide,i)
}
