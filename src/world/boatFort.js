// A narrow foregate and a wider walled court. Distances here are *travel*
// distances on the branch, so the arch and the return walls share a bed.
import * as T from 'three'
import {fabric} from './windSleeves.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'
import {buildPart} from './movingPart.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from './toolkit.js'
import {story,vault} from '../gates.js'
import {local} from '../portals.js'
import {mix,smooth,rng,mod,clamp} from '../data.js'
import {icicle} from './hoarfrost.js'
const {sin,cos,PI,abs,sqrt}=Math
const both=[-1,1]
const ice='#bbd5ed',ivory='#edf7fb',mist='#8eaac9',stone='#596f8d',pale='#7690ac',grey='#485a75'
const hearth='#ef782d',honey='#f6b963',gold='#cf9246',cinnabar='#b93123',lacquer='#72271e',oak='#462d28',night='#132536',slate='#263d57'

function frontGate(b,P){
 // A single, broad stone barrel with two deep rebates. The roof is low
 // to keep the snow cornice below the skyline of the high gate behind it.
 vault(b,P,13.53,5.214,3.66,10.971,9.26,25.26,true)
 for(let k of both){
  for(let x of [-11.36,-8.27,8.27,11.36]){
   b.clad(skin.wall,x,-9,k*4.87,1.076,19.41,1.003,grey)
   b.clad(skin.wall,x,.401,k*4.92,1.64,1.52,1.32,stone,1,.883)
   b.clad(skin.wall,x,2.05,k*4.933,1.55,.272,1.36,mist)
   b.prism(x,2.307,k*4.931,1.59,.091,1.4,ivory)
   b.clad(skin.wall,x,9.412,k*4.91,1.37,.812,1.21,pale,.852)
  }
  for(let j of both){
   b.clad(skin.wood,j*9.858,.19,4.742*k,2.12,8.09,.327,lacquer)
   for(let i=0;i<5;i++)b.clad(skin.wood,j*9.858+i*.392-.784,.284,4.949*k,.376,8.01,.141,i%2?cinnabar:lacquer)
   for(let i=0;i<6;i++)for(let u of [-1,1]){
    const y=1.5+i*1.181
    b.prism(j*9.858,y-.109,5.046*k,1.996,.218,.116,night)
    jewel(b,j*9.858+u*.693,y,5.145*k,.108,.107,.094,honey,6,3)
   }
   for(let h of [4.5,7.86])b.clad(skin.wall,j*10.544,h,k*5.704,2.861,.263,2.17,slate,1,1.16)
   b.lantern(j*10.535,6.45,k*6.333,hearth,1.792)
   // The rail bed is narrower than the masonry. Carry the jambs down
   // into the talus rather than leaving a sill over empty air.
   b.clad(skin.brick,j*9.745,-36,0,6.472,27.47,9.862,slate,1,.935)
  }
 }
 for(let [h,w,d,c] of [[10.32,.387,11.17,pale],[10.681,.129,11.698,ice],[10.808,.123,11.956,ivory],[11.3,.91,10.23,slate]]){
  b.clad(skin.wall,0,h,0,26.177,w,d,c)
 }
 for(let k of both){
  for(let i=-5;i<=5;i++){
   if(abs(i)<=2)continue
   b.clad(skin.brick,i*2.277,12.14,k*4.77,1.253,1.162,1.004,stone)
   b.prism(i*2.277,13.266,k*4.77,1.514,.231,1.31,ice)
   b.prism(i*2.277,13.466,k*4.77,1.591,.119,1.441,ivory,1,.95)
  }
  b.clad(skin.lintel,0,10.879,k*5.907,12.87,1.166,.51,oak)
  for(let j of both){
   const x=j*6.915
   b.clad(skin.wood,x,.3,3.616*k,.374,5.18,.617,oak)
   beam(b,[x,3.46,k*3.62],[x*.691,6.21,k*3.62],.156,oak,.241,6,skin.wood)
  }
 }
 story(b,P,0,12.007,0,10.436,6.81,3.442,'night',true)
 for(let k of both)for(let n=0;n<4;n++){
  const x=k*(7+1.52*n)
  icicle(b,x,10.85,5.831,.078+n*.011,.413+.317*sin(n*2.35),.034,.039,true,true)
 }
}

