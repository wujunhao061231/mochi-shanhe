import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'

const amber='#d7772e',dark='#47221d',maple='#883116',sweet='#ffd774'
function sugar(b,x,y,d,r,turn){
 let p=Array.from({length:35},(_,j)=>{
  let a=j/34,t=TAU*a*1.72+turn
  return [x+r*(1-.817*a)*cos(t),y+r*(1-.817*a)*sin(t)]
 })
 line(b,p,d,amber,.013,JADE)
 line(b,p,d-.009,sweet,.004,LIGHT)
}
const hare={
 draft:c=>({top:-.447,curve:.054,edgeHeight:.143,base:maple,face:ivory,deep:dark,lacing:sweet,material:JADE,finish:CERAMIC,rim:sweet,window:.819,roof:.052,dial:4,mirrorCurve:.828,hub:-.906,fuel:[.68,-.646,.553,.129]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.173,-.502,.029],[.531,-.418,.031],[.926,-.499,.035],[1.221,-.388,.043],[1.641,-.411,.017],[1.792,-.236,.009]],.564,.036,ivory,CERAMIC,sweet,peach)
   rail(s,[[.311,-.536],[.87,-.479],[1.342,-.457],[1.692,-.317]],.547,amber,.018,JADE,sweet)
   sugar(s,1.353,-.566,.529,.112,.731)
   for(let j=0;j<3;j++)dot(s,1.252+.13*j,-.741+j*.03,.538,.049-j*.009,j===0?amber:j===1?sweet:ivory,JADE)
   line(s,[[.029,-.843],[.83,-.739],[1.429,-.767],[1.743,-.518]],.501,ivory,.009,CERAMIC)
   blade(s,1.539,-.516,.497,1.236,.291,.044,ivory,CERAMIC,gilt)
  })
  inlay(b,-.729,-.639,.624,.447,.109,ivory)
 },
 steer(h){
  h.rim({rx:.476,ry:.431,p:.968,c:maple,grip:amber,mode:JADE,r:.046,bead:sweet,wrap:23,swell:.179})
  h.pair(()=>{
   h.spoke([[.021,.014,.077],[.146,.058,.05],[.34,.015,.022],[.474,.122,.079]],ivory,JADE,gilt)
   for(let k=0;k<3;k++)knuckle(h,.756-.173*k,.018,k%2?sweet:ivory,1.141,JADE)
   hands(h,.372,.1,.185,amber)
  })
  h.medallion({r:.129,c:amber,n:7,mode:JADE,trim:ivory})
 },
 move(id,d,s,o,paint){
  let charm=pivot(id,s,paint,-1.084,-.624,.503,(b,z)=>{
   let p=[[-.169,.027],[-.13,.071],[-.061,.091],[.038,.191],[.023,.136],[-.017,.081],[.118,.119],[-.02,.049],[.048,.008],[.135,.016],[.144,-.047],[.063,-.067],[-.042,-.011],[-.134,-.075],[-.084,.007],[-.169,.027]]
   line(b,p,z,gilt,.013,JADE,{n:49})
   dot(b,-.108,.039,z-.019,.01,ivory,LIGHT)
   dot(b,.163,.017,z-.016,.023,sweet,JADE)
  })
  return (t,dt,a)=>{
   let j=a.skill?(a.focus?.glow||0)*.071:0
   charm.position.y=.503*(-.624+.012*sin(3*t)+j)
   charm.rotation.z=damp(charm.rotation.z,.147*a.steer+.11*(a.air>0),11,dt)
  }
 }
}
const bronze='#a6814e',leaf='#7b966f',green='#334e43',tarnish='#172b27'
function reflection(b,x,y,z){
 let p=Array.from({length:56},(_,j)=>{
  let a=TAU*j/56,r=.121+.015*cos(8*a)
  return [x+r*cos(a),y+r*sin(a)]
 })
 facet(b,p,z,leaf,PATINA,gilt)
 dot(b,x,y,z-.024,.096,tarnish,JADE)
 for(let j=0;j<8;j++){
  let a=j*PI/4
  dot(b,x+.112*cos(a),y+.112*sin(a),z-.024,.012,peach,GILDING)
 }
 blade(b,x-.076,y-.027,z-.096,.386,.151,.027,leaf,CLOTH,ivory)
}
const mirror={
 draft:c=>({top:-.446,curve:.077,edgeHeight:.094,roof:.039,window:.728,base:green,deep:tarnish,face:leaf,lacing:gilt,material:PATINA,finish:WOOD,rim:peach,dial:0,hub:-.924,mirrorCurve:.967,fuel:[-.726,-.663,.534,.124]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.098,-.495,.026],[.56,-.457,.05],[.927,-.441,.054],[1.271,-.469,.065],[1.59,-.375,.071],[1.805,-.257,.017]],.646,.026,leaf,PATINA,tarnish,bronze)
   rail(s,[[.212,-.501],[.548,-.432],[.817,-.489],[1.108,-.746],[1.382,-.69],[1.611,-.351]],.56,bronze,.018,PATINA,peach)
   for(let j=0;j<5;j++){
    blade(s,.981+j*.085,-.728+.04*j,.524,1.025,.14,.032,j===1?ivory:leaf,JADE,gilt,.547)
   }
   reflection(s,1.471,-.533,.519)
   line(s,[[.293,-.804],[.661,-.775],[1.381,-.804],[1.765,-.564]],.543,gilt,.01)
  })
  inlay(b,.772,-.589,.558,.444,.097,ivory)
 },
 steer(h){
  h.rim({rx:.477,ry:.439,c:bronze,grip:tarnish,bead:peach,mode:PATINA,r:.036,wrap:8})
  h.pair(()=>{
   h.spoke([[.026,0,.066],[.191,-.013,.079],[.29,.013,.027],[.474,.052,.046]],green,JADE,peach)
   h.oval([.221,-.021,.054],[.072,.068,.032],bronze,{mode:PATINA,n:21,m:8})
   h.oval([.221,-.021,.089],[.048,.048,.021],leaf,{mode:JADE,n:18,m:8})
   knuckle(h,.597,.021,gilt,1.351,PATINA)
  })
  h.medallion({r:.134,c:green,mode:PATINA,trim:gilt,n:8})
 },
 move(id,d,s,o,paint){
  let plates=[-1,1].map(k=>pivot(id,s,paint,1.471*k,-.533,.395,(b,z)=>{
   blade(b,-.067,-.051,z,.71,.176,.011,ivory,LIGHT,'',.12)
  }))
  return (t,dt,a,level,heading)=>plates.forEach((q,j)=>{
   q.rotation.z=(j?1:-1)*(.31*sin(t*1.316+heading)+.7*a.steer+level*.78)
   q.scale.x=q.scale.y=.67+.193*cos(t*1.616+heading)+.186*level
  })
 }
}
export const fair=[hare,mirror]

