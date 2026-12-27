import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'

// A sloping string bed meets the right-hand return of the dash.
const sycamore='#b76d49',plum='#582739',ash='#311727',gold='#ecb56e',rose='#b65466'
const pipa={
 draft:c=>({top:-.443,edgeHeight:.151,curve:.058,window:.787,base:plum,deep:ash,lacing:gold,face:sycamore,material:WOOD,finish:CLOTH,rim:gilt,dial:1,hub:-.923,center:-.017,mirrorCurve:.781,fuel:[-.682,-.671,.558,.14]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.017,-.481,.026],[.418,-.439,.057],[.737,-.422,.069],[1.023,-.465,.077],[1.421,-.346,.077],[1.767,-.17,.003]],.581,.071,plum,LACQUER,ash,gold)
   rail(s,[[.063,-.463],[.736,-.427],[1.055,-.458],[1.414,-.336],[1.657,-.229]],.532,rose,.022,WOOD,ivory)
   blade(s,1.267,-.678,.552,.773,.638,.086,rose,CLOTH,gold,.71)
   for(let j=-1;j<=1;j++)blade(s,1.46,-.496,.486,1.357+j*.524,.18-abs(j)*.041,.031,j===0?ivory:rose,CERAMIC,gold)
  })
  facet(s,[[.409,-.541],[.69,-.47],[1.43,-.457],[1.404,-.647],[.671,-.814],[.372,-.739]],.664,sycamore,WOOD,gold)
  for(let j=0;j<9;j++){
   let u=j/8,x=.555+.727*u
   line(s,[[x,-.543+.05*u],[x+.009,-.754+.139*u]],.551,plum,.009,WOOD)
  }
  for(let j=0;j<2;j++)blade(s,-.966-.071*j,-.739,.537,2.286,.257,.034,j?sycamore:rose,WOOD,ivory,.862)
  inlay(b,-1.321,-.606,.512,.322,.11,ivory)
 },
 steer(h){
  h.rim({rx:.467,ry:.435,c:sycamore,mode:WOOD,r:.037,bead:gold,grip:plum,wrap:26})
  h.pair(()=>{
   h.spoke([[.036,.011,.081],[.231,.018,.052],[.321,.071,.061],[.443,.163,.046]],rose,LACQUER,ivory)
   for(let j=0;j<4;j++)h.line([[.128,.051-.026*j,.055],[.419,.164-.03*j,.04]],gold,.0043,{n:3,m:3,mode:GILDING})
   hands(h,.347,.087,.213,sycamore)
  })
  h.medallion({r:.137,c:plum,mode:LACQUER,n:4,trim:gold})
 },
 move(id,d,s,o,paint){
  let wires=[0,1,2,3].map(j=>pivot(id,s,paint,.49,-.563-.045*j,.496,(b,z)=>{
   line(b,[[0,0],[.244,.008+j*.005],[.578,.022+j*.019],[.859,.063+j*.014]],z,j%2?ivory:gold,.0053+j*.0007,CORD)
   dot(b,.837,.065+j*.014,z-.014,.016,ash,WOOD,1.66)
   dot(b,0,0,z-.014,.014,ivory,GILDING)
  }))
  return(t,dt,a)=>wires.forEach((q,j)=>{
   let fl=a.skill&&a.focus?.count===j+1?a.focus?.glow:0
   q.rotation.z=(fl||0)*sin(48*t)*.042
   q.scale.y=damp(q.scale.y,1+(fl||0)*.246,17,dt)
  })
 }
}
const cobalt='#103b71',sky='#1a7589',pool='#72e4dc',lapis='#102439',umber='#bf8643'
function blossom(b,x,y,z,r,c){
 for(let j=0;j<5;j++){
  let a=TAU*j/5+.31
  blade(b,x,y,z,a,r,.31*r,c,CERAMIC,'',.01,c)
  let p=Array.from({length:14},(_,l)=>{
   let t=TAU*l/13,w=r*.503*(1-cos(t)),v=.282*r*sin(t)
   return [x+w*cos(a)-v*sin(a),y+w*sin(a)+v*cos(a)]
  })
  line(b,p,z-.016,gold,.0042)
 }
 dot(b,x,y,z-.019,.018,gilt,JADE)
}
const enamel={
 draft:c=>({top:-.461,curve:.063,edgeHeight:.139,base:cobalt,deep:lapis,face:sky,lacing:pool,material:CERAMIC,finish:JADE,rim:gold,window:.715,roof:.036,dial:0,mirrorCurve:.557,hub:-.921,clusterDepth:.472,center:.019,fuel:[.696,-.677,.535,.129]}),
 carve(b,o,s){
  s.pair(()=>{
   rail(s,[[.121,-.543],[.654,-.417],[1.116,-.423],[1.667,-.313]],.558,sky,.052,CERAMIC,gold)
   line(s,[[.29,-.817],[.992,-.713],[1.283,-.718],[1.599,-.596]],.519,gold,.008)
   line(s,[[.361,-.742],[.839,-.479],[1.162,-.54],[1.263,-.647],[1.071,-.697],[1.017,-.577],[1.122,-.573]],.546,umber,.0088)
   blossom(s,1.4,-.485,.482,.124,pool)
   for(let j=0;j<4;j++)blade(s,.924+j*.074,-.49,.494,2.312,.097,.029,j%2?pool:sky,CERAMIC,gold)
   blade(s,1.424,-.618,.478,.777,.331,.042,sky,JADE,gilt,.283)
   for(let j=0;j<3;j++)dot(s,1.627-j*.066,.239+j*.123,.458,.017,j?gold:pool,JADE)
  })
  for(let j=0;j<3;j++)spinAt(s,-.635-.211*j,-.606,.549)
  function spinAt(s,x,y,z){
   s.arc(x,y,z,.091,.091,.007,gold,GILDING,0,TAU)
   dot(s,x,y,z+.023,.091,lapis,JADE)
  }
 },
 steer(h){
  h.rim({rx:.501,ry:.439,c:sky,mode:CERAMIC,r:.043,p:.952,bead:gold,grip:cobalt,wrap:13})
  h.pair(()=>{
   h.spoke([[.026,0,.081],[.202,-.031,.071],[.312,.027,.063],[.493,.083,.079]],cobalt,CERAMIC,gold)
   h.line([[.166,.013,.047],[.237,-.021,.058],[.312,.076,.046],[.258,.088,.056],[.238,.049,.059]],gold,.009,{mode:GILDING})
   knuckle(h,.412,.029,pool,1.24,CERAMIC)
  })
  h.medallion({r:.145,n:8,c:sky,trim:gold,mode:CERAMIC})
 },
 move(id,d,s,o,paint){
  let cells=[0,1,2].map(j=>pivot(id,s,paint,-.635-.211*j,-.606,.499,(b,z)=>blossom(b,0,0,z,.077,[pool,'#ef8767',ivory][j])))
  return(t,dt,a)=>cells.forEach((q,j)=>{
   let filled=!a.skill||a.focus?.count>j
   q.scale.x=q.scale.y=damp(q.scale.x,filled?1:.137,15,dt)
   q.rotation.z=.157*sin(t*1.43+j)+q.scale.y*.371
  })
 }
}
export const colours=[pipa,enamel]

