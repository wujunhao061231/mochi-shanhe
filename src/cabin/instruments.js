import * as T from 'three'
import {canvas,texture,surface,TAU,PI} from '../util.js'
import {reading,loaded,FULL_INK} from '../nitro.js'
import {runout,surgeTint,surgeName} from '../wash/runout.js'
import {waterline,reserve} from '../wash/meter.js'
import {binnacle} from '../wash/dial.js'
import {figures} from '../wash/figures.js'
import {CN,clamp,mix,CARS} from '../data.js'
import {airReadout} from '../hangtime.js'
import {red} from '../transmission.js'
import {pt,tones} from './studio.js'
import {LACQUER,GILDING,INK,LIGHT} from './pigment.js'

// Instruments are painted into opaque, physically recessed apertures.
// One shared upload, only on a changed reading, for both gauge faces.
export function instruments(group,board,opt,r){
 const id=r.me.id,c=tones(id)
 const {center=0,cluster=-.64,force='#fff3d3',dial=0}=opt
 const screen=canvas(768,242),map=texture(screen.canvas,false,2)
 map.generateMipmaps=false;map.minFilter=T.LinearFilter
 let panel=new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,alphaTest:.035})
 // 压在仪表前的横饰会截断两端刻度。移动整块表座，保留真实深度和针位。
 const hero=Math.min(.509,opt.clusterDepth||.572)
 const scale=opt.scale||1
 const w=.501*scale,h=.253*scale
 let style=dial%6
 const place=(x,y,d,w,h,us,ul,warp=0)=>{
  const cap=surface(group,panel,36,4,(u,v)=>{
    let t=2*u-1
    return pt(x+(u-.5)*w,y+(v-.5)*h-warp*t*t,d-.013*t*t)
  },false,(u,v)=>[(us+1+(ul-2)*u)/768,(v*240+1)/242])
  cap.renderOrder=2
 }
 let tint=opt.needle||c.fx
 // Natural looking nails, raised cowl and cast shadow behind the gauge.
 let capColor=opt.instrument||c.dark,lip=opt.rim||c.gold
 let sx=center,cy=cluster
 const power=[1,.773,.37,.616,.93,.47][style]
 let xx=.334*scale,yy=.168*scale
 board.bead(sx,cy,hero+.058,xx+.029,yy+.036,capColor,opt.material||LACQUER,.33)
 board.arc(sx,cy,hero+.013,xx,yy,.014,capColor,LACQUER,0,TAU,power)
 board.arc(sx,cy,hero+.003,xx,yy,.0048,lip,GILDING,0,TAU,power)
 board.fill(Array.from({length:60},(_,i)=>{
   let a=i*TAU/60
   let x=Math.cos(a),y=Math.sin(a)
   return [sx+Math.sign(x)*Math.abs(x)**power*xx,cy+Math.sign(y)*Math.abs(y)**power*yy]
 }),hero+.017,'#0c151d',LACQUER)
 place(sx,cy,hero-.002,w,h,0,512)
 const fuel=opt.fuel||[.683,-.643,.772,.143]
 let [fx,fy,fd,fr]=fuel
 const hand=fx<center?-1:1
 fx=center+hand*Math.max(.716,Math.abs(fx-center))
 fd=Math.min(fd,.475)
 if(style===2||style===5){
  board.arc(fx,fy,fd+.013,fr*1.04,fr,.024,c.deep,opt.material,0,TAU,.379)
  board.arc(fx,fy,fd+.004,fr*1.046,fr,.0056,lip,GILDING,0,TAU,.379)
 }else{
  board.arc(fx,fy,fd+.01,fr*1.05,fr*1.05,.022,c.deep,opt.material)
  board.arc(fx,fy,fd+.003,fr*1.044,fr*1.044,.0063,lip,GILDING)
 }
 board.bead(fx,fy,fd+.029,fr*1.07,fr*1.07,c.dark,LACQUER,.18)
 place(fx,fy,fd-.008,fr*2,fr*2,512,256)
 let cached=''
 function update(a){
  const g=screen
  let rpm=Math.floor(90*clamp(a.rpm/red(id)))/90
  let speed=Math.round(a.v*3.6),fuel=reading(a),gear=a.v<0?'R':speed>1||r.p.manual?a.gear:'N'
  let mode=a.blindBoost>0?6:a.surge>0?3:loaded(a)?(fuel===FULL_INK?2:4):a.slip>.6?1:0
  const earned=airReadout(a)
  let state=[earned,speed,gear,fuel,rpm,mode,a.brake,+a.shield>0,a.drift>.1,Math.ceil(60*(a.dryCue||0)),a.surgeTier,a.surgeSpan,Math.ceil(60*a.surge)].join()
  if(state===cached)return
  cached=state
  g.clearRect(0,0,768,242)
  const ivory=force
  let glow=a.boost?'#cbf9de':a.drift>.1?'#ffdd9e':'#fff3d3'
  function label(s,x,y,px,col=ivory,font='Song',oblique=0){
   g.save();g.translate(x,y);g.transform(1,0,oblique,1,0,0)
   g.font=px+'px '+font;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,0);g.restore()
  }
  // The ivory inlay and single wake mirror the chase readout. No second
  // digital display is layered over the windscreen in this camera.
  binnacle(g,109,111,speed)
  figures(g,Math.abs(speed),304,94,99,glow,167,false)
  const up=r.p.manual&&rpm>.921&&a.gear<7,down=r.p.manual&&rpm<.47&&a.gear>1
  const inscription=gear==='R'?'倒':gear==='N'?'空':CN[gear-1]
  const high=rpm>.923
  label(inscription,430,96,61,high?'#ffb473':ivory,'Brush')
  waterline(g,222,160,229,9.6,rpm,high?'#ff8355':'#eec07c')
  label(a.brake?'刹车':'公里/时',297,196,35,a.brake?'#ff9871':ivory)
  if((up||down)&&a.v>=0)label(up?'K 升':'J 降',419,200,32,'#ffc579')
  g.save();g.translate(639,121)
  g.save();g.translate(0,37)
  const nitro=reserve(g,a,166,15.5,false,r.p.shake!==0)
  g.restore()
  let text=['氮气','尾流','大满','冲刺','小满','','封气'][mode]
  if(a.surge>0){
   label(surgeName(a),0,-80,36,surgeTint(a),'Brush')
   runout(g,a,166,-42,18,false)
  }else label(text,0,-64,43,loaded(a)?nitro:ivory,'Brush')
  label(fuel+'%',0,a.surge?0:-6,a.surge?44:56,nitro)
  label(earned||'Shift',0,74,earned?35:32,earned?'#ffe091':loaded(a)?nitro:'#f8edd0')
  g.restore();map.needsUpdate=true
 }
 update(r.me)
 return {update,screen}
}
