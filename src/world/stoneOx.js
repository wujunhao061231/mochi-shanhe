import {rng,mix,smooth,clamp} from '../data.js'
import {TAU,PI} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,relief,jewel,carved,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'
import {inscription} from './inscribed.js'
import {local} from '../portals.js'
const {sin,cos,abs,max,min}=Math
const bronze='#7d572d',gold='#ce8f39',leaf='#e6b051',corn='#efc878',oxid='#657754',ink='#261e16',soot='#342821'
const sienna='#593d27',soil='#6d5942',earth='#8f7b5f',silver='#bdb191',stone='#786b54',beige='#c4a46a',lichen='#616543'
const deep='#47251b',indian='#a5351d',wood='#6e4427',lime='#ecdcb4',both=[-1,1]
const xyz=p=>[p.x,p.y,p.z]

// A pair of kneeling stone oxen. The hooves turn beneath the folded
// forelegs. The line from the back of the skull to the tail is unbroken.
function bull(b){
 const angle=(a,n)=>Math.sign(a)*Math.pow(abs(a),n)
 function shape(z,y,rx,ry,stations,shade){
  let at=(i,a)=>{
   const [d,r,h,Y=0]=stations[i]
   return [r*rx*angle(sin(a),.883),y+Y+ry*h*angle(cos(a),.834),z+d]
  }
  const n=26,R=rng(694235)
  for(let i=1;i<stations.length;i++)for(let k=0;k<n;k++){
   let a=TAU*k/n,r=TAU*(k+1)/n
   b.quad(at(i-1,a),at(i-1,r),at(i,r),at(i,a),shade,.843+.251*cos(a-.813)+.073*R(),skin.rock)
  }
 }
 shape(0,1.817,1.198,1.309,[
  [-3.13,0,0,-.32],[-3.029,.432,.516,-.269],[-2.817,.746,.838,-.117],[-2.401,.932,.921],
  [-1.813,1,.994,.029],[-1.111,1.05,.955,.011],[-.518,1,.954,.071],[.078,.953,1.052,.119],
  [.468,.916,1.13,.126],[.832,.878,1.181,.23],[1.093,.874,1.119,.201],[1.404,.791,1.074,.206],
  [1.841,.729,.941,.152],[2.063,.65,.86,.161],[2.318,.527,.742,.199],[2.502,0,0,.21]
 ],soil)
 shape(2.516,2.781,.983,.916,[
  [-1.034,0,0,.085],[-.77,.706,.68,.124],[-.426,.848,.896,.12],[-.064,.996,1,.067],
  [.31,1.023,.966,.087],[.58,.947,.888],[.827,.816,.776,-.12],[1.071,.637,.638,-.323],
  [1.274,.612,.518,-.504],[1.51,.432,.334,-.574],[1.574,0,0,-.583]
 ],earth)
 // Quiet shoulders and scalloped joints, the cut of the chisel visible
 // beneath the raised spiral on each shoulder.
 for(let k of both){
  jewel(b,k*.959,1.422,-1.984,.647,1.219,.928,soil,11,8,skin.rock)
  jewel(b,k*1.096,.713,-1.761,.597,.579,1.073,stone,10,7,skin.rock)
  jewel(b,k*.892,1.463,1.016,.576,1.126,.806,earth,11,8,skin.rock)
  jewel(b,k*.82,.686,1.786,.48,.471,1.032,soil,11,7,skin.rock)
  chain(b,[[k*1.212,1.551,1.268,.375],[k*1.129,.942,2.333,.404],[k*.792,.541,2.449,.319],[k*.55,.48,1.73,.229]],earth,.29,7,skin.rock)
  jewel(b,k*.542,.449,1.62,.33,.26,.378,soot,8,5,skin.rock)
  let curl=Array.from({length:19},(_,j)=>{
   let a=j*.442,d=.551-.024*j
   return [k*(1.385+.096*j/18),1.624+d*sin(a),1.123+d*cos(a)]
  })
  chain(b,curl,beige,.039,5)
  let line=[
   [k*.629,3.284,2.578,.279],[k*1.033,3.536,2.374,.333],[k*1.463,3.663,2.262,.282],
   [k*1.881,3.852,2.37,.246],[k*2.219,4.269,2.628,.19],[k*2.31,4.671,2.955,.133],
   [k*2.189,4.941,3.247,.066],[k*2.117,5.074,3.465,.01]
  ]
  carved(b,line,gold,.266,9,5,skin.wall)
  let edge=line.map(([x,y,z,w])=>[x,y+.121*w,z+w*.829,w*.182])
  carved(b,edge,corn,.064,5,3)
  for(let j=0;j<3;j++){
   let x=.948+j*.117
   beam(b,[k*x,3.498+j*.05,2.413-j*.044],[k*(x+.063),3.532+j*.05,2.381-j*.044],.354-j*.008,j%2?soot:leaf,.36-j*.013,9)
  }
  carved(b,[[k*.65,2.992,2.634,.229],[k*1.292,3.253,2.436,.238],[k*1.826,3.411,2.626,.124],[k*1.977,3.384,2.854,.014]],soil,.173,8,3,skin.wall)
  jewel(b,k*.751,2.98,3.113,.186,.14,.151,ink,10,6)
  jewel(b,k*.786,3.028,3.21,.066,.078,.091,leaf,8,5)
  let brow=[[k*.381,3.161,3.262,.111],[k*.637,3.261,3.189,.133],[k*.87,3.335,3.041,.147],[k*1.053,3.283,2.928,.02]]
  carved(b,brow,bronze,.111,6,3)
 }
 jewel(b,0,2.114,3.904,.764,.408,.411,soil,14,8,skin.rock)
 for(let k of both)jewel(b,k*.381,2.269,4.238,.147,.1,.072,soot,8,5)
 ovalArc(b,0,1.938,4.338,.281,.318,gold,.051,0,TAU,24)
 carved(b,[[-.71,2.04,-2.575,.13],[-1.036,1.541,-2.848,.111],[-1.529,.776,-2.71,.124],[-1.616,.627,-2.199,.162],[-1.712,.439,-1.71,.043]],soot,.191,6,4)
 let yoke=Array.from({length:27},(_,n)=>{
  let a=TAU*n/26
  return [1.072*sin(a),2.152+1.479*cos(a),1.807-.411*cos(a)]
 })
 chain(b,yoke,indian,.173,6)
 b.pole(0,2.431,.941,.548,.337,bronze,.273,10)
 b.pole(0,2.431,.902,.166,.384,leaf,.398,10)
 jewel(b,0,.912,2.431,.117,.173,.117,ink,6,4)
 b.clad(skin.brick,0,-17.63,0,6.746,15.97,10.281,stone,.791,.818)
 b.clad(skin.wall,0,-2.26,0,5.789,.957,8.848,earth)
 b.clad(skin.wall,0,-1.332,0,5.988,1.117,8.862,soil,.873)
 b.clad(skin.lintel,0,-.814,0,6.011,.462,8.916,beige)
 b.clad(skin.rock,0,-.291,0,6.464,.617,9.379,silver)
 for(let k of both)for(let j of both){
  b.pole(j*2.667,4.114*k,.311,.189,.26,stone,.237,6)
  jewel(b,j*2.667,.591,4.114*k,.243,.29,.243,leaf,7,5)
 }
}
export function oxStoneModels(make,id){
 if(id!==6)return
 make('goldenBull',bull)
}

