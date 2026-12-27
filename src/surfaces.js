import {smooth,mix,clamp} from './data.js'

// Surface transitions live on the surveyed road. Artwork, contact forces
// and tyre sound all use the same row after a fork or a landing.
import {journeys} from './journeys/atlas.js'
export const spansByCourse=[
 [[66,357],[2128,2398],[4788,5241],[5448,5561],[5647,6012],[6532,6721],[7441,7963]],
 [[431,652],[1430,1928],[3025,3191],[5181,5652],[6544,6867],[7075,7701],[8404,8834],[8951,9188],[9521,9901]],
 [[6839,7110],[7462,7736],[7839,8049],[9936,10447]],
 [[2668,2771],[7075,7176],[9618,9888]],
 [[200,477],[842,1086],[3278,3712],[5288,5552],[6540,7073]],
 [[1229,1621],[3534,4179],[6044,6765],[8346,8785]],
 [[241,957],[2187,2797],[3407,4034],[5784,6789],[7571,8151],[9717,10049]],
 [[1235,1688],[3659,4258],[6396,6918],[9478,9858]],
 [[1109,1668],[1859,2261],[2872,3056],[5842,6064],[8788,9381]],
 [[60,141],[898,1226],[3686,3942],[6966,7139],[9022,9178],[10922,11334]]
]
spansByCourse.push(...journeys.map(j=>j.timbers))
export function surfaceSurvey(t){
 const parts=spansByCourse[t.id]
 for(let [a,b] of parts){
  let i=Math.round(a/t.step),end=Math.round(b/t.step)
  t.changes.add(i);t.changes.add(end)
  let g=t.id===4?.928:t.id===3?.958:t.id===6?.936:.952
  for(let k=i;k<end;k++){
   let p=t.rows[k]
   p.material='timber'
   p.grip=t.course.grip*mix(.987,g,smooth(Math.min(k-i,end-k),0,9))
  }
 }
 if(t.id===8){
  for(let f of [{rows:t.rows},...t.forks])for(let p of f.rows)if(p.y<0){
   p.material='reef'
   p.grip=(p.grip||t.course.grip)*mix(1,.962,smooth(-p.y,0,7))
  }
 }
}

// Measured stations on the rain gallery. These intervals are available
// even in the deterministic simulation, before any 3D meshes are built.
export const rainGallery=[[55.52,136.923,11],[159.344,306.991,19],[344.213,462.965,16]]
export function wetStone(x,z,cover=0){
 // Two overlapping broad washes leave broken dark seams in the wheel
 // tracks. These scales exceed the road vertex spacing at every fork.
 let u=.227*x+.136*z,v=.319*z-.33*x
 let wave=.447+.282*Math.sin(u)+.203*Math.cos(v)+.177*Math.sin(.153*x-.181*z)
 return (.167+.833*smooth(wave,.329,.857))*(1-.746*cover)
}
export function underEaves(d){
 let h=0
 for(let i=0;i<rainGallery.length;i++){
  let [a,b]=rainGallery[i]
  h=Math.max(h,smooth(Math.min(d-a,b-d),-8,10))
 }
 return h
}

