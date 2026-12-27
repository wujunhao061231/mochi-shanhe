import * as T from 'three'
import {beam,chain,relief,carved,ovalArc,jewel} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {rng,clamp,mix,smooth} from '../data.js'
import {pulse,waterLine,boatFirst,boatReach,boatCount,boatLateral} from '../dragonRace.js'

const {sin,cos,abs,max,min,pow}=Math
const both=[-1,1],gold='#edd175',sand='#fbebaa',wine='#673020',ink='#301d1f',elm='#844021',fire='#c64624',coral='#ec552c',peach='#dfa170',red='#a31d14',leaf='#1c635e',lamp='#ff9f21',lily='#abceb2'
const teams=[[red,'#ef9238',wine],[leaf,'#53c3ac','#203039']]
const spacing=1.492,front=-6.714,rows=10
function dragonFace(b,team){
 let [c,edge,shadow]=teams[team]
 // The jaw and horns are continuous with the curled sheer strake.
 carved(b,[[0,1.14,-10.83,1.11],[0,1.88,-12.04,.853],[0,2.936,-12.472,.789],[0,3.483,-13.29,.779],[0,3.07,-14.28,.358]],c,.73,14,4,skin.wood)
 carved(b,[[0,1.029,-11.949,.59],[0,1.884,-12.77,.644],[0,2.846,-13.226,.523],[0,2.471,-14.047,.394],[0,2.556,-14.854,.19]],edge,.61,10,3)
 jewel(b,0,3.668,-13.273,1.09,.978,1.016,c,15,10)
 jewel(b,0,3.649,-14.267,.804,.559,1.087,edge,13,6)
 jewel(b,0,3.514,-14.989,.826,.419,.472,c,11,6)
 jewel(b,0,2.796,-14.272,.582,.187,.724,ink,11,5)
 for(let k of both){
  const line=(arr,col,r=.06,n=5)=>carved(b,arr.map(([x,y,z,s])=>[x*k,y,z,s]),col,r,n,3)
  line([[.79,2.413,-12.396,.226],[1.063,3.33,-12.928,.173],[.956,3.655,-13.277,.103],[.831,3.577,-13.986,.16],[.76,3.341,-14.704,.067],[.884,3.366,-15.053,.024]],gold)
  line([[.46,4.096,-13.372,.193],[.831,4.661,-12.756,.179],[.978,4.919,-12.07,.133],[.976,5.52,-11.673,.031]],gold,.11,7)
  line([[.913,4.849,-12.32,.134],[1.207,5.041,-12.131,.11],[1.416,5.347,-12.184,.016]],gold)
  for(let i=0;i<4;i++){
   const y=4.152-.422*i
   line([[.67,y,-13,.236],[1.136,y+.339,-12.353,.286],[1.01,y+.361,-11.727,.159],[1.378,y+.67,-11.119,.01]],i%2?edge:c)
  }
  jewel(b,k*.883,4.027,-13.737,.357,.365,.343,shadow,10,6)
  jewel(b,k*1.06,4.035,-13.87,.279,.262,.274,sand,10,7)
  jewel(b,k*1.223,4.023,-13.966,.15,.158,.154,ink,8,5)
  jewel(b,k*1.314,4.071,-14.052,.052,.058,.06,sand,5,4)
  jewel(b,k*.371,3.81,-15.241,.143,.111,.096,wine,8,4)
  line([[.72,3.721,-14.731,.081],[1.778,3.55,-14.194,.069],[2.07,3.647,-13.369,.057],[2.04,3.176,-12.511,.042],[2.581,3.328,-12.154,.008]],sand)
  line([[.684,4.09,-14.244,.073],[.983,4.371,-13.877,.133],[1.39,4.554,-13.34,.106],[1.457,4.957,-13.11,.012]],gold)
  for(let j=0;j<3;j++){
   beam(b,[k*.51,3.324,-14.935+j*.327],[k*.558,3.049-.163*(j===0),-14.921+j*.328],.085,sand,.009,5)
  }
  for(let i=0;i<7;i++){
   let a=i*.269
   line([[.15+i*.047,2.632,-14.657+a*.177,.071],[.077+i*.168,1.931,-14.454+a*.38,.073],[i*.157,1.699,-13.889+a*.752,.022]],i%2?coral:gold,.062,4)
  }
 }
 for(let i=0;i<5;i++){
  let z=-11.667+i*.952
  for(let k of both)lineOfFlame(b,k,2.941-i*.398,z,c,edge)
 }
}
function lineOfFlame(b,k,y,z,c,edge){
 const base=[k*1.068,y-1.002,z,.073]
 const tip=[k*1.521,y+.421,z+.846,.019]
 carved(b,[base,[k*1.274,y-.37,z-.317,.247],tip],c)
 chain(b,[base,[k*1.361,y+.114,z-.14,.117],tip],edge,.045)
}
function steersman(b,x,y,z,tone,dir=1){
 const [c,v]=teams[tone]
 for(let k of both){
  beam(b,[x+k*.218,y,z],[x+k*.154,y+.936,z+.07],.106,ink,.16,6)
  b.prism(x+k*.222,y,z+.117*dir,.174,.15,.412,ink)
 }
 b.pole(x,z,y+.764,.68,.324,c,.248,8,skin.cloth)
 b.pole(x,z,y+1.3,.237,.269,c,.251,8)
 b.pole(x,z,y+1.013,.154,.337,gold,.336,8)
 jewel(b,x,y+1.765,z,.201,.254,.216,peach,8,6)
 jewel(b,x,y+1.87,z-.039*dir,.212,.173,.213,ink,8,4)
 b.pole(x,z,y+1.818,.097,.224,v,.219,9)
 jewel(b,x,y+2.099,z-.064*dir,.12,.128,.115,ink,6,4)
}
function raceHull(b,team){
 let [c,rim,shade]=teams[team]
 const sheer=(u,f,t=0)=>{
  let z=u*24.91-12.476,k=abs(2*u-1)
  let x=(1.579-1.093*pow(k,4))*(.542+.523*(1-(1-f)**2))
  let y=-.669+1.986*f+pow(k,4)*(1.35-.559*f)
  return [x+t,y,z]
 }
 for(let k of both){
  const edge=(u,f,t)=>{const [x,y,z]=sheer(u,f,t);return [x*k,y,z]}
  const fb=(f,t)=>Array.from({length:23},(_,i)=>edge(i/22,f,t))
  relief(b,(u,f)=>edge(u,f),30,9,(u,f)=>f<.33?ink:f<.56?shade:f<.93?c:rim,skin.wood,(_,f)=>.715+.364*f)
  for(let f of [.492,.59,.91,1])chain(b,fb(f,.024),f===1?shade:gold,f===1?.113:.053,5)
  // Two interlocked rows of scalloped scales under the gunwale.
  for(let r=0;r<2;r++)for(let i=0;i<30;i++){
   let q=.048+i*.03+r*.015
   relief(b,(u,v)=>edge(q+.03*u,.809+r*.126-.124*sin(u*PI)+.026*v,.039),5,1,i%4?gold:rim)
  }
  for(let r=0;r<rows;r++){
   let z=front+r*spacing
   b.prism(k*.671,.717,z-.33,.189,.41,.781,ink)
   b.prism(k*.673,.871,z-.173,.239,.366,.497,c)
  }
  let points=[[k*.52,1.663,11.231,.414],[k*.813,2.267,12.177,.582],[k*1.047,3.284,12.694,.357],[k*.881,4.172,13.97,.176],[k*1.124,4.611,14.986,.026]]
  carved(b,points,c,.43,8,3)
  carved(b,points.map(([x,y,z,r])=>[x*1.176,y+.42,z-.142,r*.431]),rim,.168)
  for(let f=0;f<3;f++)carved(b,[[k*.61,1.395,11.834,.169],[k*.81,1.887,12.278+f*.51,.382],[k*.999,3.276,13.943+f*.49,.271],[k*.823,4.326-f*.412,15.229+f*.33,.017]],f%2?gold:c)
 }
 relief(b,(u,f)=>{let [x,y,z]=sheer(u,.677);return [x*(2*f-1),y,z]},22,2,shade,skin.wood)
 for(let i=0;i<rows;i++)b.clad(skin.wood,0,.986,front+i*spacing,3.071,.182,.471,elm)
 for(let k of both){
  b.prism(0,1.198,k*9.05,2.19,.168,3.14,elm)
  b.pole(0,k*10.612,1.224,k>0?6.564:4.062,.09,shade,.062,8,skin.wood)
  let y=k>0?7.833:5.327
  b.pole(0,k*10.612,y-.248,.269,.162,gold,.103,6)
  jewel(b,0,y+.122,k*10.612,.174,.218,.166,rim,7,5)
 }
 dragonFace(b,team)
 steersman(b,0,1.313,-9.518,team)
 steersman(b,.419,1.262,8.631,team,-1)
 // Rudder and tiller.
 beam(b,[.231,2.419,7.948],[2.971,-.641,11.443],.083,gold,.132,7)
 beam(b,[2.261,.179,10.51],[3.123,-.914,11.627],.164,elm,.316,6)
 for(let k of both)chain(b,[[.419+k*.17,2.781,8.631,.104],[.33+k*.349,2.43,8.383,.141],[.33+k*.186,2.337,8.081,.094]],c,.09,6)
 for(let k of both)b.pole(k*.372,-8.483,1.218,.741,.097,shade)
 for(let [y,h,r,f,col] of [[1.595,.134,.688,.684,gold],[1.729,.336,.68,.774,c],[2.061,.286,.774,.683,c],[2.346,.12,.687,.681,gold]]){
  b.pole(0,-8.49,y,h,r,col,f,16)
 }
 relief(b,(v,u)=>[.674*v*cos(TAU*u),2.469,-8.49+.674*v*sin(TAU*u)],2,17,sand,skin.drum)
 for(let i=0;i<14;i++){
  let a=i*TAU/14
  jewel(b,.689*cos(a),2.318,-8.49+.689*sin(a),.043,.05,.043,gold,5,3)
 }
}

