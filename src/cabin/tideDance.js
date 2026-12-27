import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'


// Peacock feathers have small overlapping shoulders and a long, bare shaft.
// Each pin is hinged at the same silver clasp on the passenger side.
const blue='#163862',verdigris='#138873',indigo='#131c3c',teal='#47bcb6',pale='#b8eed9'
function train(b,x,y,d,r){
 blade(b,x,y,d,PI/2,r,.132*r,verdigris,CLOTH,gilt,.087)
 line(b,[[x,y],[x,y+.826*r]],d-.023,pale,.003)
 for(let j=0;j<2;j++){
  let k=j*2-1
  for(let m=0;m<4;m++)line(b,[[x,y+(.227+m*.095)*r],[x+k*.061*r,y+(.428+m*.093)*r],[x+k*.111*r,y+(.442+m*.103)*r]],d-.024,m%2?indigo:teal,.0025,JADE,{n:5,m:3})
 }
 const tip=y+.818*r
 b.bead(x,tip,d-.024,r*.126,r*.152,'#b99239',GILDING,.147)
 b.bead(x,tip,d-.031,r*.104,r*.127,teal,JADE,.124)
 b.bead(x,tip-.007,d-.039,r*.082,r*.086,indigo,LACQUER,.283)
 dot(b,x+.011,tip+.002,d-.045,.009,pale,JADE)
}
const peacock={
 draft:c=>({open:true,top:-.461,curve:.053,edgeHeight:.149,base:verdigris,face:teal,deep:indigo,material:CLOTH,finish:JADE,rim:gilt,lacing:pale,hub:-.917,dial:0,fuel:[-.761,-.652,.46,.133]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.021,-.534,.025],[.63,-.417,.055],[1.112,-.485,.052],[1.535,-.403,.04],[1.861,-.112,.005]],.691,.04,teal,CLOTH,blue,pale)
   band(s,[[.413,-.844,.013],[1.017,-.809,.056],[1.517,-.628,.082],[1.817,-.285,.006]],.561,.065,verdigris,JADE,blue,gilt)
   for(let i=0;i<3;i++)blade(s,1.237+i*.044,-.722+i*.034,.551-i*.009,.34+i*.221,.509-i*.089,.043,i===1?teal:blue,CLOTH,gilt,.844)
   for(let i=0;i<=9;i++)dot(s,.794+.07*i,-.772+.00153*i*i,.545,.005+i*.00055,ivory,JADE)
  })
  inlay(b,-1.128,-.582,.523,.398,.135,pale)
  b.bead(1.048,-.763,.436,.083,.049,gilt,GILDING)
  b.bead(1.048,-.758,.42,.066,.038,blue,JADE)
  dot(b,1.048,-.751,.411,.018,teal,LIGHT)
 },
 steer(h){
  h.rim({rx:.487,ry:.421,p:1.041,r:.04,mode:JADE,c:verdigris,bead:peach,grip:blue,wrap:6})
  h.pair(()=>{
   h.spoke([[.03,.008,.073],[.146,-.029,.051],[.303,.028,.036],[.454,.142,.036]],verdigris,JADE,ivory)
   for(let i=0;i<3;i++)knuckle(h,.938+.176*i,.014,teal,1.5)
   hands(h,.322,.086,.203,gilt)
  })
  h.medallion({r:.114,c:blue,trim:gilt,n:10,mode:CLOTH})
 },
 move(id,d,s,o,paint){
  const feathers=Array.from({length:7},(_,i)=>pivot(id,d,paint,1.048,-.759,.508+.007*abs(i-3),(b,z)=>train(b,0,0,z,.417-.024*abs(i-3))))
  feathers.forEach((m,i)=>m.rotation.z=(i-3)*.219)
  return (t,dt,a)=>{
   const f=a.skill&&a.focus,edges=f?.count||0
   for(let i=0;i<7;i++){
    let q=i-3,y=abs(q),m=feathers[i]
    const reach=edges?smooth(f.age,.062*y,.34+.062*y)*(.42+.29*edges):0
    m.rotation.z=damp(m.rotation.z,q*(.219+.192*reach)+.014*sin(t*2.69+.57*q)-.034*a.steer,19,dt)
   }
  }
 }
}

