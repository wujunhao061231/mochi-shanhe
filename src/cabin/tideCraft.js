import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math
const ivory='#f7ebcd',gilt='#d9a34a',cinnabar='#a73125',peach='#e8bc78',ink='#15202a'


// A pearly spiral wound out of a single widening ribbon. Its inner
// striations keep the coil readable as it turns with the receding tide.
const reef='#613560',lilac='#b08aae',brine='#5bb0bd',mollusk='#302039',milk='#ffdcc5'
const conch={
 draft:c=>({top:-.434,curve:.083,edgeHeight:.087,window:.741,base:reef,face:lilac,deep:mollusk,lacing:milk,rim:brine,finish:IRIS,material:CLOTH,dial:1,hub:-.907,fuel:[-.776,-.623,.467,.133],mirrorCurve:.781}),
 carve(b,o,s){
  s.pair(()=>{
   for(let j=0;j<3;j++){
    let dh=.038*j
    band(s,[[.21,-.508-dh,.005],[.771,-.401-dh,.043],[1.023,-.435-dh,.031],[1.417,-.418+dh,.032],[1.729,-.283,.002]],.66-.013*j,.03,[lilac,reef,brine][j],IRIS,mollusk,j===1?brine:milk)
   }
   for(let j=0;j<7;j++)blade(s,1.212,-.711,.607-j*.012,.159+.107*j,.508-j*.026,.043,j%2?brine:lilac,IRIS,milk,-.68)
   band(s,[[.315,-.711,.006],[.681,-.783,.035],[1.158,-.762,.052],[1.481,-.657,.051],[1.893,-.453,.004]],.527,.037,lilac,IRIS,reef,brine)
   for(let j=0;j<7;j++)dot(s,1.191+.053*j,-.711+.013*j,.503,.0169-.0017*j,milk,JADE)
  })
  inlay(b,-1.109,-.597,.53,.354,.122,milk)
 },
 steer(h){
  h.rim({rx:.486,ry:.433,p:1,r:.043,c:lilac,mode:IRIS,grip:reef,bead:brine,wrap:0})
  h.pair(()=>{
   h.spoke([[.03,-.051,.07],[.141,.019,.047],[.235,.027,.025],[.451,-.062,.067]],brine,IRIS,milk)
   h.spoke([[.077,-.072,.021],[.341,.045,.016],[.457,.122,.028]],lilac,JADE,milk)
   for(let i=0;i<5;i++)knuckle(h,.921+.125*i,.0135-i*.0014,milk)
   hands(h,.325,.086,.227,lilac)
  })
  h.medallion({r:.117,c:mollusk,n:8,trim:milk,mode:IRIS})
 },
 move(id,d,s,o,paint){
  const coil=pivot(id,d,paint,.946,-.619,.524,(b,z)=>{
   const r=u=>.014+.136*pow(u,1.61)
   const p=(u,f=0)=>{
    const t=TAU*2.112*u+.61,q=r(u)+f*(.007+.042*u*u)
    return [q*cos(t),q*sin(t)]
   }
   b.add(115,12,(u,v)=>{
    const angle=TAU*v,side=cos(angle),bump=sin(angle)*(.006+.014*u)
    const [x,y]=p(u,side)
    return pt(x,y,z-.029*u-bump)
   },lilac,{mode:IRIS,shade:brine})
   for(let f of [-.496,1]){
    const edge=Array.from({length:54},(_,i)=>[...p(i/53,f),z-.017-.037*i/53])
    b.bezier(edge,f>0?milk:brine,.006,JADE,{n:82,m:5})
   }
   for(let j=0;j<21;j++){
    let u=.343+.031*j
    line(b,[p(u+.023,-.417),p(u+.002,.215),p(u,1)],z-.055,j%3?milk:brine,.0035,IRIS,{n:5,m:3})
   }
   dot(b,0,0,z-.064,.0191,milk,JADE)
  })
  return (t,dt,a)=>{
   const u=(a.skill&&a.focus?.age)||0
   coil.rotation.z=-.176+.041*sin(t*1.785)-TAU*smooth(u,.107,2.316)
  }
 }
}

