import {turn} from './turning.js'
import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {curve,WASH,DRY,WINDOW,LIGHT,STOP,TRACE,JADE,LANTERN,STARRY,WEAVE} from './quill.js'
import {baseWash,canopy,seam} from './bones.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {NIB,BEAT,DANGLE,ORRERY,SLAT,FOLD_OUT,STRAW,ECHO,LEVER,PIPE,ACCORDION,TINT,SWAY,REEL,ORB} from './gestures.js'
import {axles,brow,finish,collar,circle,pipe,glass,seamPath} from './joinery.js'

// 41. A saddle between two ochre humps. The rocking load and hanging
// bells live well above the travel of the big wheels.
function camel(b){
 const [d,i,m,p,e]=inks[b.id],R=.457,clay='#bd6334',sand='#eab964',navy='#243b50'
 baseWash(b,.683,.517,2.062)
 b.ridge([[-2.311,.31,.581,-.197],[-2.033,.564,.803,-.26],[-1.344,.632,1.065,-.362],[-.978,.511,.866,-.262],[-.223,.611,.548,-.249],[.671,.655,.873,-.478],[1.427,.681,1.121,-.416],[2.104,.593,.74,-.216],[2.267,.364,.596,-.223]],i,{shade:m})
 glass(b,[[-.984,.328,.933,-.126],[-.531,.549,1.134,-.339],[-.137,.611,1.219,-.516],[.367,.524,1.203,-.457],[.852,.458,.996,-.154]],e,{shape:3.63})
 for(let a of [-1,1]){
  let high=a>0
  let top=high?1.501:1.294
  let front=high?.558:-2.247
  b.ridge([[front,.149,.811,-.092],[front+.297,.524,top-.19,-.478],[front+.66,.603,top,-.569],[front+.963,.528,top-.117,-.451],[front+1.391,.388,.806,-.187]],m,{shade:sand,life:30,phase:a,range:.336,shape:1.73})
  b.ribbon([[0,.887,front+.106,.273],[0,top-.072,front+.42,.34],[0,top+.007,front+.657,.344],[0,top-.163,front+1.011,.348],[0,.919,front+1.327,.231]],e,{mode:WEAVE,bow:.218,life:30,phase:a,range:.336})
 }
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,m,i,{height:.136,rim:p,drop:.115,width:.183,from:.041,to:.963})
  let A=[[.615,.934,-.906],[.667,.868,-.241],[.673,.88,.411],[.619,1.014,.875]]
  b.leaf(A,[[.754,.441,-.994],[.783,.267,-.392],[.777,.297,.579],[.795,.422,.97]],e,{shade:navy,mode:WEAVE,bulge:.163})
  let side=(u,v)=>[.853+.104*Math.sin(v*PI),.377+v*.495,(u-.5)*1.421]
  for(let j=0;j<4;j++){
   let s=.122+j*.25
   b.cut(circle(s,.5,.123,.509,4),[circle(s,.5,.078,.33,4)],side,j%2?sand:p,{mode:WEAVE,shade:m})
  }
  b.line(A,sand,.023)
  for(let j=0;j<3;j++){
   let z=-.634+j*.626
   b.line([[.72,.786,z],[.88,.588,z],[.759,.333,z]],i,.022)
  }
  for(let z of [-1.681,1.149]){
   let y=z<0?1.179:1.426
   b.ribbon([[.013,y+.198,z+.12,.027],[.254,y+.113,z+.076,.052],[.472,y+.012,z,.058],[.711,y-.17,z-.02,.049],[.892,.919,z+.121,.023]],i,{axis:'z',shade:clay})
   b.line([[.071,y+.191,z+.16],[.441,y+.032,z+.063],[.676,y-.124,z+.037],[.949,.919,z+.284]],p,.016)
  }
  let o={life:DANGLE,phase:1.252,range:1.106}
  b.line([[.271,1.339,1.749],[.55,1.252,1.889],[.621,1.095,1.942]],d,.012,o)
  pipe(b,[.619,1.102,1.954],[.62,.909,1.986],.041,.097,sand,i,{...o,lip:p})
  b.oval([.619,.875,1.987],[.031,.059,.033],p,{...o,n:9,m:5})
  b.ribbon([[.082,.361,2.294,.035],[.637,.419,2.18,.182],[.853,.881,1.993,.163],[.713,1.057,1.752,.018]],clay,{axis:'y',shade:i})
  split(b,[[.112,.567,-2.292,.019],[.451,.493,-2.28,.111],[.881,.572,-2.137,.094],[1.005,.868,-1.985,.015]],i,sand,{life:28,wind:0})
  split(b,[[.297,.889,1.676,.024],[.309,.744,2.048,.089],[.28,.664,2.247,.12],[.161,.541,2.407,.011]],e,p,{axis:'x',life:17,wind:.211})
 })
 return finish(b,[[.06,.636,-2.332],[.451,.634,-2.288],[.826,.614,-2.149],[1.029,.849,-1.931]],[[.039,.524,2.311],[.414,.548,2.279],[.717,.65,2.126],[.937,.859,1.999]],{radius:R,plate:.396,tail:2.337,fc:p})
}

