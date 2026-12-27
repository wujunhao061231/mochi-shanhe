import {reserved,anchorage} from '../passage.js'
import {skin} from '../craft.js'
import {raisedBed} from './abutment.js'
import {PI,TAU} from '../util.js'
import {rng,mix,smooth} from '../data.js'
import {beam,relief,chain,jewel,ovalArc} from './toolkit.js'
import {story,vault} from '../gates.js'
import {foamUnderKeel} from './boats.js'
import {edge} from '../forks.js'
import {onRoad} from '../portals.js'

const pair=[-1,1],sin=Math.sin,cos=Math.cos
const iron='#392425',bronze='#b67639',elm='#643927',cedar='#995034',stone='#976c55',dark='#482523',green='#145656',rope='#bd8f46',pale='#efc08a'
const grey='#39323b',red='#af331e',orange='#ff852e',bright='#ffe4a4'
function twine(b,x,y,z,w,d,c=rope){
 b.clad(skin.cloth,x,y,z,w,w*.621,d,c)
 for(let k of pair)b.prism(x+k*w*.293,y-.016,z,.068,w*.681,d+.041,dark)
 b.prism(x,y+w*.31,z,w+.042,.048,d+.07,bronze)
}
function hoist(b){
 for(let k of pair){
  let x=k*2.16
  beam(b,[x,.02,-.618],[0,9.681,.232],.187,elm,.156,8,skin.wood)
  beam(b,[x,.14,-4.114],[0,8.714,.263],.143,cedar,.131,7,skin.wood)
  beam(b,[x,.46,-1],[0,10.071,4.623],.054,rope,.037,4)
 }
 beam(b,[0,-.292,-.531],[0,10.057,4.79],.227,elm,.182,8,skin.wood)
 beam(b,[0,9.716,.239],[0,10.193,4.884],.087,rope,.054,5)
 beam(b,[-.514,10.12,4.735],[.591,10.12,4.735],.22,bronze,.222,9)
 beam(b,[0,10.064,4.784],[0,6.916,4.784],.054,rope)
 for(let x of [-.726,.726])for(let z of [-.649,.649]){
  beam(b,[0,7.142,4.784],[x,5.16,4.784+z],.044,rope,.037,4)
 }
 twine(b,0,5.139,4.784,1.671,1.342,pale)
 b.clad(skin.wood,0,.17,-2.75,3.114,2.196,1.514,cedar)
 for(let j=0;j<2;j++)beam(b,[-2.311,2.22+j*.181,-2.838],[2.073,2.22+j*.181,-2.838],.183,elm,.183,8)
}
function dock(b,hoisting){
 b.prism(0,-.415,-.77,18.371,.441,9.886,elm)
 for(let j=-9;j<=9;j++)b.clad(skin.wood,j*.967,-.03,-.77,.942,.134,10.022,j%2?cedar:'#88482c')
 for(let n=-1;n<=1;n++)for(let k of pair){
  let x=8.467*n,z=k*3.97-1
  b.pole(x,z,-9,9.981,.237,elm,.223,7,skin.wood)
  b.pole(x,z,.711,.154,.28,rope,.278,7)
  for(let d of pair)beam(b,[x,-3.551,z],[x+d*2.162,-.31,z],.12,elm,.12,5)
 }
 for(let j=0;j<6;j++){
  let k=j%2?-1:1
  let x=(j<4?7:5.65)*k
  twine(b,x,.196+(j>3?0:j>1?1.087:0),1.829,1.553,1.562,j%2?pale:'#c28b4f')
 }
 if(hoisting)hoist(b)
 else{
  b.clad(skin.plaster,0,.157,-2.61,12.89,4.361,5.146,'#e0bb92')
  for(let i=-3;i<=3;i++){
   b.prism(i*2.12,.27,.045,.278,4.444,.347,dark)
   if(i===3)continue
   b.clad(skin.wood,i*2.13+1.052,.18,.032,1.881,3.96,.209,cedar)
   for(let h of [.79,2.19,3.718])b.prism(i*2.13+1.052,h,.174,1.914,.12,.071,dark)
  }
  b.roof(0,4.229,-2.664,16.313,8.286,2.463,grey,elm,false,.742)
  b.lantern(-3.13,3.38,1.11,orange,1.32)
 }
}
function barge(b){
 const hull=(u,t,k)=>{
  let bow=(Math.abs(2*u-1))**3
  return [(u-.5)*(17.58+4.02*t),-.691+1.876*t+1.441*t*bow,k*(1.344+.974*t)*(1-.524*bow)]
 }
 for(let k of pair){
  relief(b,(u,v)=>hull(u,v,k),14,4,(_u,v)=>v>.92?red:v>.59?cedar:dark,skin.wood,(u,v)=>.71+v*.46)
  chain(b,Array.from({length:17},(_,i)=>hull(i/16,1,k)),elm,.116)
  chain(b,Array.from({length:17},(_,i)=>hull(i/16,.682,k)),rope,.078)
 }
 relief(b,(u,v)=>hull(u,.854,v*2-1),9,3,elm,skin.wood)
 for(let k of [0,1])b.quad(hull(k,0,-1),hull(k,1,-1),hull(k,1,1),hull(k,0,1),dark)
 for(let j=0;j<7;j++)twine(b,1.45*(j%4)-1.94,j<4?1.168:2.17,0,1.448,3.12,j%3?rope:pale)
 const cover=(u,v)=>[-7.711+4.773*u,1.555+sin(PI*v)*2.39,cos(PI*v)*1.729]
 relief(b,cover,6,9,'#bf8c59',skin.sail)
 for(let j=0;j<5;j++)chain(b,Array.from({length:10},(_,i)=>cover(j/4,i/9)),dark,.074)
 let x=4.368
 b.pole(x,0,1.016,12.712,.171,elm,.091,6)
 const sail=(u,v)=>[x+(u-.67)*(7.34-1.27*v),2.677+9.767*v+.81*u,1.418*sin(u*PI)+.23*cos(v*PI*12)]
 relief(b,sail,7,12,'#ffcb82',skin.sail,(u,v)=>.83+.13*cos(v*PI*12)+.157*u)
 for(let i=0;i<=6;i++)chain(b,Array.from({length:8},(_,j)=>sail(j/7,i/6)),elm,.037)
 for(let k of pair){
  beam(b,[x,13.423,.04],[9.979*k,2.449,0],.036,rope,.026,4)
  b.lantern(-7.363,2.83,k*1.593,red,1.135)
 }
 b.quad([x,13.59,0],[x,12.69,0],[x-4.127,12.87,.081],[x-3.484,13.36,.157],red,1.09,skin.cloth)
}

