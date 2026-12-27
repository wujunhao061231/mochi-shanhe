import * as T from 'three'
import {wheelAt} from '../wuSong.js'
import {mod,mix,rng,smooth,clamp} from '../data.js'
import {PI,TAU,geom,mesh,basic} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {oak,brass,teal,jade,light,silver,slate,coal,verm,shadow,paper,windBell} from './starGate.js'
const {cos,sin,pow,atan2,max,min,abs}=Math
const copper='#bd8649',bronze='#966841',onyx='#1a3a38',celadon='#6cb7ae',amber='#d78143',cream='#fae099',blue='#25585b',iron='#423239'
const sides=[-1,1]
const pt=(r,a,z)=>[r*cos(a),r*sin(a),z]
function bead(b,r,a,z,w,c){jewel(b,...pt(r,a,z),w,w,.68*w,c,7,5)}
function annulus(b,profile,n){
 for(let i=0;i<n;i++){
  let a=i*TAU/n,t=(i+1)*TAU/n
  for(let j=0;j<profile.length;j++){
   const [u,h,c]=profile[j],[v,y]=profile[(j+1)%profile.length]
   b.quad(pt(u,a,h),pt(v,a,y),pt(v,t,y),pt(u,t,h),c,.846+.127*sin(a-.176*j)+.05*(i%2),skin.lintel)
  }
 }
}
function sunWheel(b){
 annulus(b,[[16.371,1.169,teal],[16.682,1.561,brass],[16.945,1.643,onyx],[18.426,1.643,bronze],[18.577,1.392,jade],[18.942,1.184,teal],[19.24,.744,blue],[19.28,-.883,onyx],[18.6,-1.271,brass],[16.71,-1.271,teal],[16.43,-.967,jade]],112)
 const shade=['#245854','#32716a','#397768','#2a625d']
 for(let j=0;j<28;j++){
  const a=TAU*(j+.5)/28,k=j%7
  const rim=(dd,wr,y=1.699)=>pt(wr,a+dd*TAU/28,y)
  for(let side of sides){
   let t=side*.472
   b.quad(rim(0,16.992),rim(t,16.992),rim(t,18.28),rim(0,18.28),shade[(j+j%7)%4])
   const bends=[[.384,17.96],[.384,17.27],[.209,17.27],[.209,17.783],[.324,17.783]]
   chain(b,bends.map(([w,r])=>rim(w*side,r,1.761)),k?copper:light,.067,5)
  }
  bead(b,17.639,a,1.814,k?.312:.387,k?brass:paper)
  const p=pt(17.639,a,1.782)
  ovalArc(b,...p,.526,.526,k?bronze:light,.071,0,TAU,12)
 }
 for(let r of [16.387,16.808,18.43,19.227]){
  ovalArc(b,0,0,r>19?.578:1.632,r,r,r<17?light:brass,.107,0,TAU,108)
 }
 for(let i=0;i<8;i++){
  let a=PI*i/4,c=i%2?teal:brass
  const pos=(q,r,z=.55)=>pt(r,a+q,z)
  const outline=[[.0,20.366],[.036,21.177],[.06,20.444],[.071,19.98],[.11,20.322],[.134,21.105],[.161,20.316],[.181,19.836],[.216,19.279]]
  for(let k of sides){
   let pts=outline.map(([a,r])=>pos(a*k,r))
   for(let j=0;j+1<pts.length;j++){
    let u=pts[j],v=pts[j+1]
    b.quad(u,v,pos(k*outline[j+1][0],18.956),pos(k*outline[j][0],18.956),jade)
    beam(b,u,v,.124,c,.103,6)
   }
  }
  bead(b,20.377,a,.736,.641,light)
  ovalArc(b,...pos(0,20.392,.796),.971,.971,brass,.151,0,TAU,20)
 }
}
function polarBi(b){
 // The bronze sight ring is a separate moving casting. Four channels
 // are polished bright, with old green wax in the incised lines.
 annulus(b,[[14.613,1.732,cream],[14.788,1.96,jade],[16.116,1.96,copper],[16.314,1.638,blue],[16.314,-.91,bronze],[14.793,-.91,onyx],[14.613,-.717,teal]],96)
 for(let j=0;j<72;j++){
  const a=TAU*j/72,third=j%3===0,six=j%6===0
  beam(b,pt(14.72,a,2.03),pt(six?16.18:third?15.763:15.213,a,2.03),six?.137:.068,six?paper:light,.052,5)
  if(third)bead(b,15.691,a+.043,2.023,.162,cream)
  if(six){
   let tip=pt(14.064,a,2.091)
   b.quad(tip,pt(14.87,a-.028,2.031),pt(15.518,a,2.057),pt(14.87,a+.028,2.031),cream)
   jewel(b,...tip,.182,.191,.168,paper,6,4)
  }
 }
 ovalArc(b,0,0,1.943,14.589,14.589,cream,.103,0,TAU,88)
 ovalArc(b,0,0,1.955,16.208,16.208,bronze,.125,0,TAU,88)
}