// 42. The two golden panicles share a base but each seed has its own
// crease. Blades unfurl between the caryopses instead of a solid fender.
function harvest(b){
 const [d,i,m,p,e]=inks[b.id],R=.368,green='#6f953f',rice='#eeae3e',straw='#eee0a0'
 baseWash(b,.578,.439,2.039)
 b.ridge([[-2.39,.106,.369,.027],[-2.167,.446,.597,-.144],[-1.347,.617,.776,-.231],[-.613,.649,.678,-.241],[.563,.564,.538,-.183],[1.492,.693,.721,-.276],[2.022,.531,.623,-.199],[2.275,.177,.464,-.123]],i,{shade:green})
 glass(b,[[-1.159,.263,.77,-.153],[-.681,.43,1.004,-.237],[-.09,.533,1.163,-.513],[.493,.469,1.082,-.489],[1.369,.227,.753,-.146]],'#506746')
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{turnIn:.168,height:.078,reach:.178,width:.134,drop:.147,rim:p})
  let blade=(a,c,s,f=.39)=>{
   split(b,a,c,s,{phase:k*.083,life:7,range:f,wind:.13*f,axis:'y',hairs:1})
   seamPath(b,a.map(([x,y,z])=>[x+.02,y+.006,z]),straw,.009,{life:7,range:f,wind:.13*f,n:16})
  }
  blade([[.021,.309,-2.351,.003],[.477,.336,-2.243,.089],[.852,.617,-1.938,.143],[1.036,.863,-1.533,.072],[.926,1.133,-1.175,.004]],i,m)
  blade([[.288,.539,-1.964,.01],[.47,.77,-1.427,.119],[.463,.893,-.894,.078],[.264,1.121,-.261,.002]],green,straw)
  blade([[.884,.698,-.928,.006],[.834,.437,-.577,.147],[.692,.356,.091,.171],[.851,.589,.691,.141],[1.068,1.044,1.397,.041],[1.165,1.238,1.672,.001]],green,i,.81)
  blade([[.886,.356,-.914,.003],[.943,.234,-.061,.073],[.752,.414,.763,.113],[.673,.734,1.417,.156],[.792,.991,2.139,.043],[.924,1.021,2.473,.001]],i,m,.783)
  blade([[.057,.427,2.292,.017],[.37,.553,2.215,.141],[.812,.606,2.113,.152],[.916,.944,1.696,.089],[.877,1.077,1.224,.007]],i,green)
  let pts=[[.641,.704,.554],[.421,1.137,.844],[.403,1.402,1.288],[.476,1.421,1.794],[.621,1.218,2.066],[.741,.917,2.209]]
  let o={life:38,phase:1.331*k,range:.776}
  b.line(pts,rice,.023,{shade:p,...o})
  let a=curve(pts)
  let n=b.lod?8:14
  for(let j=0;j<n;j++){
   let [x,y,z]=a(.312+.671*j/(n-1)),dx=j%2?1:-1
   for(let l=0;l<(b.lod?1:2);l++){
    let w=.081-.023*l,t=.096+l*.056
    let tip=[x+dx*t,y-.176+.033*l,z+.107]
    b.ribbon([[x,y,z,.006],[x+dx*t*.673,y-.058,z+.039,w*.751],[x+dx*t,y-.116,z+.074,w*.592],[...tip,.004]],l?rice:p,{mode:WASH,shade:e,axis:'x',bow:.71,n:8,m:4,...o})
    if(!l&&!b.lod)b.line([[x,y,z],[x+dx*t,y-.09,z+.113],tip],rice,.009,{...o,n:7,m:3})
   }
  }
  flake(b,.643,1.211,2.083,rice,.039,.673)
 })
 return finish(b,[[.061,.387,-2.391],[.389,.41,-2.262],[.686,.581,-2.108],[.925,.846,-1.77]],[[.062,.464,2.341],[.412,.51,2.311],[.715,.59,2.225],[.898,.714,2.09]],{radius:R,plate:.337,fc:p})
}
export const workshop=[camel,harvest]

