import {CARS,ARTS,rng} from './data.js'
import {imgs,canvas,TAU} from './util.js'
const columns=10,rows=Math.ceil((CARS.length+ARTS.length)/columns)
export const secondaryMark=id=>CARS.length+id
export function skillIcon(i,cls=''){
 const label=i<CARS.length?CARS[i].skill:ARTS[i-CARS.length].name
 return '<i role="img" aria-label="'+label+'" class="skill-icon '+cls+'" style="background-size:'+(columns*100)+'% '+(rows*100)+'%;background-position:'+(i%columns*100/(columns-1))+'% '+(Math.floor(i/columns)*100/(rows-1))+'%"></i>'
}
export function paintMark(g,i,x,y,size,chalk=true){
 const img=chalk?imgs.frostMarks:imgs.inkMarks
 if(!img)return
 const cell=img.width/columns
 g.drawImage(img,i%columns*cell,Math.floor(i/columns)*cell,cell,cell,x-.5*size,y-.5*size,size,size)
}
const washes=[]
// A single diluted thumbful of pine soot. Broken bristles along two
// opposite edges follow the long axis; no rigid frame behind a skill.
export function inkGround(g,x,y,r,i=0){
 i%=3
 if(!washes[i]){
  const p=canvas(296),rand=rng(2113+i*7837)
  p.translate(148,148)
  p.rotate(-.326-.064*i)
  let c=p.createRadialGradient(3,-4,3,6,0,112)
  c.addColorStop(0,'#0f2229f6');c.addColorStop(.71,'#102228ee');c.addColorStop(.895,'#182d30ab');c.addColorStop(1,'#12232a00')
  p.fillStyle=c;p.fillRect(-134,-134,268,268)
  for(let j=0;j<158;j++){
   const t=rand()*TAU,u=Math.cos(t),v=Math.sin(t),z=89+rand()*14
   p.globalAlpha=.073+rand()*.38
   p.fillStyle=j%3?'#0e2228':'#1e393b'
   p.beginPath()
   p.ellipse(u*(z-4),v*z,17+rand()*28,2+rand()**2*13,.23*v,0,TAU)
   p.fill()
  }
  for(let j=0;j<47;j++){
   const t=rand()*TAU,z=93+rand()**2*45
   p.fillStyle='#0c1f23';p.globalAlpha=.25+.67*rand()
   p.beginPath()
   p.ellipse(Math.cos(t)*z,Math.sin(t)*z,2+rand()**3*6,1+rand()**2*4,0,0,TAU)
   p.fill()
  }
  washes[i]=p.canvas
 }
 g.drawImage(washes[i],x-r*1.45,y-r*1.45,2.9*r,2.9*r)
}
