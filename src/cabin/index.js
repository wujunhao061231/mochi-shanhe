import * as T from 'three'
import {V,disposeGroup,PI} from '../util.js'
import {clamp,damp,firing} from '../data.js'
import {Cabinet,pt} from './studio.js'
import {paintedHelm} from './inkHelm.js'
import {pigment} from './pigment.js'
import {signature} from './signature.js'
import {instruments} from './instruments.js'
import {glass} from './mirror.js'
import {hinges,apron} from './body.js'
import {designs} from './models.js'
import {coverAt} from '../shelter.js'
import {palettes} from '../palette.js'

export function driver(r,prefs){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(60,1,.08,6)
 const id=r.me.id,design=designs[id]
 const board=new Cabinet(id),structure=new Cabinet(id),frame=new Cabinet(id)
 const opt=design.draft(board.c)
 const center=opt.center||0
 const atlas=signature(id),paint=pigment(board.c,atlas)
 const shell=new T.Group(),dash=new T.Group(),column=new T.Group(),mirror=new T.Group(),sway=new T.Group()
 scene.add(sway);sway.add(shell,dash,mirror)
 apron(structure,r.study?{...opt,study:true}:opt)
 hinges(board,opt)
 design.carve(board,opt,structure)
 const gauges=instruments(dash,board,opt,r)
 const rear=glass(mirror,opt,frame)
 structure.place(shell,paint)
 board.place(dash,paint)
 frame.place(mirror,paint)
 const helm=paintedHelm(id,column,paint)
 column.rotation.x=-.114
 column.scale.setScalar(.483)
 column.position.set(...pt(center,-.917,.483))
 dash.add(column)
 const motion=design.move?.(id,dash,shell,opt,paint)
 let roll=0,heave=0,acc=0,swivel=0,jounce=0
 let oldTime=-1,lastRatio=-1
 function render(renderer,aspect,time,events,heading=0){
  let a=r.me
  const dt=oldTime<0?0:clamp(time-oldTime,0,.1)
  oldTime=time
  if(lastRatio!==aspect||eye.aspect!==aspect){
   lastRatio=aspect
   eye.aspect=aspect;eye.updateProjectionMatrix()
   // 表、握轮、镜框均按原始几何比例投影。宽屏只在最外侧延长车窗包边。
   // 后视镜纹理已按真实镜框比例拍摄，不能再按窗口宽度拉伸一次。
   shell.scale.x=aspect<1.61?aspect/1.61:Math.max(1,aspect/1.856)
   mirror.position.x=.301*(aspect/(16/9)-1)
  }
  roll=damp(roll,clamp(-a.tyreAngle*2.89,-.622,.622),24,dt)
  helm.rotation.z=roll
  let p=paint.uniforms
  p.clock.value=time
  let level=a.skill>0?.5+.38*Math.sin(time*3.26):firing(a)?.413:a.brake?.09:0
  p.lift.value=damp(p.lift.value,level,8,dt)
  p.amb.value.set(...palettes[r.map.id].exposure)
  p.shade.value=damp(p.shade.value,coverAt(r.map,a.s,a.route),13,dt)
  let intensity=prefs.shake===0?0:prefs.shake===2?1.33:1
  for(let e of events){
   if(e.type==='land')jounce=.021*clamp(e.hard||.82)
   if(e.type==='bump'||e.type==='hit'&&!e.rail)swivel+=Math.sign(e.val)*(e.type==='bump'?.007:.016)*(e.force??1)
  }
  swivel=damp(swivel,0,11,dt);jounce=damp(jounce,0,13,dt)
  // The wheel turns inside the fixed cockpit. The dashboard stays
  // seated when steering or flicking the handbrake.
  heave=damp(heave,clamp((a.heave||0)*.185,-.012,.012),7,dt)
  acc=damp(acc,clamp(-a.acc*.00025,-.017,.021),7,dt)
  sway.position.set(swivel*intensity,heave+jounce*intensity,acc)
  gauges.update(a)
  if(motion)motion(time,dt,a,level,heading)
  renderer.autoClear=false
  renderer.clearDepth();renderer.render(scene,eye)
  renderer.autoClear=true
 }
 return {scene,eye,render,rear,helm,gauges,dispose(){
   rear.dispose();disposeGroup(scene);atlas.dispose()
 }}
}