// The aperture and the cast lip are part of the axe profile. A stepped
// thunder scroll returns along both ends of the instrument panel.
const copper='#ba7942',patina='#548675',ore='#192f31',bronze='#e9b776'
function lei(b,x,y,z,k,w){
 const ps=[[0,0],[-.6,0],[-.6,.6],[.54,.6],[.54,-.525],[-1.022,-.525],[-1.022,1.007],[1.012,1.007],[1.012,-.525],[1.411,-.525]]
 for(let i=1;i<ps.length;i++){
  line(b,ps.slice(i-1,i+1).map(([a,q])=>[x+a*k*w,y+q*w]),z,bronze,.0045,PATINA,{n:2,m:4})
 }
}
const axe={
 draft:c=>({top:-.423,edgeHeight:.087,curve:.01,base:ore,face:patina,deep:'#131e26',material:PATINA,finish:WOOD,window:.769,lacing:bronze,rim:copper,hub:-.916,dial:2,fuel:[-.732,-.608,.458,.118],steering:{fall:.332,raise:.105,open:1.145},mirrorCurve:.41}),
 carve(b,o,s){
  s.pair(()=>{
   for(let y of [-.438,-.781]){
    rail(s,[[.36,y],[.688,y+.018],[1.433,y+.025],[1.758,y+.124]],.611,patina,.027,PATINA,bronze)
   }
   facet(s,[[.5,-.474],[1.264,-.478],[1.628,-.417],[1.404,-.728],[.5,-.746]],.627,ore,PATINA,copper)
   for(let k=0;k<2;k++)lei(s,1.291+.176*k,-.584+.008*k,.557,1,.071)
   for(let x of [.552,1.177,1.583])dot(s,x,-.423+(x>1.5?.055:0),.572,.0167,bronze,PATINA)
   rail(s,[[1.478,-.733],[1.686,-.412],[1.801,-.112]],.521,ore,.042,PATINA,bronze)
  })
  inlay(b,-1.051,-.59,.511,.292,.129,ivory)
  rail(b,[[.642,-.69],[1.015,-.688],[1.222,-.66]],.547,copper,.032,WOOD,bronze)
 },
 steer(h){
  h.rim({rx:.478,ry:.416,p:.761,top:.398,r:.049,mode:PATINA,c:patina,bead:bronze,grip:ore})
  h.pair(()=>{
   h.spoke([[.062,.02,.073],[.227,.019,.035],[.438,.067,.081]],patina,PATINA,bronze)
   h.spoke([[.072,.015,.026],[.295,-.047,.012],[.471,-.056,.031]],ore,WOOD,copper)
   hands(h,.325,.035,.183,copper)
  })
  h.medallion({r:.127,c:ore,trim:bronze,shape:.49,n:4,mode:PATINA})
 },
 move(id,d,s,o,paint){
  const blades=[0,1].map(i=>pivot(id,d,paint,.901,-.679,.527-i*.016,(b,z)=>{
   const k=i?1:-1,ps=[[0,.019],[.051,.063],[.043,.179],[.076,.215],[.211,.24],[.189,.176],[.172,.096],[.163,.016],[.061,.037],[.011,-.014]].map(([x,y])=>[x*k,y])
   b.fill(ps,z,patina,PATINA,[circle(.11*k,.122,.028,.028,18)])
   line(b,ps.slice(4,8),z-.004,bronze,.0125,PATINA)
   b.arc(.11*k,.122,z-.001,.031,.031,.0058,bronze,GILDING)
   line(b,[[.032*k,.037],[.119*k,.052],[.135*k,.081]],z-.008,ore,.009,WOOD)
   lei(b,.112*k,.174,z-.006,k,.023)
  }))
  return (t,dt,a)=>{
   for(let i=0;i<2;i++){
    let f=a.skill&&a.focus,q=(f?.age||0)-.736-.782*i
    let lift=smooth(q,-.481,-.112)*(1-smooth(q,-.112,.021))
    blades[i].rotation.z=(i?1:-1)*(.298*lift-.26*smooth(q,-.1,.024)*(1-smooth(q,.024,.331)))
   }
  }
 }
}