// 43. A complete parasol, set obliquely behind the driver. The web is
// scalloped in each bay. Its umbrella handle is visible below the rim.
function canopyRain(b){
 const [d,i,m,p,e]=inks[b.id],R=.364,wood='#ba6253',violet='#9e7bb7',ink='#584779'
 baseWash(b,.526,.474,2.116)
 b.ridge([[-2.393,.047,.392,-.075,.062],[-1.906,.773,.592,-.279],[-1.167,.737,.776,-.251],[-.398,.611,.653,-.293],[.553,.621,.59,-.182],[1.194,.698,.613,-.304],[2.182,.648,.482,-.116]],i,{shade:m})
 glass(b,[[-1.408,.25,.758,-.139],[-1.037,.462,.987,-.236],[-.543,.541,1.193,-.592],[.174,.524,1.141,-.462],[.727,.371,.883,-.247],[1.199,.15,.727,-.096]],m)
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,violet,{turnIn:.285,height:.067,reach:.227,rim:e,drop:.19,width:.203})
  b.ribbon([[.043,.324,-2.392,.017],[.423,.289,-2.243,.138],[.807,.484,-2.034,.134],[.914,.793,-1.697,.089],[.653,.839,-1.089,.004]],p,{shade:violet,axis:'y'})
  b.ribbon([[.713,.556,-1.227,.011],[.696,.393,-.643,.144],[.798,.409,.042,.189],[.852,.521,.582,.171],[1.006,.847,1.202,.003]],i,{axis:'y',shade:d})
  for(let j=0;j<4;j++){
   let t=.11*j
   b.ribbon([[.673+t*.18,.684,-.876+t,.002],[.801+t*.223,.573-.5*t,-.274,.067],[.849+t*.19,.628-.467*t,.37,.036],[.896,.873-.553*t,.912,.002]],j%2?p:m,{life:32,range:.476,phase:j*.917,axis:'y',mode:DRY,n:14})
  }
  split(b,[[.061,.437,2.271,.009],[.579,.441,2.206,.125],[.919,.576,1.921,.129],[.984,.764,1.317,.081],[1.031,.801,.89,.002]],m,p,{life:28,wind:0})
  b.line([[.051,.43,-2.339],[.41,.693,-1.733],[.477,.838,-1.102],[.387,1.094,-.358],[.298,1.05,.37],[.361,.798,.851]],e,.014,{shade:wood})
 })
 let pivot=[.023,1.377,1.852]
 const pt=(u,v,off=0)=>{
  let a=TAU*u,h=1-v,w=.92*v
  let q=1-.029*Math.sin(PI*u*16)**2
  let x=Math.cos(a)*w*q,t=Math.sin(a)*w*q
  let slope=-.356*v**1.42+.034*v*Math.sin(PI*u*16)**2+off
  return [x-.086*t+.023,1.377+.423*t+.094*x+.904*slope,1.852-.893*t+.438*slope-.047*x]
 }
 let o={life:SLAT,range:.883,phase:1}
 for(let l=0;l<16;l++){
  b.add(b.lod?5:13,b.lod?3:6,(u,v)=>pt((l+v)/16,u),l%3?m:p,{shade:l%5?(l%2?ink:violet):p,...o})
  let path=[0,.331,.552,.799,1.014].map(f=>pt(l/16,f,.015))
  b.line(path,l%4?wood:p,.012,{...o,n:12,m:4})
  b.add(2,5,(u,v)=>pt((l+v)/16,.923+.023*u,.019),p,{...o,mode:DRY})
  if(!b.lod&&l%3===0)pin(b,path.at(-1),.021,wood,p,l)
 }
 // Short wisteria clusters grow from a diagonal twig.
 b.line([pt(.122,.878,.026),pt(.126,.546,.035),pt(.213,.327,.033),pt(.328,.374,.028),pt(.389,.71,.021)],d,.012,{...o,n:12,m:4})
 if(!b.lod)for(let j=0;j<5;j++)for(let l=0;l<6;l++){
  let x=pt(.073+j*.042,.56-l*.061,.037)
  b.oval(x,[.032,.025,.044],l<2?d:violet,{...o,mode:WASH,shade:l<4?m:p,n:7,m:4})
 }
 b.line([[-.059,.651,.491],[-.103,.854,.979],[-.044,1.139,1.415],pivot,[.061,1.49,1.942]],wood,.037,{...o,shade:e})
 b.oval([.036,1.469,1.909],[.074,.065,.063],e,{...o,n:10,m:6})
 pendant(b,.879,1.195,1.717,.496,wood,e,3)
 return finish(b,[[.073,.449,-2.389],[.278,.463,-2.273],[.713,.615,-2.073],[.904,.777,-1.797]],[[.091,.443,2.32],[.388,.474,2.251],[.783,.57,2.173],[.973,.793,1.824]],{radius:R,fc:p,plate:.323})
}

