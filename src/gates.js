import {PI,TAU} from './util.js'
import {skin} from './craft.js'
import {rng,mix} from './data.js'

const gold='#e0b570',brass='#ad793d',ink='#2d2823',jade='#214449',ivory='#ded4b9',ochre='#a3512a',red='#872e21'
export function lintel(b,p,x,y,z,size=1){
 for(let j=0;j<3;j++){
  let w=(1.32+j*.848)*size,d=(1.33+j*.661)*size
  b.clad(skin.wood,x,y+.319*j*size,z,w,.222*size,.39*size,j%2?p.wood:p.roof)
  b.clad(skin.wood,x,y+(.164+.319*j)*size,z,.38*size,.208*size,d,p.wood)
  for(let k of [-1,1])b.prism(x+w*k*.403,y+(.204+j*.319)*size,z,.287*size,.171*size,.46*size,j%2?p.wood:p.rim)
 }
}
function tablet(b,p,y,z){
 b.clad(skin.wood,0,y-1.3,z-.436,9.98,2.586,.674,ink)
 b.prism(0,y-1.086,z-.093,9.162,2.174,.156,p.rim)
 for(let k of [-1,1]){
  b.clad(skin.rail,4.837*k,y-1.16,z-.038,.475,2.33,.193,p.wood)
  b.prism(4.746*k,y+1.268,z-.128,.352,.335,.46,p.rim,1,.325)
 }
}
function tie(b,p,cx,x,y,z=0,k=1){
 const a=[cx,y,z],e=[x,y+1.995*k,z]
 for(let r of [-1,1]){
  let d=z+r*.174
  b.quad([a[0],a[1],d],[e[0],e[1],d],[e[0],e[1]+.36,d],[a[0],a[1]+.45,d],p.wood,.927,skin.wood)
 }
 b.quad([cx,y,z-.174],[x,e[1],z-.174],[x,e[1],z+.174],[cx,y,z+.174],p.wood,.518)
}
export function balcony(b,p,x,y,z,width,side=1){
 b.clad(skin.wood,x,y,z,width,.218,.474,p.wood)
 b.clad(skin.rail,x,y+.189,z,width,.651,.196,p.roof)
 b.prism(x,y+.854,z,width,.141,.289,p.rim)
 let n=Math.round(width/1.548)
 for(let i=0;i<=n;i++){
  let q=x+width*(i/n-.5)
  b.prism(q,y,z,.142,1.166,.161,p.wood)
  b.prism(q,y+1.137,z,.165,.116,.17,p.rim,1,.49)
 }
}
export function story(b,p,x,y,z,w,d,h,theme,full=true){
 const pale=theme==='fog',night=theme==='night',pass=theme==='dusk'
 const lamps=night||pass,rim=pale?p.roof:p.rim
 let wall=pale?'#e0dfd1':night?'#774338':pass?'#873f25':'#c9a46c'
 let roof=night?'#c6d5e3':p.roof
 b.clad(skin.brick,x,y-.54,z,w+1.255,.681,d+.91,p.rock)
 b.prism(x,y-.1,z,w+1.287,.174,d+1.16,rim)
 b.clad(skin.plaster,x,y,z,w,h,d,wall)
 let n=Math.ceil(w/3.754)
 for(let k of [-1,1]){
  let face=z+d*.5*k
  for(let i=0;i<=n;i++){
   let xx=x+w*(i/n-.5)
   b.prism(xx,y,face,.25,h,.37,p.wood)
   if(i===n)continue
   let mid=xx+w*.5/n,length=w/n-.55
   b.prism(mid,y+.48,face+k*.057,length+.135,h-1.152,.181,ink)
   b.clad(lamps?skin.lattice:skin.screen,mid,y+.564,face+k*.131,length,h-1.352,.132,lamps?'#ecac65':'#666251')
   if(full&&(i===0||i===n-1||pass&&i%3===0)){
    b.lantern(mid,y+h-1.379,face+k*1.137,p.lantern,1.483)
   }
  }
  b.clad(skin.lintel,x,y+h-.862,face,w+.451,.756,.679,p.wood)
  if(full)balcony(b,p,x,y+.029,face+k*.59,w+.71,k)
  let side=x+w*.5*k
  for(let j=-1;j<=1;j++)b.clad(skin.screen,side,y+.657,z+j*d*.327,.135,h-1.531,d*.204,pale?'#56524b':'#bc8651')
 }
 b.roof(x,y+h-.12,z,w+3.716,d+3.136,h*.781,roof,rim,full,.623)
}

