import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {curve,WASH,DRY,WINDOW,LIGHT,STOP,TRACE,JADE,LANTERN,STARRY,WEAVE} from './quill.js'
import {baseWash,canopy,seam} from './bones.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {NIB,BEAT,DANGLE,ORRERY,SLAT,FOLD_OUT,STRAW,ECHO,LEVER,PIPE,ACCORDION,TINT,SWAY,REEL,FOX,PLATE,SOUTH,BLADE,SKYSTONE} from './gestures.js'
import {axles,brow,finish,collar,circle,pipe,glass,seamPath} from './joinery.js'

// 57. Nine tails, each with a different arc, width and gestural phase.
// No solid rear wing. Light passes between two opposing fans of fur.
function fox(b){
 let [d,i,m,p,e]=inks[b.id],R=.371,rouge='#b72752',mist='#ecddec'
 baseWash(b,.584,.421,2.088)
 b.ridge([[-2.428,.047,.451,-.057],[-2.174,.338,.557,-.213],[-1.773,.636,.63,-.204],[-1.269,.688,.787,-.303],[-.184,.618,.628,-.263],[.94,.592,.681,-.271],[1.629,.728,.694,-.28],[2.24,.272,.461,-.118]],p,{shade:m,shape:1.39})
 glass(b,[[-1.248,.219,.758,-.048],[-.702,.411,.96,-.274],[-.16,.502,1.163,-.523],[.419,.422,1.117,-.469],[1.031,.254,.866,-.138],[1.411,.184,.697,-.082]],'#844362')
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,p,i,{turnIn:.216,height:.098,reach:.151,width:.162,drop:.097,rim:e,lean:.528})
  b.ribbon([[.026,.377,-2.383,.027],[.361,.308,-2.263,.099],[.76,.49,-2.036,.088],[1.051,.836,-1.581,.051],[.852,.813,-1.007,.006]],i,{axis:'y',shade:rouge})
  b.ribbon([[.026,.351,2.269,.031],[.449,.417,2.224,.126],[.838,.572,2.048,.163],[1.018,.872,1.534,.088],[.879,.761,.941,.003]],d,{axis:'y',shade:i})
  b.ribbon([[.464,.739,-1.403,.008],[.674,.932,-1.178,.118],[.732,1.195,-.987,.024],[.683,1.316,-.947,.002]],p,{shade:i,axis:'x',bow:.729,life:7,range:.31})
  b.ribbon([[.584,.901,-1.252,.006],[.67,.962,-1.207,.061],[.708,1.161,-1.061,.004]],rouge,{mode:DRY,axis:'x',life:7,range:.31})
  split(b,[[.046,.436,-2.359,.003],[.289,.577,-2.115,.036],[.571,.734,-1.709,.072],[.662,.814,-1.351,.009]],rouge,m,{axis:'x',wind:0,range:.127})
  split(b,[[.838,.68,-1.209,.013],[.791,.532,-.783,.163],[.778,.297,-.081,.148],[.917,.416,.632,.16],[.976,.878,1.164,.06],[.897,1.153,1.346,.001]],i,p,{axis:'y',range:.491})
  split(b,[[.797,.44,-.89,.011],[.806,.287,-.244,.046],[.874,.312,.301,.057],[.961,.496,.761,.009]],e,i,{life:28,wind:.097,hairs:0})
 })
 for(let j=-4;j<=4;j++){
  let t=j*.25,k=Math.sign(t),a=Math.abs(t)
  let x=t*1.116,y=1.549-a*.51+.109*Math.cos(j*3),z=2.18+.214*Math.cos(j*1.342)
  let path=[[.231*t,.621,1.068,.049],[.437*t,.741+.137*a,1.447,.106],[.814*t,.933+.242*(1-a),1.745,.147],[x,y-.071,z-.181,.111],[x+.089*k,y+.034,z+.037,.081],[x-.016-.124*k,y+.126,z+.269,.002]]
  let o={life:FOX,phase:3.762*j,range:.735+.195*a,wind:.211}
  b.ribbon(path,j%2?p:mist,{...o,bow:.587,mode:DRY,shade:j===0?mist:p,toe:j%2?rouge:m,axis:a>.71?'y':'x'})
  if(!b.lod)for(let l of [-1,1]){
   let hairs=path.map(([x,y,z,w])=>[x+.861*l*w,y+.017,z+.038,w*.097])
   b.ribbon(hairs,l<0?e:p,{...o,mode:DRY,n:20,m:2})
  }
 }
 return finish(b,[[.133,.467,-2.374],[.476,.461,-2.232],[.734,.651,-2.017],[.887,.764,-1.926]],[[.064,.419,2.317],[.437,.486,2.291],[.793,.606,2.162],[.971,.786,1.938]],{radius:R,plate:.333,tail:2.316,fc:e})
}