// 44. Padded lozenges are sewn around three separate volumes. A little
// ball moves between the two shoulder pads, above the driver's head.
function embroidery(b){
 let [d,i,m,p,e]=inks[b.id],R=.399,gold='#ffc45e',sky='#4f619f'
 let colours=[m,e,i,gold,sky,m,'#b12e52','#287673',gold,sky,p,i]
 function pom(x,y,z,rx,ry,rz,stage=0){
  let n=stage?8:10,opts=stage?{life:ORB,range:1,phase:z}:{life:33,range:.191,phase:z}
  for(let j=0;j<n;j++){
   let point=(u,v,h=.0)=>{
    let a=PI*(u*.962+.019),q=(v-.5)*2,f=Math.sin(a)
    let angle=TAU*(j+v+.26*Math.cos(a))/n
    let vol=f*(.963+h+.118*(1-q*q))
    return [x+rx*vol*Math.cos(angle),y+ry*vol*Math.sin(angle),z+rz*Math.cos(a)]
   }
   let panels=b.lod?6:14
   let brocade=stage?['#e44230','#882135','#ef7545','#c83448','#90345b','#e64f31','#bd2651','#e88937']:colours
   b.add(panels,b.lod?3:6,(u,v)=>point(u,v),brocade[j],{...opts,mode:WEAVE,shade:brocade[(j+5)%n]})
   b.line(Array.from({length:11},(_,l)=>point(l/10,0,.013)),p,stage?.008:.016,{...opts,n:panels,m:4})
   if(stage&&!b.lod){
    // Double interlaced silk bands and a stitched rice grain. Both
    // belong to the same revolving ball as the brocade underneath.
    b.cut(circle(.51,.5,.173,.332,6),[circle(.51,.5,.102,.222,6)],
     (u,v)=>point(u,v,.026),j%2?gold:p,opts)
    for(let end of [.243,.759]){
     b.add(1,5,(u,v)=>point(end+.016*u,v,.02),gold,opts)
    }
   }else if(!stage){
    b.cut(circle(.534,.514,.211,.351,4),[circle(.537,.518,.139,.191,4)],(u,v)=>point(u,v,.048),p,opts)
    pin(b,point(.5,.5,.041),.022,gold,p)
   }
  }
 }
 baseWash(b,.576,.429,2.124)
 glass(b,[[-1.361,.362,.798,-.135],[-.752,.478,1.069,-.249],[-.139,.526,1.151,-.31],[.451,.534,1.148,-.408],[.968,.388,.852,-.126]],sky)
 pom(0,.631,-1.624,.746,.451,.713)
 pom(0,.801,1.514,.84,.636,.776)
 b.adorn("embroidered ball",()=>{
 pom(0,1.817,1.464,.188,.174,.188,1)
 const spin={life:ORB,phase:1.464}
 // Short silk knots at the two gathered poles.
 for(let s of [-1,1]){
  let z=1.464+s*.19
  b.oval([0,1.817,z],[.052,.052,.019],gold,{...spin,shade:e,mode:WEAVE,n:12,m:7})
  b.oval([0,1.817,z+.012*s],[.026,.026,.021],m,{...spin,shade:p,mode:JADE,n:10,m:6})
 }
 })
 b.pair(k=>{
  b.ribbon([[.239,1.395,1.416,.005],[.416,1.537,1.427,.036],[.451,1.681,1.453,.023],[.417,1.713,1.534,.003]],e,{axis:'y',shade:gold,mode:DRY,n:14,m:4,life:NIB,range:.21})
 })
 b.pair(k=>{
  b.leaf([[.427,.645,-1.087],[.498,.773,-.734],[.563,.806,-.366],[.542,.818,.146],[.463,.79,.51],[.406,.766,.878]],
    [[.44,.351,-1.089],[.544,.367,-.705],[.609,.326,-.299],[.597,.333,.227],[.558,.367,.593],[.555,.438,.943]],d,{shade:i,mode:WEAVE,bulge:.027})
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?i:e,j?m:i,{height:.119,width:.176,drop:.193,reach:.194,rim:gold})
  b.ribbon([[.011,.262,-2.314,.016],[.437,.326,-2.234,.076],[.832,.572,-2.011,.143],[.99,.882,-1.515,.086],[.831,.843,-.934,.002]],e,{axis:'y',shade:d})
  b.ribbon([[.726,.797,-1.17,.022],[.734,.688,-.707,.12],[.726,.529,.039,.21],[.734,.699,.614,.128],[.893,.87,1.181,.008]],m,{axis:'y',mode:WEAVE,shade:i})
  b.ribbon([[.027,.296,2.276,.051],[.516,.351,2.196,.113],[.864,.481,2.124,.15],[.989,.836,1.84,.027]],i,{axis:'y',shade:m})
  for(let j=0;j<3;j++){
   let t=.12*j
   b.line([[.459,.89,-1.121],[.711,.757,-.726],[.923,.467+t,-.277],[.94,.611-t,.081],[.81,.447+t,.507],[.627,1.057,1.271]],j?j===1?p:e:d,.022,{n:24,shade:j?gold:i,life:28,phase:j*.83})
  }
  for(let j=0;j<3;j++){
   let z=2.25-j*.059, x=.469+j*.147, y=1.122-j*.098
   b.line([[x*.843,y+.021,z-.21],[x,y+.051,z-.078],[x,y,z]],gold,.013,{n:7,m:5,shade:e})
   pendant(b,x,y,z,.412-j*.034,j===1?m:e,gold,4,.583+.011*j)
  }
 })
 for(let s of [-1,1]){
  let o=[0,s===1?.8:.631,s===1?2.289:-2.337]
  halo(b,o,6,gold,.172,.051,{life:28,phase:.18,sweep:.894})
  b.oval(o,[.104,.109,.054],m,{mode:WEAVE,shade:e,n:14,m:7})
 }
 return finish(b,[[.132,.383,-2.344],[.392,.45,-2.253],[.703,.499,-2.105],[.932,.807,-1.842]],[[.111,.391,2.349],[.399,.438,2.261],[.776,.617,2.156],[.997,.84,1.763]],{radius:R,fc:p,tail:2.358,plate:.307})
}
workshop.push(canopyRain,embroidery)

