import {PI,TAU} from '../util.js'
import {mix,clamp,smooth} from '../data.js'
import {inks} from '../washField.js'
import {curve,WASH,DRY,WINDOW,LIGHT,STOP,TRACE,JADE,LANTERN,STARRY,WEAVE,NACRE} from './quill.js'
import {baseWash} from './bones.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {axles,brow,finish,collar,circle,pipe,glass,seamPath} from './joinery.js'
import {turn} from './turning.js'
import {rib,join,band,emboss} from './inlay.js'
const {sin,cos,abs,sqrt,max,min,pow,hypot}=Math
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],back=[0,0,-1]
import {shell,stroke,glaze,inkLines} from './vellum.js'
import {ARCH,HAIRPIN,REED,HAMMER,STAR} from './finale.js'
export const festival=[bridge]

// The side girders are actual perforated sections. Start on the crown
// and follow the arch to the springers. Each small arch has an inner
// return running from the front surface of the stone to its reverse.
function spandrel(b,dir,d,i,m,p,e){
 const grey='#5b7477',rim='#bcbca1'
 const x=t=>.816+.109*cos(t*PI/2)
 const point=(u,v,o=0)=>{
  let t=2*u-1
  return [x(t)+o,.196+.613*v-.041*t*t,1.049*t]
 }
 const path=[[.013,.012],[.013,.598],[.146,.935],[.479,.991],[.861,.935],[.987,.598],[.987,.012],[.909,.083]]
 for(let j=0;j<22;j++){
  let z=.883-.766*j/21
  path.push([z,.054+.517*(1-((z-.5)/.413)**2)])
 }
 path.push([.091,.083])
 let holes=[]
 for(let k of [-1,1]){
  for(let [x0,y0,a,r] of [[.201,.748,.044,.092],[.334,.621,.04,.138]]){
   const h0=Array.from({length:17},(_,j)=>[.5+k*(x0+a*cos(TAU*j/17)),y0+r*sin(TAU*j/17)])
   holes.push(h0)
  }
 }
 for(let offset of [-.107,0])b.cut(path,holes,(u,v)=>point(u,v,offset),m,{shade:i,mode:WASH})
 for(let edge of [path,...holes]){
  b.add(edge.length,3,(u,v,j)=>point(...edge[j%edge.length],-.107*v),grey,{shade:d})
 }
 // Each face stone is a short ruled patch matching the curve of the
 // main arch. Make the grout a shadow and use gold only on the rail.
 for(let j=0;j<11;j++){
  let at=(u,v)=>{
   const t=(j+.021+.958*u)/11
   let edge=.5+.413*(2*t-1)
   return point(edge,.092+.517*(1-(2*t-1)**2)+v*(.087+.091*abs(2*t-1)),.018)
  }
  b.add(b.lod?2:5,3,at,j%2?rim:m,{shade:j%3===0?p:grey,grade:-1})
 }
 for(let h0 of holes)stroke(b,t=>{
  const a=t*h0.length,h=Math.floor(a),v=a-h
  const [u1,v1]=h0[h%h0.length],[u2,v2]=h0[(h+1)%h0.length]
  return point(mix(u1,u2,v),mix(v1,v2,v),.016)
 },p,.008,{n:26})

}
function bridge(b){
 const [d,i,m,p,e]=inks[b.id],R=.375,chalk='#cbcfba',slate='#344354',blue='#6fc2be',cream='#fff3ce'
 let h=shell(b,[[-2.427,.271,.459,.39,.223,.063,.011],[-2.153,.604,.633,.541,.203,.031,.025],[-1.661,.636,.725,.592,.213,.01,.044],[-1.124,.691,.816,.671,.227,.002,.048],[-.716,.603,.822,.621,.311,.009,.021],[.216,.548,.815,.609,.397,.017,.011],[1.124,.571,.789,.621,.313,.087,.01],[1.913,.627,.684,.562,.266,.012,.033],[2.352,.414,.529,.436,.209,-.074,.063]],chalk,i,{fold:2.42,flare:.013,under:d,edge:m,span:.41})
 glaze(b,[[-1.319,.196,.841,-.129],[-.728,.372,1.083,-.311],[-.194,.437,1.174,-.351],[.118,.448,1.16,-.323],[.591,.402,1.048,-.264],[1.095,.269,.809,-.103]],'#213946',p,'#456671',.017)
 b.pair(k=>{
  spandrel(b,k,d,i,m,p,e)
  for(let [j,z] of axles(b).entries())brow(b,z,R,slate,m,{x:.817,height:.165,reach:.177,width:.143,drop:.11,from:j?.127:-.021,to:j?1.039:.843,rim:p})
  b.ribbon([[.053,.316,-2.441,.043],[.312,.337,-2.357,.091],[.61,.451,-2.231,.109],[.883,.628,-2.019,.06],[.913,.833,-1.728,.01]],d,{shade:i,axis:'y'})
  let beam=curve([[.377,.657,-2.139,.023],[.537,.8,-1.712,.148],[.71,.877,-1.087,.143],[.72,.879,-.126,.209],[.697,.808,.902,.147],[.539,.857,1.219,.087],[.432,.782,1.383,.018]])
  const broad=(u,v)=>{
   let [x,y,z,r]=beam(u)
   return [x+v*r,y-.073*v*v,z+.037*v]
  }
  b.add(38,b.lod?4:8,(u,v)=>broad(u,2*v-1),i,{shade:m})
  stroke(b,t=>broad(t,.822),e,.019,{n:34,shade:cream})
  stroke(b,t=>broad(t,-.571),blue,.011,{n:33,shade:p})
  b.ribbon([[.047,.492,2.343,.109],[.452,.559,2.278,.137],[.75,.702,2.112,.131],[.831,.93,1.844,.004]],d,{shade:i,axis:'y'})
  seamPath(b,[[.031,.561,2.391],[.309,.692,2.246],[.53,.803,2.047],[.747,.855,1.781],[.759,.889,1.355]],chalk,.031,{shade:m})
  for(let j=0;j<3;j++){
   let z=j*.104
   b.ribbon([[.027,.459+z,-2.377+.35*j,.006],[.166,.505+z,-2.326+.35*j,.027],[.318,.553+z,-2.258+.35*j,.061],[.491,.626+z,-2.143+.35*j,.004]],i,{shade:blue})
  }
 })
 // Thirteen radial stones, each moving as a single piece. The field
 // variable is the signed station measured from the centre of the arch.
 for(let j=-6;j<=6;j++){
  const t=j/6,a=.988*t,axis=[cos(a),-sin(a),0],normal=[sin(a),cos(a),0]
  const A=[.949*sin(a),.621+.936*cos(a),1.711+.181*t*t]
  const g={life:ARCH,phase:t}
  b.adorn('voussoir '+j,()=>{
   const pt=(u,v,z)=>A.map((x,k)=>x+u*(.062+.004*v)*axis[k]+v*(j===0?.079:.061)*normal[k]+z*(k===2?.121:0))
   for(let sign of [1,-1]){
    b.add(3,2,(u,v)=>pt(2*u-1,2*v-1,sign),j===0?e:j%2?m:chalk,{...g,shade:j===0?p:m})
    b.add(3,2,(u,v)=>pt(2*u-1,sign,2*v-1),sign===1?p:i,{...g,shade:chalk})
    b.add(2,2,(u,v)=>pt(sign,2*u-1,2*v-1),i,{...g,shade:chalk})
    stroke(b,t=>pt(t*1.87-.935,.714,1.034*sign),e,.006,{...g,n:5})
   }
   if(!j){
    b.oval(pt(0,0,1.016),[.042,.042,.011],i,{...g,shade:blue,mode:JADE,n:11,m:6})
   }
  })
 }
 return finish(b,[[.012,.407,-2.459],[.346,.467,-2.41],[.612,.579,-2.259],[.871,.778,-1.976]],[[.062,.532,2.39],[.38,.573,2.314],[.726,.719,2.181],[.813,.879,1.883]],{radius:R,plate:.353,tail:2.421,fc:cream})
}

