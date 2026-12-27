import * as T from 'three'
import {damp,smooth,clamp,mix} from '../data.js'
import {LENS as F} from '../handling.js'
import {makeCar} from '../car.js'
import {breathe} from '../atelier/life.js'
import {blobTexture} from '../util.js'
import {raceway} from './road.js'
import {panorama} from './landscape.js'
import {chaseCamera} from '../chase.js'
const {abs,sin,cos,max,min,atan2}=Math
// 以轮子位置落笔。只保留短时墨迹，结束和重试均不会跨段拉出长线。
function wake(scene){
 const count=72,points=new Float32Array((count-1)*2*6*3)
 const tint=new Float32Array(points.length),geo=new T.BufferGeometry()
 const buffer=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
 const rgb=new T.BufferAttribute(tint,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',buffer);geo.setAttribute('color',rgb)
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.61,depthWrite:false})
 const mesh=new T.Mesh(geo,mat)
 mesh.frustumCulled=false;mesh.renderOrder=2;scene.add(mesh)
 const history=[]
 const colour=new T.Color()
 let last=-1
 return (a,p,t,clear)=>{
  if(clear||t<last){history.length=0;last=-1}
  const boost=a.surge>0||a.miniLeft>0||a.route,active=a.drift>.29&&!a.air&&(!a.freeDrive||abs(a.driftAngle)>.055)||boost
  const heading=p.heading+a.yaw+a.visualYaw,side=cos(heading),front=sin(heading)
  if(t-last>.01){
   if(history.length>=count)history.pop()
   const width=boost?.11:.092,h=boost?.413+a.h:.066
   const key=a.route?0x128d88:a.surgeTier===2||a.miniLevel===2?0xcf4127:boost?0x379794:0x475853
   history.unshift({time:t,key,width,boost,active,side,front,start:[-1,1].map(j=>{
    const z=boost?2.02:1.45,x=j*(boost?.77:.931)
    return [p.x+side*x-front*z,p.y+h+(p.bank*(x*cos(a.yaw+a.visualYaw)-z*sin(a.yaw+a.visualYaw)))-p.pitch*z,p.z+front*x+side*z]
   })})
   last=t
  }
  let n=0
  function write(H,j,sign){
   const local=t-H.time,amount=(1-smooth(local,0,H.boost?.22:.74))*(H.boost?.84+.16*sin(H.time*114+j):1),pos=H.start[j]
   points[n]=pos[0]+H.side*amount*H.width*sign
   points[n+1]=pos[1]+(H.boost?.095*sin(local*25+3*j):0)
   points[n+2]=pos[2]+H.front*amount*H.width*sign
   colour.set(H.key)
   tint[n++]=colour.r;tint[n++]=colour.g;tint[n++]=colour.b
  }
  for(let i=1;i<history.length;i++){
   const h=history[i],next=history[i-1]
   if(!h.active||!next.active||!!h.boost!==!!next.boost||t-h.time>(h.boost?.231:.74))continue
   for(let j=0;j<2;j++){
    write(h,j,-1);write(h,j,1);write(next,j,1)
    write(h,j,-1);write(next,j,1);write(next,j,-1)
   }
  }
  mesh.visible=n>0;geo.setDrawRange(0,n/3)
  buffer.needsUpdate=rgb.needsUpdate=true
 }
}
export function openStage(canvas,t){
 const gl=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 const camera=new T.PerspectiveCamera(47,1,.156,2200)
 const scene=new T.Scene()
 scene.background=new T.Color(0xf0f3ee)
 scene.fog=new T.FogExp2(0xf0f3ee,.00332)
 const sky=panorama(t,scene),road=raceway(t,scene)
 const anchor=new T.Group()
 const car=makeCar(83)
 anchor.add(car);scene.add(anchor)
 const blot=blobTexture(true)
 function shadow(x,y,opacity){
  const s=new T.Mesh(new T.PlaneGeometry(x,y).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:blot,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}))
  s.renderOrder=1;scene.add(s);return s
 }
 const dark=shadow(3.6,6.62,.98),light=shadow(5.41,8.26,.51)
 const paint=wake(scene)
 const chase=chaseCamera()
 let lens=47,grade=0,shake=0,jet=0,soar=0,lift=0
 let first=true
 function resize(){
  const w=innerWidth,h=innerHeight
  gl.setPixelRatio(min(devicePixelRatio||1,1.8,Math.sqrt(2880000/(w*h))))
  gl.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 }
 resize()
 window.addEventListener('resize',resize)
 function draw(r,dt,time,high,ev,reset=false){
  const a=r.me,p=t.sample(a.s,a.x,0,{},a.route)
  const u=car.userData.tail.uniforms
  const floor=a.route?.077:.031
  anchor.position.set(p.x,p.y+floor+a.h,p.z)
  anchor.rotation.set(p.pitch,-p.heading,p.bank,'YXZ')
  const yaw=a.yaw+a.visualYaw
  car.rotation.set(a.pitch,-yaw-(a.rollAir||0),a.visualRoll||0,'YXZ')
  car.userData.placeWheels(a)
  u.clock.value=time;u.wind.value=a.slipAngle
  u.shine.value=a.brake?3:1.45
  u.sweep.value=smooth(a.v,17,97)*.641+.311*a.drift+(a.boost?.67:0)
  breathe(car,time,dt,a,0,true)
  for(const shadow of [dark,light]){
   shadow.visible=!p.gap
   shadow.position.set(p.x,p.y+floor+.038,p.z)
   shadow.quaternion.copy(anchor.quaternion);shadow.rotateY(-yaw)
   shadow.material.opacity=(shadow===dark?.98:.51)/(1+a.h*.78)
  }
  road(a);paint(a,p,r.t,reset)
  const speed=smooth(a.v,0,98)
  const {yaw:h,weight:slip,pan}=chase(a,p.heading,dt,first||reset)
  if(first||reset){
   grade=p.pitch;shake=jet=soar=lift=0;lens=47;first=false
  }
  for(const e of ev){
   if(e.type==='driveCue'&&e.name==='onNitroActivate')shake=e.tier===2?F.fullShake:F.normalShake
   if(e.type==='driveCue'&&['onMiniBoost','onSuperMiniBoost'].includes(e.name))shake=e.superMini?.126:.071
   if(e.type==='land')shake=.144
  }
  shake*=Math.exp(-14*dt)
  const pop=a.miniLeft?(a.miniLevel===2?F.superFov:F.miniFov):0
  const surge=a.surge?F.jetFov+(a.surgeTier===2?F.fullFov:0)+(a.splashNitro?F.splashFov:0):0
  const goal=47+speed*F.speedFov+1.25*smooth(a.v,89,118)+slip*F.slideFov+max(pop,surge)
  lens=damp(lens,goal,goal>lens?1/F.miniAttack:1/F.miniFade,dt)
  jet=damp(jet,(surge+pop)*.126,surge||pop?9.61:5.76,dt)
  camera.fov=lens+(high?3:0)
  camera.updateProjectionMatrix()
  const tilt=smooth(a.h,.01,3.1)
  const dx=sin(h),dz=-cos(h)
  grade=damp(grade,p.pitch*cos(a.velAngle),9.8,dt)
  soar=damp(soar,a.air?clamp(a.h,0,9):0,9.71,dt)
  const dist=(high?14.3:8.31)+jet+.32*slip+tilt*.53
  const ox=p.x-cos(h)*pan,oz=p.z-sin(h)*pan
  // 以镜头后退至的那段护栏为准。压过主路边线仍保持镜高，仅靠近真实墙沿时抬升。
  const rear=t.sample(a.s-dist*cos(h-p.heading))
  const behind=(ox-dx*dist-rear.x)*rear.right+(oz-dz*dist-rear.z)*rear.sin
  const edge=abs(behind)-(behind<0?rear.left:rear.rightEdge)
  lift=damp(lift,smooth(edge,-2.4,1.5),12,dt)
  const clear=max(lift,smooth(edge,-.2,2.1))
  const y=clear*(high?1.1:1.48)+(high?9.9:3.84)+p.y+max(soar*.855,a.h*.67)-grade*dist+.23*tilt
  camera.position.set(ox-dx*dist+shake*sin(time*97),y+shake*sin(time*123),oz-dz*dist)
  const targetY=p.y+(high?1.29:.58)+max(soar*.62,a.h*.71)+grade*6
  camera.lookAt(ox+dx*6,targetY,oz+dz*6)
  sky(camera)
  gl.render(scene,camera)
 }
 return {draw,gl,camera}
}
