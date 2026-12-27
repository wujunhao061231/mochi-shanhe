import {PI,TAU} from '../util.js'
import {mix,clamp,smooth} from '../data.js'
import {inks} from '../washField.js'
import {curve,WASH,DRY,WINDOW,LIGHT,STOP,TRACE,JADE,LANTERN,STARRY,WEAVE,NACRE} from './quill.js'
import {baseWash,canopy,seam} from './bones.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {NIB,BEAT,DANGLE,ORRERY,SLAT,FOLD_OUT,STRAW,ECHO,LEVER,PIPE,ACCORDION,TINT,SWAY,REEL,BEAD,WEIGH} from './gestures.js'
import {axles,brow,finish,collar,circle,pipe,glass,seamPath} from './joinery.js'
import {turn} from './turning.js'
import {rib,join,band,emboss} from './inlay.js'
const {sin,cos,abs,sqrt,max,min}=Math
import {HORN,FLIGHT,FINS,LANTERN_FRAME,LOCK} from './kinetic.js'

// 65. Draw the limbs and their lashings from the same recurved line.
// Bowstring and nock share the displacement at full draw.
function archery(b){
 const [d,i,m,p,e]=inks[b.id],R=.368,bronze='#c29047',rufous='#b04434',bone='#ffe2ab'
 baseWash(b,.55,.463,2.129)
 b.ridge([[-2.456,.031,.416,-.029],[-2.207,.384,.618,-.142],[-1.813,.536,.641,-.166],[-1.404,.596,.791,-.319],[-.386,.683,.734,-.292],[.282,.63,.759,-.288],[1.274,.71,.734,-.266],[1.989,.638,.689,-.319],[2.248,.327,.44,-.117]],i,{shade:d,shape:1.79})
 glass(b,[[-1.575,.098,.749,-.032],[-1.034,.344,.931,-.173],[-.391,.485,1.136,-.516],[.09,.473,1.127,-.411],[.691,.323,.847,-.141],[1.133,.17,.789,-.141]],'#39716b',{shape:1.91})
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?d:i,m,{height:.109,width:.145,reach:.139,drop:.176,rim:j?e:p,lean:j?-.3:.33})
  split(b,[[.031,.441,-2.419,.007],[.304,.547,-2.153,.071],[.574,.688,-1.927,.148],[.945,.737,-1.786,.096],[1.062,.953,-1.131,.001]],m,p,{axis:'y',range:.092,wind:.016})
  b.leaf([[.132,.661,-1.857],[.529,.904,-1.173],[.672,.751,-.372],[.841,.866,.517],[.841,.817,.998]],
   [[.493,.327,-2.011],[.812,.616,-1.216],[.871,.257,-.412],[.848,.477,.318],[.672,.538,1.116]],d,{shade:i,bulge:.097})
  b.line([[.041,.612,-2.231],[.307,.741,-1.765],[.487,.934,-.937],[.493,.979,-.319],[.434,.893,.305],[.227,.814,.792]],e,.012,{shade:bone})
  split(b,[[.661,.656,-1.075,.003],[.891,.448,-.841,.127],[.953,.234,-.023,.097],[.942,.364,.534,.068],[.884,.826,1.177,.018],[.932,.914,1.312,.001]],m,i,{axis:'y',range:.213})
  b.ribbon([[.192,.466,2.225,.061],[.592,.54,2.124,.146],[.864,.586,2.028,.129],[1.044,.804,1.644,.017]],d,{axis:'y',shade:m})
  b.line([[.238,.567,2.107],[.486,.727,1.9],[.513,.896,1.341],[.409,1.048,1.133],[.241,1.118,1.059]],bronze,.014,{shade:bone})
  split(b,[[.45,.596,2.162,.003],[.542,.758,2.058,.043],[.619,.95,1.7,.061],[.666,.943,1.512,.005]],rufous,e,{axis:'x',wind:.061,range:.22})
  b.line([[.15,.534,2.157],[.392,.807,1.831],[.35,1.024,1.226],[.177,1.151,1.031]],i,.053,{shade:e})
  // Two feather barbs run the length of each sill.
  for(let j=0;j<4;j++){
   let z=.082+j*.175
   b.ribbon([[.727,.618,z-.527,.002],[.837,.729,z-.245,.045],[.887,.791,z,.034],[.911,.829,z+.162,.003]],j===3?e:p,
    {mode:DRY,shade:j===2?rufous:m,axis:'y',life:2,range:.219,phase:j*.63,wind:.08})
  }
  let curve0=curve([[.011,1.153,1.037,.054],[.228,1.16,1.129,.048],[.491,1.141,1.194,.061],[.814,1.117,1.725,.047],[1.02,1.212,1.909,.029],[1.143,1.296,1.84,.019]])
  const bow=(t,v,h=0)=>{
   let [x,y,z,r]=curve0(t)
   let a=v*TAU
   return [x+sin(a)*r*.11,y+cos(a)*(r+h),z+sin(a)*(.63*r+h)]
  }
  const limb={life:HORN,phase:0}
  b.add(b.lod?22:51,b.lod?6:12,(u,v)=>bow(u,v),d,{...limb,shade:bronze})
  b.add(b.lod?22:51,3,(u,v)=>bow(u,.076+.207*v,.003),e,{...limb,shade:p,mode:TRACE})
  for(let j of [.127,.432,.749,.926]){
   let n=b.lod?1:4
   for(let l=0;l<n;l++)b.add(2,b.lod?6:11,(u,v)=>bow(j+(l+.822*u)*.045/n,v,.002+.007*Math.sin(u*PI)),l===2?goldLeaf(j):j<.2?rufous:e,{...limb,shade:j===.749?rufous:bone,mode:WEAVE})
  }
  // A raised nocking point, two red servings close to the horns.
  b.line([[.036,1.297,2.103],[.571,1.297,1.9715],[1.143,1.296,1.84]],bone,.0068,{life:HORN,phase:1,n:21,m:4})
  b.line([[.986,1.297,1.877],[1.143,1.296,1.84]],rufous,.0128,{life:HORN,phase:1,n:7,m:5})
 })
 function goldLeaf(t){return t<.52?bronze:p}
 b.adorn("white goose arrow",()=>{
  let o={life:FLIGHT}
  b.line([[0,1.297,.329],[0,1.297,2.092]],bronze,.019,{...o,n:18,m:7,shade:bone})
  let arrow=[[0,-.167],[.107,.107],[.046,.082],[0,.128],[-.046,.082],[-.107,.107]]
  for(let s of [-1,1]){
   b.line([[.007*s,1.297,2.061],[.018*s,1.297,2.091],[.024*s,1.297,2.115]],p,.008,{...o,n:7,m:5})
   b.cut(arrow,[],(x,z)=>[x,1.297+s*.012,.347+z],s===1?p:m,o)
   b.line([[0,1.297+s*.019,.208],[0,1.297+s*.019,.484]],i,.008,{...o,n:6})
   b.add(17,4,(u,v)=>[s*(.01+(.106+.058*sin(u*PI))*v),1.297+(.096+.031*sin(u*PI))*v,1.608+u*.354+.107*v],p,{...o,grade:-1,shade:m})
   for(let j=0;j<5;j++){
    let z=1.672+.057*j
    b.line([[.016*s,1.31,z],[s*.138,1.405,z+.081]],j===3?rufous:e,.004,{...o,n:4,m:3})
   }
  }
 })
 return finish(b,[[.046,.383,-2.421],[.36,.437,-2.198],[.739,.653,-1.968],[1.023,.812,-1.63]],
   [[.09,.467,2.296],[.504,.518,2.241],[.864,.672,2.114],[.989,.814,1.827]],{radius:R,fc:p,tail:2.333,plate:.353})
}
export const bowLake=[archery]