// Gold hairpin with hammered leaves. Each jade drop and its fine chain
// share the same suspension point and conserve their length as they turn.
function steps(b){
 const [d,i,m,p,e]=inks[b.id],R=.36,rose='#d86986',jade='#4ec2ab',gold='#cc863d',white='#fff1cb'
 let h=shell(b,[[-2.396,.171,.428,.399,.274,.049,.031],[-2.22,.463,.613,.496,.269,.041,.06],[-1.737,.587,.737,.594,.224,.062,.068],[-1.148,.608,.827,.572,.211,.069,.057],[-.226,.612,.814,.624,.161,.007,.079],[.411,.662,.807,.625,.201,.127,.063],[1.324,.683,.799,.717,.223,.014,.076],[2.126,.607,.717,.492,.218,-.056,.071],[2.363,.274,.571,.411,.276,-.121,.012]],m,i,{under:d,edge:i,fold:1.386,rim:gold})
 glaze(b,[[-1.686,.124,.778,-.176],[-1.039,.34,1.008,-.277],[-.46,.426,1.132,-.337],[.148,.444,1.129,-.334],[.757,.391,.948,-.216],[1.332,.177,.824,-.086]],'#461e39',e,'#632737',.015)
 const drop=(x,y,len,r,c,side)=>{
  let g={life:HAIRPIN,phase:x*side,range:y}
  const holes=b.lod?3:6
  b.adorn('jade drop '+x+' '+side,()=>{
   for(let j=0;j<holes;j++){
    let space=(len-.076)/holes
    let centre=[x,y-.039-(j+.507)*space,1.716]
    // Half-turn between successive links keeps the lit edges alternating.
    let t=.733*PI*(j+.561)
    collar(b,centre,[.016*cos(t),0,.016*sin(t)],[0,.643*space,0],.196,j%2?gold:e,{...g,shade:p,n:b.lod?6:12,mode:TRACE})
   }
   let centre=[x,y-len,1.716]
   turn(b,centre,X,Z,[[.001,-.059],[.027,-.039],[.022,-.018],[.032,.002],[.014,.015]],gold,{...g,n:b.lod?7:13,shade:white,mode:TRACE})
   turn(b,centre,X,Z,[[0,0],[.49*r,.011],[.71*r,r*.574],[r,1.417*r],[.977*r,1.816*r],[.742*r,2.238*r],[.317*r,2.568*r],[0,2.63*r]],c,{...g,n:b.lod?8:17,mode:JADE,shade:white})
   b.oval([x-.34*r,y-len-1.164*r,1.716+.911*r],[.207*r,.363*r,.157*r],white,{...g,n:7,m:4,mode:LIGHT})
  })
 }
 b.pair(k=>{
  for(const [j,z] of axles(b).entries())brow(b,z,R,i,rose,{x:.831,height:j?.163:.135,reach:.186,width:.13,lean:j?-.231:.235,drop:.109,from:j?-.016:.179,to:j?.917:1.003,rim:e})
  b.ribbon([[.073,.366,-2.413,.043],[.451,.424,-2.341,.103],[.699,.511,-2.218,.094],[.829,.771,-1.867,.037],[.851,.839,-1.521,.002]],d,{shade:i,axis:'y'})
  b.ribbon([[.039,.492,-2.369,.016],[.179,.667,-2.071,.113],[.347,.804,-1.676,.148],[.461,.911,-1.298,.116],[.517,.882,-.747,.034],[.469,.83,-.568,.004]],rose,{shade:m,bow:.45})
  seamPath(b,[[.063,.491,-2.381],[.163,.735,-2.052],[.338,.882,-1.633],[.454,.972,-1.218],[.503,.934,-.797]],p,.019,{shade:e})
  // A split gold thread follows the dark silk, returning around a
  // turquoise bead at its lowest point.
  let f=curve([[.734,.711,-.96,.006],[.76,.491,-.624,.112],[.832,.367,-.176,.169],[.861,.436,.349,.173],[.818,.691,.711,.127],[.715,.887,1.114,.019]])
  const leaf=(u,v)=>{
   let [x,y,z,r]=f(u)
   return [x+r*(.53-.5*v*v),y+r*v,z+.713*r*v]
  }
  b.add(31,b.lod?4:10,(u,v)=>leaf(u,v*2-1),i,{shade:m})
  stroke(b,u=>leaf(u,.778),e,.013,{n:26,shade:p})
  stroke(b,u=>leaf(u,-.612),gold,.014,{n:26,shade:p})
  b.oval(leaf(.513,0),[.035,.051,.067],jade,{shade:p,mode:JADE,n:14,m:8})
  b.ribbon([[.06,.366,2.388,.123],[.426,.431,2.309,.177],[.779,.536,2.157,.169],[.871,.809,1.901,.036],[.82,.871,1.676,.003]],d,{shade:i,axis:'y'})
  b.ribbon([[.113,.606,2.248,.036],[.441,.763,2.045,.132],[.694,.877,1.921,.178],[.787,.966,1.574,.039],[.727,.886,1.238,.002]],rose,{shade:m})
  // Narrow, leaf-shaped foils are folded over the wire. The central
  // knot supports two tangs that are visible through the silk at rest.
  seamPath(b,[[.024,.668,2.071],[.152,.93,1.884],[.192,1.203,1.737],[.067,1.329,1.63]],e,.028,{shade:p})
  b.line([[0,1.283,1.682],[.329,1.482,1.705],[.554,1.57,1.71],[.789,1.552,1.719],[.986,1.609,1.679,.005]],gold,.027,{shade:p})
  for(let j=0;j<3;j++){
   let x=.126+j*.26,a=1.352+j*.084
   b.ribbon([[x,a,1.669,.003],[x+.128,a+.061,1.603,.054],[x+.172,a+.186,1.594,.067],[x+.282,a+.236,1.611,.001]],j===1?m:gold,{shade:j===1?p:e,bow:.369,axis:'z'})
   b.line([[x,a,1.636,.004],[x+.105,a+.107,1.652,.011],[x+.174,a+.193,1.631,.012],[x+.276,a+.233,1.607,.002]],white,.01,{shade:e})
  }
  drop(.458,1.513,.252,.053,jade,k)
  drop(.744,1.554,.219,.044,p,k)
 })
 b.oval([0,1.316,1.713],[.101,.098,.078],jade,{shade:p,mode:JADE})
 turn(b,[0,1.314,1.719],X,Y,[[.087,-.013],[.104,-.025],[.121,0],[.104,.036],[.091,.029]],e,{shade:p,mode:TRACE})
 return finish(b,[[.032,.416,-2.43],[.342,.484,-2.389],[.631,.582,-2.281],[.854,.711,-1.984]],[[.047,.494,2.421],[.347,.522,2.36],[.693,.627,2.203],[.882,.826,1.969]],{radius:R,plate:.314,tail:2.43,fc:white,rc:'#ff6462'})
}
festival.push(steps)

