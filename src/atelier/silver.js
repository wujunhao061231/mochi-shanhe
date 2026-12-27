import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {WING} from './life.js'
import {mix} from '../data.js'

// Two separate wings on each side of the body. The outer frame, cells,
// embossed veins and tiny hanging bells share the same moving hinge.
function wing(b,leading,trailing,c,lining,edge,scale,phase){
 const f=curve(leading),g=curve(trailing),o={life:WING,range:scale,phase}
 const sample=(u,v,h=.0)=>{
  const a=f(u),d=g(u)
  const r=4*v*(1-v)*Math.sin(PI*u)
  return [mix(a[0],d[0],v)+.023*r+h*.32,mix(a[1],d[1],v)+.094*r+h,mix(a[2],d[2],v)+.013*r+h*.59]
 }
 b.add(b.lod?19:44,b.lod?6:18,(u,v)=>sample(u,v),c,{shade:lining,...o})
 for(let v of [0,1]){
  const outline=Array.from({length:19},(_,i)=>[...sample(i/18,v),.008+.018*Math.sin(PI*i/18)**.62])
  b.line(outline,edge,.021,{...o,n:b.lod?19:53})
 }
 for(let j=0;j<3;j++){
  const F=t=>sample(t,.196+j*.292+.1*Math.sin(4.2*t),.007)
  const pts=Array.from({length:13},(_,i)=>[...F(i/12),.006+.005*Math.sin(PI*i/12)])
  b.line(pts,j===1?edge:'#ceaaca',.011,{...o,n:b.lod?13:29})
  if(!b.lod){
   let t=.64+j*.042
   const eye=(u,v,h)=>sample(t+.086*Math.cos(TAU*u)*v,.211+j*.273+.115*Math.sin(TAU*u)*v,h)
   b.add(23,4,(u,v)=>eye(u,v,.021),edge,{mode:TRACE,...o})
   b.add(19,4,(u,v)=>eye(u,.694*v,.027),'#522551',{mode:TRACE,...o})
   b.oval(eye(.242,.3,.032),[.018,.023,.023],'#ffddb2',{n:9,m:4,...o})
  }
 }
 if(!b.lod){
  for(let i=0;i<6;i++){
   const t=.438+.065*i
   b.oval(sample(t,.888,.019),[.016,.017,.021],edge,{...o,n:8,m:5})
  }
 }
}
export function butterfly(b){
 const [dark,berry,orchid,tint,silver]=inks[7],ecru='#ffedd5',frost='#dce7f7',coal='#18152e'
 baseWash(b,.569,.41,2.102)
 b.ridge([[-2.422,.073,.474,-.108,.163],[-2.26,.334,.556,-.174,.21],[-1.436,.417,.673,-.185,.154],[-.698,.565,.588,-.291],[.251,.63,.594,-.241],[1.32,.59,.682,-.173],[2.06,.306,.736,-.245],[2.267,.148,.652,-.14]],berry,{shade:dark,shape:1.32})
 canopy(b,[[-1.398,.248,.643,-.131,.189],[-.841,.486,.861,-.32,.113],[-.096,.49,1.136,-.549,.155],[.431,.462,1.187,-.564,.032],[1.082,.42,.997,-.334,-.117],[1.714,.277,.687,-.121,-.133]],{arch:2.39,rail:frost,fine:orchid,glaze:'#8d639e',spine:berry})
 b.pair(()=>{
  // The leading shell grows from the nose. Its rim loops over the tyre.
  wing(b,[[.044,.361,-2.399],[.457,.441,-2.269],[.881,.608,-2.061],[1.059,.807,-1.717],[1.041,.962,-1.29],[1.025,.909,-.964]],
  [[.044,.361,-2.399],[.364,.615,-1.813],[.488,.652,-1.424],[.521,.721,-1.156],[.644,.816,-.876],[1.025,.909,-.964]],berry,orchid,silver,.302,1.47)
  b.ribbon([[.095,.237,-2.413,.003],[.432,.216,-2.309,.041],[.868,.294,-2.218,.069],[1.013,.536,-2.054,.082],[1.047,.766,-1.749,.023]],dark,{shade:berry,axis:'y',mode:DRY})
  seam(b,[[.101,.475,-2.358],[.124,.601,-2.12],[.213,.694,-1.734],[.346,.715,-1.451]],silver,.014)
  b.ribbon([[.413,.561,-1.126,.008],[.672,.529,-.759,.19],[.76,.391,-.108,.183],[.741,.393,.398,.206],[.885,.571,.871,.083],[.967,.831,1.489,.012]],berry,{axis:'y',shade:orchid,mode:WASH})
  b.line([[.73,.264,-.962],[.898,.168,-.42],[.866,.187,.485],[.931,.334,1.037]],silver,.022)
  seam(b,[[.83,.242,-.873],[.97,.213,-.341],[1.016,.375,.033],[.882,.723,.818],[.923,.775,.94]],tint,.017,{life:WING,range:.34})
  // Open-work silver scrolls suspended between the two shells.
  for(let j=0;j<2;j++){
   const spiral=Array.from({length:31},(_,i)=>{
    const t=i/30,a=PI*(t*2.43-.99)+j*PI,r=.219*(1.-.827*t)
    return [.806+.138*Math.sin(PI*t),.524+(j?-.105:.065)+r*Math.sin(a),-.272+j*.68+1.687*r*Math.cos(a),.023-.014*t]
   })
   b.line(spiral,frost,.022,{life:WING,range:.35,n:b.lod?24:48})
   b.oval(spiral[30].slice(0,3),[.027,.037,.034],tint,{life:WING,range:.35,n:9,m:5})
  }
  b.ribbon([[.507,.567,.503,.017],[.659,.754,1.018,.162],[.821,.848,1.496,.26],[.892,.662,1.888,.172],[.714,.404,2.148,.133],[.269,.301,2.259,.008]],dark,{shade:orchid,mode:WASH})
  wing(b,[[.278,.776,.951],[.489,.824,.994],[.738,1.022,1.173],[1.136,1.191,1.483],[1.223,1.259,1.844],[1.19,1.244,1.973]],
    [[.278,.776,.951],[.339,.761,1.232],[.324,.826,1.724],[.463,.982,2.058],[.813,1.083,2.143],[1.19,1.244,1.973]],dark,orchid,frost,1.12,.412)
  wing(b,[[.214,.617,1.888],[.324,.699,1.964],[.603,.881,2.006],[.832,1.044,2.186],[1.025,1.077,2.305]],
    [[.214,.617,1.888],[.416,.513,2.176],[.726,.535,2.274],[1.031,.83,2.359],[1.025,1.077,2.305]],berry,orchid,silver,.944,-.426)
  // A small drop of pale enamel hangs from the rear edge.
  let o={life:WING,range:.944,phase:-.426}
  b.line([[.884,.604,2.266],[.897,.498,2.281],[.874,.419,2.286]],silver,.009,o)
  b.oval([.874,.414,2.289],[.042,.078,.042],ecru,o)
  b.ribbon([[.053,.582,2.238,.011],[.442,.453,2.23,.109],[.733,.326,2.207,.089],[.978,.391,2.169,.012]],coal,{axis:'y',shade:berry})
  b.line([[.131,.271,2.26],[.517,.183,2.203],[.758,.255,2.173],[1.015,.593,2.006]],silver,.014)
 })
 b.oval([0,.708,2.225],[.111,.172,.062],silver)
 b.oval([0,.708,2.261],[.069,.137,.055],orchid)
 lights(b,[[.054,.289,-2.43],[.473,.377,-2.335],[.783,.469,-2.183],[.988,.697,-1.995]],
 [[.113,.551,2.326],[.498,.484,2.329],[.786,.551,2.332],[1.041,.799,2.37]],'#e0ecff','#fd2854')
 signature(b,.365,2.339,.263)
 return {lamps:[.611,.531,2.318],exhausts:[[-.534,.255,2.198],[.534,.255,2.198]],shift:.058}
}
