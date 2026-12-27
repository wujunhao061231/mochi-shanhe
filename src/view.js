import {LENS as L} from './handling.js'
import {chaseCamera} from './chase.js'
import {swiftTrail} from './swiftTrail.js'
import {isFull} from './nitro.js'
import {drinkBrush} from './pickup/absorb.js'
import {paint} from './contest/paint.js'
import {castInk} from './atelier/shade.js'
import {holdFeathers} from './airFeather.js'
import {approachScale} from './pickup/closeup.js'
import {mountCharms} from './pickup/scene.js'
import {driver} from './cabin/index.js'
import {breathe} from './atelier/life.js'
import {weather} from './weather.js'
import {mistLevel} from './fallShade.js'
import {coverAt} from './shelter.js'
import {jadeDrop,jadeHoop,inkPuddle} from './talisman.js'
import {echo} from './echo.js'
import {matrix,sealNames} from './seals.js'
import {inscriptions} from './inscriptions.js'
import {feedback} from './cameraMotion.js'
import {inkWake,exhaustMaterial,guardSurface} from './traces.js'
import {sunlight} from './sun.js'
import * as T from 'three'
import {PI,TAU,blobTexture,basic,mesh,canvas,texture,V,disposeGroup,color} from './util.js'
import {CARS,firing,clamp,mix,smooth,mod,damp} from './data.js'
import {landscape} from './scenery.js'
import {palettes} from './palette.js'
import {sceneLight} from './finish.js'
import {baked} from './bake.js'
import {makeCar} from './car.js'
import {angleDelta} from './track.js'

