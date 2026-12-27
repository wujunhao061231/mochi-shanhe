import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {mix,smooth,clamp,rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {songPaint as P,tileLayer,post,caisson} from './royalTile.js'
import {local} from '../portals.js'
import {echoes} from '../echoDrum.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,chain,carved,jewel,relief,ovalArc} from './toolkit.js'
import {filament} from './lanternStreet.js'

const {sin,cos,min,max,abs,sqrt,pow}=Math
const {wood,ebony,red,teal,mint,gold,rim,sun,blue,roof,rock,stone,stoneLip,lantern}=P
const scarlet='#c0361b',ox='#85271a',cream='#f0d8a0',hide='#d8ae69',dusk='#332331',wash='#77331a',jade='#2e796c'
const both=[-1,1]
function shell(b){
 const radius=u=>2.361+.513*sin(PI*u)
 const wrap=(u,v)=>[cos(TAU*u)*radius(v),sin(TAU*u)*radius(v),2.636*v-1.318]
 relief(b,wrap,54,11,(u,v)=>v<.163||v>.846?ox:Math.floor(54*u)%3?red:scarlet,skin.wood,(u,v)=>.857+.173*sin(TAU*u)+.161*sin(v*PI))
 for(let j=0;j<27;j++){
  chain(b,Array.from({length:12},(_,i)=>wrap(j/27,i/11)),ox,.034,4)
 }
 for(let k of both){
  for(let [r,d,c] of [[2.58,1.058,ebony],[2.517,1.224,rim],[2.439,1.316,wood],[2.33,1.366,gold]]){
   ovalArc(b,0,0,k*d,r,r,c,.082,0,TAU,56)
  }
  const face=(u,v,h=0)=>[cos(TAU*u)*v,sin(TAU*u)*v,k*(1.313+.106*(1-v*v/5.977)+h)]
  relief(b,(u,v)=>face(u,2.39*v),56,9,cream,skin.drum,(u,v)=>1.064-.184*v+.07*sin(u*TAU))
  for(let j=0;j<36;j++){
   let a=j/36
   jewel(b,...face(a,2.213,.068),.076,.076,.062,j%2?ebony:rim,7,4)
  }
  for(let [r,h,c,w] of [[2.068,.052,ox,.04],[1.967,.091,gold,.06],[1.846,.099,rim,.021],[.69,.143,ox,.04],[.531,.154,gold,.046]]){
   ovalArc(b,0,0,k*(1.319+h),r,r,c,w,0,TAU,48)
  }
  for(let j=0;j<12;j++){
   let leaf=(u,v)=>face(j/12+(u-.5)*.061*sin(v*PI)**.622+.029*v,.713+v*.999,.063)
   relief(b,leaf,6,8,j%2?teal:ox,skin.cloth)
   chain(b,Array.from({length:8},(_,i)=>leaf(.5,i/7)),hide,.023,4)
  }
  relief(b,(u,v)=>face(u,.47*v,.054),24,3,ox,skin.wood)
  for(let j=0;j<6;j++)jewel(b,...face(j/6,.276,.094),.083,.084,.041,gold,7,4)
 }
}
function beater(b){
 beam(b,[0,-.296,0],[0,2.67,0],.102,wood,.168,9,skin.wood)
 for(let h of [.581,1.676,1.904,2.06])b.pole(0,0,h,.116,.191,gold,.189,8)
 jewel(b,0,2.637,0,.392,.433,.398,red,12,8,skin.cloth)
 b.pole(0,0,2.539,.198,.399,gold,.401,12)
 for(let k of both){
  let cloth=(t,u)=>[k*t*(1.36-.719*t),2.523-1.361*t,.316*sin(PI*t)+.26*(u-.5)]
  relief(b,cloth,9,2,scarlet,skin.cloth)
 }
}
function signalStand(b){
 b.clad(skin.brick,0,-12,0,7.741,12.427,4.128,rock)
 b.clad(skin.wall,0,.337,0,7.871,.363,4.431,stoneLip)
 for(let k of both){
  for(let j of both){
   post(b,k*3.145,j*1.42,.561,8.25,.311,red)
   beam(b,[k*3.145,.861,j*1.412],[k*1.793,2.2,j*1.153],.143,wood,.156,7)
  }
  beam(b,[k*3.117,4.362,-1.523],[k*3.117,4.362,1.621],.187,ebony,.184,8)
  b.lantern(3.199*k,6.298,2.046,lantern,1.152)
 }
 b.clad(skin.wood,0,1.324,0,6.493,.228,2.616,wood)
 b.clad(skin.lintel,0,7.791,0,7.886,.681,3.89,teal)
 b.clad(skin.wood,0,1.184,1.673,.512,.256,2.229,wood)
 tileLayer(b,0,8.322,0,9.122,5.927,2.281,roof,.373)
}
function tympanum(b,d){
 const span=d.route?6.47:11.225,h=10.696
 for(let k of both){
  let x=k*span
  b.clad(skin.brick,x,-9,0,2.726,9.589,4.237,rock)
  b.clad(skin.wall,x,.499,0,2.761,.296,4.442,stoneLip)
  for(let j of both){
   let z=j*1.677
   post(b,x,z,.726,h,.573,red)
   beam(b,[x,h-3.618,z],[x-k*2.813,h-.881,z],.267,teal,.357,9,skin.wood)
   beam(b,[x,h-3.167,z],[x-k*2.768,h-.681,z],.114,gold,.137,7)
  }
  for(let j of [-1,0,1]){
   b.lantern(x-k*.863,4.983+1.154*j,2.216,lantern,1.18)
  }
  b.clad(skin.wood,x-k*.837,6.687,2.119,2.223,.182,.562,wood)
  for(let j of both)post(b,k*4.159,j*1.148,h+.228,h+6.597,.252,teal,1)
 }
 for(let j of both){
  b.clad(skin.wood,0,h-1.133,j*1.7,span*2+2.118,.674,.692,wood)
  b.clad(skin.lintel,0,h-.487,j*1.819,span*2+2.31,.883,.706,teal)
  b.prism(0,h-.414,j*2.189,span*2+2.531,.109,.127,rim)
 }
 b.clad(skin.wood,0,h-.51,0,span*2+2.76,.789,4.151,red)
 b.clad(skin.brick,0,h+.261,0,9.698,.478,4.119,ebony)
 tileLayer(b,0,h+6.43,0,14.678,8.211,3.623,roof,.43)
 for(let k of both){
  let w=span-3.964
  b.roof(k*(4.691+w*.5),h+.369,0,w+2.644,6.728,1.576,teal,wood,true,.631)
  for(let j of both)b.lantern(4.097*k,h+4.216,j*1.967,red,1.464)
  b.clad(skin.lattice,k*4.311,h+.732,0,.213,5.426,2.915,teal)
 }
 caisson(b,h-.751,2.876,teal,10)
}


function tie(dt,dt1=.697){
 return dt>=0&&dt<dt1?sin(PI*sqrt(dt/dt1))**1.491:0
}
function yard(o,d,instrument,stand,mallet){
 const t=o.t,k=d.id?-1:1
 const gate=t.sample(d.gate,0,0,{},d.route)
 const p=t.sample(d.gate,k*(gate.width+5.743),-.111,{},d.route)
 const yaw=-p.heading-.29*k
 o.at(stand,p,yaw)
 o.at(instrument,local(p,0,4.364,0),yaw)
 const q=new T.Object3D()
 q.rotation.y=yaw;q.position.copy(p);q.updateMatrix()
 const pivot=new T.Vector3(0,1.786,2.159).applyMatrix4(q.matrix)
 const hit=articulate(o,mallet,pivot,yaw)
 const b=t.sample(d.face,0,0,{},d.route)
 o.at(buildPart(o,'drumHouse'+d.id,b=>tympanum(b,d)),b,-b.heading)
 o.at(instrument,local(b,0,14.176,0),-b.heading,1.12)
 t.shelters.push({s:d.face,back:2.613,front:2.621,h:8.11,route:d.route})
 for(let x of both){
  o.lights.push(local(b,x*(d.id?5.62:10.414),4.78,2.124))
  o.lights.push(local(p,x*3.228,6.14,2.118))
 }
 return {p,b,hit,pivot,turn:yaw,high:local(b,0,14.176,1.741)}
}
function land(o,d){
 let t=o.t,n=96,m=21,R=rng(10244)
 let g=new T.BufferGeometry(),pos=[],uv=[],ix=[]
 const dx=d.r,dz=dx*2.396
 const scale=t.forks[d.route-1]?.scale||1
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  let angle=i*TAU/n,u=j/m,x=cos(angle)*u,z=sin(angle)*u
  let p=t.sample(d.face+z*dz/scale,d.x+dx*x,.042,{},d.route)
  pos.push(p.x,p.y,p.z)
  uv.push(.5+.5*x,.5+.5*z)
  if(i&&j){
   let a=j*(n+1)+i,l=a-n-1
   ix.push(l-1,a-1,l,a-1,l,a)
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix)
 const c=canvas(768)
 c.translate(384,384)
 let disk=(x,z,r,f,w=0)=>{
  c.beginPath();c.arc(x,z,r,0,TAU)
  if(w){c.strokeStyle=f;c.lineWidth=w;c.stroke()}else{c.fillStyle=f;c.fill()}
 }
 disk(0,0,384,'#46232a')
 disk(0,0,365,'#d07738')
 disk(0,0,327,'#ab3828')
 disk(0,0,317,'#deae60')
 disk(0,0,282,'#712421')
 for(let j=0;j<32;j++){
  disk(348,0,11,j%2?gold:sun)
  disk(346,1,6,wood)
  c.rotate(TAU/32)
 }
 for(let j=0;j<12;j++){
  c.beginPath()
  c.moveTo(85,0);c.bezierCurveTo(115,78,195,-17,272,49)
  c.bezierCurveTo(231,-38,171,-81,85,0)
  c.fillStyle=j%2?'#ec9239':'#fbcc72';c.fill()
  c.strokeStyle='#ffd682';c.lineWidth=5;c.stroke()
  disk(226,11,13,'#c54a29')
  c.rotate(TAU/12)
 }
 disk(0,0,91,'#56211d')
 disk(0,0,81,'#e19338')
 disk(0,0,51,'#f9d690')
 c.globalCompositeOperation='source-atop'
 for(let j=0;j<6431;j++){
  let x=R()*768-384,z=R()*768-384
  c.fillStyle=R()<.6?'#5d241329':'#ffc69043';c.fillRect(x,z,2+R()**3*24,.48+R()*2)
 }
 const mat=basic('#fff',{map:texture(c.canvas),side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-3})
 let boost={value:0},pulse={value:0},beat={value:0}
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,{boost,pulse,beat})
  sh.fragmentShader='uniform float boost,pulse,beat;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float a=length(vMapUv-vec2(.5))*2.;
   float stepper=cos(a*19.3+beat*7.9);
   vec3 col=diffuseColor.rgb;
   float light=dot(col,vec3(.38,.57,.05));
   vec3 cold=mix(col,vec3(.284,.402,.353)*light,.836);
   vec3 warm=col*(1.703+stepper*.532)+vec3(.341,.182,.026);
   diffuseColor.rgb=mix(cold,warm,boost)+pulse*vec3(1.13,.613,.176);
  `)
 }
 mat.customProgramCacheKey=()=>'echo_skin'
 let diskMesh=new T.Mesh(g,o.light.receive(mat,'street'))
 o.scene.add(diskMesh)
 return (t,p,intensity)=>{
  beat.value=t;pulse.value=p;boost.value=intensity
 }
}

function strike(o,d,place,trail){
 const {p,b,high,turn,hit}=place[d.id]
 const change=land(o,d),t=o.t,scale=d.id?t.forks[3].scale:1
 const start=local(p,0,4.364,1.873)
 const origin=t.sample(d.face,d.x,.131,{},d.route)
 let mem={}
 let dpt=(x,h,z)=>t.sample(d.face+z/scale,d.x+x,h,mem,d.route)
 return (r,lap)=>{
  let age=888,flourish=888
  let warm=0
  if(r.drums)for(let lane of r.drums)for(let msg of lane){
   if(msg.lap!==lap)continue
   if(msg.from===d.id)age=min(age,r.t-msg.at)
   if(msg.to!==d.id)continue
   if(msg.result!=null)flourish=min(flourish,r.t-msg.result)
   let elapsed=r.t-msg.ready
   let charge=smooth(elapsed,-.151,0)
   if(elapsed<-.153){
    // The stroke travels in three lines over the adjoining roofs.
    let other=place[msg.from],from=local(other.p,0,4.39,1.882)
    let progress=clamp((r.t-msg.at)/(msg.ready-msg.at-.151))
    let at=(u,l)=>{
     let d=max(0,progress-.483*u)
     let h=sin(PI*d)
     return {x:mix(from.x,high.x,d)+l*1.368*h*other.p.right,
       z:mix(from.z,high.z,d)+l*1.368*h*other.p.sin,
       y:mix(from.y,high.y,d)+27.12*h+1.853*l*sin(d*TAU*3)}
    }
    for(let j of [-1,0,1])trail.brush(v=>at(v,j),p.right,p.sin,j?0:2,j?.177:.411,.85,13.46*progress+j,.729)
   }else if(elapsed<.22){
    let progress=clamp((elapsed+.153)/.247)
    for(let k of both){
     for(let l=0;l<3;l++){
      const at=u=>{
       let f=clamp(progress-.671*u)
       let h=sin(PI*f),x=mix(high.x,origin.x,f)+k*h*(2.214+.517*l)*b.right
       let y=mix(high.y,origin.y,f)+.184*l*h
       let z=mix(high.z,origin.z,f)+k*h*(2.214+.517*l)*b.sin
       return {x,y,z}
      }
      trail.brush(at,b.right,b.sin,l===0?2:0,.241-l*.063,.871*(1-smooth(elapsed,.09,.219)),l+progress*3.72,.53)
     }
    }
   }
   if(msg.result==null&&r.t<msg.until)warm=max(warm,charge)
  }
  const punch=tie(age,.187),resonance=tie(flourish,.688)
  hit(place[d.id].pivot,turn,1,0,.431-.513*punch+tie(age-.149,.441)*.103)
  change(r.t*1.227,resonance,warm)
  if(age<.553){
   for(let k of both){
    let radius=2.351+age*3.972
    trail.brush(u=>local(p,k*radius*sin(PI*u),4.364+radius*cos(PI*u),1.866+1.041*age),p.right,p.sin,2,.129,(1-age/.553)*.78,.316*k,.811)
   }
  }
  if(!(warm>.01||resonance>.01))return
  for(let j=0;j<3;j++){
   let radius=1+.117*j+.038*sin(r.t*8.74+j)+resonance*1.237
   for(let k of both){
    let curve=u=>{
     let a=(.5*(k+1)+u)*PI+.434*r.t
     return dpt(d.r*radius*cos(a),.102+resonance*(.811+.276*j),d.r*2.438*radius*sin(a))
    }
    trail.brush(curve,b.right,b.sin,j?0:2,j?.087:.14,max(warm,resonance)*.72,r.t*12.61+j,.554)
   }
  }
  if(warm){
   for(let k of both)for(let j=0;j<6;j++){
    let a=(j+.71)/6
    trail.brush(u=>{
     const gap=clamp(u+a*.463,0,1.28)
     return dpt(k*(d.r-.177+gap*.647+.181*cos(j)),.079+.086*sin(u*PI),-1.47-30.18*gap)
    },b.right,b.sin,j%3===1?2:0,.051,j===0?.712:.222,r.t*11+j,.111)
   }
  }
  if(resonance)for(let j=0;j<18;j++){
   const ray=j*2.417,force=flourish*13.669
   trail.brush(u=>{
    let r0=1+max(0,force-3.411*u)
    return dpt(r0*cos(ray)*.643,.173+sin(flourish*PI/.711)*(.217+.068*j),-d.r+.737*force+r0*sin(ray)*1.277)
   },b.right,b.sin,j%2?2:0,.093,.87*resonance,r.t*5.73+j,.913)
  }
 }
}
export function drumRace(o){
 if(o.t.id!==1)return
 const instrument=buildPart(o,'drumSound',shell)
 const pavilion=buildPart(o,'drumRoof',signalStand)
 const mallet=buildPart(o,'redBeater',beater)
 let place=echoes.map(d=>yard(o,d,instrument,pavilion,mallet))
 let trail=filament(o,157),parts=echoes.map(d=>strike(o,d,place,trail))
 let c=o.t.sample(6160,31)
 return (r,eye)=>{
  if(!r)return
  if((eye.x-c.x)**2+(eye.z-c.z)**2<396**2){
   let lap=Math.floor(r.me.s/o.t.L)
   for(let animate of parts)animate(r,lap)
  }
  trail.end()
 }
}
