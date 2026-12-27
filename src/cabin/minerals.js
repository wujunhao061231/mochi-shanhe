import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

const cel='#a5cc9a',emerald='#4f9b7f',verdigris='#19594f',gold='#e5bb70'
export function disc(b,x,y,d,rr,hole,body=emerald){
 // The material runs around the circumference. The hole is open.
 b.add(56,10,(u,v)=>{
  const a=TAU*u,r=mix(hole,rr,v)
  return pt(x+r*Math.cos(a),y+r*Math.sin(a),d-.037*4*v*(1-v))
 },body,{mode:JADE,grade:-1,shade:cel})
 b.arc(x,y,d-.01,rr,rr,.007,cel,JADE)
 b.arc(x,y,d-.018,hole,hole,.008,verdigris,JADE)
 b.arc(x,y,d-.025,hole+.012,hole+.012,.004,gold,GILDING)
 for(let j=0;j<20;j++){
  let a=j*PI/10,r=(rr+hole)*.5
  b.bead(x+r*Math.cos(a),y+r*Math.sin(a),d-.04,.0096,.01,cel,JADE)
 }
}
export const jade={
 draft:c=>({material:JADE,finish:JADE,base:verdigris,face:emerald,deep:'#133438',lacing:gold,rim:'#d2c993',curve:.021,flare:.039,top:-.376,
  edgeHeight:.051,window:.7,roof:.025,dial:0,fuel:[.621,-.647,.548,.142],mirrorCurve:.742,needle:'#c4ffd6'}),
 carve(b,o,s){
  s.pair(()=>{
   let upper=[[.114,-.409,1.06],[.499,-.467,.888],[.793,-.537,.838],[1.027,-.496,.779],[1.417,-.386,.733],[1.884,-.404,.596]]
   let low=[[.114,-.861,.803],[.499,-.875,.756],[.793,-.823,.721],[1.027,-.812,.687],[1.417,-.762,.646],[1.884,-.582,.535]]
   s.strip([low,upper],'#173a37',JADE,{shade:'#3b7f6a',raise:.074})
   s.bezier(upper,gold,.011,GILDING)
   s.bezier(low,cel,.017,JADE)
   s.arc(1.192,-.611,.627,.371,.283,.03,'#5baf93',JADE,-1.134,PI*.832)
   s.arc(1.192,-.611,.63,.337,.238,.0063,gold,GILDING,-1.199,PI*.832)
   s.bezier([[.691,-.852,.684,.009],[1.02,-.739,.619,.021],[1.375,-.689,.595,.017],[1.633,-.498,.592,.012],[1.743,-.236,.547,.002]],verdigris,.011,JADE)
   vent(s,1.58,-.625,.511,.082,.144,cel,JADE,.824,-.267,6)
   s.arc(1.177,-.613,.594,.116,.116,.011,gold,GILDING)
   s.fill(circle(1.177,-.613,.114).slice(0,-1),.597,'#0e3833',LACQUER)
   s.bead(1.177,-.613,.544,.042,.042,'#cabc78',GILDING)
  })
  b.arc(0,-.666,.69,.419,.205,.024,emerald,JADE,.198,PI-.198)
  b.arc(0,-.666,.701,.423,.236,.007,gold,GILDING,.174,PI-.174)
 },
 steer(h){
  h.rim({rx:.461,ry:.46,top:.459,p:1,r:.051,c:emerald,mode:JADE,grip:verdigris,bead:cel})
  h.pair(()=>{
   h.line([[.021,-.039,.035],[.113,-.12,.033],[.281,-.169,.021],[.407,-.067,.048],[.461,.039,.066]],cel,.037,{mode:JADE,n:43})
   h.spoke([[.038,-.013,.035],[.172,-.011,.037],[.288,.018,.042],[.444,.111,.061]],verdigris,JADE,gold)
   for(let j=0;j<6;j++){
     let a=j*.125+.611,p=h.rail(a,.049)
     h.oval(p.slice(0,3),[.011,.011,.009],gold,{mode:GILDING,n:9,m:4})
   }
  })
  h.medallion({r:.118,c:emerald,trim:gold,mode:JADE})
 },
 move(id,dash,shell,o,paint){
  let stones=[-1,1].map((k,i)=>{
    let b=new Cabinet(id)
    disc(b,0,0,.538,.202,.099)
    let node=b.place(shell,paint)
    node.position.set(k*1.177*.538,-.613*.538,0)
    return node
  })
  return (t,dt,a)=>{
   for(let i=0;i<2;i++){
    const node=stones[i]
    node.rotation.z+=(i===1?1:-1)*dt*(a.skill?.808:.07)
    node.scale.setScalar(1)
    // Pivot towards the driver in response to an absorbed impulse.
    const worn=a.skill&&a.focus?.count>i
    node.rotation.y=clamp(node.rotation.y+dt*7*((worn?(i?-.493:.493):0)-node.rotation.y),-.503,.503)
    node.position.x=(i?1:-1)*(1.177*.538-.538*1.732*Math.sin(Math.abs(node.rotation.y)))
    node.position.z=-.538*1.732*(1-Math.cos(node.rotation.y))
   }
  }
 }
}

