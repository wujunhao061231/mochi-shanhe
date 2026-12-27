import {mix,smooth} from './data.js'

// Preserve the two oasis shorelines and all five branch junctions. On
// leaving the second spring the road ascends to the lip of a dune, spirals
// round the basin, then passes above both the grotto and the spring.
const contours=[
 [7310,1.831,-.00254],[7486,14.116,.124],[7643,34.131,.098],
 [7774,43.242,.041],[7908,47.98,.008],[8126,66.417,.137],
 [8317,88.714,.048],[8404,90.553,0],[8560,79.548,-.136],
 [8756,46.833,-.174],[8948,16.136,-.117],[9084,7.08,-.007],
 [9227,8.827,.03],[9384,19.732,.069],[9522,23.162,-.019],
 [9694,14.171,-.017],[9805,17.777,.084],[9976,38.592,.101],
 [10140,45.618,0],[10276,40.972,-.067],[10457,19.787,-.133],
 [10647,4.768,-.026],[10830,6.0326,.0163]
]
export function duneHeight(s){
 if(s<7310){
  let u=s/7820,p=u*2*Math.PI
  let y=6.6+Math.sin(p*2)*3.8+Math.sin(p*5-.22)*2.6
  const hill=(a,b,h)=>u<a||u>b?0:h*Math.sin(Math.PI*(u-a)/(b-a))**2
  let dry=y+hill(.133,.302,13)+hill(.375,.495,8)+hill(.53,.69,12)+hill(.71,.921,14)
  // Bank one side of the causeway into the spring. The lip wanders a
  // little in and out, the eastern half always stays above the water.
  if(s>5470&&s<5994)return dry+9.26*smooth(s,5470,5570)*(1-smooth(s,5873,5994))
  if(s<1906||s>2693)return dry
  const sink=smooth(s,1906,2168)*(1-smooth(s,2508,2693))
  return mix(dry,-.909+.015*Math.sin(s*.0451),sink)
 }
 for(let i=1;i<contours.length;i++){
  let [b,y1,v1]=contours[i]
  if(s>b)continue
  let [a,y0,v0]=contours[i-1],u=(s-a)/(b-a),w=1-u
  return y0+(y1-y0)*u*u*(1+2*w)+(v0*w-v1*u)*(b-a)*u*w
 }
 return 6.0326
}
const patch=(s,a,b,w)=>smooth(s,a,a+w)*(1-smooth(s,b-w,b))
export const sandFace=s=>patch(s,8233,9124,154)
export function duneWidth(s){
 let core=10.12+.55*Math.cos(6*Math.PI*Math.min(s,7820)/7820)
 return core+3.44*patch(s,5838,5996,64)+1.361*patch(s,1964,2698,157)+2.113*patch(s,7468,8099,181)+5.614*sandFace(s)-
     2.178*patch(s,9124,9392,77)+1.813*patch(s,9477,9790,108)+1.16*patch(s,9914,10482,123)
}
export function duneBank(s,normal){
 // The slip face leans into the long bend. A second, lower ridge cuts
 // across it near the bottom, carrying a second band of loose sand.
 if(s>5486&&s<5996)return mix(normal,.006,patch(s,5486,5932,71))+.045*patch(s,5842,5996,59)
 if(s>1986&&s<2673)return mix(normal,.029,patch(s,1986,2673,161))
 let k=sandFace(s)
 if(k===0)return normal
 let twist=.351+.114*Math.sin((s-8314)*.01703)
 return mix(normal,twist-.486*smooth(s,8797,9014),k)
}


// Keep the outer heel of the curve in the same bank as the tyres. Let
// the sand fall away on the left, with a rippled cornice on the right.
export function slipface(s,d,side,h,bank,width,earth,noise){
 if(s<7332){
  if(side<0&&s>499&&s<1314){
   const apron=patch(s,499,1314,149)*smooth(d,13,21)*(1-smooth(d,59,123))
   const shelf=h-.82+3.71*noise+.107*(d-13)+5.66*smooth(d,18,35)+.076*Math.max(0,d-54)**1.417
   return mix(earth,Math.min(earth,shelf),apron)
  }
  if(s>6117&&s<6841){
   const shore=patch(s,6117,6841,128)
   const floor=h-1.082+2.134*noise+.056*d+.017*Math.max(0,d-45)**1.782
   return mix(earth,Math.min(earth,floor),shore*(1-smooth(d,74,121)))
  }
  if(s>5481&&s<5986){
   const span=patch(s,5481,5986,71)
   const bed=h-18.316-2.613*noise+.12*d
   return mix(earth,Math.min(earth,bed),span*(1-smooth(d,34,68)))
  }
  if(s>2086&&s<2623&&side<0){
   const tide=patch(s,2086,2623,71)
   const foot=-1.67-.033*d-.34*Math.sin(.471*d+s*.0365)
   return mix(earth,Math.min(earth,foot),tide*(1-smooth(d,15,28)))
  }
  return earth
 }
 let t=patch(s,7364,8117,155),arch=patch(s,9791,10611,207)
 if(t>0||arch>0){
  let floor=t?Math.min(earth,h-19.542-9.461*noise):Math.min(earth,3.69+4.761*noise)
  let gap=t?patch(s,7664,7938,74):0
  let valley=mix(floor,2.081+7.233*noise,gap)
  return mix(earth,valley,Math.max(t,arch)*(1-smooth(d,18,86)))
 }
 let k=patch(s,8097,9239,186)
 if(!k)return earth
 let over=Math.max(0,d)
 let slope=bank*side
 let ridges=Math.sin(s*.026+over*.071)*1.567+Math.cos(s*.0144-over*.106)*1.89+6.21*(noise-.51)
 let back=side>0?.376+.121*Math.cos(s*.029):-.613+.143*Math.sin(s*.022)
 let ridge=h+width*slope-1.882+over*mix(slope,back,smooth(over,0,52))
 ridge+=ridges*smooth(over,1,29)-smooth(over,27,93)*(side>0?43:13)
 let plateau=mix(earth,ridge,1-smooth(over,24,128))
 return mix(earth,plateau,k)
}
