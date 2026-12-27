import * as T from 'three'
import {PI,TAU,canvas,basic,texture,imgs} from '../util.js'
import {rng,smooth,clamp,mix} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {beam,chain,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
const {sin,cos}=Math
const deep='#20332a',bottle='#28523e',sepia='#61472f',straw='#baa161',dark='#332f28',green='#667b42',moss='#596635',white='#bec592',teal='#355d50',gilt='#b29658'
const jade=['#1b473c','#2c5442','#486b44','#617c42','#81a14d']
function leaves(){
 const g=canvas(512),R=rng(92277)
 function shoot(x,y,a,d,w,n){
  for(let i=0;i<7;i++){
   let X=x+d*.145*cos(a),Y=y+d*.145*sin(a)
   let k=R()<.5?-1:1
   g.lineWidth=Math.max(1.4,w);g.strokeStyle='#4a4a4a'
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
   w*=.852;a+=(.22-R()*.32);x=X;y=Y
   if(n>0&&i%2===1)shoot(x,y,a+k*(.362+.782*R()),d*.546,w*.719,n-1)
   if(n===0||i>3){
    for(let j=0;j<3;j++){
     g.save();g.translate(x,y);g.rotate(a+(j-1)*k*.322+.326+R()*.719)
     let l=51+71*R(),w=10+R()*9
     let c=Math.round(46+R()*201)
     g.fillStyle='rgb('+c+','+c+','+c+')'
     g.beginPath();g.moveTo(0,0)
     g.bezierCurveTo(l*.36,-w*.938,l*.62,-w*.84,l,w*.89)
     g.bezierCurveTo(l*.5,-w*.438,l*.39,w*.526,0,0)
     g.fill();g.restore()
    }
   }
  }
 }
 for(let i=0;i<4;i++)shoot(7,251,-1.04+i*.54,236+R()*84,5.4,2)
 return texture(g.canvas,false,4)
}
// A blank pocket at the base separates the small whorls. Lift the
// brush on the final stroke, leaving a curved sliver of dry paper.
function bambooSprig(){
 let g=canvas(512),R=rng(770188)
 function leaf(x,y,a,l,w,j){
  g.save()
  g.translate(x,y);g.rotate(a)
  let v=(R()-.542)*2.881*w
  let c=Math.round(60+R()*151)
  let turn=R()<.5?1:-1
  g.fillStyle='rgb('+c+','+c+','+c+')'
  g.beginPath()
  g.moveTo(0,0)
  g.bezierCurveTo(l*.37,-w*.981,l*.427,-w*1.126+v*.78,l,v+w*.531*turn)
  g.bezierCurveTo(l*.617,v+.342*w,l*.293,w,0,0)
  g.fill()
  if(j%4===0){
   g.globalCompositeOperation='destination-out'
   g.beginPath();g.moveTo(.529*l,v*.604-.18*w);g.quadraticCurveTo(l*.681,v,l,.59*v+w*.366*turn)
   g.lineWidth=1.631;g.stroke()
  }
  g.restore()
 }
 function pen(x,y,a,len,width,n){
  let direction=R()<.5?1:-1
  for(let j=0;j<5;j++){
   let X=x+.217*len*cos(a),Y=y+.217*len*sin(a)
   g.lineCap='round';g.lineWidth=width;g.strokeStyle='#606060'
   g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
   x=X;y=Y;a+=.136*direction+.132*(R()-.474);width*=.786
   if(j===1||j===3||j===4){
    if(n>0)pen(x,y,a+direction*(.343+R()*.517),len*.512,width*.811,n-1)
    if(n===0||j>3){
     let r=a+(.43+R()*.376)*direction
     for(let i=0;i<3;i++)leaf(x,y,r+(i-1)*.411,.696*len+R()*.49*len,11.178+R()*9.284,i+j)
    }
    direction*=-1
   }
  }
 }
 for(let i=0;i<3;i++)pen(4,238,-.756+.721*i,236+i*28,6.141,1)
 return texture(g.canvas,false,4)
}
export function bambooPigment(clock,thin=false){
 const m=basic('#fff',{map:thin?bambooSprig():leaves(),vertexColors:true,side:T.DoubleSide,alphaTest:.321,alphaToCoverage:true})
 m.allowOverride=false
 m.onBeforeCompile=sh=>{
  sh.uniforms.fluteTime=clock
  sh.vertexShader='attribute vec3 tileCode;uniform float fluteTime;varying vec3 marks;varying float tip;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   marks=tileCode;
   float h=max(0.,position.y*.0625);
   float beat=fluteTime*1.479+dot(instanceMatrix[3].xz,vec2(.336,.067));
   float w=h*h*sin(beat+.232*position.y);
   transformed.x+=.41*w;
   transformed.z+=.236*h*h*cos(beat*.651);
   if(marks.z>20.){
    transformed.z+=.196*marks.x*sin(4.991*fluteTime+.3*position.x+beat);
    transformed.y+=.162*marks.x*sin(3.327*fluteTime+position.z+beat);
   }
   tip=.87+.129*sin(beat*.15+instanceMatrix[3].x*.37+.78*position.z);
  `)
  sh.fragmentShader='varying vec3 marks;varying float tip;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   if(marks.z>20.){
    vec4 b=texture2D(map,marks.xy);
    diffuseColor.rgb*=tip*(.642+b.r*.944);
    diffuseColor.a*=b.a;
   }else diffuseColor.rgb*=tip*(.958+.108*sin(vMapUv.x*72.)+.047*cos(vMapUv.x*211.));
  `)
 }
 m.customProgramCacheKey=()=>'bamboo-breath'
 return m
}
function stems(b,i){
 let R=rng(455745+i*813),lean=i===0?-.53:i===1?-4.942:-7.471
 for(let j=0;j<3;j++){
  let h=14.581+R()*4.12-j*.492
  let x=(R()-.181)*1.571,z=j*.931-.925+R()*.681
  let dx=j===0?lean:lean*.449+(R()-.38)*3.786,dz=R()*5.78-2.771
  let base=.107+R()*.058
  let at=u=>[x+dx*u*u*u,h*u,z+dz*u*u+.257*sin(u*7.14)]
  let count=14+j
  let tone=jade[(i+j)%4]
  beam(b,[x,-6.733,z],at(0),base*1.321,tone,base,5,skin.wood)
  for(let m=0;m<count;m++){
   let u=m/count,v=(m+1)/count
   let r=base*(1-.797*u)
   beam(b,at(u),at(v),r,tone,r*.947,5,skin.wood)
   beam(b,at(v-.0038),at(v),r*1.126,m%2?straw:green,r,5)
   if(m<6||m>11||R()<.383)continue
   let q=at(v),a=R()*TAU,d=.741+R()*.989
   let end=[q[0]+d*cos(a),q[1]+.818,q[2]+d*sin(a)]
   beam(b,q,end,.041,deep,.017,3)
   for(let k=0;k<4;k++){
    let A=a+k*1.537,yaw=R()*.634-.217,l=2.851+R()*1.916,shade=R()>.5?3:2
    let p=(u,w)=>[end[0]+cos(A)*l*u+sin(A)*yaw*w,end[1]+.643*u+w*(1.381+R()*.463),end[2]+sin(A)*l*u-cos(A)*yaw*w]
    b.quad(p(0,-1),p(0,1),p(1,1),p(1,-1),jade[shade],.793+R()*.392,21)
   }
  }
 }
}
export function bambooModels(make,p,id){
 if(id!==4&&id!==6)return
 for(let i=0;i<3;i++)make('bambooInk'+i,b=>stems(b,i))
 make('bambooInkSmall',b=>{
  let R=rng(1220)
  for(let i=0;i<12;i++){
   let h=.736+R()*3.281,z=R()*3.4-1.73
   let at=u=>[.318*u*u+.095*sin(u*4.1+i),h*u,z+.42*sin(3.8*u+i)]
   chain(b,[at(-.16),at(.58),at(1)],i%2?deep:bottle,.031,3)
   for(let k=0;k<5;k++){
    let a=i*4.19+k*1.571,d=.827+.818*R(),stem=at(.496+.486*R())
    let pt=(u,w)=>[stem[0]+u*cos(a)*d,stem[1]+.41*u+w*.672,stem[2]+u*sin(a)*d+.31*w]
    b.quad(pt(0,-1),pt(0,1),pt(1,1),pt(1,-1),jade[1+i%3],.791+.317*R(),21)
   }
  }
 })
 if(id===6)return
 make('bambooShoot',b=>{
  const R=rng(28619)
  for(let j=0;j<14;j++){
   let x=(R()-.5)*1.741,z=(R()-.5)*3.767,h=.24+1.448*R(),r=.081+.104*R()
   for(let u=0;u<6;u++){
    let t=u/6,c=u>3?moss:u>1?'#956e3f':sepia
    b.pole(x,z,-.21+h*t,h*.263,r*(1-.757*t),c,r*(1-(t+.233)*.897),6)
   }
  }
 })
 make('bambooBell',b=>{
  b.pole(0,0,-1,7.6,.098,sepia,.091,7)
  for(let h of [1.12,4.76,5.84,6.271])b.pole(0,0,h,.096,.128,straw,.119,8)
  beam(b,[-2.114,6.124,0],[.883,6.124,0],.089,dark,.074,6)
  beam(b,[0,5.041,0],[-1.206,6.113,0],.068,green)
  for(let i=0;i<3;i++){
   let x=-1.995+i*.514,h=5.696-.283*i
   b.pole(x,0,h,.436+.283*i,.016,deep)
   b.pole(x,0,h-.441,.461,.234,i===1?'#bc6446':gilt,.131,9)
   b.pole(x,0,h-.453,.061,.251,sepia,.23,8)
   b.pole(x,0,h-.792,.369,.018,sepia,.027,5)
   jewel(b,x,h-.806,0,.066,.071,.066,gilt,5,4)
   b.quad([x-.113,h-.799,0],[x+.113,h-.799,0],[x+.19,h-1.438,.018],[x-.023,h-1.436,.034],i===1?'#d7d09d':'#b95131',1,skin.paper)
  }
 })
}