// A pair of hollow bronze beasts braces the axle. Sculpt the muzzle,
// upper and lower jaws separately. Arched brows and horns follow the
// longer pressure stroke of the chased ornament under the cheek.
function chi(b){
 const collar='#243837',verdigris='#49796b'
 b.clad(skin.brick,1.98,-10.628,0,7.641,8.421,8.534,slate,1,.85)
 for(let [y,w,h,d,c] of [[-7.241,8.418,.376,8.54,teal],[-6.89,8.277,.289,8.438,brass],[-4.621,7.631,.26,7.913,iron],[-2.846,7.721,.831,8.252,copper],[-2.411,7.441,.441,8.249,light]]){
  b.clad(skin.lintel,2.086,y,0,w,h,d,c)
 }
 b.pole(2.127,0,-2.347,4.716,3.739,blue,2.152,12)
 jewel(b,.397,1.109,.746,2.671,3.146,3.416,teal,11,7)
 jewel(b,-.308,2.714,2.584,2.226,1.909,2.322,verdigris,11,7)
 // Nose bridge, ruyi-shaped nose and open jaw.
 beam(b,[-.349,2.873,3.133],[-2.482,1.974,6.319],1.404,bronze,.853,9)
 jewel(b,-2.654,1.888,6.228,1.822,.911,1.341,copper,11,6)
 jewel(b,-1.793,.359,4.716,1.486,.869,2.668,iron,9,6)
 carved(b,[[-.348,-1.342,2.253],[-1.582,-.982,4.374],[-2.411,-.689,5.852],[-2.677,-.15,6.547]],verdigris,.687,7,4)
 for(let k of sides){
  const d=(x,y,z)=>[-.662+k*x-.417*(z-3.012),y,z+k*.31*x]
  jewel(b,...d(1.372,2.868,3.652),.923,.891,.74,collar)
  jewel(b,...d(1.419,2.882,4.006),.671,.72,.632,cream)
  jewel(b,...d(1.323,2.942,4.441),.281,.429,.283,coal)
  jewel(b,...d(1.346,3.148,4.658),.077,.106,.091,paper,6,4)
  carved(b,[d(.04,2.936,4.651),d(.84,3.741,4.531),d(1.974,3.81,4.022),d(2.643,4.311,3.196),d(3.117,5.821,2.944)],copper,.311,7,4)
  carved(b,[d(.242,2.93,4.916),d(.95,3.734,4.746),d(1.99,3.884,4.265),d(2.796,4.326,3.173)],cream,.092,5,3)
  jewel(b,...d(.79,2.203,6.781),.417,.317,.398,onyx)
  carved(b,[d(.13,2.123,7.229),d(.761,2.637,6.959),d(1.07,2.519,6.649),d(1.33,2.041,6.683)],light,.125,6,4)
  for(let i=0;i<3;i++){
   let z=5.84-.673*i
   beam(b,d(1.092,1.399,z),d(1.114,.463+.286*i,z+.323),.19,cream,.03,6)
  }
  // Four slender tines branching from each antler.
  let crown=[d(1.48,3.554,2.397),d(2.717,5.188,1.739),d(3.162,6.734,.763),d(4.723,7.27,-.516),d(6.159,8.717,-1.632)]
  for(let j=0;j<4;j++){
   let a=crown[j],q=crown[j+1]
   beam(b,a,q,.659-.139*j,copper,.493-.146*j,7)
   if(j){
    let stem=[a[0]+.068*k,a[1]+1.761,a[2]+1.191]
    beam(b,a,stem,.336,bronze,.173,7)
    beam(b,stem,[stem[0]-.472*k,stem[1]+1.33,stem[2]+.282],.173,light,.053,6)
   }
  }
  for(let j=0;j<4;j++){
   let z=3.431-1.661*j
   carved(b,[d(1.677,.581,z),d(2.948,1.242,z),d(3.591,2.67,z-1.022),d(3.93,4.321,z-1.713)],j%2?teal:verdigris,.647-.03*j,6,3)
   carved(b,[d(2.011,.364,z),d(3.22,1.356,z),d(3.806,2.727,z-1.01),d(4.31,4.618,z-1.888)],light,.141,5,3)
  }
  // A coiled whisker trails from the side of the muzzle.
  carved(b,[d(1.122,1.824,6.981),d(2.474,1.272,7.191),d(3.829,.314,6.932),d(4.411,.826,6.721),d(4.346,1.457,6.591),d(3.717,1.581,6.54)],brass,.146,6,6)
  carved(b,[d(1.552,.06,4.118),d(2.281,-2.684,3.816),d(3.282,-3.674,3.371),d(3.38,-5.113,4.326)],brass,.178,6,4)
  windBell(b,...d(3.38,-6.228,4.326),1.241)
 }
}
export function wheelModels(make,id){
 if(id!==7)return
 make('wuDragon',chi)
 make('borer',sunWheel)
 make('polarBi',polarBi)
}

