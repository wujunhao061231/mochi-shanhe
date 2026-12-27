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
import {VELVET,YAK,SHADOW,TABLET} from './kinetic.js'
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],back=[0,0,-1]

// 77. Pleated peony. The tufted edge and the cut silk along its veins
// come from one parametrisation so the pile follows each curled petal.
function peony(b){
 const [d,i,m,p,e]=inks[b.id],R=.364,leaf='#405e4e',jade='#65947a',rose='#991e45',blush='#f49db3',cream='#fff2cd'
 baseWash(b,.579,.496,2.176)
 b.ridge([[-2.383,.217,.461,-.137,.073],[-2.164,.517,.719,-.379,.146],[-1.382,.683,.771,-.354,.072],[-.427,.625,.781,-.401,.05],[.482,.644,.774,-.353,-.031],[1.302,.708,.79,-.376,.052],[1.913,.658,.679,-.253,-.177],[2.309,.339,.529,-.197,-.116]],i,{shade:d,shape:2.523})
 glass(b,[[-1.676,.158,.752,-.053],[-1.224,.314,.952,-.237],[-.435,.503,1.184,-.397],[.218,.522,1.194,-.421],[.677,.432,1.012,-.312],[1.124,.191,.813,-.136]],'#623749')
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?rose:i,j?blush:m,{height:.126,width:.136,drop:.191,rim:j?p:e,lean:j?-.235:.371})
  let front=curve([[.031,.534,-2.394,.117],[.224,.783,-2.097,.375],[.352,.866,-1.798,.483],[.476,.836,-1.428,.297],[.61,.872,-.871,.182],[.735,.763,-.626,.012]])
  let petal=(u,v)=>{
   let [x,y,z,w]=front(u)
   return [x+w*v,y-.249*v+.121*sin(PI*v)*sin(u*PI),z+.217*v*(1-.149*u)]
  }
  b.add(b.lod?15:38,b.lod?5:13,petal,m,{grade:-1,shade:rose})
  rib(b,petal,.054,cream,.011,{shade:p})
  for(let j=0;j<3;j++){
   emboss(b,petal,[[.03,.112,.006],[.174,.213+j*.107,.021],[.386,.449+j*.131,.026],[.642,.564+j*.123,.001]],j?i:p,{shade:blush,lift:.007})
  }
  b.leaf([[.071,.538,-2.341],[.584,.693,-1.894],[.752,.762,-1.151],[.82,.668,-.416],[.764,.769,.384],[.825,.811,.927]],
    [[.043,.303,-2.283],[.421,.227,-2.111],[.673,.295,-1.199],[.759,.272,-.671],[.818,.239,.261],[.767,.31,.945]],d,{shade:i,bulge:.076,bow:.029})
  split(b,[[.016,.363,-2.387,.009],[.44,.465,-2.282,.08],[.761,.638,-2.027,.12],[1.013,.811,-1.738,.051],[1.034,.938,-1.466,.002]],blush,p,{axis:'y',range:.159,wind:.032})
  seamPath(b,[[.099,.513,-2.362],[.316,.811,-1.756],[.334,.903,-1.128],[.371,1.023,-.469],[.358,1.043,.133],[.301,.971,.648],[.156,.81,1.18]],e,.013,{shade:p})
  // The two pin legs fold over each other beneath the flower.
  b.line([[.371,.638,-2.134,.004],[.732,.724,-.88,.019],[.921,.544,-.198,.026],[.936,.592,.493,.022],[.801,.841,.835,.016],[.445,.864,1.107,.006]],e,.014,{shade:cream})
  for(let j=0;j<3;j++){
   let t=.219*j
   split(b,[[.711,.531,-.826+t,.01],[.862,.361,-.494+t,.082],[.946,.339+t*.23,-.071+t,.105],[.962,.571+t*.46,.141+t,.075],[.824,.743+t*.537,.544+t,.003]],j===0?jade:j===1?rose:m,j===0?leaf:blush,{range:.214,wind:.059,phase:j+.672,axis:'y'})
  }
  b.ribbon([[.041,.399,2.326,.101],[.394,.47,2.28,.159],[.784,.671,2.041,.182],[.939,.827,1.794,.081],[1.017,.931,1.435,.009]],d,{shade:m,axis:'y'})
  for(let j=0;j<2;j++){
   let h=j*.156
   split(b,[[.086,.593,2.169,.004],[.496,.783,2.066,.089],[.744,.93+h,1.883,.142],[.941,1.034+h,1.677,.074],[.977-h*.92,1.153+h,1.362,.002]],leaf,jade,{axis:'x',wind:.071,range:.373,phase:j})
  }
  b.line([[.28,.633,2.276],[.542,.754,2.165],[.743,.943,1.911],[.864,1.082,1.708]],e,.013,{shade:cream})
 })
 b.adorn('knotted peony',()=>{
  let h=1.361,z=1.536
  for(let [l,count] of [9,8,6].entries()){
   let g={life:VELVET,phase:l+1,range:.913-.078*l}
   for(let j=0;j<count;j++){
    let phi=TAU*(j+l*.407)/count
    let r=.489-l*.113+.034*sin(j*18.47)
    function tuft(u,v,up=0){
     let t=2*v-1,a=phi+(t*.561+.071*sin(phi*4+u*2))*(.71+.29*u)
     let scallop=.019*cos(10*t+.37*phi)+.007*sin(31*t)
     let w=(.056+r*(.872*u+.061*sin(PI*u)+.06*sqrt(u)))*(1-.229*t**4)+scallop*u**4
     let height=.103*l+.031+.127*u-.137*t*t*u-.106*sin(u*PI)+.018*sin(t*13+phi)*u+up
     return [1.142*w*cos(a),h+.817*w*sin(a)+.431*height,z-.437*w*sin(a)+.9*height]
    }
    b.add(b.lod?l===0?8:6:10,b.lod?l===0?10:7:15,(u,v)=>tuft(u,v),l<2?rose:m,{...g,shade:l===2?cream:j%2?p:blush,mode:WEAVE})
    if(!b.lod){
     b.add(2,16,(u,v)=>tuft(.933+.068*u,v,.005),l===2?e:blush,{...g,shade:p,mode:DRY})
     for(let vv of [.229,.494,.753]){
      b.line([.223,.403,.643,.771,.892,.971].map(t=>[...tuft(t,vv,.008),.0036*sin(t*2.77)]),m,.004,{...g,n:6,m:3,shade:p})
     }
    }
   }
  }
  for(let j=0;j<16;j++){
   let a=j*TAU/16,r=.045+.031*sin(j*1.45),x=r*cos(a),y=h+.142+r*sin(a),d=z+.381-.46*r*sin(a)
   if(!b.lod)b.line([[x*.451,h+.118,z+.239],[x,y,d]],e,.005,{shade:cream,n:3,m:3})
   b.oval([x,y,d],[.017,.014,.018],e,{n:6,m:4,shade:cream})
  }
 })
 return finish(b,[[.11,.396,-2.392],[.39,.449,-2.327],[.734,.594,-2.151],[.949,.832,-1.79]],[[.108,.511,2.349],[.42,.554,2.285],[.766,.684,2.111],[.996,.863,1.88]],{radius:R,tail:2.351,plate:.321,fc:p})
}
export const cloudHours=[peony]

