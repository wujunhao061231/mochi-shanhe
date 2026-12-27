import {PI,TAU} from '../util.js'
import {mix,clamp} from '../data.js'
import {inks} from '../washField.js'
import {curve,JADE,DRY,LIGHT,TRACE,MOON} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {LEAF} from './life.js'

// Osmanthus flowers have four rounded lobes in a small cluster.
function blossom(b,p,r,phase,tilt){
 const opts={life:LEAF,phase,range:.623}
 const [x,y,z]=p
 for(let j=0;j<4;j++){
  let a=j*PI/2+phase
  b.add(b.lod?4:8,4,(u,v)=>{
    let w=(v-.5)*1.091*Math.sin(u*PI)**.69
    let X=r*(u*Math.cos(a)-w*Math.sin(a)),Y=r*(u*Math.sin(a)+w*Math.cos(a))
    let h=.394*u*r+.047*j*r
    return [x+X,y+Y*Math.cos(tilt)+h*Math.sin(tilt),z+h*Math.cos(tilt)-Y*Math.sin(tilt)]
  },'#df8930',{mode:TRACE,shade:'#fff3a6',...opts})
 }
 b.oval(p,[r*.184,r*.212,r*.217],'#ffcd44',{...opts,n:7,m:4})
}
export function cassia(b){
 const [dusk,night,lilac,lunar,ochre]=inks[18],gold='#ffcf6e',ice='#fbefde',branch='#764a2e'
 baseWash(b,.589,.535,2.124)
 b.ridge([[-2.313,.244,.498,-.131,.129],[-2.097,.52,.616,-.144,.182],[-1.653,.577,.683,-.213,.166],[-.692,.665,.651,-.212,.074],[.491,.492,.672,-.172],[1.571,.611,.709,-.173],[2.122,.342,.589,-.207]],night,{shade:lilac})
 canopy(b,[[-1.173,.273,.69,-.084,.094],[-.655,.483,.931,-.266,.09],[.049,.618,1.223,-.592,.074],[.758,.586,1.162,-.541,-.074],[1.346,.453,.881,-.278,-.038],[1.666,.317,.68,-.083,-.112]],{rail:lunar,fine:gold,glaze:'#867598',arch:2.97,spine:night})
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.064,.349,2.243*k],[.379,.55,2.081*k],[.61,.82,1.714*k],[.636,.856,1.319*k],[.603,.659,.783*k]],
    [[.064,.234,2.202*k],[.473,.226,2.06*k],[.533,.234,1.719*k],[.611,.279,1.201*k],[.619,.377,.778*k]],dusk,{shade:night,bulge:.009})
   let crescent=[[.019,.426,2.251,.012],[.62,.518,2.126,.156],[.894,.782,1.913,.215],[.816,.924,1.456,.241],[.748,.824,1.036,.139],[.671,.668,.681,.044],[.729,.391,.351,.004]]
   b.ribbon(crescent.map(([x,y,z,w])=>[x,y,k*z,w]),lunar,{shade:k>0?ice:lunar,bow:-.183*k})
   b.ribbon([[.259,.252,k*2.232,.011],[.702,.289,k*2.197,.115],[.911,.49,k*2.069,.164],[1.063,.782,k*1.835,.079],[1.074,.939,k*1.477,.009]],dusk,{axis:'y',shade:night})
   seam(b,[[.116,.302,k*2.262],[.498,.279,2.228*k],[.898,.459,2.14*k],[1.051,.757,1.878*k]],ochre,.018)
   b.line([[.474,.646,2.146*k],[.688,.891,1.768*k],[.71,.957,1.481*k],[.732,.891,1.126*k]],ochre,.009)
  }
  b.ribbon([[.66,.667,-1.14,.004],[.761,.473,-.713,.224],[.807,.343,-.084,.148],[.764,.443,.482,.202],[.813,.669,.947,.17],[.911,.831,1.279,.013]],night,{shade:lilac,axis:'y'})
  b.ribbon([[.971,.519,-.89,.018],[.934,.28,-.604,.067],[.916,.196,.11,.092],[.915,.324,.571,.077],[.902,.719,.972,.003]],ochre,{mode:DRY,shade:lunar,axis:'y'})
  // A pair of low, pale moonbows carry the ends of the cabin.
  b.ribbon([[.86,.746,-.992,.004],[.877,.591,-.691,.073],[.913,.463,-.093,.073],[.902,.537,.348,.057],[.771,.769,.829,.005]],lunar,{axis:'y',shade:gold})
  b.ribbon([[.048,.491,2.214,.008],[.523,.47,2.206,.163],[.845,.458,2.131,.131],[1.033,.78,1.917,.01]],dusk,{axis:'y',shade:lilac})
  let sprig=[[.813,.418,-.667],[.918,.486,-.358],[.942,.59,-.087],[.866,.768,.256],[.826,.687,.569]]
  b.line(sprig,branch,.017,{life:LEAF,phase:.36,range:.74})
  for(let j=0;j<4;j++){
   let [x,y,z]=curve(sprig)(.36+.157*j)
   b.ribbon([[x,y,z,.003],[x+.087,y+.09,z+.141,.056],[x+.116,y+.16,z+.293,.004]],night,{axis:'y',life:LEAF,phase:.27+j*.26,range:.682,shade:lilac})
   if(!b.lod||j%2===0)blossom(b,[x+.046,y+.014,z+.051],.07,j,.63)
  }
 })
 // The bright crescent forms a physical rim and the pale wash fills
 // progressively inside it. Polar vertices carry planar UVs so the
 // terminator travels across the lunar face without a square backdrop.
 function moon(a,r,h=0){
  let U=Math.cos(a)*r,Y=Math.sin(a)*r
  return [-.075+U*.95+Y*.315,1.331+Y*.953-U*.308,2.006+.109*U-.346*Y+h]
 }
 b.adorn("moon",()=>{
  const o={life:LEAF,range:-1}
  let crescent=(u,v,depth=.0)=>{
   let a=1.065+4.15*u
   let w=.199*Math.sin(u*PI)**.86
   return moon(a,.452-(1-v)*w,.051*Math.sin(v*PI)+depth)
  }
  b.add(b.lod?35:69,8,(u,v)=>crescent(u,v),gold,{mode:JADE,shade:lunar,...o})
  for(let s of [0,1])b.add(b.lod?35:69,1,(u,v)=>crescent(u,s,-.015*v),lunar,{shade:gold,...o})
  b.add(b.lod?35:69,4,(u,v)=>moon(1.065+4.15*u,.452-(1-v)*.199*Math.sin(u*PI)**.86,-.015),gold,{shade:night,...o})
  if(!b.lod)for(let s of [.148,.818]){
   let row=Array.from({length:46},(_,i)=>crescent(i/45,s,.003))
   b.line(row,s>.5?ice:gold,.004,{...o,n:48,m:3})
  }
  let start=b.uv.length
  b.add(b.lod?42:75,b.lod?5:10,(u,v)=>moon(u*TAU,.438*v,-.028),lunar,{mode:MOON,...o})
  for(let k=start;k<b.uv.length;k+=2){
   let a=b.uv[k]*TAU,r=.5*b.uv[k+1]
   b.uv[k]=.5+r*Math.cos(a);b.uv[k+1]=.5+r*Math.sin(a)
  }
 })
 let t=[[.177,.559,2.104],[.479,.701,2.131],[.763,.981,1.966],[.742,1.196,1.878],[.91,1.302,1.853]]
 seam(b,t,branch,.024,{life:LEAF,phase:.462})
 for(let j=0;j<6;j++){
  let a=.146+j*.138,[x,y,z]=curve(t)(a)
  b.ribbon([[x,y,z,.006],[x+.134,y+.034,z+.053,.068],[x+.263,y+.13,z+.128,.001]],night,{shade:lilac,life:LEAF,phase:a,axis:'y'})
  let w=.068+.044*Math.sin(a*13.421)**2
  blossom(b,[x+.076,y+.027,z+.069],w,.462+a,.322)
  if(!b.lod)blossom(b,[x-.057,y+.048,z+.041],w*.574,.228+a,.023)
 }
 lights(b,[[.049,.451,-2.319],[.504,.456,-2.267],[.878,.57,-2.145],[1.057,.846,-1.884]],
 [[.096,.547,2.298],[.613,.508,2.292],[.944,.579,2.146],[1.062,.772,1.982]],ice,'#fe4433')
 signature(b,.378,2.321,.269)
 return {lamps:[.698,.548,2.268],exhausts:[[-.549,.278,2.21],[.549,.278,2.21]],radius:.373,shift:.019}
}
