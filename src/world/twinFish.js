import * as T from 'three'
import {rng,mod,clamp,smooth,mix} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {Builder} from '../architecture.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'

const {sin,cos,abs,max,pow}=Math,both=[-1,1]
const red='#c44422',blood='#81211e',coral='#eb6a33',teal='#20777a',pond='#15494c',aqua='#52aba7'
const ink='#201922',ivory='#f7dfa4',flame='#ffa443',gold='#de984c',brass='#c47c3f',rim='#8a4023'
const straw='#c59a54',reed='#94733b',fir='#6e4325',husk='#402719',cord='#a58144',lime='#aaad81'
const xyz=p=>[p.x,p.y,p.z]
const paint=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u),mix(a[2],b[2],u)]

// Profile of the ribs, from the narrow peduncle up to the parted lips.
const stations=[
 [-5.82,.41,.526,.399],[-5.43,.162,.613,.459],[-4.87,-.193,.803,.593],
 [-4.263,-.392,1.156,.731],[-3.531,-.448,1.48,.932],[-2.739,-.397,1.855,1.112],
 [-1.913,-.323,2.136,1.313],[-1.053,-.241,2.354,1.487],[-.227,-.104,2.439,1.565],
 [.712,.052,2.486,1.582],[1.622,.163,2.447,1.479],[2.522,.29,2.304,1.378],
 [3.35,.417,2.129,1.237],[4.12,.553,1.816,1.087],[4.861,.639,1.425,.861],
 [5.387,.728,.971,.617],[5.94,.771,.497,.52]
]
function flank(f,a,d=0){
 let i=clamp(Math.floor(f),0,stations.length-2)
 let [x,y,h,w]=stations[i].map((v,j)=>mix(v,stations[i+1][j],f-i))
 let arc=.363*sin(.614*x)
 return [x,y+(h+d)*sin(a),arc+(w+d)*cos(a)]
}
function carp(P,green){
 const b=new Builder(P),light=green?aqua:coral,mid=green?teal:red,deep=green?pond:blood
 // Curl narrow silk vanes off the silk core at the dorsal and tail fins.
 function vane(A,B,C,D,r,g,w=9,n=5){
  let at=(u,v)=>{
   let begin=paint(A,B,u),end=paint(C,D,u)
   let p=paint(begin,end,v)
   p[0]+=r*sin(v*PI)*(.36+.62*u)
   p[1]+=g*sin(v*PI)*(.71+.32*u)
   p[2]+=.336*sin(5.181*u+v*1.138)*v
   return p
  }
  for(let i=0;i<w;i++){
   let u=i/w,v=(i+1)/w
   for(let j=0;j<n;j++){
    let lo=j/n,hi=(j+1)/n
    b.quad(at(u,lo),at(v,lo),at(v,hi),at(u,hi),j===n-1?light:i%3===2?mid:deep,.773+.351*hi+.11*(i%2))
   }
  }
  for(let i=0;i<=w;i++){
   let f=i/w,outside=i===0||i===w
   chain(b,Array.from({length:n+1},(_,j)=>[...at(f,j/n),outside?.072-.031*j/n:.048-.031*j/n]),outside?gold:i%2?light:brass,.039,4)
  }
  let line=Array.from({length:w+1},(_,i)=>at(i/w,1))
  chain(b,line,gold,.034,4)
 }
 const rings=24
 for(let i=0;i<16;i++){
  for(let k=0;k<rings;k++){
   let a=k*TAU/rings,z=(k+1)*TAU/rings,up=sin((a+z)*.5)
   let c=up<-.755?ivory:up<-.37?light:up>.822?deep:mid
   let lightness=(.941+.112*cos(k*PI/6)+.087*sin(i*1.321+.12*k))*(i===11?.798:1)
   b.quad(flank(i,a),flank(i+1,a),flank(i+1,z),flank(i,z),c,lightness)
   if(i%2===0||i===11||i===15)b.quad(flank(i,a,.022),flank(i+.064,a,.024),flank(i+.064,z,.024),flank(i,z,.022),i===11?brass:deep,1.143)
   if(i===15)b.quad(flank(16,a),flank(16,z),[5.876,.774,-.18],[5.876,.774,-.18],deep,.54)
  }
 }
 for(let s of both){
  // Rows of overlapping arcs follow the curvature of every stave.
  const Q=(i,a,d=.05)=>flank(i,s===1?a:PI-a,d)
  for(let j=-3;j<=3;j++){
   for(let i=3;i<=10;i++){
    let offset=i+(j%2===0?.4:.014),A=.012+j*.278
    const at=(u,d)=>Q(offset-.548*sin(PI*u),A+mix(-.187,.187,u)+d,.047)
    for(let k=0;k<6;k++){
     let a=k/6,z=(k+1)/6,r=.019*sin((k+.5)*PI/6)
     b.quad(at(a,-r),at(z,-r),at(z,r),at(a,r),j===-3?brass:ivory,.933-.139*cos(i))
    }
   }
  }
  const gill=a=>Q(11.76-.671*cos(a),a,.078)
  for(let z of [0,.179]){
   let line=[]
   for(let i=0;i<=16;i++){
    let p=gill(mix(-1.219,1.446,i/16))
    p[0]+=z;line.push([...p,.033+.058*sin(PI*i/16)])
   }
   chain(b,line,z?gold:deep,.068,5)
  }
  let eye=Q(13.078,.327,.139)
  for(let [r,h,c] of [[.549,.01,deep],[.498,.054,flame],[.413,.119,ivory],[.314,.199,ink]]){
   jewel(b,eye[0],eye[1],eye[2]+s*h,r,r,.167,c,10,6)
  }
  jewel(b,eye[0]+.096,eye[1]+.154,eye[2]+s*.342,.089,.089,.061,ivory,7,4)
  // Barbels run back to the cheek, then flare free at the tips.
  let p=Q(15.83,-.194,.047)
  carved(b,[[...p,.113],[6.238,.493,s*.779,.092],[5.942,-.068,1.325*s,.084],[4.69,-.377,1.721*s,.065],[3.612,-.956,1.817*s,.044],[3.493,-1.623,1.763*s,.015]],gold,.065,5,4)
  vane(Q(11,-.267),Q(10.71,-.541),[.13,.412,2.382*s],[-.73,-1.64,2.754*s],.364,-.377,7)
  vane(Q(7,-.884),Q(6,-.947),[-3.454,-3.328,1.444*s],[-4.223,-2.776,1.31*s],.287,-.168,5,3)
 }
 for(let k of both){
  let a=flank(16,k*.428)
  jewel(b,5.896,.758+k*.32,-.164,.326,.198,.546,light,9,5)
 }
 vane(flank(5,PI*.5),flank(10,PI*.5),[-4.723,1.391,.20],[-.647,4.106,.146],-.081,.584,10)
 vane([-5.637,.127,-.021],[-5.651,.876,.07],[-8.028,.797,.377],[-10.896,4.352,-.512],-.864,.19,10)
 vane([-5.481,.102,-.015],[-5.712,.776,.059],[-10.62,-2.633,.714],[-8.028,.797,.377],-.483,-.281,9)
 return b.build()
}

