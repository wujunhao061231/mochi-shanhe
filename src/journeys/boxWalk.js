// 匣钵巷 · 口沿缺损的旧匣钵砌墙，完整的成柱叠放。巷道的上缘不做成直线。
// 前墙嵌着深色钵底和几只翻转的口沿。筒身、内壁和顶上的瓷坯都有真实厚度。
import {skin} from '../craft.js'
import {TAU,PI} from '../util.js'
import {rng} from '../data.js'
import {beam,chain,jewel} from '../world/toolkit.js'
import {throwPot,bowl,body,blue,ebony,gold,ash,lamp,pattern,warm,roofClay} from './ceramic.js'
import {roof} from './firedBrick.js'
import {passages} from './passage.js'
const {sin,cos,floor}=Math
const burnt=['#915544','#82604a','#ab7857','#6c4637','#724736','#af6c49','#9c5a35'],foot='#654539',bone='#c08961',lip='#ba8966'
const brick='#7e4e41',tile='#354453',amber='#ffc882',gun='#3c2e2d',stone='#59535b',pair=[-1,1]
function casing(b,x,y,z,r,h,R,open=false,small=false){
 const c=burnt[floor(R()*burnt.length)],n=small?13:17
 const color=R()>.38?lip:bone,delta=.149*R()
 // 最后一只钵留空，露出裹在匣内的素坯。
 let rings=[[1-.129*R(),0,foot],[.978,.113,c],[1,.927,color],[.987,1,bone]]
 if(open)rings.push([.89,1,'#452e30'],[.88,.229,'#4d3128'],[0,.229,stone])
 for(let i=0;i<n;i++){
  const u=TAU*i/n+delta,v=u+TAU/n
  function P(j,t){let [w,f]=rings[j];return [x+w*r*cos(t),y+h*f+.017*sin(t*3+delta)*f,z+r*w*sin(t)]}
  for(let j=0;j<rings.length-1;j++){
   const slot=j===1?28:0,shade=.91+.187*cos(u+1.1)-.061*(j>3)
   b.quad(P(j,u),P(j,v),P(j+1,v),P(j+1,u),rings[j][2],shade,slot)
  }
 }
 if(open&&R()>.69)bowl(b,x,y+h*.412,z,r*.854,h*.83,1,10)
}
function tower(b,x,z,n,r,h,R){
 let dx=0,dz=0
 for(let i=0;i<n;i++){
  const y=i*h
  dx+=.046*(R()-.541);dz+=.049*(R()-.49)
  casing(b,x+dx,y,z+dz,r*(.983+.019*R()),h,R,i===n-1)
 }
}
function ricks(b,id){
 const R=rng(80129+id*3193)
 for(let j=-2;j<=2;j++){
  let n=2+floor(R()*7)+((j===0&&id===1)?3:0)
  tower(b,j*1.521,.055*R(),n,.724,.762,R)
  if(n<6&&R()<.83)tower(b,1.48*j,-1.51,7+floor(R()*5),.684,.738,R)
 }
 b.clad(skin.wall,0,-.55,-.73,7.81,.54,3.32,'#a0795f')
 b.clad(skin.brick,0,-1.351,-.66,7.962,.894,3.268,brick)
}
// 烧过的破匣侧砌，底、壁和翻口的深浅交错。
function register(b,x,y,z,r,R){
 const c=burnt[floor(R()*burnt.length)],rim=R()>.87
 const n=18,ang=R()
 let a=R()*.059
 const rings=rim?[[1,0,c],[1,.36,lip],[.819,.421,foot],[.786,-.081,gun],[0,-.081,gun]]:
 [[1,0,c],[.948,.128,lip],[.82,.166,c],[.791,.048,foot],[0,.049,foot]]
 for(let j=0;j<4;j++){
  const P=(t,u)=>[x+r*cos(t)*u[0],y+r*sin(t)*u[0],z+r*(u[1]+a*sin(t*2))]
  for(let i=0;i<n;i++){
   let u=ang+TAU*i/n,v=u+TAU/n,m=rings[j],k=rings[j+1]
   b.quad(P(u,m),P(v,m),P(v,k),P(u,k),m[2],1-.119*sin(u)-.13*(j===3),j===3||j===0?28:0)
  }
 }
}
function saggarPanel(b,id){
 const R=rng(3082+id*34),rows=3+id%2,H=1.013+rows*1.047
 b.clad(skin.brick,0,-.851,0,8.63,1.851,1.753,'#614740')
 b.clad(skin.brick,0,.901,0,8.519,H-.709,1.531,'#624337')
 for(let i=0;i<rows;i++){
  let k=i%2,n=7-k
  for(let j=0;j<n;j++)register(b,(j-(n-1)*.5)*1.161,1.62+i*1.013,.794,.531+.022*R(),R)
 }
 for(let j of pair){
  b.clad(skin.wall,j*4.132,.04,0,.522,H+.379,1.88,foot)
  b.clad(skin.wall,j*4.132,H+.39,0,.681,.449,2.084,lip)
 }
 b.clad(skin.rail,0,H+.113,0,8.76,.367,1.762,'#7e4d36')
 b.prism(0,H+.471,0,8.931,.137,1.901,'#382b31')
 for(let x of [-1,1]){
  b.quad([-4.55,H+.591,1.343*x],[4.55,H+.591,1.343*x],[4.55,H+1.123,0],[-4.55,H+1.123,0],tile,1.13,roofClay,[0,0,3,0,3,1,0,1])
  beam(b,[-4.538,H+.566,1.343*x],[4.538,H+.566,1.343*x],.077,ash,.077,5)
  for(let j of pair)beam(b,[j*4.483,H+.584,1.341*x],[j*4.483,H+1.143,0],.127,tile,.11,6)
 }
 beam(b,[-4.571,H+1.124,0],[4.571,H+1.124,0],.151,tile,.151,7)
 if(id===1){
  b.clad(skin.wood,-2.382,H+.261,1.091,.191,.179,2.166,ebony)
  porcelainLamp(b,-2.382,H-1.118,1.998,1.286,H+.298)
 }
}
// 绷在竹篾上的纸，灯顶与灯底各有一圈青花。灯穗收窄，垂在巷檐外侧。
export function porcelainLamp(b,x,y,z,k,arch){
 const r=.374*k
 throwPot(b,x,y,z,r,k,[
  [0,-.652,ebony],[.19,-.637,gold],[.321,-.579,blue],[.409,-.545,body,pattern],
  [.563,-.491,ebony],[.588,-.461,gold],[.605,-.436,'#f58439',warm],[.854,-.339,lamp,warm],
  [1,-.197,lamp,warm],[1.036,.086,lamp,warm],[.988,.235,lamp,warm],[.854,.358,'#fd8832',warm],
  [.59,.437,ebony],[.603,.469,blue],[.512,.507,body,pattern],[.297,.59,gold],[.236,.623,ebony],[0,.637]
 ],20,3)
 b.pole(x,z,y+.602*k,arch-y-.602*k,.029*k,ebony,.031*k,7)
 const detail=b.detail;b.detail=true
 for(let j=0;j<10;j++){
  const a=TAU*j/10
  const P=[[.62,-.434],[.883,-.333],[1.012,-.195],[1.049,.083],[.996,.233],[.869,.361],[.589,.435]].map(([w,h])=>[x+r*w*cos(a),y+k*h,z+r*w*sin(a)])
  chain(b,P,'#9d4824',.0083*k,4)
 }
 for(let [h,q] of [[-.357,.838],[.368,.844],[-.287,.934],[.286,.944]]){
  let points=Array.from({length:21},(_,i)=>[x+r*q*cos(TAU*i/20),y+h*k,z+r*q*sin(TAU*i/20)])
  chain(b,points,'#be6024',.0099*k,4)
 }
 const sy=y-.645*k
 b.pole(x,z,sy-.213*k,.244*k,.017*k,'#cb3827',.023*k,5)
 jewel(b,x,sy-.217*k,z,.067*k,.086*k,.067*k,gold,7,4)
 for(let i=-1;i<=1;i++)b.pole(x+i*.031*k,z,sy-k*(.568-.033*i),k*(.298-.033*i),.024*k,i===1?'#e84618':'#b73018',.017*k,6)
 b.detail=detail
}
function corner(b){
 // 青瓦山墙折三次，内走廊在檐下隐约透出灯火，楼下保留一列码好的匣柱。
 b.clad(skin.brick,0,-.813,0,9.873,1.746,5.552,'#664c47')
 for(let i of pair){
  b.clad(skin.wood,i*4.761,.41,1.547,.238,8.37,.255,'#793e2d')
  b.clad(skin.wood,i*4.941,4.416,-.436,.236,.344,5.543,ebony)
  for(let z of [-1.7,-.34,1.02]){
   b.clad(skin.lattice,i*4.956,5.671,z,.216,2.23,1.096,amber)
   b.clad(skin.wood,i*5.096,5.536,z,.314,.141,1.246,ebony)
  }
 }
 b.clad(skin.plaster,0,.854,-.684,9.658,8.481,4.181,'#b6ae9c')
 b.prism(0,5.188,.982,9.624,3.627,.992,ebony)
 for(let i=-2;i<=2;i++){
  const x=i*1.844
  b.clad(skin.screen,x,5.448,1.56,1.503,2.987,.166,amber)
  for(let n of [-2,-1,0,1,2])b.clad(skin.wood,x+n*.344,5.418,1.725,.067,3.042,.059,gun)
  for(let y of [5.64,6.03,7.771,8.142])b.prism(x,y,1.746,1.622,.056,.091,ebony)
 }
 for(let k of pair){
  for(let j=0;j<3;j++){
   const y=8.44+j*.931,z=(j-1)*1.914
   b.clad(skin.plaster,k*4.692,y-.376,z,.467,2.381,2.198,'#d0c3a8')
   b.prism(k*4.692,y+1.942,z,.723,.247,2.481,tile)
  }
  porcelainLamp(b,k*3.371,3.413,3.324,1.491,4.978)
  for(let j of [-1,1])beam(b,[k*4.47,3.966,2.69],[k*4.47+j*.607,4.661,3.366],.068,'#6d3726',.069,6)
 }
 roof(b,0,8.637,-.5,10.614,6.528,1.619,.479,false)
 roof(b,0,4.654,1.93,10.318,3.628,.852,.172,false)
 b.clad(skin.wood,0,4.574,2.668,9.826,.221,.261,'#87482f')
 const R=rng(5119)
 for(let j=-2;j<=2;j++){
  b.pole(j*2.236,2.674,0,4.741,.115,'#6d3726',.093,8,skin.wood)
  if(j===2)continue
  tower(b,(j+.5)*2.236,2.097,2+(j&1),.646,.951,R)
 }
}
export function boxModels(make){
 for(let j=0;j<2;j++){
  make('ci_honey'+j,b=>saggarPanel(b,j))
  make('ci_saggars'+j,b=>ricks(b,j))
 }
 make('ci_mudStore',corner)
}
export function boxWalk(o){
 const f=passages(o,1),R=rng(28092)
 for(let side of [-1,1]){
  const slots=side===1?
   [[37,'house'],[51,'post'],[62,'wall'],[74,'spire'],[88,'house'],[104,'wall'],[117,'post'],[128,'wall'],[141,'house'],[157,'post']]:
   [[43,'post'],[55,'wall'],[68,'house'],[82,'spire'],[93,'wall'],[106,'wall'],[121,'house'],[139,'post'],[154,'spire']]
  for(let [d,kind] of slots){
   const shop=kind==='house',wall=kind==='wall',m=shop?'ci_mudStore':wall?'ci_honey'+Number(d%3>0):'ci_saggars'+(kind==='post'?0:1)
   const k=shop?1.091:1.023+R()*.213,w=k*(shop?10.724:wall?8.81:7.873),dep=k*(shop?6.311:wall?2.09:3.362)
   const p=f.verge(d,side,dep*.55+1.162+(shop?1:.19),w,dep,shop||wall?-.171:-.141)
   if(!p)continue
   f.lot(p,w,dep,'ci_wall',shop?.361:.213)
   const q=shop?p:{...p,y:p.y+(wall?.216:.408)}
   o.at(m,q,p.theta,k)
   if(shop)for(let i of pair)o.lightAt(q,p.theta,3.371*i*k,3.413*k,3.324*k)
   else if(m==='ci_honey1')o.lightAt(q,p.theta,-2.382*k,4.097*k,1.998*k)
  }
 }
}