// 45. A long S-curve divides the body instead of a straight centre seam.
// Each half has its own shade, height, aperture and contrasting eye.
function infinity(b){
 const [d,i,m,p,e]=inks[b.id],R=.384,pale='#bbc7be',black='#1c2430'
 baseWash(b,.57,.543,2.058)
 glass(b,[[-1.043,.218,.759,-.066],[-.823,.413,.935,-.246],[-.253,.498,1.109,-.52],[.283,.478,1.136,-.503],[.821,.427,.927,-.296],[1.296,.157,.757,-.082]],m)
 for(let k of [-1,1]){
  let c=k<0?d:p,c2=k<0?i:pale,opp=k<0?p:d
  let a=[[.042,.448,-2.397],[.539,.641,-2.091],[.897,.798,-1.422],[.824,.678,-.697],[.613,.743,-.077],[.736,.781,.691],[1.081,.891,1.373],[.941,.759,1.957],[.476,.526,2.214],[.062,.453,2.302]]
  let mid=[[.0,.448,-2.394],[-.231,.71,-2.031],[-.153,.848,-1.569],[.24,.739,-.927],[.311,.536,-.152],[-.229,.747,.817],[-.266,.834,1.419],[.071,.816,1.931],[.206,.609,2.181],[.01,.447,2.298]]
  b.leaf(a.map(([x,y,z])=>[k*x,y,z]),mid,c,{shade:c2,bow:.061,n:b.lod?23:59,m:b.lod?6:13})
  b.side=k
  b.leaf([[.042,.421,-2.319],[.397,.563,-2.081],[.624,.748,-1.769],[.696,.763,-1.332],[.646,.602,-.876]],
    [[.042,.304,-2.286],[.396,.244,-2.058],[.481,.218,-1.658],[.538,.268,-1.31],[.593,.326,-.773]],black,{shade:i,bulge:.043})
  for(let z of axles(b))brow(b,z,R,c,c2,{height:.107,drop:.164,rim:opp,width:.161})
  split(b,[[.024,.393,-2.403,.024],[.557,.265,-2.226,.109],[.849,.443,-1.993,.126],[.916,.847,-1.546,.037],[.849,.896,-1.053,.001]],opp,m,{wind:.029,range:.157})
  split(b,[[.795,.764,-1.179,.009],[.873,.563,-.719,.142],[.765,.362,.114,.221],[.828,.486,.703,.159],[.979,.791,1.273,.074],[.886,1.006,1.624,.002]],c,c2,{life:1,range:.468,phase:k*2.13})
  b.line([[.845,.782,-1.169],[.974,.458,-.662],[.86,.306,.157],[.921,.454,.697],[.99,.797,1.14]],opp,.023)
  b.ribbon([[.015,.406,2.283,.051],[.441,.453,2.208,.151],[.872,.596,2.041,.167],[1.062,.724,1.844,.027]],c,{axis:'y',shade:c2})
  b.side=1
  b.oval([.411*k,.726,-1.819],[.103,.026,.11],opp,{mode:WASH,n:16,m:6})
 }
 const Y=1.333,Z=2.053,rad=.391,o={life:6,phase:Y,range:.371}
 b.adorn("two fish",()=>{
  for(let k of [-1,1]){
   let c=k<0?d:p,c2=k<0?i:pale,opp=k<0?p:d
   const f=(u,v,sign)=>{
    let h=-Math.cos(u*PI)
    let seam=Math.sign(h)*Math.sqrt(Math.max(0,.25-(Math.abs(h)-.5)**2))
    let half=Math.sin(u*PI)
    let x=(seam*(1-v)+k*half*v)
    return [x*rad,Y+h*rad,Z+sign*(.012+.053*(1.-h*h-x*x))]
   }
   for(let sign of [-1,1]){
    b.add(b.lod?32:68,b.lod?6:11,(u,v)=>f(u,v,sign),c,{shade:c2,...o})
    b.oval([0,Y-k*rad*.5,Z+sign*.052],[.066,.066,.016],opp,{mode:WASH,...o,n:19,m:9})
   }
  }
  turn(b,[0,Y,Z],[1,0,0],[0,1,0],[[.389,-.012],[.398,-.012],[.401,.003],[.397,.011],[.389,.012]],e,{...o,n:b.lod?40:91})
 })
 // Separate, counter-rotating brush bars. Each of the eight groups
 // has its own sequence of broken and unbroken lines.
 b.adorn("trigrams",()=>{
  const sign=[5,0,3,7,2,4,1,6]
  for(let j=0;j<8;j++){
   let angle=PI*.5-TAU*j/8
   for(let row=0;row<3;row++){
    let r=.439+row*.039
    let bars=(sign[j]>>row)&1?[[0,.101]]:[[-.061,.044],[.061,.044]]
    for(let [x,h] of bars)b.add(b.lod?3:7,2,(u,v)=>{
     let t=x+h*(2*u-1),q=r+.022*(v-.5)*(.823+.176*Math.sin(PI*u))
     return [q*Math.cos(angle)-t*Math.sin(angle),Y+q*Math.sin(angle)+t*Math.cos(angle),Z+.002*Math.sin(PI*v)]
    },j%2?e:p,{...o,shade:j%2?p:e,mode:DRY,range:-.231})
   }
  }
 })
 return finish(b,[[.043,.424,-2.401],[.339,.378,-2.375],[.662,.517,-2.174],[.917,.682,-1.918]],[[.084,.439,2.347],[.518,.413,2.264],[.719,.527,2.185],[1.024,.721,1.919]],{radius:R,plate:.31,tail:2.311,fc:p})
}

