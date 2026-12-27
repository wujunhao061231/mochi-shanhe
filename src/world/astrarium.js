import * as T from 'three'
import {skin} from '../craft.js'
import {TAU,PI} from '../util.js'
import {beam,carved,jewel,chain,ovalArc,relief} from './toolkit.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {sin,cos,abs,hypot}=Math
const dark='#24323a',slip='#b5a48c',warm='#675846',verdigris='#607579'
const both=[-1,1]

// A hollow circle with a rectangular cross section, continuous walls
// and graduated cast marks. u and v span two circles of the instrument.
function circle(b,o,u,v,r,w,d,c,n=48,steps=0){
 const [x,y,z]=o,N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
 const p=(a,h,g)=>N.map((e,i)=>o[i]+e*g+(r+h)*(u[i]*cos(a)+v[i]*sin(a)))
 let q
 for(let i=0;i<=n;i++){
  let a=TAU*i/n,t=[p(a,-w/2,-d/2),p(a,w/2,-d/2),p(a,w/2,d/2),p(a,-w/2,d/2)]
  if(q)for(let j=0;j<4;j++){
   let k=(j+1)%4
   b.quad(q[j],q[k],t[k],t[j],c,.82+.03*j+.196*sin(a+j*PI/2),skin.wood)
  }
  q=t
 }
 for(let j=0;j<steps;j++){
  let a=TAU*j/steps
  b.quad(p(a,-.456*w,.54*d),p(a,j%3?-.145*w:.471*w,.54*d),p(a+.012,j%3?-.145*w:.471*w,.54*d),p(a+.012,-.456*w,.54*d),light)
 }
}
const U=[1,0,0],V=[0,1,0],Z=[0,0,1],O=[0,0,0]
function dais(b,r){
 b.pole(0,0,-15.442,16.07,r*1.044,slate,r,24,skin.brick)
 b.pole(0,0,.578,.338,r*1.017,silver,r,24,skin.wall)
 b.pole(0,0,.916,.482,r*.878,warm,r*.887,24,skin.lintel)
 b.pole(0,0,1.378,.232,r*.912,slip,r*.921,24)
 for(let i=0;i<24;i++){
  let a=TAU*i/24,g=TAU*(i+1)/24
  b.quad([cos(a)*r, .91,sin(a)*r],[cos(g)*r,.91,sin(g)*r],[cos(g)*r*.888,.91,sin(g)*r*.888],[cos(a)*r*.888,.91,sin(a)*r*.888],slate,1+.067*(i%2),skin.wall)
  b.quad([cos(a)*r*.921,1.608,sin(a)*r*.921],[cos(g)*r*.921,1.608,sin(g)*r*.921],[0,1.608,0],[0,1.608,0],slip,.923+.039*(i%3),skin.wall)
 }
}
function anchor(b){
 dais(b,9.24)
 const o=[0,10.673,0]
 circle(b,o,U,V,7.231,.37,.437,teal,60,120)
 circle(b,o,U,V,7.486,.096,.226,brass)
 circle(b,o,Z,U,7.679,.686,.287,jade,48,96)
 circle(b,o,Z,U,7.985,.107,.385,brass)
 circle(b,o,Z,U,7.312,.112,.361,light)
 circle(b,o,V,Z,6.853,.227,.352,brass)
 for(let k of both){
  const f=(x,y,z,r)=>[k*x,y,z,r]
  const x=6.972*k
  b.pole(x,0,1.596,.78,1.251,dark,.965,8,skin.rock)
  b.pole(x,0,2.344,8.292,.462,teal,.318,10,skin.wood)
  for(let j=0;j<3;j++){
   let h=2.297+j*3.415
   b.pole(x,0,h,.261,.684,brass,.664,10)
   b.pole(x,0,h+.242,.074,.729,light,.697,10)
  }
  b.pole(x,0,10.198,.237,.655,shadow,.847,8)
  for(let d of both){
   // Curving struts rise out of lotus plinths to the horizon ring.
   let a=6.363*d
   b.pole(k*3.405,a,1.582,.576,.976,teal,.691,8)
   b.pole(k*3.405,a,2.001,.168,.762,brass,.749,10)
   carved(b,[f(3.404,1.93,a,.54),f(4.543,3.664,a*.91,.311),f(3.305,6.376,a*.76,.423),f(4.46,8.72,a*.888,.368),f(5.324,9.217,a*.91,.236),f(5.373,10.517,a*.86,.224)],teal)
   carved(b,[f(3.418,2.347,a,.232),f(2.08,3.895,a,.166),f(2.346,4.641,a,.091),f(2.847,4.46,a,.014)],brass)
   carved(b,[f(4.639,8.826,a*.95,.186),f(3.942,9.294,a,.176),f(3.65,10.54,a*1.05,.127)],brass)
   chain(b,[f(3.428,2.39,a),f(6.951,2.4,0)],teal,.227)
  }
 }
 for(let i=0;i<12;i++){
  const a=i*TAU/12
  b.pole(7.692*cos(a),7.692*sin(a),10.711,.32,.139,light,.092,8)
 }
}
function sleeve(b){
 circle(b,O,U,V,6.36,.371,.256,brass,48,72)
 circle(b,O,Z,U,6.187,.148,.186,teal)
 const a=.423
 circle(b,O,[cos(a),sin(a),0],Z,5.862,.36,.168,jade,48)
 for(let i=0;i<12;i++){
  let q=TAU*i/12
  jewel(b,5.871*cos(q)*cos(a),5.871*cos(q)*sin(a),5.87*sin(q),.217,.234,.211,i%3?light:paper,8,5)
 }
 beam(b,[0,0,-6.819],[0,0,6.819],.122,shadow,.11,10)
}
function sight(b){
 circle(b,O,U,V,5.445,.261,.222,teal,48,60)
 beam(b,[0,-7.421,0],[0,7.421,0],.136,light,.128,10)
 jewel(b,0,0,0,1.275,1.275,1.275,verm,20,12,skin.paper)
 for(let k of both){
  beam(b,[.943*k,0,0],[5.933*k,0,0],.209,teal,.299,10)
  beam(b,[5.461*k,0,0],[5.817*k,0,0],.346,brass,.337,10)
  jewel(b,0,7.448*k,0,.513,.387,.512,brass,9,6)
 }
}
function sundial(b){
 dais(b,6.296)
 let n=[0,.61,.7924],a=[0,.7924,-.61],g=[0,5.872,0]
 const pos=(r,q,w)=>n.map((t,i)=>g[i]+r*(U[i]*cos(q)+a[i]*sin(q))+w*t)
 b.pole(0,0,1.55,1.863,1.592,teal,1.074,8,skin.rail)
 for(let i=0;i<48;i++){
  const p=TAU*i/48,q=p+TAU/48
  b.quad(pos(4.853,p,0),pos(4.853,q,0),pos(0,q,0),pos(0,p,0),i%4===0?'#d7c4ae':silver,.943+.029*(i%3),skin.paper)
  b.quad(pos(4.852,p,.063),pos(4.852,q,.063),pos(4.856,q,-.413),pos(4.856,p,-.413),slate)
  b.quad(pos(4.241,p,.027),pos(4.241,p+.012,.027),pos(i%4?3.77:2.24,p+.012,.027),pos(i%4?3.77:2.24,p,.027),i%4?teal:verm)
  if(i%4===0)jewel(b,...pos(3.082,q-.181,.05),.158,.147,.105,teal,6,3)
 }
 circle(b,g,U,a,4.615,.419,.464,jade,48,48)
 circle(b,g,U,a,2.049,.083,.084,brass,32)
 beam(b,pos(0,0,-3.71),pos(0,0,5.062),.148,teal,.054,7)
 for(let d of both)beam(b,[d*2.649,1.572,-1.476],pos(3.38,d*.636-PI/2,-.131),.25,teal,.417,8)
}
export function astroModels(make,id){
 if(id!==7)return
 make('wuAxis',anchor)
 make('wuDial',sundial)
 make('wuOrigin',sleeve)
 make('wuTube',sight)
}

export function starCourt(o){
 const {at,t,model}=o
 let p=t.sample(73,-24.188),yaw=-p.heading+.787
 p.y=t.sample(73).y-.346
 at('wuAxis',p,yaw,1.161)
 const Y=10.673*1.161,obj=new T.Object3D()
 obj.position.set(p.x,p.y+Y,p.z)
 obj.scale.setScalar(1.161)
 const active=['wuOrigin','wuTube'].map(name=>{
  model[name].animated=true
  at(name,obj.position,yaw,1.161)
  return model[name].data.at(-1)
 })
 let b=t.sample(122,22.487);b.y=t.sample(122).y+.85
 at('wuDial',b,-b.heading-.83,1.219)
 return r=>{
  let time=r?.t??0
  obj.rotation.set(.306,yaw-.544,Math.sin(.061*time)*.41+.47,'YXZ')
  obj.updateMatrix()
  active[0].mat.copy(obj.matrix)
  obj.rotateX(PI/2)
  obj.rotateY(.327*time+.331)
  obj.updateMatrix()
  active[1].mat.copy(obj.matrix)
 }
}
