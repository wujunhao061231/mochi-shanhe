import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 鞍毯 and two camel bells. Woven stepped diamonds are inset in the
// leather. The left and right bell have independent damped suspensions.
const hide='#764336',sienna='#b76e42',blue='#216272',dune='#e2b96c',twine='#f4dea5'
function bell(b,d,size){
 facet(b,[[-.048,-.014],[.047,-.014],[.056,-.064],[.084,-.135],[-.085,-.135],[-.055,-.064]].map(([x,y])=>[x*size,y*size]),d,dune,PATINA,hide)
 line(b,[[-.064,-.08],[0,-.087],[.065,-.08]],d-.013,hide,.006)
 dot(b,0,-.141*size,d-.024,.019,dune)
 dot(b,0,-.056*size,d-.022,.018,blue,JADE)
}
export const camel={
 draft:c=>({top:-.405,curve:.067,edgeHeight:.067,base:sienna,deep:'#502637',face:blue,rim:dune,lacing:twine,material:CLOTH,finish:CORD,roof:.034,window:.772,center:-.068,mirrorCurve:.439,dial:1,hub:-.911,fuel:[.655,-.647,.519,.129]}),
 carve(b,o,s){
  s.pair(()=>{
   let crest=[[.011,-.454],[.52,-.397],[.974,-.461],[1.368,-.364],[1.741,-.347]]
   rail(s,crest,.576,hide,.036,WOOD,dune)
   band(s,[[.186,-.614],[.632,-.606],[1.061,-.641],[1.364,-.539],[1.763,-.411]],.632,.126,blue,CLOTH,hide,twine)
   let xs=[]
   for(let j=0;j<4;j++){
    let x=.936+j*.17,y=-.614+.029*j
    for(let r=0;r<3;r++)lozenge(s,x,y,.571-r*.007,.086-.027*r,.089-.032*r,[dune,hide,blue][r],CLOTH,'')
    for(let k of [-1,1])xs.push([x+.041*k,y+.022*k])
   }
   line(s,xs,.536,twine,.0049,CORD)
   rail(s,[[.346,-.782],[.97,-.769],[1.442,-.676],[1.737,-.531]],.529,hide,.021,CORD,dune)
   for(let j=0;j<24;j++)dot(s,.347+j*.051,-.756+.132*(j/24)**3,.512,.009,dune)
   line(s,[[1.589,.182],[1.488,.528],[1.218,.808]],.378,blue,.019,CORD)
  })
 },
 steer(h){
  h.rim({rx:.468,ry:.471,r:.037,c:sienna,bead:twine,mode:CORD,grip:hide,wrap:32})
  h.pair(()=>{
   h.spoke([[0,0,.083],[.223,-.049,.048],[.464,.061,.067]],blue,CLOTH,dune)
   for(let j=0;j<3;j++)h.oval([.194+.067*j,-.042+.013*j,.057],[.023,.016,.017],dune,{mode:PATINA,m:5,n:9})
   hands(h,.349,.111,.174,dune)
  })
  h.medallion({shape:.493,r:.118,n:4,c:blue,mode:CLOTH,trim:twine})
 },
 move(id,dash,shell,o,paint){
  const pendants=[1,-1].map(k=>pivot(id,shell,paint,k*1.424,-.402,.49,(b,d)=>bell(b,d,k<0?.88:1.094)))
  const velocity=[0,0]
  return (t,dt,a)=>{
   for(let j=0;j<2;j++){
    let q=pendants[j]
    let drive=.227*a.steer+clamp(-a.vy*.047,-.34,.34)+.051*sin(t*(5+j))
    velocity[j]=clamp((velocity[j]+(drive-q.rotation.z)*dt*(91+j*17))*Math.exp(-4.7*dt),-3.5,3.5)
    q.rotation.z=clamp(q.rotation.z+velocity[j]*dt,-.79,.79)
   }
  }
 }
}
// 嘉禾. The grain heads lean into braking and rise with the four
// harvests. Each row of grains follows the arc of the main stem.
const ear='#e5ac43',wheat='#fbdf86',olive='#657435',moss='#274734',bark='#462e26'
function panicle(b,d,seed){
 line(b,[[0,0],[.102,.149],[.209,.175],[.309,.084]],d,olive,.008,CORD)
 for(let j=0;j<13;j++){
  let u=j/12,x=.085+.221*u,y=.172-.206*(u-.397)**2
  blade(b,x,y,d-.002*j,-.291+.473*cos(j*PI)-.814*u,.071,.014,j%3?ear:wheat,CORD,wheat,seed*.222,olive)
 }
 blade(b,.014,.017,d-.009,1.531,.245,.022,moss,INK,ear,.885)
}
export const grain={
 draft:c=>({top:-.388,edgeHeight:.076,curve:.024,open:true,base:olive,deep:moss,face:ear,material:CORD,finish:WOOD,mirrorCurve:.37,dial:4,rim:wheat,lacing:ear,hub:-.915,steering:{fall:.317,raise:.096},fuel:[-.683,-.637,.541,.122]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.016,-.571],[.693,-.534],[1.192,-.598],[1.81,-.368]],.683,.118,olive,CORD,moss,ear)
   for(let j=0;j<10;j++){
    let x=.444+.116*j
    blade(s,x,-.683+.117*(x-.87)**2,.589,.641+.44*sin(.98*j),.471,.042,j%2?olive:moss,INK,wheat,.682)
   }
   rail(s,[[.313,-.727],[.911,-.688],[1.41,-.686],[1.82,-.531]],.545,bark,.032,WOOD,ear)
   for(let j=0;j<15;j++)line(s,[[.424+j*.069,-.721],[.459+j*.069,-.667]],.519,wheat,.004,CORD)
  })
 },
 steer(h){
  h.rim({rx:.492,ry:.431,c:olive,mode:CORD,bead:ear,grip:moss,wrap:28,r:.035})
  h.pair(()=>{
   for(let j=0;j<3;j++)h.spoke([[.07,.018,.022],[.284,-.053+j*.047,.018],[.478,.019+(j-1)*.063,.019]],j===1?ear:moss,CORD,wheat)
   for(let i=0;i<5;i++)knuckle(h,.757+i*.129,.012,i%2?wheat:ear,1.52)
   hands(h,.329,.138,.178,ear)
  })
  h.medallion({r:.109,n:10,c:moss,trim:wheat})
 },
 move(id,dash,shell,o,paint){
  let ears=[0,1,2,3].map(j=>pivot(id,shell,paint,(j<2?1:-1)*(.921+.239*(j%2)),-.639,.497,(b,d)=>{
   b.side=j<2?1:-1;panicle(b,d,j)
  }))
  return (t,dt,a)=>ears.forEach((q,j)=>{
   let k=j<2?1:-1,n=a.skill?a.focus?.count||0:0
   q.rotation.z=damp(q.rotation.z,k*(.121*sin(2.46*t+j*.57)+.19*(j<n)-.39*a.brake)-a.steer*.219,9,dt)
  })
 }
}

