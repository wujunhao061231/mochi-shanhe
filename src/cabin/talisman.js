import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 金陵折扇 — the spines share a pivot and alternate light and dark
// paper along every crease. The upper leaves open on a held turn.
const wisteria='#625071',plum='#3c253b',lilac='#baa1b9',sandal='#976039',rice='#f8ebd0',rouge='#ba433c'
function fanWing(b,r,root,k,d){
 const [x,y]=root
 const at=(a,m)=>[x+m*r*sin(a),y+m*r*cos(a)]
 const angle=i=>k*(-1.145+2.29*i/14)
 for(let i=0;i<14;i++){
  let l=angle(i),h=angle(i+1),v=(l+h)/2
  let leaf=[at(l,.37),at(l,1),at(v,1.014),at(h,1),at(h,.37)]
  b.fill(leaf,d,i%2?'#ddbeaf':rice,PAPER)
  let p=at(l,1)
  line(b,[[x,y],p],d-.007,i%2?lilac:sandal,.0045,WOOD)
  for(let j of [.478,.92])line(b,[at(l,j),at(h,j)],d-.008,wisteria,j>.6?.0031:.007)
  if((i+1)%3===0){
   let [x,y]=at(v,.764)
   dot(b,x,y,d-.009,.014,rouge,LACQUER)
   for(let k=0;k<4;k++)blade(b,x,y,d-.011,PI*.5*k+.73,.036,.011,k%2?rouge:plum,INK,'')
  }
 }
 for(let j of [-1,1])rail(b,[[x,y],at(j*1.157,1.022)],d-.014,sandal,.014,WOOD,rice)
 dot(b,x,y,d-.032,.032,rouge,LACQUER)
 dot(b,x,y,d-.055,.016)
}
export const fan={
 draft:c=>({top:-.415,curve:.083,edgeHeight:.066,face:lilac,deep:plum,lacing:rice,material:WOOD,finish:PAPER,window:.793,center:-.047,dial:1,fuel:[-.663,-.631,.535,.12],rim:'#edbd87',mirrorCurve:.493,hub:-.901,steering:{fall:.328,open:1.195,raise:.095}}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.122,-.552],[.674,-.531],[1.052,-.514],[1.452,-.434],[1.799,-.237]],.694,.113,wisteria,CLOTH,plum,lilac)
   rail(s,[[.198,-.738],[.816,-.746],[1.372,-.638],[1.769,-.44]],.558,sandal,.034,WOOD,rice)
   for(let j=0;j<7;j++){
    let x=.312+j*.161
    line(s,[[x,-.693],[x+.127,-.443+.047*j*.32]],.586,plum,.013,WOOD)
    dot(s,x,-.693,.563,.009,rice,JADE)
   }
   rail(s,[[.076,-.488],[.871,-.481],[1.372,-.389],[1.82,-.168]],.574,rouge,.012,CORD,rice)
   line(s,[[1.751,-.29],[1.637,.151],[1.459,.555],[1.239,.841]],.445,sandal,.016,WOOD)
  })
  fanWing(s,.295,[-1.156,-.722],.959,.519)
 },
 steer(h){
  h.rim({rx:.462,ry:.432,p:.93,r:.032,c:rice,mode:PAPER,grip:wisteria,bead:rouge,wrap:21})
  h.pair(()=>{
   for(let j=0;j<4;j++){
    h.spoke([[0,-.029,.017],[.239,-.046+j*.042,.014],[.439,-.046+j*.064,.014]],j%2?rice:sandal,WOOD,plum)
   }
   knuckle(h,1.21,.018,rouge,1.4)
   hands(h,.328,.174,.143,rouge)
  })
  h.medallion({r:.116,c:rouge,mode:LACQUER,n:10,trim:rice})
 },
 move(id,dash,shell,o,paint){
  let leaf=pivot(id,shell,paint,1.039,-.736,.503,(b,d)=>fanWing(b,.384,[0,0],1,d))
  return (t,dt,a)=>{
   let load=a.skill?a.focus?.charge||0:.14
   leaf.scale.x=damp(leaf.scale.x,.764+.237*load,9,dt)
   leaf.rotation.z=damp(leaf.rotation.z,-a.steer*.133+.034*sin(t*1.42),7,dt)
  }
 }
}
// 端砚 — a raised stone lip around a shallow elliptical ink lake.
// Its rings rise while the car stores spent boost.
const stone='#493e56',sand='#bda3aa',dark='#151929',vein='#83bdaf',mauve='#76647f'
export const slate={
 draft:c=>({top:-.366,edgeHeight:.096,flare:.019,material:INK,finish:JADE,lacing:vein,base:stone,face:mauve,roof:.075,window:.72,hub:-.924,center:0,dial:5,rim:sand,fuel:[-.611,-.631,.546,.138]}),
 carve(b,o,s){
  s.pair(()=>{
   facet(s,[[.164,-.467],[.527,-.411],[1.27,-.371],[1.857,-.192],[1.879,-.687],[1.362,-.792],[.455,-.784],[.164,-.756]],.671,stone,INK,sand,.0074)
   for(let j=0;j<6;j++){
    let y=-.444-j*.06
    line(s,[[.471,y],[.83,y-.026],[1.258,y+.073*sin(j*.71)],[1.694,y+.134]],.621,j%3?mauve:sand,j%3?.007:.0034,INK)
   }
   rail(s,[[.372,-.788],[.978,-.791],[1.354,-.767],[1.76,-.669]],.571,dark,.029,INK,sand)
  })
  for(let [x,y,k] of [[-1.008,-.608,1],[-1.317,-.536,.69],[-1.211,-.651,.446],[-1.472,-.472,.317]]){
   dot(s,x,y,.557,.113*k,mauve,INK,1.546)
   s.arc(x,y,.496,.141*k,.096*k,.008,vein,JADE)
   dot(s,x,y,.483,.058*k,stone,JADE,1.41)
   dot(s,x+.024,y+.009,.452,.021*k,vein,JADE)
  }
  dot(s,.973,-.587,.574,.156,dark,LACQUER,2.567)
  s.arc(.973,-.587,.531,.426,.162,.022,mauve,INK,0,TAU,.639)
  s.arc(.973,-.587,.515,.423,.164,.0052,vein,JADE,0,TAU,.639)
  line(s,[[.687,-.532],[.93,-.489],[1.248,-.502]],.495,vein,.0054)
  dot(s,1.296,-.616,.473,.032,sand,JADE,1.77)
 },
 steer(h){
  h.rim({rx:.492,ry:.419,r:.053,p:.55,c:stone,grip:dark,bead:vein,mode:INK})
  h.pair(()=>{
   h.spoke([[.03,0,.096],[.193,.023,.064],[.275,.001,.039],[.489,-.021,.095]],mauve,INK,sand)
   h.line([[.089,-.023,.073],[.243,.004,.051],[.472,-.055,.073]],vein,.007,{mode:JADE})
   for(let j=0;j<4;j++)knuckle(h,.811+j*.197,.01+j*.002,j%2?sand:vein,1.26)
   hands(h,.349,.093,.182,sand)
  })
  h.medallion({r:.134,c:dark,mode:JADE,shape:.455,trim:sand})
 },
 move(id,dash,shell,o,paint){
  let rings=[0,1,2].map(i=>pivot(id,shell,paint,.962,-.591,.479,(b,d)=>b.arc(0,0,d,.353,.127,.009,i?vein:'#b6d5ef',JADE,.14*i,TAU-.42+i*.086)))
  return (t,dt,a)=>{
   let charge=a.skill?a.focus?.charge||0:0
   rings.forEach((o,i)=>{
    let u=(t*.472+.333*i+.33*charge)%1
    o.scale.x=.241+.757*u;o.scale.y=.379+.511*u
    o.position.y=.479*(-.616+.041*charge+.018*sin(TAU*u))
   })
  }
 }
}