function makePickups(scene,map){
 const plume=holdFeathers(scene,map)
 let halo=blobTexture(false),drop=jadeDrop(),hoop=jadeHoop()
 const vermilion=jadeHoop(true),circle=vermilion.geometry,earth=new T.PlaneGeometry(2.42,2.42),dot=drop.body
 let edge=hoop.material,core=drop.material,seal=vermilion.material
 const pad=inkPuddle(false),mark=inkPuddle(true)
 const glow=(col,alpha=.83)=>new T.SpriteMaterial({color:col,map:halo,transparent:true,opacity:alpha,depthWrite:false,blending:T.AdditiveBlending})
 const aqua=glow('#b4ffe0',.123),amber=glow('#ffb657',.171)
 let list=[]
 const blocks=new T.BoxGeometry(1.913,1.913,.193)
 let trim=basic('#8f2413')
 const stamps=sealNames[map.id].map((n,i)=>basic('#fff',{map:texture(matrix(n,i%2===1,true)),side:T.DoubleSide,alphaTest:.07}))
 for(let i=0;i<map.items.length;i++){
  let it=map.items[i]
  if(it.kind==='pad'||it.kind==='plume')continue
  let p=map.sample(it.s,it.x,0,{},it.route),gold=it.kind==='seal'
  let a=new T.Group();scene.add(a)
  a.position.set(p.x,p.y+.02,p.z)
  a.rotation.order='YXZ';a.rotation.y=-p.heading;a.rotation.x=p.pitch;a.rotation.z=p.bank
  let base=mesh(a,earth,gold?mark:pad,0,.041,0);base.rotation.x=-PI/2
  let group=new T.Group();a.add(group)
  let ring=mesh(group,gold?circle:hoop.geometry,gold?seal:edge)
  if(gold){
   ring.scale.setScalar(2.097)
   let sq=stamps[it.which];mesh(group,blocks,[trim,trim,trim,trim,sq,sq])
   base.scale.setScalar(1.55)
  }else{
   mesh(group,dot,core)
  }
  let sprite=new T.Sprite(gold?amber:aqua);sprite.scale.setScalar(gold?4.87:3.18);sprite.position.z=-.142;group.add(sprite)
  list.push({i,a,group,s:it.s,gold,which:it.which,ring})
 }

 return (r,t,eye,behind=false)=>{
  plume?.(r,t,eye,behind)
  let D=r.me.s;drop.material.uniforms.cycle.value=t
  for(let q of list){
   let delta=mod(q.s-D+184,map.L)-184
   q.a.visible=delta<184&&(behind||delta>-1.28)&&!r.collection.has(q.i)&&!(q.gold&&r.stats.seals.includes(q.which))
   if(!q.a.visible)continue
   if(map.chart&&(map.id===11&&q.s>8694&&q.s<9193||map.id===10&&map.items[q.i].route===6||map.id===0&&q.s>7441&&q.s<7963||map.id===4&&q.s>4879&&q.s<5356)){
    const drop=map.items[q.i],p=map.sample(q.s,drop.x,0,{},drop.route||0)
    q.a.position.y=p.y+.02;q.a.rotation.x=p.pitch;q.a.rotation.z=p.bank
   }
   let k=approachScale(q.a.position,eye,q.gold)
   q.group.visible=k>.003
   q.group.scale.setScalar(k)
   q.group.position.y=.042+((q.gold?1.808:1.046)+Math.sin(q.s+t*3.33)*.169)*k
   q.group.rotation.y=.456*Math.sin(t*2.3+q.i*.63)
   if(!q.gold)q.group.children[1].rotation.y=.183*Math.sin(t*2.272+q.i)
   q.ring.rotation.z=q.gold?t*.213:Math.sin(t*1.07+q.i*.291)*.19-.086
  }
 }
}
// Read the static silhouette just once. A tall floating part near the
// spine should not hide the next gate. Do not track the live deformation
// here, or the camera will bob in time with every drum stroke.
function eyeLift(car){
 const {pen,sz,sx}=car.userData
 const p=pen.geometry.attributes.position.array
 let rise=0
 for(let j=0;j<p.length;j+=3){
  const excess=p[j+1]-1.528-.149*p[j+2]*sz
  if(excess>0)rise=Math.max(rise,excess*(1-smooth(Math.abs(p[j]*sx),.277,.728)))
 }
 return Math.min(.528,rise*1.438)
}
function carView(scene,a,light,blob){
 let obj=new T.Group()
 let auto=makeCar(a.id,a.bot||a.isGhost,true)
 let {wheels,tail,chassis,body}=auto.userData
 let tint={value:V(1,1,1)}
 auto.traverse(o=>{if(o.material?.uniforms?.sceneLight)o.material.uniforms.sceneLight=tint})
 obj.add(auto);scene.add(obj)
 let fade=!!a.isGhost
 const echoFrame=fade?echo(auto):null
 let s=mesh(scene,new T.PlaneGeometry(4.246,7.011),basic(0x111720,{map:blob,opacity:.93,depthWrite:false,transparent:true}))
 s.geometry.rotateX(-PI/2)
 let skid=mesh(scene,new T.PlaneGeometry(3.98,6.426),basic(0x000000,{map:blob,opacity:.99,depthWrite:false,transparent:true}))
 skid.geometry.rotateX(-PI/2)
 const glaze=auto.userData.waterwheel
 let contacts
 if(glaze&&!fade){
  let geometry=new T.PlaneGeometry(.794,.763)
  geometry.rotateX(-PI/2)
  contacts=new T.InstancedMesh(geometry,basic(0x101a24,{map:blob,opacity:.966,depthWrite:false,transparent:true}),4)
  const tr=new T.Matrix4()
  wheels.forEach((w,i)=>contacts.setMatrixAt(i,tr.makeTranslation(w.position.x,-.012,w.position.z)))
  s.add(contacts)
  s.scale.set(.92,1,.988)
 }
 let lamps=[],jets=[],exhaust=exhaustMaterial(a.id)
 if(!auto.userData.noLamps)for(let side of [-1,1]){
  let lamp=new T.Sprite(new T.SpriteMaterial({color:'#ff2613',opacity:.32,transparent:true,map:light,depthWrite:false,blending:T.AdditiveBlending}))
  let [lx,ly,lz]=auto.userData.lamps||[.68,.638,2.389]
  lamp.position.set(lx*side*chassis.scale.x,ly,lz*chassis.scale.z);lamp.scale.set(1.321,.444,1);auto.add(lamp);lamps.push(lamp)
 }
 for(let [x,y,z] of auto.userData.exhausts){
  let jet=new T.Group();auto.add(jet)
  jet.position.set(x*chassis.scale.x,y,z*chassis.scale.z)
  let geo=new T.CylinderGeometry(.014,.119,1.65,10,12,true)
  geo.rotateX(PI/2);geo.translate(0,0,.78)
  mesh(jet,geo,exhaust)
  let globe=new T.Sprite(new T.SpriteMaterial({color:CARS[a.id].fx,map:light,opacity:.95,blending:T.AdditiveBlending,transparent:true,depthWrite:false}))
  globe.scale.set(.821,.61,1);globe.position.z=.153;jet.add(globe)
  jets.push(jet)
 }
 let shield=guardSurface(a.id);auto.add(shield)
 return {obj,auto,wheels,jets,hideShadow:__DEV__?()=>{s.visible=skid.visible=false}:undefined,update(a,track,time,player,dt,fx,rear=false){
  let dis=mod(a.s-player.s+track.L*.5,track.L)-track.L*.5
  let gap=fade&&a.route===player.route?Math.hypot(dis,1.53*(a.x-player.x)):100
  let hide=a.out||dis<(rear?-134:-26)||dis>203||fade&&(a.done||gap<2.55)
  if(fade)echoFrame(time,smooth(gap,2.55,6.5)*(1-smooth(dis,144,203)))
  obj.visible=s.visible=skid.visible=!hide
  if(hide)return
  const under=coverAt(track,a.s,a.route,a.x)
  tint.value.copy(sceneLight.value).multiplyScalar(1-under*.302)
  if(under){let lamp=under*(.5+.5*Math.cos(a.s*.476));tint.value.x+=lamp*.21;tint.value.y+=lamp*.094;tint.value.z+=under*.063}
  let p=track.sample(a.s,a.x,0,{},a.route),h=p.heading
  if(p.gap&&!a.folio||a.scatter)s.visible=skid.visible=false
  obj.position.set(p.x,p.y+.03+a.h,p.z)
  // Fit all four wheels to the tangent plane. The road's bank field is
  // a rise/run slope. Far from the middle of the big dune, bank twist
  // also changes the grade under the longitudinal axis of the car.
  let angle=p.bank,grade=p.pitch,face=(track.id===2||track.id===7&&p.lip>0)&&!a.route&&Math.abs(angle)>.119
  if(face){
   let slope=(Math.tan(grade)+p.twist*a.x)/(1-p.curve*a.x)
   grade=Math.atan(slope)
   angle=Math.atan(p.bank*Math.cos(grade))
  }
  if(track.id===7&&a.jump===12&&a.roadArt?.bow){
   const from=a.roadArt.bow.bank
   angle=mix(angle,from*(1-smooth(a.air,.03,.786)),smooth(a.h,.01,1.373))
  }
  obj.rotation.set(grade,-h,angle,'YXZ')
  auto.position.y=0
  const bodyYaw=a.yaw+(a.freeDrive?a.visualYaw:0)
  auto.rotation.set(a.pitch,-bodyYaw-(a.rollAir||0),a.freeDrive?a.visualRoll:0,'YXZ')
  auto.userData.placeWheels(a)
  const riser=!a.air&&(a.rampHeight>0||!!a.folio)
  s.position.copy(obj.position);s.position.y+=.055-(riser?0:a.h)
  if(face){s.rotation.copy(obj.rotation);s.rotateY(-bodyYaw)}
  else s.rotation.set(p.pitch+(riser?a.pitch:0),-h-bodyYaw,p.bank+(a.camber||0),'YXZ')
  skid.position.copy(s.position);skid.rotation.copy(s.rotation);skid.position.x+=(track.id===1?.48:-.45);skid.position.z+=.17
  s.material.opacity=(fade?.15:.86)/(1+(riser?0:a.h*.37));skid.material.opacity=fade?0:.99/(1+(riser?0:a.h*1.08))
  if(contacts){
   let air=(riser?0:a.h)
   s.material.opacity*=.845
   skid.material.opacity*=.734
   contacts.visible=air<.53
   contacts.material.opacity=.98/(1+air*12)
  }
  if(!fade){
   let progress=a.scatter?1-Math.abs(a.scatter-.254)/.262:0
   let split=smooth(progress,0,1)
   for(let q of auto.userData.prints||[])q.visible=split<.31&&!(a.veil>.1)
   tail.uniforms.mist.value=Math.max(smooth(a.veil||0,0,.313),mistLevel(track,a)*.41)
   tail.uniforms.binding.value.set(a.fray||0,fx?split:split>.68?1:0,smooth(a.rebound||0,.61,1.15))
   if(split>.12||a.veil>.22)for(let lamp of lamps)lamp.visible=false
   else for(let lamp of lamps)lamp.visible=true
   tail.uniforms.shine.value=a.brake?3:1.36
   let u=auto.userData.pen.material.uniforms
   if(u.inkLight)u.inkLight.value.copy(tint.value)
   u.clock.value=time;u.wind.value=a.slipAngle
   u.sweep.value=smooth(a.v,17,97)*.641+.311*a.drift+(firing(a)?.67:0)
   breathe(auto,time,dt,a,0,fx)
  }
  for(let lamp of lamps)lamp.material.opacity=fade?0:a.brake?.94:a.drift*.35+.33
  let guard=shield.material.uniforms
  const now=a.shield||0
  guard.pulse.value=now>guard.life.value+.061?1:Math.max(0,guard.pulse.value-3.193*dt)
  guard.life.value=now;guard.time.value=time
  shield.visible=now>.01
  exhaust.uniforms.age.value=time;exhaust.uniforms.heat.value=a.boost?1.091:.818
  for(let jet of jets){
   jet.visible=firing(a)
   jet.scale.z=(a.boost?1.046:.723)*(1+.148*Math.sin(time*63))
  }
 }}
}
// Frame high landmarks with a small lens shift. Weight it by local
// curvature and sideslip so the road always wins in a sharp bend.
function vistaAt(me,head,high,hood,length){
 let s=mod(me.s,length)
 const near=(a,b,c,d)=>smooth(s,a,b)*(1-smooth(s,c,d))
 const w=me.route===6?near(4640,4728,5055,5130)*.954:me.route===1?near(2090,2175,2218,2308)*.93:me.route?0:
  Math.max(near(1520,1678,1773,1868),near(2067,2114,2173,2279),.767*near(6665,6747,6819,6869),.674*near(8408,8511,8611,8698))
 return w*(1-.57*smooth(Math.abs(head.curve),.006,.017))*(1-.47*smooth(Math.abs(me.slipAngle),.17,.64))*(high?.631:1)
}
// 跟车镜头读世界中的行进方向。用最短角插值跨越 ±π，不把路面切线当作目标。
// 停车和倒车朝向车头，手动后视与驾驶舱直接看车头轴，不让第三人称的惯性带入座舱。
export function raceView(renderer,r,prefs){
 let scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.15,490)
 let t=r.map,P=palettes[t.id]
 let sun=sunlight(t.id)
 let world=landscape(scene,t.chart||t,sun),items=makePickups(scene,t),light=blobTexture(false),blob=blobTexture()
 let actors=r.actors.map(a=>carView(scene,a,light,blob)),ghost=r.ghost?carView(scene,r.ghost,light,blob):null
 for(let i=0;i<actors.length;i++)castInk(actors[i].auto,sun,i!==0)
 const swifts=swiftTrail(scene,r)
 const goals=inscriptions(scene,r),seasons=weather(scene,t),charms=mountCharms(scene,r)
 const spells=paint(scene,r),absorb=drinkBrush(scene,r)
 spells.pen.rigs=actors.map(car=>car.auto.userData.body)
 const crown=eyeLift(actors[0].auto)
 const wake=inkWake(scene,r,renderer,actors), motion=feedback(r,prefs)
 // Allocate the mirror, stamp atlas and instruments when the driver
 // first enters the seat. Chase-only events do not need those textures.
 let seat=prefs.camera===3?driver(r,prefs):null
 const getSeat=()=>seat||(seat=driver(r,prefs))
 const target=V(),follow=chaseCamera()
 let lastTime=-1,wasSeat=true
 let whoosh=0,actSpeed=0,arcView=0,slipPan=0,fold=0
 function resize(w,h){camera.aspect=w/h;camera.updateProjectionMatrix()}
 function render(now,dt,ctx,events=[],style=prefs.camera){
  let me=r.me
  baked.value=0;sceneLight.value.set(...P.exposure)
  let high=style===1,cabin=style===3&&!r.reverse,hood=style===2||style===3,portrait=camera.aspect<1
  let speed=clamp(me.v/88),fast=firing(me)
  // 317 至 435 km/h 留一段渐进的视野变化。只扩视野和跟车距离，不放大颠簸。
  const pace=speed+(prefs.fx?smooth(me.v,88,121)*(hood?.14:.30):0)
  actSpeed=damp(actSpeed,pace,4,dt);whoosh=damp(whoosh,fast?1:0,1/L.jetTime,dt)
  const load=me.drift*smooth(Math.abs(me.slipAngle),.179,.659)*smooth(me.v,11,38)
  arcView=damp(arcView,load,1/(arcView>load?L.slideOut:L.slideIn),dt)
  if(r.phase==='count'){whoosh=arcView=0;actSpeed=pace}
  let intro=hood?0:smooth(r.count,1.44,3.35)
  let dst=(hood?(r.reverse?-1.37:cabin?-.227:-1.07):high?10.52:7.27)+(hood?0:actSpeed*.736+whoosh*.536+(portrait?2.46:0))
  let dy=hood?(cabin?1.129:1.23):high?4.31:2.715
  if(!hood&&!high)dy+=crown+L.followLift
  const ahead=(s,x=0)=>t.sample(s,x,0,{},me.route)
  const free=!r.p.legacy
  const head=ahead(me.s,me.x)
  const seat=r.reverse||style>=2
  const reset=wasSeat||r.phase==='count'||r.t<lastTime||r.t-lastTime>.42||me.scatter||events.some(e=>e.type==='reset'||e.type==='reform')
  const chase=free&&!seat?follow(me,head.heading,dt,reset):null
  lastTime=r.t;wasSeat=seat
  const yaw=free?(seat?head.heading+me.yaw+(r.reverse?PI:0):chase.yaw):r.reverse?head.heading+PI:
   head.heading+angleDelta(ahead(me.s+Math.max(7.6,me.v*.211)).heading,head.heading)*(cabin?.204:.29)
  const h=yaw+intro*.635
  let rise=me.h+(hood?.12:0)
  // 车转向后，镜头前方可以是里程减小的方向。按当前视线投影纵坡和横坡，
  // 保持过顶、落地与跨路时的高度修正，避免掉头后把后坡看作前坡。
  const along=free?Math.cos(yaw-head.heading):r.reverse?-1:1
  const across=free?Math.sin(yaw-head.heading):0
  const slope=along*Math.tan(head.pitch)+across*head.bank
  const far=ahead(me.s+along*Math.max(18,me.v*.61)/head.scale,me.x)
  const reveal=clamp((head.pitch-far.pitch)*along,0,.29)
  const hill=clamp(.98*head.pitch+.21*far.pitch,-.25,.25)*along
  const forward=free?smooth(along,-.12,.51):+!r.reverse
  if(!hood)dy+=reveal*(high?3.73:2.87)-hill*(high?1.276:.991)
  const seatOffset=cabin?.133:0
  // An early, smooth crane up reveals the top of the higher landing
  // in the latter half of the flight, while the seat keeps its eye line.
  let lift=0
  if(!hood&&forward&&t.id===7&&!me.route){
   let station=mod(me.s,t.L)
   lift=forward*smooth(station,6749,6848)*(1-smooth(station,6871,6951))
   dy+=lift*(high?.735:1.617)*(.742+.258*smooth(me.h,.08,2))
   dst+=lift*(high?.273:.784)
  }
  if(!hood&&forward&&t.id===3&&me.route===2){
   const span=t.forks[1].feature,s=mod(me.s,t.L)
   lift=forward*smooth(s,span.s-91,span.s+3)*(1-smooth(s,span.e-13,span.e+55))
   dy+=lift*(high?1.411:2.217)
   dst+=lift*(high?.674:1.604)
  }
  // 回龙索道的下层在车头下方近二十米。只看缺口的纵向里程，普通转向不改变镜头。
  // 画桥填平缺口时随路俯视，保留车身和桥板的关系。
  let precipice=0
  if(t.id===11&&forward&&me.route===6){
   const jump=t.forks[5].feature
   const d=(mod(me.s,t.L)-jump.s)*jump.scale
   const bow=smooth(d,-57,12)*(1-smooth(d,47,111))
   precipice=forward*bow
   if(!hood){
    dy+=precipice*(high?1.771:2.049)
    dst+=precipice*(high?1.066:.517)
   }
  }
  let lowArch=t.id===3&&!me.route&&forward?forward*smooth(mod(me.s,t.L),2199,2295)*(1-smooth(mod(me.s,t.L),2334,2381)):0
  let pad=hood?0:Math.sin(me.s*.87)*.008*speed
  let camPitch=hood?me.pitch*.52+clamp(far.pitch-head.pitch,-.18,.18)*.217:.049*me.pitch
  // 横着贴边掉头时，后置相机会穿过护栏或街边的门柱。沿相机臂回收，
  // 同时升高取景点，保持车身可读。车辆本身不受影响。
  if(free&&!hood&&!intro){
   const room=across>0?head.left+me.x:head.rightEdge-me.x
   const reach=Math.max(1.74,(room-.65)/Math.max(.001,Math.abs(across)))
   const minFold=clamp(1-reach/dst)
   if(events.some(e=>e.type==='reset'||e.type==='reform'))fold=minFold
   else fold=Math.max(minFold,damp(fold,minFold,10,dt))
   dy+=fold*(high?3.73:4.56)
  }else fold=0
  let z=dst*(1-fold)+intro*2.44
  let dx=Math.sin(h),dz=Math.cos(h)
  let suspended=smooth(me.air,0,.168)*smooth(me.h,0,2)
  const near=free?ahead(me.s-along*z/head.scale,me.x-across*z):ahead(me.s-dst,me.x)
  const baseHeight=mix(head.y-(free?slope:head.pitch*along)*z,near.y,r.reverse?0:.44*(1-suspended))
  camera.position.set(head.x-dx*z-(free?dz:head.right)*seatOffset,baseHeight+dy+intro*1.23+rise+pad,head.z+dz*z-(free?dx:head.sin)*seatOffset)
  if(hood){
   slipPan=0
   camera.position.y+=me.pitch*(cabin?.23:1)+(me.heave||0)*.44
   const grade=free?slope+me.pitch*.52*(r.reverse?-1:1)+clamp(far.pitch-head.pitch,-.18,.18)*.217*along:along*(head.pitch+camPitch)
   let aim=grade+(cabin?.22*me.lean:0)-(cabin?.07:.094)-precipice*(cabin?.219:.148)
   target.set(camera.position.x+dx*16,camera.position.y+16*aim,camera.position.z-dz*16)
  }else{
   // Aim ahead of the vehicle while holding a stable horizon over banked turns.
   let d=(high?6.81:4.519)*(1-fold)**2.46
   const look=ahead(me.s+along*d/(free?head.scale:1),me.x+across*d)
   const pitchLine=head.y+slope*d
   let skyHeight=mix(look.y,pitchLine,suspended)+.88+me.h-.81*suspended+Math.sin(me.pitch)*.48
   target.set(head.x+Math.sin(yaw)*d,skyHeight,head.z-Math.cos(yaw)*d)
   target.y+=(high?0:crown*.25)+intro*.56-hill*2.39+reveal*.76-1.13*precipice
   // 仅侧滑有少量横移迟跟，普通转向不叠加横摆和侧倾。越界、复位和倒看时停用。
   const wake=me.driftTime&&!me.hit&&!me.rubbing&&!me.lineBrake&&!me.air&&!r.reverse
   const lag=wake?L.slideGap*Math.tanh(me.vx/L.slideSpeed)*(high?1.224:1)*me.drift:0
   slipPan=free?(chase?.pan||0):damp(slipPan,lag,1/(wake?L.followIn:L.followOut),dt)
   if(r.phase==='count'||r.reverse||me.scatter||events.some(e=>e.type==='reset')||prefs.shake===0)slipPan=0
   if(Math.abs(slipPan)>.0001){
    const room=slipPan*along>0?near.left+me.x:near.rightEdge-me.x
    const lag=slipPan*smooth(room,.36,2.1)*(1-fold)
    const x=lag*(free?dz:head.right),z=lag*(free?dx:head.sin)
    camera.position.x-=x;camera.position.z-=z
    target.x-=x;target.z-=z
   }
  }
  camera.fov=fold*(high?12:10)+(hood?(cabin?65.5:69):high?57:51.7)+actSpeed*L.speedFov+whoosh*(prefs.fx?L.jetFov:2.3)+suspended*3.1+(portrait?10:0)
  // 漂移略微放宽视角，普通转向没有额外的视角变化。
  if(prefs.fx&&prefs.shake!==0&&!hood)camera.fov+=arcView*L.slideFov
  const vista=t.id===7&&forward?forward*vistaAt(me,head,high,hood,t.L):0
  const gateside=t.id===7&&forward&&!me.route?mod(me.s,t.L):0
  const gallery=gateside?forward*(smooth(gateside,8763,8851)*(1-smooth(gateside,8902,8996))+
   .783*smooth(gateside,9004,9067)*(1-smooth(gateside,9143,9219)))*(high?.72:1)*(1-.612*smooth(Math.abs(me.slipAngle),.13,.54)):0
  if(me.boost&&isFull(me)&&prefs.fx&&prefs.shake!==0){
   const sec=me.surgeSpan-me.surge,fade=L.fullAttack+L.fullHold
   camera.fov+=L.fullFov*(hood?L.cabinScale:1)*smooth(sec,0,L.fullAttack)*(1-smooth(sec,fade,fade+L.fullRelease))
  }
  camera.fov+=vista*(hood?1.513:2.671)+2.081*lift+(hood?2.45:6.25)*gallery
  const ferry=t.id===0&&!me.route&&forward?mod(me.s,t.L):0
  const underArch=ferry?forward*smooth(ferry,7462,7576)*(1-smooth(ferry,7629,7728))*(high?.69:1)*(1-.66*smooth(Math.abs(me.slipAngle),.136,.56)):0
  const cloudLeap=ferry?forward*smooth(ferry,5465,5555)*(1-smooth(ferry,5593,5680)):0
  const eaves=ferry?forward*smooth(ferry,6017,6102)*(1-smooth(ferry,6308,6384)):0
  const dunes=t.id===2&&!me.route&&forward?mod(me.s,t.L):0
  const fleet=forward*smooth(dunes,6072,6207)*(1-smooth(dunes,6584,6732))*(high?.867:1)*(1-.59*smooth(Math.abs(me.slipAngle),.12,.54))
  camera.fov+=precipice*(hood?3.644:5.034)
  camera.fov+=lowArch*(hood?2.74:6.541)
  camera.fov+=fleet*(hood?3.7:6.97)
  camera.fov+=eaves*(hood?2.214:5.313)
  camera.fov+=underArch*(hood?3.287:5.825)+1.471*cloudLeap
  // 宽屏用焦距收住过大的水平张角。X / Y 同倍率，保留漂移、氮气的动态视场。
  const wide=Math.min(L.wideMax,Math.pow(Math.max(1,camera.aspect/L.wideStart),L.widePower))
  if(wide>1)camera.fov=360/PI*Math.atan(Math.tan(camera.fov*PI/360)/wide)
  camera.updateProjectionMatrix()
  // Open the top of the frame on the approach to the pass, keeping the
  // chase camera steady and the vanishing point close to the centre line.
  let portico=t.id===6&&forward&&!me.route?forward*smooth(me.s,3122,3210)*(1-smooth(me.s,3257,3341)):0
  camera.projectionMatrix.elements[9]=hood?.014+.036*vista+.053*underArch+.066*fleet:.095+.104*portico+.127*vista+.196*gallery+.158*underArch+.044*cloudLeap+.109*eaves+.184*fleet
  camera.projectionMatrix.elements[9]+=lowArch*(hood?.052:.177)-.228*fold
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
  camera.lookAt(target)
  motion(camera,events,dt,hood)
  if(t.id===8){
   let submerged=smooth(-camera.position.y,.3,7)
   sceneLight.value.set(1.032-.453*submerged,1.05-.108*submerged,.917+.242*submerged)
  }
  // 视锥剔除按真实镜头判断。道具、对手还设了里程窗，车横过来前就要保留后方。
  const behind=cabin||r.reverse||free&&along<.53
  for(let i=0;i<actors.length;i++)actors[i].update(r.actors[i],t,now,me,dt,prefs.fx,behind)
  if(hood)actors[0].obj.visible=false
  if(ghost)ghost.update(r.ghost,t,now,me,dt,prefs.fx,behind)
  spells.draw(hood,behind,prefs)
  absorb(events,hood,r.reverse,prefs)
  swifts(prefs,hood)
  wake.update(camera,prefs,events)
  const sight=free?{x:head.x,y:head.y,z:head.z,sin:dx,right:dz}:head
  const center=sun.before(sight,prefs.quality,!free&&r.reverse)
  // 掉头后重复经过的一排道具也可能从车尾与镜头之间穿过。
  const eye=hood||free&&behind?camera.position:null
  seasons(me,now,prefs);goals(now,camera);items(r,now,eye,behind&&free)
  if(charms)charms(now,hood,behind,prefs.fx,eye)
  renderer.setClearColor(P.fog,1);renderer.autoClear=true
  world.clearRamp(sight,me,!hood&&!r.reverse)
  world.update(camera,me.s,now,prefs.quality,center,r,prefs)
  sun.draw(renderer,scene)
  world.puddle?.reflect(renderer,camera,now,prefs.quality,head,cabin)
  world.water?.reflect(renderer,camera,now,prefs.quality,cabin)
  renderer.render(scene,camera)
  if(cabin){
   const cockpit=getSeat()
   // 内镜原本只跟随车头偏角的 58%。传入剩余偏差以保持内镜与座舱背向。
   const mirror=free?{x:head.x,y:head.y,z:head.z,heading:yaw-.58*me.yaw,pitch:Math.atan(slope),bank:0}:head
   cockpit.rear.render(renderer,scene,world,r,mirror,now,prefs)
   cockpit.render(renderer,camera.aspect,now,events,head.heading)
  }
 }
 return {resize,render,actors,camera,world,scene,spells,get cockpit(){return getSeat()},dispose(){
  seat?.dispose()
  wake.dispose();sun.dispose();world.dispose();disposeGroup(scene)
 }}
}