// 66. A blunt whale brow, low gill pleats and a forked fluke. Both
// faces of the tail share the same travelling flex as the spine.
function northernSea(b){
 const [d,i,m,p,e]=inks[b.id],R=.395,belly='#9ce1d3',sea='#155571',foam='#edf6d8'
 baseWash(b,.733,.536,2.117)
 b.ridge([[-2.384,.243,.586,-.081,.21],[-2.22,.819,.802,-.293,.238],[-1.574,.917,.913,-.291,.084],[-.757,.765,.842,-.386],[.292,.817,.711,-.282],[1.271,.715,.786,-.249],[1.757,.528,.774,-.284],[2.292,.21,.553,-.102]],m,{shade:d,shape:2.149})
 b.ridge([[-2.396,.161,.458,.056,.079],[-2.201,.672,.289,.171,.139],[-1.716,.711,.239,.17,.054],[-.174,.761,.175,.263],[1.641,.619,.251,.134],[2.221,.087,.408,.082]],p,{shade:i,shape:2.123})
 glass(b,[[-1.48,.277,.857,-.082],[-1.036,.613,1.104,-.323],[-.249,.667,1.238,-.546],[.675,.543,1.05,-.363],[1.255,.217,.789,-.091]],'#1a4e63',{shape:2.122})
 let caudal={life:FINS,range:1}
 b.ridge([[.723,.367,.968,-.129],[1.273,.331,.986,-.176],[1.616,.217,1.019,-.194],[1.864,.168,1.077,-.131],[2.116,.333,1.092,-.064]],i,{...caudal,shade:m})
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,m,j?i:p,{height:.101,drop:.148,reach:.163,width:.162,rim:belly,lean:-.247})
  let low=curve([[.188,.862,1.416],[.361,1.112,1.69],[.711,1.071,1.846],[1.062,1.159,2.016],[1.269,1.43,2.499]])
  let high=curve([[.012,1.081,2.047],[.185,1.146,2.25],[.416,1.091,2.479],[.895,1.262,2.422],[1.269,1.43,2.499]])
  let back=(u,v)=>{
   let [x,y,z]=low(u),[X,Y,Z]=high(u)
   return [mix(x,X,v),mix(y,Y,v)+.029*sin(PI*v),mix(z,Z,v)]
  }
  for(let side of [-1,1])b.add(b.lod?19:42,b.lod?6:14,(u,v)=>{
   let a=back(u,v);a[1]+=side*.076*sin(PI*v)*(1.-u*u)
   return a
  },side<0?belly:d,{...caudal,shade:side<0?foam:m,grade:-1})
  rib(b,back,0,foam,.011,caudal);rib(b,back,1,p,.016,caudal)
  for(let j=0;j<6;j++){
   let a=.061+j*.129
   let form=(t,v)=>{
    let u=a+.173*t,point=back(u,t),s=sin(t*PI)
    return [point[0]+(v-.5)*.017*s,point[1]+.077*s*(1-u*u)+.0038+.009*(v-.5),point[2]]
   }
   b.add(b.lod?9:21,2,form,j%2?i:e,{...caudal,mode:DRY,shade:p})
  }
  let fin=(u,v)=>{
   let s=sin(u*PI)**.695
   return [.686+.517*u+.037*s*v,.698-.226*s+.375*u+.079*s*v,-1.023+1.717*u+.577*s*v]
  }
  b.add(23,8,fin,m,{...caudal,grade:-1,shade:p,mode:DRY})
  rib(b,fin,.07,foam,.018,caudal)
  for(let j=0;j<4;j++){
   let q=.076*j
   b.ribbon([[.156,.466-q*.49,-2.267,.007],[.588,.444-q*.416,-2.114,.021],[.814,.514-q*.626,-1.916,.001]],j%2?d:sea,{axis:'y',shade:belly})

  }
  let pleat=(u,v)=>{
   let h=sin(u*PI)
   return [.716+.216*sin(PI*v)*h+.061*h,.764-.527*v-.076*sin(u*PI),-1.061+u*1.969+v*v*.21]
  }
  b.add(b.lod?16:31,b.lod?6:12,pleat,i,{shade:belly,grade:-1})
  for(let j=0;j<6;j++){
   let z=.089+j*.083
   b.add(b.lod?7:15,4,(u,v)=>{
    let [x,y,t]=pleat(z+.118*u*u+(v-.5)*.053*sin(PI*u),u)
    return [x+.019*sin(v*PI)+.003,y,t]
   },j%2?p:e,{shade:m,mode:DRY})
  }
  let neck=curve([[.325,.798,1.192],[.392,.892,1.454],[.291,.848,1.913],[.367,.706,2.16],[.066,.535,2.274]])
  b.add(23,7,(u,v)=>{
   let [x,y,z]=neck(u)
   return [x*v,y-.116*v*v,z-.061*v]
  },d,{shade:m,life:FINS,range:.33})
  let spine=[[.056,.583,2.247,.004],[.277,.686,2.134,.037],[.337,.851,1.651,.073],[.277,.963,1.331,.061],[.316,1.04,1.096,.003]]
  b.ribbon(spine,m,{shade:e,mode:DRY,axis:'x',life:FINS,range:.41})
  for(let t=0;t<5;t++){
   let a=back(.074+t*.113,.865-.29*sin(t*2.78))
   let h=.014+.009*cos(2*t)
   b.oval([a[0],a[1]+.061,a[2]],[h,h*.512,h],p,{...caudal,mode:JADE,n:7,m:4})
  }
  b.oval([.729,.741,-1.921],[.091,.054,.149],d,{shade:i,mode:JADE})
  b.oval([.776,.758,-1.989],[.04,.031,.064],foam,{mode:LIGHT,n:12,m:6})
  split(b,[[.232,.712,2.123,.005],[.429,.809,1.573,.067],[.646,.778,1.233,.142],[.802,.644,.616,.087],[.707,.609,.313,.004]],m,belly,{life:FINS,axis:'y',range:.337,wind:.03})
  b.ribbon([[.043,.383,2.319,.012],[.337,.441,2.232,.107],[.851,.571,2.162,.138],[.983,.807,1.841,.008]],i,{axis:'y',shade:m})
  b.line([[.058,.391,2.284],[.334,.671,2.226],[.502,.722,2.101],[.658,.647,1.815],[.717,.641,1.422]],p,.043,{shade:i})
 })
 return finish(b,[[.369,.522,-2.338],[.526,.621,-2.29],[.822,.769,-2.057],[.982,.808,-1.703]],[[.16,.551,2.308],[.521,.631,2.281],[.814,.71,2.076],[.954,.852,1.751]],{radius:R,fc:belly,tail:2.322,plate:.376,rc:'#df5356'})
}
bowLake.push(northernSea)