// 58. The shell is tessellated in curved surface coordinates. Every
// scute has a rim and a darker underside. A snake curls through the gaps.
function tortoise(b){
 let [d,i,m,p,e]=inks[b.id],R=.429,stone='#578471',gold='#c99540'
 baseWash(b,.775,.687,2.172)
 b.ridge([[-2.378,.272,.521,-.123],[-2.132,.759,.694,-.31],[-1.528,.842,.907,-.352],[-.584,.829,.954,-.382],[.582,.878,.93,-.425],[1.791,.873,.871,-.438],[2.254,.589,.621,-.301]],i,{shade:d,shape:2.44})
 glass(b,[[-1.713,.351,.92,-.143],[-1.273,.637,1.113,-.257],[-.649,.739,1.278,-.477],[-.137,.699,1.323,-.56],[.465,.631,1.116,-.229]],m,{shape:3.813})
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,d,i,{turnIn:.141,width:.213,height:.156,drop:.209,rim:e,lean:.174})
  b.ribbon([[.012,.438,-2.392,.016],[.519,.367,-2.29,.143],[.847,.539,-2.178,.166],[1.041,.932,-1.658,.087],[.939,.837,-1.222,.006]],m,{axis:'y',shade:i})
  b.ribbon([[.019,.459,2.331,.064],[.479,.473,2.297,.155],[.811,.588,2.134,.173],[1.085,.936,1.694,.133],[.896,.871,.973,.001]],d,{axis:'y',shade:m})
  b.ribbon([[.886,.804,-.98,.027],[.877,.617,-.511,.231],[.918,.554,.079,.216],[.887,.718,.691,.16],[1.012,.901,1.327,.001]],i,{axis:'y',shade:stone})
  for(let j=0;j<4;j++){
   let z=-.673+.421*j
   let map=(u,v)=>[.971+.037*Math.sin(v*PI),.274+v*.419+.091*Math.cos(z*2.122),z+.406*(u-.5)]
   b.cut(circle(.5,.5,.477,.5,6),[circle(.5,.5,.369,.419,6)],map,j%2?m:e,{mode:DRY,life:PLATE,phase:j,range:.43})
  }
  b.line([[.211,.732,-2.102],[.657,.833,-1.864],[.706,1.049,-1.231],[.608,1.15,-.679],[.558,1.173,-.054]],e,.026,{shade:stone})
 })
 b.oval([0,.782,1.089],[.88,.596,1.054],d,{mode:JADE,shade:i})
 for(let j=-1;j<=1;j++)for(let l=0;l<4;l++){
  let h=Math.abs(j)*.137
  let a=.162+l*.558+h,x=j*.549
  const local=(u,v,g=0)=>{
   let X=x+.36*Math.cos(u*TAU)*v
   let z=a+.315*Math.sin(u*TAU)*v
   return [X,1.461-.578*X*X-.369*(z-1.007)**2+.065*(1-v*v)+g,z]
  }
  let o={life:PLATE,phase:j*2.142+l,range:1.073}
  b.add(6,6,(u,v)=>local(u,.996*v),l%2?i:m,{...o,mode:JADE,shade:j===0?i:stone,grade:-1})
  b.add(6,2,(u,v)=>local(u,.917+.065*v,.015),e,o)
  b.add(6,3,(u,v)=>local(u,1,-.141*v),d,o)
  if(!b.lod)b.add(6,3,(u,v)=>local(u,.423+.062*v,.011),p,{...o,mode:DRY})
 }
 let viper=[[-.787,.873,1.989,.044],[-.918,1.21,1.668,.071],[-.516,1.534,1.278,.076],[.257,1.62,1.318,.071],[.618,1.261,1.811,.084],[.379,1.131,2.131,.074],[.115,1.231,2.163,.062],[.201,1.423,1.934,.049]]
 b.line(viper,i,.071,{shade:e,life:1,range:.647,mode:WASH,m:8})
 b.oval([.22,1.438,1.916],[.094,.066,.141],m,{shade:stone,mode:JADE,life:1,range:.647})
 for(let k of [-1,1])pin(b,[.218+k*.078,1.462,1.876],.02,e,p)
 return finish(b,[[.062,.517,-2.392],[.486,.522,-2.333],[.817,.654,-2.171],[.98,.778,-2.043]],[[.084,.491,2.362],[.598,.536,2.31],[.813,.64,2.196],[1.027,.829,1.969]],{radius:R,plate:.37,tail:2.366,fc:p})
}
export const legends=[fox,tortoise]

