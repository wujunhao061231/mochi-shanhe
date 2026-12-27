// 平行路段只隔一面墙。曲率变号后的水滴弯和方形回折，按真实内缘织出一座台地。
// 车道的渲染与可行驶范围同源；两侧只向中间收边，不占用车道。
import {edge} from '../forks.js'
import {mix} from '../data.js'
import {skin} from '../craft.js'
const {abs,min,max,ceil,sin,cos}=Math
const colors={
 che:['#4e7770','#4a674c','#83afa1'],  // 车渠
 fen:['#658575','#75924e','#dcbb58'],  // 分畦
 dao:['#a99345','#758343','#e6c762'],  // 晒稻
 qing:['#376676','#37778c','#a1cdd1'], // 青花
 yu:['#587357','#515e4f','#9e975f'],   // 石台
 yan:['#387970','#49877d','#9abfb0']   // 分水堤
}
export function medianBed(b,t,a,p,palette){
 const [stone,post,edgeTone,joint]=palette
 const [bed,bank,light]=colors[a.key],water=a.key!=='dao'&&a.key!=='yu'
 const arrow=a.key==='qing'?'#f4ebd8':a.key==='yan'?'#c79b52':edgeTone
 const n=ceil(a.span/1.12)
 let prev
 for(let j=0;j<=n;j++){
  let ends=a.rib(j/n).map(s=>{
   const q=t.sample(s,a.side*edge(t.sample(s),a.side))
   const dx=q.x-p.x,dz=q.z-p.z
   return [dx*p.right+dz*p.sin,-dx*p.sin+dz*p.right]
  })
  const [left,right]=ends
  const half=abs(left[0]-right[0])*.5
  if(j===n)left[0]=right[0]=0
  // 从直墙过渡到开阔台地时留出与倾斜路肩等宽的退让，压脚仍埋在铺装下面。
  const shift=min(.258,max(0,half-.59)*.255)
  const shoulder=min(.483,half*.57)
  const fraction=shoulder/max(.02,2*half)
  const row=(u,y)=>[mix(left[0],right[0],u),y,mix(left[1],right[1],u)]
  const f=u=>fraction*u
  const lips=k=>{
   const at=(u,h)=>{
    const r=f(u)+shift/max(1,2*half)
    return row(k>0?1-r:r,h)
   }
   return [at(.032,-2.147),at(.032,.257),at(.122,.292),at(.122,.754),
    at(.104,.79),at(.091,.898),at(.01,.941),at(.01,1.009),at(.94,1.009),
    at(.94,.932),at(.828,.876),at(.828,.53),at(1,.462)]
  }
  const A=lips(-1),B=lips(1)
  const inner=(u,h)=>row(fraction+(1-2*fraction)*u,h)
  const top=[A.at(-1),inner(.083,.489),inner(.126,.484),inner(.142,.435),
   inner(.858,.435),inner(.874,.484),inner(.917,.489),B.at(-1)]
  const sides=[stone,post,joint,stone,arrow,stone,post,edgeTone,post,stone,joint,bank]
  const bands=[bank,light,bank,bed,bank,light,bank]
  if(prev){
   const stitch=(r,s,inks,lip)=>{
    for(let i=0;i<inks.length;i++){
     const tile=lip?(i===0?skin.brick:i===2?t.id===10?skin.wall:skin.rail:0):i===3&&!water?skin.rock:0
     const tint=lip?(i===2?.966+.07*sin(j*.818):.992):(i===3?.973+.043*cos(j*.555):.948)
     b.quad(r[i],r[i+1],s[i+1],s[i],inks[i],tint,tile)
    }
   }
   stitch(prev[0],A,sides,true);stitch(B,prev[1],sides,true);stitch(prev[2],top,bands,false)
   if(water&&half>1.83){
    for(let i=1;i<6;i++){
     const w=.166*i+.028*sin(j*.421+i)
     if(cos(i*4.147+j*.827)<.13)continue
     b.quad(prev[3](w,.443),prev[3](w+.013,.443),inner(w+.023,.443),inner(w+.014,.443),light,.97)
    }
   }
  }
  prev=[A,B,top,inner]
 }
}
