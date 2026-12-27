import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {beam,chain} from './toolkit.js'
import {story,vault,balcony,lintel} from '../gates.js'

const snow='#eaf3ff',frost='#acc7e5',slate='#556984',lapis='#384a66',ink='#17293e'
const oak='#5a3224',red='#963323',gold='#d9a357',lit='#ffbf68',paper='#f9d499'
const both=[-1,1]

function pennon(b,x,y,z,side,size){
 b.pole(x,z,y,size*6.14,.162*size,oak,.087*size,7,skin.wood)
 b.pole(x,z,y+size*5.938,.557*size,.169*size,gold,.012*size,8)
 let point=(u,v)=>[x+u*3.1*size*side,y+(5.873-2.251*v-.446*u+.266*Math.sin(u*PI*2)-.25*u*v)*size,z+size*(.786*u+.21*Math.sin(u*PI*2.9-v*.83))]
 for(let j=0;j<7;j++)for(let [l,h,c] of [[0,.055,gold],[.055,.948,red],[.948,1,gold]]){
  let a=j/7,e=(j+1)/7
  b.quad(point(a,l),point(a,h),point(e,h),point(e,l),c,.873+.184*Math.cos(j),skin.cloth)
 }
}
function notches(b,x,y,z,n,span,k,s=1.0,side=false){
 b.clad(skin.brick,x,y,z,side?span:.86,s*.616,side?.86:span,lapis)
 for(let i=0;i<n;i++){
  let d=span*((i+.5)/n-.5)
  let X=x+(side?d:0),Z=z+(side?0:d)
  let len=span*.547/n
  b.clad(skin.brick,X,y+s*.557,Z,side?len:.93,s*.976,side?.93:len,slate)
  b.prism(X,y+1.451*s,Z,side?len+.136:1.12,s*.222,side?1.14:len+.136,frost)
  b.prism(X,y+1.641*s,Z,side?len+.239:1.18,s*.098,side?1.17:len+.239,snow,1,.89)
 }
}
// Each firing port has a recessed, elliptical reveal. The deep blue of
// the inner surface keeps the opening distinct from the snow on the sill.
function windows(b,y,span,half,n,count,k,side=false,night=true){
 let step=span/n,r=step*.211
 const pt=(x,h,d)=>side?[k*(half+d),y+h,x]:[x,y+h,k*(half+d)]
 const quad=(x,w,h,H,z,c,layer=0,fac=1)=>b.quad(pt(x-w*.5,h,z),pt(x+w*.5,h,z),pt(x+w*.5,H,z),pt(x-w*.5,H,z),c,fac,layer)
 for(let i=0;i<n;i++){
  let centre=step*(i+.5)-span*.5
  let bright=night&&(i+count)%3!==1
  let glow=bright?(i%2===1?lit:'#d6763f'):ink
  quad(centre,r*2.43,-.06,2.24,.029,glow,bright?skin.lattice:0,1.019)
  for(let j of both){
   let x=centre+r*j
   b.quad(pt(x-r*.19*j,0,.014),pt(x,0,.446),pt(x,1.238,.446),pt(x-r*.19*j,1.238,.014),ink)
   quad(x+.114*j,.227,-.088,1.258,.448,slate,skin.wall,1.17)
  }
  const round=(a,m,z)=>pt(centre+m*Math.cos(a),1.238+(m+.013)*Math.sin(a),z)
  for(let l=0;l<8;l++){
   let a=l*PI/8,e=(l+1)*PI/8
   b.quad(round(a,r,.447),round(e,r,.447),round(e,r+.253,.448),round(a,r+.253,.448),l%2?'#8296ae':'#708196',1,skin.wall)
   b.quad(round(a,r,.447),round(e,r,.447),round(e,r*.815,.024),round(a,r*.815,.024),ink)
   let cover=(c)=>pt(centre+(r+.248)*Math.cos(c),2.368,.32)
   b.quad(round(a,r+.25,.445),round(e,r+.25,.445),cover(e),cover(a),slate)
  }
  let [x,h,z]=pt(centre,-.24,.27)
  b.prism(x,h,z,side?.743:2*r+.473,.231,side?r*2+.473:.743,lapis)
  b.prism(x,h+.182,z,side?.88:r*2+.518,.112,side?r*2+.518:.88,snow)
 }
}
function tower(b,p,kind){
 let roof=kind===1,fire=kind===2
 let w=fire?10.74:roof?14.53:12.82,d=fire?10.74:11.317
 b.clad(skin.brick,0,-18,0,w+3.128,21.911,d+3.137,lapis,.986,.861)
 b.clad(skin.brick,0,3.747,0,w+.817,1.913,d+.817,slate,.941,.96)
 b.prism(0,5.453,0,w+1.186,.249,d+1.186,ink)
 b.prism(0,5.671,0,w+1.167,.169,d+1.167,frost)
 b.clad(skin.brick,0,5.81,0,w,4.413,d,slate)
 for(let k of both){
  windows(b,6.811,w-2.118,d*.5,roof?4:3,1,k,false,!fire)
  windows(b,6.811,d-1.921,w*.5,3,2,k,true,roof)
 }
 let crown=10.268
 for(let j=0;j<3;j++)b.prism(0,9.737+.204*j,0,w+.341*j+.549,.249,d+.341*j+.549,j===2?snow:j===0?ink:slate)
 for(let k of both){
  notches(b,(w*.5+.232)*k,crown,0,4,d+.41,k)
  notches(b,0,crown,(d*.5+.269)*k,5,w+1.415,k,1,true)
 }
 if(roof){
  story(b,p,0,10.901,0,w*.676,d*.664,3.69,'night',false)
  pennon(b,-w*.448,10.592,3.39,-1,.94)
 }else if(!fire)pennon(b,w*.29,10.412,2.71,1,1.03)
 if(fire){
  b.pole(0,0,10.201,1.512,3.0,'#594542',2.69,11,skin.rock)
  b.pole(0,0,11.681,.711,2.836,ink,3.022,11)
  for(let j=0;j<9;j++){
   let a=TAU*j/9
   let start=[Math.cos(a)*2.62,12,Math.sin(a)*2.62]
   let end=[Math.cos(a+.88)*.748,14.41+.336*Math.sin(j),Math.sin(a+.88)*.748]
   beam(b,start,end,.391,j%2===0?'#833a25':'#5d3327',.253,6,skin.wood)
  }
  b.pole(0,0,12.211,.342,2.698,'#fa7139',2.473,11)
 }
}
function wingGate(b,p,kind){
 let pass=kind==='pass',citadel=kind==='citadel',depth=pass?15.66:citadel?21.413:10.29
 let h=pass?10.172:citadel?13.922:11.336
 let out=pass?27.8:citadel?47.27:39.47
 let span=pass?15.32:24.171
 vault(b,p,span,pass?5.678:6.124,pass?3.05:4.416,h,depth,out,true)
 for(let k of both){
  let x=k*(span+out)*.25,core=(out-span)*.5
  b.clad(skin.brick,x,-29,0,core+2.464,20.699,depth+2.464,lapis,1,core/(core+2.341))
  b.clad(skin.brick,x,-11,0,core,11.02,depth,lapis)
  for(let l of both)for(let j of [-1,1]){
   let z=l*(depth*.5-1.153)
   let xx=k*(span*.5+.26)
   b.lantern(xx,4.931,z+j*.252,lit,1.46)
  }
  if(!citadel)notches(b,0,h+.526,k*depth*.5,pass?10:14,out+.67,k,.97,true)
  notches(b,k*(out-.196)*.5,h+.526,0,Math.round(depth/2.594),depth,k)
 }
 if(citadel){
  b.clad(skin.brick,0,h+.449,0,out-.37,4.625,depth-.347,slate)
  for(let k of both){
   windows(b,h+1.62,out-2.07,(depth-.347)*.5,12,0,k)
   windows(b,h+1.62,depth-2.15,(out-.37)*.5,5,0,k,true)
   notches(b,0,h+5.164,k*(depth-.292)*.5,16,out+.58,k,1,true)
   notches(b,k*(out-.196)*.5,h+5.164,0,7,depth,k)
   pennon(b,k*19.846,h+5.134,6.914,k,1.674)
  }
  b.prism(0,h+4.915,0,out+1.07,.283,depth+.877,snow)
  story(b,p,0,h+5.733,0,29.13,12.776,5.608,'night',true)
  story(b,p,0,h+12.599,0,22.94,9.816,4.711,'night',true)
 }else if(pass){
  story(b,p,0,h+1.109,0,15.955,9.27,3.827,'night',true)
  for(let k of both)pennon(b,k*11.77,h+.611,4.27,k,1.114)
 }else{
  for(let k of both){
   let x=k*13.146
   story(b,p,x,h+.998,0,7.377,6.847,3.358,'night',false)
   pennon(b,k*5.936,h+.551,1.737,k,1.362)
  }
 }
 for(let l of both)for(let z=-.5*depth+3.241;z<depth*.5;z+=4.233){
  let x=l*span*.5
  b.prism(x,1.118,z,.677,4.776,.221,ink)
  b.prism(x,1.474,z,.721,.35,.451,gold)
  b.clad(skin.brick,x*.995,0,z,1.29,.852,1.414,p.rock,.743,.854)
  b.lantern(x*.928,4.066,z,p.lantern,1.548)
 }
 const hFace=pass?9.557:citadel?12.174:10.905
 b.prism(0,hFace-1.38,.5*depth+.336,10.414,2.782,.709,ink)
 b.prism(0,hFace-1.133,.5*depth+.724,9.426,2.323,.218,gold)
}