function latticeArch(b){
 // Interlaced chord sets, with transverse keys at the crossing joints.
 const arch=[[ -18.1,-10.122],[-11.572,-4.734],[-5.661,-2.421],[0,-1.481],[5.661,-2.421],[11.572,-4.734],[18.1,-10.122]]
 const second=[[-18.36,-9.252],[-14.724,-5.691],[-7.893,-2.856],[0,-1.273],[7.893,-2.856],[14.724,-5.691],[18.36,-9.252]]
 for(let k of pair){
  for(let j=0;j<3;j++){
   let path=j%2?second:arch,x=k*(5.067-j*.924)
   chain(b,path.map(([z,y])=>[x,y,z]),j===0?red:elm,.352,6,skin.wood)
  }
  for(let i=-4;i<=4;i++){
   let z=i*3.782,y=-(2.11+5.407*(i/4)**2)
   b.prism(k*5.261,y,z,.284,-y-.833,.349,red)
   b.prism(k*5.653,-1.478,z,.291,.584,4.24,red)
   b.prism(k*5.14,-1.188,z,2.274,.334,.458,dark)
   b.prism(k*6.11,-1.149,z,.411,.277,.543,bronze)
  }
  for(let z of [-13.566,13.566]){
   for(let d of pair){
    beam(b,[k*5.453,-5.611,z],[k*5.43,-1.116,z+d*3.875],.145,elm,.123,5)
   }
  }
 }
 for(let [z,y] of arch)b.clad(skin.wood,0,y,z,11.317,.353,.497,elm)
}
function braided(b){
 for(let k of pair){
  let x=k*5.338
  for(let z of [-2.812,2.812]){
   b.prism(x,-1.333,z,.383,3.362,.414,red)
   b.prism(x,1.593,z,.425,.174,.489,rope)
   b.pole(x,z,2.032,.498,.25,bronze,.009,6)
  }
  for(let z of [-1.439,1.439]){
   for(let a of pair)beam(b,[x,.242,z-a*1.464],[x,1.478,z+a*1.464],.076,red,.076,5)
  }
  b.clad(skin.wood,x,1.424,0,.257,.165,5.752,red)
  b.prism(x,1.556,0,.263,.051,5.755,bronze)
 }
}
function tallDrum(b,p){
 b.prism(0,-17,-.167,17.51,20.227,15.91,stone,1,.87)
 b.clad(skin.rail,0,2.971,0,16.482,1.33,14.883,dark)
 for(let j=0;j<3;j++)story(b,p,0,3.271+j*6.184,0,13.474-j*1.88,12.32-j*1.205,5.668,'dusk',j===0)
 for(let k of pair){
  b.pole(k*2.72,9.34,3.874,6.526,.254,maroon,.21,7)
  b.prism(0,9.235,k*9.323,6.727,.511,.416,red)
  let center=k*8.536
  beam(b,[0,6.351,center-.738],[0,6.351,center+.738],2.26,maroon,2.26,18)
  beam(b,[0,6.351,center+.742*k],[0,6.351,center+.819*k],2.21,pale,.028,18)
  ovalArc(b,0,6.351,center+.898*k,2.031,2.031,dark,.107)
  ovalArc(b,0,6.351,center+.896*k,1.651,1.651,red,.055)
 }
 b.pole(0,0,24.644,3.461,.316,bronze,.041)
}
const maroon='#972821'
export function canalModels(make,p,id){
 if(id!==1)return
 make('barge',barge);make('rig',b=>dock(b,true));make('store',b=>dock(b,false))
 make('interlace',latticeArch);make('braided',braided);make('belfry',b=>tallDrum(b,p))
 make('rampart',b=>{
  b.clad(skin.brick,0,-7.437,0,16.873,16.49,6.381,'#8e735c',1,.941)
  b.prism(0,8.746,0,17,.381,6.81,'#755546')
  for(let n=-4;n<=4;n++)b.clad(skin.brick,n*1.927,9.14,2.341,1.137,1.286,1.347,'#a1866a')
  b.prism(0,8.411,2.631,17.031,.386,1.883,elm)
  b.prism(0,1.178,3.008,17.16,.291,.78,'#a38665')
  for(let i of [-1,1]){
   let x=i*5.394
   b.clad(skin.wall,x,.221,3.016,1.513,7.936,1.761,stone)
   b.prism(x,7.487,3.316,1.984,.765,2.331,'#b38d65')
   b.clad(skin.wood,x,7.281,4.343,.281,.231,3.941,elm)
   beam(b,[x,5.041,3.984],[x,7.286,5.441],.14,elm,.124)
   b.lantern(x,6.018,6.137,'#ff4e1a',1.913)
  }
  b.clad(skin.cloth,0,2.734,3.126,4.021,5.068,.147,maroon)
  for(let k of pair)b.prism(k*1.896,2.912,3.22,.106,4.746,.071,rope)
  for(let k of pair)for(let j of pair)beam(b,[0,5.24+1.386*k,3.245],[1.292*j,5.24,3.245],.083,bronze,.083,4)
  ovalArc(b,0,5.24,3.243,.804,.804,pale,.062,0,TAU,12)
 })
}