// Sitting pairs share an oar axis. One instance per bench keeps the two
// blades, four sleeves and hand grips in phase during the whole recovery.
function bench(b,n){
 let [c,v]=teams[n]
 for(let k of both){
  const x=.684*k
  b.pole(x,0,-.338,.66,.202,c,.264,7,skin.cloth)
  b.pole(x,0,-.226,.123,.258,v,.255,7)
  jewel(b,x,.262,0,.265,.186,.224,c,7,4)
  jewel(b,x,.596,-.048,.189,.259,.199,peach,7,5)
  jewel(b,x,.684,.018,.197,.189,.213,ink,7,5)
  jewel(b,x,.899,.086,.104,.14,.107,ink,5,4)
  b.pole(x,0,.606,.094,.218,v,.22,8)
  chain(b,[[x,.674,.149],[x+.077*k,.68,.421],[x+.023*k,.53,.638,.02]],v,.061,4)
 }
}
function oars(b,n){
 let [c,v]=teams[n]
 for(let k of both){
  let pt=(x,y,z)=>[x*k,y,z]
  let top=pt(.858,.283,-.518),low=pt(1.442,-.532,-.429)
  for(let [p,q,r] of [[pt(.49,.027,0),pt(.397,.173,-.328),top],[pt(.863,.018,.024),pt(1.083,-.338,-.037),low]]){
   beam(b,p,q,.128,c,.113,6)
   beam(b,q,r,.105,v,.059,5)
   jewel(b,...r,.083,.081,.081,peach,5,4)
  }
  beam(b,pt(.781,.394,-.533),pt(2.418,-1.896,-.278),.048,ink,.051,6)
  beam(b,pt(1.468,-.576,-.438),pt(1.575,-.716,-.425),.064,gold,.063,6)
  let blade=(u,w)=>{
   let d=1.812+.81*u
   let y=-1.065-1.173*u
   let z=-.343+.127*u
   let a=(2*w-1)*(.118+.109*sin(PI*u))
   return pt(d+a*.577,y+a*.411,z+.084*cos(PI*w))
  }
  relief(b,blade,6,4,(u,w)=>u>.78?gold:w<.312?elm:c,skin.wood)
  beam(b,pt(1.795,-1.061,-.392),pt(2.492,-2.114,-.223),.049,gold,.03,5)
 }
}
function mallet(b,k,n){
 let [c,v]=teams[n]
 let elbow=[.176*k,-.197,.279],grip=[.117*k,-.126,.596]
 beam(b,[0,0,0],elbow,.137,c,.139,6)
 beam(b,elbow,grip,.096,v,.073,6)
 jewel(b,...grip,.074,.091,.078,peach,6,4)
 beam(b,[.112*k,-.122,.521],[.179*k,-.296,1.024],.034,ink,.039,6)
 jewel(b,.179*k,-.276,1.037,.084,.086,.113,coral,7,4)
}
function banner(b,n){
 let [c,v]=teams[n]
 const p=(u,w,d=0)=>[.453*sin(u*8.42)*u+.213*u+.271*w*u+d,-w*(2.379-1.527*u)+.534*sin(u*4.173)-.55*u,3.753*u]
 relief(b,p,16,9,(u,w)=>w<.19||w>.893?gold:c,skin.cloth,(u,w)=>.976+.169*cos(u*21.912)+.053*sin(w*14))
 for(let k of both)for(let [s,r,col] of [[.25,.139,gold],[.25,.079,v]]){
  let point=(u,w)=>p(s+r*w*cos(TAU*u),.558+1.713*r*w*sin(TAU*u),.031*k)
  relief(b,point,22,4,col)
 }
 for(let j=0;j<3;j++){
  relief(b,(u,w)=>[.389*sin(6.128*u)+u*.436,j*.134+.481*sin(u*4.146+j*.313)-.244*u+w*.125,u*(4.339+.364*j)],12,1,j===1?c:gold)
 }
}
function ripples(o){
 const R=rng(44181)
 const mat=basic('#fff',{vertexColors:true,transparent:true,opacity:.517,depthWrite:false,side:T.DoubleSide})
 const foam=buildPart(o,'dragonSeaWake',b=>{
  for(let k of both)for(let j=0;j<33;j++){
   let offset=R()*.321,z=R()*25.54-11,jump=R()*.814,n=5+Math.ceil(9*R())
   let start=j<14?1.387+R()*.257:1.964+R()*.391
   let length=j<14?3.5+9.169*R():1.463+R()*3.117
   const spindrift=(u,w)=>{
    const x=start+offset+length*(.088+R()*.02)*u+.244*sin(u*PI)*jump
    return [k*(x+.127*sin(u*PI)*(w-.5)),.043+sin(PI*u)*.051+.011*R(),z+length*u]
   }
   relief(b,spindrift,n,1,j%2?sand:'#ffead4')
  }
 },mat,183)
 foam.covered=true
 const spray=buildPart(o,'dragonSeaSpray',b=>{
  for(let k of both)for(let j=0;j<rows;j++)for(let q=0;q<7;q++){
   let z=front+spacing*j+.25*(R()-.5)-.197
   let v=R()*.491+.187,t=R()*.573+.014,s=R()-.648
   relief(b,(u,w)=>{
    let width=.028*(.176+.81*sin(PI*u))*(w-.5)
    return [k*(2.363+.143*s+u*t+width),.037+v*u+width,z+(.76*s+.24)*u]
   },3,1,q%2?'#fbe4ba':'#fffcee')
  }
 },basic('#fff',{vertexColors:true,transparent:true,opacity:.79,depthWrite:false,side:T.DoubleSide}),142)
 spray.covered=true
 return {foam,spray}
}
export function dragonFleet(o){
 const move=new T.Object3D(),routes=[]
 const {foam,spray}=ripples(o)
 for(let k of both){
  let n=(k+1)/2
  const make=(id,f,d)=>buildPart(o,'dragonSea'+id+n,f,o.wood,d)
  const hull=make('Craft',b=>raceHull(b,n),293)
  const pair=make('Paddlers',b=>bench(b,n),217)
  const blades=make('Blades',b=>oars(b,n),203)
  const arms=both.map((l,i)=>make('Grip'+i,b=>mallet(b,l,n),157))
  const flag=make('Standard',b=>banner(b,n),281)
  for(let i=0;i<boatCount;i++){
   const root=o.t.sample(waterLine(0,k,i),k*boatLateral);root.y=-2
   function anchor(part,x=0,y=0,z=0,scale=1){
    const f=articulate(o,part,root)
    const p={x,y,z}
    return (offset=0,pitch=0,turn=0,bank=0,sz=scale,along=0)=>{
     p.y=y+offset;p.z=z+along
     f(p,turn,sz,bank,pitch,move.matrix)
    }
   }
   const base=anchor(hull),wake=anchor(foam),mist=anchor(spray)
   const drummers=arms.map((part,j)=>anchor(part,both[j]*.208,2.749,-9.518))
   const pennons=[anchor(flag,0,5.249,-10.613,.643),anchor(flag,0,7.769,10.613,1.017)]
   const people=Array.from({length:rows},(_,j)=>anchor(pair,0,1.413,front+j*spacing))
   const paddles=Array.from({length:rows},(_,j)=>anchor(blades,0,1.736,front+j*spacing))
   const track={}
   routes.push((time,eye)=>{
    const s=waterLine(time,k,i)
    const p=o.t.sample(s,k*boatLateral,0,track)
    const distance=(eye.x-p.x)**2+(eye.z-p.z)**2
    const beat=pulse(time,k),q=beat*TAU
    // The start and end of the fleet are behind the two covered quays.
    const fade=smooth(s,boatFirst,boatFirst+32)*(1-smooth(s,boatFirst+boatReach-32,boatFirst+boatReach))
    const height=-2-.008+.049*cos(.461*q+i)-9*(1-fade)
    move.position.set(p.x,height,p.z)
    move.rotation.set(.009*cos(q+.114),-p.heading,.028*sin(.579*q+i),'YXZ')
    move.updateMatrix()
    base()
    for(let j=0;j<2;j++){
     pennons[j](0,.091*sin(time*3.646+j)+.097,.093*sin(q*.648+i+j)+.023*k)
     let f=1-cos(PI*(beat+j))
     drummers[j](0,-.623*f)
    }
    for(let j=0;j<rows;j++){
     let th=q-.021*j+.034*sin(j*5.369)
     let dip=.5-.5*cos(th+1.092)
     let lean=.437*cos(th-.102)
     people[j](0,-.343*cos(th))
     paddles[j](.036+.297*(1-dip),lean,0,0,1,-.128*cos(th))
    }
    move.position.y=-1.998-6*(1-fade)
    move.rotation.set(0,-p.heading,0,'YXZ');move.updateMatrix()
    let phase=beat%1,splash=sin(PI*clamp((phase+.042)/.554))
    wake(0,0,0,0,[1+.028*sin(q),1,1-.009*sin(q)])
    mist(splash<.08?-3:-.011,0,0,0,[.941+.043*cos(q),max(.019,splash),1],phase*1.46-.38)
   })
  }
 }
 return (time,eye)=>{for(let f of routes)f(time,eye)}
}