export function outpostModels(make,p,id){
 if(id!==3)return
 ;['turret','picket','bale'].forEach((name,i)=>make(name,b=>tower(b,p,i)))
 for(let key of ['pass','citadel','twinSong'])make('yanguan_'+key,b=>wingGate(b,p,key))
 make('talusBase',b=>{
  b.clad(skin.brick,0,-1,0,18.416,1.137,16.806,lapis,.946,.884)
 })
 make('townLedge',b=>b.clad(skin.brick,0,-21.087,0,22.856,21.086,13.971,ink,.985,.875))
 make('barbican',b=>{
  b.clad(skin.brick,0,-22,0,13.418,24.061,12.813,lapis,.905,.797)
  b.clad(skin.brick,0,1.413,0,11.66,2.176,11.412,slate)
  b.clad(skin.wall,0,3.367,0,12.212,.28,12.111,ink)
  b.prism(0,3.589,0,12.427,.167,12.364,snow)
  story(b,p,0,4.136,0,8.746,7.46,3.647,'night',false)
 })
 make('garrison',b=>{
  b.clad(skin.brick,0,-11,0,19.246,12.122,10.926,slate)
  story(b,p,0,1.429,0,17.471,9.338,4.617,'night')
 })
 make('drumHouse',b=>{
  b.clad(skin.brick,0,-28,0,9.736,27.978,9.464,slate,.947,.742)
  b.prism(0,-.829,0,8.627,.736,8.732,ink)
  b.prism(0,-.191,0,8.647,.26,8.767,snow)
  for(let k of both)for(let i of both){
   let x=k*3.445,z=i*3.323
   b.pole(x,z,-.087,6.383,.315,red,.246,9,skin.wood)
   b.pole(x,z,0,.644,.457,lapis,.383)
   lintel(b,p,x,5.422,z,.974)
   b.lantern(x-k*.721,4.451,z,p.lantern,1.544)
  }
  for(let k of both)balcony(b,p,0,.154,k*3.427,6.572,k)
  b.clad(skin.lintel,0,5.802,0,8.096,.824,8.136,oak)
  b.roof(0,6.622,0,11.779,10.889,3.309,snow,ink,true,.42)
  // Suspended wooden drum and bosses.
  const pt=(u,z,r)=>[Math.sin(TAU*u)*r,3.19+Math.cos(TAU*u)*r,z]
  for(let i=0;i<24;i++){
   let a=i/24,e=(i+1)/24
   for(let k of both){
    b.quad(pt(a,0,1.75),pt(a,k*1.032,1.46),pt(e,k*1.032,1.46),pt(e,0,1.75),red,.974+.34*Math.cos(TAU*a),skin.wood)
    b.quad(pt(a,k*1.036,1.428),pt(a,k*1.037,1.219),pt(e,k*1.037,1.219),pt(e,k*1.036,1.428),gold)
    b.quad(pt(a,k*1.022,1.47),pt(a,k*1.022,.009),pt(e,k*1.022,.009),pt(e,k*1.022,1.47),paper)
    if(i%2===0)beam(b,pt(a,k*1.058,1.351),pt(a,k*1.141,1.351),.072,ink,.049,7)
   }
  }
  for(let k of both)chain(b,[[k*.718,5.902,0],[k*1.544,5.067,.187],[k*1.211,4.212,0]],gold,.081,6)
 })
}

