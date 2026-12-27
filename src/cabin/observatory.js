import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 浑天仪. The brass scale is fixed to the fascia. The three graduated
// orbits are separately mounted, the smaller two precess against the sky.
const bronze='#cc9951',azure='#9edee7',night='#172344',blue='#2c5582'
export const sphere={
 draft:c=>({center:-.039,top:-.416,curve:.053,window:.767,material:PATINA,finish:LACQUER,
  dial:0,mirrorCurve:.67,hub:-.893,fuel:[-.731,-.645,.547,.128],needle:azure,rim:bronze,lacing:'#74b4bb'}),
 carve(b,o,s){
  s.pair(k=>{
   s.strip([[[0,-.82,.82],[.594,-.827,.733],[1.24,-.763,.673],[1.84,-.57,.583]],[[0,-.497,.891],[.546,-.508,.831],[1.294,-.365,.712],[1.852,-.237,.612]]],night,LACQUER,{shade:blue,raise:.051})
   for(let j=0;j<3;j++)line(s,[[.22,-.52-j*.019],[.774,-.487-j*.025],[1.225,-.411-j*.056],[1.891,-.13-j*.094]],.575,j?blue:bronze,j===0?.009:.005)
   for(let i=0;i<27;i++){
    let x=.473+i*.048,y=-.485+.196*(x-.61)**2
    line(s,[[x,y],[x+.006,y-(i%4===0?.043:.019)]],.57,i%4===0?bronze:azure,.0038,GILDING,{n:2})
   }
   if(k===1)return
   let stars=[[.994,-.632],[1.055,-.701],[1.163,-.651],[1.157,-.561],[1.273,-.493],[1.409,-.541],[1.542,-.462]]
   line(s,stars,.532,bronze,.0031)
   stars.forEach(([x,y],i)=>dot(s,x,y,.517,.011+i*.0019,i===4?bronze:azure,LIGHT))
   for(let j=0;j<34;j++)dot(s,.902+s.r()*.708,-.483-s.r()*.263,.52,.004+s.r()*.004,j%3===0?bronze:azure,LIGHT)
   line(s,[[.304,-.768],[.801,-.81],[1.427,-.735],[1.86,-.518]],.541,bronze,.0071)
  })
  s.arc(1.13,-.577,.559,.239,.217,.015,bronze,PATINA,-PI,.094)
  dot(s,1.13,-.577,.543,.067,blue,JADE)
  dot(s,1.11,-.567,.525,.037,azure,IRIS)
  for(let k of [-1,1])s.bezier([[1.12+.204*k,-.502,.56],[1.13+k*.244,-.654,.56],[1.156+.216*k,-.77,.56]],bronze,.011,PATINA)
  b.arc(-.039,-.665,.695,.404,.245,.013,'#71929f',PATINA,.26,PI-.26)
 },
 steer(h){
  h.rim({rx:.459,ry:.447,top:.443,r:.034,c:bronze,mode:PATINA,grip:night,bead:'#f7da92',wrap:13})
  h.pair(()=>{
   h.spoke([[.015,.001,.082],[.182,-.045,.05],[.324,-.014,.032],[.467,.061,.047]],blue,PATINA,bronze)
   h.line([[.081,.039,.034],[.223,.016,.052],[.379,.024,.049],[.438,.123,.037]],azure,.008,{mode:JADE})
   for(let j=0;j<4;j++)knuckle(h,.831+j*.177,j===1?.019:.01,j===1?azure:bronze)
   hands(h)
  })
  h.medallion({r:.119,c:night,mode:JADE,n:0,trim:bronze})
 },
 move(id,dash,shell,o,mat){
  let rings=[0,1,2].map(i=>pivot(id,shell,mat,1.13,-.577,.496,(b,d)=>spin(b,d+i*.006,.219-.027*i,.128-.036*i,[bronze,azure,'#93aecc'][i],i*1.021,.008-i*.001,3+i)))
  return (t,dt,a,level,heading)=>{
   for(let [i,p] of rings.entries()){
    p.rotation.z=(i%2?1:-1)*(.07*t+(a.travel||0)*(.0017+.00084*i)+.26*level)
    p.scale.y=.917+.073*sin(t*.8+i*.7)
   }
  }
 }
}

