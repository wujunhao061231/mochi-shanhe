import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {curve,DRY,LIGHT,STOP,WASH,TRACE,WINDOW} from './quill.js'
import {seam,lights,signature,baseWash,canopy} from './bones.js'
import {STRING} from './life.js'
// A long-necked instrument, its bridges clear of the canopy on the right.
// Thirteen inlaid markers use the harmonic divisions of the string.
export function zither(b){
 const [black,wood,clay,brass,ivory]=inks[12],red='#b23922',glaze='#4a392d',umber='#683633'
 baseWash(b,.676,.516,2.186)
 b.ridge([[-2.342,.589,.764,-.118,.079],[-2.202,.647,.797,-.223,.107],[-1.735,.714,.829,-.141,.183],[-1.329,.66,.833,-.178],[-.923,.57,.811,-.193],[-.624,.549,.814,-.267],[-.328,.653,.807,-.246],[.874,.672,.803,-.266],[1.32,.58,.776,-.211],[2.108,.57,.722,-.14],[2.295,.439,.647,-.163]],wood,{shade:umber,shape:3.87})
 // The driver rests to the left. Both the headrest and instrument have their own footprint.
 const chamber=curve([[-.95,.165,.782,-.047,.162],[-.577,.261,.957,-.131,.069],[.057,.32,1.173,-.358,.083],[.543,.291,1.181,-.392,.054],[1.141,.24,.918,-.127,-.036],[1.354,.179,.775,-.052,-.048]])
 function cab(u,v){
  const [z,w,y,h,d]=chamber(u)
  return [-.356+w*v,y+h*v*v,z+d*v*v]
 }
 b.add(b.lod?18:47,16,(u,v)=>cab(u,v*2-1),glaze,{mode:WINDOW})
 for(let k of [-1,1]){
  let sample=w=>Array.from({length:21},(_,i)=>cab(i/20,w))
  b.line(sample(k*.979),black,.028);b.line(sample(k*.943),brass,.011)
  b.ribbon(sample(k*.54).map(([x,y,z],j)=>[x,y+.013,z,.039*Math.sin(PI*j/20)]),wood,{mode:DRY})
 }
 b.oval([-.355,.811,1.364],[.244,.071,.193],black)
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.565,.667,k*2.271],[.628,.759,k*1.972],[.59,.852,k*1.386],[.604,.787,k*1.042],[.616,.704,k*.746]],
   [[.84,.471,k*2.238],[1.006,.763,k*1.916],[1.055,.939,k*1.423],[1.06,.841,k*1.091],[.853,.415,k*.705]],clay,{shade:wood,bow:.039})
   let edge=[[.22,.346,k*2.279],[.774,.364,k*2.215],[.916,.516,k*2.125],[1.057,.873,k*1.773],[1.068,.927,k*1.448],[1.072,.869,k*1.083],[.952,.702,k*.823]]
   b.ribbon(edge.map(([x,y,z],i)=>[x,y,z,[.013,.148,.114,.061,.06,.093,.003][i]]),black,{shade:wood,axis:'y'})
   seam(b,edge.map(([x,y,z])=>[x+.021,y-.048,z]),brass,.013)
   b.ribbon([[.574,.679,k*2.269,.005],[.794,.865,k*1.813,.093],[.834,.943,k*1.387,.085],[.776,.874,k*.986,.041],[.763,.689,k*.452,.007]],clay,{mode:DRY,shade:brass})
  }
  b.leaf([[.076,.601,-2.315],[.468,.612,-2.189],[.637,.765,-1.947],[.61,.753,-1.344],[.617,.719,-.827]],
   [[.076,.317,-2.306],[.37,.272,-2.172],[.581,.265,-1.843],[.562,.306,-1.148],[.599,.396,-.776]],black,{shade:wood,bulge:.026})
  b.ribbon([[.746,.81,-1.113,.037],[.814,.694,-.756,.104],[.771,.67,-.254,.121],[.736,.714,.616,.134],[.803,.796,1.056,.052]],wood,{shade:clay,axis:'y'})
  b.ribbon([[.859,.621,-1.123,.008],[.94,.375,-.754,.128],[.799,.267,-.282,.077],[.793,.276,.308,.094],[.913,.526,.939,.183],[.821,.872,1.361,.006]],black,{axis:'y',shade:wood})
  b.line([[.94,.302,-.918],[.943,.159,-.519],[.904,.149,.617],[.937,.331,.969]],red,.026)
  // A curled scroll in the negative space beneath the long sound board.
  b.line([[.914,.598,-.762],[.892,.499,-.312],[.872,.517,.442],[.883,.621,.677],[.866,.704,.562],[.869,.619,.478]],brass,.015)
  b.ribbon([[.103,.643,-2.356,.066],[.454,.527,-2.311,.174],[.793,.572,-2.217,.117],[.962,.694,-2.11,.02]],wood,{shade:clay,axis:'y'})
  b.ribbon([[.09,.597,2.229,.053],[.511,.541,2.194,.138],[.838,.545,2.133,.112],[.949,.676,2.081,.02]],wood,{shade:black,axis:'y'})
  b.line([[.076,.286,2.19],[.5,.205,2.153],[.678,.224,2.142],[.935,.412,2.025]],wood,.053)
 })
 // Instrument top lies above the right longitudinal shoulder.
 const centre=.299
 const soundboard=curve([[-2.306,.286,.869],[-1.816,.355,.921],[-1.027,.313,.938],[-.58,.267,.931],[-.198,.304,.914],[.48,.318,.9],[1.108,.288,.896],[1.466,.246,.873],[1.87,.335,.855],[2.246,.264,.823]])
 const top=(u,v)=>{let [z,w,y]=soundboard(u);return [centre+v*w,y-.048*v*v,z]}
 b.add(b.lod?32:81,12,(u,v)=>top(u,2*v-1),umber,{shade:wood})
 for(let k of [-1,1])b.line(Array.from({length:32},(_,i)=>top(i/31,k)),clay,.022)
 for(let k of [-1,1]){
  let z=k*2.094,y=k<0?.948:.891
  b.line([[.047,y,z],[.299,y+.023,z],[.549,y,z]],black,.043)
  b.line([[.081,y+.038,z],[.294,y+.058,z],[.528,y+.038,z]],ivory,.011)
 }
 for(let j=0;j<7;j++){
  let k=(j-3)/3,x=centre+k*.175
  let a=[[x,.641,-2.366],[x,.821,-2.291],[x,1.021-.025*k*k,-2.094],[x,1.002-.024*k*k,-.091],[x,.967-.023*k*k,2.095],[x,.798,2.214],[x,.657,2.279]]
  b.line(a,j%2?brass:ivory,.006+.004*(1-j/6),{life:STRING,phase:j+1,n:b.lod?25:74,m:5})
  b.oval([x,.651,2.28],[.023,.042,.028],j%2?red:brass,{n:9,m:5})
 }
 for(let u of [1/8,1/6,1/5,1/4,1/3,2/5,1/2,3/5,2/3,3/4,4/5,5/6,7/8]){
  let w=u===.5?.039:.024
  b.oval([.068,.963-.052*u,(u-.5)*4.17],[w,.014,w],ivory,{n:9,m:6})
 }
 lights(b,[[.028,.572,-2.384],[.541,.549,-2.353],[.792,.576,-2.276],[.967,.716,-2.161]],
 [[.033,.509,2.342],[.413,.513,2.326],[.827,.559,2.253],[.98,.732,2.126]],'#ffefbd','#ff4028')
 signature(b,.352,2.308,.303)
 return {lamps:[.734,.538,2.27],exhausts:[[-.563,.264,2.236],[.563,.264,2.236]],shift:.026,radius:.376}
}