// 59. Five mineral tesserae return to the arch as the sky closes.
function firmament(b){
 const [d,i,m,p,e]=inks[b.id],R=.397,palette=[e,'#b84241','#f7b647','#f5ebd6','#30384e'],gold='#fbbe63'
 baseWash(b,.648,.493,2.084)
 b.ridge([[-2.366,.17,.421,-.082],[-2.022,.799,.614,-.312],[-1.422,.724,.817,-.214],[-.717,.67,.671,-.31],[.441,.751,.69,-.317],[1.489,.771,.693,-.283],[2.238,.517,.561,-.188]],d,{shade:i,shape:1.134})
 glass(b,[[-1.184,.224,.804,-.119],[-.664,.48,1.026,-.177],[-.184,.592,1.133,-.451],[.371,.591,1.135,-.462],[1.079,.294,.769,-.084]],'#533354',{shape:2.931})
 // Interlocking fan of mineral tesserae. A four-stage bevel returns to
 // a closed reverse. Inclusions and the gilded inner vein are drawn on
 // the same sections as the front, with a small offset along the face.
 function stone(j){
  let a=(j-2)*.589,c=Math.cos(a),s=Math.sin(a),z=1.835+.084*c
  let move={life:SKYSTONE,range:j%2===0?1:-1,phase:a}
  let rim=[[-.835,-.793],[-1,-.216],[-.91,.631],[-.584,.921],
    [.193,1],[.87,.692],[1,-.115],[.713,-.864],[-.06,-1]]
  let tint=palette[j],sz=[.183,.201,.237,.19,.184][j]
  function pt(k,l,shift=0){
   let [u,v]=rim[k%rim.length]
   let scale=[.0,.853,1,.964,.686,.25,0][l]
   let xx=(u*(.158+.028*v)*scale+.012*(j%2?1:-1)*(1-scale))
   let yy=(v*sz*scale-.027*(1-scale))
   let zz=[-.096,-.071,-.018,.036,.093,.123,.145][l]
   return [.703*s+c*xx+s*yy,.942+.703*c-s*xx+c*yy,z+zz+shift+.073*xx-.196*yy]
  }
  let edge=rim.length
  for(let k=0;k<edge;k++){
   let ink=k%3===1?i:k%3===2?m:d
   for(let l=0;l<6;l++){
    let ground=l<=1?ink:l===2?d:tint
    b.add(1,1,(u,v)=>pt(k+u,l+v),ground,
      {...move,mode:l>=3?JADE:WASH,shade:l===2?gold:l===4&&k%3===0?p:tint,grade:-1})
   }
   if(!b.lod&&((j+2*k)%4===1||k===2||k===7)){
    let q=[pt(k,3,.002),pt(k,4,.002),pt(k,5,.002)]
    b.line(q,k%2?p:gold,.0032,{...move,n:5,m:3})
   }
  }
  // Keep the rim on its actual facets. A spline around a coarse polygon
  // bows away from its face at the corners.
  for(let k=0;k<edge;k++)
   b.add(1,1,(u,v)=>pt(k+u,3,.001).map((x,h)=>x+.109*v*(pt(k+u,4,.001)[h]-x)),gold,{...move,shade:p})
 }
 for(let j=0;j<5;j++)b.adorn("sky stone "+j,()=>stone(j))
 b.pair(k=>{
  for(let [l,z] of axles(b).entries())brow(b,z,R,l?e:i,l?i:m,{turnIn:.196,height:.083,reach:.204,drop:.164,rim:gold})
  b.ribbon([[.097,.358,-2.381,.018],[.542,.381,-2.251,.083],[.853,.583,-1.96,.133],[.92,.873,-1.561,.019]],e,{axis:'y',shade:d})
  b.ribbon([[.091,.46,2.296,.063],[.42,.569,2.25,.111],[.851,.581,2.022,.121],[.917,.851,1.688,.012]],i,{axis:'y',shade:m})
  for(let j=0;j<5;j++){
   let z=-.866+j*.344
   b.leaf([[.821,.624,z-.067],[.866,.804,z+.096],[.743,.714,z+.422]],[[.796,.286,z-.244],[.881,.19,z+.061],[.689,.324,z+.331]],palette[k===1?j:4-j],{shade:j%2?m:d,mode:WASH,bulge:.112,n:6,m:4,life:43,range:.529,phase:j*2.163})
   b.line([[.764,.361,z-.207],[.939,.524,z-.071],[.866,.798,z+.096]],gold,.011,{m:3,n:6})
  }
  b.line([[.181,.602,-2.274],[.466,.737,-1.881],[.392,.791,-1.565],[.517,.898,-1.227],[.391,1.046,-.561]],p,.021,{shade:m})
  split(b,[[.141,.683,1.009,.013],[.482,.81,1.117,.079],[.832,.888,1.281,.061],[.956,.981,1.518,.041],[1.012,.96,1.883,.001]],k===1?p:e,gold,{axis:'x',range:.21,phase:1.328,wind:.048})
  flake(b,1.071,1.02,2.062,gold,.026,.816)
 })
 return finish(b,[[.065,.411,-2.415],[.467,.387,-2.278],[.821,.53,-2.141],[.986,.747,-1.861]],[[.037,.491,2.323],[.412,.474,2.311],[.728,.602,2.128],[.948,.801,1.981]],{radius:R,fc:p,plate:.367})
}
legends.push(firmament)