// Three tiny cut-paper silhouettes in the hexagonal lantern. All
// strokes use the same panel coordinate system as the silk behind them.
function shadowPlay(b,index,map,o,ink,amber){
 const form=(line,c=ink)=>b.cut(line,[],(x,y)=>map(x,y,.006),c,o)
 const hair=(line,w=.005,c=ink)=>b.line(line.map(([x,y])=>map(x,y,.009)),c,w,{...o,n:line.length*2,m:3})
 if(index===1){
  form([[.049,.117],[.378,.793],[.481,.691],[.591,.378],[.762,.516],[.936,.121]])
  form([[.271,.082],[.513,.504],[.619,.456],[.742,.666],[.953,.082]],'#9b4020')
  hair([[.548,.644],[.652,.681],[.79,.645],[.89,.681]],.006,amber)
  hair([[.088,.235],[.284,.273],[.344,.219],[.563,.267]],.009,amber)
 }else{
  const horse=index===2
  form([[.099,.597],[.145,.466],[.296,.56],[.472,.523],[.602,.554],[.676,.744],[.797,.748],[.905,.652],[.854,.586],[.732,.628],[.699,.39],[.529,.345],[.31,.389],[.182,.451]])
  form([[.228,.495],[.317,.398],[.273,.312],[.412,.112],[.333,.111],[.159,.305]])
  form([[.521,.451],[.719,.473],[.872,.319],[.713,.217],[.741,.309],[.672,.337],[.592,.342]])
  hair([[.238,.454],[.205,.278],[.094,.196]],.009)
  hair([[.626,.419],[.625,.288],[.763,.127]],.01)
  if(horse){
   form([[.217,.543],[.064,.744],[.079,.53],[.023,.376],[.166,.459]])
   form([[.562,.481],[.541,.733],[.759,.77],[.607,.596]])
   hair([[.681,.709],[.661,.829],[.746,.72]],.012)
   hair([[.251,.518],[.45,.392],[.624,.495]],.009,amber)
  }else{
   for(let s of [-1,1]){
    hair([[.722,.716],[.698,.817],[.698+s*.112,.892],[.689+s*.212,.917]],.006)
    hair([[.706+s*.121,.887],[.747+s*.115,.95]],.0055)
   }
  }
  if(!b.lod)b.oval(map(.801,.671,.015),[.009,.009,.009],amber,{...o,n:6,m:4})
 }
}
function lanternWheel(b){
 const [d,i,m,p,e]=inks[b.id],R=.362,red='#ad2924',fine='#ffeac0',cherry='#611932'
 baseWash(b,.682,.526,2.094)
 b.ridge([[-2.301,.357,.448,-.073,.051],[-2.051,.776,.622,-.19,.144],[-1.356,.721,.762,-.179],[-.388,.755,.82,-.432],[.548,.712,.79,-.241],[1.227,.671,.748,-.194],[1.997,.821,.673,-.136,-.139],[2.286,.492,.457,-.078]],i,{shade:red,mode:WEAVE,shape:3.7})
 canopy(b,[[-1.114,.361,.784,-.121],[-.757,.517,1.123,-.297],[-.334,.621,1.223,-.456],[.354,.531,1.137,-.367],[1.021,.416,.8,-.127]],{rail:d,glaze:'#814137',fine:e,arch:4.35})
 const mid=1.601,base=.926,h=.467,hex=TAU/6,r=.491
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,d,j?i:red,{reach:.172,height:.153,drop:.136,rim:e,width:.164})
  // Glass and silk panels wrap a gently convex waist.
  let panel=(u,v)=>[.739+.156*sin(u*PI)+.034*sin(PI*v),.344+.386*v+.166*(2*u-1)**2,-.984+1.982*u]
  b.add(27,8,panel,m,{mode:LANTERN,shade:p,grade:-1})
  for(let v of [0,1])rib(b,panel,v,e,.019)
  for(let u of [.095,.247,.5,.753,.905]){
   let path=Array.from({length:7},(_,j)=>panel(u,j/6))
   b.line(path,i,.019,{n:7,shade:d})
  }
  b.ribbon([[.072,.405,-2.29,.041],[.424,.52,-2.23,.141],[.717,.769,-2.063,.094],[1.032,.741,-1.882,.038],[1.074,.904,-1.431,.003]],red,{shade:m,axis:'y'})
  b.line([[.02,.552,-2.286],[.282,.67,-1.846],[.395,.763,-1.338],[.535,.906,-1.041],[.473,1.124,-.669]],e,.015)
  b.ribbon([[.181,.376,2.297,.024],[.47,.419,2.291,.117],[.851,.649,2.113,.148],[.931,.898,1.726,.067],[.79,.83,1.16,.009]],d,{shade:m,axis:'y'})
  b.line([[.215,.589,2.174],[.533,.774,2.079],[.737,.959,1.769],[.708,1.236,1.576],[.779,1.416,1.514]],red,.039,{shade:e})
  pendant(b,.782,1.431,1.513,.348,red,e,4,.52)
  split(b,[[.718,.979,1.799,.002],[.946,1.02,1.843,.061],[1.08,1.041,1.99,.041],[1.013,.966,2.371,.002]],red,e,{axis:'y',range:.364,wind:.166})
 })
 // Rails and lamp foot remain stationary as the outer cage revolves.
 turn(b,[0,.791,mid],[1,0,0],[0,0,-1],[[.031,-.138],[.448,-.063],[.523,.052],[.471,.079],[.169,.091],[.031,-.138]],d,{shade:e,n:30})
 b.adorn("lantern cage",()=>{
  let o={life:LANTERN_FRAME,phase:mid}
  for(let j=0;j<6;j++){
   const a=j*hex
   let surface=(u,v,dz=0)=>{
    let x=(u-.5)*r,z=r*.8660254+dz
    return [x*cos(a)+z*sin(a),base+h*v,mid+z*cos(a)-x*sin(a)]
   }
   b.add(b.lod?6:13,b.lod?5:10,(u,v)=>surface(u,v),p,{...o,shade:m,mode:LANTERN})
   b.line([surface(0,-.04),surface(0,.51),surface(0,1.02)],red,.021,{...o,n:6,m:6,shade:d})
   for(let v of [.012,.976])b.line([surface(0,v),surface(1,v)],e,.012,{...o,n:4,m:5})
   if(j%2===0)shadowPlay(b,j/2,surface,o,d,p)
   else{
    for(let t of [0,1])b.cut(circle(.5,.5,.243-.056*t,.34-.078*t,4),[circle(.5,.5,.211-.056*t,.292-.078*t,4)],(x,y)=>surface(x,y,.009),t?red:i,o)
   }
  }
  turn(b,[0,base+h,mid],[1,0,0],[0,0,-1],[[.014,.143],[.28,.096],[.532,.015],[.552,.01],[.545,-.016],[.462,-.019],[.027,.061],[.014,.143]],red,{...o,shade:d,mode:WEAVE,n:36})
  band(b,[0,base+h,mid],.551,.021,e,p,o)
  b.oval([0,base+h+.151,mid],[.063,.076,.063],e,{...o,mode:JADE,shade:fine,n:16,m:8})
 })
 return finish(b,[[.089,.391,-2.333],[.384,.466,-2.263],[.739,.654,-2.144],[.91,.784,-1.893]],[[.093,.538,2.326],[.378,.578,2.289],[.718,.573,2.222],[.934,.821,1.843]],{radius:R,fc:p,tail:2.328,plate:.355})
}
bowLake.push(lanternWheel)


