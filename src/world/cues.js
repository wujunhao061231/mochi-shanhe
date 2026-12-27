import {coloursOf} from '../journeys/atlas.js'
import * as T from 'three'
import {canvas,texture,PI,basic,surface} from '../util.js'
import {smooth,mix,clamp,rng} from '../data.js'

// The taper is cut from a single brush stroke. A handful of half-dry
// bristles separate from the wash at both ends, like flecks on silk.
function swash(seed){
 const R=rng(191+seed),g=canvas(1088,144)
 g.save()
 const wash=g.createLinearGradient(0,0,1088,0)
 for(let [u,c] of [[0,'#14181000'],[.17,'#132521c4'],[.54,'#0f1919eb'],[.83,'#182620c9'],[1,'#10201800']])wash.addColorStop(u,c)
 g.fillStyle=wash
 for(let i=0;i<78;i++){
  let v=(i+.72)/80,y=11+v*118,off=R()**2*108
  g.globalAlpha=.54+.43*R()
  g.beginPath()
  g.moveTo(34+off,y+23*(1-v));g.quadraticCurveTo(491,y-11*R(),1053-R()*98,y-7-R()*11)
  g.lineTo(1080-R()*63,y+R()*12)
  g.quadraticCurveTo(529,y+R()*8,off,y+24*(1-v)+4);g.fill()
 }
 g.globalAlpha=.64;g.fillStyle='#edd198'
 g.fill(new Path2D('M163 130Q392 134 858 124L904 125Q599 136 163 130Z'))
 for(let j=0;j<13;j++){
  const k=j%2?1:-1
  g.globalAlpha=.1+R()*.41;g.fillStyle=j%3?'#112826':'#ffd486'
  g.beginPath();g.arc(544+k*(389+R()*96),27+91*R(),R()**2*5,0,2*PI);g.fill()
 }
 g.restore()
 return g.canvas
}
export function junctionCue(){
 const wash=swash(73)
 const arrow=new Path2D('M-12 16Q-15 8 -11 2Q-5 -5 6 -10L-2 -14Q5 -16 18 -16Q12 -9 12 0L8 -7Q-4 0 -6 8L-5 12L-7 10L-7 15Z M-15 12Q-13 0 -3 -3Q-12 3 -15 12Z')
 const straight=new Path2D('M-4 17 Q-3 5 -1 -9 L-11 -4 L1 -19 L13 -5 L4 -9 Q4 8 0 17L-1 11L-2 16Z')
 return function paint(g,branch,target,dist,show,text,a,center,y){
  const through=target&&!target.route,dual=!!(branch.pair&&!target)
  const chosen=target?.route===branch.pair?.id&&target?.route?branch.pair:branch
  const pop=1-smooth(dist,5,91)
  const alpha=smooth(dist,0,8)*smooth(show-dist,0,22)
  const W=dual?438:target?301:245
  g.save();g.translate(center,y);g.globalAlpha=alpha
  g.drawImage(wash,-W*.61,-30,W*1.22,60)
  const d=Math.ceil(dist)+' m'
  const gold='#ffe4a0',white='#fff9e8'
  function label(f){
   const k=through?1:f.side
   const key=target?.word?'「'+target.word+'」':''
   const near=a.x*k>f.split-.58&&dist<84
   const tint=near||target?'#ffcf6b':gold
   let name=through?'主路':f.name
   if(target)name=key+name
   let tx=dual?k*103:through?-35:-k*5
   let fs=dual?26:Math.min((target?181:128)/name.length,28)
   if(!dual){
    let dx=(through?1:-k)*(name.length*fs*.5+34)
    tx=through?-19:k*4
    text(d,tx+dx,0,20,'Din',white,'center')
   }
   text(name,tx,1,fs,'Brush',near||target?gold:white,'center')
   g.save()
   let x1=tx+k*(name.length*fs*.5+22+(through?59:0))
   g.translate(x1+k*pop*3,-1)
   let s=(near?1.11:.92)+.08*pop
   g.scale(k*s,s);g.fillStyle=tint;g.fill(through?straight:arrow)
   g.restore()
  }
  if(dual){
   label(branch);label(branch.pair)
   text(d,0,0,21,'Din',white,'center')
  }else label(chosen)
  g.restore()
 }
}


