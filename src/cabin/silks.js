import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle,D} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'

const fern='#476342',olive='#859248',straw='#caaa61',charcoal='#1f332f',jade='#619779'
const mulberry={
 draft:c=>({top:-.454,edgeHeight:.142,curve:.061,base:fern,deep:charcoal,face:olive,lacing:ivory,rim:gilt,material:CLOTH,finish:PAPER,window:.784,dial:1,mirrorCurve:.476,hub:-.921,center:-.021,fuel:[-.714,-.637,.534,.122]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.188,-.472,.023],[.553,-.447,.056],[1.032,-.477,.038],[1.516,-.349,.115],[1.789,-.221,.009]],.574,.056,olive,CLOTH,charcoal,straw)
   rail(s,[[.186,-.733],[.754,-.779],[1.182,-.706],[1.574,-.574]],.519,fern,.026,CORD,ivory)
   for(let j=0;j<4;j++)blade(s,1.061+j*.107,-.651+.041*j,.501,.446+j*.249,.194+j*.024,.059,j%2?jade:olive,INK,gilt,.499)
   for(let j=0;j<2;j++)line(s,[[.293,-.478],[.801,-.412-.019*j],[1.253,-.45+j*.031],[1.621,-.313]],.552,j?ivory:gilt,.005,CORD)
   for(let j=0;j<3;j++){
    let x=1.471+j*.058,y=.507-.138*j
    blade(s,x,y,.443,1.21,.134,.041,j===0?olive:fern,CLOTH,straw)
   }
  })
  inlay(b,-1.144,-.627,.555,.31,.095,ivory)
  for(let j=0;j<3;j++){
   let x=.594+j*.167
   dot(s,x,-.659,.548,.081,ivory,CLOTH,.66)
   for(let l=0;l<5;l++)line(s,[[x-.039,-.712+.02*l],[x+.007,-.698+.015*l],[x+.041,-.686+.021*l]],.502,l%2?peach:olive,.0026,CORD)
  }
 },
 steer(h){
  h.rim({c:olive,grip:charcoal,bead:ivory,mode:CLOTH,rx:.481,ry:.442,p:.872,r:.044,wrap:29})
  h.pair(()=>{
   h.spoke([[.052,.025,.058],[.176,.002,.034],[.327,.052,.093],[.463,.08,.031]],jade,CLOTH,ivory)
   for(let j=0;j<5;j++)h.line([[.182,.026,.045],[.357,-.004+j*.024,.068]],straw,.005,{mode:CORD})
   hands(h,.359,.093,.141,straw)
  })
  h.medallion({r:.134,n:6,c:fern,mode:JADE,trim:ivory})
 },
 move(id,d,s,o,paint){
  let shuttle=pivot(id,s,paint,.671,-.543,.473,(b,z)=>{
   blade(b,-.124,0,z,0,.255,.033,straw,WOOD,ivory)
   dot(b,0,0,z-.029,.017,ivory,LIGHT,2)
  })
  return(t,dt,a)=>shuttle.position.x=.473*(.76+.137*sin(t*(a.skill?5.81:1.67))-.042*a.steer)
 }
}
const grove='#266852',leaf='#65a76d',cane='#b08b49',cream='#f4e6a6'
function joint(s,x,y,d,t,r){
 let c=cos(t),a=sin(t)
 rail(s,[[x,y],[x+c*r,y+a*r]],d,grove,.024,WOOD,leaf)
 for(let j=0;j<4;j++){
  let u=.043+.299*j
  line(s,[[x+c*r*u-a*.03,y+a*r*u+c*.03],[x+c*r*u+a*.03,y+a*r*u-c*.03]],d-.025,cream,.006,WOOD)
 }
}
const toy={
 draft:c=>({top:-.47,curve:.044,edgeHeight:.188,open:true,base:grove,deep:charcoal,face:leaf,lacing:cream,material:WOOD,finish:INK,rim:cane,hub:-.919,dial:0,mirrorCurve:.526,fuel:[.686,-.69,.569,.123]}),
 carve(b,o,s){
  s.pair(()=>{
   joint(s,.261,-.448,.543,-.069,.981)
   joint(s,1.217,-.513,.521,.506,.558)
   joint(s,.349,-.794,.537,.143,1.191)
   for(let j=0;j<3;j++){
    blade(s,1.214,-.483,.496,.824*j-.112,.273+j*.094,.031+j*.007,j===1?leaf:grove,CLOTH,straw,1.091-.437*j)
    blade(s,1.203,-.503,.493,-.639*j-1.065,.154,.022,leaf,INK,cream)
   }
   line(s,[[.283,-.547],[.815,-.531],[1.341,-.414],[1.643,-.228]],.53,ivory,.005)
  })
  rail(s,[[-.789,-.734],[-.811,-.546]],.523,cane,.013,WOOD,cream)
  inlay(b,1.158,-.599,.539,.296,.083,ivory)
 },
 steer(h){
  h.rim({rx:.492,ry:.43,r:.04,c:cane,grip:grove,mode:WOOD,bead:cream,wrap:8})
  h.pair(()=>{
   h.spoke([[.012,.014,.041],[.188,0,.047],[.313,.012,.028],[.457,.102,.04]],grove,WOOD,cream)
   h.spoke([[.081,-.014,.037],[.347,-.124,.019],[.49,-.043,.024]],leaf,WOOD,cane)
   for(let a of [.6,.25,-.2])knuckle(h,a,.013,cream,1.561,WOOD)
   hands(h,.319,.092,.189,cane)
  })
  h.medallion({r:.123,c:grove,n:5,trim:cream,mode:WOOD})
 },
 move(id,d,s,o,paint){
  const wing=pivot(id,s,paint,-.811,-.575,.468,(b,z)=>{
   blade(b,0,0,z,.005,.221,.071,cream,WOOD,cane,.43)
   blade(b,0,0,z,PI+.005,.221,.071,leaf,WOOD,cream,.43)
   dot(b,0,0,z-.026,.035,cane,WOOD)
  })
  // Turn the actual two-sided bamboo around a pitched spindle.
  const offset=D*.468
  wing.geometry.translate(0,0,offset)
  wing.updateMatrix=Object.getPrototypeOf(wing).updateMatrix
  wing.position.z=-offset
  wing.rotation.order='ZXY'
  wing.rotation.x=.413
  let q=0
  return(t,dt,a)=>{
   q+=dt*(.72+.061*abs(a.v)+.91*a.boost+6.721*smooth(a.air,0,.163)+2.78*(a.focus?.charge||0))
   wing.rotation.y=q
  }
 }
}
export const silks=[mulberry,toy]