const night='#161932',dust='#32416b',moon='#9dbce0',ashes='#ccbd9c'
export const stars={
 draft:c=>({material:IRIS,finish:IRIS,base:night,face:dust,deep:'#0e132a',lacing:moon,rim:'#829aba',curve:.054,flare:.019,top:-.385,
  edgeHeight:.081,window:.752,dial:9,fuel:[.668,-.692,.541,.131],mirrorCurve:.422,needle:'#9caaff',center:.067}),
 carve(b,o,s){
  s.pair(()=>{
   let outer=[[.025,-.768,.761],[.539,-.816,.812],[.996,-.893,.69],[1.261,-.765,.667],[1.651,-.629,.553],[2.092,-.318,.44]]
   let edge=[[.042,-.469,.862],[.549,-.396,.878],[.996,-.456,.832],[1.274,-.404,.704],[1.613,-.357,.667],[2.092,-.208,.603]]
   s.strip([outer,edge],night,IRIS,{shade:dust,raise:.083})
   s.bezier(outer,moon,.009,IRIS)
   s.bezier(edge,ashes,.004,GILDING)
   s.arc(1.036,-.511,.59,.596,.312,.012,moon,IRIS,3.98,6.49)
   s.arc(1.117,-.461,.564,.466,.231,.006,dust,IRIS,3.535,6.25)
   for(let i=0;i<62;i++){
    let x=.347+1.17*s.r(),y=-.625+.363*(s.r()-.5)
    let r=.0026+.011*s.r()**3
    s.bead(x,y,.658-.071*x,r,r,i%4?dust:moon,IRIS)
   }
   vent(s,1.638,-.742,.539,.085,.085,moon,IRIS,.994,.169)
  })
  let signs=[[.79,-.612,.512],[.927,-.649,.506],[1.048,-.593,.499],[1.183,-.631,.486],[1.302,-.774,.47],[1.493,-.671,.47],[1.468,-.518,.46]]
  for(let i=0;i<7;i++){
   if(i>0)b.bezier([signs[i-1],signs[i]],moon,.0027,GILDING)
   b.bead(...signs[i],.012+.006*(i%2),.011+.007*(i%2),ashes,LIGHT)
  }
  b.bezier([signs[6],signs[3]],moon,.0027,GILDING)
  b.arc(-.953,-.692,.569,.222,.174,.008,moon,IRIS,1.017,6.085)
  b.arc(-.947,-.694,.536,.202,.156,.0046,ashes,IRIS,1.817,6.244)
  b.bead(-.956,-.691,.571,.137,.136,'#19214c',IRIS,.44)
  b.bead(-.964,-.688,.514,.066,.069,'#788eca',IRIS,.77)
 },
 steer(h){
  h.rim({rx:.473,ry:.417,p:.855,r:.046,c:dust,mode:IRIS,bead:moon,grip:night,top:.401})
  h.pair(()=>{
   h.spoke([[0,-.05,.106],[.167,-.026,.052],[.28,.006,.053],[.451,.012,.056]],night,IRIS,moon)
   h.line([[.065,-.031,.062],[.166,-.073,.058],[.33,-.049,.057],[.459,.036,.053]],moon,.009,{mode:IRIS})
   for(let j=0;j<3;j++){
    let x=.218+.049*j
    h.oval([x,-.009+.009*Math.sin(j*2),.062],[.013,.013,.009],moon,{mode:IRIS})
   }
  })
  h.medallion({c:dust,trim:moon,r:.109,n:8,mode:IRIS})
 },
 move(id,dash,shell,o,paint){
  const constellation=[]
  for(let j=0;j<3;j++){
   const b=new Cabinet(id)
   for(let k=0;k<4;k++){
    let x=.87+k*.142+j*.06,y=-.453-.058*j-.024*Math.sin(k+j)
    b.pair(()=>b.bead(x,y,.465,.008,.008,moon,LIGHT))
   }
   constellation.push(b.place(shell,paint))
  }
  return (t,dt,a,lift)=>constellation.forEach((o,j)=>{
   o.visible=a.nitro>(j+1)*23||lift>.31
   o.position.y=.007*Math.sin(t*3.7+j)
  })
 }
}