// 油纸伞. A broken arc of oiled paper high on the windscreen and two
// miniature canopies whose ribs fold inward with the second E input.
const iris='#7863ab',ink='#281f41',paper='#eddbf2',salmon='#e3936b',clove='#523660'
function canopy(b,d,w){
 for(let i=0;i<8;i++){
  let point=i=>[ .063*w*(i-4),w*(-.016-.047*((i-4)/4)**2)]
  let p=point(i),q=point(i+1)
  b.fill([[0,.144*w],p,[(p[0]+q[0])*.5,(p[1]+q[1])*.5+.022*w],q],d-.001*i,i%2?'#ffb79d':'#d881ba',PAPER)
  line(b,[[0,.142*w],p],d-.014,paper,.0037)
  line(b,[p,[(p[0]+q[0])*.5,(p[1]+q[1])*.5+.022*w],q],d-.012,salmon,.004)
  dot(b,...p,d-.02,.009,salmon)
  if(!(i%2))dot(b,(p[0]+q[0])*.271,.084*w,d-.022,.009,paper,CERAMIC)
 }
 line(b,[[0,.164*w],[0,-.131*w]],d-.016,salmon,.007,WOOD)
 dot(b,0,.163*w,d-.023,.019,salmon)
}
export const umbrella={
 draft:c=>({top:-.431,material:PAPER,finish:CLOTH,window:.725,face:iris,base:clove,deep:ink,edgeHeight:.097,flare:.029,dial:4,steering:{fall:.332,open:1.152},rim:salmon,roof:.047,mirrorCurve:.58,hub:-.899,fuel:[.682,-.661,.546,.124]}),
 carve(b,o,s){
  s.pair(()=>{
   for(let j=0;j<9;j++){
    let x=.12+j*.167
    blade(s,x,.885,.349,.74,.294,.029,j%2?iris:clove,PAPER,salmon,.11)
   }
   band(s,[[.17,-.61],[.727,-.611],[1.182,-.571],[1.746,-.491]],.673,.152,iris,PAPER,ink,paper)
   for(let j=0;j<13;j++){
    let x=.356+.097*j,y=-.447+.104*(x-.762)**2
    line(s,[[x,y],[x-.21,y-.216]],.634,j%3?clove:paper,.006,CLOTH)
    dot(s,x,y-.052,.59,.009,paper,JADE,.6)
   }
   rail(s,[[.368,-.75],[1.034,-.731],[1.432,-.679],[1.743,-.49]],.557,clove,.023,WOOD,salmon)
   for(let j=0;j<5;j++)s.arc(.991+j*.101,-.686,.528,.089,.022,.004,paper,IRIS,PI*.1,PI)
  })
 },
 steer(h){
  h.rim({rx:.489,ry:.414,r:.039,c:iris,mode:PAPER,grip:ink,bead:salmon,wrap:16})
  h.pair(()=>{
   for(let j=0;j<4;j++)h.line([[.046,-.041,.03],[.241,-.069+.023*j,.019],[.472,-.132+.053*j,.014]],j%2?salmon:paper,.012,{mode:WOOD})
   hands(h,.393,.095,.161,paper)
  })
  h.medallion({r:.114,n:8,c:clove,mode:PAPER,trim:salmon})
 },
 move(id,dash,shell,o,paint){
  let canopies=[1,-1].map(k=>pivot(id,shell,paint,1.162*k,-.565,.513,(b,d)=>canopy(b,d,k<0?.938:1.144)))
  return (t,dt,a)=>canopies.forEach((p,i)=>{
   p.scale.x=damp(p.scale.x,a.skill?a.focus?.fired?.278:1.121:.884,10,dt)
   p.rotation.z=.086*sin(t*2.21+i*2)-.178*a.steer+.134*(i?-1:1)
   p.position.y=damp(p.position.y,.513*(-.569+smooth(a.air,0,.52)*.092),10,dt)
  })
 }
}
// 绣球. Fabric gores, a pair of cord tracks and one travelling silk knot.
const berry='#a62a46',sky='#166d72',egg='#ffcc74',plum='#271e42',red='#f06c65'
function lotusBall(b,d,r){
 dot(b,0,0,d,r,plum,CLOTH)
 for(let j=0;j<8;j++){
  let a=j*TAU/8
  blade(b,0,0,d-r*.712,a,r,.33*r,[red,sky,berry,'#eda742'][j%4],CLOTH,egg,.29)
  dot(b,cos(a)*r,sin(a)*r,d-r*.749,r*.072,egg)
 }
 dot(b,0,0,d-r*.849,r*.237,egg)
}
export const throwball={
 draft:c=>({top:-.439,curve:.043,edgeHeight:.12,face:sky,base:berry,deep:plum,material:CLOTH,finish:CORD,dial:1,rim:egg,window:.736,roof:.064,mirrorCurve:.367,center:-.036,hub:-.901,fuel:[-.683,-.667,.563,.121]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.236,-.611],[.71,-.594],[1.24,-.546],[1.775,-.479]],.669,.139,berry,CLOTH,plum,egg)
   for(let j=0;j<7;j++){
    let x=.903+j*.109,y=-.604+.014*j
    for(let k of [-1,1])blade(s,x,y,.597,1.434*k-.231,.116,.042,j%2?sky:red,CLOTH,egg,k*.397)
    dot(s,x,y,.56,.014,egg)
   }
   for(let j=0;j<2;j++)rail(s,[[.19,-.727-j*.046],[.74,-.702-j*.043],[1.462,-.664-j*.057],[1.78,-.51-j*.039]],.544,j?sky:plum,.013,CORD,egg)
   rail(s,[[0,-.442],[.419,-.391],[.804,-.442],[1.151,-.388],[1.698,-.34]],.57,sky,.017,CORD,egg)
  })
 },
 steer(h){
  h.rim({rx:.487,ry:.445,r:.039,c:berry,grip:plum,mode:CORD,bead:egg,wrap:18})
  h.pair(()=>{
   h.spoke([[.017,.048,.068],[.226,-.029,.061],[.477,.036,.093]],sky,CLOTH,egg)
   for(let j=0;j<4;j++)h.oval([.161+.073*j,-.038+.009*j,.046],[.021,.026,.017],j%2?red:egg,{mode:CLOTH,n:9,m:5})
   knuckle(h,.897,.017,sky)
   hands(h,.354,.111,.191,egg)
  })
  h.medallion({c:berry,n:8,r:.132,trim:egg})
 },
 move(id,dash,shell,o,paint){
  let ball=pivot(id,dash,paint,0,-.398,.501,(b,d)=>lotusBall(b,d,.077))
  return (t,dt,a)=>{
   let x=a.skill&&a.focus?sin(a.focus.age*PI/.984)*(a.focus.side0||1):sin(t*1.65)*.46-.23*a.steer
   ball.position.x=.501*.876*x
   ball.position.y=.501*(-.369-.021*cos(6.47*x))
   ball.rotation.z=-x*6
  }
 }
}

