import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'


// One large segmental arch under four spandrel openings.
// A skiff passes behind the stone haunch near the waterline.
const stone='#779094',deep='#203248',night='#162033',silver='#b5d6d2',water='#4d7b86'
function stones(b,x,y,r,h,d,n,w){
 let p=(i,l)=>[x+cos(PI*i/n)*(r+l),y+sin(PI*i/n)*(h+l)]
 for(let i=0;i<n;i++){
  let pts=[p(i,0),p(i,w),p(i+1,w),p(i+1,0)]
  facet(b,pts,d,i%3?stone:silver,INK,deep,.0028)
 }
}
const bridge={
 draft:c=>({top:-.449,curve:.019,edgeHeight:.095,open:true,window:.751,base:water,face:silver,deep:night,material:INK,finish:JADE,lacing:ivory,rim:peach,dial:0,hub:-.921,mirrorCurve:.443,fuel:[-.773,-.663,.452,.126]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.106,-.519,.054],[.613,-.441,.024],[1.228,-.401,.051],[1.878,-.186,.01]],.634,.032,water,INK,deep,silver)
   line(s,[[.359,-.553],[.779,-.441],[1.426,-.378],[1.781,-.271]],.595,ivory,.008,CERAMIC)
   for(let j=0;j<6;j++){
    let u=.081*sin(j*.97)
    line(s,[[.365+u,-.743-j*.012],[1.043+u,-.727-j*.014],[1.518-u,-.636-j*.019],[1.739,-.467-.031*j]],.571-j*.004,j%2?stone:silver,.0052,INK)
   }
  })
  inlay(b,-1.142,-.575,.55,.414,.136,silver)
  const x=1.052
  b.bead(x-.103,-.465,.56,.105,.105,'#ffe7aa',JADE,.087)
  for(let i=0;i<7;i++)line(b,[[x-.138+i*.003,-.715-.011*i],[x-.056-.01*i,-.715-.011*i]],.534,peach,.0043,JADE)
  stones(b,x,-.726,.264,.155,.498,15,.038)
  for(let k of [-1,1]){
   stones(b,x+.343*k,-.598,.068,.057,.5,7,.016)
   stones(b,x+.477*k,-.627,.049,.036,.502,5,.017)
   const deck=[[0,-.513],[.282,-.526],[.486,-.568],[.689,-.65]]
   rail(b,deck.map(([u,y])=>[x+k*u,y]),.501,stone,.018,INK,silver)
   for(let j=0;j<6;j++){
    let a=.016+j*.111,y=-.512-.268*a*a
    line(b,[[x+k*a,y],[x+k*a,y+.042]],.492,stone,.0065,INK)
   }
   line(b,deck.map(([u,y])=>[x+k*u,y+.034]),.489,ivory,.0037,CERAMIC)
  }
 },
 steer(h){
  h.rim({rx:.497,ry:.431,p:.971,c:stone,mode:JADE,grip:deep,bead:peach,wrap:10,r:.043})
  h.pair(()=>{
   h.spoke([[.068,.014,.036],[.204,.047,.027],[.329,.019,.02],[.472,-.076,.051]],stone,INK,silver)
   h.spoke([[.09,-.034,.016],[.132,-.071,.025],[.393,-.086,.013],[.466,-.049,.025]],water,JADE,peach)
   hands(h,.326,.106,.219,stone)
  })
  h.medallion({r:.114,c:deep,trim:peach,n:9,mode:INK})
 },
 move(id,d,s,o,paint){
  const ship=pivot(id,d,paint,.961,-.701,.514,(b,z)=>{
   facet(b,[[-.111,.017],[-.039,0],[.059,.003],[.118,.014],[.053,-.023],[-.071,-.024]],z,night,WOOD,peach,.0031)
   line(b,[[-.011,.015],[-.011,.085]],z-.006,peach,.0037,WOOD)
   facet(b,[[-.009,.096],[.048,.021],[-.009,.021]],z-.008,cinnabar,CLOTH,ivory,.0031)
  })
  return (t,dt,a)=>{
   let f=a.skill&&a.focus
   ship.position.x=.514*(1.052+(f?.charge!=null?mix(-.171,.167,f.charge):.091*sin(.59*t-.48)))
   ship.position.y=.514*(-.702+.007*sin(2.318*t))
   ship.rotation.z=.038*sin(t*2.573)
  }
 }
}