// The stitched hide on the ball is repeated on the wrap of the hand grip.
const hide='#803031',seam='#6bc9b4',apricot='#ea8854',red='#9d3124',black='#312534'
const cuju={
 draft:c=>({top:-.423,edgeHeight:.101,base:hide,face:apricot,deep:black,finish:CORD,material:CLOTH,window:.683,curve:.083,rim:seam,lacing:ivory,dial:1,mirrorCurve:.748,hub:-.91,fuel:[-.745,-.614,.465,.129],steering:{fall:.383,raise:.108,open:1.158}}),
 carve(b,o,s){
  s.pair(()=>{
   let path=[[.371,-.445],[.729,-.481],[1.047,-.421],[1.436,-.466],[1.771,-.313]]
   rail(s,path,.634,hide,.064,CORD,apricot)
   line(s,path,.601,seam,.009,CLOTH)
   for(let j=0;j<16;j++){
    let x=.507+.066*j,y=-.45+.028*cos((x-1.051)*9.5)
    line(s,[[x,y-.013],[x+.02,y+.011]],.59,ivory,.0035,CORD,{n:2,m:4})
   }
   band(s,[[.194,-.747,.022],[.801,-.765,.053],[1.404,-.676,.049],[1.707,-.544,.001]],.564,.038,red,CLOTH,black,seam)
   for(let i=0;i<2;i++)blade(s,1.214,-.728,.544-i*.016,.308+i*.142,.48,.042,i?ivory:seam,CLOTH,gilt,-.91)
  })
  inlay(b,-1.104,-.577,.542,.354,.116,ivory)
  for(let k of [-1,1]){
   const x=1.019
   rail(b,[[x+k*.261,-.72],[x+k*.136,-.761],[x+k*.052,-.721],[x+k*.021,-.694]],.514,apricot,.024,WOOD,ivory)
  }
 },
 steer(h){
  h.rim({rx:.484,ry:.424,r:.044,c:hide,mode:CORD,bead:ivory,grip:'#663432',wrap:24})
  h.pair(()=>{
   h.spoke([[.06,-.016,.067],[.261,.002,.039],[.446,.086,.069]],seam,CLOTH,ivory)
   h.line([[.131,.014,.035],[.266,.012,.035],[.423,.089,.035]],hide,.012,{mode:CORD})
   hands(h,.314,.136,.203,apricot)
  })
  h.medallion({r:.116,c:hide,trim:ivory,n:6,mode:CORD})
 },
 move(id,d,s,o,paint){
  const ball=pivot(id,d,paint,1.019,-.601,.487,(b,z)=>{
   const r=.107
   b.bead(0,0,z+.014,r,r,ivory,CLOTH,.106)
   for(let i=0;i<5;i++){
    let t=i*TAU/5
    const p=(a,s)=>[r*s*cos(t+a),r*s*sin(t+a)]
    facet(b,[p(-.558,.958),p(0,.553),p(.558,.951),p(.184,.987),p(-.184,.987)],z,hide,CLOTH,seam,.0032)
    line(b,[p(0,.397),p(0,.601)],z-.011,hide,.004,CORD,{n:2,m:4})
   }
   facet(b,circle(0,0,r*.484,r*.484,5,-PI*.2).slice(1),z-.009,red,CLOTH,seam,.0045)
   b.arc(0,0,z-.011,r,r,.0053,apricot,CORD)
   dot(b,0,0,z-.018,.021,ivory,CERAMIC)
  })
  return (t,dt,a)=>{
   const f=a.skill&&a.focus,u=f?.age||0,hit=f?.returnAt??90
   const leap=sin(PI*clamp((u-.16)/.779))+.571*sin(PI*clamp((u-hit)/.582))
   ball.position.y=.487*(-.601+.16*min(leap,1.21))
   ball.position.x=.487*(1.019+.086*sin(u*5.927)*leap)
   ball.rotation.z=(a.steer*.128+u*6.23)*min(1,leap*8)
  }
 }
}

