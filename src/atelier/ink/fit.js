import {waterwheel} from '../cobalt/whirlpool.js'
import {porcelain} from '../cobalt/pigment.js'
import {axle} from './circle.js'
import {works} from './folio.js'

// Fit the open wheels to an existing drawing. Axle spacing, front/rear
// balance and the seat are properties of the original drawing. Neither
// bearing has a shaft crossing the painted gap.
export function outline(id,car,parts){
 const p=works[id]
 if(id&&!p)return
 const art=id===0?{...waterwheel}:axle(id,p,car)
 const size=p?.fit||[1,1.028,1.063]
 const base=parts.radius||.377
 art.front=base*size[0];art.rear=base*size[1]
 art.halfWidth=size[2]*car.width/1.058
 art.rate=size[3]??[2.486,2.203,1.969,2.261,1.682,1.714,1.878,2.147][id]??2.084
 const wheel=art.build
 art.build=(low,side,r,front)=>{
  const q=wheel(low,side,r,front)
  q.scale(id?.746:.688,1,1)
  return q
 }
 return art
}
export function mount(id,car,parts,bodyPaint){
 const art=outline(id,car,parts)
 if(!art)return
 const p=works[id]
 parts.waterwheel=art
 parts.cobalt=!id
 parts.ink=p
 parts.exhausts=[]
 // The two materials share the driven values. Keep the trim, glaze and
 // engraving of the old body out of the brush used to draw the wheels.
 const wheelPaint=porcelain(p),u=bodyPaint.uniforms
 for(let name of ['clock','sweep','wind','shine','imprint','verse','action','state','rotor','mist','binding','heading'])wheelPaint.uniforms[name]=u[name]
 if(p?.lettering)wheelPaint.uniforms.glyph=u.glyph
 parts.wheelPaint=wheelPaint
 return art
}
