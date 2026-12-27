import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'

const rose='#993952',dusk='#43283c',pink='#f3a9b5',moss='#466455',celadon='#88ae95'
function tuft(b,d,scale,index){
 const center=index===1?ivory:pink
 for(let j=0;j<9;j++){
  let a=j*TAU/9+.3
  blade(b,0,0,d,a,scale*(1+.06*cos(4*a)),.351*scale,j%2?rose:pink,CLOTH,'',.426,index===1?rose:ivory)
 }
 for(let j=0;j<6;j++){
  let a=j*TAU/6+.1
  blade(b,0,0,d-.018,a,scale*.578,.244*scale,center,CLOTH,gilt,-.361,rose)
 }
 dot(b,0,0,d-.041,.178*scale,peach,JADE)
}
const velvet={
 draft:c=>({top:-.428,curve:.1,edgeHeight:.082,window:.766,base:rose,deep:dusk,lacing:ivory,face:pink,material:CLOTH,finish:CERAMIC,rim:gilt,mirrorCurve:.816,dial:4,center:-.017,hub:-.919,fuel:[.712,-.679,.527,.119]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.014,-.472,.037],[.448,-.419,.065],[.888,-.425,.029],[1.154,-.535,.079],[1.426,-.399,.094],[1.737,-.317,.006]],.599,.066,rose,CLOTH,dusk,pink)
   rail(s,[[.316,-.762],[.742,-.779],[1.116,-.681],[1.364,-.626],[1.672,-.327]],.542,moss,.017,WOOD,celadon)
   blade(s,1.237,-.613,.506,.84,.32,.076,moss,CLOTH,celadon,.38)
   blade(s,1.237,-.613,.498,.068,.329,.061,celadon,CLOTH,gilt,1.053)
   for(let j=0;j<3;j++){
    dot(s,1.428+.047*j,-.349+.043*j,.482,.017,j===1?pink:ivory,JADE)
    if(k<0)blade(s,.689+.219*j,-.68+.028*j,.513,-.49,.131,.027,celadon,JADE,gilt)
   }
   for(let j=0;j<3;j++)blade(s,1.57+.031*j,.353-.031*j,.493,1.963-j*.083,.268-j*.034,.031,j===2?ivory:rose,CLOTH,pink)
  })
  inlay(b,1.129,-.71,.489,.331,.094,ivory)
 },
 steer(h){
  h.rim({rx:.475,ry:.436,c:rose,mode:CLOTH,r:.044,p:.931,bead:pink,grip:dusk,wrap:23})
  h.pair(()=>{
   h.spoke([[.033,.007,.072],[.211,-.031,.051],[.358,.046,.089],[.456,.09,.034]],pink,CLOTH,gilt)
   for(let j=0;j<3;j++)h.line([[.118,-.054,.044],[.236,-.041+.042*j,.067],[.408,.032+.017*j,.04]],j===0?ivory:moss,.007,{mode:JADE})
   knuckle(h,.552,.026,pink,1.24,CLOTH)
  })
  h.medallion({r:.119,n:10,c:dusk,trim:pink,mode:JADE})
 },
 move(id,d,s,o,paint){
  let flowers=[0,1,2].map(j=>pivot(id,s,paint,-.666-.241*j,-.576+.027*j,.447,(b,z)=>tuft(b,z,j===1?.121:.095,j)))
  return(t,dt,a)=>flowers.forEach((m,j)=>{
   let f=!a.skill||a.focus?.count>j
   m.scale.x=m.scale.y=damp(m.scale.x,f?1:.264,10,dt)
   m.rotation.z=.15*sin(t*2.938+j)+.125*a.steer-.734*m.scale.x
  })
 }
}
const soot='#28242b',umber='#59453d',red='#ad4232',turquoise='#448285',hide='#9a735b'
function horn(b,x,y,z){
 band(b,[[x,y,.037],[x+.091,y-.063,.043],[x+.233,y-.028,.038],[x+.348,y+.047,.019],[x+.419,y+.226,.002]],z,.029,hide,JADE,ivory,'')
 line(b,[[x,y-.013],[x+.154,y-.071],[x+.323,y+.024],[x+.419,y+.226]],z-.027,ivory,.006)
}
const yak={
 draft:c=>({top:-.403,curve:.03,edgeHeight:.091,window:.661,roof:.082,base:umber,deep:soot,lacing:turquoise,face:hide,material:CLOTH,finish:WOOD,rim:gilt,mirrorCurve:.241,dial:2,hub:-.923,center:.043,fuel:[-.678,-.67,.538,.122]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.177,-.48,.046],[.45,-.411,.065],[.94,-.469,.071],[1.333,-.492,.118],[1.767,-.341,.122]],.622,.072,umber,CLOTH,soot,hide)
   rail(s,[[.377,-.463],[.662,-.516],[1.071,-.512],[1.591,-.491]],.56,red,.022,CORD,ivory)
   for(let j=0;j<16;j++){
    let x=.391+j*.073,y=-.458-.063*sin(j*.162)
    line(s,[[x-.013,y-.021],[x+.001,y+.026]],.519,[gilt,turquoise,red,ivory][j%4],.013,CORD)
   }
   horn(s,1.221,-.431,.503)
   for(let j=0;j<10;j++)blade(s,1.137+.062*j,-.541+.023*j,.527-j*.003,-1.591,.154+.034*cos(j*2.17),.049,j%2?umber:soot,CLOTH,j%3?'':hide,.872)
   rail(s,[[.327,-.733],[.993,-.812],[1.641,-.675]],.549,hide,.034,WOOD,red)
  })
  inlay(b,-1.097,-.662,.492,.361,.116,ivory)
 },
 steer(h){
  h.rim({rx:.49,ry:.409,p:.631,r:.053,c:umber,mode:CORD,grip:soot,wrap:16,bead:turquoise,swell:.242})
  h.pair(()=>{
   h.spoke([[.029,-.02,.081],[.201,-.026,.059],[.364,.043,.078],[.462,.124,.048]],hide,WOOD,ivory)
   for(let j=0;j<3;j++)h.line([[.222+j*.049,.067,.066],[.187+j*.049,-.069,.052]],[turquoise,red,gilt][j],.018,{mode:CORD})
   hands(h,.348,.08,.185,hide)
  })
  h.medallion({r:.149,c:umber,mode:WOOD,shape:.823,n:4,trim:turquoise})
 },
 move(id,d,s,o,paint){
  let bell=pivot(id,s,paint,.813,-.522,.465,(b,z)=>{
   line(b,[[0,0],[0,-.073]],z,red,.01,CORD)
   facet(b,[[-.063,-.101],[0,-.064],[.063,-.101],[.094,-.204],[-.094,-.204]],z,gilt,PATINA,peach)
   line(b,[[-.061,-.148],[0,-.169],[.056,-.147]],z-.011,umber,.006)
   dot(b,0,-.211,z-.009,.021,ivory,JADE)
  })
  return (t,dt,a)=>{bell.rotation.z=damp(bell.rotation.z,-.524*a.steer+.102*sin(t*3.82)+.43*(a.hit||0),12,dt)}
 }
}
export const observances=[velvet,yak]

