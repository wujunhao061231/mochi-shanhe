import * as T from 'three'
import {PI,TAU,basic,surface,geom} from '../util.js'
import {clamp,smooth,mix,mod,rng} from '../data.js'
import {local} from '../portals.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {skin} from '../craft.js'
import {teaRows,kettle} from '../teaMist.js'
import {beam,jewel,chain,carved,relief} from './toolkit.js'
import {leaf,path,groundInk,cream,pitch,gilt,wake} from './inkmarks.js'
import {tip,tender,dew,moss,reed,sprout,bark,gold,green,bambooPin,teaFlag,hanging} from './teaCloth.js'
import {buildPart} from './movingPart.js'
const {sin,cos,min,max,abs,sqrt,sign}=Math
// 一座茶案。青瓷盏的内外壁和圈足共用轮廓，盏里两枚嫩叶，边上是疏竹与长柄提梁壶。
function teaTable(b){
 let burn='#803c21',glaze='#8dbaa0',silver='#edecd4',ink='#36241c'
 b.clad(skin.wood,0,.716,0,2.666,.151,6.83,bark)
 for(let k of [-1,1])for(let j of [-1,1]){
  b.pole(1.119*k,3.164*j,-4.463,5.224,.116,ink,.154,8,skin.wood)
  b.prism(0,.421,3.16*j,2.348,.219,.164,ink)
  b.prism(k*1.094,.461,0,.167,.202,6.32,burn)
 }
 for(let [z,y,r] of [[1.332,.86,.988],[-1.144,.847,.748]]){
  let p=[[.36,0,bark],[.359,.112,green],[.48,.187,glaze],[.726,.316,glaze],[.948,.674,'#b9d7af'],[1,.79,silver],[1.01,.824,green],[.94,.863,gilt],[.914,.82,silver],[.859,.68,glaze],[.316,.14,moss],[0,.125,moss]]
  for(let j=1;j<p.length;j++){
   let [u,v,c]=p[j-1],[x,h]=p[j]
   b.pole(0,z,y+r*v,(h-v)*r,r*u,c,r*x,30)
  }
  b.pole(0,z,y+.682*r,.012,.869*r,'#858635',.871*r,30)
  for(let k of [-1,1]){
   let x=k*.296*r
   jewel(b,x,y+.719*r,z+x,.249*r,.032,.097*r,k<0?sprout:moss)
  }
 }
 let dx=-3.09
 for(let [y,h,r,d,c]of[[.843,.117,.437,.623,ink],[.96,.294,.639,.812,burn],[1.246,.378,.806,.817,burn],[1.617,.399,.834,.461,'#985231'],[2.009,.081,.459,.503,gold],[2.09,.163,.52,.186,burn]])b.pole(0,dx+.762,y,h,r,c,d,23)
 jewel(b,0,2.307,dx+.762,.138,.121,.138,ink)
 let arc=[]
 for(let i=0;i<=17;i++)arc.push([.773*cos(i*PI/17),1.683+1.335*sin(i*PI/17),dx+.766])
 chain(b,arc,ink,.075,8)
 chain(b,[[.42,1.313,dx+.835,.24],[.714,1.407,dx+.944,.181],[.927,1.887,dx+1.113,.135],[1.218,1.942,dx+1.258,.123]],burn,.13,10)
 jewel(b,1.217,1.968,dx+1.267,.074,.039,.116,ink)
}
function mist(o,p){
 // 卷起的笔锋顺热气缓缓上升，留出车头正前方。
 const steam=leaf((g,w,h)=>{
  let R=rng(647)
  for(let i=0;i<47;i++){
   let x=w*(.223+.511*R())
   pen(g,[[x,h,.1],[x-33,367,6+16*R()],[x+43,181,36*R()],[x-43,11,.06]],cream,771+i,3,.11,8)
  }
 },256,512)
 const mat=groundInk(steam,.34)
 mat.onBeforeCompile=sh=>{
  sh.uniforms.hour=o.clock
  sh.vertexShader='uniform float hour;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   transformed.x+=uv.y*1.37*sin(6.19*uv.y-1.311*hour);
   transformed.z+=uv.y*.919*cos(4.155*uv.y-1.76*hour);
  `)
 }
 for(let k of [-1,1]){
  let fog=surface(o.scene,mat,7,17,(u,v)=>[(u-.5)*(1.337+v),v*4.13,k*.366*sin(v*3.63)])
  fog.position.copy(local(p,0,k>0?1.454:1.296,k>0?1.332:-1.144))
  fog.rotation.y=-p.heading+k*.491
 }
}
// 叶脉和暗面随卷曲的表面转动，同一批几何体可在两个茶垄间交替出现。
function spinning(o){
 let material=basic(0xffffff,{vertexColors:true,side:T.DoubleSide})
 let pos=[],idx=[],colors=[]
 for(let j=0;j<=7;j++){
  let v=j/7,h=.168*sin(PI*v)**.72
  for(let i=0;i<3;i++){
   pos.push((i-1)*h,(v-.46)*1.066,.082*sin(v*PI)+.077*(1-abs(i-1))+.174*h)
   colors.push(...new T.Color([green,'#fff59b','#b8d343'][i]).toArray())
   if(i<2&&j<7){let a=j*3+i;idx.push(a,a+1,a+3,a+1,a+3,a+4)}
  }
 }
 let m=new T.InstancedMesh(geom(pos,idx,null,colors),material,188)
 m.frustumCulled=false
 o.scene.add(m)
 let R=rng(94837),obj=new T.Object3D()
 let seeds=Array.from({length:m.count},(_,i)=>[R(),R(),R(),R(),R(),R(),i%2])
 let point={}
 return (r,s,near)=>{
  m.visible=near
  if(!near)return
  let a=r.me,l=a.roadArt?.tea,count=0
  for(let [d,w,h,v,x,k,j] of seeds){
   let row=teaRows[j],f=r.t*(.651+.936*w)+6.28*x
   const q=row.s+(row.e-row.s)*d+3.21*cos(f)
   let ds=q-s
   if(ds< -18||ds>115)continue
   let way=j?-1:1,ready=!a.gas&&!a.brake&&a.v>15||l&&(r.t-l.steam<.33)
   let fall=ready?smooth(21-ds,0,19)*(1-smooth(-ds,0,6)):0
   let px=(w-.5)*15.438+1.186*way+1.3*sin(f*.681)
   let X=mix(px,a.x+sign(px-a.x)*(1.062+1.407*k),fall)
   let Y=.164+.538*h+h*h*(1.13*abs(px/6)+.686)*(.75+.69*sin(f))+.12*cos(f)
   Y=mix(Y,.226+v*.583,fall)
   let sz=(.152+.444*v)*(1+.41*fall)
   if(abs(X-a.x)<2.252&&Y>.888&&ds<26)Y=.51+.234*k
   o.t.sample(q,X,Y,point)
   obj.position.copy(point)
   obj.rotation.set(.714*cos(f),-point.heading+.667*f,f+TAU*v,'YXZ')
   obj.scale.setScalar(sz)
   obj.updateMatrix()
   m.setMatrixAt(count++,obj.matrix)
  }
  m.count=count;m.instanceMatrix.needsUpdate=true
 }
}
export function teaBreak(o){
 const pin=buildPart(o,'teaPin',bambooPin),tray=buildPart(o,'teaWare',teaTable)
 let silk=hanging('采茶'),serving=hanging('春茗'),tex=leaf(dew,512,1024)
 for(let [j,v] of teaRows.entries()){
  for(let k of [-1,1])teaFlag(o,pin,v.s,k,silk,2*j+k)
  path(o,tex,(v.s+v.e)*.5,v.x,11.11,v.e-v.s,.055)
 }
 let meet=o.t.sample(kettle,-o.t.sample(kettle).width-1.686,.052)
 o.at(tray,meet,-meet.heading,1)
 teaFlag(o,pin,kettle+6.4,-1,serving,3.22)
 mist(o,meet)
 const air=spinning(o),leafFall=wake(o,'#d0e878',64),leafBud=wake(o,'#fff6ae',47)
 return r=>{
  let s=mod(r.me.s,o.t.L)
  air(r,s,s>2270&&s<2852)
  const h=r.me.roadArt?.signal,d=h?.key==='tea'?r.t-h.t:19
  leafFall(r,d,h?.stage==='cup'?1.13:.686)
  leafBud(r,h?.stage==='leaf'?19:d,.81)
 }
}