// 陶埙 — hollow clay, paired finger holes and three echoing wave fronts.
const fire='#c66c48',slip='#f0c490',glaze='#397e70',earth='#54252c'
function fluteHole(b,x,y,d,r){
 dot(b,x,y,d,r*1.243,earth,CERAMIC,.872)
 b.arc(x,y,d-.041,r*.844,r,.0063,slip,CERAMIC,0,TAU,.927)
 dot(b,x,y,d-.055,r*.878,b.c.ink,LACQUER,.781)
}
export const clay={
 draft:c=>({top:-.434,face:glaze,edgeHeight:.185,flare:.065,base:fire,deep:earth,open:true,material:CERAMIC,finish:INK,lacing:slip,center:.03,curve:.089,rim:slip,dial:0,hub:-.894,fuel:[.657,-.679,.538,.125]}),
 carve(b,o,s){
  s.pair(k=>{
   let low=[[.186,-.749,.684],[.59,-.741,.648],[1.129,-.778,.623],[1.619,-.645,.61],[1.83,-.431,.601]]
   let high=[[.163,-.53,.73],[.641,-.446,.689],[1.121,-.393,.649],[1.597,-.508,.613],[1.83,-.331,.597]]
   s.strip([low,high].map(row=>row.map(([x,y,d])=>[x,y,d+.117])),fire,CERAMIC,{shade:earth,raise:.083})
   rail(s,high.map(([x,y])=>[x,y]),.546,glaze,.019,CERAMIC,slip)
   for(let j=0;j<22;j++){
    if(k===1&&j<7)continue
    let x=.485+.055*j,y=-.691-.041*sin((x-.742)*4.2)
    line(s,[[x,y+.017],[x+.024,y-.018],[x+.052,y+.017]],.515,j%5?slip:glaze,.0052,CERAMIC,{n:4})
   }
   if(k>0)for(let i=0;i<4;i++)fluteHole(s,.925+.16*i,-.553-.056*sin(i*2),.517,.057-i*.003)
  })
  dot(s,-1.112,-.566,.565,.187,fire,CERAMIC,1.431)
  for(let i=0;i<5;i++)fluteHole(s,-1.111+.096*(i-2),-.485-.065*abs(i-2),.446,.033)
  rail(b,[[-.293,-.447],[0,-.393],[.279,-.45]],.603,glaze,.019,CERAMIC,slip)
 },
 steer(h){
  h.rim({rx:.495,ry:.494,top:.471,c:fire,r:.052,mode:CERAMIC,grip:glaze,bead:slip})
  h.pair(()=>{
   h.spoke([[0,.018,.084],[.237,-.043,.083],[.447,.024,.092]],earth,CERAMIC,slip)
   for(let j=0;j<3;j++)h.oval([.174+.084*j,-.027+.013*j,.043],[.033,.034,.017],h.c.ink,{mode:INK,n:14,m:7})
   knuckle(h,1.179,.012,glaze)
   hands(h,.338,.126,.19,slip,.48)
  })
  h.medallion({r:.131,n:6,c:glaze,mode:CERAMIC,trim:slip})
 },
 move(id,dash,shell,o,paint){
  const echoes=[0,1,2].map(j=>pivot(id,shell,paint,-1.112,-.57,.424,(b,d)=>b.arc(0,0,d,.424,.172,.008,j%2?slip:'#8ecea8',JADE,PI*1.062,PI*1.956)))
  return (t,dt,a)=>{
   let phase=a.skill?(a.focus?.age||0)/1.5:t*.377
   echoes.forEach((o,j)=>{
    let q=(phase+.837*j)%1
    o.scale.x=.571+.457*q;o.scale.y=.552+.69*q
    o.position.y=.424*(-.564+.018*sin(PI*q))
   })
  }
 }
}

