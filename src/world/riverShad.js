import * as T from 'three'
import {TAU,PI,basic} from '../util.js'
import {rng,smooth,mix,mod} from '../data.js'
import {jewel,beam} from './toolkit.js'
import {Builder} from '../architecture.js'

const {pow,min,max,cos,sin,abs,sqrt,atan2}=Math
const silver='#e1eeeb',glint='#fff9e8',warm='#ffd270',rose='#ce6b3c',ebony='#1e373b',celadon='#9cbdbe',pearl='#dec79e',steel='#3d6f72',gold='#b58a4b',mist='#bfd7df'

// The shoulder, operculum, belly and caudal peduncle follow separate
// profiles. A tapered notch keeps the tail forked throughout a beat.
function body(P){
 const b=new Builder(P)
 const section=[[-.695,.096,.025,.079],[-.617,.076,.039,.067],[-.466,.031,.143,.119],[-.237,.019,.196,.188],[.046,.013,.238,.203],[.252,.038,.224,.188],[.362,.056,.183,.145],[.494,.048,.147,.119],[.657,.042,.052,.041],[.697,.041,.014,.008]]
 const spot=(j,k)=>{
  let [x,z,y,w]=section[j]
  return [x,z+y*cos(k*TAU/14),w*sin(k*TAU/14)]
 }
 const dye=[ebony,steel,celadon,mist,silver,pearl,glint,glint,silver,mist,mist,celadon,steel,ebony]
 for(let i=1;i<section.length;i++)for(let j=0;j<14;j++){
  let tint=dye[j]
  if(i===6)tint=j>1&&j<12?gold:steel
  if(i>6&&j>2&&j<11)tint=celadon
  let light=.933+.19*sin(j*2.564+i*1.398)+.171*cos(j*TAU/14)
  b.quad(spot(i,j),spot(i,j+1),spot(i-1,j+1),spot(i-1,j),tint,light)
 }
 for(let k of [-1,1]){
  const tri=(a,c,d,t,n=1)=>b.quad(a,c,d,d,t,n)
  let fin=[-.977,.068+.249*k,.046*k],cut=[-.761,.082,0],corner=[-.682,.104+.094*k,0]
  tri([-.568,.13,0],fin,corner,steel)
  tri(cut,fin,corner,celadon)
  tri(cut,[-.541,.084,0],corner,pearl)
  beam(b,[-.568,.112,0],fin,.012,warm,.006,3)
  let c=[.3,.081,k*.169]
  tri(c,[.228,.039,k*.186],[-.054,.032,k*.311],gold)
  tri(c,[.214,.027,k*.182],[.114,-.129,k*.237],rose)
  tri([.12,.086,.198*k],[.227,.064,.178*k],[-.422,.071,.141*k],glint)
  tri([.536,.041,.117*k],[.696,.042,.026*k],[.614,.023,.091*k],ebony)
  jewel(b,.491,.094,.112*k,.056,.055,.019,warm,7,4)
  jewel(b,.489,.099,.13*k,.038,.036,.014,ebony,7,4)
  jewel(b,.497,.117,.146*k,.012,.011,.004,glint,5,3)
  for(let j=0;j<6;j++){
   let x=.22-j*.107
   let q=section[j<1?5:j<3?4:3]
   let z=k*(q[3]+.0017),h=.11-.011*j
   tri([x-.034,h,z],[x,h-.048,z+.004*k],[x+.035,h-.016,z],j%3===0?ebony:pearl)
  }
 }
 b.quad([.116,.186,0],[-.111,.368,0],[-.265,.27,0],[-.324,.14,0],steel)
 b.quad([-.117,.368,0],[-.238,.268,0],[-.338,.166,0],[-.322,.201,0],gold)
 return b.build()
}
function school(o){
 const m=basic(0xffffff,{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='attribute vec3 timing;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   float w=clamp(.28-position.x,0.,1.);
   float sway=w*w*sin(8.21*position.x+timing.x);
   transformed.z+=sway*timing.y;
   transformed.y-=.071*w*w*cos(5.1*position.x+timing.x);
   vColor.rgb*=mix(vec3(1.),vec3(1.21,1.039,.758),timing.z);
  `)
 }
 const g=body(o.P),timing=new T.InstancedBufferAttribute(new Float32Array(82*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('timing',timing)
 const fish=new T.InstancedMesh(g,m,82)
 fish.instanceMatrix.setUsage(T.DynamicDrawUsage)
 fish.frustumCulled=false;fish.visible=false
 fish.name='汀洲银鱼';fish.userData.noReflection=true
 o.scene.add(fish)
 return {fish,timing}
}
function beads(o){
 const m=basic('#ffffff',{side:T.DoubleSide})
 const g=new T.OctahedronGeometry(.731,0)
 const foam=new T.InstancedMesh(g,m,1240)
 foam.instanceMatrix.setUsage(T.DynamicDrawUsage)
 foam.frustumCulled=false;foam.visible=false
 foam.name='银鱼落水';foam.userData.noReflection=true
 o.scene.add(foam)
 return foam
}

export function leapingShad(o){
 const {fish,timing}=school(o),foam=beads(o)
 const R=rng(9212881)
 const splash=Array.from({length:23},()=>({theta:TAU*R(),z:.483+1.187*R(),y:.361+.517*R(),n:R(),v:R(),w:.69+.624*R()}))
 const sets=Array.from({length:4},(_,i)=>Array.from({length:20},(_,j)=>{
  let side=(j+i)%2?1:-1
  return {side,z:(R()-.32)*15.61,x:.257+R()*.917,delay:R()*.231+j*.0086+.018,phase:6.26*R(),
   hop:.497+.638*R(),stretch:5.414+R()*3.513,fast:1.835+R()*6.811,
   twist:side*(.103+.734*R()),size:j<4?.776-.057*j:.281+.362*R()}
 }))
 const frame=new T.Object3D(),trash=new T.Object3D(),p={},near=new T.Vector3(),rev=new T.Quaternion()
 const glaze=new T.Color('#dff2df'),brass=new T.Color('#ffe2a3'),jade=new T.Color('#80c4c4'),glitter=new T.Color('#fffcee')
 function scatter(p,age,index,goldSide,bright){
  if(age<0||age>.691)return
  let n=bright?17:9
  for(let q=0;q<n&&foam.count<1240;q++){
   let w=splash[(index*3+q)%splash.length],t=age-.083*w.n
   let h=t*(w.y*5.582-7.89*t)
   if(t<0||h<0)continue
   let x=w.z*cos(w.theta)*t*1.726,z=w.z*sin(w.theta)*t*1.437
   let sz=.0311*w.w*pow(min(1,h*17),.443)
   trash.position.set(p.x+x,p.y+h,p.z+z)
   trash.rotation.set(w.theta,age+w.theta,5.924*t+w.theta)
   trash.scale.set(sz*.68,sz*(1.846+w.v),sz)
   trash.updateMatrix()
   foam.setMatrixAt(foam.count,trash.matrix)
   foam.setColorAt(foam.count++,q%3?glitter:goldSide?brass:jade)
  }
 }
 return (r,camera,prefs)=>{
  fish.visible=foam.visible=false
  if(!r.fishRuns||prefs?.fx===false)return
  let s=mod(r.me.s,o.t.L)
  if(s<96||s>958)return
  const hd=prefs?.quality!==0,cam=camera.position
  let n=0;foam.count=0
  rev.copy(camera.quaternion).invert()
  for(let e of r.fishRuns){
   let age=r.t-e.at
   if(age<0||age>2.213||abs(s-e.s)>107)continue
   const set=sets[e.i]
   for(let j=0;j<(hd?20:11);j++){
    let f=set[j],a=age-f.delay
    if(a<0||a>f.hop+.702)continue
    let q=min(1,a/f.hop),k=f.side
    let edge=e.x+k*f.x,run=e.s+f.z
    if(a<.612&&j<10){
     o.t.sample(run,edge,.064,p,1)
     scatter(p,a,j,e.gold,hd)
    }
    let x=edge+k*q*f.stretch,d=run+q*f.fast
    o.t.sample(d,x,.036,p,1)
    let exit=-1.999
    if(a>=f.hop){
     p.y=exit
     if(j<8)scatter(p,a-f.hop,j,e.gold,hd)
     continue
    }
    // Ballistic middle, with a slightly lower landing by the bank.
    let h=q*(1-q)*4.904*f.hop*f.hop,above=q*q*max(0,p.y-exit)
    p.y+=h-above
    near.set(p.x-cam.x,p.y-cam.y,p.z-cam.z).applyQuaternion(rev)
    if(near.z> -1.46)continue
    let clearance=smooth(-near.z,2.14,5.771)
    let distance=smooth(abs(near.x),.369,1.491)
    let emergence=smooth(q,0,.047)*(1-smooth(q,.913,1.))
    let scale=emergence*clearance*min(f.size,-near.z*(.065+.081*distance))
    if(scale<.019)continue
    let bank=f.twist*sin(PI*q*2.391+f.phase)
    let pitch=atan2((1.-2.*q)*4.904*f.hop*f.hop-2*q*(p.y-exit-h+above),f.stretch)
    const yaw=-p.heading+(k<0?PI:0)+k*atan2(.894*f.fast,f.stretch)
    frame.position.set(p.x,p.y,p.z)
    frame.rotation.set(bank,yaw,pitch,'YZX')
    frame.scale.setScalar(scale);frame.updateMatrix()
    timing.setXYZ(n,f.phase+41.84*a,.19+.151*sin(q*PI),e.gold&&(j+e.i)%4===0?.91:.039)
    fish.setMatrixAt(n,frame.matrix)
    fish.setColorAt(n++,j%4?glitter:e.gold&&j%3?brass:glaze)
   }
  }
  fish.count=n
  if(n){
   fish.visible=true;timing.needsUpdate=true
   fish.instanceMatrix.needsUpdate=fish.instanceColor.needsUpdate=true
  }
  if(foam.count){
   foam.visible=true;foam.instanceMatrix.needsUpdate=foam.instanceColor.needsUpdate=true
  }
 }
}

