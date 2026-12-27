import {shoreStone} from './world/shoreStone.js'
import {coloursOf} from './journeys/atlas.js'
import {rng,clamp,smooth,mix} from './data.js'
import {PI,TAU,color} from './util.js'
import {yardang} from './world/yardang.js'
import {hill} from './world/blueHills.js'
import {skin} from './craft.js'

const hues=[
 ['#29463f','#516850','#8b9567'],['#61452f','#928168','#bda37d'],
 ['#964126','#bd693b','#f3ad61'],['#26334c','#656f8c','#b3c6d5'],
 ['#334039','#50665c','#7e897a'],['#493d3a','#836e5a','#988772'],
 ['#2f3f34','#666547','#9b9c71'],['#393648','#74677c','#a79dac'],
 ['#334c50','#646b52','#b4a689'],['#384631','#82784c','#be9868'],
 ...coloursOf('hills')
]
export function cragModels(make,id){
 let pal=hues[id],turf=['#58806b','#6a7550','#e89b50','#ebf4ff','#607572','#81513e','#71804f','#57525d','#457a5c','#9aa14e',...coloursOf('turf')][id]
 for(let type=0;type<4;type++)make('spire'+type,b=>{
  if(id===0)return hill(b,type+4)
  if(id===8)return shoreStone(b,type)
  if(id===2)return yardang(b,type)
  let R=rng(5667+type*688+id),n=type===2?28:25
  let sample=Array.from({length:n},(_,i)=>.893+R()*.245+.101*Math.sin(i*2.48))
  let rows=[],aspect=Array.from({length:n},(_,i)=>R())
  let tiers=[0,.16,.354,.623,.706,.734,.861,.924,.946,.985,.998]
  let ringWidths=[1.051,.946,.843,.762,.719,.745,.662,.592,.576,.436,.263]
  let tilt=type===0?.06:type===1?.413:type===2?-.474:.156
  for(let j=0;j<tiers.length;j++){
   let v=tiers[j]
   let ring=[]
   for(let i=0;i<n;i++){
    let u=i/n*TAU,taper=type===1?1-v*.49:type===2?1-v*.34:1
    let k=(sample[i]+.078*(R()-.6))*ringWidths[j]*taper
    let z=Math.sin(u)*k,x=Math.cos(u)*k
    let y=v+v*(1-v)*((R()-.5)*.07+aspect[i]*.109)
    if(j===tiers.length-1)y=1-.028*aspect[i]
    if(j===0)y=-.062
    ring.push([x+v*tilt,y,z+.122*Math.cos(v*4.85)])
   }
   rows.push(ring)
  }
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){
   let a=rows[j],c=rows[j+1],k=(i+1)%n
   let feature=.878+.16*Math.sin(i/n*TAU)+.31*(aspect[i]-.5)+.28*R()
   let tone=j===9&&R()<.73||j===4&&R()<.365?turf:aspect[i]<.084?pal[0]:j===8||j===5||aspect[i]>.879?pal[2]:pal[1]
   let base=tone===turf?1:.43,tint=color(pal[1]).lerp(color(tone),base);tone='#'+tint.getHexString()
   let u=i/n,v=tiers[j],w=(i+1)/n,p=tiers[j+1]
   b.quad(a[i],a[k],c[k],c[i],tone,feature,skin.rock,[u*4,v*2,w*4,v*2,w*4,p*2,u*4,p*2])
  }
  for(let i=0;i<n;i++){
   let top=rows.at(-1),point=[tilt,1,.021]
   b.quad(top[i],top[(i+1)%n],point,point,turf,.836+R()*.311)
  }
 })
}
// Place connected outcrops in groups. A crest is measured from its own
// ground, never from the next elevated road. This keeps distant peaks
// broad and leaves long stretches of open sky at the edge of a precipice.
export function stoneForest({at,terrain,t,clear,plants}){
 const id=t.id,R=rng(737814+id),mountains=id>=5&&id<=7,day=id===6
 if(id===1||id===3||id===4||id===5||id===6||id===7||id>=10)return
 function site(s,x,wide,depth,type,top,yaw){
  if(id===2&&s>6090&&s<6776)return
  const p=t.sample(s,x),floor=terrain.at(p.x,p.z)
  const base=Math.max(-6,floor-3.1-Math.min(17,wide*.58))
  const h=Math.min(top-base,wide*(id===7?5.19:day?3.77:2.96),depth*5.2)
  if(h<12||h+base<p.y-(mountains?69:17)||base+h<floor+5.4)return
  if(!clear(p,1.478*Math.max(wide,depth)+13.92))return
  at('spire'+type,{...p,y:base},yaw,wide,h,depth)
  const shift=[.06,.413,-.474,.156][type]*wide,y=base+h
  if(id===2)return
  const woods=R()<.9
  if(woods)for(let j=0,n=1+Math.floor(R()*4);j<n;j++){
   const k=id===3?3:day?(R()<.4?5:0):id===5&&R()<.51?1:R()<.31?5:0
   const size=clamp(wide*.46+R()*8,4.32,21.5)*(j?.7:1)
   const f={x:p.x+Math.cos(yaw)*shift+(R()-.5)*wide*.41,y:y-h*.015-.32,z:p.z-Math.sin(yaw)*shift+(R()-.5)*wide*.32}
   at(plants[k],f,-p.heading-Math.sign(x)*(.56+R()*.736),(R()<.5?-1:1)*size,size*(.81+R()*.39),1)
  }
 }
 for(let side of [-1,1]){
  let stride=mountains?51:id===3?84:id===2?64:112
  for(let s=32;s<t.L;s+=stride*(.61+R()*.82)){
   let p=t.sample(s),v=s/t.L
   if(!mountains&&id!==2&&id!==3&&(R()<.68||id===4&&R()<.41))continue
   if(id===2&&(s>1925&&s<3068||s>6687&&s<7491||s>4131&&s<4626||s<196))continue
   let rise=side*(Math.sin(v*36+.16)+.42*Math.sin(v*91+2))
   let high=rise>.25
   if(!high&&R()<.628)continue
   const w=(mountains?(high?20:31):14)+R()*(mountains?19:12)
   const offset=side*(w*1.524+18+R()*(high?29:74))
   let n=mountains?2+Math.floor(R()*2):id===2?2:1
   let h=(mountains?high?49:16:id===3?23:id===2?26:15)+R()*(id===7?68:id===6?49:22)
   let z=day?-.491+R()*.354:id===2?p.heading+.28+.569*(R()-.61):R()*TAU
   for(let k=0;k<n;k++){
    let wide=w*(k?.44+R()*.39:1)
    let dist=offset+(k?(R()-.607)*w*1.62:0)
    let top=high?p.y+h*(k?.29+R()*.59:1):p.y+(R()-.71)*h*1.36
    if(day&&!high)top-=16
    let type=day?1:id===2?(Math.floor(s*.0121+Math.abs(dist*.142)+k)%4):id===5?2:k>0?1:3
    site(s+(k===0?0:k===1?-w*.925:w*1.16),dist,wide,wide*(.752+R()*.276),type,top,-p.heading+z)
   }
  }
 }
}
