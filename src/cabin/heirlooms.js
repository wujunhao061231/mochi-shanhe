import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 青丘. One curled plume is set in the central arch. Four pale tails
// on each flank respond in sequence to each length of sustained drift.
const fox='#ef8ba0',wine='#672f59',ash='#322442',white='#fff4e5',wheat='#edb159'
function plume(b,d,len,c){
 let pts=[[0,0,.008],[len*.27,.059,.027],[len*.59,.066,.049],[len*.868,.041,.041],[len,.117,.001]]
 band(b,pts,d,.034,c,CLOTH,wine,'')
 line(b,[[0,0],[len*.337,.061],[len*.81,.028],[len*.967,.079]],d-.022,white,.0043,INK)
 blade(b,len*.662,.05,d-.019,.471,len*.363,.026,white,CLOTH,wheat,-.933)
}
export const vixen={
 draft:c=>({top:-.451,curve:.091,edgeHeight:.117,window:.772,base:wine,deep:ash,face:fox,lacing:white,material:CLOTH,finish:PAPER,mirrorCurve:.677,rim:wheat,dial:0,center:-.034,hub:-.918,fuel:[.706,-.671,.542,.131]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.021,-.504],[.652,-.528],[.917,-.591],[1.351,-.521],[1.728,-.367]],.681,.129,wine,CLOTH,ash,fox)
   rail(s,[[.122,-.478],[.581,-.462],[1.145,-.524],[1.653,-.361]],.593,white,.023,CLOTH,wheat)
   for(let j=0;j<4;j++){
    let x=.418+.094*j
    blade(s,x,-.622,.547,j%2?1.057:2.08,.059,.014,fox,JADE,white)
   }
   line(s,[[.281,-.77],[.896,-.749],[1.365,-.704],[1.849,-.451]],.521,wheat,.012)
   blade(s,1.629,.16,.481,2.061,.46,.037,white,CLOTH,fox,.741)
  })
  blade(b,-.16,-.425,.53,.137,.366,.043,fox,CLOTH,wheat,.633)
  blade(b,.072,-.372,.489,-.24,.187,.022,white,CLOTH,'')
 },
 steer(h){
  h.rim({rx:.483,ry:.432,r:.039,c:fox,mode:CLOTH,grip:wine,bead:white,wrap:14})
  h.pair(()=>{
   h.spoke([[.034,.011,.076],[.173,-.036,.043],[.322,-.039,.032],[.471,.051,.066]],white,CLOTH,wheat)
   h.line([[.064,-.029,.04],[.211,-.042,.067],[.327,.023,.06],[.408,.014,.041]],fox,.018,{mode:CLOTH})
   hands(h,.359,.101,.158,wheat)
  })
  h.medallion({r:.124,c:wine,mode:JADE,n:9,trim:white})
 },
 move(id,dash,shell,o,paint){
  const puffs=[1,-1].map(k=>[0,1,2,3].map(j=>pivot(id,shell,paint,.944*k,-.674+j*.018,.508-j*.011,(b,d)=>{
   b.side=k;plume(b,d,.583-j*.063,j%2?fox:'#c56a95')
  })))
  return (t,dt,a)=>puffs.forEach((tails,i)=>tails.forEach((p,j)=>{
   let k=i?-1:1,b=a.focus
   const lift=a.skill&&b&&(b.fired||b.count>=j)?.139:0
   p.rotation.z=damp(p.rotation.z,k*(-.183+j*.224+lift+.049*sin(4*t+j+i))+.137*a.steer,12,dt)
  }))
 }
}
// 玄武. Tortoise plates set in a curved plastron. Expend a charge
// and its inlaid escutcheon sinks towards its dark recess.
const sea='#153951',pool='#30757b',fern='#a6d8bc',coal='#102332',gold='#d3aa5a'
function plate(b,x,y,d,r,c){
 const shell=Array.from({length:6},(_,j)=>[x+r*cos(j*PI/3),y+r*sin(j*PI/3)])
 facet(b,shell,d,c,PATINA,gold,.004)
 line(b,[[x-.061,y],[x-.017,y+.036],[x+.046,y+.004],[x+.019,y-.031],[x-.016,y-.017]],d-.011,c===coal?sea:fern,.006,JADE)
}
export const turtle={
 draft:c=>({top:-.414,edgeHeight:.087,curve:.026,base:sea,deep:coal,face:pool,rim:gold,lacing:fern,material:PATINA,finish:JADE,window:.699,roof:.063,mirrorCurve:.345,dial:5,hub:-.912,fuel:[-.673,-.669,.568,.119]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.268,-.735],[.312,-.493],[.734,-.403],[1.482,-.397],[1.659,-.556],[1.479,-.737]],.692,sea,PATINA,fern)
   for(let i=0;i<3;i++)for(let j=0;j<2;j++)plate(s,.931+i*.224+j*.112,-.477-.134*j,.621,.079,k===-1?pool:coal)
   let p=Array.from({length:19},(_,j)=>[.446+j*.073,-.705+.047*sin(.73*j)+.049*(j/19)**3])
   rail(s,p,.564,pool,.024,JADE,fern)
   blade(s,1.593,-.656,.533,.34,.143,.046,pool,JADE,gold)
   dot(s,1.69,-.611,.504,.009,gold,LIGHT)
  })
 },
 steer(h){
  h.rim({rx:.48,ry:.416,p:.656,c:pool,grip:coal,bead:gold,mode:PATINA,r:.047,spans:[[-1.06,.718],[PI-.718,PI+1.06]]})
  h.pair(()=>{
   h.spoke([[.007,0,.078],[.181,-.039,.073],[.348,.01,.037],[.476,.031,.092]],sea,JADE,fern)
   h.line([[.16,-.072,.042],[.206,.009,.05],[.261,.009,.043],[.309,-.061,.049]],gold,.012,{mode:PATINA})
   knuckle(h,.629,.018,fern,1.441)
   hands(h,.369,.115,.19,gold)
  })
  h.medallion({r:.139,c:sea,mode:JADE,n:6,trim:gold,shape:.77})
 },
 move(id,dash,shell,o,paint){
  let tiles=[0,1,2].map(j=>pivot(id,shell,paint,1.044+.224*j,-.611,.539,(b,d)=>plate(b,0,0,d,.082,pool)))
  return (t,dt,a)=>tiles.forEach((q,j)=>{
   const active=a.skill?(a.focus?.count||0)>j:true
   q.scale.x=q.scale.y=damp(q.scale.x,active?1:.037,13,dt)
   q.rotation.z=.07*sin(3.17*t+j)
  })
 }
}

