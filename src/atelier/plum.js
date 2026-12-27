import {inks} from '../washField.js'
import {TAU,PI} from '../util.js'
import {curve,DRY,MOTIF,STOP,LIGHT,WASH,TRACE} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'

// A blossom is formed by five small overlapping shells. Their angle, rather
// than their projected area, controls the bloom on turn-in.
export function bloom(b,x,y,z,r,c,roll=0,lean=0,phase=0,k=5){
 const ang=b.r()*PI
 for(let i=0;i<k;i++){
  const a=TAU*i/k+ang
  b.add(b.lod?4:9,b.lod?3:5,(u,v)=>{
   const d=r*(.143+.927*u),side=(2*v-1)*r*.496*Math.sqrt(Math.sin(PI*u))
   let U=d*Math.sin(a)+side*Math.cos(a),V=d*Math.cos(a)-side*Math.sin(a)
   let s=.361*u*u*r+side*side*.436/r+r*.028*i
   let m=V*Math.cos(lean)-s*Math.sin(lean),n=s*Math.cos(lean)+V*Math.sin(lean)
   return [x+U*Math.cos(roll)-n*Math.sin(roll),y+n*Math.cos(roll)+U*Math.sin(roll),z+m]
  },'#87102f',{shade:c,life:5,phase,mode:TRACE})
 }
 b.oval([x,y+.046*r,z],[.189*r,.166*r,.184*r],'#ffe7a5',{life:5,phase,n:8,m:5})
}
// A short wheelbase roadster shaped by folded album leaves and a spray of plum.
export function plum(b){
 const [dark,ink,light,paper,rouge]=inks[4],bark='#291c29',pearl='#fff7ee'
 baseWash(b,.59,.527)
 b.ridge([[-2.194,.288,.624,-.074,.082],[-1.984,.568,.678,-.131,.181],[-1.427,.581,.767,-.136],[0,.52,.713,-.177],[.624,.469,.792,-.181],[1.853,.61,.706,-.111,-.176],[2.218,.34,.579,-.156]],paper,{shade:'#d1c3c2',shape:2.27})
 canopy(b,[[-.843,.271,.75,-.041,.21],[-.564,.511,.957,-.291,.105],[.114,.647,1.256,-.624,-.006],[.64,.669,1.29,-.605,-.087],[1.203,.54,1.122,-.45,-.126],[1.63,.281,.731,-.063]],{rail:paper,fine:rouge,glaze:'#8f8386',arch:3.091})
 b.ridge([[-.105,.071,1.204,-.01],[.123,.412,1.287,-.131],[.39,.451,1.339,-.124],[.651,.444,1.331,-.114],[1.011,.143,1.211,-.031]],paper,{shade:'#dbc5ca'})
 b.pair(side=>{
  for(let k of [-1,1]){
   let arch=[[.511,.307,2.216,.093,-.21],[.716,.601,2.104,.256,-.31],[.84,.832,1.789,.269,-.13],[.848,.899,1.373,.26,.12],[.81,.779,1.024,.179,.36],[.784,.479,.772,.046,.41],[.896,.307,.457,.004,.18]]
   b.ribbon(arch.map(([x,y,z,w,turn])=>[x,y,z*k,w,-k*turn]),pearl,{shade:paper,mode:WASH,bow:k*-.113})
   seam(b,[[.986,.431,2.073*k],[1.022,.738,1.902*k],[1.091,.862,1.558*k],[1.016,.855,1.063*k],[.852,.574,.827*k]],dark,.015)
   // Bent branch guards wind around the outer circumference.
   let a=[[.306,.208,2.183*k,.033],[.778,.237,2.168*k,.063],[1.057,.444,2.011*k,.057],[1.122,.806,1.766*k,.026],[1.108,.904,1.554*k,.004]]
   b.line(a,dark,.041,{shade:ink})
   b.line([[.675,.207,2.14*k,.021],[.861,.209,2.099*k,.013],[1.032,.28,2.023*k,.004]],bark)
   let center=[.758,.614,2.206*k]
   b.oval(center,[.111,.128,.049],dark)
   b.oval([center[0],.614,2.231*k],[.076,.093,.039],k<0?'#ffdfb1':'#d72034',{mode:k<0?LIGHT:STOP})
   b.add(36,4,(u,v)=>{
    let theta=u*TAU,r=(.105+v*.034)*(1+.11*Math.sin(5*theta))
    return [.758+r*Math.cos(theta),.614+r*Math.sin(theta),2.263*k]
   },k<0?paper:'#ff573d',{mode:k<0?LIGHT:STOP})
  }
  b.leaf([[.273,.513,-2.127],[.479,.576,-1.966],[.571,.643,-1.617],[.573,.628,-1.107],[.668,.559,-.786]],
    [[.274,.278,-2.113],[.449,.247,-1.984],[.557,.262,-1.682],[.568,.293,-1.081],[.663,.369,-.782]],dark,{bulge:.014,bow:.01,shade:ink})
  seam(b,[[.134,.611,-2.182],[.231,.671,-1.913],[.299,.736,-1.469],[.408,.657,-.846]],'#95475b',.008)
  b.ribbon([[.793,.659,-1.136,.007],[.876,.443,-.949,.034],[.917,.264,-.601,.093],[.923,.209,-.214,.04],[.932,.267,.333,.023],[.886,.586,.889,.013]],ink,{axis:'y',mode:DRY,shade:dark})
  b.ribbon([[.742,.652,-1.228,.029],[.702,.483,-.702,.211],[.788,.477,-.183,.181],[.773,.529,.302,.206],[.888,.714,.857,.131],[.861,.847,1.143,.017]],paper,{axis:'y',mode:WASH,shade:pearl})
  let stem=[[.858,.231,-.743,.009],[.87,.337,-.442,.02],[.903,.454,-.096,.021],[.896,.446,.135,.035],[.958,.666,.451,.043],[1.011,.781,.736,.053],[.936,.644,.943,.027],[.73,.591,1.304,.007]]
  b.line(stem,bark)
  seam(b,[[.91,.462,.004],[.925,.613,-.163],[.919,.63,-.448],[.878,.751,-.604]],ink,.014)
  for(let [j,x] of [[2,.091],[4,.129],[5,.064]]){
   let p=stem[j]
   bloom(b,p[0]+.022,p[1],p[2],x,j===4?'#dc2852':'#ce6275',-1.033,.16,j*.476)
  }
  if(side===1){
   b.line([[.967,.62,1.094,.012],[1.041,.758,1.228,.037],[.961,.89,1.433,.046],[.846,.94,1.863,.029],[.499,.854,2.015,.017],[.298,.791,2.158,.003]],bark)
   bloom(b,.852,.937,1.886,.137,rouge,-.576,.613,.18)
   bloom(b,.559,.884,1.974,.092,'#dc4968',-.364,.351,.18)
  }
  b.ribbon([[.031,.226,-2.261,.027],[.281,.203,-2.281,.067],[.704,.293,-2.213,.041],[.927,.494,-2.019,.002]],bark,{shade:rouge,axis:'y'})
  b.ribbon([[.068,.347,2.207,.091],[.409,.337,2.184,.128],[.756,.359,2.119,.079],[.985,.516,1.988,.007]],bark,{axis:'y',shade:light,mode:DRY})
 })
 // A real, asymmetric three-dimensional branch crosses the rear deck.
 b.line([[.703,.796,1.659,.051],[.413,.83,1.817,.043],[.266,.756,1.853,.03],[-.099,.763,1.944,.017],[-.367,.722,2.13,.003]],bark)
 bloom(b,.24,.805,1.863,.121,'#c62b4a',.1,.531,1.45)
 bloom(b,-.112,.795,1.954,.076,'#ed6077',.264,.484,1.45)
 b.line([[-.889,.593,2.083],[-.458,.633,2.171],[0,.583,2.263],[.668,.609,2.166]],rouge,.009,{mode:STOP})
 signature(b,.407,2.272,.268)
 return {lamps:[.757,.614,2.301],exhausts:[[-.546,.261,2.109],[.546,.261,2.109]]}
}