export function canal({t,at,terrain,clear,clock,pack,lights,stations}){
 if(t.id!==1)return
 const R=rng(45552),crowd=rng(57162)
 const f=t.forks[0],open=t.spans[0]
 const beamAt=(d,name,length=1,ratio=1)=>{
  let s=f.s+d/f.scale,p=t.sample(s,0,-.05,{},1)
  at(name,p,-p.heading,p.width/4.852,ratio,length,p.bank,p.pitch)
 }
 for(let d=41;d<f.len-22;d+=5.62){
  let s=f.s+d/f.scale
  if(s>open.s-6&&s<open.e+6)continue
  beamAt(d,'braided')
 }
 for(let d of [67.6,103.6,139.6,249.6,285.6,321.6,357.6,393.6]){
  beamAt(d,'interlace',1,d<142?.712:1)
 }
 const wakes=foamUnderKeel(pack,clock),occupied=[],channelOrigin=t.sample(anchorage)
 function pier(n,s,x,h,dir,k,lane=0){
  let p=t.sample(s,x,0,{},lane)
  p.y=h
  let w=(n==='barge'?11.73:n==='rig'||n==='store'?11.02:n==='belfry'?14.43:7.54)*k
  if(reserved(p,channelOrigin,w)||!clear.rim(p,w*1.071)||occupied.some(([a,b,d])=>(a-p.x)**2+(b-p.z)**2<(d+w)**2))return
  let yaw=-p.heading+dir,H=terrain.at(p.x,p.z)
  let boat=['barge','ferry','skiff'].includes(n)
  if(boat&&H>-2.1)return
  occupied.push([p.x,p.z,w])
  at(n,p,yaw,k,k,k)
  if(boat){
   let size=n==='barge'?9.581:5.41
   at(wakes,{...p,y:-1.967},yaw,k*size,1,k*size*.217)
  }
  if((n==='rig'||n==='store')&&crowd()>.248){
   const local=(x,y,z)=>({x:p.x+cos(yaw)*x*k+sin(yaw)*z*k,y:p.y+y*k,z:p.z-sin(yaw)*x*k+cos(yaw)*z*k})
   const side=n==='rig'?1:crowd()<.66?1:-1
   at(n==='rig'?'resident4':'resident5',local(side*2.415,.108,2.87),yaw-.47+crowd(),k*.933)
   if(crowd()<.477)at('resident0',local(-side*3.281,.108,3.08),yaw+.431,k*.965)
  }
  if(n==='rig'||n==='store'||n==='belfry')lights.push({...p,y:p.y+5.64})
 }
 for(let [s,k,a,lane=0] of [
  [117,1,1.47],[430,-1,1.27],[688,-1,1.432],[1028,-1,1.28],[1708,-1,1.252],[2488,-1,1.273],
  [3312,1,1.02],[3606,1,1.288],[4084,-1,1.38],[4468,1,1.076],[5307,1,1.131],[5667,-1,1.188],
  [5869,1,1.261],[6071,-1,1.236,4],[6201,1,1.411,4],[6294,-1,1.169,4],[6527,1,1.41]
 ]){
  if(!lane&&s>140&&s<5667&&![1028,4468,5307].includes(s))continue
  let dx=(30+R()*9)*k,q=t.sample(s,dx,0,{},lane)
  pier('belfry',s,dx,Math.max(-1.742,q.y-2.17),-PI*.5*k,a,lane)
 }
 for(let [from,to,side,x] of [[310,975,-1,26],[1463,1928,-1,57],[2145,2386,-1,37],[4330,4825,-1,51],[5193,5627,1,29],[5386,5759,-1,33]]){
  let j=0
  for(let s=from;s<to;s+=23.671,j++){
   let dx=x+R()*5.31
   let n=j%5===2?'rig':'store'
   if(j%9===1||j%11===3)continue
   let p=t.sample(s,side*dx)
   if(terrain.at(p.x,p.z)>-.74)continue
   let scale=n==='rig'?1.244:1.113
   let y=n==='rig'?-.557:Math.max(-.76,p.y-3.713)
   if(x<42||R()>.471)pier(n,s,side*dx,y,-side*PI*.5,scale)
   if(x>36&&j%3!==2)pier(j%2?'skiff':'barge',s,side*(dx-17.81),-2.061,-side*PI*.5,1.01)
  }
 }
 const channel=(s,x,yaw,k,kind='barge',lane=0)=>pier(kind,s,x,-2.056,yaw,k,lane)
 for(let args of [
  [490,-47,1.04,1.63],[562,-18,1.24,.904,'ferry'],[652,-51,1.541,1.372],[867,-24,1.146,1.417,'ferry'],[915,-66,.474,1.86],
  [1247,31,.781,1.342,'barge',1],[1272,-22,.146,.967,'ferry',1],[1363,38,.452,1.56,'barge',1],
  [1456,38,.127,1.432,'barge',1],[1550,-26,.761,1.252,'skiff',1],
  [1742,39,.34,2.146],[1785,-24,1.152,1.25,'ferry'],[1858,22,1.163,1.317,'skiff'],[1941,-32,.317,1.554],
  [2013,28,.374,1.391,'ferry'],[2209,-23,.241,.871],[5181,43,1,1.671],[5421,21,1.33,1.117,'skiff'],[5590,-51,.95,1.643]
 ])channel(...args)
 const ship=t.sample((open.s+open.e)*.5,0,0,{},1)
 ship.y=-2.09
 at('barge',ship,-ship.heading+.331,.91)
 at(wakes,{...ship,y:-1.981},-ship.heading+.331,8.946,1,2.118)
 lights.push({...ship,y:1.218})
 for(let i=0;i<48;i++){
  let s=i<30?1302+R()*942:5219+R()*481
  let x=(i%2?1:-1)*(32+R()*82)
  channel(s,x,.188+R()*2.84,.79+R()*1.157,R()>.583?'ferry':i%3?'barge':'skiff')
 }
 // Keep the drum street within the old city, including its outer wall.
 for(let [from,to,k,x,lane=0] of [
  [12,98,-1,22],[9,101,1,22],[5944,6331,-1,27],[6403,6533,1,25],[6084,6276,1,26,4],[6296,6361,-1,27,4], [9944,10063,-1,32]]){
  for(let s=from;s<to;s+=15.54/(t.forks[lane-1]?.scale||1)){
   let p=t.sample(s,x*k,-.281,{},lane)
   if(!clear.rim(p,10.193)||occupied.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<r+3))continue
   at('rampart',p,-p.heading-k*PI*.5,1.07,1,1)
  }
 }
 for(let [a,z,k,w] of [[4614,4766,1,10.24],[4667,5023,-1,9.126],[4878,5035,1,11.22]]){
  for(let s=a;s<z;s+=4.666+R()*3.38){
   let p=t.sample(s,k*(w+R()*2.78),0,{},3),h=.86+R()*.358
   if(k<0&&s<4948||!clear.rim(p,4.41))continue
   raisedBed({t,at,clear,terrain},p,k,-p.heading,.979,1.328)
   at('paintedCulm'+(Math.floor(s/7)%2),p,-p.heading+(k>0?PI:0),.937,h,1.311)
  }
 }
 for(let [a,z,k] of [[131,394,-1],[524,871,-1],[1097,1314,-1],[2115,2418,1],[2649,3001,1],[3975,4203,-1],[4552,4954,1],[5787,5999,-1],[6287,6533,-1],[9919,10060,1]]){
  for(let s=a;s<z;s+=11+R()*13.44){
   let x=k*(18.74+R()*6.177),p=t.sample(s,x)
   if(!clear.rim(p,8.714)||occupied.some(([x,z,r])=>Math.hypot(x-p.x,z-p.z)<r+4))continue
   let ground=terrain.at(p.x,p.z)
   if(ground<-1.9&&k>0)continue
   p.y=Math.max(-2,ground)-.39
   let scale=R()*.54+.761
   at('tree_lotusWillow',p,-p.heading+R()*PI,scale,scale*1.27,scale)
  }
 }
}
