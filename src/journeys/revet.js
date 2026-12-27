// 金刚堤从内弯挑出来，承台逐段贴合堤顶，背水面收成草甸和卵石滩。
// 两排竹笼错缝。上排的结绳、立桩照实际剖面起伏，不用平面画墙。
import {TAU,PI} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {chain,beam,relief,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {stream} from '../world/runningWater.js'
import {passages} from './passage.js'
import {beside} from './yards.js'
import {grain,red,jade,reed,cane,coal,tea,pair,ochre,rice,pebble,moss,boulder,stone} from './cobble.js'
import {face,grass,petal,dart} from './uprise.js'
const {min,max,abs,floor,ceil,pow,round,sin,cos,hypot}=Math
const xyz=p=>[p.x,p.y,p.z]
// 低处有风才看得见一两点芦絮，叶片围绕同一根分蘖向上展开，折处有中脉。
export function tuft(b,R,x,y,z,scale,k){
 const hue=[['#476335','#70853d','#a4a54d','#cdbf67'],['#3d563b','#55753d','#738945','#8d9d54'],['#6d6438','#8f8640','#beb254','#dbc976']][k]
 for(let i=0;i<21;i++){
  const a=i*2.3987+R()*.491,l=sin(a),n=cos(a)
  const travel=scale*(.24+.987*R()),h=scale*(.637+.213*R()+.44/sqrtish(travel/scale)),w=scale*(.041+.071*R())
  const c=hue[floor(3.98*R())]
  const ox=x+(R()-.5)*.337,oz=z+(R()-.5)*.376
  function p(v,d,drop=0){
   const q=travel*v**1.34
   return [ox+q*l+n*d*w,y+v*h-.46*q*v+drop*w,oz+q*n-l*d*w]
  }
  if(i>10)b.detail=true
  b.quad(p(0,-.531),p(.656,-.747),p(.656,.771),p(0,.683),c,.754,dart)
  b.quad(p(.656,-.747),p(.955,-.134),p(1,0,.173),p(.656,.771),c,.977,dart)
  if(i%6===1){
   const tip=p(1.087,.271,.711)
   let foot=p(0,0)
   beam(b,foot,tip,.017*scale,hue[1],.008*scale,3,dart)
   if(k===2){
    let [tx,ty,tz]=tip
    b.quad([tx-w*.417,ty,tz],[tx,ty+scale*.294,tz+w],[tx+w,ty+scale*.339,tz],[tx+w*.581,ty+scale*.093,tz-w*.354],rice,.93,petal)
   }
  }
 }
 b.detail=false
}
const sqrtish=v=>Math.sqrt(v+.177)
function cableEnd(b){
 for(let k of pair){
  const x=k*.477
  b.pole(x,.08,-1.02,4.78,.162,tea,.136,8,skin.wood)
  b.pole(x,.08,2.901,.765,.141,red,.139,8,cane)
  b.pole(x,.08,3.681,.143,.16,coal,.153,8,skin.rock)
  jewel(b,x,3.821,.08,.136,.077,.136,reed,7,4)
  beam(b,[x,3.326,.081],[x+.057*k,-1.141,-1.472],.094,'#866042',.153,6,cane)
  for(let y of [.51,1.486,2.956]){
   for(let j=0;j<3;j++)b.pole(x,.08,y+.068*j,.067,.193,reed,.19,8,cane)
  }
 }
 for(let y of [.539,1.511,3.023])beam(b,[-.76,y,.213],[.738,y,.213],.092,ochre,.089,7,cane)
}
export function damKit(make){
 make('mj_lineEnd',cableEnd)
 for(let k=0;k<3;k++){
  make('mj_tuft'+k,b=>{
   const R=rng(781+k*741)
   for(let i=0;i<4;i++){
    const a=TAU*i*.3819
    tuft(b,R,.879*cos(a),-.156,.583*sin(a),.697+.461*R(),k)
   }
  })
 }
 make('mj_ripple',b=>{
  const R=rng(6613)
  boulder(b,R,'#857d5b',.828,[0,-.763,0],[1.842,.998,1.22],11,true)
  for(let j=0;j<16;j++){
   const a=TAU*j*.38196,x=cos(a),z=sin(a),r=.113+R()*.341
   boulder(b,R,stone[floor(R()*6)],.922,[x*1.173,-.191,z*.834],[r*1.177,r*.844,r],6)
  }
  tuft(b,R,.331,.041,-.351,.883,2);tuft(b,R,-.316,.057,.114,.537,0)
 })
}
export function vergeLine(o,F,side,start,end,i){
 const {reserve}=F,R=rng(4408+i)
 const rocks=side>0
 function span(s){
  const a=1.67*sin(s*.037)+.51*cos(s*.125)
  const grip=smooth(s,start,start+24)*(1-smooth(s,end-23,end))
  return (rocks?10.388+a*1.64:7.43+a*.837)*grip
 }
 const section=(s,u,v)=>{
  const r=o.pos(F.s(s),side,.24+span(s)*u,0,F.lane)
  r.y=mix(r.y-.27+sin(s*.231+u)*.063,-3.431,v)
  return r
 }
 const count=ceil((end-start)/1.912)
 let surface=[[0,.234,'#70694b'],[.034,.025,'#8d8159'],[.337,.017,'#aca17b'],[.417,.065,'#947e52'],[.521,.135,'#7b844a'],[.837,.412,'#797355'],[.918,.702,'#807f64'],[1,1.136,'#837d6a']]
 let prev
 piece(o,'mj_bank'+i,b=>{
  for(let j=0;j<=count;j++){
   let d=mix(start,end,j/count)
   const row=surface.map(([u,v])=>xyz(section(d,u,v)))
   for(let y=1;y<row.length&&j;y++){
    const col=y===4&&j%7===0?'#766352':surface[y][2]
    b.quad(prev[y-1],prev[y],row[y],row[y-1],col,.913+.123*R(),y<=3?grain:pebble)
   }
   if(j%2===1){
    const p=section(d,.561,.156),w=span(d)
    reserve(p,4.164,w)
   }
   prev=row
  }
 },o.mineral)
 // 外侧铺卵石，靠弯心留出望水的空当。
 let walls=[]
 for(let d=start+7;d<end-7;d+=5.918){
  const q=section(d,.19,.021),size=span(d)
  const pitch=F.station(d).pitch
  if(size<4.762)continue
  let roll=-side*pitch
  const load=(d>135&&d<231||d>314&&d<413||side<0&&d<136)
  if(load&&size>6.21){
   let p=section(d,.315,.029)
   p.y-=.202
   o.at('mj_net',p,p.theta+.015*(R()-.5),1.027,.952+.141*R(),1.133,roll)
   if(d<130||d>150&&d<191||d>350&&d<385){
    let a=beside(p,p.theta,.68,1.437,-.322)
    o.at('mj_net',a,p.theta,.957,.787,.956,roll)
   }
   if(walls.length===0||d-walls.at(-1).d>25.1)walls.push({d,p})
  }else{
   const p=section(d,.356,.013)
   o.at('mj_bar',p,p.theta+.075*R(),.816,.972+.371*R(),min(1.079,size*.144),roll)
   for(let j=0;j<3;j++){
    const x=section(d-1.677+j*1.857,.22+.217*R(),.025)
    const r=min(size*.201,.63+R()*.652)
    o.at('mj_tuft'+(R()<.213?2:0),x,x.theta+1.937*R(),r,r*1.213,r)
   }
  }
  if(size>7.93){
   let v=section(d,.471,.096)
   o.at('mj_scree'+floor(7*R()),v,v.theta+.286*R(),1.44+R()*.844,.441+1.417*R(),.99+.777*R())
   const a=beside(v,v.theta,-.136,.38,-.244)
   o.at('mj_tuft1',a,v.theta,.73+.416*R())
  }
 }
 for(let {p} of walls){
  o.at('mj_lineEnd',beside(p,p.theta,.113,-.07,-.689),p.theta,1,1.082,1)
 }
 piece(o,'mj_knots'+i,b=>{
  for(let j=1;j<walls.length;j++){
   let a=walls[j-1],c=walls[j]
   if(c.d-a.d>32.75)continue
   let arc=[]
   for(let l=0;l<=9;l++){
    let u=l/9
    let p=section(mix(a.d,c.d,u),.315,.029)
    const x=beside(p,p.theta,.113,2.996-.714*4*u*(1-u),-.672)
    arc.push(xyz(x))
   }
   chain(b,arc,tea,.063,5,cane)
  }
 },o.mineral)
}
export function levees(o){
 const F=passages(o,3)
 vergeLine(o,F,-1,93.116,431.767,0)
 vergeLine(o,F,1,47.847,479.842,1)
}