const fern='#246247',juniper='#112e28',lacquer='#a6301f',tea='#c58746'
function drumSkin(b,x,y,z,scale=1){
 dot(b,x,y,z,.103*scale,lacquer,LACQUER,1.23)
 b.arc(x,y,z-.043,.11*scale,.092*scale,.007,gilt,GILDING,0,TAU)
 dot(b,x,y,z-.058,.087*scale,peach,PAPER,1.19)
 for(let k=0;k<14;k++){
  let a=k*TAU/14
  dot(b,x+.105*cos(a)*scale,y+.091*sin(a)*scale,z-.054,.008,gilt,GILDING)
 }
 for(let j=0;j<3;j++){
  line(b,Array.from({length:10},(_,h)=>{
   let t=TAU*j/3+.272*h,r=.007*(h+1)*scale
   return [x+r*1.122*sin(t),y+r*cos(t)]
  }),z-.112,lacquer,.006,INK)
 }
}
const boat={
 draft:c=>({top:-.451,curve:.081,edgeHeight:.179,base:fern,deep:juniper,face:c.mid,lacing:gilt,material:WOOD,finish:LACQUER,rim:gold,open:true,dial:3,mirrorCurve:.378,hub:-.915,fuel:[-.681,-.665,.559,.116]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.037,-.469,.061],[.431,-.398,.069],[1.047,-.493,.088],[1.461,-.394,.073],[1.827,-.197,.017]],.591,.076,fern,WOOD,juniper,ivory)
   rail(s,[[.314,-.502],[.693,-.516],[1.078,-.551],[1.478,-.441],[1.874,-.199]],.54,lacquer,.023,LACQUER,gilt)
   for(let h=0;h<8;h++){
    let x=.431+h*.117,y=-.426-.069*sin(h/7*PI)
    line(s,[[x-.06,y+.021],[x,y-.027],[x+.061,y+.025]],.532,h%2?tea:ivory,.006)
   }
   for(let j=0;j<4;j++){
    let x=1.107+j*.108,y=-.716+j*.061
    rail(s,[[x-.096,y-.136],[x+.043,y+.134]],.486,tea,.014,WOOD,gilt)
    blade(s,x-.084,y-.123,.463,-2.027,.151,.023,lacquer,WOOD,gilt,0)
   }
   blade(s,1.488,-.416,.507,.514,.421,.061,fern,CLOTH,peach,.909)
  })
  drumSkin(s,.779,-.675,.578,1.229)
  line(s,[[.391,-.798],[.748,-.827],[1.343,-.691]],.436,gilt,.01,WOOD)
 },
 steer(h){
  h.rim({c:lacquer,mode:LACQUER,rx:.496,ry:.41,r:.039,p:.879,grip:juniper,bead:gold,wrap:18})
  h.pair(()=>{
   h.spoke([[.063,.018,.032],[.234,-.012,.035],[.369,.026,.087],[.479,.089,.026]],tea,WOOD,ivory)
   h.line([[.078,-.051,.023],[.336,.025,.035],[.455,.122,.048]],lacquer,.017,{mode:LACQUER})
   for(let j=0;j<4;j++)knuckle(h,.711-j*.277,.012,gilt,1.174,GILDING)
   hands(h,.312,.061,.206,gold)
  })
  h.medallion({r:.13,c:lacquer,trim:gold,mode:LACQUER})
 },
 move(id,d,s,o,paint){
  let sticks=[-1,1].map(k=>pivot(id,s,paint,.78+k*.178,-.771,.439,(b,z)=>{
   b.side=-k
   rail(b,[[0,0],[.163,.137]],z,tea,.01,WOOD,gilt)
   dot(b,.163,.137,z-.013,.024,lacquer,CLOTH,1.185)
  }))
  return(t,dt,a)=>sticks.forEach((v,j)=>{
   let pulse=a.skill?(a.focus?.glow||0):.037*sin(t*3.66)
   v.rotation.z=damp(v.rotation.z,(j?1:-1)*(-.51+.661*pulse),17,dt)
  })
 }
}
const bronze='#a37543',oxidised='#305551',teal='#6bc6c1'
function vessel(s,x,y,z,r){
 facet(s,[[x-r*.74,y],[x+r*.74,y],[x+r*.531,y-r],[x-r*.531,y-r]],z,oxidised,PATINA,bronze)
 rail(s,[[x-r*.89,y],[x,y-.007],[x+r*.89,y]],z-.034,bronze,.016,PATINA,gilt)
 for(let k of [-1,1])dot(s,x+k*r*.477,y-.046,z-.021,.011,peach)
}
const clock={
 draft:c=>({top:-.428,curve:.042,edgeHeight:.063,base:oxidised,deep:c.dark,face:c.mid,lacing:bronze,material:PATINA,finish:JADE,rim:gilt,window:.733,roof:.029,dial:4,mirrorCurve:.631,hub:-.931,center:-.044,fuel:[-.728,-.674,.534,.128]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.071,-.483],[.432,-.411],[1.168,-.422],[1.749,-.291]],.607,.049,bronze,PATINA,ink,peach)
   rail(s,[[.122,-.51],[.513,-.462],[1.235,-.477],[1.731,-.317]],.573,oxidised,.019,PATINA,teal)
   for(let j=0;j<19;j++){
    let x=.48+j*.046,y=-.45+.023*sin(4*x)
    line(s,[[x,y+.016],[x,y+(j%4===0?.072:.046)]],.546,j%4?ink:ivory,.005,WOOD)
   }
   line(s,[[.305,-.827],[.863,-.827],[1.123,-.795],[1.636,-.63]],.467,gilt,.008)
   vent(s,1.412,-.571,.521,.127,.099,oxidised,PATINA,.593,.229,6)
  })
  for(let j=0;j<3;j++){
   let x=.549+.218*j,y=-.497-j*.075
   vessel(s,x,y,.569,.097+j*.024)
   if(j<2){
    line(s,[[x+.053,y-.054],[x+.124,y-.057],[x+.161,y-.097]],.531,gilt,.007)
    dot(s,x+.158,y-.119,.51,.013,teal,JADE)
   }
  }
  inlay(b,-1.172,-.631,.536,.329,.101,ivory)
 },
 steer(h){
  h.rim({rx:.503,ry:.421,r:.041,p:.877,c:bronze,mode:PATINA,grip:oxidised,bead:peach})
  h.pair(()=>{
   h.spoke([[.031,.006,.083],[.173,.026,.051],[.293,.11,.034],[.454,.089,.071]],oxidised,PATINA,gilt)
   for(let j=0;j<3;j++)h.line([[.19+.076*j,-.019+.031*j,.04],[.21+.076*j,.076+.029*j,.052]],bronze,.017,{mode:GILDING})
   hands(h,.348,.109,.163,teal)
  })
  h.medallion({r:.139,c:bronze,n:12,mode:PATINA,trim:teal})
 },
 move(id,d,s,o,paint){
  let pin=pivot(id,s,paint,.996,-.726,.464,(b,z)=>{
   rail(b,[[0,-.041],[0,.139]],z,gilt,.009,PATINA,ivory)
   for(let k=0;k<3;k++)line(b,[[0,.033*k],[.034,.033*k]],z-.017,ink,.005)
   lozenge(b,0,.151,z,.021,.042,teal,JADE,gilt)
   line(b,[[-.062,0],[0,.009],[.061,0]],z-.008,teal,.011,JADE)
  })
  return(t,dt,a)=>pin.position.y=damp(pin.position.y,.464*(-.718+.101*(a.skill?(a.focus?.charge||0):.26+.114*sin(t*1.81))),13,dt)
 }
}
colours.push(boat,clock)