// 斗拱. Orthogonal tongues and angled struts support a double eave.
// The outer battens rise with each tier of protection.
const red='#9e3929',juniper='#206b61',beam='#551e21',leaf='#f2d390'
function bracket(b,x,y,d,w,c){
 for(let j=0;j<3;j++){
  let a=(.051+j*.028)*w,h=y+.038*j*w
  facet(b,[[x-a*.83,h],[x+a*.83,h],[x+a,h+.039*w],[x-a,h+.039*w]],d-j*.012,j%2?juniper:c,WOOD,leaf,.0032)
 }
}
export const rafters={
 draft:c=>({center:-.041,material:WOOD,finish:LACQUER,dial:2,needle:'#a2ead8',base:beam,deep:'#301426',face:juniper,lacing:leaf,rim:'#d6a95f',
  mirrorCurve:.19,roof:.056,steering:{fall:.281,open:1.181,raise:.104},window:.734,edgeHeight:.157,curve:.04,top:-.398,hub:-.895,fuel:[.589,-.637,.567,.123]}),
 carve(b,o,s){
  s.pair(()=>{
   let r=[[.061,-.509],[.764,-.516],[1.216,-.515],[1.579,-.472],[1.814,-.366]]
   band(s,r,.709,.093,red,WOOD,beam,leaf)
   facet(s,[[.25,-.74],[1.55,-.739],[1.8,-.6],[1.484,-.574],[.234,-.592]],.684,beam,LACQUER,leaf)
   rail(s,[[.384,-.741],[.876,-.751],[1.41,-.738],[1.807,-.611]],.572,juniper,.038,LACQUER,leaf)
   for(let j=0;j<5;j++){
    let x=.813+j*.169,y=-.72+.087*(x-.81)**2
    bracket(s,x,y,.612,1,j%2?red:beam)
    if(j%2===0)lozenge(s,x,y+.042,.575,.017,.021,leaf,GILDING,'')
   }
   for(let j=0;j<13;j++){
    let x=.261+j*.099,y=-.419+.161*(x-.672)**2
    line(s,[[x,y],[x+.024,y-.123]],.566,j%2?juniper:'#1e544f',.028,CERAMIC,{m:6,n:3})
    dot(s,x+.024,y-.127,.551,.019,leaf,GILDING)
   }
   rail(s,[[.203,-.401],[.646,-.394],[1.043,-.363],[1.422,-.301],[1.82,-.129]],.558,juniper,.014,CERAMIC,leaf)
   line(s,[[.105,-.827],[.778,-.821],[1.386,-.782],[1.811,-.65]],.561,red,.019,WOOD)
   line(s,[[.186,.892],[.88,.875],[1.28,.824],[1.631,.667]],.369,'#d4572f',.014,WOOD)
  })
 },
 steer(h){
  h.rim({rx:.475,ry:.408,p:.61,top:.405,r:.043,c:juniper,mode:WOOD,grip:beam,bead:leaf})
  h.pair(()=>{
    h.spoke([[.022,.043,.058],[.282,.042,.033],[.469,.101,.059]],red,WOOD,leaf)
    h.spoke([[.052,-.037,.039],[.274,-.081,.024],[.413,.024,.019]],juniper,LACQUER,leaf)
    for(let j=0;j<3;j++)h.line([[.181+.056*j,-.066,.049],[.18+.056*j,.064,.059]],leaf,.008,{mode:GILDING})
    hands(h,.322,.132,.19,leaf)
  })
  h.medallion({shape:.3,r:.112,c:beam,mode:WOOD,trim:leaf})
 },
 move(id,dash,shell,o,mat){
  let parts=[0,1,2].map(j=>pivot(id,shell,mat,0,-.582,.532,(b,d)=>{
   b.pair(()=>{
    let x=.855+.279*j
    rail(b,[[x-.15,.012],[x,.021],[x+.141,.046]],d,red,.022,WOOD,leaf)
    line(b,[[x-.116,.033],[x,.042],[x+.144,.094]],d-.002,leaf,.006,GILDING)
   })
  }))
  return (t,dt,a)=>parts.forEach((p,j)=>{p.position.y=damp(p.position.y,.532*(-.582+(a.skill&&a.focus?.count>j?.042:0)+.033*j),8,dt)})
 }
}