// 68. Six interleaved pieces. Two bars share each axis, each bar has
// two reduced end tenons. The central cavity is real. Keep radial, not
// axial, travel so the three perpendicular pairs can never cross.
function mortise(b){
 const [d,i,m,p,e]=inks[b.id],R=.424,tang='#bc7840',willow='#356459',sap='#a77a45'
 baseWash(b,.764,.493,2.116)
 b.ridge([[-2.369,.471,.46,-.109,.054],[-2.24,.726,.642,-.121,.081],[-1.827,.839,.807,-.162,.082],[-.772,.744,.846,-.283],[.282,.732,.741,-.182],[.994,.687,.621,-.207],[1.716,.741,.646,-.117],[2.24,.614,.53,-.176]],d,{shade:willow,shape:4.667})
 glass(b,[[-1.286,.441,.821,-.121],[-.921,.557,1.15,-.283],[-.589,.596,1.238,-.447],[.212,.622,1.224,-.464],[.597,.578,.974,-.258],[.791,.466,.729,-.211]],'#486058',{shape:4.151})
 b.pair(k=>{
  for(let [j,z] of axles(b).entries()){
   brow(b,z,R,i,tang,{height:.151,width:.192,drop:.174,reach:.184,rim:p})
   b.line([[.941,.543,z-.563],[1.015,.848,z-.412],[.99,1.012,z],[1.016,.91,z+.348],[.943,.617,z+.578]],willow,.038,{shade:e})
  }
  b.ribbon([[.048,.408,-2.352,.007],[.469,.491,-2.31,.181],[.911,.698,-2.003,.089],[1.049,.931,-1.522,.024],[.988,.917,-1.244,.004]],m,{axis:'y',shade:i})
  b.leaf([[.62,.765,-1.176],[.832,.792,-.522],[.783,.837,.322],[.682,.772,.786],[.828,.873,1.192]],[[.83,.619,-.962],[.836,.262,-.523],[.914,.157,.114],[.788,.316,.799],[.71,.546,1.446]],willow,{shade:i,bulge:.074})
  b.ribbon([[.123,.347,2.312,.009],[.591,.407,2.253,.123],[.892,.523,2.142,.119],[.964,.816,1.903,.068],[1.015,.927,1.421,.007]],willow,{axis:'y',shade:e})
  b.line([[.547,.613,-2.18],[.567,.787,-1.438],[.518,1.091,-.869],[.539,1.123,.209],[.758,.863,.944],[.781,.751,1.827],[.796,.648,2.152]],p,.024,{shade:sap})
  b.line([[.129,.602,-2.267],[.192,.771,-1.773],[.329,.823,-1.441],[.416,.921,-1.108]],e,.037,{shade:p})
  const mortise=(x,z,y,l)=>join(b,[x,y,z],[.046,.042,l],tang,d,{edge:p})
  mortise(.908,-.401,.327,.48);mortise(.908,.38,.664,.443)
  join(b,[.926,.481,.0],[.042,.219,.047],d,i,{edge:p})
  for(let j=0;j<2;j++){
   let dir=j?1:-1,z=dir*.426,dy=.495-.028*dir
   let map=(u,v)=>[.941,.535+(v-.5)*.298,z+(u-.5)*.358]
   b.cut(circle(.5,.5,.463,.44,4,PI/4),[circle(.5,.5,.227,.231,4,PI/4)],map,e,{mode:JADE})
  }
  b.ribbon([[.063,.603,2.213,.029],[.453,.663,2.126,.091],[.6,.945,1.885,.054],[.665,1.068,1.704,.002]],m,{axis:'y',mode:DRY,shade:p})
 })
 const pivot=[0,1.306,1.583],axis=[[1,0,0],[0,1,0],[0,0,1]]
 b.adorn("heart",()=>join(b,pivot,[.083,.083,.083],e,d,{edge:p}))
 for(let j=0;j<3;j++)for(let s of [-1,1])b.adorn("tenon "+j+" "+s,()=>{
  const k=(j+1)%3,l=(j+2)%3,colors=[i,willow,tang]
  const center=(u,v=0,w=0)=>pivot.map((x,n)=>x+(j===n?u:k===n?.214*s+v:w))
  const M=[axis[j],axis[k],axis[l]],o={life:LOCK,phase:k,range:.439*s,edge:j===1?e:sap}
  let h=j===0?.606:.432
  join(b,center(0),[h,.101,.101],colors[j],s>0?m:d,o,M)
  for(let dir of [-1,1]){
   join(b,center(dir*(h+.039)),[.04,.065,.058],colors[j],i,{...o,edge:p},M)
   for(let t of [-1,1]){
    let z=center(dir*(h-.043),.102*t)
    b.line([center(dir*(h-.043),.102*t,-.084),z,center(dir*(h-.043),.102*t,.084)],p,.006,{...o,n:3,m:4})
   }
   if(!b.lod)for(let u=0;u<3;u++){
    let path=[]
    for(let y=0;y<13;y++)path.push(center(dir*(h+.081),(.025+u*.009)*cos(y*PI/6),(.019+.009*u)*sin(y*PI/6)))
    b.line(path,u?willow:p,u?.002:.004,{...o,n:14,m:3})
   }
  }
 })
 return finish(b,[[.113,.524,-2.397],[.422,.522,-2.322],[.759,.588,-2.176],[.951,.814,-1.902]],[[.13,.497,2.337],[.394,.56,2.309],[.81,.691,2.14],[.949,.787,1.99]],{radius:R,plate:.329,tail:2.343,fc:p})
}
bowLake.push(mortise)
