// 鹤渡云津. Both decks are playable. Sightlines from the lower one set the
// spring points of the long woven arch, from the upper one the tower spacing.
import {piece} from './fabrication.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {skin} from '../craft.js'
import {rng,smooth,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'

const red='#aa3a25',scarlet='#d2512b',ox='#74301f',pine='#195454',green='#23807a',dark='#2b2825',gold='#eaba6f',ash='#baa880',shell='#ffe5ac',grey='#9bada1'
const {cos,sin,pow,abs,max,min}=Math
const pair=[-1,1]
const ridge=(s,k,w)=>[s.x+s.right*k,s.y+s.bank*k+w,s.z+s.sin*k]

// The tower on each projection rests on corbel beams, outside the full
// lateral envelope of the track even at the maximum flying height.
export function flyingBay(make){
 make('yunPier',b=>{
  // Tapered cutwaters built in courses with a separate plinth for
  // each cluster. The pointed noses break the reflection at lake level.
  const oct=(x,z,r)=>[[-x,-z],[-.57*x,-z-2.34],[.57*x,-z-2.34],[x,-z],[x,z],[.57*x,z+2.34],[-.57*x,z+2.34],[-x,z]].map(a=>[a[0]*r,a[1]*r])
  const bed=(y,h,r,s,c,n)=>{
   const low=oct(5.68,6.207,r),hi=oct(5.68,6.207,s)
   for(let i=0;i<8;i++){
    let j=(i+1)%8,l=low[i],m=low[j],p=hi[i],q=hi[j],k=(p,d)=>[p[0],d,p[1]]
    let tone=.785+.168*cos(i*.841)+.023*sin(14*n)
    let w=Math.hypot(l[0]-m[0],l[1]-m[1])*.348
    b.quad(k(l,y),k(m,y),k(q,y+h),k(p,y+h),c,tone,skin.brick,[0,0,w,0,w,1,0,1])
    b.quad(k(p,y+h),k(q,y+h),[0,y+h,0],[0,y+h,0],c,1.127)
   }
  }
  bed(-2.6,2.96,1.269,1.174,'#405352',0)
  for(let j=0;j<9;j++){
   let f=1.191-.029*j
   bed(.354+j*.303,.267,f,f-.021,j%3===0?'#859087':'#717f76',j+1)
   bed(.614+j*.303,.051,f-.021,f-.035,'#465451',8)
  }
  bed(3.047,.136,1.03,1.08,grey,1)
  bed(3.181,.511,1,1,'#52635a',2)
  bed(3.682,.239,1.071,1.081,ash,1)
  bed(3.914,.158,1.021,1.019,pine,4)
  for(let k of pair){
   for(let j=0;j<3;j++){
    let u=(j-1)*3.01
    for(let d of pair){
     beam(b,[u,3.741,k*8],[u+d*1.675,3.073,k*7.46],.154,pine,.185,5)
     beam(b,[u,3.692,k*7.96],[u+d*1.67,3.094,k*7.46],.04,gold,.054,5)
    }
   }
   b.clad(skin.wood,0,7.95,k*4.85,8.273,.412,.683,pine)
   for(let u of pair)beam(b,[u*3.49,8.18,k*4.85],[0,11.59,k*4.85],.336,scarlet,.321,6)
   b.prism(0,8.341,k*4.85,6.829,.084,.837,gold)
  }
  for(let x of [-3.51,3.51])for(let z of [-4.798,0,4.798]){
   b.pole(x,z,4,.709,1.304,grey,1.066,8)
   b.pole(x,z,4.71,7.96,.862,red,.753,9,skin.wood)
   for(let h of [4.6,5.193,11.938])b.pole(x,z,h,.21,.936,gold,.935,9)
  }
  for(let z of [-4.798,0,4.798]){
   b.clad(skin.wood,0,11.389,z,10.513,1.073,1.41,ox)
   for(let k of pair)beam(b,[k*3.51,6,z],[k*6.6,12.86,z],.424,red,.49,6,skin.wood)
  }
  b.clad(skin.wood,0,12.327,0,13.264,1.433,14.411,red)
  b.clad(skin.lintel,0,13.751,0,14.834,.553,14.94,pine)
  b.prism(0,14.267,0,14.213,.29,14.322,gold)
 })
 make('yunKiosk',b=>{
  for(let k of pair){
   b.clad(skin.wood,k*2.453,-3.427,0,1.266,2.614,12.13,ox,1,1.09)
   for(let y of [-3.27,-2.14])b.prism(0,y,k*4.96,10.4,.389,.612,red)
  }
  b.clad(skin.wood,0,-1.148,0,12.172,.841,12.177,pine)
  b.clad(skin.lintel,0,-.452,0,12.496,.341,12.49,green)
  b.prism(0,-.107,0,12.617,.221,12.617,gold)
  b.prism(0,.09,0,12.343,.491,12.343,grey)
  for(let i=0;i<4;i++){
   let a=PI*i/2,x=cos(a),z=sin(a)
   const point=(u,y,d)=>[x*d-z*u,y,z*d+x*u]
   for(let j=-3;j<3;j++){
    const u=j*1.78
    b.pole(...[point(u,0,5.34)[0],point(u,0,5.34)[2]],.484,1.78,.188,red,.141,6)
    for(let h of [.84,1.94])beam(b,point(u,h,5.34),point(u+1.78,h,5.34),.101,red,.101,5)
    beam(b,point(u,2.044,5.34),point(u+1.78,2.044,5.34),.039,gold,.039,4)
   }
   for(let j of [-1,0,1]){
    let [u,y,v]=point(2.81*j,0,4.211)
    b.pole(u,v,.5,6.4,.255,red,.204,9,skin.wood)
    b.pole(u,v,.56,.479,.436,grey,.329,8)
    for(let k of [1.043,5.52])b.pole(u,v,k,.167,.282,gold,.272,8)
    for(let h=0;h<3;h++){
     let q=point(2.81*j,0,4.21+h*.353)
     b.prism(q[0],5.721+h*.33,q[2],.74+h*.33,.348,.74+h*.33,h%2?red:pine)
    }
   }
   beam(b,point(-5,6.624,4.97),point(5,6.624,4.97),.354,red,.354,5)
   let q=point(4.92,4.907,4.85)
   b.lantern(...q,scarlet,1.543)
  }
  b.prism(0,6.587,0,10.76,.53,10.95,green)
  b.roof(0,6.93,0,14.754,14.755,3.627,pine,gold,true)
  b.prism(0,8.891,0,6.985,2.051,7.123,red)
  for(let k of pair){
   if(k<0)b.clad(skin.lintel,0,10.732,0,7.816,.582,7.82,green)
   for(let j of [-2.77,-1.35,0,1.35,2.77]){
    b.prism(k*3.53,9.286,j,.162,1.485,.191,gold)
    b.prism(j,9.286,k*3.592,.191,1.485,.162,gold)
   }
   b.prism(k*3.409,9.673,0,.18,.873,6.78,dark)
   b.prism(0,9.673,k*3.488,6.78,.873,.18,dark)
  }
  b.roof(0,11.057,0,10.796,10.644,4.402,pine,ash,true)
  for(let s of [-1,1])chain(b,[[s*3.12,15.462,0,.281],[s*3.731,15.827,0,.184],[s*3.482,16.508,0,.049]],gold,.21,5)
  b.pole(0,0,15.32,2.08,.268,green,.041,8)
  filigree(b)
  jewel(b,0,16.558,0,.307,.407,.299,gold,8,5)
 })
}

function frame(o,a,z,rise,count,main=false){
 const {t}=o
 const at=s=>t.sample(mix(a,z,s))
 // Longitudinal members are ruled surfaces so the soffit does not tear on
 // the banked curve. The inner bundle carries the transverse frame.
 piece(o,'wovenSpan'+a,b=>{
  const scale=main?1:.737
  const y=u=>-7.617-rise*(1-pow(max(0,sin(u*PI)),.785))
  function run(x,w,h,lo,c,n=count){
   const pt=(i,f,v)=>ridge(at(i/n),x+w*f,lo(i/n)+h*v)
   for(let j=0;j<n;j++){
    let A=pt(j,-.5,0),B=pt(j,.5,0),C=pt(j+1,.5,0),D=pt(j+1,-.5,0)
    let U=pt(j,-.5,1),V=pt(j,.5,1),W=pt(j+1,.5,1),Y=pt(j+1,-.5,1)
    b.quad(A,B,C,D,c,.552,skin.wood);b.quad(U,Y,W,V,c,1.19,skin.wood)
    b.quad(A,D,Y,U,c,.886,skin.wood);b.quad(B,V,W,C,c,.98,skin.wood)
   }
  }
  for(let k of pair){
   for(let d of [3.67,8.49]){
    let x=k*d
    run(x,2.227,2.352,y,ox)
    run(x,2.442,.672,v=>y(v)-.247,pine)
    run(x,1.769,.776,v=>y(v)+2.088,red)
    run(x,2.42,1.217,()=>-2.672,red)
   }
   run(k*10.607,.518,1.087,()=>-2.037,pine)
   run(k*10.824,.371,.277,()=>-1.995,gold)
   run(k*9.674,.61,.984,u=>y(u)+1.077,scarlet)
   run(k*9.563,.374,.226,u=>y(u)+.227,gold)
  }
  for(let i=0;i<=count;i++){
   let p=at(i/count),h=y(i/count),top=-2.146
   const cross=(v,w,c,d=11.762)=>beam(b,ridge(p,-d,v),ridge(p,d,v),w,c,w,6,skin.wood)
   cross(h+1.61,.731*scale,red)
   cross(top,.432*scale,ox)
   for(let k of pair){
    const A=(x,v)=>ridge(p,k*x,v)
    for(let u of [3.67,8.49]){
     beam(b,A(u,h+1.782),A(u,top),.699*scale,red,.611*scale,6,skin.wood)
     if(-h>12){
      const B=at((i+(i<count*.5?1:-1))/count)
      beam(b,A(u,h+2.023),ridge(B,u*k,top),.443*scale,ox,.421*scale,5,skin.wood)
     }
    }
    beam(b,A(8.429,max(h+1.474,-9.01)),A(11.68,-2.116),.421,scarlet,.481,5)
    beam(b,A(8.429,max(h+1.474,-9.01)),A(4.62,-2.116),.371,ox,.42,5)
    for(let v of [h+1.61,top]){
     beam(b,A(11.37,v),A(11.934,v),v===top?.577:.813,green,v===top?.544:.783,8)
     beam(b,A(11.91,v),A(12.017,v),v===top?.479:.599,gold,.103,8)
    }
    if(main&&-h>17){
     const bay=h+1.5+(-h-5)*.51
     if(k<0)cross(bay,.396,pine,9.701)
     beam(b,A(8.5,bay),A(3.7,top),.304,ox,.32,4)
     beam(b,A(8.5,bay),A(3.7,h+1.9),.304,ox,.32,4)
    }
    if(i%2===1){
     let e=A(11.52,h-.49)
     beam(b,A(11.52,h+1.35),e,.123,gold,.097,5)
     b.lantern(...e,scarlet,2.646*scale)
    }
   }
  }
 })
}

export function yuBridge(o){
 const {t,at,clear,terrain,model}=o,R=rng(78431)
 const spans=[[5443,5559,26,14],[5648,5705,24.5,9],[5705,5848,41.1,20],[5848,5956,37,15],[5956,6043,31,12],[6043,6135,31,12]]
 for(let [a,b,h,n] of spans)frame(o,a,b,h,n,a===5705)
 for(let [s,high] of [[5443,0],[5559,1],[5648,1],[5705,1],[5848,1],[5956,0],[6043,0],[6135,0]]){
  let p=t.sample(s),upper=s===5705||s===5848
  for(let k of pair){
   let q=t.sample(s,k*6.18),base=max(-1.6,terrain.at(q.x,q.z)-3.8)
   let height=(q.y-2.67-base)/14.51
   // Holes between the deep supports keep the bridge light when seen
   // from the lake. Rock islands give the last abutments solid toes.
   at('yunPier',{...q,y:base},-p.heading,.952,height,1.013)
   if(s===5559||s===5648||s===5705&&k===-1||s===5848&&k===1){
    let dx=k*(upper?19.471:s===5648?16.847:16.319)
    let size=upper?1.147:s===5559?.681:.816
    let deck=t.sample(s,dx)
    const yaw=-p.heading
    at('yunKiosk',deck,yaw,size)
    piece(o,'wing'+s+'x'+k,b=>{
     const q=(f,x,h)=>{
      let u=t.sample(f+s)
      return ridge(u,k*x,h)
     }
     for(let j of [-4,-1.485,1.485,4]){
      let a=q(j,8.183,-14)
      beam(b,a,q(j,abs(dx)+size*3.967,-2.65),.615,red,.732,6,skin.wood)
      beam(b,q(j,8.183,-20),q(j,abs(dx)-.214,-2.853),.513,ox,.624,5,skin.wood)
      for(let h of [-2.618,-1.708])beam(b,q(j,7,h),q(j,abs(dx)+size*5.106,h),.514,pine,.545,5,skin.wood)
     }
     b.quad(q(-3,9,-.492),q(3,9,-.492),q(3,16.062,-.104),q(-3,16.062,-.104),red,1,skin.wood)
     for(let d of pair)for(let h of [.224,1.013])beam(b,q(3*d,11.853,h),q(3*d,16.12,h+.136),.119,red,.134,6)
    })
   }
  }
 }
 for(let s of [5559,5648,5705,5848,5956,6043]){
  const p=t.sample(s)
  for(let i=0;i<29;i++){
   let w=3.88+R()*9.27,a=i*2.399
   let off=sin(a)*(12+R()*5)
   let q=t.sample(s+cos(a)*(7.81+R()*5.63),off)
   q.y=-3.9
   let h=min(1.31*w,6.717+R()*10.391)
   at('qStone'+(i%4),q,R()*TAU,w,h,w*.782)
   if(i%4===0&&w>6)at('arborPine'+(i%3),{...q,y:q.y+.73*h},-p.heading+R()*3,4.523,4.471,4.18)
  }
 }
 const nest=(s,x,w,h,d,a,tree=false)=>{
  let p=t.sample(s,x)
  const y=max(-8,terrain.at(p.x,p.z)-h*.247-4)
  if(!clear.rim(p,max(w,d)*1.366))return
  let yaw=-p.heading+R()*.474
  at('spireJiang'+a,{...p,y},yaw,w,h-y,d)
  if(tree){
   let off=[.125,-.26,-.188,.092][a]*w
   let z={x:p.x+cos(yaw)*off,y:h-.63,z:p.z-sin(yaw)*off}
   at('arborPine'+(a%3),z,yaw,tree,tree*.83,tree*.75)
  }
 }
 for(let k of pair){
  for(let [s,x,w,h,d,a,m] of [[5444,49,25,43,21,2,9],[5508,86,44,82,54,1,11],[5554,61,32,27,32,0,8],[5657,51,24,37,23,0,5],[5688,83,35,79,37,1,13],[5696,48,24,20,22,3,9],[5849,46,22,26,22,2,5],[5872,84,43,64,41,0,9],[5911,56,28,39,27,2,7],[5968,51,23,37,22,1,12],[6023,72,35,74,35,2,11],[6072,62,32,72,32,0,7],[6116,106,48,120,54,1,14]]){
   let off=k===1?0:R()*31-14
   nest(s+off,k*(x+R()*16),w,h*(.76+.307*R()),d,a,m)
   nest(s+off+d*.383,k*(x-w*.488),w*.516,h*.387,d*.487,3,5)
  }
 }
}


function filigree(b){
 for(let [y,w,h] of [[6.93,14.754,3.627],[11.057,10.796,4.402]]){
  for(let i=0;i<4;i++){
   const k=i===0||i===1?1:-1
   const roof=(t,v,a=0)=>{
    let rise=h*(v*.49+.51*v*v)+.32*h*pow(abs(t),3)*pow(1-v,1.7)
    let u=w*.5*(1-.43*v),d=w*.5*(1-v)
    return i%2===0?[k*t*u,y+rise+a,k*d]:[k*u,y+rise+a,-k*t*d]
   }
   // Sculpted corner ridge. A small suspended bell hangs from each tip.
   const p=roof(1,0),sx=Math.sign(p[0]),sz=Math.sign(p[2])
   const P=(d,h)=>[p[0]+sx*d,p[1]+h,p[2]+sz*d]
   let pts=[]
   for(let j=0;j<=9;j++)pts.push(roof(1,j/9,.105))
   chain(b,pts,green,.154,5)
   chain(b,[[...P(-.628,.092),.117],[...P(-.217,.241),.21],[...P(.312,.654),.162],[...P(.436,1.087),.038]],ash,.16,7)
   beam(b,p,P(0,-.841),.028,ox,.027,4)
   b.pole(p[0],p[2],p[1]-1.031,.342,.181,gold,.089,8)
   b.pole(p[0],p[2],p[1]-1.313,.301,.059,red,.03,5)
   b.detail=true
   for(let j=-11;j<=11;j++){
    let u=j/12,points=[]
    for(let l=0;l<=5;l++)points.push(roof(u,l*.2,.038))
    chain(b,points,j%2?'#337270':'#2e6969',.057,4)
    let [x,v,z]=roof(u,0,-.073)
    beam(b,[x,v,z],[x*(1+.234/w),v,z*(1+.234/w)],.101,j%3===0?gold:ash,.071,6)
   }
   b.detail=false
  }
 }
 for(let i=0;i<4;i++){
  let a=PI*i/2,x=cos(a),z=sin(a)
  const point=(u,y,d)=>[x*d-z*u,y,z*d+x*u]
  for(let h of [1.82,5.387,5.594,6.547]){
   beam(b,point(-4.55,h,4.211),point(4.55,h,4.211),h===5.594?.068:.118,h===1.82?ox:h===5.594?gold:green,.102,5)
  }
  for(let u=-2;u<=2;u++){
   const f=u*1.815
   for(let s of pair){
    let c=(h,l,r)=>[...point(f+s*l,h,4.23),r]
    chain(b,[c(4.132,0,.137),c(4.895,.252,.099),c(5.117,.791,.127),c(5.395,1.171,.061)],pine,.083,5)
    chain(b,[c(5.64,0,.146),c(6.042,.631,.118),c(6.31,.821,.088),c(6.413,1.187,.113)],red,.139,5)
   }
   b.detail=true
   for(let j=-2;j<3;j++){
    let q=f+j*.363
    beam(b,point(q,6.326,5.117),point(q,6.914,6.85),.076,ash,.11,4)
   }
   b.detail=false
  }
  for(let j=-7;j<=7;j++){
   const u=j*.463
   beam(b,point(u,9.661,3.607),point(u,10.595,3.607),.069,scarlet,.052,4)
  }
  for(let j of pair)beam(b,point(-3.51,10.17+j*.328,3.611),point(3.51,10.17+j*.328,3.611),.069,ash,.051,4)
 }
}
