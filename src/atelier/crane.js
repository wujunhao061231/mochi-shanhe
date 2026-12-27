import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {mix} from '../data.js'
import {curve,DRY,STOP,LIGHT,WASH,TRACE,WINDOW} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {CRANE} from './life.js'
export function fold(b,a,d,e,c,options={}){
 const h=options.lift??0
 b.add(options.n||(b.lod?7:8),options.m||(b.lod?5:6),(u,v)=>{
  let t=Math.min(u,.99996)
  return a.map((s,i)=>mix(mix(s,d[i],v),e[i],t)+(i===1?h:0)*Math.sin(v*PI)*Math.sin(t*PI))
 },c,options)
}
export function crane(b){
 const [black,ink,grey,paper,red]=inks[10],milk='#fffbed',slate='#596a71'
 baseWash(b,.549,.513)
 b.ridge([[-2.432,.034,.389,-.041,.083],[-1.519,.443,.616,-.276,.245],[-.69,.542,.611,-.334,.251],[.61,.48,.567,-.199],[1.682,.383,.593,-.21,-.106],[2.234,.079,.463,-.081]],paper,{shape:1.008,shade:grey})
 canopy(b,[[-1.082,.203,.664,-.116,.104],[-.148,.504,1.061,-.481,.261],[.472,.496,1.237,-.653,.23],[.816,.447,1.117,-.438,.115],[1.357,.32,.762,-.27,.035],[1.695,.211,.545,-.102]],{rail:paper,fine:ink,glaze:'#77898d',arch:1.763})
 b.ridge([[-.336,.033,.985,-.041],[.219,.194,1.217,-.106,.221],[.538,.27,1.263,-.128,.036],[.721,.194,1.206,-.094,-.066],[1.053,.054,.994,-.077]],red,{shape:1.34,shade:'#cf3e26'})
 b.pair(()=>{
  const point=[.0,.389,-2.455],knee=[.421,.551,-1.918],root=[.445,.568,-.332],heel=[.824,.83,-1.172]
  const tip=[1.086,.731,-1.816],right=[1.074,.879,-1.129],neck=[.166,.622,-1.036]
  fold(b,point,knee,neck,milk)
  fold(b,neck,knee,root,paper)
  fold(b,knee,tip,point,ink,{shade:black})
  fold(b,knee,tip,heel,paper,{lift:.163})
  fold(b,tip,right,heel,milk,{lift:.093})
  fold(b,knee,heel,root,grey,{lift:.144,shade:paper})
  fold(b,root,heel,[1.046,.882,-.905],milk)
  fold(b,tip,[.912,.364,-2.164],point,paper)
  seam(b,[point,tip],red,.008)
  b.ribbon([[.063,.273,-2.337,.001],[.712,.24,-2.173,.05],[.945,.281,-2.082,.092],[1.126,.806,-1.766,.005]],ink,{shade:black,axis:'y',mode:DRY})
  const tail=[.414,.715,1.601],apex=[.867,.267,.345],elbow=[.756,.712,.86]
  fold(b,heel,apex,root,grey,{shade:paper})
  fold(b,root,elbow,apex,paper)
  fold(b,root,elbow,[.419,.71,.725],black)
  b.ribbon([[.966,.59,-1.139,.003],[.811,.329,-.691,.117],[.905,.214,.041,.082],[.951,.39,.634,.073],[.982,.685,.942,.006]],black,{axis:'y',mode:DRY,shade:ink})
  seam(b,[[.833,.323,-.761],[.908,.196,-.22],[.931,.194,.213],[.973,.367,.682]],red,.011)
  b.leaf([[.393,.746,.449],tail,[.261,.604,2.11]],[[.878,.737,.866],[1.031,.886,1.443],[.796,.52,2.155]],grey,{bow:.071,shade:paper})
  let o={life:CRANE,phase:.34}
  const pivot=[.379,.808,.778],corner=[.746,.982,1.558],top=[1.223,1.369,2.224],low=[.274,.633,2.022]
  fold(b,pivot,corner,top,milk,{...o,lift:.049})
  fold(b,pivot,corner,low,grey,{shade:slate,...o})
  fold(b,corner,low,top,paper,{...o})
  fold(b,pivot,[1.092,.914,1.592],top,paper,{...o,lift:.06})
  // The black tips are gathered like the underside of a folded wing.
  for(let j=0;j<4;j++){
   const start=[.441+.083*j,.784+.062*j,1.248+.108*j]
   const feather=[.775+.127*j,.804+.176*j,2.326+.055*j]
   let A=[.612+.13*j,.704+.112*j,1.969+.085*j]
   let B=[.82+.102*j,.747+.155*j,1.873+.093*j]
   const opts={life:CRANE,phase:.17*j,range:1-.091*j}
   fold(b,A,B,start,j%2?black:ink,opts)
   fold(b,A,B,feather,black,{shade:ink,...opts})
   if(!b.lod)b.line([start,A,feather],j===3?red:grey,.008,opts)
  }
  fold(b,[.094,.422,2.273],[.806,.524,2.164],[.931,.811,1.833],ink)
  fold(b,[.094,.422,2.273],[.776,.28,2.205],[.96,.608,2.112],milk)
  fold(b,[.129,.281,2.172],[.765,.334,2.205],[.628,.179,1.794],black)
  b.line([[.074,.306,2.166,.014],[.503,.227,2.081,.039],[.716,.269,2.148,.048],[.899,.474,2.119,.005]],black,.044)
 })
 lights(b,[[.047,.347,-2.433],[.463,.424,-2.292],[.914,.444,-2.161],[1.071,.635,-1.883]],
 [[.124,.522,2.283],[.766,.587,2.231],[1.064,.759,1.907]],'#fef1cb','#ff3825')
 signature(b,.34,2.333,.244)
 return {lamps:[.721,.58,2.26],exhausts:[[-.621,.258,2.248],[.621,.258,2.248]],shift:.024}
}