function port(b){
 // An arrow embrasure with a splayed stone surround, snow-shedding
 // lintel and warm reflected light deep inside.
 b.clad(skin.wall,0,.016,-.168,1.47,2.138,.595,grey)
 b.prism(0,.279,.139,.914,1.433,.119,night)
 b.clad(skin.lattice,0,.694,.211,.26,1.176,.029,honey)
 for(let k of both)b.prism(k*.283,.451,.232,.224,1.412,.127,slate)
 b.clad(skin.wall,0,0,.166,1.537,.218,.678,stone)
 b.prism(0,.211,.34,1.528,.13,.383,ice)
 b.clad(skin.wall,0,1.858,.116,1.61,.314,.719,stone)
 b.prism(0,2.163,.116,1.816,.113,.864,ivory,1,.94)
}

function capstone(b){
 b.clad(skin.brick,0,-.053,0,1.764,1.077,1.264,pale,.864)
 b.prism(0,.959,0,1.932,.209,1.443,slate)
 b.prism(0,1.166,0,2.069,.172,1.531,ice)
 b.prism(0,1.324,0,2.064,.116,1.56,ivory,1,.94)
 // Two courses with the small gaps of a crenel, not a single box.
 for(let i of [-1,1])b.clad(skin.wall,0,.424,i*.627,1.769,.048,.043,grey)
}

function setback(u,k,phase){
 const bell=sin(u*PI)**1.4
 const taper=smooth(u,0,.23)*(1-smooth(u,.78,1))
 return 10.67+bell*(k>0?(phase?10:15):(phase?7:10))+taper*2.784*sin(5.217*u+1.4*k)
}
// Clearances follow both the curve of the court and the snow cap. Do
// this before instancing, so the foliage, shadow and distant model agree.
export function fortGarden(t){
 const f=t.forks[0],walls=[]
 const p=(d,x)=>t.sample(f.s+d/f.scale,x,0,{},1)
 const middle=(751-f.s)*f.scale
 for(let k of both)for(let phase=0;phase<2;phase++){
  let a=phase?middle+6:106,e=phase?346:middle-6
  for(let d=a;d<e;d+=2.11)
   walls.push([p(d,k*(setback((d-a)/(e-a),k,phase)+2)),3.61])
 }
 for(let d of [103,middle,344])walls.push([p(d,0),d===middle?18:15])
 for(let [d,k,x] of courtHalls)walls.push([p(d,k*x),3.416])
 return (name,q,yaw=0,w=1)=>{
  if(q.x>14||q.z<-624||q.x< -271||q.z> -384)return false
  let r=w*(name==='tree_juniper'?3.78:name==='tree_plum'?5.423:5.912)
  return walls.some(([a,z])=>(a.x-q.x)**2+(a.z-q.z)**2<(r+z)**2)
 }
}
const courtHalls=[[143,1,17,.674],[177,-1,14,-.264],[213,1,9,.351],[251,-1,10.17,.216],[298,1,14,.81],[318,-1,11,.073]]
function parapets(o,point,middle){
 const cap=buildPart(o,'beiyuanMerlon',capstone)
 const portModel=buildPart(o,'beiyuanReveal',port)
 const random=rng(124705)
 for(let k of both)for(let phase=0;phase<2;phase++){
  let start=phase?middle+6:106,end=phase?346:middle-6
  let wing=phase?1:.913
  let height=phase?8.043:10.133
  // The near face curves continuously out from the wing of one arch to
  // the next. It never advances inside a 7.9 m half-clearance.
  function path(d){
   const u=(d-start)/(end-start),bell=sin(u*PI)**1.4
   const pos=point(d),w=phase?1-smooth(u,.56,1):1
   let radius=setback(u,k,phase)
   const high=mix(3.782,height,w)-(k>0?4.71:3.191)*bell
   const depth=(3.17+1.87*bell)*wing
   return {d,x:radius,p:pos,y:high,depth}
  }
  function p(r,d=0,h=0){
   return local(r.p,k*(r.x+d),r.y+h,0)
  }
  const n=Math.ceil((end-start)/1.39)
  const line=[]
  for(let i=0;i<=n;i++)line.push(path(mix(start,end,i/n)))
  piece(o,'beiyuanStone'+k+'_'+phase,b=>{
   const pos=(q,x,h)=>{
    let a=p(q,x,h)
    return [a.x,a.y,a.z]
   }
   for(let i=0;i<n;i++){
    let a=line[i],e=line[i+1]
    for(let part of [-1,1]){
     const dist=v=>part>0?v.depth:0
     const A=dist(a),B=dist(e)
     const face=(x,y,X,Y,c,shade=1,slot=skin.wall)=>{
      let pa=pos(a,A+x,y),qa=pos(a,A+X,Y),qb=pos(e,B+X,Y),pb=pos(e,B+x,y)
      const u=a.d*.223,v=e.d*.223
      b.quad(pa,qa,qb,pb,c,shade,slot,[u,pa[1]*.232,u,qa[1]*.232,v,qb[1]*.232,v,pb[1]*.232])
     }
     let tint=.976+.071*part*k*a.p.sin
     face(.61*part,-42,0,-.79,stone,.947*tint,skin.brick)
     face(.031*part,-.942,.031*part,.711,grey,tint,skin.brick)
     face(.226*part,-.981,.226*part,-.632,pale,.887)
     face(.266*part,-.632,0,-.531,ivory,.934)
     face(.162*part,.715,.162*part,.957,ice,.919)
     face(0,-.222,0,.713,stone,.861,skin.wall)
     face(.162*part,.951,-.873*part,.956,ivory)
     face(-.873*part,.949,-.873*part,-.151,grey)
     if(i===0||i===n-1){
      let v=i===0?a:e
      b.quad(pos(v,0,-40),pos(v,v.depth,-40),pos(v,v.depth,.941),pos(v,0,.941),stone,.924,skin.brick,[0,0,1,0,1,10,0,10])
     }
    }
    b.quad(pos(a,.61,0),pos(e,.61,0),pos(e,e.depth-.61,0),pos(a,a.depth-.61,0),ice,.973)
   }
  })
  for(let d=start+1.81;d<end;d+=3.015){
   let a=path(d),m=p(a,.34,.931),j=p(path(d+.317),.34,.931)
   let yaw=-Math.atan2(j.x-m.x,m.z-j.z)
   let distance=clamp(Math.hypot(m.x-j.x,m.z-j.z)/.317,.568,1.476)
   o.at(cap,m,yaw,distance,1,.97)
   if((d-start)%11.982<3&&m.y>point(d).y+6.407){
    // The interior side looks into the arcade. Arrow slits are on the
    // outer face only, seen in profile from the main circuit.
    let y=p(a,a.depth+.171,-4.431)
    o.at(portModel,y,yaw+k*PI*.5,1,.95+random()*.11,1)
   }
  }
 }
}