// The suona lies obliquely across the car. Build the bell and the reed
// together around a tilted acoustic axis. Bore and flared lip are visible
// from both the door view and the road camera, never aimed down the road.
function birdCall(b){
 const [d,i,m,p,e]=inks[b.id],R=.359,scarlet='#b5261b',gold='#cf8748',clay='#6a3026',blue='#296c76'
 shell(b,[[-2.467,.097,.479,.371,.221,.118,.049],[-2.128,.519,.664,.49,.193,.041,.038],[-1.524,.612,.796,.62,.179,.003,.035],[-.883,.683,.811,.668,.197,.076,.012],[.062,.569,.781,.541,.184,.089,.1],[.713,.647,.83,.646,.238,.141,.085],[1.437,.692,.804,.624,.226,.156,.019],[2.096,.573,.726,.546,.231,-.098,.077],[2.351,.21,.508,.418,.25,-.16,.036]],scarlet,d,{edge:m,under:i,fold:2.31,rim:e})
 glaze(b,[[-1.613,.096,.811,-.069],[-.946,.321,.979,-.228],[-.273,.432,1.168,-.321],[.136,.417,1.164,-.344],[.538,.392,1.012,-.194],[1.207,.224,.806,-.062]],'#24212a',e,'#4c3430',.017)
 b.pair(k=>{
  const f={life:REED,phase:k}
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?i:d,j?m:i,{x:.824,height:j?.202:.144,reach:.193,width:.114,lean:j?.262:-.238,rim:e,drop:.109,from:j?-.088:.121,to:j?.839:1.013})
  b.ribbon([[.037,.379,-2.469,.043],[.419,.4,-2.287,.128],[.723,.55,-2.104,.123],[.916,.737,-1.805,.017]],d,{shade:i,axis:'y'})
  b.ribbon([[.053,.549,-2.375,.014],[.292,.733,-2.007,.118],[.571,.865,-1.511,.14],[.668,.921,-1.114,.113],[.608,.833,-.836,.013]],d,{shade:blue})
  b.ribbon([[.021,.525,-2.422,.017],[.183,.714,-2.135,.076],[.339,.806,-1.846,.055],[.414,.881,-1.461,.003]],gold,{shade:p})
  b.ribbon([[.639,.419,-.927,.018],[.746,.321,-.686,.13],[.775,.291,-.197,.169],[.806,.349,.17,.129],[.859,.553,.524,.068],[.799,.734,.824,.012]],m,{axis:'y',shade:d})
  seamPath(b,[[.671,.417,-.943],[.846,.333,-.438],[.872,.381,.043],[.846,.54,.408],[.824,.719,.997]],e,.018)
  // Each feather is a two-tone hooked contour. The leading bars on
  // both flanks part together as the birds answer the pipe.
  for(let j=0;j<4;j++){
   let dx=.072*j,dy=.136*j,z=.311*j
   let path=curve([[.501+dx,.694,-.679+z*.256,.008],[.789+dx,.537+.113*j,-.24+z*.43,.082],[.788+dx,.619+.107*j,.111+z*.5,.138],[.715+dx,.797+.108*j,.415+z*.838,.166],[.78+dx,.833+dy,.747+z,.097],[.706+dx,1.042+dy,1.217+z,.003]])
   const vane=(u,v,h=0)=>{
    let [x,y,s,r]=path(u)
    return [x+.073*(1-v*v)+.047*v+h,y+r*v,s+r*v*.567]
   }
   b.add(b.lod?18:39,b.lod?4:9,(u,v)=>vane(u,2*v-1),[d,m,i,d][j],{...f,shade:[blue,p,gold,scarlet][j]})
   stroke(b,t=>vane(t,.167,.008),j%2?e:p,.014,{...f,n:b.lod?16:28,shade:j%2?p:gold})
   if(!b.lod)for(let side of [-1,1])for(let n=1;n<=4;n++)stroke(b,t=>vane(.218+n*.117+.129*t,.147+side*t*.672,.009),side<0?i:e,.0053,{...f,n:6,m:3,shade:j%2?m:d})
  }
  b.ribbon([[.036,.379,2.356,.103],[.406,.486,2.243,.167],[.716,.587,2.122,.118],[.94,.806,1.816,.002]],d,{shade:i,axis:'y'})
  b.ribbon([[.024,.517,2.322,.019],[.319,.71,2.127,.116],[.449,.821,1.94,.114],[.612,.914,1.713,.011]],scarlet,{shade:m})
 })
 // Unit orthogonal frame of the pipe. There is a little space below
 // the bell even in roll. The hollow mouth has an umber inner face.
 const z=[.747,.281,.673],size=hypot(...z)
 for(let k=0;k<3;k++)z[k]/=size
 const A=[z[2],0,-z[0]].map(t=>t/hypot(z[2],z[0]))
 const B=[z[1]*A[2],z[2]*A[0]-z[0]*A[2],-z[1]*A[0]]
 const o=[.097,1.286,1.731]
 const at=(t,a=0,h=0)=>o.map((x,j)=>x+t*z[j]+h*(cos(a)*A[j]+sin(a)*B[j]))
 b.adorn('suona',()=>{
  turn(b,o,A,B,[[0,-.995],[.013,-.997],[.033,-.853],[.046,-.757],[.048,-.712],[.091,.236],[.084,.278],[.036,.263],[0,.224]],clay,{shade:m,mode:WEAVE})
  for(let t of [-.849,-.729,-.609,-.271,.099,.195]){
   let q=.084+.041*t
   turn(b,o,A,B,[[q,t-.019],[q+.011,t-.014],[q+.015,t],[q+.011,t+.014],[q,t+.021]],gold,{shade:p,mode:TRACE,n:b.lod?11:23})
  }
  for(let n=0;n<7;n++){
   let u=-.553+.102*n,s=at(u,2.227,.077+.039*u)
   b.oval(s,[.022,.023,.022],d,{shade:i,n:b.lod?7:13,m:6})
  }
  turn(b,o,A,B,[[.072,.156],[.094,.247],[.119,.41],[.183,.502],[.214,.569],[.283,.628],[.291,.645],[.283,.661],[.272,.667],[.259,.652]],gold,{shade:p,n:b.lod?17:35,mode:TRACE})
  turn(b,o,A,B,[[.261,.654],[.194,.579],[.125,.48],[.091,.302],[.067,.176],[0,.161]],gold,{grade:-1,shade:d,n:b.lod?17:33})
  turn(b,o,A,B,[[.166,.484],[.18,.492],[.19,.521]],blue,{shade:p,n:b.lod?17:32})
  turn(b,o,A,B,[[.278,.621],[.292,.632],[.294,.649],[.285,.664]],clay,{shade:e,mode:TRACE,n:b.lod?18:36})
  if(!b.lod)for(let j=0;j<11;j++){
   const a=j*TAU/11
   b.line([at(.513,a,.188),at(.581,a+.138,.233),at(.604,a+.299,.269),at(.63,a+.318,.288)],'#92402a',.005,{shade:p,m:3,n:11})
  }
 })
 return finish(b,[[.034,.376,-2.495],[.361,.49,-2.333],[.664,.624,-2.179],[.861,.769,-1.904]],[[.047,.448,2.416],[.441,.557,2.296],[.798,.669,2.1],[.961,.798,1.866]],{radius:R,plate:.317,tail:2.401,fc:p,rc:'#ff7339'})
}
festival.push(birdCall)