// 两仪. Two swirls of equal area with complementary eyes. A change
// of stance carries the wheel through exactly half a turn.
const silk='#fcf2d8',slate='#1d323e',night='#0c1722',cinnabar='#ad4735'
function symbol(b,d,r){
 for(let i of [-1,1]){
  let arr=[]
  function add(x,y,v,a,arc){
   for(let j=arr.length?1:0;j<=19;j++)arr.push([i*(x+v*cos(a+j*arc/19)),i*(y+v*sin(a+j*arc/19))])
  }
  add(0,0,r,-PI/2,PI)
  add(0,.5*r,r*.5,PI/2,PI)
  add(0,-.5*r,.5*r,PI/2,-PI)
  b.fill(arr.slice(0,-1),d,i>0?silk:night,INK)
  dot(b,0,i*.5*r,d-.013,.156*r,i>0?night:silk,JADE)
 }
 b.arc(0,0,d-.007,r,r,.0056,'#d0ae70',GILDING)
}
export const dual={
 draft:c=>({top:-.447,edgeHeight:.125,curve:.029,window:.743,material:LACQUER,face:slate,deep:night,base:slate,finish:INK,rim:'#d0aa73',lacing:cinnabar,mirrorCurve:.93,hub:-.905,dial:0,fuel:[-.704,-.651,.561,.121]}),
 carve(b,o,s){
  s.pair(k=>{
   let tone=k===1?slate:silk,inv=k===1?silk:night
   band(s,[[0,-.488],[.469,-.56],[.941,-.612],[1.396,-.51],[1.824,-.395]],.656,.129,tone,INK,k===1?night:'#bca98a','')
   for(let j=0;j<3;j++)line(s,[[.369,-.453-.041*j],[.85,-.539-.037*j],[1.3,-.643+.029*j],[1.814,-.409+.024*j]],.566,j===1?cinnabar:inv,j===1?.007:.0031,INK)
   line(s,[[.35,-.753],[1.071,-.781],[1.527,-.658],[1.802,-.521]],.549,tone,.027,INK)
   dot(s,1.158,-.587,.555,.213,inv,LACQUER)
   if(k<0){
    s.arc(1.158,-.587,.524,.183,.182,.009,silk,GILDING)
    for(let j=0;j<8;j++)blade(s,1.158,-.587,.402,j*PI*.25,.17,.028,j%2?silk:slate,INK,'',.921)
    dot(s,1.158,-.587,.38,.041,cinnabar,CERAMIC)
   }
  })
 },
 steer(h){
  h.rim({rx:.484,ry:.455,r:.036,c:silk,mode:INK,bead:cinnabar,grip:night})
  h.pair(k=>{
   h.spoke([[0,.04,.074],[.182,.008,.026],[.33,-.021,.039],[.482,.045,.071]],k>0?silk:night,JADE,cinnabar)
   h.line([[.078,-.041,.041],[.221,-.093,.05],[.418,-.028,.067]],k>0?night:silk,.018,{mode:INK})
   knuckle(h,.716,.016,cinnabar)
   hands(h,.334,.105,.208,k>0?silk:cinnabar)
  })
  h.medallion({r:.119,c:night,mode:JADE,trim:silk})
 },
 move(id,dash,shell,o,paint){
  let wheel=pivot(id,shell,paint,1.158,-.587,.431,(b,d)=>symbol(b,d,.178))
  return (t,dt,a)=>{
   let stance=a.skill?(a.focus?.fired?PI:.37*(a.focus?.charge||0)):.111*sin(t*1.113)
   wheel.rotation.z=damp(wheel.rotation.z,stance+.321*a.steer,9,dt)
  }
 }
}
// 筒车. Four bamboo scoops rotate one quarter per delivery. The
// axle sits in a deep areole behind the lip of the flume.
const reed='#bf9153',water='#6dd5d1',river='#255849',deep='#143942'
export const sluice={
 draft:c=>({top:-.412,edgeHeight:.132,face:water,base:river,deep,material:WOOD,finish:CORD,rim:'#f0cd87',lacing:water,dial:3,open:true,curve:.021,center:-.04,hub:-.899,fuel:[-.721,-.658,.558,.128]}),
 carve(b,o,s){
  s.pair(()=>{
   for(let j=0;j<4;j++){
    let y=-.478-j*.073
    rail(s,[[.14,y],[.731,y+.042],[1.129,y+.014],[1.664,y+.119]],.68-.023*j,j%2?river:reed,.032,WOOD,water)
   }
   dot(s,1.148,-.576,.583,.203,deep,LACQUER)
   rail(s,[[.381,-.771],[1.112,-.779],[1.597,-.683],[1.843,-.517]],.522,river,.026,WOOD,reed)
   for(let j=0;j<19;j++)dot(s,.413+j*.066,-.773+.094*(j/19)**4,.493,.007,water,JADE)
  })
  vent(s,-1.148,-.576,.456,.187,.181,reed,WOOD,.976,0,8)
 },
 steer(h){
  h.rim({rx:.476,ry:.442,c:reed,mode:WOOD,bead:water,grip:river,wrap:14,r:.037})
  h.pair(()=>{
   h.spoke([[.025,0,.056],[.19,-.044,.027],[.468,.009,.061]],river,WOOD,water)
   for(let j=0;j<3;j++)h.line([[.078,-.03,.026],[.253,-.039+j*.041,.028],[.467,-.074+j*.072,.03]],reed,.012,{mode:WOOD})
   hands(h,.386,.156,.177,water)
  })
  h.medallion({r:.123,n:10,c:deep,mode:WOOD,trim:reed})
 },
 move(id,dash,shell,o,paint){
  const wheel=pivot(id,shell,paint,1.148,-.576,.439,(b,d)=>{
   b.arc(0,0,d,.169,.169,.014,reed,WOOD)
   for(let i=0;i<12;i++){
    let a=TAU*i/12
    const at=(x,y)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]
    line(b,[[0,0],at(.172,0)],d-.011,reed,.006,WOOD)
    if(i%3===0){
     line(b,[at(.132,-.031),at(.186,.001)],d-.018,river,.027,WOOD)
     dot(b,...at(.186,.001),d-.036,.021,water,JADE)
    }
   }
   dot(b,0,0,d-.039,.036,reed)
  })
  return (t,dt,a)=>{
   let b=a.focus,tempo=a.skill&&b?.count<4?1:0
   wheel.rotation.z-=(a.v||0)*dt*(tempo?PI/130:.01232)
  }
 }
}

