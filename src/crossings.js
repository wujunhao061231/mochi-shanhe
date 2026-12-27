import {clamp,mix,mod,smooth} from './data.js'

// For a byway the third entry is a fraction of horizontal distance on that
// byway. For main-line spans it is the course station in metres.
// [road, style, launch, clear gap, landing offset, approach, recovery, title]
import {journeys} from './journeys/atlas.js'
const plans=[
 [[0,'soar',5561,86,16.21,63,5801,'鹤渡云津'],[2,'soar',.218,72,11.19,44,.69,'云中渡'],[1,'skim',.32,0,-5.31,81,.65,'荷风堤']],
 [[1,'leap',.381,44,3.54,47,.716,'虹桥跃舟']],
 [[0,'soar',7736,103,18.34,68,7940,'琵琶天弦'],[1,'soar',.243,85,12.5,46,.721,'飞天凌沙'],[4,'drop',.421,26,-11.2,44,.634,'石窟断栈']],
 [[0,'drop',9888,62,-10.94,58,9977,'飞雪落川'],[2,'leap',.303,61,4.57,62,.621,'飞越雪壑'],[3,'drop',.422,36,-17.1,64,.662,'烽台断壁']],
 [[1,'skim',.34,0,-7.1,95,.644,'水上汀洲'],[4,'drop',.393,27,-11.47,41,.654,'鹭洲落桥']],
 [[2,'soar',.211,76,12.9,54,.691,'穿云关'],[5,'drop',.304,41,-21.9,57,.511,'落枫涧']],
 [[1,'leap',.33,46,2.26,47,.674,'飞剑桥'],[5,'drop',.365,31,-16.4,48,.548,'悬泉断栈']],
 [[0,'soar',6788,78,24.2,58,7218,'天风云阶'],[2,'drop',.364,35,-19.42,66,.612,'垂虹落涧'],[5,'leap',.376,52,3.34,58,.63,'雁过长空']],
 [[2,'leap',.329,56,4.89,65,.644,'福船飞渡'],[5,'skim',.315,0,-5.78,122,.577,'潮间滩'],[7,'drop',.401,28,-11.741,43,.598,'归航落桥']],
 [[0,'leap',4315,44,4.23,56,4531,'飞越七星'],[3,'soar',.287,87,15.7,68,.68,'龙背云桥'],[4,'drop',.38,42,-22.1,67,.585,'金穗落谷']]
]
plans.push(...journeys.map(j=>j.gaps))
export function clearJump(id,route){
 return plans[id].find(w=>w[0]===route&&w[1]!=='skim')
}
export const spanAt=(t,s,lane=0)=>{
 if(!t.spans)return null
 let q=s>=0&&s<t.L?s:mod(s,t.L)
 for(let w of t.spans)if(w.route===lane&&q>=w.pre&&q<=w.post)return w
 return null
}
export function nearCut(t,s,lane=0,back=1,front=1){
 if(!t.spans)return false
 for(let w of t.spans)if(w.route===lane&&!w.wet&&s>w.s-back/w.scale&&s<w.e+front/w.scale)return true
 return false
}
export function specialRoads(t,plan=plans[t.id]||[]){
 const {L,step}=t
 t.spans=[]
 for(let [route,kind,station,space,high,run,finish,title] of plan){
  let f=t.forks[route-1]
  let scale=f?.scale||1,rows=f?.rows||t.rows,spacing=step*scale
  let startIndex=f?.ia||0
  const launch=f?Math.round(f.n*station):Math.round(station/step)
  const pre=launch-Math.round(run/spacing),end=launch+Math.round(space/spacing)
  const down=f?Math.round(f.n*finish):Math.round(finish/step)
  const last=f?f.n-Math.round(31/spacing):Math.min(t.N-3,Math.round((finish+224)/step))
  const ref=i=>(startIndex+i)*step
  let soar=kind==='soar',drop=kind==='drop',wet=kind==='skim'
  const lift=wet?high:soar?Math.min(6.51,run*.103):drop?1.47:4.9
  const span={loop:t.L,id:t.spans.length,route,kind,title,launch,end,pre:ref(pre),post:ref(last),s:ref(launch),e:ref(end),
    deck:ref(down),run:(launch-pre)*spacing,space:(end-launch)*spacing,scale,soar,drop,wet,high,lift,
    length:(last-pre)*spacing,min:soar?49:drop?28:40}
  if(pre<1||last>=rows.length||down>=last||down<=end||end>=rows.length-1)throw Error('invalid section '+title)
  const tangent=(soar?.165:drop?0:.113)-rows[launch].pitch
  const terminal=clamp(tangent*(launch-pre)*spacing,lift*.26,lift*2.61)
  let original=rows.slice(pre-1,last+2).map(r=>r.y)
  for(let i=pre;i<=last;i++){
   let p=rows[i],offset=high,u=(i-pre)/(launch-pre)
   if(i<launch)offset=wet||drop?lift*smooth(u):lift*smooth(u)-terminal*u*u*(1-u)
   else if(i<end){
    let q=(i-launch)/(end-launch)
    // The hidden datum follows a chord. There is no road mesh here.
    offset=mix(lift,high,q)
   }else if(i>down)offset=high*(1-smooth(i,down,last))
   p.y=original[i-pre+1]+offset
   p.span=span
   if(i>=launch&&i<end)p.gap=true
   if(wet){
    const k=smooth(i,pre,launch)*(1-smooth(i,down,last))
    p.y=mix(original[i-pre+1],-1.617+.086*Math.sin(.061*ref(i)),k)
    p.bank*=1-.93*k
    p.wash=k
    p.grip=(p.grip||t.course.grip)*(1-.154*k)
   }
  }
  // Never ask the suspension or camera to align with the empty chord.
  for(let i=pre;i<=last;i++){
   let a=rows[i-1],b=rows[i+1],p=rows[i]
   if(!wet&&i===launch)p.pitch=Math.atan((p.y-a.y)/spacing)
   else if(!wet&&i===end)p.pitch=Math.atan((b.y-p.y)/spacing)
   else if(i<launch||i>end||wet)p.pitch=Math.atan((b.y-a.y)/(spacing*2))
  }
  for(let i=launch+1;i<end;i++)rows[i].pitch=mix(rows[launch].pitch,rows[end].pitch,smooth(i,launch,end))
  span.y1=rows[launch].y;span.y2=rows[end].y;span.slope=rows[launch].pitch
  if(!wet){
   const changes=f?(f.changes??=new Set()):t.changes
   changes.add(launch);changes.add(end)
  }
  // Stone cantilever above, lower timber landing below the break.
  if(f?.name==='落匣台'){
   // 斜槽上沿是粗陶，下方用木栈接住落车。
   for(let i=end;i<=f.n;i++){
    rows[i].material='timber'
    rows[i].grip=t.course.grip*.943
   }
  }
  if(f?.name==='鹭洲桥'){
   for(let i=0;i<=launch;i++){
    rows[i].material='slate'
    rows[i].grip=t.course.grip*.991
   }
  }
  if(f)f.feature=span
  t.spans.push(span)
 }
}
export function routeItems(t,jumps,items){
 for(let w of t.spans){
  if(w.wet)continue
  let side=w.route
  for(let j=jumps.length-1;j>=0;j--){
   let ramp=jumps[j]
   if((ramp.route||0)!==side)continue
   if(ramp.s>w.pre-107/w.scale&&ramp.s<w.e+211/w.scale)jumps.splice(j,1)
  }
  for(let j=items.length-1;j>=0;j--){
   let it=items[j]
   if((it.route||0)!==side||it.kind==='seal')continue
   if(it.s>w.pre-14/w.scale&&it.s<w.e+137/w.scale)items.splice(j,1)
  }
 }
}