// 60. The wooden figure turns against chassis yaw. Its arm therefore
// keeps a constant bearing in world space while the car changes course.
function pointer(b){
 const [d,i,m,p,e]=inks[b.id],R=.416,wood='#b8743b',gold='#edb955'
 baseWash(b,.684,.538,2.136)
 b.ridge([[-2.396,.118,.431,-.075],[-2.117,.546,.637,-.226],[-1.406,.699,.721,-.251],[-.532,.676,.593,-.263],[.463,.761,.716,-.244],[1.648,.834,.704,-.244],[2.203,.652,.584,-.282]],m,{shade:i,shape:3.727})
 glass(b,[[-1.383,.284,.747,-.154],[-.888,.514,1.029,-.349],[-.457,.585,1.232,-.608],[.087,.589,1.231,-.609],[.583,.494,.959,-.292],[.94,.381,.699,-.066]],'#388388',{shape:3.73})
 const z=1.441,move={life:SOUTH,phase:z}
 for(let [y,r,c] of [[.736,.71,i],[.799,.599,gold],[.872,.512,d],[.964,.438,e]]){
  b.oval([0,y,z],[r,.099,r],c,{mode:WASH,shade:m,n:b.lod?15:25,m:7})
 }
 // Two meshed wheels transmit the turning of the carriage to the spindle.
 b.pair(k=>{
  for(let t of axles(b))brow(b,t,R,i,m,{turnIn:.206,height:.099,drop:.181,width:.18,rim:gold})
  b.ribbon([[.032,.447,-2.396,.011],[.578,.327,-2.263,.094],[.862,.512,-2.06,.148],[.926,.779,-1.826,.102],[.798,.938,-1.143,.017]],d,{axis:'y',shade:e})
  b.ribbon([[.031,.476,2.286,.017],[.558,.459,2.188,.113],[.824,.533,2.043,.149],[.911,.879,1.586,.036]],i,{axis:'y',shade:d})
  let o={life:REEL,phase:.581,seed:.036,range:1.814}
  for(let l of [.233,.296])collar(b,[.837,.581,.036],[0,l,0],[0,0,l],.126,l>.25?i:gold,{...o,mode:WASH})
  for(let j=0;j<12;j++){
   let a=j*TAU/12
   let p=(r,u=0)=>[.837,.581+r*Math.cos(a+u),.036+r*Math.sin(a+u)]
   b.add(3,4,(u,v)=>p(.286+.072*u,v*.269),wood,o)
   if(j%2===0)b.line([p(.02),p(.24)],e,.024,{...o,n:4,m:4})
  }
  b.line([[.632,.447,-1.076],[.784,.374,-.661],[.868,.582,.036],[.719,.454,.739],[.681,.698,1.051]],d,.054)
  b.line([[.731,.869,-1.347],[.844,.57,-.874],[.982,.477,-.428],[.889,.375,.364],[.724,.746,.993]],gold,.016)
  split(b,[[.081,.544,-2.258,.003],[.263,.661,-1.993,.066],[.426,.744,-1.691,.073],[.407,.783,-1.293,.031],[.269,.89,-1.108,.002]],p,e,{axis:'x',range:.11,wind:0})
  b.line([[.726,.59,1.149],[.794,1.035,1.349],[.734,1.083,1.776],[.67,.692,2.109]],wood,.036)
  pendant(b,.719,1.076,1.782,.339,e,p,3,.72)
 })
 pipe(b,[0,.981,z],[0,1.396,z],.199,.122,m,i,{...move,lip:e})
 b.oval([0,1.503,z],[.118,.151,.111],p,{...move,shade:wood,mode:WASH})
 b.oval([0,1.611,z],[.16,.046,.151],d,{...move,n:14,m:6})
 b.oval([0,1.655,z],[.089,.088,.09],d,{...move,n:14,m:6})
 b.line([[0,1.309,z],[.181,1.363,z],[.387,1.406,z],[.478,1.41,z]],e,.064,{...move,shade:i})
 b.line([[.438,1.41,z,.048],[.525,1.427,z,.04],[.637,1.439,z,.014]],p,.047,move)
 b.line([[-.076,1.323,z,.067],[-.178,1.313,z,.083],[-.246,1.147,z,.05],[-.13,1.039,z,.057]],e,.047,move)
 b.line([[.007,.389,-2.379],[0,.783,-1.388],[0,.984,-1.009]],gold,.022)
 return finish(b,[[.057,.469,-2.403],[.456,.406,-2.293],[.68,.536,-2.168],[.926,.749,-1.965]],[[.082,.497,2.307],[.413,.514,2.278],[.737,.586,2.121],[.941,.74,1.994]],{radius:R,plate:.342,fc:p})
}
legends.push(pointer)