function lanternStand(b,P){
 b.clad(skin.brick,0,-22,0,4.83,22,4.83,grey,.883,.841)
 b.clad(skin.wall,0,-.28,0,4.49,.707,4.49,mist)
 b.clad(skin.wall,0,.412,0,4.771,.23,4.771,ice)
 for(let k of both)for(let i of both){
  let x=k*1.661,z=i*1.636
  b.pole(x,z,.614,5.783,.184,lacquer,.143,8,skin.wood)
  b.pole(x,z,.714,.639,.364,slate,.207,8,skin.wall)
  b.pole(x,z,5.74,.169,.19,gold,.217,9)
  beam(b,[x,4.84,z],[x*.468,6.032,z],.103,oak,.143,6,skin.wood)
 }
 b.clad(skin.lintel,0,6.018,0,4.281,.666,4.213,lacquer)
 b.roof(0,6.569,0,6.471,6.327,2.871,ice,slate,true,.086)
 b.lantern(0,4.338,0,hearth,2.681)
 b.pole(0,0,8.979,.774,.164,gold,.046,9)
 jewel(b,0,9.35,0,.248,.32,.252,gold)
}
function westPort(b,P){
 const c=slate
 let high=10.528
 for(let k of both){
  const x=k*7.868
  b.clad(skin.brick,x,-19,0,3.331,20.371,6.787,grey,1,.891)
  b.clad(skin.wall,x,.677,0,3.31,1.378,6.095,pale,.942,.911)
  b.prism(x,2,0,3.473,.246,6.364,ivory)
  for(let j of both){
   let z=j*2.262
   b.pole(x,z,2.139,7.83,.49,lacquer,.371,11,skin.wood)
   for(let [y,h,r,C] of [[2.24,.837,.687,slate],[2.935,.229,.681,gold],[7.49,.216,.476,gold],[7.705,.761,.649,lacquer],[8.33,.243,.788,gold],[8.54,.827,.906,slate]]){
    b.pole(x,z,y,h,r,C,r*.968,9,skin.lintel)
   }
   beam(b,[x,5.513,z],[x*.542,9,z],.204,lacquer,.346,8,skin.wood)
   beam(b,[x,7.118,z],[x*.624,9.328,z],.194,gold,.179,8)
   b.lantern(k*8.397,6.443,j*4.071,hearth,1.866)
  }
  b.clad(skin.wood,x,8.912,0,1.153,1.343,10.484,oak)
  b.clad(skin.lintel,0,8.579,k*2.261,20.481,1.168,.841,lacquer)
  b.prism(0,8.834,k*2.76,20.779,.171,.22,gold)
  b.clad(skin.lintel,0,9.786,k*2.261,19.73,.717,1.19,oak)
  for(let i=-8;i<=8;i++){
   let X=i*1.128
   b.prism(X,9.872,k*2.83,.439,.271,2.331,cinnabar)
   b.prism(X,10.122,k*3.868,.437,.222,.342,honey)
   if(i%3===0)icicle(b,X,9.859,k*4,.082,.5+.248*cos(i*1.31),.073,.041,true,true)
  }
  b.clad(skin.lintel,0,8.438,k*2.921,7.685,1.832,.172,c)
 }
 b.roof(0,high,0,23.217,9.559,3.271,ice,c,true,.69)
 b.prism(0,13.461,0,16.116,.332,.571,c)
 b.prism(0,13.763,0,16.14,.166,.714,ivory)
}

