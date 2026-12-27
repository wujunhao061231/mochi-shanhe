import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {mix,rng,clamp,smooth,mod} from '../data.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {foamUnderKeel} from './boats.js'
import {tide} from '../jiangCurrent.js'

const pair=[-1,1]
const {abs,cos,sin,pow,max,min}=Math
const ochre='#d4933e',lotus='#ce4226',red='#8e2e1d',jade='#267365',pine='#173f3f',brown='#653622',black='#30292a',gold='#f1c36d',ivory='#f8e7b9',blue='#2a6487'

// Crosswise hull. Frames and deck binding are visible between the rope
// rail and the upturned bow, even while looking down from the high road.
function pram(b,type){
 const tint=[jade,red,blue][type]
 const prow=[1.036,1.622,.874][type],length=[6.617,8.023,5.271][type]
 for(let k of pair){
  const art=k===1?tint:type===1?jade:type===2?brown:red
  const form=(u,h,side)=>{
   const curve=pow(u,3.171)
   const lift=prow*curve
   const top=-.19+lift,low=-3.969+1.217*curve
   const beam=(.63+.41*sin(h*2.586))*(2.216-.181*u-1.733*pow(u,2.7))
   return [(9.656+u*(length+.55*h))*k,mix(low,top,h),side*beam]
  }
  const N=8
  for(let i=0;i<N;i++){
   const u=i/N,v=(i+1)/N
   for(let j of pair){
    let lo=0
    for(let [h,c] of [[.523,black],[.736,brown],[.904,art],[.938,gold],[1,art]]){
     b.quad(form(u,lo,j),form(v,lo,j),form(v,h,j),form(u,h,j),c,.807+.203*h,skin.wood)
     lo=h
    }
    let a=form(u,1,j),q=form(v,1,j)
    beam(b,a,q,.086,gold,.086,4)
    if(i%2===0){
     b.pole(q[0],q[2],q[1]-.317,.415,.096,black,.091,6)
    }
   }
   b.quad(form(u,1,-1),form(v,1,-1),form(v,1,1),form(u,1,1),i%2?'#a36937':'#925730',.927,skin.wood)
  }
  b.quad(form(1,.2,-1),form(1,.2,1),form(1,1,1),form(1,1,-1),art)
  for(let j of pair){
   let p=form(.839,.836,j)
   const disk=(r,c,n)=>{
    const dx=k*.088*n,dz=j*.109*n
    beam(b,[p[0]+dx,p[1],p[2]+dz],[p[0]+dx+.062*k,p[1],p[2]+dz+.081*j],r,c,.017,10)
   }
   disk(.422,black,.53)
   disk(.336,ivory,1.136)
   disk(.198,pine,1.72)
   let a=form(.571,.98,j),c=[k*11.25,-.517,j*2.139]
   beam(b,c,a,.075,black,.075,4)
   beam(b,[k*9.629,-.762,j*1.359],[k*13.712,-.435,j*1.159],.151,red,.139,4)
  }
  let tip=form(1,1,0)
  chain(b,[[...tip,.244],[tip[0]+.283*k,tip[1]+.393,0,.153],[tip[0]+.263*k,tip[1]+.743,0,.052]],art,.11,5)
  for(let dz of [-.627,.629])b.pole(k*12.651,dz,-.224,.677,.144,black,.126,6)
  for(let y of [.103,.246])beam(b,[k*12.647,y,-.979],[k*12.647,y,.982],.073,gold,.068,4)
  // Wound hawser and fender bound to the deck.
  b.detail=true
  for(let i=0;i<5;i++){
   let x=k*(11.647+.109*i)
   const v=(a)=>[x,-.437+.571*sin(a),2.212*cos(a)]
   for(let j=0;j<9;j++)beam(b,v(TAU*j/9),v(TAU*(j+1)/9),.061,j%2?ochre:'#cfad70',.064,3)
  }
  b.detail=false
 }
 b.clad(skin.wood,0,-3.226,0,21.577,1.654,3.471,black)
}

function pennon(b,style){
 const tint=[red,jade,blue][style]
 const hi=[5.751,6.914,5.334][style]
 const l=[6.241,7.413,6.615][style]
 b.pole(0,0,-.559,hi+.924,.154,brown,.083,8,skin.wood)
 b.pole(0,0,hi+.223,.422,.114,gold,.017,8)
 for(let h of [.424,.816,hi-1.728,hi-.36])b.pole(0,0,h,.138,.173,h<2?black:gold,.167,8)
 for(let j of pair)beam(b,[0,hi-1.061,0],[.162,-.143,j*1.441],.034,brown,.027,4)
 b.lantern(.246,1.71,.162,lotus,1.256)
 // A split swallowtail with narrow gold selvedges and a silver wake.
 const N=22
 const q=(u,v)=>{
  let taper=style===1?1-.086*u:1-.67*u
  const z=(l-1.348*(1-abs(v*2-1))*u**2)*u
  return [.217+.318*u-.447*sin(u*6.4)*u+.166*sin(7.*v+u*4.)*u,hi-1.092+2.076*(v-.5)*taper-.316*sin(PI*u)+.284*u,z]
 }
 let limits=[0,.048,.119,.198,.361,.474,.55,.769,.882,.953,1]
 for(let i=0;i<N;i++){
  let u=i/N,v=(i+1)/N
  for(let j=0;j<limits.length-1;j++){
   const a=limits[j],z=limits[j+1]
   const c=j===0||j===9?gold:j===2||j===7?style===1?'#77baa3':ochre:j===5&&i>4&&i<15?ivory:tint
   const bias=.126*sin(u*8)
   let lower=a+bias*sin(PI*a),upper=z+bias*sin(PI*z)
   const unit=(w,g)=>q(w,g+.126*sin(w*8)*sin(PI*g))
   b.quad(unit(u,a),unit(v,a),unit(v,z),unit(u,z),c,.919+.286*sin(u*9.+a),skin.cloth,[u,a,v,a,v,z,u,z])
  }
 }
}

