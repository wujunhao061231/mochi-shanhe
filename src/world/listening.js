import * as T from 'three'
import {PI,TAU,geom,mesh,color} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {rainGallery} from '../surfaces.js'
import {pond} from './lotus.js'

const pair=[-1,1],ink='#283237',tile='#444c4c',wood='#694333',dark='#392d27',red='#813524',teal='#285f5d',gold='#ac7945',stone='#677174',silver='#cad0bf',wall='#e8e7da'
const {cos,sin}=Math
function bracket(b,x,h,z,k,c){
 for(let j=0;j<4;j++){
  let w=1.142+j*.509,H=h+j*.237
  b.prism(x,H,z,w,.177,.57,j===3?gold:c)
  b.prism(x,H,z,.55,.217,w*.872,dark)
  for(let i of pair){
   b.prism(x+i*w*.413,H+.137,z,.194,.14,.477,c)
   b.prism(x,H+.131,z+i*w*.37,.412,.139,.148,wood)
  }
 }
 beam(b,[x,h-1.174,z],[x-2.169*k,h+.859,z],.146,c,.159,6)
 beam(b,[x,h-.673,z],[x-2.09*k,h+1.091,z],.071,gold,.044,6)
}
function truss(b,mode){
 let c=[red,teal,wood][mode]
 for(let k of pair){
  let x=6.21*k
  b.clad(skin.brick,x,-15,0,1.427,15.216,1.317,stone)
  b.pole(x,0,.207,.315,.601,silver,.567,9)
  b.pole(x,0,.452,.639,.388,ink,.449,9)
  b.pole(x,0,1.079,6.06,.334,c,.307,12,skin.wood)
  for(let h of [1.071,1.261,5.434,6.371])b.pole(x,0,h,.073,.359,gold,.348,10)
  bracket(b,x,6.617,0,k,c)
  b.pole(k*4.641,0,6.702,1.011,.027,ink,.034,4)
  b.lantern(k*4.641,6.397,0,mode===1?'#f8b356':'#d54624',.843)
  beam(b,[k*6.21,7.613,0],[0,10.27,0],.175,dark,.185,7)
  b.prism(k*3.33,7.636,0,.251,1.319,.341,red)
  for(let i of pair){
   let z=i*.209
   for(let j=0;j<4;j++){
    let a=x-k*(2.75+.889*j)
    b.prism(a,7.636,z,.114,.514,.063,teal)
   }
   b.prism(k*3.374,8.231,z,6.493,.173,.093,gold)
  }
 }
 b.clad(skin.lintel,0,7.346,0,16.357,.427,.419,teal)
 b.prism(0,7.263,0,16.311,.09,.51,gold)
 b.prism(0,8.091,0,11.61,.179,.421,c)
 b.prism(0,8.281,0,.292,2.071,.29,c)
 b.prism(0,7.813,0,2.901,.411,.321,dark)
 for(let i of pair){
  let z=i*.263
  b.clad(skin.lintel,0,7.028,z,3.67,1.143,.241,c)
  b.prism(0,6.976,z,3.869,.109,.292,gold)
  b.prism(0,8.034,z,3.988,.086,.297,gold)
 }
}
function gable(b){
 for(let k of pair){
  const end=[k*8.414,8.356,0]
  let list=[[0,10.671,0],[k*2.775,9.077,0],[k*6.4,8.083,0],end]
  carved(b,list,ink,.191,7,6)
  for(let j=0;j<3;j++){
   let a=list[j],d=list[j+1]
   b.quad(a,d,[d[0],7.771,0],[a[0],7.771,0],wall,.781,skin.plaster)
  }
  carved(b,[[k*7.1,8.093,0,.144],end,[k*9.041,8.717,0,.103],[k*9.227,9.466,0,.018]],tile,.157,6,4)
  b.pole(k*8.117,0,7.514,.671,.039,ink)
  b.pole(k*8.117,0,7.122,.391,.211,gold,.121,7)
 }
 b.prism(0,10.477,0,.426,.379,.531,ink)
}
export function galleryModels(make,p,id){
 if(id!==4)return
 for(let i of [0,1,2])make('cloisterBeam'+i,b=>truss(b,i))
 make('cloisterGable',gable)
}
function waterThread(o,seeds){
 let R=rng(7814),pos=[],st=[],vs=[],ix=[]
 for(let {a,b} of seeds){
  for(let j=0;j<21;j++){
   let n=pos.length/3,u=(j+.416*R())/21,w=R(),r=R()
   for(let [x,y] of [[-1,0],[1,0],[1,1],[-1,1]]){
    pos.push(...a.map((a,k)=>mix(a,b[k],u)))
    st.push(x,y);vs.push(w,r)
   }
   ix.push(n,n+1,n+2,n+2,n+3,n)
  }
 }
 let geo=geom(pos,ix,st);geo.setAttribute('drop',new T.Float32BufferAttribute(vs,2))
 let m=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,depthWrite:false,forceSinglePass:true,uniforms:{rain:o.clock},
  vertexShader:`
   attribute vec2 drop;
   uniform float rain;
   varying float tint;
   void main(){
    float t=fract(drop.x+rain*(.873+drop.y*.731));
    vec3 p=position;
    p.x+=.068*sin(24.*drop.x+rain)*t;
    p.y-=t*t*9.724+uv.y*(.17+drop.y*1.129);
    vec4 v=viewMatrix*vec4(p,1.);
    v.x+=uv.x*(.014+.015*drop.x);
    tint=(1.-smoothstep(21.,72.,-v.z))*(1.-smoothstep(.797,.956,t))*(.38+.33*drop.x)*(.916-.373*uv.y);
    gl_Position=projectionMatrix*v;
   }`,
  fragmentShader:`
   varying float tint;
   void main(){gl_FragColor=vec4(.91,.967,.987,tint);}
  `
 })
 let drops=mesh(o.scene,geo,m)
 drops.renderOrder=1
}
function panel(C,A,B,k,n=0){
 let inlay=n%2===0
 let pos=(u,h,offset=0)=>{
  let a=A.pt(6.29*k,h,offset*k),b=B.pt(6.29*k,h,offset*k)
  return a.map((s,i)=>mix(s,b[i],u))
 }
 let layer=(z,t,d,v,c)=>{
  C.quad(pos(0,z,d),pos(1,z,d),pos(1,t,d),pos(0,t,d),c,v,skin.wood)
 }
 layer(-12,.03,.15,.869,stone)
 layer(.01,.81,.081,.854,teal)
 layer(5.81,7.362,.051,.946,wood)
 if(inlay){
  // A begonia-shaped perforation, opened onto the stream.
  for(let j=0;j<32;j++){
   let u=j*TAU/32,v=(j+1)*TAU/32
   let p=(a,k=.98,z=0)=>{
    let c=cos(a),s=sin(a)
    let h=.883+.067*cos(a*4)
    let scale=k===2?1/Math.max(Math.abs(c),Math.abs(s)):k*h
    return pos(.5+.5*c*scale,3.315+s*2.529*scale,z)
   }
   C.quad(p(u),p(v),p(v,2),p(u,2),wall,.957,skin.plaster)
   C.quad(p(u,1,-.029),p(v,1,-.029),p(v,.937,-.054),p(u,.937,-.054),dark)
   C.quad(p(u,.937,-.054),p(v,.937,-.054),p(v,.937,.169),p(u,.937,.169),wood)
  }
  for(let i of pair)for(let u of [0,.103,.189]){
   beam(C,pos(.5+i*u,1.647),pos(.5+i*u,2.113),.038,red)
   beam(C,pos(.5+i*u,4.565),pos(.5+i*u,5.073),.038,red)
  }
  for(let h of [2.113,4.565])beam(C,pos(.187,h),pos(.813,h),.045,dark)
 }else{
  for(let j=0;j<9;j++){
   let u=.118+.096*j
   beam(C,pos(u,.775),pos(u,1.678),.056,red)
   beam(C,pos(u,4.873),pos(u,5.94),.064,wood)
  }
  for(let h of [1.589,1.813,4.862,5.113])beam(C,pos(0,h),pos(1,h),.062,dark)
 }
}

