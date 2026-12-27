import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {mix,rng} from '../data.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {cos,sin,abs,ceil,hypot,max,min}=Math
const tile='#37434d',blue='#345865',warm='#ce9463',timber='#5c3b2d',red='#984026',gris='#86796d'
const both=[-1,1]

// Polygonal pavilion roof. Separate creased ridge lines, corner rafters
// and overhanging eaves turn up at the windward tips.
export function crown(b,h,r,t,side=6,c=teal,edge=brass){
 const pt=(a,d,y)=>[cos(a)*d,y,sin(a)*d]
 const step=TAU/side
 for(let j=0;j<side;j++){
  let a=(j+.5)*step,z=(j+1.5)*step
  let point=(u,v)=>{
   let d=(1-v*.951)*r
   let y=h+t*(.32*v+.68*v*v+.173*(1-v)**1.93*(2*u-1)**4)
   return [d*mix(cos(a),cos(z),u),y,d*mix(sin(a),sin(z),u)]
  }
  for(let k=0;k<10;k++){
   let u=k*.1,l=u+.1
   for(let i=0;i<5;i++){
    let v=i*.2,w=v+.2
    b.quad(point(u,v),point(l,v),point(l,w),point(u,w),c,(.846+.051*(k%2)+.17*cos(a+1.67))*(1+.14*v),skin.tile,[u,v,l,v,l,w,u,w])
   }
   let m=point(u,0),n=point(l,0)
   beam(b,m,n,r*.016,edge,r*.016,4)
   beam(b,[...m].map((p,k)=>k===1?p-r*.028:p),[...n].map((p,k)=>k===1?p-r*.028:p),r*.021,timber,r*.021,4)
  }
  const bend=[]
  for(let i=0;i<6;i++){
   const [x,y,z]=point(0,i*.2)
   bend.push([x,y+r*.023,z])
  }
  chain(b,bend,jade,r*.024)
  let x=cos(a)*r,z0=sin(a)*r
  carved(b,[[.77*x,h+t*.16,.77*z0,.038*r],[x,h+.223*t,z0,.026*r],[1.061*x,h+.385*t,1.061*z0,.006*r]],edge,.038*r,5,2)
  beam(b,pt(a,.51*r,h-r*.127),pt(a,.94*r,h+.114*t),r*.03,darkWood,r*.042,5)
 }
 b.pole(0,0,h+t-.131,.277,.086*r,brass,.062*r,10)
 b.pole(0,0,h+t+.137,.531,.044*r,teal,.019*r,7)
 jewel(b,0,h+t+.727,0,.224,.293,.224,light,7,4)
 b.pole(0,0,h+t+.891,r*.117,.078,brass,.015,6)
}
const darkWood='#392d28'
function watch(b){
 b.pole(0,0,-.425,.631,5.902,slate,6.146,12,skin.rock)
 b.pole(0,0,.167,.241,6.213,marble,6.181,12)
 for(let i=0;i<12;i++){
  const cap=(a,h,r)=>[r*sin(a*PI/6),h,r*cos(a*PI/6)]
  b.quad([0,.406,0],cap(i,.406,6.18),cap(i+1,.406,6.18),[0,.406,0],marble,.94,skin.brick)
  b.quad([0,-.424,0],cap(i+1,-.424,5.902),cap(i,-.424,5.902),[0,-.424,0],slate,.72,skin.wood)
 }
 const p=(j,y,r=4.626)=>[cos((j+.5)*PI/3)*r,y,sin((j+.5)*PI/3)*r]
 for(let j=0;j<6;j++){
  let [x,,z]=p(j,0)
  b.quad(p(j,.397,6.134),p(j+1,.397,6.134),[0,.397,0],[0,.397,0],gris,1.138,skin.wall)
  b.pole(x,z,.364,.722,.412,gris,.294,8)
  b.pole(x,z,.982,4.807,.241,red,.208,10,skin.wood)
  b.pole(x,z,1.063,.097,.251,light,.264,9)
  b.pole(x,z,4.622,.271,.256,blue,.364,7)
  b.pole(x,z,4.872,.17,.323,warm,.331,8)
  b.pole(x,z,5.02,.792,.448,teal,.643,7,skin.lintel)
  beam(b,p(j,5.067),p(j+1,5.067),.211,timber,.211,5,skin.wood)
  beam(b,p(j,5.43),p(j+1,5.43),.259,blue,.259,5,skin.lintel)
  if(j%3!==2){
   beam(b,p(j,1.437),p(j+1,1.437),.118,red)
   for(let i=1;i<=6;i++){
    let q=p(j,0),v=p(j+1,0)
    b.pole(mix(q[0],v[0],i/7),mix(q[2],v[2],i/7),.377,1.02,.071,red,.089,6)
   }
  }
  let [xx,,zz]=p(j,0,6.617)
  if(j%2)windBell(b,xx,5.453,zz,.966)
  else b.lantern(xx,5.217,zz,verm,1.197)
 }
 crown(b,5.926,7.341,3.76,6,tile)
}
const marble='#c0ad93'
function foundation(b){
 // A stone floor closes the collar under the openwork pavilion.
 for(let i=0;i<12;i++){
  const cap=a=>[5.637*sin(a*PI/6),.037,5.637*cos(a*PI/6)]
  b.quad([0,.037,0],cap(i),cap(i+1),[0,.037,0],slate,.91,skin.brick)
 }
 b.pole(0,0,-34.771,34.81,6.443,gris,5.634,12,skin.brick)
 b.pole(0,0,-.956,.558,5.921,slate,6.469,12,skin.lintel)
}
function lamp(b){
 b.pole(0,0,-3.312,4.205,.477,slate,.341,8,skin.rock)
 b.pole(0,0,.727,3.24,.214,teal,.189,8)
 b.pole(0,0,3.806,.267,.239,brass,.267,8)
 b.pole(0,0,4.018,2.04,.557,verm,.497,8,skin.lamp)
 b.pole(0,0,4.772,.186,.586,light,.581,8)
 b.pole(0,0,6.071,.169,.724,teal,.742,8)
 b.pole(0,0,6.242,.518,.9,blue,.127,8,skin.tile)
 b.pole(0,0,6.7,.614,.189,brass,.026,8)
 for(let k of both){
  carved(b,[[0,2.658,0,.101],[.334*k,2.841,0,.095],[.798*k,3.521,0,.085],[.972*k,3.709,0,.071],[1.172*k,4.036,0,.026]],brass,.13)
  b.pole(.421*k,0,3.378,.627,.048,oak)
 }
}
function terrace(b){
 b.clad(skin.brick,0,-26.41,0,7.343,26.258,5.817,gris,.827,.968)
 b.clad(skin.wall,0,-.297,0,7.387,.449,6.037,marble)
 b.prism(0,.118,2.17,7.376,.076,.112,brass)
 for(let i of [-1,1]){
  const x=i*1.839
  b.pole(x,-2.496,.144,.794,.224,slate,.17,8)
  b.pole(x,-2.496,.881,.949,.121,teal,.122,8)
  jewel(b,x,1.952,-2.496,.194,.291,.19,brass,6,4)
 }
 for(let y of [.562,1.543])b.prism(0,y,-2.49,7.354,.158,.16,teal)
 b.clad(skin.rail,0,.631,-2.492,7.363,.887,.127,gris)
}
export function skyModels(make,id){
 if(id!==7)return
 make('wuPavilion',watch)
 make('wuFoundation',foundation)
 make('wuTerrace',terrace)
 make('wuFlare',lamp)
}
export function highCourt(o){
 const {t,at,terrain,summit}=o
 const R=rng(574657)
 for(let [base,end,k] of [[12123,12207,-1],[12131,12235,1],[108,183,-1],[62,109,1],[142,166,1]]){
  for(let s=base,i=0;s<=end;s+=7.21,i++){
   let b=t.sample(s),p=t.sample(s,(b.width+3.616)*k)
   p.y=b.y+b.bank*(b.width+.73)*k-.176
   at('wuTerrace',p,-p.heading-k*PI/2,1,1,1,-k*b.pitch*.75,0)
   if(i%4===0&&s!==12131)at('wuFlare',{...p,y:p.y+.134},-p.heading,.842+.12*R())
   if(i%5===3&&abs(s%t.L-19)>6){
    const q=local(p,k*.633,0,-.468)
    q.y=p.y+.148
    at('tree_wu'+(i%2?4:5),q,-p.heading,.591)
   }
  }
 }
 for(let [s,x,dy,w] of [[12132,-24,1.47,1.44],[18,24,2.413,1.154],[157,-25,2.88,1.431],[234,24,4.284,1.184],[346,-34,3.147,1.028],[556,-31,3.46,1.27],[802,-39.42,3.76,1.235]]){
  const p=t.sample(s,x),yaw=-p.heading-Math.sign(x)*(PI*.46+.048*R())
  p.y=t.sample(s).y+dy
  let q=summit(p,w*8.8,p.y-1.816,3,yaw,.962)
  at('wuFoundation',p,yaw,w,q?.y?Math.max(.326,(p.y-q.y+.8)/28):1.42,w)
  at('wuPavilion',p,yaw,w)
 }
 for(let [s,x,w,y,j,h] of [
  [11,-29,8,4,1,1.081],[33,22,6,4,3,.993],[57,29,9,8,3,1.33],
  [83,19,5,2,3,.946],[103,-26,8,7,2,1.144],[132,-23,9,5,0,1.377],
  [148,22,6,4,1,1.273],[174,-26,8,5,3,1.423],[222,18,4,5,6,.898],
  [241,-24,8,7,0,.966],[266,27,7,6,1,1.164],[292,-23,7,6,2,1.021],
  [304,33,12,7,3,1.168],[354,28,11,5,4,1.18],[396,29,9,6,1,.941],
  [471,26,7,13,2,1.19],[475,-23,7,7,5,1.21],[513,28,9,16,3,1.03],
  [580,19,4,8,0,1.15],[592,29,11,21,1,1.322],[626,23,7,9,3,1.041],
  [667,-27,9,4,0,1.061],[701,29,10,21,4,1.16],[755,23,7,8,3,1.31],
  [774,-32,11,13,0,1.101],[821,21,6,7,3,.944],[868,22,6,12,2,1.13],
  [888,-27,8,6,2,1.477],[912,-43,16,23,1,1.282],[963,24,7,23,0,.97],
  [1003,35,13,29,2,1.518],[1075,-29,11,4,2,.93],[1111,21,6,4,3,1.033]
 ]){
  let p=t.sample(s,x)
  let q=summit(p,w,t.sample(s).y+y,j,R()*TAU,.932,h,Math.floor(R()*3.96))
  if(!q)continue
  for(let k of both){
   const e=local(p,x*.063,0,k*(w*1.184+1)),v=w*(.441+R()*.247)
   summit(e,v,q.y-y*.61-1.4*R(),6,.71*R(),.814,h*.536,4)
  }
 }
}