// 驿骑. Leather cases, a tied envelope and two courier tabs. A tablet
// travels along the relay as each of the two stages completes.
const mail='#eddaaa',lacquer='#aa3024',wood='#703436',rough='#342632'
function letter(b,d,x,y,w){
 let p=[[-.147,-.083],[.147,-.083],[.147,.083],[-.147,.083]].map(([u,v])=>[x+u*w,y+v*w])
 facet(b,p,d,mail,PAPER,wood,.006)
 line(b,[p[3],[x,y-.024*w],p[2]],d-.006,sienna,.006,CORD)
 line(b,[[x-.147*w,y],[x+.143*w,y]],d-.011,lacquer,.005,CORD)
 line(b,[[x,y-.081*w],[x,y+.079*w]],d-.012,lacquer,.007,CORD)
 dot(b,x,y,d-.023,.025*w,lacquer,LACQUER)
}
export const courier={
 draft:c=>({top:-.422,edgeHeight:.16,flare:.041,material:WOOD,finish:CORD,base:wood,face:sienna,deep:rough,roof:.047,rim:dune,lacing:mail,window:.754,dial:2,mirrorCurve:.161,center:-.028,fuel:[.687,-.66,.526,.127]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.356,-.741],[.336,-.459],[.749,-.467],[1.511,-.331],[1.674,-.369],[1.508,-.724],[.837,-.761]],.68,sienna,WOOD,dune)
   for(let i=0;i<4;i++){
    let x=.439+.284*i
    rail(s,[[x,-.779],[x+.113,-.396]],.637,wood,.034,WOOD,dune)
    for(let j=0;j<3;j++)dot(s,x+.012+j*.021,-.729+j*.074,.597,.011,dune)
   }
   rail(s,[[.221,-.456],[.761,-.437],[1.353,-.376],[1.731,-.278]],.584,rough,.027,WOOD,dune)
   if(k===1)letter(s,.544,1.211,-.537,1.304)
   else for(let j=0;j<2;j++){
    let y=-.552-j*.092
    line(s,[[.931,y],[1.392,y+.054]],.538,rough,.037,WOOD)
    for(let i=0;i<6;i++)dot(s,.966+i*.076,y+.003+i*.008,.509,.015,i===5?lacquer:mail)
   }
  })
 },
 steer(h){
  h.rim({rx:.476,ry:.436,p:.828,c:sienna,r:.038,mode:WOOD,bead:dune,grip:rough,wrap:20})
  h.pair(()=>{
   h.spoke([[0,.019,.064],[.318,-.034,.046],[.473,.031,.063]],wood,WOOD,mail)
   h.line([[.129,-.033,.051],[.29,-.058,.064],[.424,.041,.071]],lacquer,.016,{mode:CORD})
   h.oval([.257,-.026,.077],[.031,.025,.015],dune,{mode:PATINA,n:10,m:5})
   hands(h,.36,.114,.194,dune)
  })
  h.medallion({c:lacquer,shape:.385,r:.13,trim:dune})
 },
 move(id,dash,shell,o,paint){
  let tabs=[0,1].map(j=>pivot(id,shell,paint,-.963,-.544-.095*j,.483,(b,d)=>{
   lozenge(b,0,0,d,.044,.041,lacquer,LACQUER,dune)
   dot(b,0,0,d-.017,.012,mail)
  }))
  return (t,dt,a)=>tabs.forEach((q,j)=>{
   let done=a.skill?clamp((a.focus?.count||0)+(a.focus?.charge||0)-j):0
   q.position.x=-.483*(.964+.377*done)
   q.position.y=.483*(-.544-.095*j+.04*done)
  })
 }
}
// 炉火. The pleats close when the blast is released. Their dark edges
// hide part of the fire behind, so a bright hearth is still legible.
const copper='#aa5737',hot='#ff7a26',ash='#321e28',coal='#201d2f'
export const furnace={
 draft:c=>({top:-.394,curve:.029,edgeHeight:.086,material:PATINA,finish:WOOD,base:ash,deep:coal,face:copper,rim:copper,lacing:hot,window:.669,roof:.048,dial:5,mirrorCurve:.171,hub:-.903,fuel:[.688,-.642,.539,.121]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.051,-.546],[.602,-.545],[1.224,-.524],[1.819,-.394]],.681,.135,copper,PATINA,coal,dune)
   facet(s,[[.931,-.698],[.866,-.454],[1.434,-.387],[1.506,-.66]],.624,coal,INK,copper)
   for(let i=0;i<12;i++){
    let x=.96+.041*i
    blade(s,x,-.666,.561,1.216+.511*sin(i*1.911),.131+.075*sin(i*2.762),.024,i%2?hot:lacquer,LIGHT,dune,.941,copper)
   }
   for(let j=0;j<6;j++){
    let x=1.505+.041*j
    rail(s,[[x,-.592+j*.019],[x+.055,-.446+j*.018]],.546,ash,.0116,WOOD,copper)
   }
   rail(s,[[.333,-.767],[1.181,-.746],[1.472,-.697],[1.764,-.551]],.55,ash,.029,WOOD,hot)
  })
 },
 steer(h){
  h.rim({rx:.484,ry:.411,p:.628,c:copper,r:.045,mode:PATINA,grip:ash,bead:hot,spans:[[-1.146,.723],[PI-.723,PI+1.146]]})
  h.pair(()=>{
   h.spoke([[.011,.026,.071],[.261,-.03,.079],[.434,.022,.103]],coal,PATINA,copper)
   for(let j=0;j<4;j++)h.line([[.147+.061*j,-.069,.056],[.195+.058*j,.024,.061]],j%2?hot:copper,.01,{mode:PATINA})
   knuckle(h,.676,.027,hot,1.22,LIGHT)
   hands(h,.362,.118,.179,copper)
  })
  h.medallion({c:ash,r:.132,trim:copper,n:6,mode:PATINA})
 },
 move(id,dash,shell,o,paint){
  let gussets=[1,-1].map(k=>pivot(id,shell,paint,.923*k,-.561,.496,(b,d)=>{
   b.side=k
   for(let j=0;j<9;j++){
    let x=.039*j
    facet(b,[[x,-.124],[x+.036,-.117],[x+.061,.121],[x+.019,.097]],d-.002*j,j%2?ash:copper,WOOD,coal)
   }
   rail(b,[[.339,-.128],[.372,.128]],d-.028,copper,.019,PATINA,dune)
  }))
  return (t,dt,a)=>gussets.forEach((q,i)=>{
   let u=clamp((a.focus?.used||0)/1.27)
   q.scale.x=damp(q.scale.x,.613+.456*u+.26*a.boost+.058*sin(t*4+i),9,dt)
  })
 }
}