export function oxMarks(o){
 const {t,at,terrain}=o,f=t.forks[5]
 const pos=(d,x,h)=>{let s=f.s+d/f.scale,q=t.sample(s,x,0,{},6);q.y=t.sample(s,0,0,{},6).y+h;return q}
 for(let [d,x,h,m,a] of [[88.661,-16.41,6.833,2.051,.182],[291.661,-13.076,3.918,1.586,.356]]){
  let p=pos(d,x,h),yaw=-p.heading+a
  at('goldenBull',p,yaw,m)
  o.reserved.push({...p,radius:7.548*m})
  const pad=o.buttress(p,m*3.134,p.y-1.326*m,3,yaw,1.12)
  if(d<110){
   let q={...p,heading:-yaw,right:cos(yaw),sin:-sin(yaw)}
   for(let v of [-6.583,0,6.259]){
    let a=local(q,1.37,0,v)
    let h=terrain.at(a.x,a.z)-7.532
    if(h<p.y-6.33)at('jianCliff3',{...a,y:h},yaw,6.14,p.y-4.933-h,5.746)
   }
  }
 }
 let label=pos(15.98,11.668,1.446)
 inscription(o,label,'金牛关',1,4.611,8.79,'#ffce6b','关',.652,'#6d5743')
 o.buttress(label,3.29,label.y-.41,3,-label.heading)
 o.model.goldenBull.reach=263
}