// The lower path winds behind the main watercourse, then doubles back
// onto a second storey. It is supported from the cliff, never the road.
export function hangingWalk(o,loc){
 const {at,t}=o
 let p=loc(0,0,0),e=loc(1,0,0)
 let yaw=Math.atan2(p.z-e.z,e.x-p.x)
 let node=([x,y,z],dx,dy,dz)=>{
  let pt=loc(x+dx,y+dy,z+dz)
  return [pt.x,pt.y,pt.z]
 }
 let R=rng(202314)
 const walks=[
  [[-153,-136,51],[-128,-136,64],[-94,-127,62],[-69,-125,62],[-35,-119,62],[-9,-119,52],[18,-122,64],[55,-122,81],[76,-116,88],[105,-116,90]],
  [[103,-116,90],[84,-97,81],[44,-92,67],[12,-92,58],[-12,-87,48],[-37,-89,52],[-78,-81,51],[-110,-81,56],[-131,-74,53]],
  [[-75,-81,50],[-52,-63,46],[-24,-48,41],[-27,-25,35],[-52,-21,29],[-77,-10,26]]
 ]
 const gable=(x,y,z,k,w=.936)=>{
  const p=loc(x,y+.019,z)
  at('wuPavilion',p,yaw+.231*k,w)
  const floor=loc(x,y-.536,z)
  // Each platform is tied back into the cliff by the gallery crossbeams.
  piece(o,'wuGantry'+x,b=>{
   for(let d of both){
    const q=[x+2.96*d*w,y,z]
    beam(b,node(q,0,-.869,3.987),node(q,0,-.869,-27),.492*w,timber,.556*w,6,skin.wood)
    beam(b,node(q,0,-.898,.674),node(q,0,-24.184,-29),.39*w,red,.59*w,5,skin.wood)
    beam(b,node(q,0,-.998,-4.129),node(q,0,-14.24,-4.614),.247*w,timber,.312*w,6)
   }
   for(let i=-1;i<2;i++){
    let z0=z+i*2.611*w
    beam(b,node([x,y,z0],-5*w,-.516,0),node([x,y,z0],5*w,-.516,0),.344,oak,.34,5)
   }
  })
 }
 gable(-121,-134.24,64,0,1.441)
 gable(-40,-120.154,62,-1,1.18)
 gable(55,-122,81,1,1.174)
 gable(-78,-81,51,2,.932)
 gable(15,-92,59,-2,1.012)
 for(let k=0;k<walks.length;k++){
  const path=walks[k]
  piece(o,'wuWalk'+k,b=>{
   let post=0
   for(let j=1;j<path.length;j++){
    const a=path[j-1],u=path[j],dx=u[0]-a[0],dz=u[2]-a[2],dh=u[1]-a[1]
    const len=hypot(dx,dz),planks=ceil(max(len*.133,abs(dh)*.59)),w=k===2?1.61:2.427
    const point=s=>a.map((x,i)=>mix(x,u[i],s))
    const P=(s,z,h)=>node(point(s),0,h,z)
    for(let i=0;i<planks;i++){
     const m=i/planks,n=(i+1)/planks,p=point(m)
     b.quad(P(m,-w,.01),P(m,w,.01),P(n,w,.01),P(n,-w,.01),timber,1.04,skin.wood)
     b.quad(P(m,w,0),P(m,w,-.663),P(n,w,-.663),P(n,w,0),oak,.874,skin.wood)
     beam(b,P(m,w,-.364),P(n,w,-.364),.188,red,.184,4)
     for(let d of both){
      beam(b,P(m,d*w,.823),P(n,d*w,.823),.092,warm,.08,4)
      beam(b,P(m,d*w,1.707),P(n,d*w,1.707),.096,verm,.096,4)
      beam(b,P(m,w*d,-.68),P(m,w*d,1.981),.137,red,.128,5)
     }
     if(i%2===0||len>22){
      let z=Math.min(-17,21-p[2])
      beam(b,P(m,w+.332,-.674),P(m,z,-.832),.237,timber,.26,4,skin.wood)
      beam(b,P(m,w-.413,-.876),P(m,z,-22.42),.193,timber,.391,4,skin.wood)
     }
     if(post++%5===0){
      beam(b,P(m,w,-.221),P(m,w+.811,5.271),.13,oak,.096,6)
      beam(b,P(m,w+.62,4.853),P(m,w+2.142,4.875),.12,red,.117,5)
      let [x,y,z]=P(m,w+1.715,3.43)
      b.lantern(x,y,z,post%3?verm:'#f5aa5d',1.349)
     }
    }
   }
  })
 }
}