// 46. Two separate water wheels turn about a cross shaft. Buckets,
 // spokes and bamboo lashings all share one rigid transform per side.
function mill(b){
 const [d,i,m,p,e]=inks[b.id],R=.354,reed='#c38939',pith='#ebc36e',water='#2c8992'
 baseWash(b,.519,.523,2.128)
 b.ridge([[-2.355,.143,.419,-.112],[-1.997,.549,.621,-.157],[-1.443,.613,.712,-.264],[-.386,.471,.608,-.173],[.933,.562,.667,-.251],[1.419,.611,.693,-.238],[2.113,.469,.526,-.224],[2.258,.124,.45,-.109]],i,{shade:m})
 glass(b,[[-1.37,.272,.761,-.196],[-.856,.447,1.071,-.334],[-.213,.478,1.233,-.667],[.442,.461,1.154,-.496],[1.146,.264,.81,-.127]],water)
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,m,i,{turnIn:.173,height:.071,width:.126,reach:.172,rim:pith})
  b.ribbon([[.053,.381,-2.392,.013],[.537,.477,-2.217,.121],[.903,.592,-1.943,.118],[.779,.713,-1.172,.057],[.618,.327,-.68,.001]],m,{axis:'y',shade:e,mode:DRY})
  b.ribbon([[.065,.385,2.296,.011],[.47,.449,2.174,.149],[.894,.626,2.013,.138],[.971,.844,1.609,.051],[.799,.554,.679,.001]],i,{axis:'y',shade:m})
  const h=.806,z=.082,r=.614
  let move={life:REEL,phase:h,seed:z,range:1.94}
  for(let x of [.761,.947])collar(b,[x,h,z],[0,r,0],[0,0,r],.042,x===.761?i:pith,{...move,mode:WASH})
  b.oval([.853,h,z],[.171,.14,.141],reed,{mode:WASH,shade:p,n:13,m:7})
  for(let j=0;j<10;j++){
   let a=j*TAU/10
   const to=(x,u,t)=>[x,h+r*u*Math.cos(a+t),z+r*u*Math.sin(a+t)]
   b.line([to(.901,.104,0),to(.868,.54,.071),to(.906,1,.211)],j%2?pith:i,.02,{...move,m:4,n:6})
   let v=to(.814,.935,.112),w=to(.992,1,.295)
   pipe(b,v,w,.063,.077,j%3?m:pith,d,{...move,n:b.lod?6:9,lip:p})
   b.oval(w,[.023,.057,.052],j%2?e:water,{...move,n:7,m:4,mode:JADE})
  }
  b.line([[.451,.45,-.852],[.681,.806,.093],[.473,.543,.845]],pith,.046,{shade:reed})
  for(let j=0;j<2;j++){
   let x=.587+.169*j
   split(b,[[x,.69,.339,.01],[x+.028,.475,.892,.037],[x-.011,.716,1.343,.071],[x-.064,.865,1.716,.079],[x-.118,.841,2.115,.057],[x-.208,.572,2.321,.001]],water,j?p:e,{life:10,phase:j*1.216,range:.61,axis:'x',wind:.087})
   flake(b,x,.774,1.898,p,.026,.715)
   flake(b,x,.991,.583,e,.039,.81)
  }
  b.line([[.148,.602,-2.169],[.319,.767,-1.461],[.446,.973,-.837],[.428,1.136,-.193],[.37,1.075,.56],[.274,.741,1.207]],reed,.024,{shade:p})
 })
 for(let j=0;j<5;j++){
  let z=1.17+j*.204
  b.line([[-.553,.66,z],[-.122,.737,z],[.388,.674,z],[.562,.659,z]],reed,.032,{shade:pith,n:8})
 }
 return finish(b,[[.043,.426,-2.369],[.49,.442,-2.267],[.767,.595,-2.089],[.952,.781,-1.844]],[[.079,.462,2.302],[.381,.492,2.268],[.781,.543,2.142],[.98,.771,1.903]],{radius:R,plate:.312,tail:2.307,fc:e})
}
workshop.push(infinity,mill)

