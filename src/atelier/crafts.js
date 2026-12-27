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
import {SHELL,WHISK,COIL,WIRE,FIR} from './finale.js'
export const crafts=[conch]

// An accreting shell grown backwards from a flared aperture. The
// aperture faces the chase camera, revealing a second, internal spiral.
function whorls(b){
 const g={life:SHELL},ivory='#ffe3c6',plum='#8a4f84',lip='#e3aa69',green='#8ce5d4',rose='#c88184',deep='#38244e'
 const skin=(u,v,h=0)=>{
  let t=TAU*u*4.047-.698,a=v*TAU
  let scale=Math.exp(-3.457*u)
  let turn=.183*scale,flare=1+.247*Math.exp(-u*71)
  let growth=.008*sin(16.3*t-2*a)*(.21+.79*scale)
  let spur=.071*max(0,cos(10*t-1.21))**6*(.5+.5*cos(a-.92))**4
  let r=(.22+growth+spur)*flare*scale+h
  let x=(turn+r*cos(a))*cos(t)-.062+.067*u
  let z=-(turn+r*cos(a))*sin(t)
  let y=r*1.151*sin(a)+.793*(1-scale)-.23
  return [.658*x+.78*y,1.501+.627*y-.738*x-.049*z,1.684+z-.247*y]
 }
 b.add(b.lod?96:274,b.lod?14:29,(u,v)=>skin(u,v),ivory,{...g,mode:NACRE,shade:plum})
 b.add(b.lod?19:38,b.lod?11:24,(u,v)=>skin(u*.214,v,-.022),rose,{...g,mode:WASH,shade:deep})
 b.add(b.lod?18:43,4,(u,v)=>skin(0,u,-.023+.027*v),lip,{...g,shade:ivory,mode:JADE})
 stroke(b,u=>skin(0,u,.004),lip,.018,{...g,n:b.lod?17:45,full:true,shade:lip})
 stroke(b,u=>skin(.011,u,.004),green,.01,{...g,n:b.lod?21:54,full:true,shade:lip})
 if(!b.lod){
  for(let j=0;j<19;j++){
   const r=.008+.006*sin(PI*j/19)
   b.oval(skin(.031,j/19,.008),[r,r,r],lip,{...g,n:8,m:4,shade:j%3?ivory:rose,mode:TRACE})
  }
  stroke(b,u=>skin(.047,u,.004),lip,.007,{...g,n:57,full:true,shade:green})
 }
 for(let j=0;j<(b.lod?2:4);j++){
  let v=.014+j*.071
  stroke(b,u=>skin(.003+.933*u,v,.005),[rose,plum,lip,green][j],j===1?.012:.007,{...g,n:b.lod?53:121,shade:j%2?rose:ivory,m:4})
 }
 if(!b.lod)for(let j=1;j<42;j++){
  let a=j*.0157,sign=j%3===0
  stroke(b,t=>skin(a+.005*sin(4*t+3.835*j),t*.659-.271,.004),sign?lip:ivory,.0051*(1-a),{...g,shade:sign?plum:rose,n:13,m:3})
 }
}
function conch(b){
 const [d,i,m,p,e]=inks[b.id],R=.382,pink='#c794a8',mint='#84e1cd',wash='#6d77aa'
 let body=shell(b,[[-2.376,.189,.496,.399,.244,.026,.03],[-2.162,.431,.613,.476,.217,.014,.078],[-1.475,.604,.729,.601,.173,.059,.014],[-.898,.689,.799,.624,.196,.142,.011],[-.11,.681,.801,.53,.221,.123,.075],[.743,.714,.861,.694,.174,.056,.06],[1.439,.692,.843,.644,.176,-.056,.053],[2.079,.587,.758,.591,.29,-.086,.06],[2.33,.372,.603,.482,.281,-.102,.012]],pink,i,{edge:m,under:d,mode:NACRE,rim:p,fold:2.38})
 glaze(b,[[-1.517,.087,.775,-.043],[-.834,.381,1.016,-.279],[-.217,.468,1.184,-.361],[.276,.483,1.167,-.368],[.766,.366,1.006,-.212],[1.066,.218,.842,-.061]],'#352c5d',mint,'#633863',.014)
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?i:m,j?e:pink,{x:.836,height:.17,reach:.238,width:.136,drop:.133,lean:j?.163:-.281,rim:p,from:.079,to:1.078})
  b.ribbon([[.043,.328,-2.293,.074],[.363,.267,-2.271,.083],[.718,.407,-2.181,.089],[.939,.681,-1.849,.038],[.933,.791,-1.624,.004]],d,{axis:'y',shade:i})
  b.ribbon([[.087,.378,-2.387,.051],[.317,.543,-2.258,.126],[.573,.747,-2.036,.196],[.684,.857,-1.566,.187],[.531,.891,-1.086,.077],[.497,.894,-.664,.004]],p,{shade:m,mode:NACRE,bow:.48})
  // Twin scrolls of surf. Glaze the concave face and leave a dry lip.
  for(let j=0;j<2;j++){
   let x=j*.098
   let f=curve([[.621,.286,-.959,.012],[.723+x,.352,-.565,.102],[.771+x,.389,-.154,.16],[.785+x,.529,.323,.148],[.741+x,.738,.67,.089],[.737+x,.894,.868,.061],[.76+x,.952,.728,.049],[.799+x,.897,.601,.014]])
   const wave=(u,v)=>{let [a,y,z,w]=f(u);return [a+w*(.27+.48*sin(PI*v)),y+(v-.5)*w*1.819,z-.143*(v-.5)*u-j*.27]}
   b.add(b.lod?21:44,b.lod?4:9,wave,j?i:mint,{shade:j?wash:p})
   stroke(b,u=>wave(u,.973),j?e:pink,.015,{n:b.lod?17:39,shade:p})
  }
  b.ribbon([[.071,.362,2.351,.126],[.481,.533,2.233,.194],[.826,.689,2.035,.139],[.929,.851,1.826,.029],[.919,.89,1.603,.002]],d,{shade:i,axis:'y'})
  b.ribbon([[.079,.588,2.26,.074],[.43,.693,2.116,.174],[.619,.889,1.815,.167],[.671,1.113,1.575,.179],[.554,1.17,1.312,.027],[.491,1.152,1.121,.001]],m,{shade:p,mode:NACRE,bow:.391})
  seamPath(b,[[.12,.55,2.321],[.503,.733,2.161],[.747,.956,1.906],[.779,1.157,1.581],[.646,1.213,1.316],[.566,1.199,1.251]],e,.022,{shade:p})
  for(let j=0;j<4;j++){
   let r=.043-.004*j
   b.oval([.678+.048*j,.596+.091*j,2.066-.077*j],[r,r,r],p,{mode:JADE,shade:e,n:b.lod?6:13,m:b.lod?4:8})
  }
 })
 b.adorn('spiral',()=>whorls(b))
 return finish(b,[[.019,.423,-2.415],[.277,.497,-2.344],[.632,.638,-2.186],[.807,.816,-1.922]],[[.061,.526,2.395],[.317,.592,2.344],[.619,.703,2.211],[.879,.761,2.062]],{radius:R,plate:.354,tail:2.392,fc:mint,rc:'#fc755a'})
}