const violet='#473267',cyan='#8addd5',iris='#ad75ab',inkstone='#261b39'
function whistle(s,x,y,z){
 dot(s,x,y,z,.126,violet,LACQUER)
 spinAt(s,x,y,z-.076,.108,cyan)
 spinAt(s,x,y,z-.081,.051,peach)
 for(let j=0;j<8;j++){
  let t=PI*j/4
  dot(s,x+.079*cos(t),y+.079*sin(t),z-.064,.018,inkstone,WOOD)
 }
 function spinAt(s,x,y,z,r,c){s.arc(x,y,z,r,r,.006,c,GILDING)}
}
const diabolo={
 draft:c=>({top:-.459,curve:.041,edgeHeight:.121,base:violet,deep:inkstone,face:iris,lacing:cyan,rim:cyan,material:LACQUER,finish:CLOTH,dial:5,mirrorCurve:.739,open:true,hub:-.921,clusterDepth:.514,center:-.011,fuel:[.699,-.661,.54,.123]}),
 carve(b,o,s){
  s.pair(()=>{
   line(s,[[.129,-.48],[.743,-.461],[1.374,-.419],[1.739,-.262]],.592,cyan,.006,JADE)
   band(s,[[.122,-.548,.033],[.714,-.473,.072],[1.013,-.47,.023],[1.498,-.511,.077],[1.796,-.298,.007]],.568,.084,violet,CLOTH,iris,cyan)
   whistle(s,1.322,-.638,.564)
   rail(s,[[1.072,-.771],[1.216,-.699],[1.516,-.457],[1.711,-.249]],.472,peach,.016,WOOD,gilt)
   thread(s,1.457,-.415,.453,.056,.04,.031,4,inkstone,.007)
  })
  line(s,[[-1.216,-.648],[-.84,-.711],[-.416,-.653]],.508,ivory,.006,CORD)
 },
 steer(h){
  h.rim({rx:.497,ry:.436,r:.045,c:violet,mode:CLOTH,grip:inkstone,bead:cyan,wrap:21,swell:.327})
  h.pair(()=>{
   h.spoke([[.047,.007,.067],[.172,.043,.019],[.32,.027,.087],[.472,.11,.041]],iris,CLOTH,cyan)
   h.line([[.126,-.048,.054],[.28,-.01,.053],[.477,.128,.024]],cyan,.007,{mode:JADE})
   knuckle(h,.42,.024,peach,1.47)
   hands(h,.382,.096,.231,iris)
  })
  h.medallion({r:.129,n:10,mode:JADE,c:iris,trim:cyan})
 },
 move(id,d,s,o,paint){
  let roller=pivot(id,s,paint,-.807,-.646,.437,(b,d)=>{
   dot(b,0,0,d,.072,iris,LACQUER)
   spin(b,d-.047,.063,.063,peach,0,.006,6)
   dot(b,0,0,d-.051,.024,cyan,JADE)
  })
  return(t,dt,a)=>{
   roller.position.x=damp(roller.position.x,(-.824+.191*a.steer+.073*sin(4.19*t))*.437,12,dt)
   roller.rotation.z+=(2.5+a.v*.129+8*(a.skill>0))*dt
  }
 }
}
const maroon='#6c1b25',red='#c23621',silver='#e7e4d6',blue='#7c94a3',charcoal='#1e1c22'
const lance={
 draft:c=>({top:-.414,curve:.054,edgeHeight:.158,base:charcoal,face:maroon,lacing:red,deep:'#14141a',material:INK,finish:CLOTH,window:.682,roof:.068,rim:silver,mirrorCurve:.17,center:.025,hub:-.928,dial:2,fuel:[-.683,-.682,.506,.129]}),
 carve(b,o,s){
  s.pair(()=>{
   facet(s,[[.134,-.496],[.322,-.394],[.956,-.412],[1.681,-.246],[1.179,-.537],[.883,-.586]],.641,maroon,INK,'')
   rail(s,[[.229,-.403],[.646,-.432],[.959,-.457],[1.593,-.275]],.57,red,.019,LACQUER,silver)
   blade(s,.816,-.493,.539,.219,.822,.054,silver,CERAMIC,blue,.917)
   line(s,[[.286,-.768],[.718,-.81],[1.381,-.679],[1.7,-.348]],.516,red,.011,CORD)
   vent(s,1.337,-.534,.536,.143,.067,charcoal,PATINA,.419,-.531,6)
   for(let j=0;j<5;j++)line(s,[[1.346+j*.059,.548-j*.11],[1.437+j*.049,.534-j*.126]],.43,j===0?gilt:red,.012)
  })
  blade(s,.456,-.641,.54,.065,.331,.058,silver,CERAMIC,ink,-.37)
  line(s,[[.759,-.608],[1.283,-.571]],.53,peach,.017,WOOD)
  inlay(b,-1.172,-.6,.539,.38,.096,ivory)
 },
 steer(h){
  h.rim({rx:.485,ry:.417,r:.046,c:charcoal,grip:maroon,mode:CORD,bead:red,wrap:24,p:.725})
  h.pair(()=>{
   h.spoke([[.028,.018,.08],[.196,.035,.065],[.271,.103,.047],[.463,.053,.068]],silver,CERAMIC,maroon)
   h.line([[.037,.037,.06],[.26,.108,.039],[.456,.084,.06]],red,.011,{mode:CORD})
   hands(h,.344,.108,.161,silver)
  })
  h.medallion({r:.13,shape:.78,n:4,c:charcoal,mode:INK,trim:red})
 },
 move(id,d,s,o,paint){
  let ribbons=[0,1,2].map(j=>pivot(id,s,paint,.746,-.608,.491-j*.015,(b,z)=>{
   band(b,[[0,0,.011],[.124,-.031-j*.024,.027],[.214+.047*j,-.053-j*.013,.019],[.371+.041*j,-.057-j*.041,.001]],z,.024,j===1?maroon:red,CLOTH,charcoal,j===0?peach:'')
  }))
  return(t,dt,a,level)=>ribbons.forEach((q,j)=>{
   q.rotation.z=damp(q.rotation.z,-.09+.06*sin(5.03*t-j)+.135*a.steer+level*.366,16,dt)
  })
 }
}
fair.push(diabolo,lance)