// 五色石. The gap in the aureole fills from the outer end inwards.
// Each repair leaves one small, differently coloured stone in its notch.
const colours=['#e58d57','#59b6ad','#eecc71','#b5709f','#f2ebcc']
const clay='#814247',slag='#302639',jade='#2f7373'
function shard(b,x,y,r,d,c){
 let rock=[[x-r,y-.12*r],[x-.49*r,y+.69*r],[x+.44*r,y+.83*r],[x+r,y+.27*r],[x+.149*r,y-.91*r],[x-.67*r,y-.814*r]]
 facet(b,rock,d,c,JADE,slag)
 line(b,[rock[1],[x+.021*r,y+.12*r],rock[3]],d-.007,white,.0037)
 dot(b,x-.37*r,y+.23*r,d-.011,r*.124,white,IRIS)
}
export const mendSky={
 draft:c=>({top:-.414,curve:.039,edgeHeight:.099,open:true,base:clay,deep:slag,face:jade,rim:wheat,lacing:colours[1],material:INK,finish:JADE,mirrorCurve:.61,dial:1,hub:-.913,fuel:[-.657,-.664,.542,.126]}),
 carve(b,o,s){
  s.pair(k=>{
   let arch=[[.236,-.691],[.683,-.684],[1.153,-.441],[1.483,-.504],[1.872,-.311]]
   band(s,arch,.622,.124,clay,JADE,slag,wheat)
   line(s,[[.343,-.754],[.876,-.755],[1.178,-.651],[1.529,-.636],[1.797,-.433]],.566,wheat,.012)
   line(s,[[.291,-.463],[.793,-.403],[.988,-.306],[1.271,-.249],[1.555,-.314]],.553,colours[1],.005,JADE)
   for(let j=0;j<5;j++){
    let x=.947+.128*j,y=-.441-.033*abs(j-2)**1.719
    shard(s,x,y,.078,.537,k<0?colours[4-j]:slag)
    line(s,[[x-.041,y-.074],[x,y-.137],[x-.016,y-.176],[x+.029,y-.201]],.521,k<0?colours[4-j]:wheat,.0055,JADE)
   }
  })
 },
 steer(h){
  h.rim({rx:.49,ry:.437,r:.04,c:clay,mode:JADE,bead:wheat,grip:slag})
  h.pair(k=>{
   h.spoke([[.064,.031,.053],[.163,-.027,.062],[.306,-.039,.035],[.493,.056,.059]],jade,JADE,wheat)
   for(let j=0;j<5;j++)knuckle(h,.696+j*.172,.014,colours[k>0?j:4-j],1.879,IRIS)
   hands(h,.38,.13,.163,wheat)
  })
  h.medallion({r:.121,c:clay,n:5,mode:JADE,trim:gold})
 },
 move(id,dash,shell,o,paint){
  let stones=colours.map((c,i)=>pivot(id,shell,paint,.947+i*.128,-.585,.483,(b,d)=>shard(b,0,0,.071,d,c)))
  return (t,dt,a)=>stones.forEach((p,j)=>{
   let fitted=a.skill&&a.focus?.count>4-j
   let y=-.441-.033*abs(j-2)**1.719
   p.position.y=damp(p.position.y,.483*(fitted?y:-.696+.01*sin(3.267*t+j)),12,dt)
   p.rotation.z=damp(p.rotation.z,fitted?0:.29*sin(t*2.6+j),7,dt)
   p.scale.x=p.scale.y=damp(p.scale.x,fitted?1:.549,9,dt)
  })
 }
}
// 指南车. A small bronze spoon follows heading until 司南 identifies
// the next bend. It then swings into the requested line.
const compass='#c48941',cedar='#62392a',rose='#9a4229',slip='#f2cf86',deep='#1a2b3a'
export const south={
 draft:c=>({top:-.438,edgeHeight:.076,curve:.057,base:cedar,deep,face:compass,material:WOOD,finish:PATINA,window:.719,roof:.064,dial:5,rim:compass,lacing:slip,center:-.047,mirrorCurve:.243,hub:-.903,fuel:[-.692,-.621,.546,.113]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.216,-.596],[.798,-.582],[1.222,-.587],[1.886,-.348]],.688,.156,cedar,WOOD,deep,compass)
   rail(s,[[.44,-.782],[.926,-.769],[1.362,-.739],[1.828,-.586]],.576,rose,.031,WOOD,slip)
   if(k===1)return
   for(let j=0;j<6;j++){
    let x=.951+.099*j
    line(s,[[x-.058,-.649],[x,-.498],[x+.056,-.649],[x,-.597],[x-.058,-.649]],.59,j%2?slip:compass,.009)
   }
  })
  let x=1.131,y=-.579
  facet(s,[[x-.22,y-.184],[x+.22,y-.184],[x+.22,y+.181],[x-.22,y+.181]],.588,deep,PATINA,compass,.009)
  s.arc(x,y,.532,.154,.154,.008,compass,PATINA)
  for(let j=0;j<32;j++){
   let v=TAU*j/32,r=j%4?.137:.111
   line(s,[[x+.154*cos(v),y+.154*sin(v)],[x+r*cos(v),y+r*sin(v)]],.522,j%4?compass:slip,.0041,GILDING,{n:2})
   if(j%8===0)dot(s,x+.169*cos(v),y+.169*sin(v),.519,.01,rose)
  }
 },
 steer(h){
  h.rim({rx:.476,ry:.436,p:.787,r:.039,mode:WOOD,c:cedar,bead:slip,grip:deep,wrap:16})
  h.pair(()=>{
   h.spoke([[0,0,.077],[.183,-.042,.039],[.273,.012,.043],[.468,-.02,.074]],rose,WOOD,compass)
   h.line([[.133,-.061,.04],[.318,.037,.053],[.418,-.055,.066]],slip,.008,{mode:GILDING})
   hands(h,.372,.108,.165,slip)
  })
  h.medallion({r:.129,n:8,c:deep,shape:.521,trim:compass})
 },
 move(id,dash,shell,o,paint){
  const spoon=pivot(id,shell,paint,1.131,-.579,.497,(b,d)=>{
   dot(b,0,-.023,d,.052,compass,PATINA)
   dot(b,-.01,-.009,d-.031,.022,slip,JADE)
   line(b,[[0,.021],[.037,.067],[.022,.101],[0,.132]],d-.022,compass,.015,PATINA)
   blade(b,0,.074,d-.038,PI/2,.092,.017,rose,JADE,slip)
  })
  return (t,dt,a,l,heading)=>{
   const aim=a.skill?-1.18*(a.focus?.side0||0):-heading
   let q=aim-spoon.rotation.z
   spoon.rotation.z+=Math.atan2(sin(q),cos(q))*(1-Math.exp(-dt*12))
  }
 }
}