// 61. A scalloped valve opens onto a receding island of towers. Each
// roof has a different height and setback; the pale ones are farthest.
function mirage(b){
 let [d,i,m,p,e]=inks[b.id],R=.371,sky='#89ded5',haze='#afa6de'
 baseWash(b,.661,.436,2.153)
 b.ridge([[-2.373,.157,.401,-.07],[-1.997,.696,.611,-.313],[-1.493,.763,.706,-.257],[-.57,.591,.647,-.215],[.444,.646,.655,-.259],[1.612,.863,.688,-.369],[2.224,.458,.463,-.129]],d,{shade:i,mode:STARRY})
 glass(b,[[-1.329,.189,.779,-.154],[-.817,.436,.981,-.301],[-.227,.55,1.159,-.463],[.328,.526,1.173,-.511],[.777,.471,.967,-.219],[1.261,.231,.68,-.09]],m)
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,m,d,{turnIn:.226,reach:.197,height:.091,width:.179,drop:.114,rim:p})
  split(b,[[.019,.347,-2.382,.024],[.363,.289,-2.269,.107],[.832,.533,-1.994,.131],[.956,.802,-1.494,.092],[.659,.781,-.793,.027],[.519,.752,-.297,.001]],p,m,{range:.336,wind:.061})
  b.ribbon([[.094,.634,-2.111,.016],[.386,.779,-1.683,.083],[.36,.801,-1.093,.137],[.456,.919,-.741,.007]],i,{shade:e,mode:DRY})
  for(let j=0;j<3;j++)split(b,[[.799,.692,-1.143,.002],[.715+j*.061,.326+j*.136,-.72,.076],[.739+j*.077,.258+.094*j,.28,.104],[.896,.473+.129*j,.791,.141],[.966,.809+.062*j,1.472,.064],[1.071,1.049-.137*j,1.922,.002]],j===1?sky:i,j===1?p:m,{life:10,range:.35,phase:.654*j,wind:.1,hairs:j===1?1:0})
  b.ribbon([[.067,.398,2.318,.041],[.457,.46,2.264,.142],[.819,.509,2.196,.136],[.967,.858,1.694,.011]],d,{axis:'y',shade:i})
 })
 // Two valves joined at a single hinge.
 for(let l of [-1,1]){
  const part=(r,t)=>{
   let a=2.389*(t-.5),x=r*Math.sin(a),q=r*Math.cos(a)
   let y=.654+r*.089+q*(l>0?.502:-.118)+.068*Math.sin(36*t)*r
   return [x*1.17,y,.907+q*(l>0?.397:1.389)]
  }
  b.add(b.lod?8:17,b.lod?27:62,part,l>0?m:e,{shade:l>0?i:p,mode:WASH})
  for(let j=0;j<=8;j++){
   let path=Array.from({length:8},(_,t)=>part(t/7,j/8))
   b.line(path,j%2?sky:p,.012,{n:8,m:4})
  }
 }
 for(let j=0;j<7;j++){
  let x=(j-3)*.245,z=1.747+.212*Math.sin(j*1.37),y=.864+.081*Math.cos(j*2.416)
  let n=[1,2,2,4,2,3,1][j],w=.109+.054*(j%2)
  let o={life:38,range:.343+.074*j,phase:j}
  for(let l=0;l<n;l++){
   let t=y+.139*l+.113,r=w*(1-.117*l)
   let c=z<1.735?haze:i
   b.line([[x,t-.157,z],[x,t+.054,z]],c,r*.491,{...o,n:3,m:6,mode:WASH})
   b.add(5,6,(u,v)=>{
    let f=2*v-1
    return [x+f*r*(1-u*.67),t+.057*f*f+.104*u,z+r*(.5-u)*.861]
   },c,{...o,shade:p})
   b.line([[x-r,t+.058,z+.057],[x,t,z+.067],[x+r,t+.058,z+.058]],p,.009,{...o,m:3,n:8})
   pin(b,[x,t-.056,z+r*.489],.022,'#ffddb3',p)
  }
  b.line([[x,tower(n),z],[x,tower(n)+.16,z]],d,.011,{...o,n:3,m:4})
  function tower(q){return y+.132*q}
 }
 for(let j of [-1,0,1])split(b,[[-.958,.793+j*.067,1.694,.006],[-.553,.824+j*.046,2.019,.047],[.031,.766+j*.033,2.098,.096],[.6,.797+j*.03,2.117,.056],[1.147,.838+.12*j,1.676,.001]],j?m:p,sky,{life:21,range:.622,phase:j*2.23,axis:'y',hairs:1})
 return finish(b,[[.062,.451,-2.38],[.418,.419,-2.283],[.764,.602,-2.13],[.974,.809,-1.694]],[[.047,.536,2.333],[.417,.568,2.351],[.816,.607,2.198],[1.036,.81,1.839]],{radius:R,plate:.334,tail:2.36,fc:p})
}

