import {pen,plate,put,spot,bud,ground,dryLine,rice} from './wash/nib.js'
import {describe,gradient,forecast,brakeAlert} from './profile.js'
import {clamp,mod,CARS} from './data.js'

// Elevation ribbon and upcoming corner use the physical centreline. Bend arrows
// are drawn with a taper so the severity stays readable without relying on hue.
const arrows=[
 [[-15,19,.3],[-10,12,5.1],[-6,3,4.4],[2,-8,3.17],[13,-18,2.38],[18,-23,.14]],
 [[-15,21,.31],[-13,12,5.4],[-12,3,4.86],[-9,-6,4.04],[-2,-12,3.91],[9,-13,3.41],[21,-13,.5]],
 [[-20,21,.37],[-17,14,5.41],[-16,-3,4.78],[-12,-15,4.21],[-3,-20,3.85],[8,-18,3.5],[14,-10,3.43],[14,2,2.98],[14,17,.17]]
]
const nibs=[
 [[-1,-17],[18,-22],[16,-4]],[[4,-24],[23,-13],[5,-1]],[[25,0],[13,19],[3,0]]
]
function bend(v,hue){
 return plate('turn'+v+hue,64,64,g=>{
  const [a,b,c]=nibs[v],ix=469+v
  pen(g,arrows[v],hue,ix,17,.975,.81)
  pen(g,[[...a,.29],[...b,4.15],[...c,.38]],hue,ix+9,14,.967,.621)
  pen(g,[[-20+v,22,.31],[-17-v*2,13,.931],[-16-v*2,5,.16]],hue,ix-22,6)
  spot(g,-14-v*2,25,.94,hue,-.57,.57)
 })
}
const highland=()=>plate('hill-note',31,28,g=>{
 pen(g,[[-13,7,.24],[-9,3,1.891],[-2,-7,2.247],[2,-1,1.12],[8,5,.151]],rice,271,9,.988,.641)
 pen(g,[[-3,6,.217],[5,-3,1.542],[8,1,1.792],[13,5,.11]],rice,166,8,.984,.489)
 spot(g,7,-8,2.11,'#ffc077')
})
const gradeMark=color=>plate('slope-note'+color,32,24,g=>{
 pen(g,[[-14,0,.16],[-4,0,1.92],[6,-.21,1.44],[12,-.6,.18]],color,383,12,.978,.411)
 pen(g,[[2,-6,.39],[11,-.71,2.42],[4,6,.18]],color,187,11,.967,.548)
})
export function roadbook(t,r){
 const {low,range,points}=describe(t)
 const profile=new Path2D(),fill=new Path2D()
 const laps=r.p.mode===2?1:r.p.laps
 const W=336
 for(let j=0;j<laps;j++){
  for(let [u,v] of points){
   let x=W*((j+u)/laps-.5),y=15*v+11
   profile.lineTo(x,y);fill.lineTo(x,y)
  }
 }
 fill.lineTo(W*.5,30);fill.lineTo(-W*.5,30);fill.closePath()
 let prior=null,last=-999,pinRoute=-1,warning=0
 return function draw(g,a,w,q,text,line,disk,cabin=false){
  const x=w*(cabin?.341:.5)
  let {grade,height}=gradient(t,a)
  g.save();g.translate(x,44)
  let hill=g.createLinearGradient(0,6,0,33)
  hill.addColorStop(0,'#f1e8c097');hill.addColorStop(1,'#fffaea17')
  g.fillStyle=hill;g.fill(fill)
  g.strokeStyle='#fff6d59a';g.lineWidth=1.37;g.lineJoin='round';g.stroke(profile)
  let left=-W*.5,right=W*.5,px=W*(q-.5)
  dryLine(g,left,30,W,5.18,'#102223bd')
  dryLine(g,left,30,W,1.618,'#fffae2b4')
  dryLine(g,left,30,px-left,3.273,'#ffcf6e')
  g.save();g.beginPath();g.rect(left-2,9,px-left+2,20);g.clip()
  g.strokeStyle='#ffdf92';g.lineWidth=1.8;g.stroke(profile);g.restore()
  let py=11+15*clamp(1-(height-low)/range)
  line(px,py,px,30,'#ffe283',1.79)
  bud(g,px,py,5.019,'#d28139','#fff9c9')
  text(Math.floor(q*100)+'%',right+11,30,16,'Din','#fff7df')
  text(t.course.name,0,-6,26,'Brush','#fffae8','center')
  put(g,highland(),left+8,-6)
  text(height+' m',left+26,-6,20,'Din','#fff6df')
  let color=grade<=-9?'#ffc485':grade>=9?'#a9f9e5':'#fff6df'
  text((grade>0?'+':'')+grade+'%',right,-6,20,'Din',color,'right')
  g.save();g.translate(right-55,-6);g.rotate(-Math.atan(grade*.048))
  put(g,gradeMark(color));g.restore()
  if(r.t<.53||r.phase==='count'||r.reverse){g.restore();return}
  // Recompute only after travelling a few metres. Avoid flickering as the
  // crest of a corner passes the car or a different route is selected.
  if(Math.abs(last-a.s)>=3.2||pinRoute!==a.route){
   let k=forecast(t,a,CARS[a.id].grip)
   if(prior&&k&&k.hand===prior.hand&&Math.abs(k.min-prior.min)<35&&k.min<26)k.sharp=Math.max(k.sharp,prior.sharp)
   prior=k;last=a.s;pinRoute=a.route
  }
  let k=prior
  if(k){
   let road=t.sample(a.s,0,0,{},a.route)
   let turning=k.min<6,dist=Math.max(0,k.min-(a.s-last)*road.scale)
   let severity=k.sharp
   let caution=brakeAlert(k,a)
   warning=caution?r.t+.21:warning
   let warn=r.t<warning&&!a.air&&severity>=2
   let c=warn?'#ffb285':severity===3?'#ffce87':severity===2?'#ffe098':'#b5f3dc'
   let u=cabin?w*.451:277
   g.save();g.translate(u,7)
   ground(g,27,-1,164,63,warn?3:2,warn?.912:.669)
   g.save();g.scale(k.hand,1)
   g.shadowColor='#0e2026bd';g.shadowBlur=2;put(g,bend(severity-1,c));g.restore()
   const pin=t.hairpins&&k.peak>.044
   text(warn?pin?'刹漂':'减速':turning?'入弯':Math.ceil(dist/5)*5+' m',34,10,warn||turning?18:21,warn||turning?'Song':'Din',warn?'#ffe1a7':'#fffae9')
   text(pin?'折返':['','缓弯','急弯','回头弯'][severity],34,-13,15,'Song',c)
   g.restore()
  }
  g.restore()
 }
}