const olive='#53633d',bamboo='#cb994b',sprout='#abc468',tenmoku='#212628',tea='#95ac49'
const whisk={
 draft:c=>({top:-.407,curve:.048,edgeHeight:.054,window:.699,base:olive,face:sprout,deep:tenmoku,lacing:ivory,finish:CLOTH,material:WOOD,dial:3,rim:bamboo,hub:-.908,fuel:[-.733,-.639,.452,.12],mirrorCurve:.545}),
 carve(b,o,s){
  s.pair(()=>{
   rail(s,[[.193,-.524],[.524,-.414],[1.433,-.461],[1.842,-.309]],.692,olive,.058,CLOTH,ivory)
   for(let j=0;j<3;j++){
    blade(s,1.616,-.684,.581-j*.014,2.622-j*.314,.399-j*.069,.047,j===1?olive:sprout,CLOTH,ivory,-.557)
   }
   for(let j=0;j<4;j++){
    let y=-.778+.014*j
    line(s,[[.451,y-.018],[.899,y],[1.303,y+.034],[1.738,y+.181]],.574-j*.006,j%2?bamboo:olive,.007,WOOD)
   }
   for(let j=0;j<3;j++)thread(s,.411+j*.578,-.423-.026*j,.619,.035,.02,.021,4,ivory,.004)
  })
  inlay(b,-1.123,-.587,.541,.418,.114,ivory)
  b.bead(.921,-.721,.537,.306,.037,bamboo,WOOD)
  b.bead(.921,-.698,.518,.11,.029,tenmoku,CERAMIC)
  const bowl=Array.from({length:23},(_,i)=>{
   const x=i/11-1
   return [.921+.22*x,-.705+.165*pow(abs(x),2.624)]
  })
  b.fill(bowl,.502,tenmoku,CERAMIC)
  line(b,bowl,.499,gilt,.0065,CERAMIC)
  for(let i=-8;i<=8;i++){
   const x=i*.023
   line(b,[[.921+x,-.556],[.921+x*.817,-.597],[.921+x*.613,-.664+.05*abs(i/8)]],.498,i%2?'#6b6950':'#5e422c',.0052,PATINA)
  }
  b.bead(.921,-.535,.495,.215,.031,tea,JADE,.289)
  b.arc(.921,-.536,.49,.221,.031,.0069,ivory,CERAMIC)
  b.arc(.921,-.533,.482,.121,.019,.0061,ivory,CLOTH)
  b.arc(.921,-.538,.477,.068,.012,.005,ivory,JADE)
 },
 steer(h){
  h.rim({rx:.488,ry:.428,p:.851,c:bamboo,mode:WOOD,grip:tenmoku,wrap:18,bead:sprout,r:.044})
  h.pair(()=>{
   h.spoke([[.021,.002,.064],[.237,-.044,.062],[.352,.022,.047],[.464,.094,.044]],olive,CLOTH,ivory)
   for(let j=0;j<3;j++)h.line([[.129,-.009+.013*j,.04],[.285,-.02+.012*j,.04],[.447,.073,.039]],bamboo,.005,{mode:WOOD})
   hands(h,.314,.107,.171,olive)
  })
  h.medallion({r:.124,c:tenmoku,trim:ivory,mode:CERAMIC,n:12})
 },
 move(id,d,s,o,paint){
  let stem=pivot(id,d,paint,.921,-.528,.469,(b,z)=>{
   rail(b,[[0,.102],[0,.237]],z,bamboo,.023,WOOD,ivory)
   for(let i=-6;i<=6;i++){
    let k=i/6
    line(b,[[k*.019,.148],[k*.051,.068],[k*.058,.02],[k*.046,0]],z-.012+.004*k,i%2?bamboo:ivory,.0048,WOOD)
   }
   for(let i=0;i<3;i++)line(b,[[-.026,.128+i*.013],[.026,.128+i*.013]],z-.023,i===1?ivory:tenmoku,.006,CORD)
  })
  return (t,dt,a)=>{
   const f=a.skill&&a.focus,
    drive=f?smooth(f.age,0,.25)*(1-smooth(f.age,4.013,4.79)):0,
    k=(f?.age||0)*24
   stem.rotation.z=-.46+drive*(.377+.227*sin(k))
   stem.position.x=.469*(.921+drive*.061*cos(k))
   stem.position.y=.469*(-.527+.012*drive*sin(2*k))
  }
 }
}