// A whisked bowl. Bamboo tines have bent outer ends and a shorter,
// inward-facing second tier. Their moving envelope sits inside the cup.
function brew(b){
 const [d,i,m,p,e]=inks[b.id],bamboo='#bc8a49',milk='#fff5d7',reed='#e7cc8b',tea='#9dba65',teaInk='#4c593b'
 const pivot=[0,1.002,1.663],g={life:WHISK}
 turn(b,pivot,X,back,[[.01,-.211],[.17,-.175],[.19,-.121],[.236,-.115],[.343,-.043],[.395,.041],[.415,.123],[.409,.132],[.384,.132],[.37,.051],[.303,-.021],[0,-.058]],d,{shade:teaInk,n:b.lod?23:56,mode:JADE})
 turn(b,pivot,X,back,[[.395,.101],[.416,.103],[.42,.122],[.409,.138],[.387,.138],[.38,.126]],bamboo,{shade:p,n:b.lod?21:55,mode:TRACE})
 turn(b,pivot,X,back,[[.336,-.052],[.351,-.047],[.359,-.028]],e,{shade:milk,n:b.lod?21:49})
 const soup=(v,u,h=0)=>[u*.389*cos(v),1.081+.011*sin(23*u+v*2)*u+h,1.663-u*.389*sin(v)]
 b.add(b.lod?22:52,b.lod?8:15,(u,v)=>soup(TAU*u,v),tea,{mode:WASH,shade:p,grade:-1})
 for(let j=0;j<3;j++){
  let trace=(u,v)=>soup(TAU*(j/3+u*.839),.242+.676*u+sin(v*PI)*.018+.06*(v-.5)*sin(PI*u),.014)
  b.add(b.lod?21:47,3,trace,milk,{shade:m})
  if(!b.lod)for(let k=0;k<12;k++){
   let r=.006+.009*(.5+.5*sin(k*12.985+j))
   let x=.647+.239*sin(4.33*k-.1*j)
   b.oval(soup(TAU*(j+.097*k)/3,x,.017),[r,r*.864,r],milk,{n:7,m:4,shade:reed})
  }
 }
 // The pin above the tea is isolated. Only the tips meet the tea surface.
 b.adorn('bamboo whisk',()=>{
  turn(b,pivot,X,back,[[.05,.329],[.092,.329],[.093,.39],[.079,.406],[.067,.432],[.057,.588],[.056,.627],[.042,.627],[.04,.583],[0,.577]],bamboo,{...g,n:b.lod?14:29,shade:reed,mode:WEAVE})
  for(let y of [.344,.369,.411,.572])turn(b,pivot,X,back,[[y>.43?.058:.091,y],[y>.43?.061:.094,y+.011],[y>.43?.06:.091,y+.02]],y>.43?e:teaInk,{...g,n:b.lod?11:25,mode:TRACE})
 const N=b.lod?14:32
 for(let j=0;j<N;j++){
  let a=j/N*TAU,outer=j%2,v=outer?1:.593
  let tine=(u,t)=>{
   let r=.082+.073*sin(PI*u*.7)**2*v+u*(v-.94)*.188
   let angle=a+.034*sin(PI*u)+.076*t*(1-.719*u)+.238*u
   return [r*cos(angle),1.349-.201*u+.007*sin(a)*u,1.663+r*sin(angle)]
  }
  b.add(b.lod?7:14,2,(u,v)=>tine(u,v*2-1),reed,{...g,shade:milk,mode:WEAVE})
  if(!b.lod)stroke(b,t=>tine(t,.71),bamboo,.0026,{...g,n:13,m:3})
 }
 })
}
function foam(b){
 const [d,i,m,p,e]=inks[b.id],R=.371,wheat='#d9ac5b',milk='#fff9df',black='#203332',rim='#85984e'
 const h=shell(b,[[-2.298,.271,.551,.493,.25,.058,.041],[-2.17,.541,.631,.546,.209,.068,.064],[-1.624,.666,.773,.557,.2,.076,.013],[-1.11,.683,.778,.634,.161,.127,.021],[-.348,.651,.83,.628,.176,.036,.093],[.366,.629,.792,.672,.201,.082,.135],[1.012,.711,.866,.697,.187,.132,.053],[1.911,.67,.764,.518,.202,-.124,.057],[2.305,.343,.548,.431,.286,-.038,.021]],p,m,{rim:wheat,edge:m,flare:.116,under:i,fold:2.246})
 glaze(b,[[-1.444,.115,.806,-.113],[-1.174,.297,.942,-.191],[-.563,.434,1.149,-.336],[.043,.451,1.177,-.327],[.712,.387,.981,-.213],[1.148,.223,.829,-.084]],'#303f36',wheat,'#596b44',.017)
 // Rows of the woven cover sweep over the upper face like strips of cane.
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,i,p,{x:.84,height:.173,reach:.227,width:.132,drop:.123,lean:j?.237:-.117,from:-.044,to:1.087,rim:wheat})
  b.ribbon([[.079,.377,-2.334,.049],[.327,.481,-2.313,.144],[.746,.635,-2.143,.127],[.881,.791,-1.863,.072],[.93,.944,-1.475,.011]],black,{shade:rim,axis:'y'})
  for(let j=0;j<3;j++){
   let z=.19*j,x=j*.136
   b.ribbon([[.049+x,.546,-2.321+z,.016],[.181+x,.673,-2.181+z,.073],[.378+x,.816,-1.764+z,.113],[.469+x,.853,-1.247+z,.061],[.463+x,.843,-.891+z,.006]],j===0?m:i,{shade:j===2?p:rim,bow:.34,mode:WEAVE})
   seamPath(b,[[.063+x,.572,-2.309+z],[.195+x,.716,-2.148+z],[.371+x,.851,-1.764+z],[.477+x,.88,-1.247+z],[.463+x,.867,-.886+z]],j===1?wheat:milk,.011)
  }
  b.ribbon([[.608,.438,-.939,.005],[.822,.289,-.673,.137],[.859,.288,-.179,.176],[.86,.474,.469,.157],[.748,.731,.907,.11],[.735,.86,1.108,.004]],i,{shade:m,axis:'y'})
  b.ribbon([[.698,.703,-.826,.009],[.781,.548,-.453,.031],[.881,.47,.019,.053],[.898,.642,.546,.051],[.821,.89,.988,.009]],p,{shade:milk,axis:'y',mode:WEAVE})
  if(!b.lod)for(let j=0;j<6;j++){
   const z=j*.173,y=.02*sin(j*1.84)
   seamPath(b,[[.836,.383+y,-.612+z],[.882,.434+y,-.543+z],[.893,.469+y,-.497+z],[.846,.611+y,-.474+z]],wheat,.009)
  }
  b.ribbon([[.061,.392,2.359,.121],[.446,.486,2.321,.142],[.844,.597,2.119,.137],[.897,.789,1.936,.041],[.923,.914,1.678,.002]],black,{shade:i,axis:'y'})
  b.ribbon([[.057,.574,2.306,.029],[.316,.694,2.183,.154],[.537,.846,1.916,.129],[.611,.949,1.551,.128],[.69,1.087,1.179,.013]],m,{shade:milk,bow:.271})
  seamPath(b,[[.093,.596,2.313],[.312,.739,2.204],[.541,.917,1.918],[.638,1.016,1.54],[.706,1.069,1.164]],wheat,.018)
 })
 brew(b)
 return finish(b,[[.067,.496,-2.365],[.416,.547,-2.328],[.687,.641,-2.239],[.877,.76,-1.937]],[[.06,.505,2.398],[.378,.542,2.355],[.698,.615,2.229],[.882,.784,1.936]],{radius:R,plate:.351,tail:2.387,fc:milk,rc:'#ff893c'})
}
crafts.push(foam)

