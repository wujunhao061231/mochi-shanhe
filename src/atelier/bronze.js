import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {curve,DRY,STOP,LIGHT,WASH,TRACE,MOTIF} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'

export function corners(b,points,c,width=.015,phase=0){
 for(let j=1;j<points.length;j++)b.line([points[j-1],points[j]],c,width,{n:2,life:3,phase:phase+j*.062})
}
// A tall car built like a set of nested bronzes. Rectangular voids separate
// the ribs, and a continuous meander curls back into the centre of each mask.
export function guardian(b){
 const [soot,ink,green,stone,gold]=inks[2]
 const dark='#142429',old='#997441',pale='#f1ca77'
 baseWash(b,.708,.671)
 b.ridge([[-2.235,.476,.712,-.159,.102],[-2.103,.626,.793,-.126,.123],[-1.459,.611,.787,-.126,.047],[-.756,.659,.804,-.163],[.224,.586,.822,-.096],[1.33,.576,.862,-.128],[1.974,.596,.774,-.087],[2.166,.537,.746,-.173]],green,{shade:ink,shape:5})
 canopy(b,[[-.815,.47,.814,-.09,.109],[-.682,.576,.929,-.221,.112],[-.328,.602,1.271,-.467,.075],[-.082,.642,1.343,-.577,.037],[.558,.637,1.352,-.569,.0],[.943,.612,1.271,-.494,.015],[1.44,.591,.791,-.03,.0]],{glaze:'#337172',rail:green,arch:6.44,fine:old})
 b.ridge([[-.407,.517,1.233,-.021],[-.164,.673,1.358,-.051],[.637,.679,1.377,-.036],[1.081,.523,1.338,-.015]],ink,{shape:4})
 b.add(28,12,(u,v)=>[(u*2-1)*.547,.363+v*.343+.063*(1.-Math.abs(u*2-1)),-2.321+.077*(u*2-1)**2],soot,{mode:MOTIF})
 b.pair(s=>{
  // Knees of the vessel flank a rectangular opening over each wheel.
  for(let k of [-1,1]){
   let p=(x,y,z)=>[x,y,k*z]
   let arch=[[.658,.216,2.199],[.819,.319,2.252],[.932,.762,1.973],[.927,.883,1.563],[.931,.869,1.178],[.868,.648,.864],[.845,.227,.719]]
   let edge=arch.map(([x,y,z])=>p(x+.106,y,z)),fold=arch.map(([x,y,z])=>p(x-.184,y+.051,z-.076))
   b.leaf(fold,edge,green,{bow:.036,shade:ink})
   b.leaf(edge,arch.map(([x,y,z])=>p(x+.067,y+.087,z)),ink,{shade:green})
   seam(b,edge,old,.012)
   b.ridge([[k*2.134,.058,.676,.167],[k*1.853,.132,.823,.079],[k*1.076,.051,.893,.049]],ink)
   let edge2=[p(.587,.831,1.076),p(.619,.91,1.246),p(.647,.89,1.908),p(.69,.513,2.263)]
   seam(b,edge2,pale,.022)
   b.ribbon(arch.map(([x,y,z],j)=>[x+.132,y-.039,z*k,[.001,.087,.059,.032,.041,.061,.021][j]]),ink,{shade:green,axis:'y',mode:DRY})
   b.line([p(1.029,.457,1.964),p(1.008,.898,1.769),p(.864,.938,1.175),p(.79,.615,.879)],green,.025)
  }
  b.leaf([[.718,.701,-.895],[.76,.758,-.465],[.726,.795,.397],[.698,.766,.869]],[[.836,.369,-.919],[.776,.29,-.434],[.819,.331,.407],[.858,.348,.897]],green,{shade:ink,bulge:.05})
  for(let j=0;j<3;j++){
   const z=-.747+j*.543
   const rail=[[0,.701],[.392,.701],[.391,.411],[.081,.411],[.079,.606],[.264,.606],[.265,.514],[.162,.514]]
   corners(b,rail.map(([u,h])=>[.91,h,z+u]),j===1?pale:old,.019,j)
   b.line([[.831,.261,z-.052],[.857,.736,z-.052],[.873,.812,z+.014]],stone,.034)
  }
  b.ribbon([[.841,.415,-1.022,.018],[.916,.204,-.797,.071],[.934,.212,-.63,.066],[.91,.197,.645,.072],[.927,.227,.918,.093],[.886,.387,.949,.008]],stone,{axis:'y',mode:DRY,shade:'#5b9384'})
  // Floating square ears in the silhouette of a ritual tripod.
  let x=.552
  let h=[[x,.831,-.657],[x,1.036,-.621],[x,1.363,-.321],[x,1.423,-.178],[x,1.453,.624],[x,1.391,.954],[x,1.186,1.061],[x,1.139,.872],[x,1.219,.768]]
  b.line(h,ink,.042,{shade:green})
  seam(b,h.map(([x,y,z])=>[x+.043,y+.012,z]),pale,.009)
  for(let k of [-1,1]){
   b.ribbon([[.072,.405,k*2.245,.031],[.429,.249,k*2.205,.122],[.721,.243,k*2.176,.099],[.831,.421,k*2.1,.048]],ink,{axis:'y',shade:green})
   b.ribbon([[.227,.821,k*2.162,.013],[.542,.789,k*2.128,.108],[.852,.774,k*2.124,.103],[.939,.91,k*1.896,.029]],stone,{shade:ink,axis:'y'})
   let a=(x,y)=>[x,y,k*2.24]
   corners(b,[a(.491,.71),a(.893,.75),a(.895,.48),a(.662,.48),a(.662,.621),a(.823,.621)],dark,.059)
   const sign=[a(.492,.71),a(.893,.75),a(.895,.48),a(.662,.48),a(.662,.621),a(.823,.621)]
   corners(b,sign.map(([x,y,z])=>[x,y,z+k*.052]),old,.016)
   for(let i=0;i<4;i++){
    let p=sign[i],q=sign[i+1]
    b.line([[p[0],p[1],p[2]+k*.064],[q[0],q[1],q[2]+k*.064]],k<0?'#ffdaa2':'#ff351e',.014,{mode:k<0?LIGHT:STOP,n:2})
   }
   b.oval([.775,.547,k*2.233],[.045,.045,.022],pale)
  }
  b.line([[.082,.881,1.429],[.312,.924,1.798],[.668,.897,1.869],[.902,1.018,1.815],[.917,1.136,1.564],[.816,1.137,1.458]],green,.044,{shade:old,life:3})
  seam(b,[[.118,.934,1.495],[.328,.964,1.849],[.726,.955,1.875],[.907,1.111,1.695]],gold,.011)
 })
 signature(b,.517,2.281,.326)
 return {lamps:[.831,.62,2.297],exhausts:[[-.41,.236,2.243],[.41,.236,2.243]],radius:.391}
}