const granite='#475153',ash='#939888',moss='#739182',foam='#beefe0',reef='#242c35'
const rhino={
 draft:c=>({top:-.408,curve:.031,edgeHeight:.108,base:granite,deep:reef,face:ash,lacing:moss,rim:ivory,material:INK,finish:PATINA,roof:.071,window:.704,hub:-.927,center:-.011,dial:5,mirrorCurve:.307,fuel:[.729,-.68,.543,.126]}),
 carve(b,o,s){
  s.pair(()=>{
   facet(s,[[.221,-.458],[1.139,-.367],[1.522,-.468],[1.22,-.687],[.997,-.777],[.302,-.683]],.644,granite,PATINA,moss)
   rail(s,[[.277,-.487],[.673,-.429],[.941,-.539],[1.527,-.412]],.552,ash,.046,PATINA,ivory)
   blade(s,1.301,-.502,.521,.711,.382,.073,ash,JADE,ivory,-.408)
   blade(s,1.29,-.53,.508,.31,.274,.049,reef,INK,moss,.551)
   rail(s,[[.256,-.729],[.713,-.783],[1.278,-.758],[1.635,-.569]],.581,reef,.038,PATINA,moss)
   for(let j=0;j<4;j++)line(s,[[1.025+j*.055,-.627],[1.13+j*.051,-.569]],.526,ash,.012,PATINA)
  })
  inlay(b,-.689,-.616,.523,.425,.116,ivory)
 },
 steer(h){
  h.rim({rx:.505,ry:.414,c:granite,r:.049,mode:PATINA,grip:reef,bead:ash,wrap:9,p:.684})
  h.pair(()=>{
   h.spoke([[.077,.012,.074],[.198,-.015,.079],[.334,.023,.059],[.471,.117,.072]],ash,PATINA,ivory)
   h.spoke([[.111,.016,.044],[.252,.034,.031],[.452,.152,.017]],reef,JADE,foam)
   knuckle(h,.559,.018,moss,1.541,JADE)
   hands(h,.351,.083,.209,moss)
  })
  h.medallion({r:.138,n:5,trim:foam,c:granite,shape:.805,mode:JADE})
 },
 move(id,d,s,o,paint){
  let water=[1,-1].map(k=>pivot(id,s,paint,1.203*k,-.711,.461,(b,z)=>{
   b.side=k
   for(let j=0;j<3;j++)band(b,[[-.192,.037*j,.002],[.039,.016+.021*j,.019],[.189,.104+.027*j,.029],[.294,.086+.041*j,.007],[.343,.12+.054*j,.001]],z-.011*j,.021,j===1?ivory:moss,JADE,foam,'')
  }))
  return(t,dt,a)=>water.forEach((u,j)=>{
   let s=j===0?1:-1
   u.position.x=damp(u.position.x,s*.461*(1.203+.076*sin(t*2.7)+.132*(a.focus?.glow||0)),14,dt)
   u.rotation.z=s*.071*sin(t*3.417)
  })
 }
}
const lapis='#155765',rock='#153039',blue='#418d84',sky='#a6c3ac',rice='#f4dea2'
function silkMountains(b,z,side){
 const left=.418,right=1.493
 const y=x=>-.602+.041*sin(x*5.4)
 const first=[[left,y(left)+.141],[right,y(right)+.123],[right,y(right)-.131],[left,y(left)-.128]]
 facet(b,first,z,rice,PAPER,peach)
 if(side>0)dot(b,1.059,-.537,z-.006,.049,cinnabar,INK)
 for(let j=0;j<3;j++){
  let ridge=Array.from({length:37},(_,q)=>{
   let u=q/36,x=mix(left,right,u)
   let thick=.188*(1-.223*j)*(.742+.214*cos(u*14+j)+.113*sin(u*22-j)+.073*sin(u*74))
   let valley=1-.614*pow(abs(sin(u*5.18+j*.478)),6)
   return [x,y(x)-.074+thick*valley]
  })
  facet(b,[[left,y(left)-.095],...ridge,[right,y(right)-.104]],z-.012-.013*j,[sky,blue,lapis][j],INK,'')
  line(b,ridge,z-.021-.013*j,j===0?lapis:rock,.0039,INK)
 }
 for(let x of [left,right]){
  rail(b,[[x,y(x)-.151],[x,y(x)+.139]],z-.063,rock,.027,WOOD,peach)
  for(let s of [-1,1])dot(b,x,y(x)+s*.144,z-.083,.019,gilt,GILDING,1.311)
 }
}
const scroll={
 draft:c=>({top:-.432,curve:.049,edgeHeight:.143,base:lapis,face:blue,deep:rock,lacing:peach,material:CLOTH,finish:PAPER,rim:peach,window:.756,roof:.038,hub:-.922,dial:3,mirrorCurve:.343,fuel:[-.689,-.654,.541,.126]}),
 carve(b,o,s){
  s.pair(k=>{
   silkMountains(s,.621,k)
   rail(s,[[.107,-.484],[.493,-.396],[1.011,-.47],[1.426,-.404],[1.858,-.244]],.582,lapis,.031,WOOD,peach)
   rail(s,[[.041,-.814],[.597,-.811],[1.071,-.773],[1.396,-.688],[1.72,-.592]],.517,lapis,.019,WOOD,gilt)
   blade(s,1.559,-.624,.483,1.194,.321,.044,blue,CLOTH,gilt)
   blade(s,1.541,-.64,.462,1.019,.294,.033,rock,CLOTH,ivory)
  })
 },
 steer(h){
  h.rim({rx:.482,ry:.43,p:.822,r:.041,c:blue,mode:CLOTH,grip:rock,bead:rice,wrap:12})
  h.pair(()=>{
   h.spoke([[.027,-.031,.066],[.194,.017,.032],[.336,.027,.077],[.451,.119,.06]],lapis,CLOTH,gilt)
   h.line([[.119,.006,.063],[.267,.026,.039],[.351,.091,.065],[.433,.058,.06]],rice,.019,{mode:PAPER})
   h.line([[.114,.009,.078],[.294,.068,.066],[.37,.07,.077],[.403,.084,.073]],sky,.008,{mode:CLOTH})
   hands(h,.366,.113,.186,peach)
  })
  h.medallion({r:.118,c:blue,n:6,mode:CLOTH,trim:gilt})
 },
 move(id,d,s,o,paint){
  let boat=pivot(id,s,paint,.702,-.662,.464,(b,z)=>{
   band(b,[[-.12,.016,.005],[-.067,-.013,.013],[.043,-.012,.012],[.111,.013,.002]],z,.018,ink,INK,rock,ivory)
   line(b,[[-.021,-.012],[-.019,.112]],z-.009,ink,.005)
   facet(b,[[-.013,.018],[.053,.022],[-.01,.098]],z-.014,cinnabar,CLOTH,peach,.002)
  })
  return (t,dt,a)=>{
   let q=(a.skill?.642*(a.focus?.charge||0):.316+.196*sin(.763*t))
   boat.position.x=.464*(.622+q)
   boat.position.y=.464*(-.682+.032*sin((.622+q)*5.7))
   boat.rotation.z=.046*sin(2.683*t)
  }
 }
}
silks.push(rhino,scroll)
