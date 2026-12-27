import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {mix,rng,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,relief,carved,jewel,ovalArc} from './toolkit.js'
import {local} from '../portals.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'
import {scarpInk} from './shuStone.js'
import {inscription} from './inscribed.js'
const wood='#5e3121',oak='#824627',pale='#b47742',gold='#d49d57',deep='#301e1c'
const straw='#c49559',rope='#573521',blue='#285051',red='#ae391a',slate='#4c4638',slip='#7d7459'
const {sin,cos,abs}=Math
const xyz=p=>[p.x,p.y,p.z]

// The projecting head of each beam is surrounded by a recess in the
// cliff. The wall is sampled in road coordinates, with streaks of
// different depth on the same bedding planes as the distant ridges.
export function face(o,a,z,k=1,f=0,H=43,w=4.67,shelf=0){
 const {t,at}=o,R=rng(Math.floor(a*35687+33)),n=Math.ceil((z-a)*(t.forks[f-1]?.scale||1)/2.916)
 let rock=o.walls||(o.walls=o.light.receive(scarpInk(basic('#fff',{map:o.model.jianCliff1.mat.map,side:T.DoubleSide,vertexColors:true}),2)))
 const point=(v,d,h)=>{
  let p=t.sample(v,0,0,{},f),x=k*(edge(p,k)+d)
  return [p.x+p.right*x,p.y+h,p.z+p.sin*x]
 }
 const section=[[-27,-.26],[-13,-.4],[-3,.184],[1,.01],[3.742,.141],[4.08,.55],[6.48,.41],[7.326,.149],
  [12,.1],[12.231,-.322],[15.43,-.82],[16.101,-.83],[17.51,-.52],[19.166,.26],[19.839,.31],[22.849,.093],[26.482,.082],[30.81,.45],[33.342,.45],[34.32,1.89],[34.76,6.252],[26,14.331],[7,16.991],[-24,19.567]]
 piece(o,'cutBank'+a,b=>{
  let old,tree=-1e3
  for(let j=0;j<=n;j++){
   let u=j/n,v=mix(a,z,u),tip=smooth(Math.min(v-a,z-v),0,15.41)
   let buttress=Math.pow(abs(cos(.21*v)),7)*2.11+1.677*sin(.101*v+.51)
   let rough=R()-.533,band=R()>.82?1.914:0
   let amp=(.84+.173*cos(.123*v)+.136*sin(.24*v)+.04*rough)*(.221+.779*tip)*H/34
   let row=[]
   for(let [y,d] of section){
    let side=sin(v*.17+y*.186),scar=sin(v+.09*y)
    let x=w+.81*buttress+band+.393*scar+1.379*rough+.782*side+.582*R()
    let cap=smooth(y,7,14)*shelf
    let width=clamp(x+2.521*d-cap,y<10?2.117:-3.046,8.921)
    if(d>1.34)width=x+1.14*d
    if(y<0)width+=-y*.034
    let h=y>7?7+(y-7)*amp:y
    h+=.166*side+.126*scar+.23*(R()-.51)
    let q=point(v,width+6.5*(1-tip),h)
    if(y<-19){
     let land=o.terrain.at(q[0],q[2])
     if(land<q[1]+6){
      q[0]+=(k>0?1:-1)*2.17*sin(v*.025)
      q[1]=land-10.634
     }
    }
    row.push(q)
   }
   for(let i=1;i<row.length;i++){
    let col=i===5||i===9||i===13?'#614030':i>=19?'#d1c995':i===6||i===4?'#85654d':'#8c7d64'
    if(old)b.quad(old[i-1],row[i-1],row[i],old[i],col,(.735+R()*.351+rough*.193)*(band?.871:1))
   }
   if(!old||j===n){
    let center=point(v,w+12.2,3)
    for(let i=0;i<row.length;i++)b.quad(row[i],row[(i+1)%row.length],center,center,slip)
   }
   if(v-tree>7.69&&R()<.413){
    let [x,y,z]=row[19].map((q,i)=>mix(q,row[20][i],.24)),scale=.776+.852*R()
    at(R()<.33?'tree_juniper':'tree_cloudPine',{x,y:y-.48,z},R()*TAU,scale,scale,scale)
    tree=v
   }
   old=row
  }
 },rock)
 // Prevent roadside saplings growing straight through the face.
 for(let v=a;v<z;v+=10){
  let [x,y,pz]=point(v,w+4.639,0)
  o.reserved.push({x,y,z:pz,radius:8.57})
 }
}