// A pair of fine gold pins with linked drops. Extending the steering
// input changes the equilibrium angle; damping gives each pin its own lag.
const velvet='#77223e',gold='#edb758',berry='#411b32',bud='#cc5061',jade='#a9dfce'
function rosette(b,x,y,d,r){
 for(let j=0;j<6;j++)blade(b,x,y,d,j*PI/3,r,r*.243,bud,CLOTH,gold,.082)
 dot(b,x,y,d-.04,r*.207,peach,GILDING)
}
const sway={
 draft:c=>({top:-.456,edgeHeight:.105,window:.717,curve:.096,base:velvet,face:bud,deep:berry,material:CLOTH,finish:CORD,rim:gold,lacing:ivory,dial:1,hub:-.916,steering:{fall:.389,raise:.114,open:1.15},mirrorCurve:.84,fuel:[-.739,-.617,.453,.128]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.082,-.531,.034],[.414,-.406,.051],[.794,-.43,.068],[1.073,-.426,.045],[1.562,-.452,.068],[1.829,-.226,.051]],.692,.043,velvet,CLOTH,berry,gold)
   band(s,[[.368,-.703,.005],[.728,-.768,.04],[1.26,-.746,.052],[1.622,-.564,.019],[1.832,-.302,.002]],.598,.048,bud,CLOTH,berry,gold)
   for(let j=0;j<4;j++)blade(s,1.44,-.569,.554-j*.014,.274+j*.381,.327-j*.027,.046,j%2?bud:velvet,CLOTH,gold,.945)
   rosette(s,1.42,-.548,.507,.084)
   line(s,[[.336,-.503],[.851,-.476],[1.179,-.384],[1.441,-.517]],.546,gold,.009,GILDING)
  })
  inlay(b,-1.085,-.563,.521,.377,.135,ivory)
  for(let [x,y] of [[.749,-.491],[.954,-.44],[1.158,-.384]])rosette(b,x,y,.49,.055)
 },
 steer(h){
  h.rim({rx:.481,ry:.428,r:.046,c:velvet,mode:CLOTH,grip:berry,bead:gold,wrap:6})
  h.pair(()=>{
   h.spoke([[.048,.037,.055],[.289,-.043,.038],[.352,.001,.023],[.459,.173,.037]],bud,CLOTH,gold)
   h.spoke([[.094,-.027,.026],[.206,.02,.018],[.359,.023,.029],[.451,-.07,.039]],velvet,WOOD,peach)
   for(let j=0;j<3;j++)knuckle(h,1.089+.091*j,.013+j*.003,j%2?jade:gold)
   hands(h,.314,.116,.217,peach)
  })
  h.medallion({r:.116,c:berry,trim:gold,mode:CLOTH,n:6})
 },
 move(id,d,s,o,paint){
  const chains=[[.749,-.491],[.954,-.44],[1.158,-.384]].map(([x,y],i)=>({
   pin:pivot(id,d,paint,x,y,.472,(b,z)=>{
    let l=[.139,.207,.176][i]
    for(let j=0;j<7;j++){
     let y=-l*j/6
     if(j%2)b.arc(0,y,z,.014,.021,.0041,gold,GILDING,0,TAU,1,{n:13,m:4})
     else dot(b,0,y,z,.014,j===4?jade:gold,j===4?JADE:GILDING)
    }
    blade(b,0,-l,z-.005,-PI/2,.095,.03,jade,JADE,ivory,.013)
    dot(b,0,-l-.035,z-.033,.017,jade,JADE)
   }),v:0
  }))
  return (t,dt,a)=>{
   for(let i=0;i<3;i++){
    let m=chains[i],l=m.pin.rotation.z,f=a.skill&&a.focus
    const beat=f?.count===i+1?.209*sin((f.age-f.since)*21)*clamp(1-(f.age-f.since)*1.34):0
    const pull=.326*a.steer+.035*sin(t*2.41+i)+beat
    let n=1+Math.floor(dt/.021),h=dt/n
    for(let j=0;j<n;j++){
     m.v+=((pull-l)*(82+19*i)-m.v*5.41)*h
     l=clamp(l+m.v*h,-.541,.541)
    }
    m.pin.rotation.z=l
   }
  }
 }
}


