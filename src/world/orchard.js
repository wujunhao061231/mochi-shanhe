import {riverPine} from './riverPine.js'
import {winterPine} from "./inkFir.js"
import {ironPlum} from './ironPlum.js'
import {goldenPoplar} from './poplars.js'
import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {rng,clamp,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain} from './toolkit.js'

import {bianGarden} from './bianGarden.js'
import {mapleTree} from './mapleSprays.js'
import {leaves,plumes,catkin} from './saplings.js'
const {sin,cos}=Math
// Layered, solid foliage around a tapering framework of woody branches.
import {coloursOf} from '../journeys/atlas.js'
const species=[
 ['cloudPine','lotusWillow','plum'],['lotusWillow','plum'],['lotusWillow','desertGold'],
 ['snowPine','juniper','plum'],['lotusWillow','cloudPine','plum'],['cloudPine','redMaple','honeyMaple'],
 ['juniper','cloudPine'],['cloudPine','redMaple'],['coralTree','lotusWillow'],['cloudPine','honeyMaple'],...coloursOf('species')
]
const hues={
 cloudPine:['#342921','#113631','#285940','#4c7956','#739257'],
 snowPine:['#252532','#243e50','#586e8e','#a3b8d2','#e4ebf8'],
 juniper:['#322c26','#182d28','#324e31','#587343','#7e8647'],
 lotusWillow:['#55442e','#273c2d','#344c2a','#677c36','#789845'],
 plum:['#392626','#542e28','#93372d','#df6a57','#ffd1a6'],
 redMaple:['#4c261e','#642710','#b53015','#ea4718','#f78421'],
 honeyMaple:['#503223','#7e421e','#bc6b20','#ea9e29','#f2c849'],
 desertGold:['#4e2719','#675721','#958226','#cea536','#efc153'],
 coralTree:['#463427','#234837','#4c7737','#cf4d29','#e75f35']
}
export function paintedGrove(make,p,id){
 for(let name of species[id])make('tree_'+name,b=>{
  let R=rng(413976+name.charCodeAt(0)*id+name.length),C=hues[name],wood=C[0]
  let pine=name.endsWith('Pine'),snow=name==='snowPine',willow=name==='lotusWillow'
  let cypress=name==='juniper',deciduous=!pine&&!willow&&!cypress
  if(id>=10&&(pine||cypress)&&!snow)return riverPine(b,cypress,id)
  if(id===10&&name==='plum')return ironPlum(b,10)
  if(id===10&&willow)return bianGarden(b,true,5192)
  if(id===3&&name==='plum')return ironPlum(b)
  if(id===3)return winterPine(b,cypress)
  if(id===2&&name==='desertGold')return goldenPoplar(b,true)
  if(id===2&&willow)return bianGarden(b,true,58291)
  if(id===1)return bianGarden(b,willow)
  if(name.endsWith('Maple'))return mapleTree(b,name==='honeyMaple',4324+id+name.length*197)
  const tuft=(pt,r,a)=>{
   let [x,y,z]=pt
   if(willow){
    leaves(b,R,pt,r*(id===0?.599:.713),r*(id===0?.527:.41),a,C,1,1)
    for(let i=0;i<5;i++){
     b.detail=i>=2
     const q=a+2.391*i,dx=cos(q)*r*.531,dz=sin(q)*r*.531
     const stem=[x+dx,y+r*(.141+.27*R()),z+dz]
     chain(b,[[x,y,z,.048],[...stem,.027]],wood,.028,3)
     catkin(b,R,...stem,q,r*((id===0?1.946:1.74)+R()*1.724),r*(id===0?.814:.919),C,true)
    }
    b.detail=false
    return
   }
   let h=r*(pine?.386:cypress?1.091:.793)
   leaves(b,R,pt,r*.928,h,a,C,0,2,snow)
   for(let j=0;j<5;j++){
    b.detail=j>0
    const q=a+j*2.391,extent=.53+.47*R()
    let branch=[x+cos(q)*extent*r,y+h*(.241+.48*R()),z+sin(q)*extent*r]
    leaves(b,R,branch,r*(.387+.293*R()),h*(.531+.267*R()),q,C,j%2,1,snow)
   }
   b.detail=true
   plumes(b,R,pt,r*1.048,h*1.09,a,C,0,pine?29:19,snow)
   if(deciduous){
    for(let i=0;i<21;i++){
     let q=i*2.391+a,span=(.463+R()*.861)*r
     let group=[x+cos(q)*span,y+h*(.61+.634*R()),z+sin(q)*span]
     let radius=r*(.061+R()*.159)
     b.detail=i%7!==0
     leaves(b,R,group,radius,.921*radius,q,C,2,0)
    }
   }
   b.detail=false
  }
  // Trunk, exposed roots and old branch stubs.
  let trunk=pine?
    [[.33,-2.44,.14,.742],[.13,.44,0,.459],[.67,1.64,-.13,.367],[.542,2.65,-.33,.302],[-.39,4.05,-.21,.293],[-.37,5.17,.14,.251],[-1.47,6.06,.39,.211],[-1.57,6.64,0,.196],[-2.61,7.575,-.31,.097],[-2.86,8.06,-.462,.029]]:
    Array.from({length:11},(_,i)=>[.251*Math.sin(i*.895),-2+i*(cypress?1.67:1.117),-.273*Math.cos(i*1.631),.571-.053*i])
  chain(b,trunk,wood,.51,8,skin.wood)
  for(let j=0;j<7;j++){
   let a=j*TAU/7
   let end=(s,h,r)=>[Math.cos(a)*s+.224,h,Math.sin(a)*s+.11,r]
   chain(b,[[.22,.64,-.06,.332],end(.744,.316,.207),end(1.41+R()*.71,-.302,.126),end(2.447,-.597,.025)],wood,.2,5)
  }
  for(let i=3;i<trunk.length-1;i++){
   let pivot=trunk[i],n=(deciduous||willow)&&i>4||cypress&&i>3?2:1
   for(let j=0;j<n;j++){
    let a=i*2.358+.4*R()+j*2.944
    let e=pine?i===5?4.62:2.38+R()*1.65:cypress?.641+R()*.875:1.891+R()*2.02
    let l=cypress?1.716:willow?1.846:.83+R()*.643
    let point=(u,h,r,s=0)=>[pivot[0]+Math.cos(a+s)*e*u,pivot[1]+h,pivot[2]+Math.sin(a+s)*e*u,r]
    let fork=point(.59,l*.617,.078,.046),tip=point(1,l,.014)
    chain(b,[[...pivot.slice(0,3),.166],point(.351,l*.162,.118,-.071),fork,point(.786,l*.599,.052,.024),tip],wood,.078,5,skin.wood)
    if(pine&&i===3)continue
    let sz=(pine?1.624:cypress?1.377:1.479)*(.758+.327*R())
    if(i>7&&cypress)sz*=.763
    tuft(tip,sz,a)
    for(let k of [-1,1]){
     if(k===-1&&!pine)continue
     let q=point(.89,l*(.867+.218*R()),.016,k*(.648+R()*.26))
     beam(b,fork,q,.068,wood,.024,4)
     tuft(q,sz*(.564+.251*R()),a+k*.742)
    }
   }
  }
  tuft(trunk.at(-1),pine?1.94:1.64,1)
 })
}