// The ebony spool is suspended just inside two rails. The turning crank
// shares its pivot with the groove, the two red lines leave the top at
// two different tangency points to travel down the flanks.
function plumb(b){
 const [d,i,m,p,e]=inks[b.id],R=.387,wood='#96492a',soot='#191d29',red='#e12d28',silk='#f9a77b'
 const h=shell(b,[[-2.393,.224,.472,.389,.216,.019,.027],[-2.21,.553,.543,.439,.197,.036,.045],[-1.897,.613,.711,.529,.161,-.006,.039],[-.677,.631,.796,.609,.173,.059,.072],[.143,.642,.73,.572,.183,.057,.075],[.612,.629,.804,.678,.212,.026,.034],[1.321,.641,.819,.652,.22,-.028,.043],[2.124,.677,.677,.579,.201,.027,.045],[2.326,.567,.494,.432,.274,-.039,.081]],soot,d,{edge:i,under:m,flare:.038,fold:3.71,rim:e})
 glaze(b,[[-1.751,.063,.78,-.109,.028],[-1.228,.313,.924,-.193,.215],[-.618,.391,1.134,-.352,.025],[.018,.397,1.166,-.368,.049],[.344,.393,1.147,-.311,.059],[.938,.338,.881,-.177,.114]],'#24222d',red,'#3f2937',.021)
 b.pair(k=>{
  for(let [j,z] of axles(b).entries()){
   brow(b,z,R,m,d,{x:.833,height:j?.164:.143,width:.13,drop:.116,lean:-.197,rim:e,from:j?.203:-.052,to:j?1.063:.784})
   b.ribbon([[.824,.503,z-.467,.008],[.749,.805,z-.306,.056],[.713,.905,z,.098],[.669,.843,z+.342,.065],[.683,.727,z+.412,.007]],d,{shade:i})
  }
  b.ribbon([[.059,.338,-2.373,.084],[.467,.366,-2.324,.164],[.674,.402,-2.231,.12],[.921,.656,-1.949,.061],[.861,.84,-1.588,.004]],m,{shade:i,axis:'y'})
  b.ribbon([[.272,.491,-2.322,.019],[.427,.608,-2.073,.071],[.496,.818,-1.58,.117],[.535,.914,-1.048,.134],[.585,.781,-.567,.003]],wood,{shade:m})
  b.leaf([[.589,.72,-.91],[.707,.816,-.588],[.771,.749,-.238],[.84,.813,.455],[.76,.779,.811]],
   [[.73,.356,-.904],[.872,.251,-.592],[.904,.213,-.25],[.919,.257,.452],[.816,.369,.813]],i,{shade:m,bulge:.063,bow:.016})
  // A shallow measuring rule is laid into the black return.
  const side=(u,v)=>[.902+.041*sin(u*PI)-.047*v,.318+.029*u+.27*v,-.673+1.277*u-.108*v]
  b.add(11,4,side,soot,{shade:d})
  for(let j=0;j<=(b.lod?6:18);j++){
   const t=j/(b.lod?6:18)
   b.line([side(t,.12),side(t,j%3?.354:.69)],j%3?e:p,.008,{n:2,m:3})
  }
  stroke(b,t=>side(t,.773),e,.008)
  seamPath(b,[[.641,.616,.735],[.581,.911,1.253],[.581,.943,1.803],[.672,.824,2.096],[.779,.639,2.296]],wood,.072,{shade:m})
  b.ribbon([[.528,.642,.728,.046],[.5,.794,1.073,.123],[.566,1.001,1.786,.113],[.664,.882,2.152,.114],[.841,.737,2.356,.003]],d,{shade:wood})
  b.ribbon([[.108,.337,2.378,.071],[.397,.366,2.352,.122],[.757,.481,2.299,.108],[.954,.794,2.169,.007]],d,{shade:m,axis:'y'})
  seamPath(b,[[.138,.552,2.3],[.378,.64,2.198],[.546,.698,2.214],[.736,.688,2.257],[.892,.794,2.327]],e,.019,{shade:p})
 })
 // Profile about the X axis. The gold cap is outside the groove.
 b.adorn('spool',()=>{
  let o=[0,1.296,1.762],g={life:COIL}
  turn(b,o,Y,Z,[[0,-.462],[.073,-.456],[.087,-.39],[.104,-.376],[.238,-.348],[.248,-.277],[.172,-.251],[.145,.249],[.245,.276],[.233,.35],[.096,.373],[.074,.476],[0,.476]],wood,{...g,n:b.lod?14:31,shade:i})
  for(let j of [-1,1]){
   turn(b,o,Y,Z,[[.171,j*.278],[.248,j*.278],[.254,j*.295],[.251,j*.32],[.24,j*.328]],e,{...g,shade:p,n:b.lod?12:29})
   turn(b,o,Y,Z,[[.048,j*.447],[.079,j*.451],[.081,j*.477],[0,j*.481]],m,{...g,shade:e,n:b.lod?9:22})
  }
  turn(b,o,Y,Z,[[.167,-.267],[.197,-.246],[.183,-.066],[.19,.249],[.157,.263]],m,{...g,shade:red,n:b.lod?19:32})
  for(let j=0;j<(b.lod?2:4);j++){
   let turns=b.lod?3:5.263
   stroke(b,t=>{
    let a=TAU*(turns*t+.076*j),r=.196+.008*sin(t*7+j)
    return [-.236+.472*t,1.296+r*cos(a),1.762+r*sin(a)]
   },j%2?red:silk,.008,{...g,n:b.lod?39:116,m:4,shade:red})
  }
  join(b,[.485,1.348,1.762],[.026,.137,.026],soot,d,g)
  b.line([[.481,1.458,1.762],[.568,1.458,1.762],[.623,1.458,1.762]],m,.033,{...g,shade:e,m:b.lod?6:12})
 })
 // The silk leaves a clean, air-borne gap on both sides of the spool.
 b.pair(k=>{
  const pts=[ [.536,.752,-2.077],[.621,.988,-1.362],[.718,1.073,-.319],[.695,1.206,.718],[.581,1.507,1.207],[.317,1.594,1.574],[.248,1.525,1.748] ]
  b.adorn('cord '+k,()=>b.line(pts,red,.012,{n:b.lod?23:46,shade:silk,phase:k,life:WIRE}))
  b.oval([.521,.679,-2.076],[.086,.061,.059],e,{shade:p,n:12,m:6})
 })
 return finish(b,[[.025,.486,-2.412],[.318,.463,-2.387],[.595,.504,-2.299],[.841,.736,-1.944]],[[.095,.451,2.407],[.484,.486,2.384],[.779,.545,2.328],[.964,.699,2.238]],{radius:R,plate:.311,tail:2.412,fc:p})
}
crafts.push(plumb)