// 47. A compact dispatch rider. Two tied courier bags and a diagonal
// bamboo letter canister sling the load low on the outside of the frame.
function post(b){
 let [d,i,m,p,e]=inks[b.id],R=.411,twine='#efb267',leather='#863e2e',green='#43867f'
 baseWash(b,.638,.572,2.051)
 b.ridge([[-2.366,.263,.447,-.14],[-2.076,.616,.655,-.282],[-1.33,.664,.808,-.21],[-.619,.582,.756,-.327],[.731,.633,.745,-.236],[1.612,.747,.767,-.292],[2.217,.453,.617,-.201]],m,{shade:i,shape:3.47})
 canopy(b,[[-1.227,.24,.801,-.08],[-.828,.497,1.077,-.349],[-.346,.531,1.227,-.532],[.147,.497,1.24,-.527],[.658,.493,1.108,-.426],[.944,.411,.824,-.107]],{open:true,rail:leather,glaze:'#554551',fine:twine})
 b.pair(k=>{
  b.leaf([[.065,.42,-2.262],[.471,.581,-2.076],[.653,.776,-1.711],[.676,.797,-1.247],[.655,.629,-.851]],
   [[.065,.312,-2.229],[.397,.213,-2.069],[.583,.246,-1.688],[.589,.291,-1.26],[.619,.331,-.746]],d,{shade:i,bulge:.014})
  for(let z of axles(b))brow(b,z,R,m,i,{turnIn:.183,height:.101,width:.146,drop:.125,reach:.173,rim:twine})
  b.ribbon([[.074,.371,-2.401,.017],[.453,.37,-2.261,.133],[.891,.629,-1.936,.124],[.941,.923,-1.444,.081],[.708,.704,-.996,.031]],i,{axis:'y',shade:leather})
  b.ribbon([[.121,.368,2.252,.026],[.487,.491,2.199,.131],[.841,.548,2.099,.141],[.93,.851,1.779,.041],[.744,.763,1.19,.006]],i,{axis:'y',shade:leather})
  // Leather flap folds at the edge. A double line of saddle stitching.
  let bag=[[.669,.642,-.853],[.803,.817,-.557],[.889,.842,.017],[.843,.794,.504],[.669,.616,.788]]
  let low=[[.669,.531,-.853],[.863,.244,-.546],[.913,.201,-.037],[.862,.291,.553],[.681,.518,.789]]
  b.leaf(bag,low,leather,{bulge:.096,shade:i})
  let flap=bag.map(([x,y,z],j)=>[x+.137,y-.183-.074*Math.sin(j),z])
  b.leaf(bag,flap,m,{bulge:.109,bow:.077,shade:leather})
  b.line(flap,d,.025,{shade:twine})
  for(let z of [-.348,.338]){
   b.ribbon([[.492,.727,z,.031],[.781,.849,z,.038],[.994,.754,z,.038],[1.044,.532,z,.037],[.982,.292,z,.039],[.762,.207,z,.026]],d,{axis:'z',shade:twine})
   b.oval([1.047,.493,z],[.022,.057,.059],e,{mode:WASH,n:10,m:5})
  }
  split(b,[[.017,.526,-2.376,.009],[.134,.754,-1.911,.026],[.329,.834,-1.477,.089],[.428,.88,-1.089,.061],[.65,.943,-.574,.002]],e,p,{axis:'x',wind:0,range:.236})
  b.line([[.51,.609,.792],[.664,.866,1.211],[.682,1.008,1.811],[.588,.553,2.084]],twine,.036)
 })
 // The long ends of the unrolled letter lift clear of the canister.
 let letter=[[-.824,.813,1.175,.081],[.016,.994,1.344,.081],[.848,1.151,1.513,.081]]
 b.line(letter,p,.081,{shade:twine,n:12,m:16})
 b.line([[-.893,.91,1.694,.169],[-.115,1.103,1.768,.172],[.826,1.292,1.839,.169]],leather,.16,{shade:m,n:12,m:19})
 for(let x of [-.824,-.534,.403,.764]){
  let z=1.766+.086*x,y=1.116+.221*x
  let A=Array.from({length:20},(_,j)=>[x,y+.177*Math.cos(j*TAU/19),z+.177*Math.sin(j*TAU/19)])
  b.line(A,Math.abs(x)>.69?d:twine,.025,{n:18,m:4})
 }
 b.oval([.02,1.103,1.953],[.141,.137,.037],e,{mode:WASH,shade:i})
 halo(b,[.02,1.103,1.997],4,p,.079,.012,{sweep:.79})
 let band=[[-.357,1.15,1.41,.027],[-.381,1.341,1.647,.181],[-.179,1.329,1.899,.137],[-.116,1.452,2.122,.179],[-.388,1.529,2.513,.004]]
 split(b,band,p,twine,{life:17,phase:.521,range:.893,axis:'x',wind:.364})
 split(b,[[.262,1.184,1.712,.009],[.354,1.047,1.911,.046],[.292,.867,2.112,.086],[.692,.633,2.379,.041],[.767,.713,2.561,.002]],e,p,{wind:.301,range:.627,axis:'x'})
 return finish(b,[[.052,.487,-2.392],[.459,.466,-2.283],[.824,.68,-2.12],[.944,.833,-1.802]],[[.081,.531,2.274],[.497,.538,2.263],[.737,.631,2.179],[.942,.779,1.965]],{radius:R,plate:.353,fc:p})
}