function cutBrackets(o,a,z,k=1,f=0){
 const {t}=o,R=rng(43217+a)
 let point=(s,x,h)=>xyz(t.sample(s,k*x,h,{},f))
 let n=Math.ceil((z-a)*(t.forks[f-1]?.scale||1)/6.79)
 piece(o,'supportArm'+a,b=>{
  let last
  for(let i=0;i<=n;i++){
   let s=mix(a,z,i/n),p=t.sample(s,0,0,{},f),w=edge(p,k)
   if(w>p.width+.51)continue
   let pt=(x,h)=>point(s,w+x,h)
   let l=pt(2.241,5.741)
   let t0=pt(2.216,-2.681)
   beam(b,t0,l,.229,wood,.158,7,skin.wood)
   beam(b,pt(-.371,-1.378),pt(12.361,-1.378),.482,deep,.427,5,skin.wood)
   beam(b,t0,pt(10.212,3.36),.272,wood,.221)
   beam(b,pt(2.24,4.56),pt(10.63,4.56),.263,oak,.301,4,skin.wood)
   beam(b,pt(.46,5.329),pt(11.771,5.347),.249,wood,.421,5,skin.wood)
   beam(b,pt(2.24,3.871),pt(.467,5.346),.139,pale,.184)
   for(let x of [1.84,3.1])beam(b,pt(x,5.311),pt(x,5.692),.31,gold,.311)
   if(last){
    for(let j=0;j<3;j++)beam(b,last[j],pt(1.117+j*1.86,5.676),.161,wood)
    for(let j=0;j<6;j++){
     let y=5.94-.222*(j/6),x=.916+j*.708
     b.quad(last[3+j],pt(x,y),pt(x+.714,y-.037),last[4+j],j%2?oak:wood,.871+.333*R(),skin.wood)
    }
   }
   last=[pt(1.117,5.676),pt(2.977,5.676),pt(4.837,5.676),...Array.from({length:7},(_,j)=>pt(.916+j*.708,5.94-.222*j/6))]
   if(i%3===1){
    let p=pt(.596,4.284)
    b.lantern(...p,i%2?'#ed5c27':'#ed9342',1.093)
   }
  }
 })
}
export function cliffWork(o){
 face(o,2057,2148,1,0,31,5.68,1.34)
 face(o,2153,2291,1,0,48,4.59,2.392)
 cutBrackets(o,2173,2241)
 face(o,2365,2481,1,0,43,5.141,.673)
 cutBrackets(o,2397,2466)
 face(o,2549,2624,-1,0,29,6.336,1.13)
 face(o,2718,2829,-1,0,52,7.267,.42)
 const q=o.t.sample(2271,13.269)
 q.y=o.t.sample(2271).y-1.818
 inscription(o,q,'凿壁千仞',1,4.283,11.875,'#cd4b22','山',.981,'#a5885d')
}