// 78. A blunt, tall-backed silhouette. The bands are cut normal to
// the horn, including the inward hook just before the ivory point.
function highland(b){
 const [d,i,m,p,e]=inks[b.id],R=.438,coal='#231e21',brass='#ba843a',gilt='#efbd68',blue='#448381',red='#8f3529'
 baseWash(b,.716,.636,2.158)
 b.ridge([[-2.301,.423,.697,-.196,.078],[-2.184,.671,.837,-.266,.09],[-1.45,.791,.946,-.367,.102],[-.729,.766,1.031,-.389,-.031],[.378,.822,1.04,-.398,-.064],[1.318,.749,.992,-.391,.051],[2.09,.69,.836,-.332,-.106],[2.282,.457,.69,-.209,-.07]],d,{shade:i,shape:2.964})
 glass(b,[[-1.377,.324,.944,-.049],[-1.017,.538,1.165,-.28],[-.42,.57,1.341,-.46],[.263,.544,1.377,-.491],[1.041,.491,1.222,-.373],[1.587,.372,.953,-.142]],'#312a32',{shape:2.391})
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,d,j?i:coal,{height:.159,width:.182,reach:.169,drop:.278,rim:j?e:m,lean:j?.07:-.06})
  b.leaf([[.143,.719,-2.304],[.49,.894,-1.993],[.783,.992,-1.209],[.899,1.056,-.62],[.837,1.11,.071],[.832,1.077,.703],[.8,1.08,1.264],[.532,.921,2.179]],
    [[.063,.294,-2.349],[.518,.212,-2.119],[.687,.231,-1.35],[.779,.228,-.703],[.902,.221,.036],[.794,.298,.826],[.681,.256,1.403],[.463,.273,2.199]],coal,{shade:d,bulge:.119,bow:.037})
  b.ribbon([[.053,.398,-2.374,.143],[.429,.387,-2.29,.152],[.687,.411,-2.196,.117],[.941,.701,-2.051,.052]],coal,{shade:i,axis:'y'})
  // Undercoat, long guard hairs, then scattered pale tips.
  for(let j=0;j<17;j++){
   if(b.lod&&j%2===1)continue
   let z=-.936+j*.104,x=.825+.052*sin(PI*j/16),l=.067+.121*b.r(),q=.041*b.r(),h=.906+.162*b.r()
   let path=[[.753,h,z,.009],[x+.033,.872,z+.083,.122],[x+.086,.579+l,z+.14,.098],[x+.143,.357+l*.551,z+.117+q,.069],[x+.122,.189+q+l*.342,z+.292,.005]]
   let settings={axis:'z',life:NIB,range:.236,phase:j*.776,wind:.034,n:b.lod?8:15,m:b.lod?3:5,mode:DRY,shade:j%5===3?m:i}
   b.ribbon(path,j%2?d:coal,settings)
   if(!b.lod)for(let sign of [-1,1]){
    b.line(path.map(([x,y,z,r])=>[x+.014,y+.01*sign,z+sign*r*.68,r*.057]),sign<0?coal:i,.006,{...settings,m:3,n:12,mode:TRACE,shade:sign<0?d:m})
   }
  }
  // Rope with alternated red, blue and gilt bindings.
  let rope=curve([[.081,.69,-2.359],[.366,.762,-2.299],[.701,.986,-1.896],[.825,1.101,-1.263],[.826,1.08,-.59],[.935,.912,.076],[.953,.913,.487],[.834,1.041,1.058],[.694,1.09,1.576],[.365,1.023,2.049],[.074,1.051,2.256]])
  b.line(Array.from({length:34},(_,j)=>rope(j/33)),e,.03,{shade:red,n:b.lod?24:51})
  let count=b.lod?12:27
  for(let j=0;j<count;j++){
   let t=(j+.31)/count
   b.line([rope(t),rope(t+.362/count)],j%3===1?blue:j%3===2?gilt:d,.037,{n:3,m:6,mode:WEAVE})
  }
  b.line([[.393,.875,-1.778],[.55,.976,-1.049],[.566,1.169,-.568],[.493,1.167,.317],[.374,1.092,1.064],[.203,.906,1.955]],m,.022,{shade:p})
  // Centreline in the XY plane with a changing fore/aft rake.
  let path=curve([[.49,.91,-.849,.12],[.732,1.049,-.886,.132],[.962,1.17,-.842,.115],[1.148,1.372,-.784,.091],[1.156,1.637,-.754,.066],[1.04,1.824,-.81,.036],[.934,1.916,-.954,.002]])
  function horn(t,v,h=0){
   let [x,y,z,r]=path(t),a=path(t-.016),d=path(t+.016),len=Math.hypot(d[0]-a[0],d[1]-a[1]),f=(r+h)*cos(v*TAU)/len
   return [x+f*(a[1]-d[1]),y+f*(d[0]-a[0]),z+(r+h)*sin(v*TAU)]
  }
  b.add(b.lod?19:39,b.lod?7:13,(u,v)=>horn(u,v),m,{life:YAK,shade:p,grade:1.617})
  for(let [idx,t] of [.132,.162,.204,.29,.328,.596,.618].entries()){
   if(b.lod&&idx%2===0)continue
   b.add(3,b.lod?7:13,(u,v)=>horn(t+.019*u,v,.004+.012*sin(PI*u)),idx<5?(idx%2?red:brass):m,{life:YAK,shade:gilt,mode:TRACE})
  }
  if(!b.lod)for(let j=0;j<4;j++){
   b.line(Array.from({length:15},(_,h)=>[...horn(.382+h*.041,.16+.183*j,.003),.003*sin(h*PI/14)]),m,.004,{life:YAK,mode:TRACE,m:3,n:14,shade:p})
  }
  b.leaf([[.031,.691,2.288],[.431,.739,2.243],[.769,.921,2.123],[.961,1.011,1.809]],
    [[.012,.251,2.313],[.517,.243,2.23],[.837,.31,2.089],[1.061,.736,1.884]],i,{shade:d,bulge:.062})
  for(let j=0;j<5;j++){
   let x=.435+.133*j
   split(b,[[x*.747,.974,1.783,.003],[x*.866,.891,2.027,.126],[x,.703,2.105,.131],[x,.411,2.169,.056],[x+.059,.269+j*.039,2.21,.001]],j%2?coal:i,d,{phase:j,axis:'x',wind:.051,range:.313,n:b.lod?8:13,hairs:1})
  }
  b.line([[.054,.243,2.342],[.354,.269,2.306],[.548,.314,2.227],[.769,.449,2.163]],red,.026,{shade:gilt})
  for(let j=0;j<4;j++){
   let x=.079+j*.087
   split(b,[[x*.37,.929,-1.791,.006],[x,.893,-2.039,.081],[x*.813,.801,-2.274,.061],[x*.741,.612,-2.348,.003]],i,j===2?p:coal,{axis:'x',range:.103,wind:.019})
  }
 })
 let pivot=[0,1.173,2.182]
 b.line([[-.35,1.037,2.064],pivot,[.35,1.037,2.064]],red,.031,{shade:brass})
 b.line([[0,1.169,2.182],[0,1.12,2.261],[0,1.078,2.347]],brass,.018,{shade:p})
 // The clapper swings through the hollow bell and never through its skirt.
 let g={life:DANGLE,phase:1.087,range:.208}
 turn(b,[0,1.087,2.347],X,back,[[0,0],[.062,-.015],[.097,-.057],[.099,-.143],[.141,-.213],[.145,-.241],[.126,-.241],[.087,-.159],[.076,-.077],[.042,-.043],[0,-.039]],brass,{...g,shade:gilt,n:b.lod?14:25})
 turn(b,[0,1.087,2.347],X,back,[[.127,-.195],[.143,-.207],[.139,-.213]],p,{mode:TRACE,...g})
 b.adorn("bronze clapper",()=>{
 let beat={life:DANGLE,phase:1.087,range:.364}
 b.line([[0,1.03,2.347],[0,.807,2.347]],d,.009,beat)
 b.oval([0,.791,2.347],[.031,.042,.032],gilt,{n:10,m:6,shade:brass,...beat})
 })
 b.leaf([[-.184,.659,-2.276],[0,.655,-2.333],[.184,.659,-2.276]],[[-.184,.299,-2.313],[0,.242,-2.353],[.184,.299,-2.313]],coal,{shade:i,bow:.062})
 return finish(b,[[.106,.502,-2.367],[.369,.534,-2.322],[.72,.688,-2.176],[.91,.83,-1.942]],[[.175,.589,2.36],[.397,.603,2.307],[.726,.712,2.242],[.962,.927,2.003]],{radius:R,tail:2.383,plate:.394,fc:p})
}
cloudHours.push(highland)