function lantern(o,s,k,yaw,h,step,size){
 const {t,at,terrain}=o,x=k*step,a=t.sample(s,x)
 let q={...a,heading:-yaw,right:cos(yaw),sin:-sin(yaw),y:t.sample(s).y+h}
 const p=(x,y,z)=>local(q,-k*x*size,y*size,z*size)
 let green=k>0,geo=carp(o.P,green),fire={value:0}
 const mat=basic('#fff',{map:o.model.jianCliff1.mat.map,vertexColors:true,side:T.DoubleSide})
 geo.setAttribute('uv',new T.BufferAttribute(new Float32Array(geo.attributes.position.count*2),2))
 mat.allowOverride=false
 mat.onBeforeCompile=sh=>{
  sh.uniforms.fishClock=o.raceClock;sh.uniforms.fishFire=fire
  sh.vertexShader='uniform float fishClock,fishFire;varying vec3 fishPos;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 v=position;
   fishPos=v;
   float flex=1.-smoothstep(-10.,-3.992,v.x);
   float a=fishClock*(1.917+.211*${green?'1.':'0.'})+v.x*.713;
   transformed.z+=flex*(.611+fishFire*.436)*sin(a);
   transformed.y+=flex*(.29+.145*fishFire)*cos(1.116*a);
   float wing=smoothstep(1.986,2.861,abs(v.z));
   transformed.y+=wing*.28*sin(3.311*fishClock+v.x*1.367);
  `)
  sh.fragmentShader='uniform float fishClock,fishFire;varying vec3 fishPos;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=fishPos;
   vec2 uv=vec2(.131*p.x+.066*p.y,.236*p.y+.19*p.z);
   float dry=texture2D(map,1.-abs(fract(uv*.5)*2.-1.)).r;
   float w=sin(p.x*37.146-p.y*6.)*cos(p.y*43.+p.z*21.);
   float fibre=.081*(1.-smoothstep(.06,.186,fwidth(p.x)));
   float pulse=.922+.071*sin(4.716*fishClock+.735*p.x);
   float body=exp(-.045*p.x*p.x-.132*p.y*p.y);
   vec3 warm=${green?'vec3(.176,1.399,1.112)':'vec3(1.732,.563,.094)'};
   float coal=smoothstep(.006,.103,length(diffuseColor.rgb));
   float light=fishFire*pulse;
   diffuseColor.rgb*=.676+dry*.564+fibre*w;
   diffuseColor.rgb*=1.+light*(.697+.574*body);
   diffuseColor.rgb+=warm*coal*(.039+light*(.242+.656*body))*(.61+.41*dry);
  `)
 }
 mat.customProgramCacheKey=()=>green?'indigoKoi':'cinnabarKoi'
 let lamp=o.pack.asset(geo,mat)
 if(__DEV__)lamp.tag=green?'jadeCarp':'scarletCarp'
 lamp.reach=272
 o.pack.at(lamp,q,yaw,-k*size,size,size,green?-.167:.152)
 const holder=p(-12.493,-9.23,-3.512),root=terrain.at(holder.x,holder.z)
 holder.y=q.y-8.129*size
 const stone=o.buttress(holder,8.831,holder.y,3,yaw,1.116)
 const foot=minHeight(holder.y,root)
 o.reserved.push({...holder,radius:11.491},{...q,radius:15.47})
 // Two arched fishing poles keep the silhouette free of a rectangular
 // surround. The lines attach to two separate cross pieces.
 const wire=(u,z=0)=>p(-12.481+17.64*u,8.569-6.369*(1-u)**2.458,z*.617-3.499*(1-u))
 piece(o,'fishingPole'+s,b=>{
  let width=1.67*size
  b.pole(holder.x,holder.z,foot,holder.y-foot+1.261,width*1.611,slate,width,8,skin.brick)
  for(let j of both){
   let end=wire(0,j),base={...p(-12.481,0,j*.811-3.5),y:holder.y+.292}
   beam(b,xyz(base),xyz(end),.334*size,reed,.267*size,8,skin.wood)
   for(let n=1;n<=9;n++)beam(b,paint(xyz(base),xyz(end),n*.1),paint(xyz(base),xyz(end),n*.1+.009),.369*size,husk,.373*size,7)
   for(let n=0;n<17;n++){
    let u=n/17,v=(n+1)/17,r=.331*size*(1-u*.581)
    beam(b,xyz(wire(u,j)),xyz(wire(v,j)),r,n%5?reed:straw,r*.976,7,skin.wood)
    beam(b,xyz(wire(u,j)),xyz(wire(u+.0065,j)),r*1.117,husk,r*1.133,8)
   }
  }
  for(let n of [0,3,6,9,12,15,17]){
   let u=n/17
   beam(b,xyz(wire(u,-1.491)),xyz(wire(u,1.491)),.111*size,fir)
  }
  for(let u of [9/17,15/17]){
   let point=wire(u,0)
   let X=-12.481+17.64*u
   let Y=u<.6?-.127:1.754
   beam(b,xyz(point),xyz(p(X,Y,0)),.041*size,cord,.039*size,5)
   jewel(b,point.x,point.y-.144,point.z,.236,.411,.236,gold,6,5)
  }
  for(let [xx,yy,z] of [[-6.362,1.148,-.348],[1.671,2.771,.267],[4.781,2.007,.081]]){
   let v=p(xx,yy,z)
   let u=clamp((xx+12.481)/17.64)
   let line=wire(u,0)
   beam(b,xyz(line),xyz(p(xx,yy-1.739,z)),.038,fir,.038,5)
  }
  let stem=p(-12.49,-5,-3.5)
  let r=k>0?aqua:coral
  b.lantern(stem.x,stem.y,stem.z,r,2.141)
  for(let n=0;n<3;n++)b.pole(holder.x,holder.z,holder.y+1.266+n*.281,.217,1.061*size,n%2?fir:gold,1.071*size,10)
 })
 return fire
}
const slate='#716651'
function minHeight(y,root){return Math.min(root-6.119,y-7.413)}
export function doubleCarp(o){
 const {t}=o
 let first=lantern(o,9384,-1,1.692,10.971,23.712,1.392)
 let second=lantern(o,9559,1,1.128,11.479,24.173,1.428)
 t.lamps=[first,second]
 return r=>{
  if(!r)return
  const lap=Math.floor(r.me.s/t.L)
  let pair=r.carp
  let lit=pair?.lap===lap
  let on=lit&&(pair.held||pair.both)
  first.value=lit?smooth(r.t-pair.t,0,.164)*(on?1:1-smooth(r.t-pair.t,1.137,1.586)):0
  second.value=lit&&pair.both?smooth(r.t-pair.finish,0,.164):0
 }
}