// 盘长 — four returning bights cross alternately above and below the
// neighbour. The two loose ends swing out of phase with the corner.
const cord='#c22036',gilt='#f4bb64',cherry='#6a1634',wine='#431d35'
function knotwork(b,x,y,d,k){
 for(let j=0;j<4;j++){
  let a=PI/2*j+PI*.25
  let q=([u,v])=>[x+k*(u*cos(a)-v*sin(a)),y+k*(u*sin(a)+v*cos(a))]
  let path=[[-.047,-.147],[-.047,.109],[-.079,.147],[-.064,.204],[0,.231],[.067,.201],[.081,.148],[.046,.113],[.046,-.132]].map(q)
  rail(b,path,d-.011*j,cord,k*.0156,CORD,gilt)
  rail(b,[[-.084,.047],[-.042,.047],[.001,.047]].map(q),d-.051,cherry,k*.0167,CORD,gilt)
 }
 lozenge(b,x,y,d-.063,.032*k,.032*k,gilt,GILDING,'')
}
export const tie={
 draft:c=>({top:-.402,window:.68,roof:.026,face:cord,base:cherry,deep:wine,lacing:gilt,rim:gilt,material:CLOTH,finish:CORD,center:.037,dial:5,mirrorCurve:.616,hub:-.911,fuel:[-.642,-.654,.542,.127]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[0,-.564],[.624,-.556],[1.379,-.528],[1.781,-.396]],.704,.153,cherry,CLOTH,wine,gilt)
   for(let j of [0,1,2]){
    let points=Array.from({length:24},(_,i)=>[.392+i*.061,-.533-.047*j+.031*sin(i*.936+TAU*j/3)+.164*(i/23)**3])
    rail(s,points,.621-.008*j,j===1?gilt:cord,j===1?.005:.018,CORD,j===1?'':gilt)
   }
   rail(s,[[.391,-.749],[.832,-.73],[1.513,-.688],[1.82,-.529]],.57,cord,.021,CORD,gilt)
   knotwork(s,1.124,-.572,.54,.909)
   for(let i=0;i<4;i++)dot(s,1.323+.078*i,-.533+.025*i,.521,.024,i%2?gilt:cord,JADE)
  })
 },
 steer(h){
  h.rim({rx:.479,ry:.413,r:.041,p:.782,c:cord,grip:wine,bead:gilt,mode:CORD,wrap:24})
  h.pair(()=>{
   for(let k of [-1,1]){
    h.line([[.014,.039*k,.063],[.262,-.053*k,.032],[.341,.018,.056],[.464,.102*k,.011]],cord,.031,{mode:CORD})
    h.line([[.014,.039*k,.093],[.266,-.053*k,.063],[.344,.016,.086],[.464,.102*k,.043]],gilt,.005,{mode:GILDING})
   }
   hands(h,.323,.097,.195,gilt)
  })
  h.medallion({r:.133,n:8,c:cherry,mode:CLOTH,trim:gilt,shape:.66})
 },
 move(id,dash,shell,o,paint){
  const strands=[-1,1].map(k=>pivot(id,shell,paint,k*1.16,-.712,.451,(b,d)=>{
   dot(b,0,0,d,.031,gilt)
   dot(b,0,-.04,d,.026,'#5cc5a2',JADE)
   for(let j=0;j<12;j++)line(b,[[(j-6)*.002,-.054],[(j-6)*.006,-.126],[(j-6)*.009,-.169-.025*sin(j)]],d,j%3?cord:gilt,.0057,CORD)
  }))
  return (t,dt,a)=>strands.forEach((p,i)=>p.rotation.z=damp(p.rotation.z,.66*a.steer+.127*sin(5.3*t+i)+.19*(2*i-1),11,dt))
 }
}