// Charcoal and cinnabar. The outside of every curved facet remains
// dark. A thin second wash turns up to expose the orange inner face.
function sparks(b){
 const [d,i,m,p,e]=inks[b.id],R=.397,brown='#42212a',soot='#171624',fire='#ef7b28',gold='#e1a148',wheat='#fbd690'
 let h=shell(b,[[-2.362,.364,.5,.412,.257,.087,.041],[-2.166,.599,.62,.558,.25,.041,.052],[-1.539,.673,.802,.573,.179,.032,.066],[-1.112,.636,.789,.619,.166,.093,.066],[-.113,.682,.857,.592,.177,.053,.088],[.562,.67,.78,.572,.204,.026,.087],[1.122,.704,.864,.736,.206,.101,.062],[2.035,.664,.694,.607,.23,-.048,.056],[2.323,.396,.571,.439,.277,-.079,.041]],d,soot,{under:i,edge:brown,rim:m,fold:2.747,flare:.06})
 glaze(b,[[-1.449,.142,.84,-.151],[-.957,.401,1.035,-.259],[-.547,.42,1.207,-.344],[.05,.482,1.248,-.406],[.473,.431,1.119,-.299],[.857,.344,.94,-.213],[1.166,.26,.851,-.109]],'#221c27',e,'#36294a',.014)
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,d,i,{x:.825,height:j?.19:.161,reach:.212,drop:.142,width:.136,lean:j?.264:-.197,from:j?.102:.041,to:j?.841:1.074,rim:e})
  b.ribbon([[.027,.347,-2.374,.091],[.391,.31,-2.369,.079],[.74,.485,-2.197,.096],[.893,.704,-1.938,.006]],i,{shade:m,axis:'y'})
  b.ribbon([[.041,.518,-2.374,.013],[.267,.722,-2.131,.123],[.462,.849,-1.778,.148],[.644,.979,-1.288,.109],[.693,.887,-.83,.019]],m,{shade:fire,bow:.287})
  b.ribbon([[.041,.55,-2.382,.008],[.212,.751,-2.11,.113],[.479,.91,-1.733,.214],[.6,.989,-1.41,.101],[.539,.913,-.851,.011]],d,{shade:i,mode:WASH,bow:.53})
  seamPath(b,[[.036,.506,-2.385],[.213,.732,-2.171],[.373,.997,-1.737],[.617,1.024,-1.439],[.691,.882,-.893]],gold,.014,{shade:p})
  b.ribbon([[.657,.327,-.883,.037],[.817,.25,-.576,.103],[.963,.231,-.162,.108],[.951,.28,.341,.089],[.83,.492,.834,.007]],m,{axis:'y',shade:gold})
  for(let j=0;j<4;j++){
   let n=j/3
   let path=curve([[.611,.527,-1.022+.106*j,.008],[.764+.144*n,.421+.206*n,-.708+.186*j,.089],[.834+.116*n,.366+.224*n,-.307+.177*j,.14],[.851+.14*n,.554+.136*n,.116+.194*j,.163],[.741+.157*n,.79+.087*n,.449+.271*j,.081],[.68+.134*n,.897+.011*n,.569+.307*j,.003]])
   const facet=(u,v,t=0)=>{
    const [x,y,z,r]=path(u)
    return [x+r*(.451-.261*v*v)+t,y+r*v,z+.66*r*v]
   }
   b.add(b.lod?13:31,b.lod?4:10,(u,v)=>facet(u,v*2-1),j===2?i:soot,{shade:j===0?i:d})
   stroke(b,u=>facet(u,.851,.014),j%2?fire:m,.016,{shade:j===2?p:e,n:b.lod?11:29})
  }
  b.ribbon([[.051,.383,2.331,.09],[.378,.51,2.298,.12],[.712,.694,2.166,.136],[.935,.799,1.962,.047],[.994,1.011,1.691,.006]],soot,{shade:d,axis:'y'})
  b.ribbon([[.051,.519,2.344,.04],[.404,.684,2.189,.169],[.538,.844,1.666,.097],[.699,.92,1.137,.039]],m,{shade:brown})
  seamPath(b,[[.03,.547,2.356],[.317,.711,2.249],[.548,.89,1.922],[.686,.939,1.509],[.75,.934,1.186]],p,.021,{shade:fire})
 })
 // The bowl is suspended between two short brackets. Flaring ribs
 // around it carry pale tips, never a bright continuous flame.
 const pot=[0,.89,1.631]
 turn(b,pot,X,back,[[.004,-.139],[.129,-.098],[.144,-.051],[.274,-.02],[.358,.181],[.381,.223],[.354,.255],[.321,.182],[0,.051]],i,{mode:WASH,grade:-1,shade:d})
 turn(b,pot,X,back,[[.226,.195],[.317,.202],[.357,.23],[.354,.25],[.286,.238],[0,.199]],fire,{mode:LIGHT,shade:p})
 turn(b,pot,X,back,[[.34,.148],[.361,.156],[.369,.181],[.368,.213]],gold,{mode:TRACE,shade:e})
 for(let j=-1;j<=1;j+=2){
  const A=[j*.551,1.097,1.224],B=[j*.473,1.408,2.117],g={life:HAMMER,phase:j}
  const v=B.map((r,l)=>r-A[l]),u=hypot(...v),a=v.map(x=>x/u)
  const h=[a[2],0,-a[0]].map(r=>r/hypot(a[2],a[0])),k=[h[2]*a[1],a[2]*h[0]-a[0]*h[2],-h[0]*a[1]]
  b.adorn('club '+j,()=>{
   turn(b,A,h,k,[[0,0],[.041,.006],[.042,.06],[.029,.1],[.03,.27],[.059,.69],[.072,.768],[.074,.843],[.058,.883],[0,.889]],'#915539',{...g,shade:i,n:b.lod?9:17})
   for(let y of [.083,.613,.716,.816]){
    const r=y>.7?.074:y<.1?.04:.059
    turn(b,A,h,k,[[r,y-.028],[r+.004,y-.012],[r+.004,y+.018],[r,y+.027]],gold,{...g,shade:wheat,mode:TRACE,n:b.lod?9:17})
   }
  })
 }
 for(let j=0;j<(b.lod?12:28);j++){
  const a=2.4*j,r=.057+.107*b.r(),q=b.r()
  const x=r*cos(a),z=1.591+r*sin(a)
  const g={life:STAR,range:b.r(),phase:q,mode:j%3?TRACE:LIGHT}
  const l=.006+.013*b.r()
  b.oval([x,1.167+.099*b.r(),z],[l,l*(1+.817*b.r()),l*.793],j%3?e:m,{...g,n:b.lod?5:8,m:b.lod?3:5,shade:p})
 }
 return finish(b,[[.095,.416,-2.386],[.404,.474,-2.323],[.679,.632,-2.172],[.918,.822,-1.887]],[[.02,.469,2.383],[.462,.581,2.312],[.758,.678,2.202],[.964,.836,1.918]],{radius:R,plate:.331,tail:2.38,fc:wheat,rc:'#ffa026'})
}
festival.push(sparks)