const emblems=[
 // Heron, silk knot, flying stole, arrow feather, turning leaf
 'M-4 -26Q-24 -11 -77 -5L-50 1L-64 7Q-26 7 -11 -7L-5 22L-1 15L3 29L9 -6Q21 6 69 3L52 -1L80 -10Q38 -6 5 -26L0 -37Z',
 'M0 -43L50 -8L77 -3L56 5L13 -7L0 -22L-12 -6L-52 5L-76 -1L-48 -6Z M0 -12L20 2L0 24L-20 2Z M0 27L-6 23L0 43L5 24Z',
 'M6 -39C-10 -22 -75 -32 -60 4Q-27 26 -20 3Q-24 -6 -36 3Q-57 -10 -28 -10L-9 -11Q-46 22 -7 42Q-9 12 8 -9Q18 14 58 8Q92 -11 47 -24Q52 5 6 -25Z',
 'M-63 17L-3 -43L16 -29L70 9L32 5L4 -14L1 25L-4 16L-11 36L-10 -12L-41 11Z',
 'M2 -45C-4 -7 -51 -26 -70 3Q-20 33 -2 -17Q3 -1 -13 38Q-2 37 9 5Q41 19 67 -10Q17 -26 9 -1Z',
 // Falling petal, ridge, cloud head, split tail, rice ears
 'M2 -43Q-22 -23 -7 1Q-30 -21 -66 -15Q-51 12 -8 11L-3 39L3 31L7 12Q46 22 62 -15Q32 -18 10 0Q20 -25 2 -43Z',
 'M-71 3L-41 -19L-33 -15L-3 -46L33 -12L46 -16L76 8L46 -3L31 4L-1 -21L-33 4L-44 -2Z M-19 7L-2 -10L18 6L-2 31Z',
 'M-67 3Q-54 -14 -23 -13C-25 -36 4 -54 23 -24C42 -24 63 -18 69 4Q60 -4 41 -4C21 -2 21 -31 4 -28C-21 -25 -22 14 11 5Q24 -13 0 -15Q32 -16 24 7Q8 28 -10 25L-1 39Q-32 31 -31 -2Z',
 'M3 -47Q-20 -28 -17 -5Q-58 -9 -71 -25Q-63 2 -27 12L-15 9Q-17 28 -47 31Q-12 50 0 21Q17 45 45 33Q23 21 16 8Q57 8 72 -27Q43 -6 18 -8Q24 -22 3 -47Z',
 'M4 -43Q-12 -30 -1 -12L-34 -29Q-34 -7 -4 -4L-56 -13Q-44 9 -4 6L-68 6Q-40 27 -3 16L-3 42H3V16Q40 27 68 6L4 6Q44 9 56 -13L5 -4Q34 -7 34 -29L5 -12Q13 -31 4 -43Z',
 ...coloursOf('emblem')
]
function motif(id){
 const g=canvas(320,2048),R=rng(3008+id)
 const edge=['#87411c','#b83112','#126968','#8a2b15','#204e4c','#a1341b','#8a3613','#77394d','#005858','#733b16',...coloursOf('rim')][id]
 function curve(x,y){
  let t=y/2048
  return x+7.2*Math.sin(t*18)*Math.sin(PI*t)+4.1*Math.sin(y*.0074)
 }
 function trace(x,i,c,w,a,y1,y2){
  g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=a
  g.beginPath()
  for(let y=y1;y<y2;y+=8){
   let z=(y-y1)/(y2-y1)
   let px=curve(x,y)+i*Math.sin(z*PI)**.96+3*(R()-.5)+19*(.5-z)
   if(y===y1)g.moveTo(px,y)
   else g.lineTo(px,y)
  }
  g.stroke()
 }
 for(let i=0;i<103;i++){
  let a=R()*2-1
  trace(160,a*56,Math.abs(a)>.63?'#261911':edge,6+R()*4,.073+R()*.17,36+R()*254,2021-R()*512)
 }
 for(let i=0;i<60;i++){
  let z=(i%2?-1:1)*(51+R()**2*43)
  trace(160,z,i%3?'#ffedab':'#ec9835',.91+R()*3.27,.22+R()*.321,8+R()*147,2001-R()*372)
 }
 const stamp=new Path2D(emblems[id])
 for(let j=0;j<3;j++){
  g.save()
  let y=[296,872,1465][j],s=[1.5,1.2,1.1][j]
  g.translate(curve(160,y),y);g.scale(s,s*2.05)
  for(let i=0;i<14;i++){
   g.save();g.translate(R()*6-3,R()*5-2)
   g.globalAlpha=i<8?.18:.52;g.fillStyle=i<8?'#2a1712':'#ffce68';g.fill(stamp);g.restore()
  }
  g.globalAlpha=.95;g.fillStyle='#fff2c1';g.fill(stamp)
  g.restore()
 }
 g.globalAlpha=.73
 for(let i=0;i<535;i++){
  let x=R()*273+20,y=R()*1886+42
  g.fillStyle=i%5?'#ffe9a4':'#ffe69c73'
  g.fillRect(x,y,1+R()**4*3.8,2+R()**3*17)
 }
 g.globalCompositeOperation='destination-in';g.globalAlpha=1
 const fade=g.createLinearGradient(0,0,0,2048)
 for(let [s,c] of [[0,'#fff0'],[.087,'#ffff'],[.744,'#fffe'],[1,'#fff0']])fade.addColorStop(s,c)
 g.fillStyle=fade;g.fillRect(0,0,320,2048)
 return texture(g.canvas,false,8)
}
export function approachMark(scene,t,clock){
 const mat=basic('#ffffff',{map:motif(t.id),side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.hemClock=clock
  shader.fragmentShader='uniform float hemClock;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   float twinkle=pow(.5+.5*cos(14.157*vMapUv.y-hemClock*4.41),6.);
   diffuseColor.rgb*=1.11+twinkle*.64;
   diffuseColor.a*=.83+.17*twinkle;
  `)
 }
 mat.customProgramCacheKey=()=>'braidedSilk'
 const place=f=>{
  const run=clamp((f.shape.approach||94)*.826,68,117)
  surface(scene,mat,4,81,(u,v)=>{
   let s=f.s-1-run*(1-v)
   let initial=f.split-.98
   let line=mix(initial,f.inset,.933*smooth(v,0,.983))
   let w=2.57*(.488+.526*Math.sin(v*2.203))
   let p=t.sample(s,f.side*line+(u-.5)*w,.041)
   return [p.x,p.y,p.z]
  })
 }
 return {place,dispose(){mat.map.dispose();mat.dispose()}}
}