export function capstanModels(make,id){
 if(id!==6)return
 make('craneShed',b=>{
  b.clad(skin.brick,0,-18.13,0,12.727,18.543,10.173,slip,1,.917)
  b.clad(skin.wood,0,.166,0,12.683,.441,10.438,wood)
  for(let k of [-1,1]){
   for(let j of [-1,1]){
    const x=k*4.761,z=j*3.188
    b.pole(x,z,.557,6.133,.292,wood,.236,7,skin.wood)
    beam(b,[x,4.314,z],[x,6.713,z-j*2.3],.226,oak,.173)
    beam(b,[x,4.76,z],[x-k*2.331,6.531,z],.183,pale,.142)
   }
   b.clad(skin.lintel,0,6.223,k*3.19,11.754,.431,.431,blue)
   b.prism(k*4.771,6.338,0,.442,.494,9.521,wood)
   b.lantern(k*4.761,5.383,3.667,'#e63412',1.096)
   for(let j=-2;j<=2;j++)b.pole(k*5.922,j*1.886,.557,1.452,.127,oak,.13,6)
   for(let y of [.894,1.793])b.prism(k*5.922,y,0,.167,.123,7.778,oak)
  }
  b.roof(0,6.742,0,14.492,11.821,2.742,'#30403e',slate,true,.788)
  b.prism(0,6.492,0,10.718,.291,8.221,deep)
 })
 make('gearShu',b=>{
  for(let k of [-1,1]){
   ovalArc(b,0,0,k*.732,3.742,3.742,wood,.254,0,TAU,28)
   ovalArc(b,0,0,k*.776,3.163,3.163,oak,.16,0,TAU,28)
   for(let i=0;i<20;i++){
    let a=TAU*i/20,x=cos(a),y=sin(a)
    if(i%2===0)beam(b,[0,0,k*.754],[x*3.716,y*3.716,k*.754],.221,i%4?oak:wood,.131)
    let p=(r,d)=>[x*r,y*r,d*k]
    beam(b,p(3.081,.795),p(4.254,.795),.204,i%2===0?blue:oak,.126)
    beam(b,p(3.746,.874),p(3.746,.004),.179,pale,.218)
   }
  }
  beam(b,[0,0,-1.32],[0,0,1.544],.67,deep,.67,10)
  beam(b,[0,0,1.521],[0,0,1.579],.651,gold,.026,10)
  for(let i=0;i<7;i++)ovalArc(b,0,0,-.505+i*.176,1.213,1.213,straw,.092,0,TAU,13)
 })
 make('lineTower',b=>{
  for(let k of [-1,1]){
   for(let r of [-1,1]){
    let toe=[k*4.892,0,r*3.262],peak=[k*1.241,21.568,r*2.691]
    beam(b,toe,peak,.467,wood,.227,7,skin.wood)
    b.clad(skin.wall,toe[0],-.345,toe[2],1.617,2.517,1.619,slate,.967,.72)
   }
   for(let j=0;j<5;j++){
    let h=1.653+j*4.091,x=4.891-.17*h
    let front=(i,d)=>[k*(x-i*.716),h+i*4.172,d*(3.239-.026*h)]
    beam(b,front(0,-1),front(1,1),.134,oak)
    beam(b,front(0,1),front(1,-1),.124,oak)
    beam(b,front(0,-1),front(0,1),.159,pale)
    beam(b,[-x,h,k*(3.239-.026*h)],[x,h,k*(3.239-.026*h)],.157,wood)
    if(j%2===0)beam(b,[-x,h,k*(3.239-.026*h)],[x-.717,h+4.172,k*(3.137-.026*h)],.178,oak)
   }
   b.prism(0,21.184,k*2.688,5.887,.514,.54,wood)
   b.prism(k*1.213,21.212,0,.437,.506,9.637,oak)
   b.lantern(-2.39,20.316,k*2.728,'#de461b',1.293)
  }
  b.clad(skin.rail,0,21.687,0,5.11,.497,8.738,blue)
 })
 make('slingCab',b=>{
  b.prism(0,-4.449,0,3.679,.332,2.797,wood)
  b.clad(skin.rail,0,-4.237,0,3.306,1.177,2.317,straw)
  for(let k of [-1,1]){
   for(let d of [-1,1]){
    beam(b,[1.736*k,-4.307,d*1.343],[k*.792,-.147,0],.061,rope)
    b.pole(k*1.167,d*.536,-3.314,.634,.437,pale,.503,8,skin.sail)
   }
   beam(b,[k*.772,.026,-.346],[k*.772,.026,.346],.249,slate,.249,8)
   b.lantern(k*1.713,-3.157,0,'#d83113',.821)
   b.prism(k*1.453,-4.334,0,.124,1.437,2.674,red)
  }
  b.prism(0,-.519,0,2.014,.461,.341,deep)
 })
}