// 蓑衣. Bevels interlock like strands in a reed cape. At rest the
// leading edge curls over a bamboo frame. Two tassels breathe on lift-off.
const reed='#ba8e4d',straw='#e3c279',flax='#85633a',moss='#344239'
export const sedge={
 draft:c=>({open:true,material:CORD,finish:WOOD,dial:3,base:'#615338',face:moss,needle:'#baf4cd',lacing:'#bba764',rim:straw,
   curve:-.021,top:-.366,flare:.029,edgeHeight:.026,hub:-.907,mirrorCurve:1,fuel:[.714,-.655,.531,.128]}),
 carve(b,o,s){
  s.pair(()=>{
   let sweep=[[.135,-.528],[.596,-.464],[1.126,-.447],[1.493,-.333],[1.836,-.261]]
   band(s,sweep,.742,.126,flax,WOOD,moss,straw)
   for(let j=0;j<36;j++){
    let u=j/35,x=.29+j*.039,y=-.428+.15*u**3
    let len=.32+s.r()*.085
    let off=-1.17+.426*u
    let z=.665-j*.0023
    const grass=[reed,'#877044','#877e52','#d7af68','#a68747']
    blade(s,x,y,z,off,len,.049+.016*s.r(),grass[(j*3)%5],CORD,j%3===1?straw:moss,.72,flax)
   }
   let loop=[[.322,-.542],[.536,-.537],[1.038,-.529],[1.346,-.501],[1.584,-.424],[1.835,-.302]]
   rail(s,loop,.548,moss,.036,CORD,straw)
   for(let i=0;i<18;i++){
    let x=.344+i*.074,y=-.542+.088*(x-.58)**3
    line(s,[[x,y+.047],[x+.035,y-.027]],.52,straw,.008,CORD,{n:3})
    line(s,[[x+.042,y+.038],[x+.084,y-.023]],.52,'#80b3a0',.0041,JADE,{n:3})
   }
   line(s,[[.246,-.771],[.782,-.763],[1.14,-.812],[1.663,-.719]],.556,straw,.007,WOOD)
  })
  b.arc(-.691,-.654,.546,.084,.08,.014,reed,WOOD)
  dot(b,-.691,-.654,.52,.063,'#6ab896',JADE)
 },
 steer(h){
  h.rim({rx:.449,ry:.432,p:.807,top:.427,r:.048,c:flax,mode:CORD,grip:moss,wrap:31,bead:straw})
  h.pair(()=>{
   for(let i=0;i<3;i++){
    let a=.027*i
    h.line([[.06,-.016-a,.006],[.214,-.037-a,.027],[.327,.024-a,.034],[.449,.044-a,.011]],i===1?moss:reed,.021,{mode:CORD,n:24})
   }
   for(let j=0;j<3;j++)h.line([[.386+.017*j,.059,.046],[.399+.017*j,-.049,.064]],straw,.008,{mode:CORD})
   knuckle(h,.687,.017,'#76bc99',1.7)
  })
  h.medallion({shape:.83,r:.123,c:moss,mode:WOOD,trim:straw,n:9})
 },
 move(id,dash,shell,o,paint){
  let ends=[0,1].map(j=>pivot(id,shell,paint,1.147+j*.067,-.52,.49,(b,d)=>{
    for(let k=-2;k<=2;k++)blade(b,k*.01,0,d,-1.61+k*.117,.292-.016*k*k,.013,k===0?'#9fddbd':straw,CORD,null,.28,flax)
    dot(b,0,0,d-.008,.033,moss,JADE)
    dot(b,0,-.031,d-.014,.026,straw,CORD)
  }))
  return (t,dt,a,l)=>ends.forEach((p,j)=>{
   let v=clamp(a.v/80)
   p.rotation.z=damp(p.rotation.z,.28+.26*j+sin(t*5+j)*(.021+.127*v)-a.steer*.18+(a.focus?.heave||0)*l,10,dt)
  })
 }
}