// The leaves gather in leeward arcs, with two shallower paths that have
// been swept clear. The boundary is continuous as the wheels enter a pile.
export const mapleBed=[
 [[31,733,.66],[811,1131,.55],[1735,1992,.32],[2065,2348,.36],[2560,2937,.57],[3090,3419,.72],
  [4462,4807,.28],[5132,5576,.26],[6886,7437,.41],[7501,8175,.67],[9113,9707,.63]],
 [[270,606,1]],[],[[2896,3014,.44],[3166,3271,.52]],[],[[6892,7023,.47],[7184,7477,.91]],[],[[1181,1261,.572],[1408,1521,.613]]
]
export const flowerBed=[
 [[2617,2846,.38],[2861,3054,.699],[3061,3257,.74],[3274,3421,.48],[3475,3554,.348],[3822,4096,.46],[5519,5606,.23],[5738,5882,.304],[5937,6087,.418],[7521,7742,.331],[7960,8284,.431]],
 [],[[3472,3520,.32]],[],[[7875,7981,.392],[8147,8278,.437]],[],[]
]
export function litter(s,x,width,lane=0,bed=mapleBed){
 const areas=bed[lane]
 if(!areas)return 0
 for(let j=0;j<areas.length;j++){
  const [a,b,gain]=areas[j]
  if(s<a)return 0
  if(s>b)continue
  const windrow=.5+.5*Math.sin(.153*s+x*.376+1.182*Math.sin(s*.053))
  const edge=smooth(Math.abs(x)/width,.64,.953)
  const cloud=.61*windrow+.191*Math.sin(.427*s-.557*x)+.144*Math.sin(.333*s+.68*x)
  return gain*smooth(Math.min(s-a,b-s),0,19)*clamp(.069+.741*edge+.71*smooth(cloud,-.026,.665))
 }
 return 0
}

// One local current drives the suspended cloth tails, sound and yaw.
// Positive force points to the right shoulder. The first and last
// anchor bays are sheltered by the surrounding peaks.
export function bridgeWind(s,age){
 let weight=smooth(s,5209,5287)*(1-smooth(s,5561,5644))
 let gust=.487+.29*Math.cos(.0164*s+age*1.46)+.161*Math.sin(.041*s-age*2.03)
 return weight*gust
}

// Fall spray occupies an asymmetric band. Both physics ticks and road
// vertices use the same function, including when the camera is far away.
export function cascadeWet(id,lane,s,x,width){
 let weight=0,k=1
 if(id===5){
  if(lane===5){
   if(s<7084.8||s>7296)return 0
   let plume=smooth(s,7084.8,7101)*(1-smooth(s,7123,7171))
   let runoff=smooth(s,7123,7173)*(1-smooth(s,7233,7296))
   weight=Math.max(plume,.931*runoff)
   k=-1
  }else if(lane===0){
   if(s<6185||s>6320)return 0
   weight=.73*smooth(s,6185,6224)*(1-smooth(s,6259,6320))
  }else return 0
 }else if(id===6){
  if(!lane&&s>=3618&&s<=3756){
   weight=.934*smooth(s,3618,3672)*(1-smooth(s,3691,3756));k=-1
  }else if(lane===5&&s>7177&&s<7401){
   const lower=smooth(s,7251,7274)*(1-smooth(s,7318,7401))
   const upper=smooth(s,7177,7204)*(1-smooth(s,7226,7242))
   weight=.77*lower+.6*upper
   k=upper>0?-1:1
  }else return 0
 }else if(id===7){
  if(!lane&&s>1209&&s<1318){
   weight=smooth(s,1209,1240)*(1-smooth(s,1261,1318))
  }else if(lane===2&&s>=3586&&s<3749){
   // Water reaches the outside of the landing. Its fan is widest just
   // downstream of the ledge and thins again before the two roads meet.
   weight=smooth(s,3586,3626)*(1-smooth(s,3678,3749))
  }else return 0
 }else return 0
 let side=smooth(x*k/Math.max(.1,width),-.86,.791)
 let bead=clamp(.502+.237*Math.sin(s*.418+x*.623)+.158*Math.cos(s*.11-x*1.104)+.156*Math.cos(s*.221+x*.491))
 return weight*(.217+.783*side)*(.429+.571*bead)
}

// Airflow across the three suspended spans. The outer peaks shelter
// the first and last section, while two openings channel the crosswind.
export function skyDraft(s,time){
 if(s<2134||s>2569)return 0
 const east=smooth(s,2134,2203)*(1-smooth(s,2284,2346))
 const west=smooth(s,2301,2394)*(1-smooth(s,2499,2569))
 return (east-1.169*west)*(.792+.281*Math.cos(s*.052-time*2.37)+.106*Math.sin(s*.172-time*4.04))
}
