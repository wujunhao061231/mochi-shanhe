// 凿开离堆。岩层沿水口缝成一整张体积，有横向节理、劈痕、返青的台肩与背坡。
// 断面按本地道路边缘取样。夹岸最近处在护栏外，车头前没有透明的遮幅。
import * as T from 'three'
import {PI,TAU,canvas,texture,basic} from '../util.js'
import {rng,smooth,mix} from '../data.js'
import {skin} from '../craft.js'
import {piece} from '../world/fabrication.js'
import {beam} from '../world/toolkit.js'
import {stream} from '../world/runningWater.js'
import {pair,boulder,pebble} from './cobble.js'
import {beside} from './yards.js'
import {face,grass} from './uprise.js'
const {sin,cos,abs,min,max,ceil,floor,sqrt}=Math
const xyz=p=>[p.x,p.y,p.z]
const channel=[[9534,-1,11,17.2],[9609,1,15,23.5],[9643,-1,7.3,16],[9709,1,23,27.7]]
const cuts=[[9483,1,'宝瓶口',.459],[9675,1,'深淘滩',.336],[9784,1,'低作堰',.439]]
function weights(s,k){
 const pinch=smooth(s,k>0?9415:9452,9612)*(1-smooth(s,k>0?9684:9663,k>0?9847:9760))
 const wave=k*1.76
 const h=13.67+22*pinch+5.724*sin(s*.0366+wave)+3.02*sin(s*.1317-wave)+1.517*cos(.367*s)+3.393*sin(s*.0595)
 const crowd=1.49+11.2*(1-pinch)**1.7
 const bluff=3.74+1.86*sin(s*.1967+wave)+1.08*cos(.51*s+wave)+.811*sin(.919*s-wave)
 return {pinch,bluff,crowd,h}
}
function cliff(o,s,k,v){
 let {h,crowd,bluff,pinch}=weights(s,k)
 let d=crowd+bluff*(1+v*.27)+Math.max(0,v)*(.674+1.66*sin(s*.12+3.369*v))
 d+=max(0,v-.471)**1.7*18+sin(s*.417+v*10)*.56+sin(s*.0685+k+v*2.41)*.744
 let y=v*h+.894*sin(s*.182+v*4.271)+.677*cos(s*.768-v*1.679)+.247*sin(s*.386+k+v*17)
 for(let [a,side,w,b] of channel){
  if(side!==k||abs(a-s)>w*1.544)continue
  let t=1-smooth(abs(s-a),w*.426,w*1.523)
  if(!t)continue
  y=mix(y,v*(b+1.13)+.274*sin(s*.588),t)
  d=mix(d,4.836+crowd*1.16+3.9*smooth(v,.46,.991)+.196*sin(s*.918),t)
 }
 for(let [a,side] of cuts){
  if(side!==k||abs(a-s)>10)continue
  let t=1-smooth(abs(s-a),2.34,10)
  d=mix(d,4.83+crowd*.781+.518*cos(s*.377)+2.51*smooth(v,.5,.95),t)
  y=mix(y,v*max(h,18.7),t)
 }
 if(v<0)y=v*31
 if(v>1){
  d+=min(18,(v-1)*21)
  y=mix(h*.997,-28,min(1,(v-1)*1.51))
 }
 const a=o.pos(s,k,max(.939,d),y)
 return a
}
const breaks=[-1.01,-.44,-.19,.006,.086,.103,.167,.278,.305,.395,.407,.557,.625,.649,.714,.783,.794,.893,.956,.986,1,1.071,1.144,1.356,1.72]
const slab=['#294544','#405650','#606453','#676650','#8d825f','#444d47','#495852']
function wall(o,k,lo,hi,seed){
 const R=rng(seed)
 const steps=ceil((hi-lo)/1.868)
 // 跨片共用端点。深水面起伏较大，下端收进河床。
 const st=[]
 for(let i=0;i<=steps;i++){
  let s=mix(lo,hi,i/steps)+(i===0||i===steps?0:(R()-.5)*.933)
  st.push(s)
 }
 piece(o,'mj_gorge'+seed,b=>{
  let prev
  for(let j=0;j<=steps;j++){
   let s=st[j],cell=[],w=.763+.231*R()
   let seam=(R()-.5)*.036
   let col=R()<.517?1:R()<.64?5:6
   if(k>0&&s<9502)col=2
   for(let i=0;i<breaks.length;i++){
    const n=breaks[i],p=cliff(o,s,k,n+sin(n*PI)*seam)
    let opt=i>18&&i<22?3:col
    if(i>8&&i<=18&&R()<.258)opt=R()<.37?2:6
    if(i<3)opt=0
    const v=xyz(p)
    cell.push(v)
    if(j&&i){
     const edge=(i>3&&breaks[i]-breaks[i-1]<.027)
     const [a,d,c,f]=[prev[i-1],cell[i-1],cell[i],prev[i]]
     b.quad(a,d,c,f,slab[opt],w*(i>19?1.17:(edge?1.037:.864+.146*n)),face,[0,i-1,1,i-1,1,i,0,i])

    }
   }
   prev=cell
   if(j%3===0){
    const p=cliff(o,s,k,.387)
    o.free(p,4.883,true)
    o.free(cliff(o,s,k,0),3.972,true)
   }
  }
 },o.mineral)
}
// 上宽下散的瀑流。水片轻轻触到岩肩，下端落到护栏外，支水与主水错开。
function fall(o,water,s,k,w,h){
 const R=water.random
 function drop(u,t,offset=0){
  let x=s+u*w*.573*(.739+.267*t)+.262*sin(t*6.7+u*4.124)
  let q=weights(x,k),f=q.crowd
  let y=h+.861-(h+10.143)*t*t+.284*sin(5.304*t+u*4.291)
  let d=f+9.761-5.922*smooth(t,0,.366)-2.712*t+.164*sin(t*16.373+u*4.364)-offset
  const p=o.pos(x,k,max(.814,d),y)
  return xyz(p)
 }
 water.panel((t,u)=>drop(u,t),7,32,.729,.524,'#63ada3',1)
 water.panel((t,u)=>drop(u*.986,t,.121),7,24,.419,.58,'#bde7df')
 for(let j=0;j<13;j++){
  const at=(R()-.5)*1.623,r=R()*.089+.016
  let d=.181+.19*R()
  water.panel((t,u)=>drop(at+r*u,t,d),2,23,.285+.465*R(),.517+.216*R(),'#f2fff4',j%2)
 }
 const m=sqrt((h+.177)/(h+10.143))
 const splash=(a,random)=>drop((random()-.5)*1.723,m+.029*(random()-.5),.12)
 water.beads(splash,152,1.642,'#e8fdf5',.886)
 water.beads(splash,41,2.021,'#e2f6f0',.654,1)
 water.panel((t,u)=>drop(u*1.129,m-.116+.177*t,.367),9,6,.282,.779,'#def4ee',2)
 for(let j=0;j<12;j++){
  const a=s+w*.846*(R()-.5)
  const p=o.pos(a,k,max(2.511,weights(a,k).crowd+2.258+1.71*R()),-1.974)
  const r=.436+R()*1.323
  o.at('mj_lip'+floor(R()*4),p,PI*R(),r,2.44+.848*R(),r)
 }
}
function brushPrint(sign,red){
 const g=canvas(292,826)
 const R=rng(8467+sign.charCodeAt(0))
 g.font='248px Brush,serif'
 g.textAlign='center';g.textBaseline='middle'
 for(let j=0;j<sign.length;j++){
  let x=146+6*R(),y=147+j*263+5*R()
  for(let [dx,dy,c] of [[2,5,'#f7d9a5b1'],[0,0,'#171f1c'],[-1,3,red?'#c64321':'#f6d392']]){
   g.fillStyle=c;g.fillText(sign[j],x+dx,y+dy)
  }
 }
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<7609;j++){
  g.fillStyle='rgba(0,0,0,'+R()*.784+')'
  g.fillRect(R()*292,R()*826,.36+7.9*R()**5,.45+4.313*R()**3)
 }
 return texture(g.canvas,false,8)
}
function carving(o,s,k,word,theta,id){
 let d=weights(s,k).crowd*.764
 const p=o.pos(s,k,d+2.094,.139)
 const yaw=p.theta+k*theta,scale=id===0?1.19:.895
 const cap='mj_boulderScript'
 o.at(cap,p,yaw,scale)
 const ink=basic('#ffffff',{map:brushPrint(word,id===0),transparent:true,depthWrite:false})
 const geom=new T.PlaneGeometry(3.327,9.911)
 const item=o.pack.asset(geom,ink)
 o.at(item,beside(p,yaw,.107*scale,7.447*scale,.046*scale),yaw,scale)
 o.free(p,5.01,true)
}
// 藤由岩缝向下探，一束共根，前后叶角分开。底层用青绿成团，亮叶只在近景出现。
function ivy(b,id){
 const R=rng(6281+id*1761)
 const colors=id===0?['#224035','#375c40','#456e40','#6f874d','#8e9947']:['#223f3b','#304f3c','#557840','#779747','#b0aa53']
 beam(b,[0,.034,-1.27],[0,.018,.12],.117,'#3a392b',.043,5,skin.wood)
 for(let j=0;j<7;j++){
  const vx=(R()-.5)*2.97,vz=R()*.682+.138,h=.374+1.611*R()**1.5
  const yaw=TAU*R()
  function p(t){return [vx*t+.092*sin(t*7.361+yaw),.237*sin(t*4.763)-h*t*t,vz*t+.116*sin(t*7.642)+.156]}
  let prev=p(0)
  for(let i=1;i<=8;i++){
   let t=i/8,here=p(t)
   if(i===2||i===5||i===8){
    beam(b,prev,here,.028,'#393528',.016,3,skin.wood)
    prev=here
   }
   let a=i*2.391+yaw,hue=R(),r=.319-.161*t+.087*hue
   const [x,y,z]=here
   let c=colors[i>5?floor(hue*3):1+floor(hue*3)]
   const f=(u,v,dy)=>[x+r*(u*sin(a)+v*cos(a)),y+dy*r,z+r*(u*cos(a)-v*sin(a))]
   b.quad(f(-.59,0,-.02),f(.24,-.644,.617),f(1.321,.049,-.081),f(.074,.698,-.387),c,.913+.096*hue,grass)
   b.detail=true
   for(let k of pair){
    a+=k*1.125
    r*=.897
    b.quad(f(-.038,0,0),f(.82,-.293,.366),f(1.55,.042,-.299),f(.713,.314,.182),colors[2+floor(R()*3)],.837+R()*.187,grass)
   }
   b.detail=false
  }
 }
}
function green(o){
 const R=rng(93487)
 for(let [a,z,k] of [[9406,9844,1],[9456,9763,-1]]){
  for(let s=a+1;s<z;s+=2.467+R()*2.478){
   if(channel.some(([x,y,w])=>y===k&&abs(x-s)<w*.677))continue
   const g=cliff(o,s,k,.971)
   const grd=weights(s,k)
   if(grd.h>3.83&&R()<.726){
    const root=beside(g,g.theta,0,-.97,-1.396)
    const scale=.306+.549*R()
    o.at(R()<.428?'tree_cloudPine':R()<.413?'tree_juniper':'mj_grove0',root,R()*TAU,scale)
   }
   const n=R()<.362?1:2
   for(let j=0;j<n;j++){
    const v=R()<.217?.233:.334+R()*.643
    const p=cliff(o,s,k,v)
    if(grd.h<4.172||cuts.some(([x,y])=>k===y&&abs(x-s)<4.71))continue
    const size=.659+R()*.927
    const q=beside(p,p.theta,0,-1.156*size,-.239*size)
    o.at('mj_lip'+floor(4*R()),q,p.theta,1.473*size,1.298*size,size*1.066)
    const base=beside(p,p.theta,.083,.017,size*.371)
    if(p.y>p.road.y+13||o.clear.rim(base,1.427*size+.314))o.at('mj_ivy'+(R()<.641?0:1),base,p.theta,size*(.647+R()*.686),size*(.639+R()**2*1.616),size*.883)
    if(R()<.174&&v>.44&&p.y>p.road.y+6.993){
     const scale=.316+.276*R()
     o.at('tree_cloudPine',beside(p,p.theta,.018,-.305,-.081),p.theta+TAU*R(),scale)
    }
   }
   if(R()<.451)continue
   for(let j=0;j<3;j++){
    let y=s+R()*3.737-1.963
    let p=cliff(o,y,k,.016),w=.671+1.734*R()
    if(grd.h<2.97||cuts.some(([x,v])=>v===k&&abs(x-y)<4))continue
    const pos=beside(p,p.theta,0,-2.957*R()-1.627,w*.52)
    if(!o.clear.rim(pos,w*1.956+.824))continue
    o.at('mj_lip'+floor(R()*4),pos,p.theta+.656*R(),w*1.41,1.691*R()+2.533,w)
   }
  }
 }
}
export function cleftModels(make){
 for(let i=0;i<2;i++)make('mj_ivy'+i,b=>ivy(b,i))
 for(let i=0;i<4;i++)make('mj_lip'+i,b=>{
  const R=rng(3057+i*163)
  const c=['#455955','#545e51','#54614d','#4f5547'][i]
  boulder(b,R,c,.956,[0,-.036,0],[1,1,.876],12,true,face)
  boulder(b,R,i%2?'#617541':'#4e6d42',.851,[-.177,.729,-.119],[.674,.314,.626],9,false,face)
  if(i!==1){
   boulder(b,R,c,.846,[-.376,-.23,-.13],[.84,.817,.663],9,false,face)
   boulder(b,R,c,.864,[.401,-.19,.198],[.628,.733,.653],10,false,face)
  }
 })
 make('mj_boulderScript',b=>{
  const R=rng(7137)
  const out=[[-3.389,-1.05],[-2.712,1.216],[-2.747,6.699],[-2.956,10.433],[-2.444,13.241],[-1.74,14.03],[1.731,13.22],[2.49,11.81],[2.527,6.529],[3.133,.069],[2.64,-1.246]]
  let edge=[]
  for(let i=0;i<out.length;i++){
   let [x,y]=out[i],[xx,yy]=out[(i+1)%out.length]
   let a=[x,y,0],d=[xx,yy,0]
   b.quad(a,d,[0,6,0],[0,6,0],'#a2997d',.987,pebble)
   edge.push(a)
  }
  for(let [u,v,z] of [[1.067,1.031,-.217],[1.257,1.061,-1.441],[1.36,1.08,-3.136],[1.94,1.38,-8.579]]){
   const next=out.map(([x,y])=>[x*(u+.16*R()),6+(y-6)*(v+.061*R()),z*(1+.17*R())])
   for(let i=0;i<out.length;i++){
    let j=(i+1)%out.length
    b.quad(edge[i],edge[j],next[j],next[i],z>-.5?'#897d61':'#6d715d',.842+R()*.217,face)
   }
   edge=next
  }
 })
}
export function neck(o){
 for(let [a,z,k] of [[9406,9844,1],[9456,9763,-1]]){
  const n=ceil((z-a)/92)
  for(let j=0;j<n;j++)wall(o,k,mix(a,z,j/n),mix(a,z,(j+1)/n),8661+73*k+j*183)
 }
 const water=stream(o,864115)
 for(let row of channel)fall(o,water,...row)
 water.seal()
 green(o)
 cuts.forEach((a,i)=>carving(o,...a,i))
}