const ice='#2b567e',frost='#a5d7ea',scarlet='#d42223'
const skates={
 draft:c=>({top:-.474,curve:.049,edgeHeight:.181,open:true,base:ice,face:frost,deep:'#15274b',material:JADE,finish:CLOTH,rim:ivory,lacing:scarlet,dial:4,hub:-.929,mirrorCurve:.748,fuel:[.736,-.674,.467,.115]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.038,-.564,.035],[.523,-.408,.052],[1.178,-.482,.067],[1.547,-.324,.07],[1.916,-.14,.007]],.679,.031,frost,JADE,ice,ivory)
   band(s,[[.394,-.54,.022],[.735,-.466,.014],[1.349,-.525,.026],[1.648,-.394,.013],[1.756,-.279,.001]],.589,.019,scarlet,CLOTH,ink,peach)
   rail(s,[[.525,-.826],[1.138,-.831],[1.499,-.63],[1.663,-.401]],.527,frost,.021,JADE,ivory)
   for(let i=0;i<5;i++)line(s,[[.914+i*.03,-.769],[1.139+i*.051,-.667],[1.226+i*.023,-.551]],.568,i%2?frost:ivory,.0032,CERAMIC)
   for(let j=0;j<3;j++)blade(s,1.247,-.669-j*.039,.497+j*.003,.57,.579-j*.027,.028,j===0?scarlet:frost,CLOTH,ivory,.944)
  })
  inlay(b,-.769,-.637,.527,.321,.113,ivory)
 },
 steer(h){
  h.rim({rx:.494,ry:.411,p:.851,r:.039,c:frost,mode:JADE,grip:ice,bead:ivory,wrap:4})
  h.pair(()=>{
   h.spoke([[.006,.017,.065],[.161,.018,.04],[.359,-.024,.028],[.479,.097,.052]],frost,JADE,ivory)
   h.spoke([[.105,-.041,.023],[.311,.022,.017],[.423,.207,.014]],scarlet,CLOTH,peach)
   hands(h,.327,.099,.261,frost)
  })
  h.medallion({r:.114,c:ice,trim:frost,n:6,shape:1.131,mode:JADE})
 },
 move(id,d,s,o,paint){
  let pair=[-1,1].map(k=>pivot(id,d,paint,k*1.154,-.591,.504,(b,z)=>{
   const foot=[[-.19,0],[-.114,-.027],[.14,-.026],[.23,.023],[.245,.107],[.182,.132],[.146,.082],[.18,.057]]
   line(b,foot.map(([x,y])=>[x*k,y]),z,ivory,.0115,JADE)
   blade(b,-k*.147,.002,z-.007,k<0?PI:0,.327,.021,ice,JADE,frost,1.13)
   dot(b,.169*k,.057,z-.02,.017,scarlet,LACQUER)
  }))
  return (t,dt,a)=>{
   const f=a.skill&&a.focus
   for(let i=0;i<2;i++){
    let k=2*i-1,m=pair[i],e=f?.edge===k?sin(PI*clamp((f.age-f.since)/.842)):0
    m.rotation.z=k*((f?.waiting?.153:0)+.192*e+.043*a.steer)
    m.position.x=.504*k*(1.154+.123*e)
    m.position.y=.504*(-.595+.056*e)
   }
  }
 }
}
export const dance=[peacock,axe,cuju,skates]
