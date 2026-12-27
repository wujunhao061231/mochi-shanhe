import {PI,TAU} from '../util.js'
import {mix} from '../data.js'
import {inks} from '../washField.js'
import {curve,DRY,JADE,LIGHT,TRACE} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {STEAM} from './life.js'
// Tea leaves are cool green against the warm Yixing clay. The two
// handles and hollow spouts preserve the silhouette of a teapot.
export function teapot(b){
 const [black,umber,red,copper,leaf]=inks[20],mud='#86432e',dark='#23493e',tea='#619066',paper='#ffe3ae'
 baseWash(b,.68,.598,2.173)
 b.ridge([[-2.238,.288,.459,-.071,.097],[-2.024,.595,.698,-.247,.12],[-1.428,.746,.811,-.253,.071],[-.468,.691,.78,-.207],[.453,.654,.759,-.216],[1.318,.704,.822,-.281],[1.991,.515,.731,-.167,-.126],[2.251,.234,.481,-.086]],mud,{shade:red,shape:2.51})
 canopy(b,[[-1.201,.352,.81,-.129,.152],[-.635,.517,1.094,-.311,.119],[.016,.626,1.292,-.563,.05],[.541,.633,1.337,-.613,-.076],[1.084,.544,1.062,-.261,-.083],[1.49,.291,.807,-.061,-.071]],{rail:umber,fine:copper,glaze:'#4c3d38',arch:2.71})
 const lid=curve([[.113,1.418],[.346,1.357],[.464,1.288],[.478,1.234]])
 b.add(15,b.lod?24:48,(u,v)=>{
  let [r,h]=lid(u)
  return [Math.cos(v*TAU)*r,h,.31+Math.sin(v*TAU)*r*1.51]
 },red,{shade:umber})
 b.oval([0,1.423,.31],[.162,.103,.149],red)
 b.oval([0,1.346,.501],[.216,.054,.163],tea)
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.162,.51,2.173*k],[.441,.668,2.09*k],[.609,.871,1.721*k],[.623,.779,1.216*k],[.665,.499,.741*k]],
    [[.126,.278,2.171*k],[.381,.269,2.098*k],[.554,.227,1.794*k],[.586,.282,1.223*k],[.643,.251,.783*k]],black,{shade:umber,bulge:.031})
   const arch=curve([[.26,.556,2.188,.191],[.729,.676,2.011,.278],[.837,.928,1.486,.263],[.829,.803,1.047,.223],[.76,.391,.639,.147]])
   b.add(b.lod?19:39,b.lod?8:17,(u,v)=>{
    let [x,y,z,w]=arch(u),a=PI*v
    return [x-w*Math.cos(a),y+.1*Math.sin(a)-.071*v,z*k]
   },red,{shade:umber})
   seam(b,[[.117,.346,2.253*k],[.693,.393,2.203*k],[.98,.709,1.981*k],[1.108,.862,1.682*k],[1.062,.826,1.209*k],[.963,.57,.93*k]],copper,.056)
   b.ribbon([[.113,.263,2.217*k,.003],[.697,.284,2.203*k,.141],[1.017,.543,2.019*k,.091],[1.068,.794,1.859*k,.005]],black,{axis:'y',shade:umber,mode:DRY})
  }
  const handle=[[.703,.728,-.826,.061],[.834,.894,-.614,.076],[.877,.876,-.143,.058],[.929,.716,.462,.056],[.947,.477,.593,.071],[.938,.33,.312,.064],[.798,.358,-.127,.055],[.737,.52,-.443,.092]]
  b.line(handle,red,.07,{shade:umber,m:b.lod?6:13})
  seam(b,handle.map(([x,y,z,w])=>[x+w*.953,y,z]),copper,.011)
  b.ribbon([[.844,.311,-.916,.004],[.796,.242,-.727,.089],[.719,.229,.119,.081],[.818,.228,.638,.111],[.894,.482,1.038,.007]],dark,{shade:tea,axis:'y'})
  // A leaf and its vein share one edge. The curl is greater on unloading.
  for(let i=0;i<3;i++){
   let v=i*.272,y=.354+.13*i
   let A=[[.744,y,-.583+v,.008],[.886,y+.138,-.288+v,.066],[.96,y+.226,-.03+v,.091],[.971,y+.353,.211+v,.005]]
   b.ribbon(A,dark,{shade:tea,mode:DRY,axis:'y',life:STEAM,phase:i*1.04,range:.18})
   seam(b,A.map(([x,y,z])=>[x+.03,y,z]),leaf,.006,{life:STEAM,phase:i*1.04,range:.18})
  }
  b.ribbon([[.031,.613,-2.197,.008],[.122,.767,-2.031,.131],[.188,.874,-1.621,.102],[.22,.819,-1.089,.018]],tea,{mode:DRY,shade:leaf})
  b.ribbon([[.086,.384,2.195,.011],[.395,.495,2.204,.212],[.833,.567,2.136,.168],[.928,.843,1.862,.001]],umber,{shade:red,axis:'y'})
  const spout=curve([[.249,.719,1.29,.19],[.411,.868,1.52,.137],[.582,.914,1.851,.086],[.644,.987,1.994,.116]])
  function tube(u,v){
   let [x,y,z,r]=spout(u)
   return [x+r*Math.sin(v*TAU),y+r*Math.cos(v*TAU),z-r*.331*Math.cos(v*TAU)]
  }
  b.add(19,b.lod?9:24,tube,red,{shade:umber})
  b.line(Array.from({length:22},(_,j)=>tube(1,j/21)),copper,.018,{n:25})
  b.oval([.654,.996,1.981],[.093,.09,.036],black)
  for(let j=0;j<2;j++){
   const s=.065*j
   b.ribbon([[.646,.978,2.002,.003],[.627+s,1.093,2.063,.028],[.744+s,1.181,2.087,.038],[.786+s,1.243,2.132,.019],[.673+s,1.331,2.144,.009],[.712+s,1.427,2.126,.001]],'#92aa97',{shade:'#ede9d6',mode:DRY,life:STEAM,wind:.18,phase:j*2.68,range:1.13})
  }
  b.line([[.052,.333,2.278],[.528,.218,2.182],[.846,.327,2.077],[.981,.455,1.882]],black,.041)
 })
 lights(b,[[.097,.472,-2.289],[.584,.522,-2.249],[.924,.616,-2.112],[1.106,.802,-1.902]],
 [[.118,.519,2.338],[.612,.544,2.315],[.949,.686,2.142],[1.07,.772,1.936]],paper,'#ff4622')
 signature(b,.381,2.346,.257)
 return {lamps:[.622,.55,2.292],exhausts:[[-.542,.272,2.18],[.542,.272,2.18]],shift:.029,radius:.384}
}