// Each mark is a pressure stroke with a sharp tip. Four squares cover
// cloud pine, cypress, pendulous willow and the broad-leaf crown.
let twigs
function needles(){
 if(twigs)return twigs
 const g=canvas(1024),R=rng(82433)
 function mark(x,y,a,l,w,light,curl=0){
  let f=Math.round(255*clamp(light))
  g.fillStyle='rgb('+f+','+f+','+f+')'
  let X=Math.cos(a),Y=Math.sin(a)
  g.beginPath();g.moveTo(x,y)
  g.quadraticCurveTo(x+X*l*.37-(w+curl)*Y,y+Y*l*.37+(w+curl)*X,x+l*X,y+l*Y)
  g.quadraticCurveTo(x+X*l*.54+(w-curl)*Y,y+Y*l*.54-(w-curl)*X,x,y)
  g.fill()
 }
 for(let j=0;j<4;j++){
  g.save();g.translate((j%2)*512,Math.floor(j/2)*512)
  g.beginPath();g.rect(5,5,501,501);g.clip()
  if(j===2){
   for(let i=0;i<27;i++){
    let x1=48+412*R(),x0=mix(x1,256,.427),h=213+R()*292,r=R()*TAU
    let pt=t=>[mix(x0,x1,t)+14*Math.sin(t*5.89+r)*t,14+h*t]
    let c=.34+.46*R()
    g.strokeStyle='#777';g.beginPath()
    for(let a=0;a<31;a++){let p=pt(a/30);g.lineTo(...p)}
    g.lineWidth=1+R()*3;g.stroke()
    for(let k=0;k<28;k++){
     let t=R(),a=PI*.5+(R()-.5)*1.344
     mark(...pt(t),a,17+45*R(),3+R()*4,c+.184*R(),R()*14-7)
    }
   }
  }else for(let i=0;i<(j===3?63:142);i++){
   let a=i*2.40418,w=Math.sqrt(R()),x=256+192*w*Math.cos(a),y=272+178*w*Math.sin(a)
   if(j===1)x=mix(x,256,.72*(1-y/512))
   let brightness=.22+.4*(1-y/512)+.245*R()
   let n=j===3?13:33
   for(let k=0;k<n;k++){
    let A=R()*TAU,px=x+37*Math.cos(A)*R(),py=y+35*Math.sin(A)*R()
    if(j===3){
     for(let u=-1;u<=1;u++)mark(px,py,A+u*.493,6+R()*21,4+R()*7,brightness+.261*R())
    }else{
     mark(px,py,-PI/2+1.61*Math.sin(A),13+R()*(j?43:31),1.5+R()*4,brightness+.327*R(),R()*7)
    }
   }
  }
  g.restore()
 }
 twigs=texture(g.canvas,false,4)
 twigs.colorSpace=T.NoColorSpace
 // The source canvas is cached. Dispose its GPU copy on each race exit.
 return twigs
}
export function treeInk(clock,bark){
 const m=basic('#fff',{map:needles(),side:T.DoubleSide,vertexColors:true,alphaTest:.331,alphaToCoverage:true})
 m.allowOverride=false
 m.onBeforeCompile=sh=>{
  sh.uniforms.leafClock=clock
  sh.uniforms.bark={value:bark}
  sh.vertexShader='attribute vec3 tileCode;uniform float leafClock;varying vec3 leafUV;varying float bleached;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float treePos=dot(instanceMatrix[3].xz,vec2(.418,.813));
   bleached=.92+.14*sin(treePos+.42*position.y);
   leafUV=tileCode;
   if(leafUV.z==23.)leafUV.y=1.-tileCode.y;
   if(leafUV.z>20.5){
    float u=(leafUV.z==23.?1.:.38)*tileCode.y;
    float phase=leafClock*1.461+treePos+position.y*.64;
    transformed.x+=u*(sin(phase)*.192+sin(phase*3.11+position.z)*.138);
    transformed.z+=u*(sin(phase*.887)*.143+.109*cos(phase+position.x*.53));
    transformed.y+=u*.0871*cos(phase);
   }
  `)
  sh.fragmentShader='uniform sampler2D bark;varying vec3 leafUV;varying float bleached;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    if(leafUV.z>20.5){
     float slot=floor(leafUV.z-20.5);
     vec2 q=vec2(mod(slot,2.),1.-floor(slot*.5));
     vec4 ink=texture2D(map,(q+.008+.984*leafUV.xy)*.5);
     diffuseColor.rgb*=bleached*(.153+ink.g*1.446);
     if(slot==3.)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.858,.415,.192),.52*smoothstep(.834,.957,ink.g));
     diffuseColor.a*=ink.a;
    }else{
     vec3 b=texture2D(bark,vec2(vMapUv.x*4.,vMapUv.y*.641+vMapUv.x*.319)).rgb;
     diffuseColor.rgb*=.57+1.012*b;
    }
  `)
 }
 m.customProgramCacheKey=()=>'groveInk'
 return m
}