export function listeningGallery(o){
 let {t,at,terrain,clear,lights,mark}=o,f=t.forks[2]
 let seeds=[]
 function bay(d0,d1,n,mode){
  let P=d=>t.sample(f.s+d/f.scale,0,0,{},3)
  let ready=[]
  for(let j=0;j<=n;j++){
   let d=mix(d0,d1,j/n),p=P(d),w=p.width,sx=(w+1.625)/6.21,sy=mode===2?1.081:1
   let pt=(u,h,bias=0)=>{
    let x=u*sx+bias
    return [p.x+p.right*x,p.y+h*sy+p.bank*x,p.z+p.sin*x]
   }
   let ok=true
   for(let k of pair){
    let [x,y,z]=pt(7.337*k,0)
    if(!clear.rim({x,y,z},3.612,3))ok=false
   }
   if(ok){
    at('cloisterBeam'+mode,p,-p.heading,sx,sy,1,p.bank,p.pitch)
    for(let k of pair){
     let [x,y,z]=pt(4.64*k,6.397)
     lights.push({x,y,z})
     mark({x,z},3.842)
    }
   }
   ready.push({pt,p,d,ok,sx,sy})
  }
  let start=null
  piece(o,'cloisterRoof'+mode,C=>{
   for(let j=0;j<=n;j++){
    let {pt,p,ok,d,sy,sx}=ready[j]
    if(!ok)continue
    let left=!j||!ready[j-1].ok,right=j===n||!ready[j+1].ok
    if(left||right)at('cloisterGable',p,-p.heading,sx,sy,1,p.bank,p.pitch)
    if(left)start=d
    if(right&&d-start>3){
     let half=(d-start)*.5/f.scale
     t.shelters.push({s:f.s+(start+d)*.5/f.scale,back:half,front:half,h:7.167*sy,route:3})
    }
    if(left)continue
    let A=ready[j-1],B=ready[j]
    for(let k of pair){
     let row=(x,h,y,z,c,grade=1,tileCode=skin.wood)=>{
      C.quad(A.pt(k*x,h),B.pt(k*x,h),B.pt(k*y,z),A.pt(k*y,z),c,grade,tileCode)
     }
     row(5.097,-.256,8.467,-.256,stone,.43,skin.brick)
     row(5.097,-.273,5.097,.107,dark)
     row(5.097,.107,8.467,.107,stone,1.11,skin.wall)
     row(8.467,.107,8.467,-.269,ink)
     let board=[[0,10.443],[2.775,8.967],[6.4,8.012],[8.576,8.362]]
     for(let i=1;i<board.length;i++){
      let [x,h]=board[i-1],[y,z]=board[i]
      row(x,h,y,z,i===2?tile:ink,1,skin.tile)
      row(x,h-.273,y,z-.273,mode===0?wood:dark,.867)
     }
     for(let x of [1.172,2.448,3.621,4.823,6.642,7.921,8.46]){
      let h=x<2.775?10.122-.53*x:x<6.4?8.654-.267*(x-2.775):7.724+(x-6.4)*.154
      beam(C,A.pt(k*x,h),B.pt(k*x,h),x>8?.149:.074,x>8?tile:red)
     }
     row(8.576,8.362,8.576,7.997,ink)
     row(5.956,7.814,5.956,7.344,teal,.935,skin.lintel)
     row(6.511,7.883,6.511,7.331,teal,.865,skin.lintel)
     row(5.916,7.337,6.536,7.337,gold)
     row(5.944,7.046,5.944,7.337,wood)
     for(let i=0;i<7;i++){
      let at=(x,y)=>A.pt(k*x,y).map((a,n)=>mix(a,B.pt(k*x,y)[n],i/7))
      beam(C,at(5.863,7.806),at(8.604,8.035),.084,ink)
     }
     if(mode===1&&j%7!==2||mode===2&&k===1&&j%6<4||mode===0&&k===-1&&j%5===1)panel(C,A,B,k,j+(k<0?1:0))
     else{
      for(let h of [.351,1.274])beam(C,A.pt(k*7.188,h),B.pt(k*7.188,h),.077,wood)
      for(let u of [.083,.383,.683,.982]){
       let pt=y=>A.pt(k*7.188,y).map((a,n)=>mix(a,B.pt(k*7.188,y)[n],u))
       beam(C,pt(.046),pt(1.485),.131,teal,.121,7)
       beam(C,pt(1.461),pt(1.632),.121,gold,.046,7)
      }
     }
     seeds.push({a:A.pt(k*8.597,8.057),b:B.pt(k*8.597,8.057)})
    }
    beam(C,A.pt(0,10.476),B.pt(0,10.476),.23,ink)
   }
  })
 }
 // The first run has long open sides. Between the two bends the wall
 // alternates wooden rail screens with flower-shaped windows.
 for(let i=0;i<rainGallery.length;i++)bay(...rainGallery[i],i)
 waterThread(o,seeds)
 for(let [s,e,x] of [[3902,4272,-12.323],[3907,4140,23],[4166,4327,24.181],[4281,4396,-14.752]]){
  pond(at,t,terrain,clear,s,e,x,3,1.091)
 }
}