// 79. A shallow sundial on a pair of crescent ribs. The pin stays
// normal to the inclined plane, while its ink shadow sweeps the marks.
function sundial(b){
 const [d,i,m,p,e]=inks[b.id],R=.368,gold='#f3c778',blue='#2c6d7b',stone='#b5c7bb',ivory='#fbefd8'
 baseWash(b,.6,.482,2.073)
 b.ridge([[-2.374,.319,.578,-.178,.193],[-2.107,.58,.723,-.194,.129],[-1.61,.711,.789,-.323,.091],[-.477,.72,.757,-.319,-.206],[.522,.654,.734,-.293,-.243],[1.527,.741,.771,-.397,-.071],[2.217,.571,.542,-.168,-.166],[2.301,.218,.466,-.061,-.069]],m,{shade:i,shape:1.941})
 glass(b,[[-1.43,.123,.782,-.053],[-1.041,.377,.943,-.22],[-.437,.464,1.134,-.361],[.199,.471,1.128,-.341],[.621,.407,.973,-.271],[1.111,.129,.769,-.087]],'#255265')
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,d,j?i:blue,{height:.148,reach:.153,width:.153,drop:.17,rim:j?e:stone,lean:j?.286:-.163})
  b.leaf([[.025,.586,-2.373],[.383,.774,-1.936],[.784,.891,-1.519],[.837,.887,-.686],[.705,.742,.149],[.72,.812,.892]],
   [[.021,.257,-2.362],[.453,.281,-2.167],[.704,.317,-1.614],[.731,.21,-.762],[.853,.253,.143],[.785,.312,.646]],i,{shade:d,bulge:.081})
  seamPath(b,[[.094,.592,-2.391],[.373,.82,-1.881],[.442,.862,-.904],[.418,.912,-.277],[.413,.855,.306],[.274,.836,.786],[.163,.711,1.133]],p,.016,{shade:e})
  // Ivory arc across the wing with copper, graduated spokes.
  let arc=(u,v)=>{
   let t=.106+1.715*u,r=.718+.294*v
   return [r*sin(t),.49+.451*sin(t+.013)-.024*v+.027*sin(v*PI),-1.39-r*cos(t)]
  }
  b.add(b.lod?17:33,b.lod?6:12,arc,stone,{shade:m})
  for(let v of [.024,.973])rib(b,arc,v,gold,.011,{shade:e})
  for(let h=0;h<13;h++){
   if(b.lod&&h%3!==0)continue
   let t=.056+.073*h
   b.line([[t,h%3===0?.077:.41],[t,.948]].map(([u,v])=>{let [x,y,z]=arc(u,v);return [x,y+.013,z]}),h%3===0?i:e,.007,{n:3,m:4})
  }
  for(let j=0;j<3;j++){
   let q=.182*j
   split(b,[[.797,.746,-1.077+q,.003],[.836,.611,-.768+q,.074],[.877,.492,-.359+q,.094],[.896,.463,.091+q,.072],[1.018,.668,.511+q,.043],[1.071,.927,.765+q,.002]],j===0?d:blue,j===1?i:stone,{axis:'y',wind:.031,range:.195,phase:j})
  }
  b.ribbon([[.053,.412,2.342,.129],[.459,.41,2.273,.176],[.742,.586,2.12,.149],[.963,.774,1.853,.081],[1.026,.914,1.496,.015]],i,{shade:blue,axis:'y'})
  let arm=curve([[.044,.513,2.349,.037],[.423,.564,2.223,.073],[.671,.823,2.057,.097],[.772,1.128,1.877,.081],[.757,1.458,1.534,.051],[.627,1.672,1.197,.007]])
  let wing=(u,v)=>{
   let [x,y,z,w]=arm(u),t=v*2-1
   return [x+t*w,y-t*w+.043*sin(v*PI),z+.037*t]
  }
  b.add(b.lod?11:28,b.lod?5:11,wing,stone,{shade:blue})
  rib(b,wing,.918,e,.013,{shade:p})
  b.line([[.508,.702,2.117],[.616,.99,1.784],[.61,1.25,1.414],[.517,1.439,1.207],[.411,1.479,1.096]],e,.022,{shade:p})
 })
 b.leaf([[-.307,.49,-2.304],[0,.569,-2.389],[.307,.49,-2.304]],[[-.307,.283,-2.275],[0,.198,-2.361],[.307,.283,-2.275]],i,{shade:d})
 b.line([[0,.224,-2.38],[0,.408,-2.394],[0,.59,-2.373]],e,.013,{shade:p})
 let center=[0,1.401,1.587],A=[0,.778,-.628]
 const xy=(a,r,h=.033)=>[r*cos(a),1.401+.778*r*sin(a)+.628*h,1.587-.628*r*sin(a)+.778*h]
 b.adorn("equatorial plate",()=>{
  let n=b.lod?28:64
  turn(b,center,X,A,[[.046,-.033],[.533,-.034],[.545,-.016],[.541,.01],[.527,.023],[.047,.023],[.046,-.033]],stone,{shade:p,n})
  turn(b,center,X,A,[[.524,.025],[.551,.031],[.563,0],[.546,-.021],[.534,-.022]],e,{shade:gold,n,mode:TRACE})
  for(let r of [.174,.353,.496])turn(b,center,X,A,[[r,.026],[r+.006,.029],[r+.011,.026]],i,{shade:e,n,mode:TRACE})
  for(let j=0;j<60;j++){
   let a=j*TAU/60,r=j%5?.429:.209
   if(b.lod&&j%5)continue
   b.line([xy(a,r),xy(a,.502)],j%5?e:d,j%5?.004:.009,{mode:TRACE,n:2,m:4})
   if(j%5===0){
    b.oval(xy(a+.126,.404),[.023,.022,.018],j%15===0?'#c83823':i,{n:7,m:4,shade:e})
   }
  }
  turn(b,center,X,A,[[.002,-.327],[.023,-.055],[.061,-.044],[.072,-.032],[.035,.018],[.099,.037],[.066,.072],[.029,.097],[.018,.431],[0,.588]],d,{shade:e,n:b.lod?11:22})
  turn(b,center,X,A,[[.023,.395],[.029,.418],[.026,.446],[.016,.461]],gold,{shade:e,n:12})
  b.add(9,4,(u,v)=>xy(PI*.5+(v-.5)*(.232-.159*u),.102+.388*u,.04),d,{mode:DRY,shade:i,life:SHADOW,phase:center[1],range:center[2]})
 })
 return finish(b,[[.024,.431,-2.413],[.34,.544,-2.34],[.696,.71,-2.081],[.968,.901,-1.743]],[[.121,.513,2.376],[.41,.554,2.293],[.806,.641,2.114],[.916,.793,1.907]],{radius:R,fc:ivory,tail:2.367,plate:.321})
}
cloudHours.push(sundial)

