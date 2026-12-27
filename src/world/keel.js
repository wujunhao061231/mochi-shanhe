// 以出土宋代远洋货船的隔舱为意象。十三个水舱以十四横排肋材划开。
// 这是幻想中的海底赛道，船体尺寸、可通行的舱门和潮路并非历史复原。
import {PI,TAU} from '../util.js'
import {mix,rng,mod,smooth} from '../data.js'
import {skin} from '../craft.js'
import {hatches,wetTime,tide} from '../paths/hold.js'
import {cargo} from './cargo.js'
import {beam,chain,carved,ovalArc,jewel,relief} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
const {sin,cos,abs,max,min}=Math
const stations=[4574,4608,4641,4675,4711,4746,4781,4814,4846,4879,4909,4939,4968,4998]
const ink='#0f2023',cedar='#944b32',hull='#64352b',pitch='#392121',dark='#11373b',bronze='#ad7139',flax='#b18651',gilt='#ffb84f',gleam='#ffedaf',sea='#1e6067',jade='#37ada4',china='#dcf3cf',foil='#d74425',pearl='#d6ffff'
const palette=[cedar,'#6b372b','#773521','#bc7340','#85503b']
const sides=[-1,1]
function boss(b,x,y,z,size,active){
 const metal=active?gilt:bronze
 const chip=active?golden:jade
 const face=(r,u,h)=>[x+size*r*cos(u*TAU),y+size*r*sin(u*TAU),z+size*h]
 relief(b,(v,u)=>face(v,u,.26*(1-v*v)),4,28,(v,u)=>v<.6?ink:v<.91?dark:flax,0,(v,u)=>.871+.211*sin(TAU*u))
 for(let [r,c,w,z0] of [[1.025,metal,.067,.04],[.844,chip,.046,.125],[.393,metal,.051,.226]])ovalArc(b,x,y,z+z0*size,r*size,r*size,c,w*size,0,TAU,28)
 for(let j=0;j<8;j++){
  const a=j*.125
  const p=face(.914,a,.066)
  jewel(b,...p,size*.046,size*.046,size*.049,china,6,3)
  const vine=Array.from({length:6},(_,k)=>{
   let q=k/5
   return [...face(.437+.337*q,a+.082*q,.262-.13*q),size*(.054-.033*q)]
  })
  chain(b,vine,j%2?bronze:metal,.051,4)
 }
 jewel(b,x,y,z+size*.205,.338*size,.338*size,.284*size,active?gleam:jade,13,7)
}
const golden='#fee681'
function lash(b,p,q,w,n){
 for(let i=0;i<n;i++){
  let e=(i+.5)/n
  const v=p.map((k,j)=>mix(k,q[j],e)),tip=p.map((k,j)=>mix(k,q[j],e+.52/n))
  beam(b,v,tip,w,i===1?gilt:flax,w,8)
 }
}
function rib(b,kind){
 const great=kind>0,front=kind>1
 const z0=front?1.237:great?.873:.581
 // 斜撑断开一部分老木，外侧仍有桐油封缝和三重船板。
 for(let k of sides){
  const rib=[[k*11.48,-5.17,0],[k*11.92,.851,0],[k*12.35,4.344,0],[k*13.61,8.736,0],[k*14.27,12.317,0],[k*14.6,15.17,0]]
  for(let j=0;j+1<rib.length;j++){
   const a=rib[j],c=rib[j+1],point=(p,dx,dz)=>[p[0]+k*dx,p[1],dz]
   const w=j===0?.854:.691
   for(let sign of sides){
    b.quad(point(a,-w,sign*z0),point(a,w,sign*z0),point(c,w,sign*z0),point(c,-w,sign*z0),j%2?hull:cedar,.913,skin.wood)
    b.quad(point(a,w*sign,z0),point(a,w*sign,-z0),point(c,w*sign,-z0),point(c,w*sign,z0),j===1?cedar:hull,.69,skin.wood)
   }
   beam(b,point(a,-w+.077,z0*.98),point(c,-w+.077,z0*.98),great?.111:.076,great?golden:bronze)
   if(j!==0){
    for(let f of [-.37,.37]){
     let p=point(a,f,z0+.006)
     jewel(b,...p,.108,.111,.086,bronze,6,3)
    }
   }
  }
  for(let s of [1.725,7.573,12.891]){
   let x=k*(s<3?12.03:s<11?13.18:14.21)
   b.clad(skin.rail,x,s,0,1.89,.491,2*z0+.22,bronze)
   b.prism(x,s+.071,0,1.91,.068,2*z0+.244,gleam)
  }
  // 过车的空腔上窄下宽。两端的三角肘板和扣环向横梁传力。
  const v=great?4.58:5.19
  const plank=[[k*12.28,v,0],[k*11.33,7.426,0],[k*9.47,9.77,0],[k*6.291,11.717,0]]
  carved(b,plank,great?sea:pitch,great?.618:.529,7,4,skin.wood)
  carved(b,plank.map(([x,y,z])=>[x-.376*k,y-.281,z+.383]),great?gilt:bronze,.107,5)
  if(great){
   boss(b,k*11.987,7.02,z0+.015,1.56,true)
   b.clad(skin.lintel,k*11.382,10.34,0,6.9,1.572,1.747,sea)
   b.clad(skin.lintel,k*10.117,11.65,0,8.915,.691,1.635,foil)
   let t=k*12.16
   chain(b,[[t,10.97,.99],[t-.6*k,10.18,1.27],[t-.94*k,9.869,1.43],[t-1.46*k,9.887,1.45]],flax,.082)
  }
  if(front){
   b.prism(k*13.596,13.6,0,1.908,4.473,2.94,hull,.8,.873,skin.wood)
   b.clad(skin.rail,k*13.6,16.12,0,2.25,1.327,3.29,foil)
   chain(b,[[k*11.94,14.45,1.33],[k*14.99,15.1,1.35],[k*16.31,16.035,1.275],[k*17.173,17.716,1.12,.016]],gilt,.316,6)
  }
  // 阳刻鱼眼旁的坠穗与小贝珠。
  let x=k*(great?9.479:11.434),y=great?8.537:7.51
  beam(b,[x,10.607,z0*.74],[x,y,z0*.74],.067,flax)
  b.pole(x,z0*.74,y,.461,.261,jade,.62,8)
  jewel(b,x,y-.251,z0*.74,.378,.583,.378,great?golden:pearl,10,5)
  b.pole(x,z0*.74,y-.926,.231,.206,bronze,.379,9)
 }
 if(great){
  b.clad(skin.wood,0,11.576,0,32.469,1.766,1.855,cedar)
  b.clad(skin.lintel,0,11.873,1.035,28.672,1.156,.612,sea)
  b.prism(0,11.592,1.19,26.96,.147,.739,gilt)
  b.prism(0,13.241,0,32.06,.234,2.15,bronze)
  if(front)boss(b,0,12.943,1.547,2.289,true)
 }else{
  b.clad(skin.wood,0,11.57,0,30.418,1.175,1.276,pitch)
  b.prism(0,11.44,.358,28.775,.166,.733,bronze)
  for(let k of sides)beam(b,[k*11.66,13.799,0],[k*2.781,12.35,0],.391,cedar,.304,6,skin.wood)
 }
}
function planking(b,o,j){
 const t=o.t,a=stations[j],z=stations[j+1]
 const R=rng(799+137*j),y0=t.sample(a),integrity=(j===0||j===12)?.64:j>2&&j<6?.8:.49
 for(let k of sides){
  // 舷板按相邻肋材的间距取宽。弯道内侧与外侧分别随真实弧长展开。
  let rim=(p,top)=>max(p.left,p.rightEdge)+2.67+max(0,top-.25)*.207
  const at=(d,y,offset=0)=>{
   const p=t.sample(d)
   const width=rim(p,y)+offset
   let x=p.x+p.right*k*width,z=p.z+p.sin*k*width
   return [x-y0.x,p.y+k*p.bank*width+y-y0.y,z-y0.z]
  }
  const line=(h,off,w,c,from=0,to=1,n=10)=>{
   let row=Array.from({length:n+1},(_,i)=>at(mix(a,z,mix(from,to,i/n)),h,off))
   chain(b,row,c,w,5)
  }
  for(let i=-4;i<11;i++){
   const height=i*1.164
   let full=R()<integrity||i<=0||i===4||i===8
   let u=full?0:Math.round(R())*.68,end=full?1:u+.152+.142*R()
   let cut=(R()-.5)*.66
   const col=palette[~~(R()*palette.length)]
   for(let n=0;n<9;n++){
    let lo=n/9,hi=(n+1)/9
    let d=mix(a,z,mix(u,end,lo)),e=mix(a,z,mix(u,end,hi))
    let H=height+1.138
    b.quad(at(d,height),at(e,height),at(e+(n===8&&end<1?cut:0),H),at(d,H),col,.777+R()*.275,skin.wood,[0,0,1.46,0,1.46,.62,0,.62])
   }
  }
  for(let i=1;i<=5;i++){
   let n=i/6,d=mix(a,z,n),z1=mix(a,z,n-.106),z2=mix(a,z,n+.106)
   const low=at(d,-2.214,-.351),mid=at(d,5.642,-.328),top=at(d,12.776,-.413)
   beam(b,low,mid,.232,pitch,.181,6,skin.wood)
   beam(b,mid,top,.18,hull,.311,6,skin.wood)
   beam(b,mid,at(i%2?z1:z2,10.24,-.61),.161,cedar,.223,6,skin.wood)
   beam(b,at(z1,11.169,-.62),at(z2,11.169,-.62),.113,bronze)
  }
  for(let [h,w,c] of [[.98,.188,dark],[1.2,.076,flax],[6.045,.147,bronze],[10.23,.217,pitch],[10.489,.091,bronze],[12.68,.396,hull]])line(h,-.188,w,c)
  if((j+ +(k===1))%3===1){
   let p=[]
   for(let i=0;i<=17;i++){
    let u=i/17
    p.push(at(mix(a,z,u),11.442-6.91*u*(1-u),-1.17))
   }
   chain(b,p,flax,.082,4)
   for(let i=2;i<17;i+=3){
    let x=p[i],r=R()*.631+.532
    let low=[x[0],x[1]-r,x[2]]
    beam(b,x,low,.061,bronze)
    jewel(b,...low,.219,.282,.22,golden,6,4)
   }
  }
  for(let i=0;i<4;i++){
   let p=at(mix(a,z,(i+.41)/4),10.341,-.41)
   jewel(b,...p,.232,.232,.218,jade,6,3)
  }
  // 透空天光。残留的甲板只在外侧，俯视与起跳始终能看清去路。
  for(let i=0;i<4;i++){
   let d=mix(a,z,(i+.39)/4),e=mix(a,z,(i+.887)/4)
   let small=4.361+6.148*R(),g=12.942+.23*R()
   const pt=(s,x)=>at(s,g,-x)
   b.quad(pt(d,-.011),pt(d,small-1),pt(e,small),pt(e,-.011),hull,.74,skin.wood)
   beam(b,at(d,10.33,-.27),pt(d,min(4.64,small-1)),.287,hull,.249,6,skin.wood)
   beam(b,pt(d,.376),pt(d,small-1),.246,cedar,.152,5,skin.wood)
  }
 }
}
function paddle(b){
 const centre=dark
 b.clad(skin.wood,0,-1.938,0,4.227,3.842,.347,centre)
 for(let j of [-1,1]){
  b.prism(j*1.921,-2.13,.21,.311,4.288,.253,bronze)
  b.prism(0,1.687*j-.079,.21,4.53,.234,.255,gilt)
 }
 boss(b,0,0,.3,1.421,true)
 for(let j of [-1,1]){
  const x=j*1.862
  b.pole(x,.5,-2.16,4.33,.116,flax,.116,7)
  lash(b,[x,.49,1.44],[x,.49,2.071],.162,4)
 }
}
export function shipyard(o){
 const t=o.t
 const style=[0,1,2].map(i=>buildPart(o,'keelRib'+i,b=>rib(b,i),o.wood,162))
 const valve=buildPart(o,'keelLid',paddle,o.wood,147)
 cargo(o,stations)
 let panels=[]
 stations.forEach((s,j)=>{
  let p=t.sample(s),rim=max(p.left,p.rightEdge)
  const big=j===0||j===13,idx=hatches.findIndex(v=>v.s===s),k=idx<0?0:Math.sign(hatches[idx].x)
  o.at(style[big?2:k?1:0],p,-p.heading,(rim+.995)/11.01,1,1,p.bank,p.pitch)
  if(j!==13){
   let planks=buildPart(o,'keelWood'+j,b=>planking(b,o,j),o.wood,161)
   o.at(planks,p,0)
  }
  if(k){
   let q=t.sample(s,k*(rim+3.316),3.448)
   let yaw=-p.heading-k*1.53
   let move=articulate(o,valve,q,yaw)
   move()
   panels.push({q,yaw,move})
  }
 })
 return (r,s)=>{
  if(s<4400||s>5210)return
  const u=r.works.bilge
  for(let i=0;i<panels.length;i++){
   const z=panels[i],d=wetTime(u,i-1,r.t)
   let locked=i===2?d:u?.[i]?r.t-u[i].t:-9
   let f=smooth(locked,0,.213)*(1-smooth(locked,tide.stay+.67,tide.stay+1.49))
   if(i===2)f=smooth(d,-.7,0)*(1-smooth(d,tide.stay,tide.stay+.37))
   const origin=z.q
   z.move({x:origin.x,y:origin.y+3.911*(1-f),z:origin.z},z.yaw)
  }
 }
}