function setRotation(o,name,p,face,m){
 let set=o.model[name],node=new T.Object3D()
 o.at(name,p,face,m)
 let k=set.data.at(-1)
 set.animated=true
 node.position.copy(p);node.rotation.order='YXZ'
 node.rotation.y=face;node.scale.setScalar(m)
 return {node,k}
}
export function lifting(o){
 const {t,at,terrain}=o,s=2315,base=t.sample(s)
 const L=(x,y,z=0)=>local(base,x,y,z)
 let turn=-base.heading
 let a=18.358,z=-78.364,len=a-z
 let left=L(z,-17.867),right=L(a,0)
 let ground=terrain.at(left.x,left.z)
 o.ridge.stone(left,22.024,left.y+3.765,3,turn)
 at('craneShed',L(z,-11.951,10.317),turn,1.128)
 let mast=L(z,-12.327,-1.74)
 at('lineTower',mast,turn,1,.891,1)
 at('lineTower',right,turn,1,.798,1)
 at('craneShed',L(a+1.414,7.08,-15.677),turn-.318,1.23)
 o.reserved.push({...right,radius:10.495},{...L(a+1.414,0,-15.677),radius:10.652})
 let wheel=setRotation(o,'gearShu',L(a,8.116,4.327),turn,.985)
 const high=22.374*.798,low=-12.327+22.374*.891
 const onLine=(u,k)=>L(mix(a,z,u),mix(high,low,u)-3.648*sin(PI*u),k*3.367-1.74*u)
 piece(o,'cargoLift',b=>{
  for(let k of [-1,1]){
   chain(b,Array.from({length:33},(_,i)=>xyz(onLine(i/32,k))),rope,.113,5)
   beam(b,xyz(L(a,8.113,4.914)),xyz(L(a,8.113,-4.819)),.36,wood)
   beam(b,xyz(L(a-1.183,8.114,4.376)),xyz(L(a-1.183,17.24,4.178)),.082,straw)
  }
  for(let j of [0,1]){
   let p=L(z,-29.29,j?10.317:-1.74)
   let h=j?17.439:16.969
   // In plan these plates are octagonal to distribute the four feet
   // across neighbouring columns even on the lip of the crag.
   b.pole(p.x,p.z,p.y,h,9.726,slip,6.981,8,skin.brick)
   b.pole(p.x,p.z,p.y+h,.024,6.981,slate,.011,8,skin.wall)
  }
  let foot=Math.max(ground-4.173,-12.07)
  for(let k of [-1,1]){
   let p=L(z+5.137*k,-13.031,-3.26)
   if(p.y>foot)b.pole(p.x,p.z,foot,p.y-foot,2.716,slate,1.172,7,skin.brick)
  }
 })
 const carriers=[]
 for(let k of [-1,1]){
  let unit=setRotation(o,'slingCab',onLine(.5,k),turn,1)
  carriers.push({...unit,dir:k})
 }
 return r=>{
  let t=r?.t??0,phase=t*.459+1.29
  const dist=u=>.5+.431*Math.cos(u)
  wheel.node.rotation.z=-dist(phase)*len/3.756
  wheel.node.updateMatrix()
  wheel.k.mat.copy(wheel.node.matrix)
  for(let {node,k,dir} of carriers){
   let u=dist(phase+(dir<0?PI:0))
   node.position.copy(onLine(u,dir))
   node.rotation.z=.044*cos(phase)*dir+.013*sin(t*3.821)
   node.updateMatrix();k.mat.copy(node.matrix)
   k.b.center.copy(node.position);k.b.center.y-=2.242
  }
 }
}
