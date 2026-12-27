// 两个追车机位共用同一条视线。镜头只读车辆的运动，不采样前方路形，不回写方向。
// 车头可以先转向弯心，观察方向沿速度向量，保留车尾向外甩出的视差。
import {clamp,damp,mix,smooth} from './data.js'
import {FREE as F} from './handling.js'
import {angleDelta} from './track.js'

export function chaseCamera(){
 const view={yaw:0,weight:0,pan:0}
 let init=false,rate=0,hold=0
 return (a,heading,dt,reset=false)=>{
  const slip=angleDelta(a.yaw,a.velAngle)
  const rolling=smooth(Math.abs(a.v),1.5,6)
  const travel=heading+a.yaw-slip*rolling
  const active=a.driftTime>0&&!a.air&&!a.scatter
  const strength=active?rolling*smooth(Math.abs(slip),.025,.63):0
  if(reset||!init){
   init=true;hold=rate=0
   view.yaw=travel;view.weight=strength;view.pan=0
   return view
  }
  // 经过零侧滑角时，横移可以换边，镜距和跟随速度不跟着收放一次。
  // 反打先收旧侧再切新侧。收旧侧期间延续已有镜距，换边过零时不短促推拉。
  const switching=a.freeDrive&&!a.air&&!a.scatter&&((a.counterExit&&a.phaseTime<=F.transferTime)||active&&a.slideDir*slip<0)
  hold=strength>.72||switching?F.cameraHold:Math.max(0,hold-dt)
  const target=hold?Math.max(view.weight,strength):strength
  view.weight=damp(view.weight,target,1/(target>view.weight?F.cameraIn:F.cameraOut),dt)
  const tight=smooth(Math.abs(a.arcRate||0),1.64,2.92)
  rate=damp(rate,clamp(a.arcRate||0,-F.pinRate,F.pinRate),1/F.previewLag,dt)
  const lag=mix(F.cameraLag,F.driftLag-.031*tight,view.weight)
  const look=travel+rate*(F.preview-.02*tight)*view.weight
  view.yaw+=clamp(angleDelta(look,view.yaw)*(1-Math.exp(-dt/lag)),-dt*4.29,dt*4.29)
  const side=a.rubbing||a.hit||a.air?0:Math.tanh(slip*2.2)*F.swing*view.weight
  view.pan=damp(view.pan,side,1/F.panLag,dt)
  return view
 }
}
