import {CARS,clamp,mod,damp} from '../data.js'
import {imgs} from '../util.js'
import {exhibitionBody} from '../physics.js'
import {driver} from './index.js'

// 车库只保留一间座舱。用正式的驾驶位、转轴和仪表，单独的静止车体不参与比赛积分和存档。
export function visitCabin(p,initial=p.car){
 let id,me,cab,axis=0,grip=null,aim=0,depth=0,lastLens=-1
 const study={depth:0}
 const prefs={...p,manual:false,shake:0}
 function mount(index){
  const key=mod(index,CARS.length)
  const body=exhibitionBody(key)
  body.tyreAngle=0
  body.rpm=0
  lastLens=-1
  const seat=driver({study,me:body,map:{id:0},p:prefs},prefs)
  seat.rear.landscape(imgs.lake)
  cab?.dispose()
  cab=seat;me=body;id=key;axis=0;grip=null
 }
 mount(initial)
 function render(renderer,aspect,time,dt,keys,still=false){
  // 用偏轴取景看下方的握处，不挪轮位，也不改变实战的眼点。
  depth=still||Math.abs(depth-aim)<.0002?aim:damp(depth,aim,13,dt)
  study.depth=depth
  const eye=cab.eye
  if(lastLens!==depth||eye.aspect!==aspect){
   eye.setViewOffset(aspect,1,0,.501*depth,aspect,1)
   eye.zoom=1+.241*depth
   eye.updateProjectionMatrix()
   lastLens=depth
  }
  const target=grip??(+keys.has('KeyD')-keys.has('KeyA'))
  axis=damp(axis,target,16,dt)
  me.steer=axis
  me.tyreAngle=axis*.218
  renderer.setRenderTarget(null)
  renderer.setClearColor(0,0)
  renderer.clear()
  cab.render(renderer,aspect,time,[],0)
 }
 return {
  get detail(){return !!aim},
  lens(on){aim=+on},
  get id(){return id},get cab(){return cab},
  render,
  shift(n){mount(id+n)},
  grip(){grip=axis},
  drag(dx){if(grip!=null)grip=clamp(grip+dx,-1,1)},
  release(){grip=null},
  dispose(){cab.dispose();cab=null}
 }
}