// The seven finger holes end at a flared brass bell. The carved bird
// raises its wing on the attack note of each of the three phrases.
const rosewood='#7b3426',bordeaux='#3f2432',feather='#3b3846',bronze='#e49738'
const birds={
 draft:c=>({top:-.429,curve:.04,edgeHeight:.152,base:rosewood,deep:bordeaux,face:'#be5630',window:.726,material:WOOD,finish:CLOTH,lacing:ivory,rim:gilt,hub:-.918,dial:1,mirrorCurve:.51,fuel:[-.772,-.636,.456,.132]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.209,-.481,.011],[.71,-.408,.037],[1.174,-.465,.052],[1.641,-.335,.048],[1.899,-.219,.001]],.612,.052,rosewood,WOOD,ink,gilt)
   for(let j=0;j<5;j++)blade(s,1.322,-.774+j*.035,.576-.003*j,.402+j*.079,.584-.064*j,.047,j%2?bronze:rosewood,SLIP,peach,-.327)
   band(s,[[.358,-.763,.007],[.93,-.774,.034],[1.366,-.686,.028],[1.716,-.436,.003]],.539,.038,rosewood,WOOD,ink,gilt)
   for(let j=0;j<3;j++){
    let y=-.352-.021*j
    line(s,[[.652,y-.1],[.986,y-.109],[1.328,y],[1.665,y+.03]],.536,j===1?bronze:peach,.0033,GILDING)
   }
  })
  inlay(b,-1.126,-.584,.495,.39,.14,ivory)
  rail(b,[[.428,-.709],[1.21,-.598]],.553,rosewood,.037,WOOD,peach)
  for(let j=0;j<7;j++){
   let x=.633+.071*j,y=-.676+.0096*j
   dot(b,x,y,.511,.015,bronze,GILDING)
   dot(b,x,y,.497,.012,ink,INK)
  }
  band(b,[[1.058,-.623,.044],[1.198,-.604,.071],[1.291,-.576,.143]],.521,.07,bronze,GILDING,rosewood,ivory)
  b.bead(1.285,-.577,.492,.051,.144,rosewood,WOOD,.393)
  b.arc(1.285,-.577,.477,.058,.137,.009,gilt,GILDING)
  blade(b,.921,-.52,.466,.004,.211,.042,ivory,INK,gilt,-.447)
  b.bead(.976,-.494,.462,.042,.045,feather,INK)
  dot(b,.967,-.481,.44,.01,ivory,JADE)
  facet(b,[[.94,-.472],[.889,-.498],[.944,-.502]],.437,bronze,WOOD,'')
 },
 steer(h){
  h.rim({rx:.484,ry:.417,p:.898,mode:WOOD,bead:gilt,c:rosewood,r:.041,grip:feather,wrap:8})
  h.pair(()=>{
   h.spoke([[.086,-.028,.054],[.194,-.013,.038],[.396,.087,.029],[.463,.137,.046]],rosewood,WOOD,bronze)
   for(let i=0;i<4;i++)h.oval([.163+.052*i,-.016+.019*i,.038],[.015,.015,.01],i%2?bronze:ivory,{mode:GILDING,n:8,m:5})
   hands(h,.316,.091,.211,gilt)
  })
  h.medallion({r:.114,c:bordeaux,trim:bronze,mode:WOOD,n:7})
 },
 move(id,d,s,o,paint){
  const wing=pivot(id,d,paint,1.011,-.52,.437,(b,z)=>{
   for(let j=0;j<5;j++)blade(b,.016*j,0,z-j*.003,.172+.131*j,.204-.022*j,.023,j%2?bronze:feather,CLOTH,peach,.34)
  })
  return (t,dt,a)=>{
   const u=a.skill&&a.focus?.age||0
   const flutter=x=>sin(PI*clamp((u-x+.149)/.371))
   wing.rotation.z=.052*sin(3.387*t)+.681*(flutter(.288)+flutter(.925)+flutter(1.713))
  }
 }
}