// 海市. A line of small pavilions is re-drawn beneath a moving
// horizon. The lower city contracts as the mist parts on an overtake.
const lilac='#c3aedb',wave='#4e80ae',shore='#273b72',foam='#b1efed',purple='#282442'
function roof(b,x,y,r,d,glint=false){
 const p=[[x-r,y+.034],[x-r*.607,y+.041],[x,y+.098],[x+r*.607,y+.041],[x+r,y+.034],[x+r*.65,y],[x-r*.65,y]]
 facet(b,p,d,glint?wave:shore,JADE,glint?lilac:foam,.0056)
 for(let i of [-1,0,1]){
  line(b,[[x+r*.52*i,y-.071],[x+r*.52*i,y+.009]],d+.012,glint?wave:lilac,.0071,WOOD)
  if(i)dot(b,x+r*.73*i,y-.017,d-.014,.009,glint?lilac:wheat,LIGHT)
 }
}
export const mirage={
 draft:c=>({top:-.412,curve:.031,edgeHeight:.139,window:.818,roof:.013,base:shore,deep:purple,face:wave,finish:IRIS,material:LACQUER,lacing:lilac,rim:foam,dial:0,mirrorCurve:.521,hub:-.901,fuel:[.694,-.637,.549,.122]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[0,-.596],[.839,-.563],[1.366,-.568],[1.86,-.341]],.681,.153,shore,IRIS,purple,lilac)
   for(let j=0;j<6;j++){
    let y=-.625-.021*j
    line(s,[[.324,y],[.759,y+.009*sin(2.42*j)],[1.11,y],[1.39,y+.01*j],[1.781,y+.127]],.568,j%2?wave:lilac,.005,JADE)
   }
   for(let j=0;j<3;j++)roof(s,.975+.231*j,-.518+.021*(j%2),.132,.538)
   roof(s,1.206,-.41,.112,.506)
   if(k<0)roof(s,1.206,-.34,.079,.491)
   s.arc(1.223,-.497,.644,.244,.234,.014,foam,JADE,0,PI)
   rail(s,[[.319,-.754],[.786,-.784],[1.369,-.734],[1.772,-.491]],.514,purple,.018,JADE,lilac)
  })
 },
 steer(h){
  h.rim({rx:.479,ry:.44,c:lilac,grip:shore,bead:foam,mode:IRIS,r:.039})
  h.pair(()=>{
   h.spoke([[0,.016,.061],[.195,-.031,.041],[.248,-.013,.032],[.371,.018,.054],[.478,-.022,.062]],shore,IRIS,lilac)
   h.line([[.105,-.052,.057],[.238,-.074,.039],[.391,.019,.063],[.449,.063,.061]],foam,.011,{mode:IRIS})
   hands(h,.372,.097,.18,foam)
  })
  h.medallion({c:shore,r:.12,trim:lilac,n:12,mode:JADE})
 },
 move(id,dash,shell,o,paint){
  const small=[0,1,2].map(i=>pivot(id,shell,paint,.975+.231*i,-.666,.502,(b,d)=>roof(b,0,0,.113,d,true)))
  return (t,dt,a)=>small.forEach((q,i)=>{
   q.scale.y=-.47-.13*sin(4*t+i*2)-.174*clamp(a.veil||0)
   q.position.x=.502*(.975+.231*i+.029*sin(t*2.1+i))
  })
 }
}
// 如意芝. The red cap has multiple independent bands of growth and
// a curved stalk of pale jade, cupping a warm pearl.
const lichen='#8cb697',pearl='#ffe7a1',cap='#a43f2b',root='#522630'
function bracket(b,x,y,d,k,age=0){
 for(let j=0;j<4;j++){
  let r=k*(.114-.026*j)
  b.arc(x,y,d-.005*j,r,.683*r,.016,j%2?'#d47d3e':cap,LACQUER,-.077,PI+.267,.749)
  b.arc(x,y,d-.005*j-.009,r+.006,.683*r,.005,pearl,GILDING,.14,PI-.177)
 }
 dot(b,x,y,d-.029,.019,age?lichen:pearl,JADE,1.49)
}
export const lingzhi={
 draft:c=>({top:-.41,curve:.048,edgeHeight:.078,window:.743,material:WOOD,base:root,deep:'#311b28',face:lichen,rim:'#dc9351',finish:JADE,lacing:pearl,dial:1,mirrorCurve:.496,center:-.028,hub:-.899,fuel:[-.691,-.614,.541,.119]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.085,-.521],[.713,-.551],[1.263,-.511],[1.801,-.416]],.666,.136,cap,WOOD,root,pearl)
   rail(s,[[.169,-.696],[.558,-.697],[1.043,-.679],[1.353,-.489],[1.727,-.398]],.566,lichen,.028,JADE,pearl)
   rail(s,[[.31,-.768],[.821,-.751],[1.392,-.696],[1.783,-.649]],.557,root,.017,WOOD,pearl)
   for(let j=0;j<3;j++){
    let x=.953+.226*j,y=-.59+.064*j
    line(s,[[x-.06,-.69],[x,y-.054],[x,y]],.547,lichen,.013,WOOD)
    if(k<0)bracket(s,x,y,.525,.871+j*.079,1)
   }
   for(let j=0;j<5;j++)blade(s,.461+.084*j,-.711,.54,.913,.111,.026,j%2?pearl:lichen,JADE,'')
  })
 },
 steer(h){
  h.rim({rx:.476,ry:.441,c:lichen,grip:root,bead:pearl,mode:JADE,wrap:12,r:.037})
  h.pair(()=>{
   h.spoke([[.039,.016,.052],[.209,-.034,.074],[.312,-.012,.046],[.444,.029,.036]],cap,WOOD,pearl)
   h.line(circle(.215,-.038,.061,.035,18).map(([x,y])=>[x,y,.069]),lichen,.009,{mode:JADE,n:19})
   knuckle(h,1.128,.014,pearl,1.41)
   hands(h,.38,.11,.163,pearl)
  })
  h.medallion({r:.118,n:5,c:root,trim:lichen,mode:WOOD})
 },
 move(id,dash,shell,o,paint){
  let heads=[0,1,2].map(j=>pivot(id,shell,paint,.953+.226*j,-.59+.064*j,.499,(b,d)=>bracket(b,0,0,d,1.018)))
  return (t,dt,a)=>heads.forEach((q,j)=>{
   let sprout=a.skill?a.focus?.count?1.24:.43+.68*(a.focus?.charge||0):.869
   q.scale.y=q.scale.x=damp(q.scale.x,sprout+.086*sin(t*1.47-j),8,dt)
   q.rotation.z=.077*sin(t*1.8-j)-a.steer*.157
  })
 }
}