// 62. Kidney-shaped caps carry a succession of fine growth lines.
function ganoderma(b){
 let [d,i,m,p,e]=inks[b.id],R=.388,cinnabar='#be4730',peach='#ec9a62'
 baseWash(b,.576,.503,2.072)
 b.ridge([[-2.354,.296,.403,-.096],[-1.844,.762,.733,-.347],[-1.241,.698,.766,-.259],[-.353,.633,.672,-.239],[.917,.61,.645,-.213],[1.681,.717,.74,-.248],[2.185,.571,.568,-.22]],i,{shade:m})
 glass(b,[[-1.294,.256,.761,-.112],[-.933,.448,.983,-.236],[-.446,.579,1.222,-.518],[.122,.621,1.194,-.597],[.811,.514,.963,-.217],[1.142,.192,.745,-.066]],'#7c4838')
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,i,m,{turnIn:.227,reach:.177,height:.10,drop:.138,rim:peach})
  split(b,[[.042,.427,-2.414,.01],[.641,.387,-2.217,.128],[.842,.651,-1.92,.167],[.981,.817,-1.503,.017]],i,p,{wind:.013,range:.197})
  b.ribbon([[.71,.664,-1.197,.006],[.693,.426,-.663,.198],[.764,.387,.167,.162],[.893,.644,.731,.146],[.912,.811,1.291,.006]],d,{axis:'y',shade:i})
  b.ribbon([[.014,.405,2.289,.064],[.453,.492,2.243,.154],[.784,.547,2.139,.141],[.904,.87,1.653,.011]],i,{axis:'y',shade:d})
  b.line([[.762,.643,-.728],[.866,.416,-.524],[.978,.387,-.167],[.96,.674,.179],[.734,.663,.484],[.677,.827,1.117],[.391,1.111,1.474]],e,.036,{shade:p})
 })
 function cap(x,y,z,w,t,angle,j){
  let o={life:35,phase:j+.134,range:.931}
  let f=(u,v,off=0)=>{
   let a=(u-.5)*5.511,r=v*(1+.071*Math.sin(4*a)+.045*Math.cos(7*a+j)-.175*Math.cos(a*2))
   let h=r*Math.sin(a)*w,l=r*Math.cos(a)*w*t
   return [x+h,y+h*angle-l*.398+.127*(1-v*v)+off,z+l]
  }
  b.add(b.lod?21:41,b.lod?6:13,(u,v)=>f(u,v),j===2?m:i,{shade:j?peach:e,grade:-1,mode:WASH,...o})
  for(let [l,r] of [.512,.761,.938].entries())b.add(b.lod?19:38,3,(u,v)=>f(u,r+v*.041,.009),l===2?p:l?i:peach,{...o,mode:DRY})
  b.add(b.lod?19:34,4,(u,v)=>f(u,1,-.07*v),p,{shade:m,...o})
  b.line([[x*.471,y-.447,z-.041],[x+.06,y-.174,z-.139],[x,y+.081,z]],i,.052,{...o,shade:peach})
 }
 cap(-.203,1.293,1.494,.571,.841,-.277,1)
 cap(.451,1.042,1.661,.458,.922,.296,2)
 cap(-.012,.842,1.841,.391,1.036,-.023,0)
 cap(.287,.769,-1.627,.416,.951,.079,1)
 cap(-.416,.768,-1.473,.373,1.038,-.167,2)
 return finish(b,[[.051,.457,-2.404],[.417,.421,-2.324],[.804,.513,-2.135],[.957,.747,-1.827]],[[.079,.516,2.309],[.436,.478,2.276],[.714,.597,2.196],[.927,.766,1.872]],{radius:R,plate:.363,tail:2.321,fc:p})
}
legends.push(mirage,ganoderma)