// Carpenter's straightedge. Mortise and tenon joints, an exposed bobbin,
// and the line itself on a low pivot so the snap stays below eye level.
const iron='#292023',pear='#733e2a',grain='#d39a5c',cotton='#eb4331'
const reel={
 draft:c=>({top:-.421,edgeHeight:.097,window:.735,curve:.014,base:pear,face:grain,deep:iron,lacing:ivory,finish:SLIP,material:WOOD,rim:grain,mirrorCurve:.312,hub:-.91,dial:5,fuel:[-.765,-.627,.461,.115]}),
 carve(b,o,s){
  s.pair(()=>{
   facet(s,[[.372,-.451],[1.628,-.381],[1.482,-.731],[.346,-.77]],.688,iron,WOOD,grain)
   for(let j=0;j<2;j++){
    const y=-.458-.304*j
    rail(s,[[.271,y],[.671,y+.016],[1.442,y+.049],[1.661,y+.102]],.603,pear,.036,SLIP,grain)
    for(let x of [.618,1.312]){
     let h=y+(x>.8?.046:.013)
     facet(s,[[x-.04,h+.031],[x+.04,h+.031],[x+.023,h-.028],[x-.023,h-.028]],.562,grain,WOOD,iron,.003)
    }
   }
   for(let i=0;i<20;i++){
    let x=.352+.058*i,y=-.435+.04*x
    line(s,[[x,y-.01],[x,y-(i%5?.027:.053)]],.54,ivory,.003,CORD,{n:2,m:4})
   }
   rail(s,[[1.384,-.831],[1.541,-.457],[1.706,-.23]],.514,pear,.052,WOOD,grain)
   for(let i=0;i<3;i++)line(s,[[1.449,-.621+.023*i],[1.584,-.678+.023*i]],.48,cotton,.009,CORD)
  })
  inlay(b,-1.149,-.609,.563,.402,.149,peach)
  for(let i=0;i<3;i++)line(b,[[.896,-.633+i*.019],[1.124,-.632+i*.021],[1.419,-.618+i*.02]],.576,cinnabar,.008,CORD)
  for(let x of [1.078,1.417])dot(b,x,-.622,.519,.038,grain,WOOD,.619)
  b.arc(.816,-.609,.562,.178,.171,.018,grain,WOOD)
  b.arc(.816,-.609,.547,.156,.15,.012,cotton,CORD)
 },
 steer(h){
  h.rim({rx:.462,ry:.427,r:.043,p:.721,mode:WOOD,c:pear,grip:iron,bead:grain,wrap:6})
  h.pair(()=>{
   h.spoke([[.016,.008,.067],[.332,.011,.032],[.442,.027,.082]],grain,SLIP,iron)
   h.line([[.104,.004,.037],[.254,.033,.049],[.463,.013,.043]],cotton,.008,{mode:CORD})
   hands(h,.358,.089,.224,pear)
  })
  h.medallion({r:.116,trim:grain,c:iron,mode:WOOD,shape:.481,n:4})
 },
 move(id,d,s,o,paint){
  let wheel=pivot(id,d,paint,.816,-.609,.508,(b,z)=>{
   for(let i=0;i<6;i++){
    let t=i*PI/3
    rail(b,[[0,0],[.14*cos(t),.14*sin(t)]],z,pear,.0235,SLIP,grain)
   }
   b.arc(0,0,z-.005,.141,.141,.012,grain,WOOD)
   dot(b,0,0,z-.018,.048,grain,SLIP)
   rail(b,[[0,0],[.094,.026]],z-.043,iron,.014,WOOD,grain)
   dot(b,.095,.025,z-.054,.024,gilt,GILDING)
   dot(b,0,0,z-.055,.017,iron,WOOD)
  })
  const string=pivot(id,d,paint,1.073,-.616,.493,(b,z)=>{
   line(b,[[0,0],[.345,.018]],z,cotton,.0065,CORD)
   line(b,[[0,.006],[.345,.024]],z-.006,peach,.0025,LIGHT)
  })
  return (t,dt,a)=>{
   const f=a.skill&&a.focus,q=f?.age||0
   const pull=x=>smooth(x,-.487,-.071)*(1-smooth(x,-.071,.017))
   const bend=pull(q-.706)-pull(q-2.226)
   wheel.rotation.z=-.00657*a.s-.348*bend
   string.rotation.z=.244*bend
  }
 }
}