// The double gourd is sealed with red cord. A seed on the near and
// far stem opens after collecting the first and second kind of herb.
const garden='#264d39',young='#96ad5c',verdant='#427c4a',bark='#844729',fruit='#e08636'
export const herbs={
 draft:c=>({top:-.419,edgeHeight:.161,curve:.057,material:WOOD,finish:CORD,base:garden,face:young,deep:'#1b3030',rim:'#e3a447',lacing:young,window:.788,roof:.011,dial:3,mirrorCurve:.612,hub:-.91,fuel:[.733,-.645,.538,.121]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[0,-.568],[.76,-.531],[1.277,-.531],[1.836,-.386]],.683,.153,verdant,CLOTH,garden,young)
   let vines=[[.234,-.679],[.712,-.696],[1.091,-.598],[1.385,-.639],[1.674,-.324]]
   rail(s,vines,.564,garden,.018,WOOD,young)
   for(let j=0;j<8;j++){
    let x=.967+.078*j,y=-.634+.039*sin(j*.81)
    blade(s,x,y,.537,(j%2?2.184:.777)+.26*k,.204+.041*sin(j),.033,j%3?young:verdant,INK,pearl,.532)
   }
   for(let j=0;j<3;j++)dot(s,1.157+j*.037,-.597+.032*sin(j*3.95),.5,.023,j%2?fruit:cap,LACQUER)
   line(s,[[.219,-.781],[.824,-.771],[1.449,-.709],[1.781,-.525]],.523,bark,.018,WOOD)
  })
  dot(s,-1.176,-.603,.497,.118,fruit,WOOD,.891)
  dot(s,-1.176,-.443,.493,.073,wheat,WOOD)
  line(s,[[-1.18,-.417],[-1.16,-.364],[-1.183,-.322]],.483,garden,.016,WOOD)
  rail(s,[[-1.236,-.511],[-1.184,-.523],[-1.108,-.498]],.434,cap,.011,CORD,wheat)
  line(s,[[-1.115,-.506],[-1.007,-.533],[-1.037,-.678]],.439,cap,.006,CORD)
 },
 steer(h){
  h.rim({rx:.485,ry:.443,r:.039,c:bark,mode:WOOD,grip:garden,bead:young,wrap:12})
  h.pair(()=>{
   h.spoke([[.039,.017,.076],[.19,-.037,.047],[.318,.014,.052],[.489,.031,.048]],verdant,INK,wheat)
   h.line([[.124,0,.047],[.212,-.041,.065],[.327,.019,.07],[.472,.059,.056]],young,.013,{mode:WOOD})
   for(let i=0;i<3;i++)knuckle(h,.823+i*.176,.013,i%2?fruit:young)
   hands(h,.359,.117,.16,wheat)
  })
  h.medallion({r:.128,c:garden,trim:wheat,n:8,mode:WOOD})
 },
 move(id,dash,shell,o,paint){
  let flowers=[0,1].map(j=>pivot(id,shell,paint,1.018+.353*j,-.51-.037*j,.483,(b,d)=>{
   for(let k=0;k<7;k++)blade(b,0,0,d,k*TAU/7,.103,.029,j?pearl:fruit,CLOTH,'',.361)
   dot(b,0,0,d-.021,.023,j?fruit:cap,LACQUER)
  }))
  return (t,dt,a)=>flowers.forEach((q,j)=>{
   let growth=a.skill&&((a.focus?.flags||0)&(1<<j))?1.19:.463
   q.rotation.z=.194*sin(2.26*t+j)+.279*a.steer
   q.scale.y=q.scale.x=damp(q.scale.x,growth,11,dt)
  })
 }
}