// 虎符. The inlaid characters face the window. Two cast bronze halves
// also move along a small track over the steering boss and click shut.
const teal='#286056',soot='#14292c',coin='#ffc669',black='#12252a'
function tiger(b,x,y,d,k=1){
 let mark=(ps,col,w=.005)=>line(b,ps.map(([u,v])=>[x+u*k,y+v*k]),d-.018,col,w*k,PATINA)
 const head=[[0,.07],[.062,.066],[.151,.111],[.173,.084],[.157,.05],[.206,.019],[.234,-.044],[.174,-.06],[.152,-.097],[.076,-.094],[.047,-.058],[0,-.058]]
 facet(b,head.map(([u,v])=>[x+k*u,y+k*v]),d,teal,PATINA,coin,.006)
 mark([[.026,.039],[.063,.043],[.088,-.004],[.14,-.017],[.164,.002]],coin,.007)
 mark([[.061,.064],[.095,.04],[.114,.022]],coin,.006)
 mark([[.154,-.051],[.112,-.064],[.051,-.018],[.017,-.024]],coin,.006)
 dot(b,x+.173*k,y-.006*k,d-.024,.013*k,coin,LIGHT,1.5)
}
export const tally={
 draft:c=>({center:0,top:-.377,material:PATINA,finish:PATINA,rim:'#c78c48',lacing:coin,
  deep:black,face:'#4b8170',base:teal,needle:coin,window:.688,roof:.061,dial:5,fuel:[.664,-.658,.555,.127],hub:-.896}),
 carve(b,o,s){
  s.pair(()=>{
   facet(s,[[.12,-.466],[.553,-.436],[1.194,-.378],[1.763,-.268],[1.903,-.628],[.963,-.817],[.675,-.789],[.267,-.82]],.654,soot,PATINA,coin,.0081)
   let p=[[.361,-.447],[.666,-.454],[1.195,-.416],[1.611,-.329],[1.752,-.287]]
   line(s,p,.613,coin,.009)
   line(s,[[.317,-.752],[.889,-.74],[1.412,-.706],[1.626,-.575]],.598,coin,.011)
   // Hooked inlays and glints on the bronze flanks.
   tiger(s,.941,-.573,.564,1.382)
   rail(s,[[.811,-.463],[.813,-.639],[.912,-.703],[.971,-.67]],.548,teal,.027,PATINA,coin)
   for(let j=0;j<3;j++){
    let x=1.268+.154*j,y=-.665+j*.049
    line(s,[[x,y],[x+.043,y+.109],[x+.115,y+.149],[x+.091,y+.218]],.55,coin,.008)
    line(s,[[x+.048,y],[x+.076,y+.077],[x+.135,y+.117]],.55,teal,.014,PATINA)
   }
   for(let j=0;j<5;j++)dot(s,.548+.199*j,-.396+.018*j,.539,.009,coin)
  })
  rail(b,[[-.385,-.416],[0,-.404],[.385,-.416]],.556,black,.034,LACQUER,coin)
 },
 steer(h){
  h.rim({rx:.45,ry:.39,r:.058,c:soot,bead:coin,mode:PATINA,p:.645,grip:black,spans:[[-.91,.667],[PI-.667,PI+.91]]})
  h.pair(()=>{
   h.spoke([[0,0,.075],[.17,-.034,.109],[.314,.027,.073],[.458,.057,.096]],teal,PATINA,coin)
   h.line([[.119,-.004,.081],[.207,-.057,.094],[.326,.014,.073],[.425,.156,.066]],coin,.012,{mode:GILDING})
   h.line([[.204,-.126,.048],[.319,-.087,.047],[.409,-.147,.04]],coin,.009,{mode:GILDING})
   knuckle(h,.543,.017,coin)
   hands(h,.357,.167,.204)
  })
  h.medallion({c:soot,r:.136,shape:.42,mode:PATINA,n:4,trim:coin})
 },
 move(id,dash,shell,o,paint){
  let halves=[1,-1].map(k=>pivot(id,dash,paint,k*.155,-.415,.503,(b,d)=>{b.side=k;tiger(b,-.109,0,d,.52)}))
  return (t,dt,a)=>{
   let time=a.skill?a.focus?.age||0:0,lock=smooth(time,.36,1.119)*(1-smooth(time,2.23,3.6))
   halves[0].position.x=.503*mix(.201,.109,lock);halves[1].position.x=-halves[0].position.x
  }
 }
}