const indigo='#153246',stone='#477786',copper='#bb8552',salt='#e6d9b3'
const dial={
 draft:c=>({top:-.438,curve:.071,edgeHeight:.136,base:stone,deep:indigo,lacing:copper,face:salt,material:PATINA,finish:JADE,rim:salt,mirrorCurve:.781,dial:0,hub:-.921,clusterDepth:.545,open:true,fuel:[-.715,-.639,.482,.121]}),
 carve(b,o,s){
  s.pair(()=>{
   const bow=t=>[.194+t*1.601,-.485+.099*sin(PI*(t-.047))+.087*t*t]
   let p=Array.from({length:23},(_,j)=>bow(j/22))
   band(s,p,.628,.054,stone,JADE,indigo,salt)
   rail(s,p,.566,copper,.013,PATINA,gilt)
   for(let j=0;j<29;j++){
    let [x,y]=bow(j/28),z=j%4===0
    line(s,[[x,y+.006],[x+.01,y-(z?.067:.034)]],.545,z?salt:copper,z?.006:.004)
   }
   blade(s,.432,-.769,.553,.146,1.191,.039,indigo,INK,copper,.738)
   blade(s,1.17,-.69,.476,.477,.64,.027,stone,PATINA,peach,.731)
  })
  let x=.78,y=-.678,d=.563
  dot(s,x,y,d,.134,salt,CERAMIC,1.741)
  s.arc(x,y,d-.072,.259,.139,.01,copper,PATINA,0,TAU)
  for(let j=0;j<12;j++){
   let t=TAU*j/12
   line(s,[[x+.184*sin(t),y+.081*cos(t)],[x+.221*sin(t),y+.109*cos(t)]],d-.085,j%3?stone:indigo,.007)
  }
  dot(s,x,y,d-.143,.033,indigo,JADE)
  inlay(b,-1.185,-.618,.553,.372,.12,salt)
 },
 steer(h){
  h.rim({rx:.478,ry:.438,c:stone,r:.039,mode:JADE,grip:indigo,bead:copper,wrap:12})
  h.pair(()=>{
   h.spoke([[.034,.016,.077],[.18,-.031,.061],[.33,.011,.033],[.469,.087,.077]],indigo,PATINA,copper)
   for(let j=0;j<5;j++)h.line([[.165+j*.057,.013,.063],[.183+j*.064,.057+j*.011,.062]],j%2?gilt:salt,.008,{mode:PATINA})
   knuckle(h,.47,.017,peach,1.52)
   hands(h,.387,.13,.197,copper)
  })
  h.medallion({r:.124,n:12,trim:salt,c:stone,mode:CERAMIC})
 },
 move(id,d,s,o,paint){
  let q=pivot(id,s,paint,.78,-.678,.402,(b,z)=>{
   facet(b,[[-.026,0],[.003,.134],[.011,.003]],z,indigo,INK,'')
   dot(b,0,0,z-.019,.022,copper,PATINA)
  })
  return(t,dt,a)=>{
   const aim=a.skill?2*(a.focus?.charge||0)-1:a.steer*.263+.46*sin(t*.783)
   q.rotation.z=damp(q.rotation.z,-aim*1.667,9.46,dt)
  }
 }
}
const grey='#5f7487',slate='#354557',black='#1a202b'
function beads(s,x,y,z,n){
 let list=[[],[[0,0]],[[-1,0],[1,0]],[[-1,1],[0,0],[1,-1]],[[-1,-1],[-1,1],[1,1],[1,-1]],
 [[-1,-1],[-1,1],[0,0],[1,1],[1,-1]],[[-1,1],[0,1],[1,1],[-1,-1],[0,-1],[1,-1]],
 [[-1,1],[0,1],[1,1],[0,0],[-1,-1],[0,-1],[1,-1]],[],[]]
 for(let a=-1;a<=1;a++)for(let h=-1;h<=1;h++){
  if(a||h)list[8].push([a,h])
  list[9].push([a,h])
 }
 for(let [u,v] of list[n])dot(s,x+.028*u,y+.028*v,z,.011,n%2?ivory:ink,JADE)
}
const numbers={
 draft:c=>({top:-.438,curve:.019,edgeHeight:.094,window:.74,roof:.038,base:grey,deep:black,face:slate,lacing:copper,material:JADE,finish:WOOD,rim:peach,mirrorCurve:.162,dial:2,hub:-.926,center:-.026,fuel:[.679,-.662,.509,.13]}),
 carve(b,o,s){
  s.pair(k=>{
   let pts=[[.126,-.476],[.591,-.475],[.71,-.417],[1.219,-.417],[1.439,-.492],[1.711,-.323]]
   band(s,pts,.671,.056,slate,JADE,black,peach)
   rail(s,pts,.551,copper,.014,PATINA,salt)
   for(let j=0;j<7;j++){
    let x=.507+j*.169
    lozenge(s,x,-.457,.52,.044,.042,j%2?ink:salt,CERAMIC,peach)
   }
   for(let j=0;j<3;j++)lozenge(s,1.367+j*.081,-.643+j*.076,.485,.061,.057,j===1?ivory:slate,JADE,copper)
   line(s,[[.279,-.747],[.882,-.824],[1.087,-.791],[1.528,-.707]],.532,gilt,.009)
   if(k===1)inlay(s,1.196,-.633,.494,.291,.12,ivory)
  })
 },
 steer(h){
  h.rim({rx:.478,ry:.422,p:.503,c:slate,mode:JADE,grip:black,wrap:9,bead:copper,r:.039})
  h.pair(()=>{
   h.spoke([[.022,-.01,.089],[.184,-.044,.067],[.321,.03,.052],[.48,.026,.043]],grey,WOOD,gilt)
   for(let j=0;j<3;j++)h.oval([.187+.071*j,-.031+.019*j,.052],[.014,.014,.011],j===1?black:ivory,{mode:JADE,n:10,m:6})
   hands(h,.359,.087,.169,copper)
  })
  h.medallion({r:.134,shape:.58,c:slate,trim:salt,mode:PATINA})
 },
 move(id,d,s,o,paint){
  const rows=[[4,9,2],[3,5,7],[8,1,6]].map((row,j)=>pivot(id,s,paint,-.842,-.527-.126*j,.501,(b,z)=>{
   row.forEach((n,l)=>{
    const u=(l-1)*.152
    facet(b,[[u-.074,-.059],[u+.074,-.059],[u+.074,.062],[u-.074,.062]],z,n%2?slate:grey,JADE,copper)
    beads(b,u,0,z-.017,n)
   })
  }))
  return(t,dt,a)=>rows.forEach((q,j)=>{
   const on=a.skill&&(a.focus?.count||0)<=j
   q.position.x=damp(q.position.x,.501*(-.842+(on?.113*sin(.93*t+j):0)),11,dt)
   q.scale.y=damp(q.scale.y,on?.794:1,14,dt)
  })
 }
}
observances.push(dial,numbers)