function pediments(o,s){
 const {t,at,terrain}=o
 let q=t.sample(s,0,4.463)
 const yaw=-q.heading
 at('borer',q,yaw)
 for(let k of sides){
  const post=(x,y,z)=>local(q,k*x,y,z)
  const p=post(22.186,-1.664,1.619)
  at('wuDragon',p,yaw,k,1,1)
  for(let [x,y,z,w,d] of [[23.431,-10.623,1.469,10.448,9.732],[27.873,-16.018,-4.425,8.76,11.923],[22.526,-22.296,9.677,8.18,8.681]]){
   let top=post(x,y,z),bottom=max(-18,min(top.y-29,terrain.at(top.x,top.z)-4.337))
   // 两条山道从轮台下穿。承台缩到与上层岩拱咬合，不再落入下层弯道。
   if(s>6800&&s<6915)bottom=max(bottom,t.sample(4050).y+32)
   at('wuling3',{...top,y:bottom},yaw+.149*k,w,top.y-bottom,d)
  }
  for(let [x,y,z,r,h] of [[22.443,-10.599,1.565,1.926,-8.623],[22.441,-9.816,1.535,1.842,-6.836]]){
   let a=post(x,y,z)
   at('wuling6',a,yaw,r*.713,h-y,r)
  }
  piece(o,'ringHinge'+k,b=>{
   let xyz=(x,y,z)=>{let a=post(x,y,z);return [a.x,a.y,a.z]}
   for(let a of [-1,1]){
    beam(b,xyz(23.631,-5.189,a*2.71),xyz(18.052,.006,1.044*a),.741,blue,.917,7)
    beam(b,xyz(26.521,-5.1,a*2.88),xyz(18.249,.033,1.2*a),.556,brass,.62,7)
   }
   beam(b,xyz(17.538,0,-3.381),xyz(17.538,0,3.383),.947,brass,.947,12)
   jewel(b,...xyz(17.538,0,3.383),.967,.967,.634,light,8,6)
  })
 }
 return q
}
function solid(o,s,x,w,top,d=.908,turn=0){
 let p=o.t.sample(s,x),y=max(-15,min(top-25,o.terrain.at(p.x,p.z)-6.737))
 if(s>=6870&&s<6930)y=max(y,o.t.sample(4050).y+34)
 o.at('wuling3',{...p,y},-p.heading+turn,w,top-y,w*d)
}
function platform(o){
 let {t,at}=o,w=t.spans.find(s=>s.soar)
 const R=rng(6739192)
 for(let [s,x,r,d,h] of [
  [6702,-3,20,1.18,-7],[6726,-1,12,.94,-8],[6883,0,19,1.226,-4],[6887,-11,11,1.169,-6],
  [6893,10,13,1.566,-8],[6912,-7,21,1.061,-5],[6932,5,18,1.372,-7],
  [6963,0,23,1.315,-11],[6991,3,18,1.332,-8],[7017,4,22,1.17,-12],
  [7053,5,23,1.153,-12],[7092,1,24,1.261,-12],[7133,3,24,1.297,-13],
  [7174,3,21,1.117,-10],[7209,2,19,1.19,-12],[7247,3,19,1.25,-13]
 ])solid(o,s,x,r,t.sample(s).y+h,d,R()*.362-.171)
 // A projecting, beam-ended landing with no lip above the driving plane.
 const deck=w.e
 piece(o,'skyThreshold',b=>{
  const pt=(s,x,h)=>{let p=t.sample(s,x,h);return [p.x,p.y,p.z]}
  for(let k=-3;k<=3;k++){
   let p=k*3
   beam(b,pt(deck+.282,p,-1.821),pt(deck+25.943,p,-1.768),.861,shadow,.717,6,skin.wood)
   for(let i=0;i<4;i++){
    const start=deck+.956+(3-i)*2.04
    beam(b,pt(start,p,-5.637+i*1.241),pt(deck+25.744,p,-4.614+i*1.016),.777,i===3?brass:i===0?teal:verm,.724,5,skin.wood)
   }
   beam(b,pt(deck+18.928,p,-14.593),pt(deck+3.688,p,-2.767),.824,oak,.631,6,skin.wood)
  }
  for(let [h,d,y,r,c] of [[-1.26,.31,.26,.413,teal],[-1.848,.295,.263,.247,brass],[-2.662,1.381,.144,.58,verm],[-3.417,2.828,.247,.454,teal],[-4.522,4.956,.118,.702,shadow]]){
   beam(b,pt(deck+d,-10.581,h),pt(deck+d,10.581,h),r,c,r,6,skin.lintel)
  }
 })
 // Do not obstruct the line to the sun, just beyond the first bend.
 for(let a of [
  [6763,-52,23,26,4],[6771,55,22,13,5],[6818,-54,17,9,1],[6856,-51,23,28,2],
  [6899,-53,22,39,0],[6916,43,17,4,3],[6948,29,11,9,2],[6983,-31,12,26,1],
  [7058,41,17,8,5],[7117,-39,16,25,3],[7193,37,15,17,0]
 ])o.group(...a)
 for(let s of [6895,6913,6941,6967,6991,7021,7047,7061,7093,7116,7131,7162,7181,7199,7234]){
  for(let k of sides){
   let p=t.sample(s,k*(23.66+5.552*R()))
   let h=t.sample(s).y+(s>6988?5.211:2.172)*(1.41-R()*2.6)
   o.summit(p,6.829,h,5,R()*PI,.884,.861+.361*R(),R()<.843?Math.floor(R()*3):4)
  }
 }
}
export function skyWheel(o){
 const {model,at}=o
 platform(o)
 const p=pediments(o,wheelAt),yaw=-p.heading
 const obj=new T.Object3D()
 obj.position.set(p.x,p.y,p.z)
 model.polarBi.animated=true
 at('polarBi',p,yaw)
 const part=model.polarBi.data.at(-1)
 return r=>{
  const time=r?.t||0
  const stamp=r?.wheel
  const age=stamp?time-stamp.t:31
  const gain=stamp?.hit?1:0
  obj.rotation.set(.031*sin(time*.843),yaw+.039*cos(time*.467),.233*time+gain*.52359878*smooth(age,0,.977),'YXZ')
  obj.updateMatrix()
  part.mat.copy(obj.matrix)
 }
}