const pine='#24453b',moss='#689951',sprig='#b8d19a',pot='#88442f',bark='#683b30'
function tuft(b,x,y,z,w,k){
 // Shallow fan-shaped masses, a fine lower shadow and detached needles.
 for(let i=-2;i<=2;i++){
  const u=i*.33,h=y+.017*cos(i*.911)+.006*sin(i+k)
  b.bead(x+u*w,h,z-.008*cos(i*1.07),w*.43,.029-.003*abs(i),i%2?pine:moss,INK)
  line(b,[[x+(u-.24)*w,h+.009],[x+u*w,h+.024],[x+(u+.25)*w,h+.012]],z-.026,sprig,.0031,PAPER,{n:6,m:3})
 }
}
const roots={
 draft:c=>({top:-.447,curve:.071,edgeHeight:.151,window:.804,base:pine,face:moss,deep:'#153332',material:WOOD,finish:INK,rim:peach,lacing:sprig,dial:0,mirrorCurve:.836,hub:-.911,fuel:[-.743,-.628,.446,.134]}),
 carve(b,o,s){
  s.pair(()=>{
   rail(s,[[.213,-.502],[.51,-.429],[1.311,-.435],[1.783,-.297]],.677,pine,.045,WOOD,sprig)
   for(let j=0;j<2;j++){
    let p=Array.from({length:31},(_,i)=>{
     const x=.367+i*.044
     return [x,-.453-.1*j+.014*sin(i)+.045*sin(.56*i+4*j)]
    })
    s.fill([...p,[1.699,-.731],[.367,-.749]],.648-j*.043,j?pine:'#799773',INK)
    line(s,p,.638-j*.043,j?sprig:ivory,.003,JADE)
   }
   band(s,[[.372,-.806,.02],[.938,-.768,.036],[1.373,-.752,.047],[1.69,-.606,.013]],.529,.03,pine,WOOD,ink,sprig)
   for(let i=0;i<3;i++)line(s,[[1.364,-.378+.024*i],[1.47,-.352+.023*i],[1.548,-.394+.016*i],[1.723,-.301+.007*i]],.577,sprig,.003,PAPER)
  })
  inlay(b,-1.118,-.609,.55,.398,.114,ivory)
  facet(b,[[.716,-.691],[1.323,-.691],[1.235,-.762],[.782,-.762]],.493,pot,WOOD,peach)
  rail(b,[[.719,-.684],[1.333,-.685]],.473,pot,.019,WOOD,peach)
  for(let j=0;j<3;j++)b.bead(.862+.135*j,-.662,.492,.142,.051+.013*j,j%2?pine:moss,INK)
  const trunk=[[.954,-.692],[.993,-.616],[.946,-.547],[1.076,-.478],[1.002,-.388]]
  band(b,trunk.map(([x,y],i)=>[x,y,.045-.008*i]),.487,.032,bark,WOOD,ink,'','x')
  line(b,trunk.map(([x,y],i)=>[x-.02+.003*i,y]),.469,peach,.0055,WOOD)
  for(let i=0;i<4;i++)line(b,[[.971,-.632],[.939+.026*i,-.654],[.866+.065*i,-.669]],.465,bark,.007,WOOD)
  for(let [i,x,y] of [[2,.757,-.52],[3,1.295,-.494],[4,.953,-.372]]){
   let [u,v]=trunk[i]
   rail(b,[[u,v],[(u+x)/2,y-.025],[x,y+.017]],.478,bark,.011,WOOD,gilt)
   tuft(b,x,y+.021,.463,i===4?.102:.123,i)
  }
 },
 steer(h){
  h.rim({rx:.476,ry:.422,r:.047,p:1.051,mode:WOOD,c:bark,bead:peach,grip:pine})
  h.pair(()=>{
   h.spoke([[.028,-.017,.042],[.201,.034,.037],[.344,.019,.041],[.456,.159,.047]],pine,WOOD,peach)
   h.spoke([[.049,-.045,.03],[.205,-.02,.023],[.316,.037,.021],[.446,-.069,.023]],bark,WOOD,sprig)
   hands(h,.338,.073,.243,moss)
  })
  h.medallion({r:.118,trim:peach,c:pine,mode:WOOD,n:5})
 },
 move(id,d,s,o,paint){
  const twig=pivot(id,d,paint,1.016,-.551,.457,(b,z)=>{
   line(b,[[0,0],[.045,-.049],[.134,-.021],[.165,.029]],z,bark,.013,WOOD)
   tuft(b,.167,.033,z-.007,.121,2)
  })
  return (t,dt,a)=>{
   const f=a.skill&&a.focus
   twig.rotation.z=.036*sin(t*3)+.055*a.steer+.092*(f?.count||0)+.24*(f?.glow||0)*sin(t*19)
  }
 }
}
export const craft=[conch,whisk,reel,roots]
