import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 傩面. The brows are carved separately from the eyes. A second touch
// of the technique makes the ochre lids lift above the turquoise pupils.
const mask='#a12629',amber='#f0bc69',pine='#28564c',green='#60c3a1',coal='#291b2b'
export const exorcist={
 draft:c=>({top:-.399,edgeHeight:.16,curve:.024,window:.671,roof:.051,base:mask,deep:coal,material:WOOD,finish:LACQUER,face:pine,rim:amber,lacing:green,dial:5,mirrorCurve:.368,hub:-.905,fuel:[-.692,-.676,.542,.119]}),
 carve(b,o,s){
  s.pair(()=>{
   let panel=[[.286,-.482],[.746,-.524],[1.176,-.361],[1.532,-.268],[1.724,-.263],[1.495,-.592],[1.052,-.754],[.67,-.745]]
   facet(s,panel,.679,mask,WOOD,amber,.008)
   let cheek=[[.697,-.713],[1.026,-.739],[1.328,-.66],[1.567,-.413]]
   rail(s,cheek,.617,coal,.026,WOOD,green)
   line(s,[[.226,-.449],[.709,-.45],[1.085,-.357],[1.611,-.294]],.588,amber,.009)
   for(let j=0;j<4;j++)blade(s,1.19+.073*j,-.658+.033*j,.558,1.109-j*.166,.193+.022*j,.041,j%2?pine:green,JADE,amber,-.463)
   dot(s,1.047,-.539,.557,.109,coal,LACQUER,1.421)
   dot(s,1.047,-.539,.511,.079,amber,JADE,1.16)
   dot(s,1.047,-.539,.463,.055,pine,JADE)
   dot(s,1.037,-.529,.431,.022,green,LIGHT)
   blade(s,.883,-.63,.552,-1.798,.168,.037,'#f6dfaa',CERAMIC,amber,-.613)
   for(let j=0;j<3;j++)lozenge(s,.412+.104*j,-.45,.542,.034,.028,pine,PATINA,amber)
   line(s,[[1.597,.143],[1.471,.436],[1.295,.698],[1.079,.84]],.389,amber,.011)
  })
 },
 steer(h){
  h.rim({rx:.459,ry:.409,r:.045,p:.739,c:pine,mode:WOOD,grip:coal,bead:amber,spans:[[-1.139,.76],[PI-.76,PI+1.139]]})
  h.pair(()=>{
   h.spoke([[.063,.014,.102],[.238,-.041,.059],[.438,.033,.098]],mask,WOOD,green)
   h.line([[.191,.036,.068],[.304,-.053,.084],[.438,.074,.073]],amber,.012,{mode:GILDING})
   knuckle(h,.66,.031,amber,1.23)
   hands(h,.36,.16,.21,amber)
  })
  h.medallion({c:coal,mode:LACQUER,r:.143,shape:.691,n:6,trim:green})
 },
 move(id,dash,shell,o,paint){
  const brows=[-1,1].map(k=>pivot(id,shell,paint,1.051*k,-.481,.412,(b,d)=>{
   b.side=k
   blade(b,-.19,-.062,d,.373,.441,.052,coal,WOOD,amber,-.312)
   blade(b,-.09,.056,d,.231,.386,.022,pine,WOOD,green,.293)
  }))
  return (t,dt,a)=>brows.forEach((p,j)=>{
   const angry=a.skill?min(1,.47+Number(!!a.focus?.fired)*.53):0
   p.position.y=damp(p.position.y,.412*(-.502+.074*angry-.024*abs(a.steer)),13,dt)
   p.rotation.z=.073*a.steer+(2*j-1)*(.035+.143*angry)
  })
 }
}
// 灯影. A small jointed puppet and the open lattice of a lit stage.
const lamp='#ffdb91',rose='#983335',velvet='#492138',indigo='#235c56',shade='#502016'
function stageHouse(b,x,y,w,d){
 const edge=[[x-w,y-.129],[x-w,y+.107],[x-w*.734,y+.163],[x+w*.83,y+.162],[x+w,y+.11],[x+w,y-.127]]
 facet(b,edge,d,lamp,PAPER,shade,.009)
 for(let k of [-1,1]){
  let u=x+k*(w-.028)
  for(let j=0;j<4;j++)lozenge(b,u,y-.081+j*.056,d-.01,.026,.034,indigo,LACQUER,rose)
 }
}
export const puppet={
 draft:c=>({top:-.415,edgeHeight:.038,curve:-.006,material:WOOD,finish:CLOTH,base:rose,deep:velvet,face:indigo,rim:lamp,window:.74,roof:.06,hub:-.878,dial:2,mirrorCurve:.17,steering:{fall:.335,open:1.135,raise:.061},fuel:[.681,-.633,.535,.123]}),
 carve(b,o,s){
  s.pair(k=>{
   rail(s,[[.029,-.478],[.606,-.451],[1.244,-.451],[1.787,-.274]],.596,rose,.028,WOOD,lamp)
   rail(s,[[.355,-.781],[.895,-.79],[1.416,-.721],[1.812,-.629]],.58,indigo,.023,WOOD,lamp)
   stageHouse(s,1.13,-.582,.281,.555)
   for(let j=0;j<4;j++){
    let x=.424+.113*j
    line(s,[[x,-.752],[x,-.489]],.611,rose,.023,WOOD)
    dot(s,x,-.511,.571,.017,lamp)
   }
   if(k===1){
    for(let j=0;j<5;j++)blade(s,1.082,-.691,.518,.662+j*.357,.193+j*.024,.0171,shade,PAPER,rose)
    dot(s,1.229,-.519,.511,.056,rose,LACQUER)
   }else{
    dot(s,1.181,-.501,.499,.057,shade,LACQUER,1.093)
    facet(s,[[1.112,-.545],[1.206,-.538],[1.314,-.694],[1.007,-.678]],.503,shade,WOOD,'')
    blade(s,1.158,-.462,.491,.392,.134,.029,shade,WOOD,rose)
    dot(s,1.157,-.493,.463,.009,lamp,LIGHT)
   }
  })
 },
 steer(h){
  h.rim({rx:.479,ry:.412,r:.037,p:.679,c:indigo,mode:WOOD,grip:velvet,bead:lamp,wrap:10})
  h.pair(()=>{
   h.spoke([[0,.009,.058],[.272,-.016,.069],[.483,.047,.063]],rose,WOOD,lamp)
   for(let j=0;j<4;j++)h.line([[.126+.082*j,-.073,.041],[.159+.08*j,.039,.042],[.183+.082*j,-.069,.046]],lamp,.007,{mode:WOOD})
   hands(h,.314,.128,.165,lamp)
  })
  h.medallion({shape:.318,c:velvet,r:.112,trim:lamp})
 },
 move(id,dash,shell,o,paint){
  let arm=pivot(id,shell,paint,-1.119,-.561,.458,(b,d)=>{
   line(b,[[0,0],[.064,-.034],[.138,.067]],d,shade,.017,WOOD)
   dot(b,.064,-.034,d-.015,.013,rose)
   dot(b,.138,.067,d-.018,.022,shade,WOOD)
   line(b,[[.144,.062],[.208,-.19]],d-.014,shade,.0037,WOOD)
   line(b,[[.125,.044],[.178,.121]],d-.012,indigo,.009,WOOD)
  })
  return (t,dt,a)=>arm.rotation.z=-.156+.229*sin(t*2.719)+.329*a.steer+.212*a.drift
 }
}