export function boatFort(o){
 let {t,P,at,lights}=o,f=t.forks[0]
 const middle=(751-f.s)*f.scale
 let point=(d,x=0,h=0)=>t.sample(f.s+d/f.scale,x,h,{},1)
 const tower=buildPart(o,'beiyuanHall',lanternStand)
 const gate=buildPart(o,'beiyuanGate',b=>frontGate(b,P))
 const porch=buildPart(o,'beiyuanPorch',b=>westPort(b,P))
 let g=point(103)
 at(gate,g,-g.heading)
 let w=point(344)
 at(porch,w,-w.heading)
 for(let k of both){
  lights.push(local(g,k*10.535,6.45,6.333))
  lights.push(local(w,k*8.397,6.443,4.071))
 }
 t.shelters.push({s:f.s+103/f.scale,route:1,back:5.416,front:5.416,h:7.763},
                 {s:f.s+344/f.scale,route:1,back:4.572,front:4.572,h:8.49})
 parapets(o,point,middle)
 for(let [d,side,jump,h] of courtHalls){
  let p=point(d,side*jump,h)
  at(tower,p,-p.heading)
  lights.push({...p,y:p.y+4.338})
 }
 return parade(o,point)
}


// Carved, square timber standards. A copper hook takes the weight of the
// paper lamp. Hang the pennants from the outside of the standard so the
// sweep stays clear of the vehicle envelope.
function pinnacle(b){
 b.clad(skin.brick,0,-32,0,2.82,32,2.82,slate,1,.721)
 b.clad(skin.wall,0,-.258,0,2.313,.717,2.313,stone)
 for(let [y,h,w,c,t] of [[.214,.24,2.544,ice,.986],[.47,.407,2.378,pale,.73],[.846,.332,1.817,slate,.87],[1.172,.098,1.816,ivory,.874]]){
  b.clad(skin.wall,0,y,0,w,h,w,c,1,t)
 }
 b.pole(0,0,1.16,11.713,.213,lacquer,.125,10,skin.wood)
 for(let [y,r] of [[1.2,.446],[1.57,.266],[2.093,.272],[7.581,.231],[8.341,.219],[11.824,.18],[12.34,.204]]){
  b.pole(0,0,y,.131,r,gold,r*1.09,9)
  b.pole(0,0,y+.128,.084,r*.918,oak,r*1.043,9)
 }
 b.pole(0,0,12.817,.969,.172,gold,.021,9)
 jewel(b,0,12.847,0,.286,.346,.286,honey)
 b.clad(skin.wood,0,8.076,0,3.937,.188,.231,oak)
 beam(b,[0,6.708,0],[-1.732,8.106,0],.098,lacquer,.144,6,skin.wood)
 beam(b,[.062,6.708,0],[1.6,8.106,0],.086,lacquer,.119,6,skin.wood)
 for(let i of [-1,1]){
  b.prism(1.843*i,8.069,0,.121,.198,.319,honey)
  b.lantern(1.58*i,6.434,0,hearth,1.337)
  b.pole(1.58*i,0,4.521,1.488,.066,cinnabar,.037,6)
  for(let k=-1;k<=1;k++)beam(b,[1.58*i,5.674,0],[1.58*i+k*.111,4.518,0],.021,honey,.027,4)
 }
}
function parade(o,point){
 const {t,at,lights}=o
 const post=buildPart(o,'northSilkPike',pinnacle)
 const silk=fabric(o),pennants=[],clips=[],random=rng(967819)
 // The standards at the first turn alternate with the signal drums.
 // From the return bend their tops describe the curve of the forecourt.
 function string(run,side,outer=false){
  const tips=[]
  for(let [d,rise,scale] of run){
   const p=outer?t.sample(d,side*(edge(t.sample(d),side)+rise)):point(d,rise*side)
   let yaw=-p.heading
   at(post,p,yaw,scale)
   const base=local(p,0,11.925*scale,0)
   const colour=side===1?'#b1271a':'#912125'
   const width=1.026*scale,run=5.641*scale
   const strip=silk.cut(19,width,colour,'#c55727',run,true,0)
   const deep=silk.cut(19,.221*scale,'#8f251b','#edb05d',run+2,true,.86)
   pennants.push({p,base,width,strip,deep,angle:random()*PI*2,side,scale})
   const s=side*(outer?1:-1)
   tips.push(local(p,.724*s*scale,8.145*scale,0))
   for(let k of both)lights.push(local(p,1.58*k*scale,6.434*scale,0))
  }
  if(tips.length>1)clips.push(tips)
 }
 string([[121,10.7,1],[158.7,11.7,1.077],[194.3,10.78,.936]],-1)
 string([[263.6,9.23,1.16],[276.6,12.59,.861],[309.16,10.84,1.128]],1)
 for(let d of [89,217,353.5])for(let k of both)string([[d,8.32,d===217?1.175:.861]],k)
 for(let k of both)string([[382,4.521,.842],[415,4.73,1.049],[451,5.433,1.285]],k,true)
 const bead=buildPart(o,'wingedLamp',b=>{
  b.lantern(0,-.871,0,hearth,.849)
  b.prism(0,-.553,0,.517,.074,.516,gold)
  b.pole(0,0,-1.57,.365,.063,cinnabar,.032,5)
 })
 piece(o,'borderLine',b=>{
  for(let lane of clips)for(let i=1;i<lane.length;i++){
   let a=lane[i-1],z=lane[i]
   const length=Math.hypot(a.x-z.x,a.z-z.z)
   let path=[]
   for(let j=0;j<=18;j++){
    let u=j/18
    let p=[mix(a.x,z.x,u),mix(a.y,z.y,u)-.222*u*(1-u)*length,mix(a.z,z.z,u)]
    path.push(p)
    if(j%3===0&&j>0&&j<18){
     let [x,y,q]=p
     at(bead,{x,y,z:q},u*9.7,1)
     lights.push({x,y:y-.882,z:q})
    }
   }
   chain(b,path,oak,.056,5)
  }
 })
 silk.build()
 const q=new T.Vector3()
 return function(r,eye,quality){
  const s=mod(r.me.s,t.L),now=r.t
  if(s>1423&&s<t.L-83){silk.refresh(false);return}
  let alive=false
  for(let {p,base,angle,strip,deep,side,scale} of pennants){
   if(!r.p.fx&&quality===0)continue
   alive=true
   const gust=.335+.234*sin(.617*now+.043*base.z)
   const twist=1.692*now+angle
   let limit=side*.434
   for(let j=0;j<=strip.count;j++){
    let u=j/strip.count
    const x=(.271+u*(5.01+.622*gust))*scale
    const wave=twist-u*6.793+.271*cos(u*19-3.633*now)
    const z=(.592*gust*sin(wave)+u*limit*cos(2.621*u-1.451*now))*u*scale
    const y=base.y-1.048*scale+scale*u*(.483*sin(wave+.541)-.684*(1-gust))
    q.set(base.x-p.sin*x+p.right*z,y,base.z+p.right*x+p.sin*z)
    strip.section(j,q,1.-.157*u,u*(.449*sin(wave)+.213))
    q.x-=p.sin*1.48*scale*u;q.z+=p.right*1.48*scale*u
    q.y+=1.128*scale+.361*u*sin(2*wave+1.4)
    deep.section(j,q,1.,.561*cos(wave)*u)
   }
  }
  silk.refresh(alive)
 }
}