// 63. A single tapered blade is the spine of the car. The grip projects
// behind the cockpit and ends in a round pommel and a split silk tassel.
// Six sharpened strokes on the shoulders rise to meet the summoned blades.
function sword(b){
 const [d,i,m,p,e]=inks[b.id],R=.363,cyan='#8cd8bf',green='#226351',gold='#f2cd77',red='#a3292a'
 baseWash(b,.503,.449,2.091)
 b.ridge([[-2.456,.006,.378,-.006],[-2.213,.357,.421,-.117,.09],[-1.873,.542,.587,-.216,.167],[-1.298,.691,.761,-.284,.226],[-.742,.568,.793,-.35],[.024,.542,.584,-.318],[1.162,.483,.652,-.301,-.083],[1.792,.588,.582,-.257],[2.213,.211,.42,-.122]],i,{shape:1.079,shade:d})
 glass(b,[[-1.003,.113,.834,-.064],[-.761,.362,.916,-.271],[-.347,.469,1.038,-.446],[.306,.446,1.093,-.48],[.886,.392,.994,-.307],[1.284,.221,.767,-.096]],'#31877a',{shape:1.769})
 let blade=curve([[-2.499,.003,.393,.001],[-2.252,.194,.518,-.133],[-1.753,.291,.717,-.171],[-1.224,.387,.834,-.161],[-.841,.409,.909,-.181]])
 const surface=(u,v,h=0)=>{
  let [z,x,y,dh]=blade(u)
  return [x*v,y+dh*v+h,z]
 }
 b.pair(k=>{
  for(let [j,z] of axles(b).entries())brow(b,z,R,j?i:d,green,{turnIn:.248,height:.064,width:.143,reach:.186,drop:.111,rim:e,lean:.61,from:.011,to:1.012})
  b.add(b.lod?13:36,8,(u,v)=>surface(u,v),k>0?m:i,{shade:k>0?p:cyan,grade:-1,mode:JADE})
  for(let v of [.036,.778,.993])b.add(27,3,(a,q)=>surface(a,v+.027*q,.011),v===.993?p:gold,{mode:TRACE,life:28,phase:v})
  for(let j=0;j<7;j++){
   let a=.269+.098*j
   b.cut(circle(a,.416,.049,.312,4),[circle(a,.416,.031,.199,4)],(u,v)=>surface(u,v,.013),e,{mode:TRACE})
  }
  let slash=[[.044,.328,-2.387,.009],[.426,.25,-2.231,.073],[.794,.387,-2.021,.119],[1.018,.751,-1.716,.069],[.966,.842,-1.328,.042],[.817,.712,-.869,.011]]
  split(b,slash,d,m,{life:28,wind:.013,hairs:2})
  b.ribbon([[.73,.716,-1.006,.031],[.663,.476,-.549,.126],[.624,.348,-.203,.123],[.698,.387,.467,.159],[.888,.687,1.153,.107],[.973,.811,1.757,.006]],d,{shade:i,axis:'y'})
  b.leaf([[.136,.721,.714],[.216,.818,1.201],[.124,.728,1.831],[.096,.451,2.227]],[[.577,.51,.442],[.731,.726,1.027],[.764,.653,1.675],[.826,.512,2.173]],i,{shade:d,bow:.062,mode:DRY})
  split(b,[[.173,.516,2.202,.008],[.387,.607,2.162,.074],[.688,.711,2.091,.068],[.902,.843,1.887,.001]],m,cyan,{life:28,wind:0,hairs:1})
  // Quillons fold from the ridge to the sills.
  let A=[[.088,.96,-.728],[.369,.92,-.786],[.694,.824,-.883],[.998,.747,-1.062],[1.114,.706,-1.312]]
  let B=[[.142,.814,-.595],[.444,.739,-.603],[.729,.678,-.718],[.976,.609,-.931],[1.107,.68,-1.287]]
  b.leaf(A,B,m,{shade:i,bow:.039,n:20})
  b.line(A,gold,.017)
  b.line(B,e,.013)
  split(b,[[.836,.469,-.823,.017],[.871,.224,-.365,.047],[.772,.213,.441,.068],[.873,.456,1.001,.061],[1.144,1.042,1.596,.001]],e,m,{axis:'y',range:.197,wind:.038})
  b.ribbon([[.061,.387,2.271,.016],[.461,.434,2.169,.161],[.861,.686,2.044,.178],[.942,.87,1.517,.021]],i,{axis:'y',shade:d})
  for(let j=0;j<3;j++){
   let x=.231+.191*j,h=1.456-.185*j
   const sheath=curve([[.241,.538,.647],[.324+.11*j,.721,.87],[x,.914-.041*j,1.223],[x+.086,h-.171,1.722+.106*j],[x+.181+.158*j,h,2.139+.062*j]])
   let o={life:BLADE,phase:j*.817,range:.842-.136*j}
   const point=(u,v,off=0)=>{
    let [x,y,z]=sheath(u),a=v*2-1,w=.089*Math.sin(PI*u)**.627
    return [x+w*a,y-.067*Math.abs(a)*Math.sin(PI*u)+off,z-.024*a]
   }
   b.add(b.lod?14:27,6,(u,v)=>point(u,v),j===1?d:i,{shade:j===1?m:cyan,...o})
   b.add(17,2,(u,v)=>point(u,.421+.117*v,.006),gold,o)
   b.add(17,2,(u,v)=>point(u,.9+.09*v,.011),p,{...o,mode:DRY})
  }
  b.line([[.129,.912,-.87],[.292,.947,-.357],[.237,1.032,.211],[.296,.966,.772],[.276,.793,1.207],[.383,.721,1.497]],e,.014,{shade:m})
 })
 b.line([[0,.958,.831,.092],[0,.861,1.356,.126],[0,.739,1.774,.107],[0,.721,2.049,.107]],d,.129,{n:22,m:16})
 for(let j=0;j<8;j++){
  let z=1.203+.111*j
  collar(b,[0,.891-.188*j/7,z],[.142,0,0],[0,.144,.029],.061,j%2?e:m,{n:18})
 }
 b.oval([0,.716,2.132],[.188,.191,.061],e,{mode:WASH,shade:i})
 halo(b,[0,.719,2.206],3,gold,.142,.014,{life:28})
 halo(b,[0,.719,2.212],4,p,.077,.021,{life:28})
 for(let j=0;j<3;j++)split(b,[[.046,.662,2.178,.009],[.162,.571,2.266,.036],[.362,.638+.083*j,2.349,.053],[.413+.103*j,.826,2.512,.026],[.694+.073*j,.697+.076*j,2.727,.001]],j===1?e:red,j===2?gold:red,{phase:j*.596,wind:.337,range:.811,axis:'y',hairs:j===0?1:0})
 return finish(b,[[.11,.352,-2.369],[.393,.321,-2.258],[.746,.491,-2.098],[.969,.734,-1.834]],[[.143,.417,2.298],[.427,.443,2.239],[.756,.618,2.149],[.971,.876,1.911]],{radius:R,plate:.316,tail:2.319,fc:cyan,ports:[.447,.285,2.168]})
}
legends.push(sword)