// 笙. Unequal lengths, hollow mouths, narrow brass ferrules. Each bank
// has a small jade key that lifts in its own road-speed range.
const flint='#0e3543',celadon='#56a195',mint='#b9edd3',pipe='#d8a358'
export const sheng={
 draft:c=>({open:true,top:-.439,edgeHeight:.117,material:JADE,finish:PATINA,face:celadon,base:flint,rim:pipe,lacing:mint,center:-.017,curve:.019,steering:{fall:.348,open:1.189},dial:3,hub:-.918,fuel:[.659,-.664,.557,.115]}),
 carve(b,o,s){
  s.pair(k=>{
   for(let j=0;j<8;j++){
    let x=.913+.091*j,y=-.447+.116*cos(j*.669+k*.372)+.148*j/7
    let u=x-.049,top=x+.028
    rail(s,[[u,-.722],[top,y]],.659,j%2?celadon:flint,.039,JADE,pipe)
    for(let f of [.152,.748,.827]){
     let x=mix(u,top,f),z=mix(-.722,y,f)
     line(s,[[x-.036,z],[x+.039,z+.007]],.62,pipe,.006)
    }
    dot(s,top,y,.61,.0144,flint,LACQUER,2.327)
    s.arc(top,y,.606,.036,.017,.0048,pipe,PATINA)
   }
   band(s,[[.251,-.671],[.759,-.661],[1.135,-.684],[1.54,-.617],[1.85,-.45]],.578,.081,flint,JADE,celadon,pipe)
   line(s,[[.38,-.747],[1.026,-.774],[1.481,-.727],[1.902,-.551]],.552,mint,.0071,JADE)
   line(s,[[.401,-.466],[.836,-.509],[1.205,-.587],[1.703,-.54]],.543,pipe,.013,PATINA)
  })
  vent(s,-.693,-.62,.502,.162,.074,pipe,GILDING,.733,-.11,4)
 },
 steer(h){
  h.rim({rx:.479,ry:.445,r:.036,c:celadon,mode:JADE,grip:flint,bead:mint,wrap:18})
  h.pair(()=>{
   h.spoke([[0,0,.038],[.261,-.027,.032],[.449,.068,.042]],celadon,JADE,pipe)
   for(let j=0;j<3;j++)h.line([[.091,-.029-j*.022,.044],[.243,-.064-j*.023,.035],[.425,.019-j*.033,.038]],j%2?pipe:flint,.012,{mode:PATINA})
   hands(h,.306,.121,.184,pipe)
  })
  h.medallion({r:.122,c:flint,mode:JADE,trim:pipe,n:12})
 },
 move(id,dash,shell,o,paint){
  const keys=[0,1,2].map(j=>pivot(id,shell,paint,1.063+j*.147,-.673,.487,(b,d)=>{
   lozenge(b,0,0,d,.049,.039,celadon,JADE,pipe)
   dot(b,0,0,d-.024,.014,mint,LIGHT)
  }))
  return (t,dt,a)=>keys.forEach((o,j)=>{
   let n=abs(a.v)*3.6,live=a.skill?(a.focus?.flags||0)&(1<<j):j===(n<160?0:n<220?1:2)
   o.position.y=damp(o.position.y,.487*(-.69+.069*!!live+.012*j),12,dt)
  })
 }
}
// 鼓阵. Radial lacing and leather battings with independent mallets.
const marine='#19314a',ox='#962229',raw='#ecc291',twine='#ffc169'
function drum(b,x,y,d,k=1){
 dot(b,x,y,d,.148*k,ox,LACQUER,1.411)
 dot(b,x,y,d-.047,.118*k,raw,CLOTH,1.381)
 b.arc(x,y,d-.083,.17*k,.124*k,.009,twine,GILDING)
 b.arc(x,y,d-.091,.096*k,.076*k,.005,ox,INK)
 for(let i=0;i<17;i++){
  let a=TAU*i/17
  dot(b,x+.189*k*cos(a),y+.138*k*sin(a),d-.083,.009*k,twine)
 }
 dot(b,x,y,d-.11,.041*k,marine,INK,1.291)
}
export const parade={
 draft:c=>({top:-.408,edgeHeight:.09,curve:.037,material:CORD,finish:CLOTH,base:ox,deep:marine,face:raw,window:.697,rim:twine,roof:.043,dial:1,mirrorCurve:.399,fuel:[-.675,-.67,.544,.119],hub:-.902}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.03,-.579],[.602,-.559],[1.066,-.532],[1.632,-.47],[1.84,-.34]],.655,.146,ox,CLOTH,marine,twine)
   for(let j=0;j<12;j++){
    let x=.291+.111*j,y=-.672+.161*(x-.631)**2
    line(s,[[x,y],[x+.067,y+.211],[x+.125,y]],.604,raw,.007,CORD,{n:6})
    dot(s,x+.068,y+.206,.58,.017,twine)
   }
   rail(s,[[.367,-.742],[.682,-.747],[1.219,-.747],[1.724,-.578]],.572,marine,.032,CORD,twine)
   drum(s,1.151,-.567,.552,1.115)
   rail(s,[[.354,.861],[1.13,.804],[1.475,.543],[1.577,.41]],.387,ox,.011,CORD,twine)
  })
 },
 steer(h){
  h.rim({rx:.466,ry:.446,r:.053,c:ox,mode:LACQUER,bead:twine,grip:marine})
  h.pair(()=>{
   h.spoke([[0,0,.092],[.247,-.043,.068],[.471,.033,.088]],marine,WOOD,raw)
   for(let j=0;j<5;j++)knuckle(h,.746+j*.171,.014,twine)
   h.line([[.143,.018,.057],[.219,-.063,.047],[.289,.013,.041],[.362,-.043,.043],[.416,.075,.052]],raw,.008,{mode:CORD})
   hands(h,.369,.134,.173,twine)
  })
  h.medallion({c:ox,r:.143,n:16,mode:CLOTH,trim:raw})
 },
 move(id,dash,shell,o,paint){
  let sticks=[-1,1].map(k=>pivot(id,shell,paint,1.418*k,-.727,.427,(b,d)=>{
   b.side=k
   line(b,[[0,0],[-.188,.246]],d,twine,.012,WOOD)
   dot(b,-.182,.242,d-.016,.038,ox,CLOTH)
   line(b,[[-.169,.21],[-.116,.217],[-.065,.17]],d-.026,ox,.014,CLOTH)
  }))
  return (t,dt,a)=>sticks.forEach((o,i)=>{
   let f=a.skill&&a.focus?.glow||0,h=(a.focus?.count||0)%2
   o.rotation.z=(i?1:-1)*(.076*sin(4.761*t+PI*i)+.53*(h===i?f/.59:0))
  })
 }
}

