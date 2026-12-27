import {coloursOf} from './journeys/atlas.js'
import {slipface} from './sandRoad.js'
import {lakeBed} from './canalRoute.js'
import {cleftInk} from './world/greenBank.js'
import {wuInk,wuShelf} from './world/wuRock.js'
import {wheelPond,shuHeights,scarpInk,forestFloor} from './world/shuStone.js'
import {dryMoss} from './world/fallenInk.js'
import {setBack} from './world/frontage.js'
import {springBanks,wetHill} from './world/sandbar.js'
import {winterCut} from './world/freeze.js'
import {snowRidge,frostRock} from './world/winter.js'
import {seaOfSand,sandInk} from './world/springs.js'
import {millPonds} from './world/mill.js'
import {terraceProfile,terraces} from './world/terraces.js'
import * as T from 'three'
import {clamp,smooth,mix,rng} from './data.js'
import {texture,imgs,color,mesh,geom,basic} from './util.js'

const colours=[
 ['#1e4651','#23685e','#378471','#699370','#8aa378'],
 ['#574432','#705641','#8f7554','#9e965f','#c4b587'],
 ['#954529','#b55c2e','#df8c45','#efb361','#ffe1a6'],
 ['#25324b','#3d5073','#536782','#c2d5ea','#e9f1fa'],
 ['#354037','#485c53','#61796a','#7c9277','#93a48d'],
 ['#362e39','#544544','#8e7567','#b78d62','#967332'],
 ['#25362b','#3c4932','#515e41','#849056','#b3b073'],
 ['#353042','#584e61','#726879','#8a7494','#907d93'],
 ['#173f41','#25645c','#3c7871','#8fa17a','#c9ab86'],
 ['#364532','#4e6038','#86783f','#b5a952','#c9b460'],
 ...coloursOf('slopes')
]
function hillWeight(id,t,k){
 const wave=Math.sin(39*t+.315)+.236*Math.sin(t*99+1.471)
 // Shelves alternate from one side of the road to the other.
 let inside=smooth(k*wave,-.46,.49)
 if(id===0)return inside*.78
 if(id===1)return .094
 if(id===2)return t>.22&&t<.38?inside*.45:.68+.29*inside
 if(id===3)return inside*.734
 if(id===4)return inside*.6
 if(id===5)return inside
 if(id===8)return t>.331&&t<.581?.69*inside:.61*inside
 if(id===9)return .748*inside+.131
 if(id===6)return smooth(k*(Math.cos(22*t+.47)+.266*Math.sin(44*t)),-.31,.54)
 return .82*inside
}
function land(id,u,side){
 const val=(a,b)=>smooth(u,a-.018,a+.018)*(1-smooth(u,b-.018,b+.018))
 if(id===0)return Math.max(val(.069,.319),val(.4,.687),val(.715,.763),val(.933,.983))*(.84+.154*side*Math.sin(32*u))
 if(id===1){
  const canal=side<0?val(.048,.148)+val(.622,.699):val(.151,.201)*.63
  return (1-val(.194,.329)-val(.746,.835))*(1-canal)
 }
 if(id===2)return 1
 if(id===3)return 1-val(.6,.69)
 if(id===4)return .86*(1-val(.026,.159)-val(.444,.509)-val(.62,.773)-val(.864,.962))
 if(id===5)return 1-val(.12,.177)-val(.362,.436)-val(.628,.711)-val(.847,.91)
 if(id===8)return 1-val(.119,.176)-val(.201,.286)-val(.298,.614)-val(.63,.736)-val(.891,.947)
 if(id===9)return 1-.904*val(.078,.128)-.8*val(.336,.403)-.83*val(.488,.634)-val(.841,.916)
 if(id===6)return 1-val(.018,.085)-val(.316,.347)-val(.535,.625)-val(.711,.757)-val(.891,.93)
 return 1-val(.083,.178)-val(.293,.36)-val(.515,.55)-val(.566,.65)-val(.771,.813)-val(.932,.969)
}
const sides=(p,s)=>s<0?p.left:p.rightEdge
import {springSlope,riverPlain,springWash} from './journeys/springBanks.js'
import {pottersBank,changBed,cobaltBank} from './journeys/riverbanks.js'
function terrainField(t){
 if(t.terrain)return t.terrain
 const id=t.id,step=id===0?3.74:id===4?3.846:id===5?4.17:id===6?4.21:id===7?4.687:id===2?3.97:id===9?4.66:id>=10?3.78:id>=5?5.68:5.21
 const radius=id===0?156:id===4?212:id===2?195:id===3?173:id===9?208:id===11?202:id>=10?181:id>=5?167:124,r=Math.ceil(radius/step)
 const {x0,x1,z0,z1}=t.bounds
 let margin=radius+14,X=x0-margin,Z=z0-margin
 let w=Math.ceil((x1-X+margin)/step)+1,h=Math.ceil((z1-Z+margin)/step)+1,n=w*h
 let nearest=new Int32Array(n).fill(-1),small=new Float32Array(n).fill(1e9)
 const limit=new Float32Array(n).fill(1e5),protectedFloor=new Float32Array(n).fill(1e5)
 const sea=id===2?-1:id===3?-47:-2,nodes=[]
 const push=(a,s,f)=>{
  let cx=Math.round((a.x-X)/step),cz=Math.round((a.z-Z)/step),index=nodes.length
  let co=Math.cos(a.heading),sn=Math.sin(a.heading),span=Math.max(a.left,a.rightEdge)
  nodes.push({a,s,f,co,sn})
  for(let z=Math.max(0,cz-r);z<=Math.min(h-1,cz+r);z++){
   let dz=Z+z*step-a.z,dist=dz*dz
   for(let x=Math.max(0,cx-r);x<=Math.min(w-1,cx+r);x++){
    let dx=X+x*step-a.x,d=dx*dx+dist
    if(d>radius*radius)continue
    let i=z*w+x
    if(d<small[i]){small[i]=d;nearest[i]=index}
    if(d>67*67)continue
    // Bound every nearby vertex by the *lowest* deck. This remains
    // continuous underneath the three stacked crossings of Tianmen.
    let lateral=dx*co+dz*sn,along=dx*sn-dz*co
    let edge=sides(a,lateral<0?-1:1)
    let seat=a.y+clamp(lateral,-edge,edge)*a.bank
    let top=seat+Math.tan(a.pitch)*clamp(along,-8,8)
    let distEdge=Math.sqrt(d)-edge
    let cap=top-1.81+Math.max(0,distEdge-3.37)*.936
    if(id===2&&!f&&(Math.abs(s-5602)<4.17||Math.abs(s-5784.5)<4.17)){
     // Carve from the whole drum, even where the shorter overhead lane
     // happens to own the nearest sample in the ravine.
     cap=Math.min(cap,a.y-18.88+Math.max(0,Math.sqrt(d)-52.6)*1.607)
    }
    if(a.span&&!a.span.wet){
     let g=a.span,d=Math.min((s-g.s)*g.scale,(g.e-s)*g.scale)
     let chasm=smooth(d,-5,12)*(1-smooth(Math.max(0,distEdge),6,29))
     cap-=chasm*(id===7?82:id>=5?52:id===3?29:17)
    }
    limit[i]=Math.min(limit[i],cap)
    if(d<(span+13)**2)protectedFloor[i]=Math.min(protectedFloor[i],a.y)
   }
  }
 }
 for(let i=0;i<t.N;i+=3)push(t.rows[i],i*t.step,null)
 for(let f of t.forks)for(let i=0;i<=f.n;i+=3)push(f.rows[i],f.s+i*t.step,f)
 let ys=new Float32Array(n).fill(sea-29)
 let stone=new Float32Array(n),edge=new Float32Array(n)
 const R=rng(1556+id)
 const hill=[15,3,18,29,10,36,71,64,18,47,...coloursOf('hill')][id]
 const low=[11,12,4,22,12,81,150,220,45,81,...coloursOf('bottom')][id]
 const wet=[0,1,4,8].includes(id)
 for(let i=0;i<n;i++){
  let row=nodes[nearest[i]]
  if(!row)continue
  let {a,s,f,co,sn}=row
  let x=X+(i%w)*step,z=Z+Math.floor(i/w)*step,d=Math.sqrt(small[i])
  let dx=x-a.x,dz=z-a.z
  let side=dx*co+dz*sn<0?-1:1
  let y=a.y+Math.tan(a.pitch)*(dx*sn-dz*co)
  let v=id===0?s/6260:id===1?s/6950:s/t.L,k=d-sides(a,side)
  let hillSide=hillWeight(id,v,side)
  let above=land(id,v,side)
  if(f){
   above=f.kind==='cave'||f.kind==='tunnel'||f.kind==='market'||f.kind==='court'||f.kind==='tower'||f.kind==='falls'?1:f.kind==='wood'?.281:0
   if(id===2)above=Math.max(above,.515)
   if(id===1&&f.id===5)above=.952
   if(id===1&&f.id===1)above=0
   if(id===5){
    if(f.id===1){above=1;hillSide=.576+.33*side}
    if(f.id===5){
     above=.083+.917*smooth(s,7089,7164)
     hillSide=.527-.415*side
    }
   }
  }
  const ridges=.5+.27*Math.sin(.032*x+.013*z)+.156*Math.sin(.103*x-.048*z)+.138*Math.cos(.092*z+.21*x)
  let shale=.74+.786*ridges+R()*.188
  let taper=smooth(k,0,23),mass=hill*hillSide*shale
  let slope=mass*(.59*smooth(k,3,28)+.84*smooth(k,11,76))
  if(id===1||id===8&&(s>7410&&s<7926||f?.kind==='court'))slope=0
  if(id===2)slope=Math.max(.21,slope)+clamp(k/39)*ridges*3.53
  if(id>=5&&id!==8)slope-=low*(1-hillSide)**2*smooth(k,4,72)
  let floor=wet?sea-9:y-low*(.86+.43*ridges)-11
  if(id===9){
   // Stepped fields extend up to the edges of settlements and the river.
   let viaduct=f?.kind==='ridgeway'||s>4098&&s<4632||s>5672&&s<6978
   const village=f?.kind==='village'||f?.kind==='covered'||f?.kind==='mill'
   if(f?.kind==='ridge'||f?.kind==='slope')above=.988
   if(village)above=.881
   let deep=viaduct?52:18.25
   if(f?.kind==='pier'||f?.kind==='mill')deep=6.27
   if(f?.kind==='slope')deep=11.6
   floor=y-(deep+7.4*ridges)
   slope=mass*(.267*smooth(k,5,42)+.363*smooth(k,20,85))
   slope-=31*(1-hillSide)**1.62*smooth(k,1,77)
   if(above<.71)floor+=slope*.685
  }
  if(id===0){
   if(s>5120){
    const headland=smooth(s,5270,5350)*(1-smooth(s,5390,5502))
    const forest=smooth(s,5941,6142)*(1-smooth(s,7166,7451))
    const home=smooth(s,7907,8047)*(1-smooth(s,8371,8496))
    const face=smooth(side*(Math.sin(s*.00891)+.321*Math.cos(s*.02713)),-.763,.241)
    above=Math.max(headland*.91,forest*(.741+.247*face),home*.93)
    slope+=forest*face*smooth(k,6,61)*(22.11+21.77*ridges)
    slope-=forest*(1-face)*smooth(k,8,68)*24.7
    if(s>5367&&s<5963)floor=-13.51
   }
   let ravine=smooth(s,2796,2917)*(1-smooth(s,3953,4202))
   if(ravine>0){
    above*=1-.895*ravine
    floor=-7.43
    slope+=17.7*smooth(k,19,47)*ravine
   }
  }
  let base=y-1.05+slope
  base+=(R()-.5)*(.4+hill*.129*taper)
  let field=mix(floor,base,clamp(above))
  if(id===11)field=springSlope(x,z,s,f,k,side,y,mass,ridges)
  if(id===10)field=pottersBank(x,z,s,f,k,side,y,mass,ridges)
  if(id===1)field=lakeBed(k,s,x,z,field)
  if(id===1&&f?.id===5)field=Math.min(field,1.611+.133*ridges)
  if(id===8&&a.y<-.5)field=mix(field,y-10+slope*.712,smooth(-a.y,2,15))
  if(id===2){
   field=seaOfSand(x,z,k,s,field,y,ridges)
   if(!f)field=slipface(s,k,side,y,a.bank,a.width,field,ridges)
   if(f&&[1,3,4].includes(f.id)){
    const top=smooth(s,f.s+42,f.s+159)*(1-smooth(s,f.e-163,f.e-51))
    const base=t.rows[Math.round(s/t.step)%t.N].y
    const foot=base+Math.max(0,k-5)*.143+4.163*ridges-2.26
    const cut=f.id===4?1.264:2.42
    field=mix(field,Math.min(field,foot-cut),top*(1-smooth(k,f.id===3?27:16,f.id===3?76:47)))
   }
  }
  if(id===5){
   // The shorter lane is a wooded spur of the ridge, with roots all
   // along the cutting. Leave the lip at Luofeng entirely unsupported.
   if(f?.id===1)field=y-1.492+.67*ridges+smooth(k,3,22)*(4.42*ridges+side*3.8)-smooth(k,24,67)*(side>0?38:1)
   if(!f&&(s<605||s>9325)){
    let approach=s<605?1-smooth(s,523,605):smooth(s,9325,9581)
    field=mix(field,y-1.374+.71*ridges+smooth(k,6,36)*(11.59*ridges+side*6.92)+smooth(k,33,82)*(side>0?18:-46),approach)
   }
   if(f?.id===3)field=Math.min(y-.65+smooth(k,2,45)*(5+6*ridges),field)
  }
  if(id===7)field=wuShelf(field,y,x,z,k,s,f,side,ridges)
  if(id===6)field=wheelPond(x,z,shuHeights(field,y,k,s,f,side,ridges))
  if(id===3)field=winterCut(x,z,snowRidge(x,z,y,k,s,f,side,ridges))
  ys[i]=Math.min(limit[i],mix(field,id===9?Math.max(-21,field-74):sea-25,smooth(d,id===9||id===2?radius*.731:radius*.606,radius)))
  stone[i]=clamp(ridges*.75+R()*.29)
  edge[i]=smooth(k,0,14)
 }
 if(id===4){
  springBanks({w,h,X,Z,step,ys,limit})
  setBack(t,{w,h,X,Z,step,ys,limit})
 }
 if(id===11)riverPlain(t,{w,h,X,Z,step,ys,limit})
 if(id===10)changBed(t,{w,h,X,Z,step,ys,limit})
 if(id===9)millPonds(t,{w,h,X,Z,step,ys,limit})
 // Erode sharp transitions. Keep vertical bluffs where the grade supports it.
 let temp=ys.slice()
 for(let round=0;round<(id===9?14:id>=10?7:4);round++){
  for(let z=1;z<h-1;z++)for(let x=1;x<w-1;x++){
   let i=x+z*w
   let value=(ys[i]*3+ys[i+1]+ys[i-1]+ys[i-w]+ys[i+w])/7
   if(id===9&&round>4&&nearest[i]>=0){
    let soft=step*(.469+.387*stone[i])
    let lo=Math.min(ys[i+1],ys[i-1],ys[i+w],ys[i-w])
    let hi=Math.max(ys[i+1],ys[i-1],ys[i+w],ys[i-w])
    let low=hi-soft,high=lo+soft
    if(low>high)value=mix(value,(hi+lo)*.5,.381)
    else value=clamp(value,low,high)
    if(round===13)value=(4*value+ys[i-1]+ys[i+1]+ys[i+w]+ys[i-w])/8
   }
   temp[i]=Math.min(value,limit[i])
  }
  let a=ys;ys=temp;temp=a
 }
 function at(x,z,field=ys){
  let dx=clamp((x-X)/step,0,w-1.0001),dz=clamp((z-Z)/step,0,h-1.0001)
  let i=~~dx+~~dz*w
  if(field===protectedFloor)return Math.min(field[i],field[i+1],field[i+w],field[i+w+1])
  let v=dx%1,b=dz%1
  if(v+b<1)return field[i]+v*(field[i+1]-field[i])+b*(field[i+w]-field[i])
  return field[i+w+1]+(1-b)*(field[i+1]-field[i+w+1])+(1-v)*(field[i+w]-field[i+w+1])
 }
 function below(p){
  return at(p.x,p.z,protectedFloor)<p.y-12.1
 }
 t.terrain={w,h,X,Z,step,ys,stone,edge,sea,at,below}
 if(id===9)terraceProfile(t.terrain,nodes,nearest,t,limit)
 return t.terrain
}
export {terrainField}
export function topography(scene,t,light,clock){
 if(t.id===9)return terraces(scene,t,terrainField(t),light,clock)
 const {w,h,X,Z,step,ys,stone,edge,sea,at,below}=terrainField(t)
 const id=t.id,hues=colours[id].map(x=>color(x))
 const tex=texture(imgs.rockwash,true,3)
 tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
 const stoneMat=basic('#fff',{vertexColors:true,map:tex,side:T.DoubleSide})
 stoneMat.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 face=abs(normalize(cross(dFdx(siteXYZ),dFdy(siteXYZ))));
   vec3 p=siteXYZ*.045;
   vec3 ink=texture2D(map,p.xz).rgb;
   vec3 rock=texture2D(map,p.xy).rgb;
   vec3 cliff=texture2D(map,p.zy).rgb;
   vec3 wash=(ink*face.y+rock*face.z+cliff*face.x)/(face.x+face.y+face.z+.0001);
   vec3 fibre=texture2D(map,vec2(p.x-p.z*.87,p.y*.87+.37*p.z)*3.87).rgb;
   diffuseColor.rgb*=.308+wash*.968+fibre*.397;`)
 }
 if(id===11)springWash(stoneMat)
 if(id===10)cobaltBank(stoneMat)
 if(id===0)cleftInk(stoneMat)
 if(id===2)sandInk(stoneMat,clock)
 if(id===3)frostRock(stoneMat,clock)
 if(id===4)wetHill(stoneMat)
 if(id===5)dryMoss(stoneMat)
 if(id===6)scarpInk(stoneMat)
 if(id===7)wuInk(stoneMat)
 const understory=id===6?forestFloor(stoneMat,t.terrain):null
 light.receive(stoneMat)
 let section=24
 for(let j=0;j<h-1;j+=section)for(let a=0;a<w-1;a+=section){
  let cw=Math.min(w-a-1,section),ch=Math.min(h-j-1,section)
  let vs=[],ix=[],uv=[],rgb=[]
  for(let b=0;b<=ch;b++)for(let c=0;c<=cw;c++){
   let i=(b+j)*w+a+c
   let x=X+(a+c)*step,z=Z+(b+j)*step,y=ys[i]
   let px=(ys[i+1]-ys[i-1])/(step*2)||0,pz=(ys[i+w]-ys[i-w])/(step*2)||0
   let slope=Math.sqrt(px*px+pz*pz)
   let k=clamp(.939-.263*slope+.228*(stone[i]-.59)-.173*(1-edge[i]))
   if(id===2)k=clamp(.58+.52*stone[i]-.236*slope)
   let u=k*3.998,m=Math.floor(u)
   let col=hues[m].clone().lerp(hues[m+1],u-m)
   let stroke=clamp(.87+.32*(stone[i]-.319)+.12*px+.053*pz,.38,1.36)
   col.multiplyScalar(stroke)
   vs.push(x,y,z);rgb.push(col.r,col.g,col.b)
   uv.push(x*.029+z*.011+y*.003,z*.024+y*.034-x*.012)
   if(c<cw&&b<ch&&Math.max(ys[i],ys[i+1],ys[i+w],ys[i+w+1])>(id===8?-85:id===2?-26:sea-.167)){
    let f=b*(cw+1)+c
    ix.push(f,f+cw+1,f+1,f+1,f+cw+1,f+cw+2)
   }
  }
  if(ix.length)light.cast(mesh(scene,geom(vs,ix,uv,rgb),stoneMat))
 }
 return {at,below,understory}
}