// 64. Double-bellied medicine gourd, seated in a cradle of climbing
// vines. One branch carries an open bloom and the other a closed bud.
function herbs(b){
 const [d,i,m,p,e]=inks[b.id],R=.382,fruit='#ce7b31',green='#648747',newLeaf='#91ae4b'
 baseWash(b,.569,.528,2.113)
 b.ridge([[-2.311,.237,.439,-.114],[-1.901,.663,.686,-.289],[-1.327,.737,.826,-.315],[-.611,.461,.571,-.271],[.348,.593,.584,-.294],[1.347,.813,.819,-.354],[2.201,.432,.536,-.209]],m,{shade:d})
 glass(b,[[-1.24,.276,.786,-.096],[-.902,.491,.971,-.282],[-.321,.523,1.179,-.498],[.184,.509,1.171,-.522],[.716,.337,.871,-.267],[1.121,.174,.677,-.087]],'#406047')
 // A single continuously curved open profile instead of stacked globes.
 let section=curve([[.473,.084],[.594,.369],[.828,.486],[1.04,.397],[1.184,.212],[1.306,.314],[1.508,.238],[1.599,.097],[1.683,.113]])
 let tilt=(y)=>[.11-.367*(y-.719),y,1.653-.183*(y-.834)]
 const pigment=(u,v)=>{
  let [y,r]=section(u),a=TAU*v,[x,,z]=tilt(y)
  return [x+r*Math.cos(a),y+.19*r*Math.cos(a),z+r*Math.sin(a)]
 }
 b.add(b.lod?22:46,b.lod?14:31,pigment,fruit,{shade:p,mode:WASH})
 for(let j of [.436,.489,.52,.941]){
  b.add(3,22,(u,v)=>pigment(j+.021*u,v).map((a,k)=>a+(k===0?.014*Math.cos(v*TAU):k===2?.014*Math.sin(v*TAU):0)),j===.489?p:i)
 }
 b.oval(tilt(1.69),[.109,.037,.097],d,{shade:i,n:13,m:5})
 function leaf(A,w,c,o={}){
  b.ribbon(A.map(([x,y,z],j)=>[x,y,z,[.003,w,w*.636,.002][j]]),c,{...o,shade:newLeaf,mode:DRY,axis:'y',n:12})
  b.line(A.map(([x,y,z])=>[x+.008,y+.013,z+.009]),p,.008,{...o,n:12,m:3})
 }
 b.pair(k=>{
  for(let z of axles(b))brow(b,z,R,d,i,{turnIn:.198,height:.113,width:.159,reach:.176,drop:.114,rim:green})
  b.ribbon([[.019,.361,-2.363,.007],[.511,.399,-2.217,.123],[.813,.573,-1.921,.138],[1.009,.881,-1.344,.074],[.807,.849,-.896,.003]],i,{shade:green,axis:'y'})
  b.ribbon([[.071,.382,2.309,.017],[.402,.497,2.224,.162],[.818,.559,2.123,.164],[.924,.831,1.597,.013]],i,{axis:'y',shade:m})
  let stem=[[.897,.716,-.937,.041],[.713,.447,-.606,.094],[.842,.327,-.103,.117],[.734,.404,.513,.063],[.741,.841,1.154,.071],[.668,1.109,1.71,.049],[.458,.982,2.014,.024],[.252,.666,2.117,.012]]
  b.line(stem,d,.053,{mode:WASH,shade:green,life:7,range:.536})
  let vine=curve(stem)
  for(let j=0;j<6;j++){
   let [x,y,z]=vine(.146+j*.099)
   leaf([[x,y,z],[x+.149,y+.139,z+.023],[x+.189,y+.217,z+.229],[x+.127,y+.309,z+.403]],.122,j%2?i:green,{life:7,range:.69,phase:j})
  }
  leaf([[.062,.433,-2.329],[.278,.709,-1.983],[.514,.829,-1.512],[.556,.907,-1.239]],.142,i,{life:7,range:.19})
  split(b,[[.086,.511,-2.284,.011],[.303,.719,-1.68,.067],[.317,.841,-1.293,.036],[.257,.918,-.851,.004]],e,p,{axis:'x',range:.073,wind:.015})
  let centre=[.641,1.141,1.732]
  let o={life:35,phase:k===1?1:2,range:.693}
  for(let l=0;l<6;l++){
   let a=TAU*l/6
   let r=k<0?.081:.146
   b.ribbon([[...centre,.006],[.641+.47*r*Math.cos(a),1.185+.57*r*Math.sin(a),1.781,.054],[.641+r*Math.cos(a),1.233+r*Math.sin(a),1.752,.032],[.641+1.16*r*Math.cos(a),1.262+1.15*r*Math.sin(a),1.696,.002]],k>0?p:e,{mode:DRY,...o,n:9,m:4})
  }
  pin(b,[.646,1.194,1.804],.049,fruit,p)
 })
 leaf([[-.237,1.623,1.507],[-.447,1.655,1.617],[-.647,1.576,1.722],[-.784,1.417,1.83]],.111,i,{life:7,range:.849})
 b.line([[-.23,1.65,1.471],[-.179,1.774,1.455],[.008,1.733,1.59],[.013,1.664,1.667],[-.072,1.683,1.668]],i,.024,{life:7})
 pendant(b,0,1.169,1.943,.503,'#a7402b',e,4,.75)
 return finish(b,[[.079,.452,-2.372],[.442,.472,-2.266],[.819,.586,-2.047],[.953,.771,-1.736]],[[.053,.458,2.326],[.357,.49,2.288],[.794,.571,2.167],[.951,.782,1.912]],{radius:R,plate:.328,tail:2.32,fc:p})
}
legends.push(herbs)