// Masonry bridge with an elliptical vault. Each voussoir continues all the
// way through the opening and has a pale carved border on the outside.
export function vault(b,p,span,spring,rise,wallTop,depth,out,cold=false){
 let r=span*.5,s=(out-span)*.25,tile=cold?'#586b81':p.stone
 let rear=depth*.5,segments=28,stone=cold?'#b2c6d7':'#c5b48e'
 for(let side of [-1,1]){
  b.clad(skin.brick,side*(r+s),-9,0,s*2,wallTop+9,depth,tile)
  b.clad(skin.wall,side*(r+s),spring-.51,0,s*2+.396,.62,depth+.37,p.rock)
  b.clad(skin.wall,side*(r+s),.445,0,s*2+.28,.373,depth+.71,stone)
 }
 const ring=(u,h=0,z=0)=>[(r+h)*Math.cos(u*PI),spring+(rise+h)*Math.sin(u*PI),z]
 for(let i=0;i<segments;i++){
  let a=i/segments,e=(i+1)/segments,tint=i%2?.84:1
  for(let k of [-1,1]){
   let z=rear*k,A=ring(a,0,z),B=ring(e,0,z)
   const C=[B[0],wallTop,z],D=[A[0],wallTop,z]
   b.quad(A,B,C,D,tile,.96,skin.brick,[A[0]/4,A[1]/3.4,B[0]/4,B[1]/3.4,C[0]/4,C[1]/3.4,D[0]/4,D[1]/3.4])
   let y=(rear+.125)*k
   b.quad(ring(a,0,y),ring(e,0,y),ring(e,1.062,y),ring(a,1.062,y),stone,tint,skin.wall)
   b.quad(ring(a,1.065,y),ring(e,1.065,y),ring(e,1.224,y),ring(a,1.224,y),p.rock,.95)
  }
  b.quad(ring(a,0,-rear-.127),ring(e,0,-rear-.127),ring(e,0,rear+.127),ring(a,0,rear+.127),p.rock,.692*tint,skin.brick,[0,0,.29,0,.29,depth/4.22,0,depth/4.22])
 }
 b.prism(0,wallTop-.031,0,out+.21,.425,depth+.65,p.rock)
 b.prism(0,wallTop+.366,0,out+.53,.191,depth+.863,cold?'#dbe9f1':p.rim)
}
function watch(b,p,cold){
 const cap=cold?'#dae7f6':p.rim,h=12.84,d=12.54,w=38.7
 vault(b,p,22.48,4.16,5.22,h,d,w,cold)
 for(let side of [-1,1]){
  for(let i=-7;i<=7;i++){
   if(Math.abs(i)===7)continue
   const x=i*2.766
   b.prism(x,h+.475,(d-.334)*.5*side,1.371,1.187,1.041,p.stone)
   b.prism(x,h+1.621,(d-.334)*.5*side,1.61,.257,1.15,cap)
  }
  if(cold){
   for(let k=0;k<3;k++){
    let x=side*(13.15+k*2.377)
    b.prism(x,6.055,d*.5,.874,2.462,.218,ink)
    b.prism(x,5.956,d*.5,1.201,.168,.68,cap)
   }
  }else{
   b.clad(skin.lintel,side*15.343,6.26,0,7.89,1.89,d+.31,jade)
   for(let k of [-1,1])b.lantern(side*15.721+k*2.31,6.281,d*.5+.81,p.lantern,2.18)
  }
 }
 story(b,p,0,h+.77,0,cold?13.86:23.3,8.78,4.72,cold?'night':'dusk')
 if(!cold)story(b,p,0,h+6.785,0,18.26,7.62,4.395,'dusk')
 else for(let k of [-1,1]){
  let x=14.517*k
  b.pole(x,0,h+.464,5.85,.124,p.wood,.076,7)
  b.pole(x,0,h+6.131,1.152,.18,p.rim,.001)
  b.quad([x,18.843,0],[x+k*3.185,18.185,.611],[x+k*2.865,16.31,1.222],[x,16.19,0],p.lantern,.89,skin.cloth)
 }
 tablet(b,p,10.805,d*.5+.788)
}
function temple(b,p,id){
 const rock=id===2,forest=id===6,rigid=id===5
 const wall=rock?'#ba6740':rigid?'#b8a286':p.wood
 const trim=rock?'#53afa3':rigid?'#63574d':p.rim
 const roof=rigid?'#544d45':p.roof
 for(let k of [-1,1]){
  for(let j=0;j<2;j++){
   let x=k*(10.97+j*5.667),h=j?6.73:9.414
   let w=rock?3.374:rigid?1.542:1.153,d=forest?5.186:3.176
   b.clad(skin.wall,x,-4.71,0,w+1.13,6.327,d+.766,p.rock,.865,.913)
   b.prism(x,1.336,0,w+.896,.415,d+.548,trim)
   b.clad(rock?skin.brick:rigid?skin.wall:skin.wood,x,1.72,0,w,h-1.313,d,wall)
   for(let t of [1.99,h-1.68,h-.75])b.prism(x,t,0,w+.208,.18,d+.23,trim)
   if(!j&&forest){
    for(let v of [-1,1])lintel(b,p,x,h-.63,v*2.36,1.013)
   }
   if(rock){
    for(let a=0;a<3;a++)b.clad(skin.seal,x,2.355+1.465*a,d*.5+.027,1.634,1.38,.097,'#e9b779')
   }
  }
  if(forest)tie(b,p,k*10.374,k*7.611,5.355,2.074)
  b.clad(rigid?skin.wall:skin.lintel,k*14.33,6.002,0,7.487,1.206,3.418,wall)
  b.roof(k*14.28,7.322,0,9.22,4.758,1.69,roof,trim,false,.77)
  if(rock){
   for(let i=0;i<4;i++){
    let h=4.364+(i%2)*.456
    b.quad([k*(13.36+i*.485),h,1.166],[k*(13.656+i*.485),h-.48,1.263],[k*(13.77+i*.485),6.434,1.112],[k*(13.31+i*.485),6.434,1.211],[red,jade,ivory,ochre][i])
   }
   b.pole(k*15.778,0,7.479,3.865,.248,brass,.041)
   for(let v of [8.16,8.74,9.331,9.91])b.pole(k*15.778,0,v,.422,.588,ivory,.092)
  }
 }
 let d=forest?5.86:3.74
 b.clad(rigid?skin.wall:skin.lintel,0,7.537,0,23.566,2.14,d,wall)
 b.prism(0,7.424,0,23.56,.188,d+.173,trim)
 b.prism(0,9.721,0,24.84,.291,d+.235,trim)
 if(!forest)b.roof(0,10.037,0,25.43,6.122,2.631,roof,trim,true,.745)
 if(rock)b.roof(0,11.779,0,14.736,4.158,1.774,roof,trim,true,.451)
 if(forest)story(b,p,0,10.147,0,22.86,6.06,3.78,'pass')
 if(rigid)for(let j=-5;j<=5;j++){
  b.prism(j*2.103,9.187,0,.483,.497,d+1.726,p.rock)
  b.prism(j*2.103,9.21,d*.5+.817,.322,.412,.078,p.rim)
 }
 tablet(b,p,8.524,d*.5+.615)
}
function garden(b,p){
 // Folded white walls, pierced round windows and two sets of black eaves.
 const chalk='#e3e4d6'
 for(let k of [-1,1]){
  const x=k*15.89
  b.clad(skin.plaster,x,-5,0,10.265,12.786,1.876,chalk)
  b.clad(skin.brick,x,-3.11,0,10.28,4.631,2.182,p.stone)
  b.clad(skin.wood,k*10.73,-4,0,.757,12.72,2.112,p.wood)
  b.roof(x,7.65,0,11.743,2.935,1.063,p.roof,p.roof,false,.81)
  for(let j=0;j<=8;j++){
   let xx=x+(j-4)*.472,h=Math.sqrt(4.325-(.472*(j-4))**2)
   b.clad(skin.screen,xx,4.616-h,1.004,.49,h*2,.086,'#849a92')
  }
  for(let j=0;j<28;j++){
   let t=j*TAU/28,v=(j+1)*TAU/28
   let edge=(r,t)=>[x+r*Math.sin(t),4.61+r*Math.cos(t),1.139]
   b.quad(edge(2.09,t),edge(2.09,v),edge(2.328,v),edge(2.328,t),p.roof)
  }
  for(let j=0;j<4;j++)b.prism(k*(19.82-j*.78),7.858+j*.387,0,.786,.568,2.978,p.roof)
  tie(b,p,10.593*k,8.632*k,5.22)
 }
 b.clad(skin.plaster,0,7.274,0,22.07,2.912,2.024,chalk)
 for(let y of [7.184,7.364,9.793])b.prism(0,y,0,22.197,.117,2.262,p.roof)
 b.roof(0,10.041,0,24.069,3.478,1.435,p.roof,'#5c6b6a',true,.836)
 tablet(b,p,8.596,1.669)
}
import {starGate} from './world/starGate.js'
import {ferryGate} from './world/jialing.js'
import {gateOfCedar} from './world/village.js'
import {portGate} from './world/port.js'
import {kilnGate} from './journeys/firedBrick.js'
export function gateways(make,p,id){
 make('portico',b=>{
  if(id===10)kilnGate(b)
  else if(id===1||id===3)watch(b,p,id===3)
  else if(id===4)garden(b,p)
  else if(id===6)ferryGate(b)
  else if(id===7)starGate(b)
  else if(id===8)portGate(b)
  else if(id===9)gateOfCedar(b)
  else temple(b,p,id)
 })
}
export function gateBoard(id){
 if(id===10)return [8.516,2.58]
 if(id===1||id===3)return [10.805,7.108]
 if(id===7)return [8.713,2.71]
 if(id===4)return [8.596,1.727]
 if(id===0)return [8.316,1.634]
 return [8.524,id===6?4.865:2.545]
}