// 48. Alternating square and diamond folds surround an ember-lit core.
// Sliders approach and retreat with the moving folds rather than floating.
function bellows(b){
 let [d,i,m,p,e]=inks[b.id],R=.386,cedar='#7a3e2e',heat='#ffb341'
 baseWash(b,.49,.531,2.134)
 b.ridge([[-2.37,.289,.321,-.041],[-2.092,.696,.542,-.23],[-1.45,.677,.746,-.339],[-.441,.518,.473,-.226],[.653,.519,.533,-.217],[1.278,.731,.821,-.266],[2.233,.536,.471,-.133]],cedar,{shade:d,shape:3.41})
 glass(b,[[-1.332,.381,.753,-.071],[-.853,.481,.987,-.269],[-.514,.524,1.122,-.511],[.074,.498,1.12,-.508],[.62,.392,.986,-.311],[1.11,.313,.64,-.071]],'#804446',{shape:4.47})
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,d,m,{turnIn:.218,height:.113,drop:.181,rim:p,width:.196,lean:.117})
  let move={life:ACCORDION,phase:0,range:.831}
  for(let j=0;j<8;j++){
   let z=-.813+j*.203
   for(let l of [0,1]){
    let sheet=(u,v)=>{
     let v1=v*2-1,q=l?1-u:u,h=.211+.088*q
     return [.765+.214*q-.115*Math.abs(v1)**2,.544+h*v1,z+.104*(u+l)]
    }
    b.add(3,b.lod?4:8,sheet,l?d:m,{...move,shade:l?i:d,mode:WASH})
    if(!l)b.line([[.661,.335,z],[.794,.535,z],[.661,.761,z]],heat,.014,{...move,n:5,mode:LANTERN})
    b.add(3,3,(u,v)=>{
     let a=sheet(u,1)
     return [a[0]-.214*v,a[1]-.091*v,a[2]]
    },l?i:m,{...move,shade:d})
   }
  }
  b.line([[.811,.331,-1.259],[.881,.261,-.696],[.931,.193,.089],[.843,.213,.735],[.799,.451,1.114]],cedar,.042,{shade:p})
  b.ribbon([[.026,.281,-2.36,.074],[.611,.253,-2.24,.119],[.809,.578,-2.026,.156],[.987,.897,-1.411,.071],[.835,.742,-.847,.007]],d,{axis:'y',shade:m})
  b.ribbon([[.092,.318,2.234,.053],[.488,.427,2.191,.146],[.838,.568,2.082,.17],[.986,.869,1.756,.031]],i,{axis:'y',shade:m})
  split(b,[[.054,.334,-2.396,.009],[.248,.647,-1.892,.066],[.307,.827,-1.469,.047],[.373,.906,-1.103,.004]],m,e,{axis:'x',range:.103,wind:0})
  for(let j=0;j<3;j++){
   let x=.117+.207*j
   pipe(b,[x,.713,1.549],[x,.782+.127*j,2.224-.054*j],.133,.114,i,d,{lip:heat,n:14})
   b.oval([x,.759+.127*j,2.094-.054*j],[.07,.063,.077],e,{mode:LANTERN,life:33,phase:j*.761,n:13,m:6})
   split(b,[[x,.777+.127*j,2.18,.019],[x+.027,.899+.108*j,2.234,.048],[x-.024,1.054+.118*j,2.307,.035],[x+.093,1.169+.052*j,2.393,.001]],e,p,{life:21,phase:1.32*j,range:.68,wind:.302,axis:'x',hairs:0})
  }
  b.line([[.604,.771,.79],[.638,1.072,1.079],[.664,1.098,1.496],[.739,.715,1.982]],m,.046,{shade:cedar})
 })
 b.line([[-.734,1.075,1.147],[0,1.073,1.147],[.739,1.073,1.147]],cedar,.039)
 return finish(b,[[.112,.322,-2.394],[.449,.334,-2.303],[.716,.467,-2.214],[.893,.658,-2.102]],[[.122,.43,2.329],[.381,.478,2.274],[.839,.578,2.166],[1.037,.69,1.949]],{radius:R,plate:.316,tail:2.325,fc:heat})
}
workshop.push(post,bellows)