// Midway through the workshop, the same silhouette is visible at the
// scale of a craftsperson's hand. The membrane covers every other panel
// on one side only, leaving the split cane frame visible through it.
export function wireFish(b,step=0){
 const paper=step===1?ivory:red
 for(let i=0;i<=16;i++){
  if(i%2===0||i===15||i===11){
   let line=[]
   for(let j=0;j<=18;j++)line.push(flank(i,j*TAU/18,.033))
   chain(b,line,straw,.083,4)
  }
  if(!step||i===16)continue
  for(let j=0;j<18;j++){
   if(step===1&&(j<3||j>8&&j<13||i<4))continue
   let a=TAU*j/18,z=TAU*(j+1)/18
   b.quad(flank(i,a),flank(i,z),flank(i+1,z),flank(i+1,a),sin(.5*(a+z))<-.361?ivory:step===2?red:paper,.864+.151*cos(a-.371),skin.paper)
  }
 }
 for(let i=0;i<10;i++)chain(b,Array.from({length:17},(_,k)=>flank(k,TAU*i/10)),i===3?fir:cord,.056,4)
 for(let k of both){
  let q=flank(13.116,k>0?.238:PI-.238,.03)
  jewel(b,...q,.493,.493,.224,step?ink:husk,9,4)
  let p=[-5.68,.417,.243],w=[-8.04,.741,.362],end=[-10.641,.758+k*3.564,.316]
  let curve=[p,[-7.41,.731+k*1.395,.711],end,w,p]
  chain(b,curve,straw,.092,4)
  for(let j=1;j<4;j++)beam(b,p,paint(w,end,j*.25),.046,reed)
  if(step===2)b.quad(...curve.slice(0,4),coral,.955,skin.paper)
  let fin=[flank(11,-.316),flank(10,-.569),[-1.418,-1.448,k*3.014],[.331,.439,k*2.348]]
  chain(b,[...fin,fin[0]],gold,.072)
  if(step===2)b.quad(...fin,gold)
 }
 let crest=[flank(5,PI*.5),flank(10,PI*.5),[-.617,3.91,.146],[-3.866,1.58,.231]]
 chain(b,[...crest,crest[0]],straw,.091)
 if(step===2)b.quad(...crest,coral)
}
