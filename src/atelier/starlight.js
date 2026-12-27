import {PI,TAU} from '../util.js'
import {mix,clamp} from '../data.js'
import {inks} from '../washField.js'
import {curve,STARRY,DRY,LIGHT,STOP,TRACE} from './quill.js'
import {seam,lights,baseWash,canopy,signature} from './bones.js'
import {RING} from './life.js'
// The crack lines belong to the edges of curved thrown sherds. Each
// sherd follows one small drifting orbit, even in the garage.
function section(b,p,dusk,frost,phase,range=.711,number=5){
 const options={life:RING,phase,range}
 b.add(b.lod?6:15,b.lod?5:11,p,dusk,{...options,mode:STARRY,shade:frost})
 seam(b,Array.from({length:11},(_,i)=>p(i/10,.972)),'#88b9d2',.008,{...options,n:b.lod?10:24})
 if(b.lod)return
 // An oil spot has a nearly black centre and a thin, graded blue rim.
 for(let i=0;i<number;i++){
  let t=.181+b.r()*.682,d=.132+b.r()*.693,r=.016+b.r()**2*.061
  let [x,y,z]=p(t,d)
  let h=Math.max(.047,Math.hypot(...p(.92,d).map((u,i)=>u-p(.08,d)[i])))
  let w=Math.max(.047,Math.hypot(...p(t,.92).map((u,i)=>u-p(t,.08)[i])))
  let shape=(u,v)=>{
   let a=u*TAU,k=v*r*(1.+.11*Math.sin(a*3))
   let [x,y,z]=p(t+Math.cos(a)*k/h,d+Math.sin(a)*k/w)
   return [x+.012,y+.011,z+.008]
  }
  b.add(13,3,(u,v)=>shape(u,.77+.23*v),i%2?'#6ba4df':frost,{...options,mode:TRACE,shade:'#dddaf2'})
  b.add(11,3,(u,v)=>shape(u,.761*v),'#222442',{...options,mode:TRACE})
 }
}
export function starlight(b){
 const [night,blue,iris,ice,rim]=inks[15],deep='#111328',fire='#d78c52',violet='#6861ad'
 baseWash(b,.585,.507,2.102)
 b.ridge([[-2.368,.269,.293,-.068,.211],[-2.071,.464,.516,-.175,.164],[-1.512,.622,.604,-.186,.133],[-.602,.568,.554,-.207],[.94,.662,.574,-.189],[1.787,.546,.698,-.216,-.096],[2.294,.237,.539,-.201,-.14]],night,{shade:iris,mode:STARRY})
 canopy(b,[[-1.632,.163,.558,-.073,.201],[-.844,.508,.886,-.344,.079],[-.086,.547,1.099,-.616,.086],[.611,.543,1.159,-.646,.037],[1.252,.435,.962,-.371,-.112],[1.785,.254,.689,-.152]],{glaze:'#565487',rail:blue,fine:rim,arch:3.94})
 b.oval([0,1.151,.459],[.113,.031,.223],violet,{mode:STARRY})
 b.pair(s=>{
  for(let k of [-1,1]){
   b.leaf([[.059,.349,k*2.305],[.414,.576,k*2.048],[.567,.787,k*1.828],[.661,.826,k*1.238],[.616,.598,k*.611]],
    [[.059,.196,k*2.194],[.412,.218,k*2.014],[.547,.236,k*1.599],[.571,.239,k*1.002],[.597,.336,k*.671]],deep,{shade:night,bulge:.019})
   // S-curve from the splitter to a rolled lip above the tyre.
   const f=curve([[.196,.39,2.255,.192],[.641,.594,2.061,.318],[.766,.85,1.73,.264],[.823,.931,1.171,.22],[.661,.637,.609,.226]])
   const scallop=(t,v)=>{
    let [x,y,z,d]=f(t),q=v-.5
    return [x+d*q*2,y+.074*Math.sin(v*PI)-.138*q*q,k*(z-.093*Math.sin(PI*v))]
   }
   for(let i=0;i<4;i++){
    let bounds=(j,d)=>(j+.193*Math.sin(j*4.28)*(d*2-1))/4
    let p=(u,v)=>scallop(mix(bounds(i,v),bounds(i+1,v),.014+.953*u),v)
    section(b,p,i===2?iris:night,i%2?iris:blue,2.21*i+k*.64,.274,4)
   }
   b.ribbon([[.137,.23,2.299*k,.018],[.607,.299,2.212*k,.052],[.969,.492,2.026*k,.103],[1.071,.784,1.787*k,.082],[1.072,.893,1.234*k,.008]],night,{axis:'y',shade:iris,mode:DRY})
   seam(b,[[.393,.313,2.27*k],[.824,.409,2.162*k],[1.087,.774,1.866*k],[1.089,.879,1.426*k]],fire,.009)
  }
  const strip=curve([[-1.006,.688,.71,.089],[-.622,.766,.556,.238],[-.137,.797,.471,.216],[.533,.772,.527,.272],[.964,.886,.66,.241],[1.436,.893,.927,.096]])
  for(let i=0;i<4;i++){
   function p(u,v){
    let A=(i+.034)*.25+.101*(v-.5),B=(i+.937)*.25+.14*(v-.5)
    let [z,x,y,d]=strip(clamp(mix(A,B,u)))
    return [x+.053*Math.sin(u*PI)+.046*Math.sin(v*PI),y+d*(2*v-1),z]
   }
   section(b,p,i%2?iris:blue,i%2?night:violet,1.883*i,.589,4)
  }
  b.ribbon([[.843,.514,-.971,.009],[.961,.309,-.689,.064],[.893,.207,-.231,.058],[.969,.286,.564,.078],[1.069,.727,1.053,.011]],deep,{axis:'y',mode:STARRY,shade:blue})
  // The bowl rim breaks into three long points at the stern.
  for(let j=0;j<3;j++){
   let p=(u,v)=>{
    let t=.23*j+.67*u
    let half=Math.sin(u*PI)*.128+.017
    return [.304+.223*j+t*.311+.303*half*(2*v-1),.664+.109*j+.244*u+half*(2*v-1)+Math.pow(u,3)*.099,1.007+u*(1.478-.132*j)+.197*v]
   }
   section(b,p,blue,j===1?iris:night,j*2.7+.496,.712,6)
  }
  b.ribbon([[.083,.588,2.255,.006],[.326,.58,2.267,.148],[.83,.563,2.131,.111],[1.021,.809,1.937,.021]],night,{shade:blue,mode:STARRY,axis:'y'})
  b.line([[.083,.267,2.255],[.621,.191,2.186],[.871,.321,2.129],[1.038,.574,1.997]],night,.051)
  for(let j=0;j<5;j++){
   let x=.107+j*.131,y=.68+j*.027,z=2.313-.102*j
   b.oval([x,y,z],[.051,.053,.036],j===0?fire:ice,{life:RING,phase:2*j,range:.644,mode:LIGHT,n:10,m:6})
  }
 })
 lights(b,[[.117,.367,-2.389],[.489,.458,-2.283],[.837,.536,-2.147],[1.034,.833,-1.772]],
 [[.113,.534,2.371],[.606,.537,2.264],[.906,.66,2.141],[1.103,.814,1.987]],'#d4e7f7','#ff3864')
 signature(b,.381,2.382,.254)
 return {lamps:[.739,.596,2.213],exhausts:[[-.736,.275,2.168],[.736,.275,2.168]],shift:.043}
}