// Folded iron backdrop and the two offset rods of a molten-iron show.
// The sparks are confined to a decorative fan on the far side of the dash.
const coal='#211925',scale='#632528',forge='#bf511f',fire='#ffce6a'
const sparks={
 draft:c=>({top:-.45,edgeHeight:.169,curve:.083,base:scale,face:forge,deep:coal,window:.803,material:LACQUER,finish:WOOD,rim:fire,lacing:bronze,dial:3,hub:-.911,steering:{fall:.352,open:1.137,raise:.098},mirrorCurve:.349,fuel:[-.727,-.632,.451,.126]}),
 carve(b,o,s){
  s.pair(()=>{
   for(let j=0;j<2;j++){
    let h=.042*j
    band(s,[[.081,-.569,.005],[.508,-.414-h,.038],[.912,-.474-h,.042],[1.369,-.413-h,.072],[1.889,-.249,.026]],.667-h,.034,j?scale:forge,SLIP,coal,j?bronze:fire)
   }
   band(s,[[.393,-.738,.004],[.693,-.802,.044],[1.242,-.733,.062],[1.759,-.541,.031]],.556,.052,scale,WOOD,coal,bronze)
   for(let i=0;i<7;i++){
    const t=.371+i*.142
    blade(s,1.33,-.708,.507-.004*i,t,.423-.032*i,.0233,i%2?forge:fire,WOOD,peach,-.421)
   }
  })
  inlay(b,-1.087,-.591,.502,.357,.137,ivory)
  for(let k of [-1,1])rail(b,[[1.049+k*.292,-.735],[1.052+k*.119,-.664],[1.054+k*.06,-.691]],.514,forge,.023,WOOD,bronze)
 },
 steer(h){
  h.rim({rx:.497,ry:.431,r:.046,p:.872,c:scale,mode:WOOD,grip:coal,bead:bronze,wrap:11})
  h.pair(()=>{
   h.spoke([[.016,.019,.066],[.198,-.027,.046],[.454,.112,.073]],scale,WOOD,fire)
   h.spoke([[.088,.029,.017],[.309,.051,.019],[.482,.201,.017]],forge,GILDING,bronze)
   hands(h,.317,.125,.229,forge)
  })
  h.medallion({r:.113,c:coal,trim:fire,mode:LACQUER,n:11})
 },
 move(id,d,s,o,paint){
  const sticks=[-1,1].map(k=>pivot(id,d,paint,1.048+k*.237,-.698,.491,(b,z)=>{
   rail(b,[[0,0],[-.266*k,.099]],z,bronze,.017,WOOD,peach)
   line(b,[[-.197*k,.073],[-.269*k,.103]],z-.011,scale,.029,WOOD)
   dot(b,-.263*k,.105,z-.026,.022,fire,LIGHT)
  }))
  let glints=pivot(id,d,paint,1.049,-.598,.462,(b,z)=>{
   for(let i=0;i<17;i++){
    let t=.316+i*.149,r=.178+.103*sin(t)+.042*sin(i*3.674)
    blade(b,.036*cos(t),.041*sin(t),z,t,r*.813,.007,i%3?bronze:fire,LIGHT,'',.849)
    dot(b,r*cos(t),r*sin(t),z,.006+i%3*.003,fire,LIGHT)
   }
  })
  return (t,dt,a)=>{
   let f=a.skill&&a.focus,u=f?.age||0
   let win=q=>smooth(q,-.339,-.086)*(1-smooth(q,-.086,.023))
   let bloom=q=>smooth(q,-.043,.106)*(1-smooth(q,.106,.654))
   const star=f?.light?.829:.717,next=f?.light?100:1.694
   let v=win(u-star)+win(u-next),w=bloom(u-star)+bloom(u-next)
   sticks[0].rotation.z=.62*v;sticks[1].rotation.z=-.534*v
   glints.scale.x=glints.scale.y=.431+.572*w
   glints.rotation.z=.061*sin(t*1.783)
  }
 }
}
export const nightFair=[bridge,sway,birds,sparks]
