import {workshop} from './stonecut.js'
import {texture,PI,TAU} from '../util.js'
import {flyingCircle} from '../inscriptions.js'

const red='#b93616',vermilion='#e74a21',cream='#fff3d1',gold='#f4bb5c',dark='#281b27',teal='#235766'
export function arrowPrint(landing){
 const {g,w,h,dot,line,path,r}=workshop(landing?115:725,1024,1664)
 const paint=landing?teal:red
 g.translate(w*.5,0)
 if(landing){g.translate(0,h);g.scale(1,-1)}
 const gradient=g.createLinearGradient(0,0,0,h)
 gradient.addColorStop(0,paint+'a9');gradient.addColorStop(.327,paint+'82')
 gradient.addColorStop(.619,paint+'31');gradient.addColorStop(1,paint+'00')
 g.fillStyle=gradient;g.fillRect(-488,0,976,h)
 g.save()
 g.translate(0,landing?475:425);g.scale(1,landing?1.267:.922)
 // A single disc in the gap between the feathers. Real gaps between
 // the engraved furrows let the earlywood show through.
 for(let v of [-1,1]){
  g.save();g.scale(v,1)
  path('M0 38Q45 -61 125 -63C292 -59 356 -129 451 -197C411 -4 276 156 0 105Z',dark+'9f')
  for(let i=0;i<6;i++){
   g.save()
   g.rotate((i-1)*.138)
   g.translate(0,i*16)
   g.scale(1-i*.091,1-i*.056)
   const pen='M17 39C131 -93 231 7 415 -156Q385 -77 338 -54Q262 -6 159 3Q78 8 17 39Z'
   path(pen,i%2?gold:cream)
   path('M71 12C218 -42 289 -19 387 -127Q324 -47 232 -30Q164 -21 71 12Z',i%2?dark+'bb':red+'a6')
   g.restore()
  }
  path('M0 -188L32 -137 14 255 0 321Z',cream)
  path('M0 -188L19 231 41 274 0 199Z',gold)
  g.restore()
 }
 dot(0,0,102,102,dark+'dc')
 flyingCircle(g,0,0,99,.11,cream,11231,.464)
 flyingCircle(g,-1,-1,76,.047,gold,5463,.351)
 dot(0,0,61,61,vermilion)
 for(let k=0;k<2700;k++){
  let x=911*r()-455,y=487*r()-219
  let dx=17*r()**3+1,dy=r()*3
  const last=g.globalCompositeOperation
  g.globalCompositeOperation='destination-out'
  dot(x,y,dx,dy,'#00000069',.147-.321*r())
  g.globalCompositeOperation=last
 }
 g.restore()
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  for(let j of [0,1,2]){
   let x=471-12*j
   line(x,0,x,h-(j?124:333),j?gold+'a1':cream+'b3',j===1?7:3)
  }
  for(let j=0;j<25;j++){
   g.globalAlpha=1-j/28
   g.save();g.translate(436,41+j*62.8)
   path('M0 -30L12 1 0 23 -12 2Z',j%3?cream:gold)
   line(0,-6,0,1,dark,4)
   g.restore()
  }
  g.restore()
 }
 if(!landing)for(let j=0;j<3;j++){
  g.save();g.translate(0,822+j*238)
  g.globalAlpha=1-j*.18
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   path('M0 -31C78 4 203 43 361 147Q114 82 0 46Z',dark+'93')
   path('M0 -24C68 4 231 58 355 137Q132 68 0 33Z',k<0?cream:gold)
   path('M47 10L279 104 158 56Z',paint+'bb')
   g.restore()
  }
  g.restore()
 }
 return texture(g.canvas,false,8)
}