export function bambooLane(o){
 let {t,at,clear,terrain,mark,model}=o,f=t.forks[1],R=rng(612401)
 for(let j=0;j<3;j++)model['bambooInk'+j].reach=151
 model.bambooShoot.reach=94;model.bambooInkSmall.reach=106
 const ledges=[[18,101,-1],[83,232,-1],[247,354,-1],[53,153,1],[191,282,1],[297,341,1]]
 t.chimes=[]
 for(let [a,b,k] of ledges){
  const steps=Math.ceil((b-a)/3.362),grade=R()*.426
  const sample=(d,x=0)=>t.sample(f.s+d/f.scale,x,0,{},2)
  function curb(d){
   let p=sample(d)
   let y=p.y+p.width*p.bank*k
   let w=.375+5.542*smooth(Math.min(d-a,b-d),-3,14)
   let h=.108+grade+.248*cos(d*.171)+.072*R()
   let point=(u,H)=>{
    let x=k*(p.width+.427+u*w)
    return [p.x+p.right*x,y+H,p.z+p.sin*x]
   }
   let ok=clear.rim(sample(d,k*(p.width+.512+w*.5)),w*.54+1.092,2)
   return {p,point,w,h,y,ok}
  }
  let rows=Array.from({length:steps+1},(_,j)=>curb(mix(a,b,j/steps)))
  piece(o,'bambooPath'+a,C=>{
   for(let j=1;j<=steps;j++){
    let l=rows[j-1],r=rows[j]
    if(!l.ok||!r.ok)continue
    let A=l.point,B=r.point
    let side=(u,h,v,H,c,slot)=>{
     let a=A(u,h(l)),b=A(v,H(l)),d=B(u,h(r)),e=B(v,H(r))
     C.quad(a,b,e,d,c,.875+.18*R(),slot)
    }
    side(0,z=>-17,0,z=>z.h,teal,skin.brick)
    side(0,z=>z.h,.31,z=>z.h+.246,moss,skin.rock)
    side(.31,z=>z.h+.246,.731,z=>z.h+.081,'#637740',skin.rock)
    side(.731,z=>z.h+.081,1,z=>z.h-.427,moss,skin.rock)
    side(1,z=>z.h-.427,1,z=>-17,deep,skin.brick)
    if(j===1||!rows[j-2].ok)C.quad(A(0,l.h),A(1,l.h),A(1,-17),A(0,-17),deep,.862,skin.brick)
    if(j===steps||!rows[j+1].ok)C.quad(B(0,r.h),B(1,r.h),B(1,-17),B(0,-17),deep,.862,skin.brick)
   }
  })
  let bell=0
  for(let j=1;j<steps;j++){
   let {p,point,w,h,y,ok}=rows[j]
   if(w<4.49||!ok||!rows[j-1].ok||!rows[j+1].ok)continue
   let d=mix(a,b,j/steps)
   let th=-p.heading+(k<0?PI:0)
   for(let n=0;n<2;n++){
    let which=j%3===2||n?0:d>111&&d<212||d>287?2:1
    let [x,Y,z]=point(.419+.301*n+R()*.121,h-.183)
    let q={x:x+sin(p.heading)*(.946*R()-.473),y:Y,z:z-cos(p.heading)*(.946*R()-.473)}
    if(!clear.rim(q,3.559,2))continue
    let sz=1.019+.21*R(),l=.873+.2*R()
    at('bambooInk'+which,q,th+.431*R()-.221,l,sz,l,(R()-.551)*.201,(R()-.5)*.18)
    mark(q,.491)
    if(!n&&R()<.685){
     let [x,y,z]=point(.366,h+.074)
     at('bambooInkSmall',{x,y,z},th+.74*(R()-.5),.802,.26+R()*.737,1.112)
    }
    if(!n&&j%2===0){
     let [x,y,z]=point(.234,h+.12)
     at('bambooShoot',{x,y,z},th,.871,.87+R()*.511,.986)
    }
   }
   if(!bell&&j>steps*.374&&(!t.chimes.length||t.chimes.every(s=>Math.abs(s-f.s-d/f.scale)>43))){
    let [x,y,z]=point(.377,h)
    at('bambooBell',{x,y,z},th,1,1.126,1)
    t.chimes.push(f.s+d/f.scale);bell++
   }
  }
 }
 for(let [s0,s1,f,k,dist] of [[3159,3510,2,-1,15],[3097,3277,0,1,12],[2598,2687,0,-1,14],[3879,4181,3,1,14],[4149,4368,3,-1,17],[6817,6938,5,1,23]]){
  for(let s=s0;s<s1;s+=5.2+R()*4.371){
   let p=t.sample(s,k*(dist+14*R()),0,{},f)
   p.y=terrain.at(p.x,p.z)
   if(p.y<-1.771||!clear.rim(p,9.437)||o.near(p,2.847))continue
   at('bambooInk0',p,TAU*R(),1.165,.932+R()*.422,1.186)
  }
 }
}
