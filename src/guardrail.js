import {CARS,clamp,smooth} from './data.js'
import {SCRAPE as W} from './handling.js'
import {slideImpulse} from './freeDrive.js'
import {alignAxes} from './arcade.js'

// The projected half-width follows the car body as it turns. The same
// footprint is used for both the hard fence and the aerial corridor.
export function footprint(a){
 const c=CARS[a.id]
 return c.width*Math.abs(Math.cos(a.yaw))+.057+Math.abs(Math.sin(a.yaw))*(c.length-.426)
}
export const aboveFence=a=>a.air>0||a.h>.0001||!!a.spanFlight

// Constrain free flight in the local road frame, without a restitution
// impulse. Preserve all forward speed, spin, vertical motion and rewards.
// At touchdown an existing contact is continuous, not a new impact.
// A new approach is armed as soon as the car has cleared that same edge.
export function holdEdge(a,road,aloft=aboveFence(a),reach=footprint(a)){
 const left=(road.left??road.width)-reach,right=(road.rightEdge??road.width)-reach
 const side=a.x>=right?1:a.x<=-left?-1:0
 if(a.railSide&&((a.railSide>0?right-a.x:left+a.x)>.084||side===-a.railSide))a.railSide=0
 if(aloft)a.splitRub=0
 if(!side)return
 if(!aloft&&side!==a.railSide)return
 a.x=side>0?right:-left
 a.railSide=side
 if(a.vx*side>0){
  a.vx=0
  a.velAngle=a.freeDrive&&Math.cos(a.velAngle)<0?Math.PI:0
 }else if(!a.freeDrive&&a.velAngle*side>0)a.velAngle=Math.asin(clamp(a.vx/Math.max(a.v,4),-.684,.684))
 if(a.headingDir)alignAxes(a)
}
// 飞白试车场的连续曲线护栏。相对弧线只消掉向外的法向速度。
// 形变和持续贴边不重复收费，空中仍由上面的无损边界接管。
export function glideAlong(r,a,road){
 // 轮胎占用的横向扫掠区只随物理侧滑建立，车模表现角不参与碰撞。
 const radius=a.freeDrive?footprint(a):Math.max(footprint(a),1.21+(CARS[a.id].length-1.066)*Math.min(1,a.drift*1.15))
 const left=road.left-radius,right=road.rightEdge-radius
 const side=a.x>right?1:a.x< -left?-1:0
 if(a.rubbing&&(a.rubbing>0?right-a.x:left+a.x)>.155)a.rubbing=0
 if(!side)return
 a.x=side>0?right:-left
 const normal=a.vx*side
 if(normal<=0)return
 if(side!==a.rubbing&&normal>1.8&&a.v>5){
  const strength=smooth(normal,1.8,W.fullNormal)
  a.v*=1-W.minLoss-W.glideLoss*strength
  r.stats.rubs++
  r.events.push({type:'glideWall',rail:true,side,normal,force:.09+.34*strength})
 }
 if(a.freeDrive){
  // 只有首次碰撞产生横向冲量。持续接触只做位置和摩擦约束，禁止每帧用弯道切线重置车头。
  if(a.rubbing!==side){
   const c=Math.abs(Math.cos(a.velAngle))
   slideImpulse(a,-.77*a.vx)
   a.v*=1-W.glideHeadOn*(1-c)
  }
  a.rubbing=side;a.vx=0
  return
 }
 a.rubbing=side;a.vx=a.velAngle=0
 // 同一物理步就同步切向速度，避免渲染或手柄反馈读到上一帧的侧滑量。
 alignAxes(a)
 a.arcRate=road.curve*a.v*Math.cos(road.pitch)/(1-clamp(a.x*road.curve,-.35,.35))
}
export function settleEdge(t,a){
 if(!aboveFence(a)&&!a.railSide)return
 holdEdge(a,t.sample(a.s,0,0,{},a.route))
}