// 80. Lo Shu as beads and connecting lines. Odd groups are ivory,
// even groups ink. The three rows keep their own moving frames.
function ninePalaces(b){
 const [d,i,m,p,e]=inks[b.id],R=.391,slate='#798a9a',grey='#a3afab',ivory='#fff8dd',black='#171720',bronze='#ae6f38'
 baseWash(b,.643,.497,2.216)
 b.ridge([[-2.334,.474,.527,-.093,.071],[-2.108,.561,.721,-.199,.103],[-1.43,.738,.784,-.261,.182],[-.834,.757,.781,-.254,.083],[.168,.731,.788,-.321,-.044],[.814,.691,.769,-.253,-.136],[1.317,.724,.763,-.283,-.217],[2.057,.719,.724,-.243,-.166],[2.297,.482,.597,-.113,-.058]],i,{shade:d,shape:3.271})
 glass(b,[[-1.424,.214,.804,-.063],[-1.04,.437,.993,-.232],[-.403,.548,1.22,-.426],[.194,.534,1.236,-.468],[.669,.473,1.032,-.321],[1.089,.326,.795,-.168]],'#2a3751',{shape:2.734})
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?d:i,m,{height:.135,width:.166,reach:.168,drop:.215,rim:j?p:e})
  b.leaf([[.179,.572,-2.333],[.501,.716,-1.976],[.74,.909,-1.463],[.847,.862,-.746],[.862,.787,.014],[.839,.846,.678],[.751,.863,1.125]],
   [[.083,.234,-2.299],[.417,.264,-2.122],[.683,.324,-1.431],[.811,.215,-.609],[.879,.197,.116],[.8,.217,.707],[.723,.286,1.286]],d,{shade:i,bulge:.06})
  // Stepped clouds and contrasting lacquer strips echo the grid.
  let f=curve([[.163,.61,-2.294,.114,.118],[.292,.774,-2.088,.293,.079],[.374,.821,-1.753,.371,.104],[.537,.907,-1.133,.304,.126],[.65,.911,-.747,.186,.049],[.734,.852,-.316,.09,.082]])
  let slab=(u,v)=>{
   let [x,y,z,w,l]=f(u)
   return [x+w*v,y-.099*v+.076*sin(v*PI),z+l*v]
  }
  b.add(b.lod?16:29,b.lod?5:10,slab,slate,{shade:i})
  for(let v of [.06,.914])rib(b,slab,v,v<.5?p:e,.011,{shade:v<.5?e:p})
  for(let j=0;j<3;j++){
   let x=.173+j*.202
   emboss(b,slab,[[x,.367,.004],[x+.048,.647,.012],[x+.14,.656,.014],[x+.125,.327,.016],[x+.073,.334,.013],[x+.082,.509,.008]],ivory,{shade:e,n:b.lod?9:22,lift:.009})
  }
  seamPath(b,[[.052,.547,-2.36],[.319,.764,-1.96],[.395,.903,-1.069],[.444,1.011,-.538],[.461,.972,.272],[.344,.924,.75],[.266,.774,1.017]],grey,.015,{shade:ivory})
  split(b,[[.041,.283,-2.344,.007],[.347,.35,-2.296,.096],[.611,.441,-2.229,.117],[.947,.79,-1.88,.051],[1.051,.93,-1.563,.002]],m,slate,{axis:'y',range:.16,wind:.049})
  b.ribbon([[.739,.329,-.997,.11],[.901,.241,-.396,.076],[.991,.248,.163,.096],[.986,.483,.638,.051],[.83,.73,.958,.018]],m,{shade:e,axis:'y'})
  for(let j=-1;j<2;j++){
   let z=.401*j
   let plane=[X,Y,Z]
   join(b,[.918,.58,z],[.034,.133,.152],i,slate,{edge:e},plane)
   join(b,[.953,.58,z],[.018,.086,.089],j===0?p:bronze,j===0?ivory:e,{},plane)
   b.line([[.981,.491,z-.071],[.981,.661,z+.059]],d,.01,{n:3})
  }
  b.leaf([[.041,.633,2.305],[.388,.726,2.166],[.72,.854,1.852],[.877,.958,1.342]],[[.016,.305,2.334],[.381,.284,2.32],[.771,.31,2.157],[.991,.593,1.986]],i,{shade:m,bow:.091})
  b.line([[.13,.367,2.348],[.437,.362,2.325],[.842,.471,2.113],[1.046,.754,1.887]],e,.023,{shade:p})
  split(b,[[.543,.774,1.089,.009],[.671,.995,1.433,.069],[.774,.964,1.784,.119],[.841,1.041,2.109,.078],[1.032,1.169,2.263,.004]],i,grey,{axis:'y',range:.383,wind:.074})
 })
 b.leaf([[-.45,.52,-2.265],[0,.513,-2.338],[.45,.52,-2.265]],[[-.367,.261,-2.271],[0,.221,-2.335],[.367,.261,-2.271]],d,{shade:i})
 let group=[[4,9,2],[3,5,7],[8,1,6]],up=[0,.748,-.664],out=[0,.664,.748]
 let signs=[[],[[0,0]],[[-.063,0],[.063,0]],[[-.093,0],[0,0],[.093,0]],[[-.071,.071],[-.071,-.071],[.071,-.071],[.071,.071]],[[-.083,.083],[.083,.083],[0,0],[-.083,-.083],[.083,-.083]],[[-.092,-.059],[0,-.059],[.092,-.059],[.092,.059],[0,.059],[-.092,.059]],[[-.086,.096],[-.086,0],[-.086,-.096],[0,0],[.086,.096],[.086,0],[.086,-.096]],[],[]]
 for(let v of [-.097,0,.097])for(let u of [-.097,0,.097]){
  if(v||u)signs[8].push([u,v])
  signs[9].push([u,v])
 }
 for(let row=0;row<3;row++)for(let col=0;col<3;col++){
  let value=group[row][col],x=.377*(col-1),y=1.342+.285*(1-row),z=1.573-.252*(1-row)
  let frame=(s,t,w=.039)=>[x+s,y+t*.748+w*.664,z-t*.664+w*.748]
  let g={life:TABLET,phase:row,range:col}
  b.adorn('number '+value,()=>{
   join(b,[x,y,z],[.166,.166,.025],i,value%2?slate:grey,{...g,edge:bronze},[X,up,out])
   if(!b.lod)for(let w of [-.028,.028]){
    let a=.139
    b.line([[a,a],[a,-a],[-a,-a],[-a,a],[a,a],[a,-a]].map(([s,t])=>frame(s,t,w)),e,.005,{...g,n:5,m:4,shade:p})
   }
   for(let [a,t] of signs[value]){
    let [xx,yy,zz]=frame(a,t,.042)
    for(let [u,v] of signs[value]){
     let dist=Math.hypot(a-u,t-v)
     if(dist>.147||a>u||a===u&&t>=v||dist>.111&&a!==u&&t!==v&&value>6)continue
     b.line([frame(a,t,.036),frame(u,v,.036)],e,.005,{...g,n:2,m:3})
    }
    b.oval([xx,yy,zz],[.026,.025,.025],value%2?ivory:black,{...g,n:b.lod?6:9,m:b.lod?4:6,mode:TRACE,shade:value%2?p:d})
   }
   // One recessed stud on the rear of each jade tablet.
   turn(b,[x,y,z],X,up,[[.018,-.03],[.043,-.049],[.068,-.044],[.07,-.026]],e,{...g,n:b.lod?7:13,shade:bronze})
  })
 }
 return finish(b,[[.133,.414,-2.377],[.443,.437,-2.317],[.736,.486,-2.167],[.998,.803,-1.851]],[[.103,.567,2.369],[.431,.571,2.313],[.832,.627,2.129],[.976,.856,1.815]],{radius:R,tail:2.383,plate:.359,fc:p})
}
cloudHours.push(ninePalaces)