// A miniature, but entirely modelled, cliff pine. The long lower branch
// and the short crown occupy different depths on either side of the trunk.
function pine(b){
 const [d,i,m,p,e]=inks[b.id],R=.384,clay='#9c5534',bark='#563729',moss='#88ad59',gold='#f2ba71',milk='#e6e5ae'
 const h=shell(b,[[-2.354,.291,.446,.421,.284,.051,.06],[-2.12,.562,.576,.451,.232,.086,.041],[-1.595,.661,.719,.577,.183,.049,.025],[-.963,.667,.782,.611,.179,.025,.023],[-.387,.708,.741,.588,.178,.079,.084],[.485,.693,.774,.631,.221,.047,.081],[1.177,.641,.773,.694,.214,.099,.069],[1.962,.672,.742,.564,.189,-.071,.082],[2.304,.394,.521,.449,.287,-.062,.021]],m,d,{under:d,edge:i,rim:p,fold:2.698})
 glaze(b,[[-1.483,.111,.791,-.079],[-.866,.35,.944,-.215],[-.36,.454,1.127,-.341],[.071,.471,1.172,-.378],[.616,.433,.999,-.214],[1.146,.249,.798,-.082]],'#173938',gold,'#376250',.013)
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,d,m,{x:.816,height:.18,reach:.186,width:.139,drop:.126,lean:j?.204:-.165,rim:p,from:.077,to:1.044})
  b.ribbon([[.016,.339,-2.39,.067],[.397,.367,-2.299,.138],[.737,.466,-2.171,.13],[.842,.657,-1.984,.081],[.962,.907,-1.597,.008]],d,{shade:i,axis:'y'})
  b.ribbon([[.051,.444,-2.343,.031],[.291,.646,-2.063,.156],[.412,.774,-1.743,.147],[.538,.892,-1.151,.061],[.582,.83,-.79,.014]],i,{shade:m,bow:.308})
  seamPath(b,[[.051,.479,-2.364],[.362,.696,-2.035],[.487,.834,-1.733],[.599,.898,-1.218],[.641,.872,-.981]],p,.018,{shade:moss})
  for(let j=0;j<3;j++){
   const y=.091*j,x=j*.061
   b.ribbon([[.719,.427+y,-.837,.005],[.788+x,.269+y,-.537,.057],[.825+x,.261+y,.018,.074],[.808+x,.382+y,.412,.072],[.761+x,.592+y,.804,.036],[.661+x,.758+y,1.147,.001]],[clay,i,m][j],{axis:'y',shade:[gold,moss,p][j]})
  }
  b.ribbon([[.174,.399,2.303,.134],[.438,.537,2.245,.161],[.703,.593,2.157,.127],[.941,.873,1.823,.003]],i,{shade:d,axis:'y'})
  b.ribbon([[.037,.529,2.303,.012],[.314,.711,2.121,.102],[.604,.826,1.806,.134],[.702,.947,1.561,.059],[.721,1.032,1.316,.002]],i,{shade:moss})
 })
 // Shallow oval pot with a moulded rim and two bands of bare clay.
 const plate=(u,v)=>{
  let a=TAU*u,r=.854+.146*v
  return [.543*r*cos(a),.743+.17*v,1.594+.374*r*sin(a)]
 }
 b.add(b.lod?21:46,7,plate,bark,{shade:clay,grade:-1})
 for(let j of [.12,.846,1])stroke(b,t=>plate(t,j),j===1?clay:gold,j===1?.021:.008,{n:b.lod?22:54,full:true})
 b.oval([0,.897,1.594],[.538,.061,.37],d,{mode:WASH,shade:i})
 for(const [x,z,a,g] of [[.211,1.581,.211,.299],[-.293,1.573,.116,.176],[.406,1.651,.074,.123],[-.093,1.691,.124,.079]]){
  const fn=(u,v)=>{
   let r=(.968+.082*sin(9*u*TAU+13*z)-.251*v)*(1-v**5)
   let q=a*r*(.897+.122*cos(6*TAU*u+v*9))
   return [x+q*sin(TAU*u)+v*a*.36,.903+v*g, z+.74*q*cos(TAU*u)]
  }
  b.add(b.lod?11:29,b.lod?5:11,fn,'#435c58',{shade:'#98ac88',grade:-1})
 }
 let parts={life:FIR,phase:0}
 const trunk=[[-.106,.914,1.693,.071],[-.157,1.063,1.704,.069],[-.091,1.166,1.683,.057],[.062,1.237,1.661,.053],[.033,1.331,1.571,.038],[-.188,1.434,1.621,.026],[-.232,1.537,1.61,.013],[-.187,1.62,1.596,.004]]
 b.line(trunk,bark,.061,{...parts,m:b.lod?7:12,shade:d})
 if(!b.lod)for(let j=0;j<5;j++){
  let a=j*1.258
  let f=curve(trunk)
  stroke(b,t=>{let [x,y,z,w]=f(t);return [x+.964*w*cos(a+t*2),y,z+.964*w*sin(a+t*2)]},j%2?clay:d,.005,{...parts,n:34})
 }
 for(const [j,[x,y,z,span,index]] of [[-.621,1.247,1.54,.279,2],[.53,1.364,1.694,.334,3],[.227,1.551,1.424,.213,4],[-.273,1.664,1.574,.296,6],[-.384,1.486,1.888,.201,5],[.691,1.221,1.504,.211,3]].entries()){
  const [u,v,t]=trunk[index]
  b.line([[u,v,t,.031],[mix(u,x,.471),v-.023,mix(t,z,.673),.023],[x-.097,y-.069,z+.016,.015],[x,y,z,.006]],bark,.026,{...parts,shade:d})
  for(let n=0;n<3;n++){
   let ax=x+span*(n-1)*.577,az=z+.091*cos(n*2.14+j),ay=y+.019*sin(n*2.12+j)
   let r=span*(.647+.146*cos(n*3.02))
   b.line([[x-.097,y-.069,z+.016,.015],[ax,ay-.043,az,.009],[ax+.043,ay,az,.002]],d,.013,parts)
   b.oval([ax,ay,az],[r,.038+.047*r,r*.76],j%2?m:i,{...parts,shade:d,mode:WASH,n:b.lod?7:13,m:b.lod?4:6})
   const nBrush=b.lod?3:9
   for(let c=0;c<nBrush;c++){
    let a=TAU*c/nBrush+j*.273,dy=.074+.026*sin(a*3.271),xx=cos(a)*r,zz=sin(a)*r*.771
    b.ribbon([[ax,ay+.023,az,.006],[ax+xx*.79,ay+.054,az+.732*zz,.047],[ax+xx*1.179,ay+dy,az+1.16*zz,.001]],c%3?i:m,{life:FIR,phase:j*.59,range:1.08,axis:[-sin(a),.132,cos(a)],shade:c%2?p:moss,n:b.lod?3:6,m:3})
   }
  }
 }
 return finish(b,[[.041,.417,-2.411],[.36,.448,-2.334],[.708,.59,-2.19],[.883,.77,-1.905]],[[.037,.461,2.352],[.37,.558,2.291],[.777,.673,2.139],[.969,.854,1.864]],{radius:R,plate:.336,tail:2.363,fc:milk})
}
crafts.push(pine)
