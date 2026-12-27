import {coloursOf} from './journeys/atlas.js'
import {rng,clamp,mix} from './data.js'
import {PI} from './util.js'
import {edge} from './forks.js'

export function plantBanks({t,terrain,clear,at,plants,fronts}){
 const id=t.id,R=rng(7132813+id),water=id===0||id===1||id===4||id===8
 const high=id===5||id===6||id===7||id===9
 const groups=[
  [0,0,5,1,2,4,6,0],[2,2,4,6],[11,10,11,11],[3,3,3,3,7,5],
  [4,2,2,4,0,5,4,2],[1,1,6,1,0,6,0,1,5,1],[4,5,5,0,0,4,5],[5,0,7,0,5,0],[2,4,7,0,2,4],[4,2,5,5,6,0,0,0],
 ...coloursOf('trees')
 ][id]
 function grove(s,side,w,sz,kind,lane=0){
  let p=t.sample(s,w*side,0,{},lane),h=terrain.at(p.x,p.z)
  if(id===5||id===7)return
  if(id>=10&&(w<45||kind>=8||R()>.552||h<.2||id===13))return
  if(id===6&&(w<36||R()>.573||h<p.y-23.8||h<-1.96||!lane&&side===1&&(s<143||s>10575)&&w<61))return
  if(id===4&&(kind>=8&&h<-.65||w<32.481||R()>.379||s>=1610&&s<2361))return
  if(id===3&&(kind<8||h<p.y-17||R()>.63))return
  if(id===2&&(s>9228&&s<9471||h<.514||s>2063&&s<2704||s>6812&&s<7312))return
  if(!clear(p,Math.min(12+sz*.57,w-.23))||terrain.below(p))return
  let near=kind>=8
  if(id===9&&(R()<.391||near&&R()<.699||h>p.y+14&&R()<.663))return
  if(h<p.y-(high?32:10)&&!water)return
  let turn=-p.heading-side*(.154+R()*.96)
  if(!near&&h<-.3)return
  if(h<p.y-10&&water&&near)return
  if(id===8&&h<-1.71)return
  if(water&&h<-2.1&&near){
   kind=kind===11?11:9
   p.y=-2.14-.157*sz
  }else{
   let rise=Math.abs(h-terrain.at(p.x+1.14,p.z))+.54*Math.abs(h-terrain.at(p.x,p.z+.96))
   if(near&&rise>2.13)return
   p.y=h-(id===2?kind===10?.027:.084:near?.204:kind===2?.053:.04)*sz-(id===2?.108:.14)-Math.min(.93,rise*.23)
  }
  const sx=sz*(R()<.5?1:-1),sy=sz*(kind===9?.659:kind===8?.847:.86+R()*.335)
  if(id===6&&(Math.hypot((p.x-409)/37,(p.z+122)/64)<1.1||p.x>364&&p.x<507&&p.z>-261&&p.z<1&&h<163.8))return
  if(id===0&&!lane&&s>=1158&&s<=1283&&side<0)return
  if(id===1&&!lane&&s>3214&&s<4427&&w<=28.118)return
  if(id===1&&!lane&&s>=8527&&s<9835&&w>12.84&&w<30.82)return
  if(id===2&&!lane&&s>6123&&s<6681){
   if(side>0&&s>6627&&s<6668||side<0&&s<6440||kind===11&&Math.cos(s*.73)>.21)return
  }
  if(fronts?.some(q=>(q.x-p.x)**2+(q.z-p.z)**2<(10.63+sz*.376)**2&&Math.abs(q.y-p.y)<18))return
  if(id===3&&kind===10){
   // Sheltered slopes along the low road are walked, not viewed from
   // the crest. Root every pine in its own patch, with equal X/Z scale.
   const sc=.0714*sz
   if(!clear.rim(p,6.131*sc+.94))return
   at('tree_snowPine',{x:p.x,y:h-.721*sc,z:p.z},turn,sc,sc*.975,sc)
   return
  }
  // 同一路线回折后也可能贴近树冠，留出整幅路肩。
  if(t.bendCount&&!clear.rim(p,Math.max(1.5,sz*(near?.235:.59))))return
  if(id===9&&kind===10&&!clear.rim(p,.634*sz+.63))return
  if(id===2&&kind===11)at(plants[kind],p,turn,sx*.811,sy*.684,1)
  else at(plants[kind],p,turn,sx,sy,1)
 }
 for(let side of [-1,1])for(let s=2.63;s<t.L;s+=9.72+R()*7.53){
  const road=t.sample(s),w=edge(road,side),u=s/t.L
  if(id===0){
   if(s>2810&&s<3995||R()<.435)continue
   if(s>250&&R()<.764)grove(s,side,w+5+R()*11,3.473+R()*3.69,R()<.34?2:8)
   if(s>349&&R()<.514)grove(s,side,w+24+R()*25,6.83+R()*8.91,R()<.54?5:4)
   continue
  }
  if(w>road.width+.252||id===1&&R()<.74)continue
  const index=Math.floor((Math.sin(s*.036+side)+1)*1.99)
  const canopy=id===2?11:groups[(R()*groups.length)|0]
  const field=water&&Math.sin(62*u+side)>.04?9:canopy===1||canopy===6?11:canopy===3?10:8
  if(id!==2&&s>34&&(high||u<.15||R()>.39)){
   let woods=R()*19+22,form=R()<.27
   for(let j=0,n=1+Math.floor(R()*(high?3:1.72));j<n;j++){
    grove(s-3.7+9.77*R(),side,woods+j*(6.4+R()*12.7),8.8+R()*(high?14:6.64),form?canopy:groups[Math.floor(R()*groups.length)])
   }
  }
  if(id===2&&R()>.37)continue
  for(let j=0,n=1+Math.round(R()*index);j<n;j++){
   const k=id===2?(R()<.584?11:10):R()<.28?10:field
   const dist=w+3.89+j*1.78+R()*3.62
   let size=2.8+R()*(high?5.7:3.9)
   grove(s+j*2.81,side,dist,size,k)
  }
 }
 for(let f of t.forks)for(let d=46;d<f.len-36;d+=9.57){
  let s=f.s+d/f.scale,side=f.side
  if(id===0&&f.id===3)continue
  let k=id===2?11:water?9:id===5?11:id===3?10:8
  grove(s,side,10+R()*3.3,2.78+4.79*R(),k,f.id)
  if(id!==2&&R()<.566)grove(s,side,14+R()*9,8+R()*7.44,groups[Math.floor(R()*groups.length)],f.id)
 }
}