// 戏衣. Stacked cuffs continue past the pillar. Two clouds of pale
// silk turn outward into the countersteer and overlap on the return.
const snow='#fff4de',peony='#d56689',inkpurple='#403960',perilla='#9980b4'
export const sleeves={
 draft:c=>({top:-.42,edgeHeight:.091,base:inkpurple,deep:'#292844',material:CLOTH,finish:PAPER,face:perilla,rim:snow,window:.79,curve:.063,mirrorCurve:.854,dial:0,hub:-.915,center:-.028,fuel:[.74,-.645,.538,.119]}),
 carve(b,o,s){
  s.pair(k=>{
   for(let i=0;i<3;i++){
    let y=-.471-i*.087
    let p=[[-.12,y-.237,.046],[.394,y-.058,.084],[.781,y+.037,.069],[1.147,y-.012,.047],[1.543,y+.036,.082],[1.839,y+.213,.099]]
    band(s,p,.718-.041*i+k*.003,.065,i===0?snow:i===1?peony:perilla,CLOTH,inkpurple,i===0?perilla:snow)
   }
   line(s,[[.31,-.788],[.883,-.779],[1.337,-.725],[1.742,-.49]],.54,snow,.0082,CLOTH)
   let x=1.067+k*.123
   for(let j=0;j<7;j++)blade(s,x,-.561,.52,TAU*j/7,.106,.031,j%2?peony:snow,CLOTH,'',.263,perilla)
   dot(s,x,-.561,.492,.027,'#ebbb62')
   for(let j=0;j<6;j++)blade(s,x+.07+.051*j,-.527-.014*j,.526,j%2?.51:-.716,.086,.018,j%3?snow:peony,CLOTH,'')
  })
 },
 steer(h){
  h.rim({rx:.483,ry:.426,c:snow,r:.035,mode:CLOTH,bead:peony,grip:inkpurple,wrap:12})
  h.pair(()=>{
   h.spoke([[0,.04,.034],[.168,-.029,.054],[.304,-.042,.034],[.481,.104,.063]],perilla,CLOTH,snow)
   h.spoke([[0,-.03,.029],[.238,.021,.028],[.347,.019,.024],[.453,-.023,.043]],snow,CLOTH,peony)
   knuckle(h,.952,.017,peony);hands(h,.35,.139,.227,snow)
  })
  h.medallion({r:.116,c:inkpurple,mode:CLOTH,n:7,trim:peony})
 },
 move(id,dash,shell,o,paint){
  let cuffs=[1,-1].map(k=>pivot(id,shell,paint,1.616*k,-.468,.498,(b,d)=>{
   b.side=k
   band(b,[[0,0,.052],[-.118,-.076,.04],[-.226,-.026,.046],[-.272,.091,.03],[-.187,.144,.028],[-.132,.119,.009]],d,.03,snow,CLOTH,perilla,peony)
  }))
  return (t,dt,a)=>cuffs.forEach((p,i)=>{
   let k=i?-1:1
   p.rotation.z=damp(p.rotation.z,k*.053*sin(3.09*t)+.19*a.steer+.739*clamp(a.drift)*a.slideDir,7,dt)
  })
 }
}
// 螺钿. A branching mother-of-pearl spray, five moving iridescent chips.
const midnight='#131a2c',agate='#97dfcd',mother=['#f0b8bc','#d9f3d7','#9cdae9','#ead9a3','#b7abdf']
export const nacre={
 draft:c=>({top:-.391,flare:.026,curve:.011,window:.714,material:LACQUER,finish:IRIS,base:'#22314b',deep:midnight,rim:agate,lacing:mother[0],edgeHeight:.163,dial:4,center:.012,mirrorCurve:.624,steering:{open:1.18,raise:.098,fall:.312},fuel:[-.639,-.654,.55,.124]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.291,-.508],[.653,-.434],[1.131,-.397],[1.755,-.243],[1.784,-.568],[1.16,-.724],[.566,-.797],[.239,-.694]],.675,midnight,LACQUER,mother[1],.005)
   for(let i=0;i<5;i++){
    let x=.936+.144*i,y=-.636+.059*(i%2)+.012*i*i
    let t=.569*i+k*.771
    for(let j=0;j<5;j++)blade(s,x,y,.589-.004*i,t+j*1.254,.082,.024,mother[(j+i)%5],IRIS,'',.43)
    dot(s,x,y,.548,.013,mother[i],LIGHT)
    line(s,[[x,y],[x-.052,y-.019],[x-.114,y-.107]],.554,agate,.0045,JADE)
   }
   for(let i=0;i<17;i++){
    let x=.391+.067*i,y=-.431+.043*cos(i*.219)+.023*(i/14)**4
    lozenge(s,x,y,.541,.024,.012,mother[i%5],IRIS,'')
   }
   for(let j=0;j<3;j++)line(s,[[.207,-.756-j*.014],[.81,-.751-j*.018],[1.32,-.69-j*.021],[1.79,-.491-j*.037]],.536,mother[j],.0046)
  })
 },
 steer(h){
  h.rim({rx:.472,ry:.434,r:.041,c:midnight,mode:LACQUER,grip:'#385a73',bead:agate})
  h.pair(()=>{
   h.spoke([[.041,.039,.069],[.221,-.037,.047],[.46,.016,.062]],midnight,LACQUER,agate)
   for(let j=0;j<5;j++){
    knuckle(h,.731+.162*j,.011,mother[j],1.6,IRIS)
    h.oval([.166+.047*j,-.027+.009*(j%2),.058],[.021,.012,.006],mother[j],{mode:IRIS,n:8,m:4})
   }
   hands(h,.324,.161,.18,mother[0])
  })
  h.medallion({r:.121,c:midnight,n:12,trim:mother[2],mode:IRIS})
 },
 move(id,dash,shell,o,paint){
  const chips=mother.map((c,i)=>pivot(id,shell,paint,.987+.133*i,-.573,.494,(b,d)=>{
   blade(b,0,0,d,1.362,.119,.014,c,IRIS,'')
   dot(b,0,0,d-.011,.012,c,LIGHT)
  }))
  return (t,dt,a)=>chips.forEach((q,i)=>{
   const awake=a.skill&&(a.focus?.flags||0)&(1<<i)
   q.scale.y=damp(q.scale.y,awake?1:.51+.17*sin(t+i*1.345),7,dt)
   q.rotation.z=.52*cos(t*1.71+i)+.23*a.steer
  })
 }
}