// A projected brush of silk shares the same wind as the bow. We displace
// the whole selvedge together so adjacent strips never pull apart.
export function pennonPaint(mat,clock,wind){
 const before=mat.onBeforeCompile,key=mat.customProgramCacheKey()
 mat.onBeforeCompile=(sh,r)=>{
  before.call(mat,sh,r)
  sh.uniforms.oarTime=clock;sh.uniforms.lee=wind
  sh.vertexShader='uniform float oarTime; uniform vec3 lee;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   if(abs(tileCode.z-9.)<.1){
    vec3 base=instanceMatrix[3].xyz;
    float u=tileCode.x;
    float beat=base.x*.177+.123*base.z-4.11*oarTime+u*9.621;
    vec2 v=base.xz-lee.xy;
    float draft=lee.z*(1.-smoothstep(13.,34.,length(v)));
    transformed.x+=u*((.397+.31*draft)*sin(beat)+.214*cos(beat*1.743+u)+.418*draft);
    transformed.y+=u*(.259*cos(beat+.45)+.18*sin(beat*1.249)+.633*draft);
    transformed.z-=u*(.211*cos(beat)+.126*draft);
   }
  `)
 }
 mat.customProgramCacheKey=()=>key+'-ferrySilk'
 return mat
}

function wovenHood(b){
 for(let j=0;j<7;j++){
  const x=j*.428
  const p=(x,u)=>[x,.012+1.381*sin(u*PI),1.647*cos(u*PI)]
  for(let i=0;i<13;i++){
   let a=i/13,d=(i+1)/13
   b.quad(p(x,a),p(x+.43,a),p(x+.43,d),p(x,d),i%3===0?'#b4894a':'#caa260',.706+.31*sin(a*PI),skin.wood)
   if(j%2===0)beam(b,p(x,a),p(x,d),.064,brown,.062,5)
  }
 }
 for(let i of [-1,1])b.clad(skin.wood,1.46,-.218,i*1.541,3.381,.37,.32,pine)
}
export function boatLinks(make){
 for(let i=0;i<3;i++){
  make('bridgeCraft'+i,b=>pram(b,i))
  make('waveSilk'+i,b=>pennon(b,i))
 }
 make('rushHood',wovenHood)
}
export function moor(o){
 const {at,t,terrain,clear,pack,clock}=o,R=rng(987891)
 const foam=foamUnderKeel(pack,clock)
 const float=(name,s,x,h,r,m=1,n=m,l=m)=>{
  let p=t.sample(s,x,h);p.moor={s,x}
  at(name,p,-p.heading+r,m,n,l,p.bank,p.pitch)
 }
 for(let i=0;i<78;i++){
  let s=7444.3+i*6.6,p=t.sample(s),scale=p.width/9.58
  let j=i%7===2||i%7===5?1:i%4===1?0:2
  float('bridgeCraft'+j,s,0,0,0,scale,1,.837)
  for(let k of pair){
   let q=t.sample(s,k*14.7)
   at(foam,{...q,y:-1.949},-p.heading,4.352,1,2.166)
   const pick=i%8===1&&k===1||i%8===5&&k===-1
   if(i===2||i===76||pick||i===31&&k===1||i===51&&k===-1){
    let size=i===2||i===76?1.161:.857+.218*R()
    float('waveSilk'+(i===2?0:i===76?2:(i%3)),s,k*13.154,.031,k*.219,k*size,size,size)
   }else if(j===1&&k===(i%3===0?1:-1))float('rushHood',s,k*12.421,.222,0,k*.974,.941,.76)
  }
 }
 // Fishing craft beyond the tied boats leave the middle bay open. A low
 // flotilla in the distance draws the eye towards the return to land.
 for(let [s,x,f,v,a] of [[7368,46,1,1.663,-.54],[7437,-53,1,1.762,.629],[7511,-42,0,1.674,.772],[7533,41,1,1.514,-.613],[7580,51,0,1.33,.36],[7677,-46,1,2.183,.421],[7714,-32,0,1.391,.071],[7793,44,1,2.308,-.41],[7817,68,1,1.542,-.612],[7883,-31,0,1.391,.671],[7912,33,1,1.513,-.701],[7931,-59,1,2.089,.673],[7944,-81,1,1.474,.238],[7973,-42,0,1.674,-.338],[8014,58,1,1.484,-.492]]){
  let p=t.sample(s,x)
  if(!clear.rim(p,v*7.672)||terrain.at(p.x,p.z)>-2.004)continue
  let yaw=-p.heading+a
  at(f?'ferry':'skiff',{...p,y:-2.071},yaw,v)
  at(foam,{...p,y:-1.959},yaw,5.627*v,1,1.612*v)
 }
}