// 甬钟. Four struck pitches, four graduated bells with a projecting
// spine and two rows of small bosses on either side of the centre panel.
const brass='#ca9045',patina='#227265',bronze='#174441',oak='#703624'
function zhong(b,d,w){
 const pt=([x,y])=>[x*w,y*w]
 facet(b,[[-.043,-.024],[.043,-.024],[.056,-.058],[.083,-.194],[0,-.174],[-.083,-.194],[-.056,-.058]].map(pt),d,patina,PATINA,brass)
 rail(b,[[0,0],[0,-.15*w]],d-.01,bronze,.016,WOOD,brass)
 line(b,[[-.071*w,-.157*w],[0,-.136*w],[.071*w,-.157*w]],d-.021,brass,.008)
 for(let k of [-1,1])for(let j=0;j<3;j++)dot(b,k*.036*w,(-.053-j*.032)*w,d-.013,.009*w,brass)
}
export const chime={
 draft:c=>({top:-.424,edgeHeight:.073,curve:.049,flare:.027,window:.656,roof:.061,base:oak,deep:'#1b2731',material:WOOD,finish:PATINA,rim:brass,lacing:'#f6cd89',face:patina,mirrorCurve:.19,dial:2,fuel:[-.697,-.646,.514,.117]}),
 carve(b,o,s){
  s.pair(()=>{
   rail(s,[[.226,-.417],[.704,-.414],[1.243,-.414],[1.689,-.365]],.604,oak,.029,WOOD,brass)
   rail(s,[[.412,-.77],[1.185,-.746],[1.633,-.677]],.591,patina,.032,PATINA,brass)
   for(let x of [.871,1.589]){
    rail(s,[[x,-.731],[x,-.359]],.589,oak,.02,WOOD,brass)
    dot(s,x,-.371,.563,.027,brass)
   }
   for(let j=0;j<8;j++){
    let x=.938+.085*j
    line(s,[[x,-.719],[x+.033,-.683],[x+.071,-.719]],.556,brass,.006,PATINA)
   }
  })
 },
 steer(h){
  h.rim({rx:.483,ry:.412,r:.047,p:.537,c:patina,grip:bronze,bead:brass,mode:PATINA})
  h.pair(()=>{
   h.spoke([[.038,.029,.064],[.223,.014,.061],[.314,.048,.037],[.492,.04,.053]],oak,WOOD,brass)
   h.line([[.042,-.048,.049],[.268,-.081,.039],[.452,-.021,.049]],brass,.019,{mode:PATINA})
   for(let j=0;j<4;j++)h.oval([.183+.063*j,.01,.046],[.017,.014,.022],brass,{mode:GILDING,m:5,n:8})
   hands(h,.358,.151,.172,brass)
  })
  h.medallion({shape:.523,c:bronze,r:.13,n:4,trim:brass,mode:PATINA})
 },
 move(id,dash,shell,o,paint){
  let bells=[0,1,2,3].map(j=>pivot(id,shell,paint,.964+j*.166,-.443+j*.006,.513,(b,d)=>zhong(b,d,1.215-j*.112)))
  let steps=pivot(id,shell,paint,-1.241,-.428,.533,(b,d)=>{
   for(let k=0;k<3;k++){
    let x=k*.185-.198
    line(b,[[x,0],[x,-.076]],d,brass,.006)
    facet(b,[[x-.106,-.156],[x,-.047],[x+.074,-.092],[x+.046,-.144],[x,-.116],[x-.075,-.199]],d-.014,k===1?patina:'#75aa8b',JADE,brass)
   }
  })
  return (t,dt,a)=>{
   let glow=a.focus?.glow||0
   steps.rotation.z=.031*sin(2*t)-.057*a.steer
   bells.forEach((b,i)=>{
    let beat=a.skill&&a.focus?.count===i+1?glow:0
    b.rotation.z=-.159*a.steer+.04*cos(t*3.7+i)+.472*beat*sin(29.2*beat)
   })
  }
 }
}
// 博山炉. Little apertures under a layered mountain lid. The threads
// expand above it, then fold down into the metal when boost starts.
const smoke='#93cfc1',verdigris='#49706a',ash='#1b3136',copper='#ca7d47'
export const censer={
 draft:c=>({top:-.405,edgeHeight:.127,window:.733,material:PATINA,finish:LACQUER,base:ash,face:verdigris,rim:copper,lacing:'#e8c17c',roof:.014,curve:.023,dial:0,mirrorCurve:.44,hub:-.908,steering:{fall:.352,open:1.202,raise:.103},fuel:[-.692,-.657,.549,.128]}),
 carve(b,o,s){
  s.pair(()=>{
   let q=[[.338,-.619],[.972,-.619],[1.349,-.587],[1.812,-.382]]
   band(s,q,.666,.123,verdigris,PATINA,ash,copper)
   for(let j=0;j<13;j++){
    let x=.411+j*.101,y=-.647+.132*(x-.7)**2
    dot(s,x,y,.612,.021,ash,INK,.79)
    s.arc(x,y,.59,.023,.029,.0036,copper,PATINA)
   }
   rail(s,[[.411,-.741],[1.016,-.73],[1.431,-.695],[1.879,-.536]],.582,ash,.021,WOOD,copper)
   for(let j=0;j<6;j++){
    let x=.917+.123*j,y=-.563+.068*(x-.71)
    facet(s,[[x-.114,y],[x-.047,y+.105],[x+.014,y+.157+.039*sin(j*1.737)],[x+.071,y+.061],[x+.115,y]],.586-.008*j,j%2?verdigris:ash,PATINA,j%3?copper:smoke)
    blade(s,x-.038,y+.017,.504,1.076,.093,.014,smoke,JADE,'')
   }
  })
  dot(s,1.211,-.582,.476,.08,ash,PATINA,2.69)
  s.arc(1.211,-.561,.443,.221,.057,.012,copper,PATINA,PI,TAU)
 },
 steer(h){
  h.rim({rx:.483,ry:.413,r:.039,p:.889,c:verdigris,mode:PATINA,bead:copper,grip:ash,wrap:11})
  h.pair(()=>{
   h.spoke([[0,-.021,.042],[.149,.042,.061],[.337,-.031,.059],[.468,.046,.06]],verdigris,PATINA,copper)
   h.line([[.108,.067,.04],[.223,.004,.054],[.317,.052,.039],[.463,.052,.037]],smoke,.009,{mode:JADE})
   hands(h,.293,.105,.173,copper)
  })
  h.medallion({c:ash,r:.128,mode:PATINA,n:7,trim:copper})
 },
 move(id,dash,shell,o,paint){
  let wisps=[0,1,2].map(j=>pivot(id,shell,paint,1.16+.058*j,-.509,.429,(b,d)=>{
   let k=j===1?1:-1
   band(b,[[0,0,.005],[.047*k,.074,.012],[-.024*k,.144,.016],[.081*k,.226,.003],[.127*k,.219,.001]],d,.01,j%2?smoke:'#e1d6aa',INK,verdigris,'','x')
  }))
  return (t,dt,a)=>wisps.forEach((p,i)=>{
   let charge=a.skill&&!a.focus?.fired?a.focus?.charge||0:0
   p.rotation.z=.169*cos(t*3+i)-.223*a.steer
   p.scale.y=damp(p.scale.y,.342+.623*charge+.12*sin(3*t+i),7,dt)
  })
 }
}
