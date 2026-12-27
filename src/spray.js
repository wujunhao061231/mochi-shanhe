import {clamp,smooth,rng,mod} from './data.js'
import {canvas,TAU,PI} from './util.js'
import {coverAt} from './shelter.js'

// Sample the whole falling ribbon, including the part a flying car can
// pass beside. The wet footprint on the ground dries out more slowly.
export function fineSpray(t,car){
 const f=t.falls,s=mod(car.s,t.L)
 if(!f?.length||!f.some(q=>q.lane===car.route&&Math.abs(s-q.s)<134))return null
 let p=t.sample(s,car.x,1.27+(car.h||0),{},car.route)
 let max=.015,result=null
 for(let source of f){
  if(source.lane!==car.route||Math.abs(s-source.s)>134)continue
  let {banks}=source
  if(!banks)continue
  for(let i=1;i<banks.length;i++){
   let a=banks[i-1],b=banks[i]
   let u=b.x-a.x,v=b.y-a.y,w=b.z-a.z
   let h=((p.x-a.x)*u+(p.y-a.y)*v+(p.z-a.z)*w)/Math.max(.01,u*u+v*v+w*w)
   h=clamp(h)
   let dx=a.x+h*u-p.x,dy=a.y+h*v-p.y,dz=a.z+h*w-p.z
   let r=a.r*(1-h)+h*b.r
   const dist=Math.hypot(dx,dy,dz),edge=dist-.48*r
   let thickness=(1-smooth(edge,1.85,11.27+1.56*r))*(source.gain||1)
   if(thickness<=max)continue
   max=thickness
   const pan=(dx*p.right+dz*p.sin)/Math.max(.1,dist)
   result={pan:clamp(1.43*pan,-1,1),power:clamp(max)*(1-coverAt(t,s,car.route,car.x)),edge}
  }
 }
 return result
}
function dew(){
 let g=canvas(80)
 g.translate(40,40)
 const lens=g.createRadialGradient(4,7,8,0,0,36)
 lens.addColorStop(0,'#c7ebfa0c');lens.addColorStop(.58,'#bdd8da0f')
 lens.addColorStop(.816,'#182a3638');lens.addColorStop(.961,'#1f2c314a');lens.addColorStop(1,'#14232b02')
 g.fillStyle=lens;g.fillRect(-40,-40,80,80)
 const moon=g.createRadialGradient(3,24,.3,0,17,31)
 moon.addColorStop(0,'#fffdecdf');moon.addColorStop(.527,'#d7fbff7a');moon.addColorStop(1,'#a4d9ed00')
 g.fillStyle=moon;g.beginPath();g.ellipse(1,13,28,17,0,0,TAU);g.fill()
 g.lineCap='round';g.beginPath();g.arc(2,1,26,-2.973,-1.37)
 g.lineWidth=4.9;g.strokeStyle='#f7fafdce';g.stroke()
 g.beginPath();g.arc(-15,-17,5.48,0,TAU);g.fillStyle='#fffeee';g.fill()
 g.beginPath();g.arc(24,-11,2.93,0,TAU);g.fillStyle='#d6f6ffcc';g.fill()
 return g.canvas
}
export function spindrift(track){
 if(track.id!==5&&track.id!==6&&track.id!==4)return null
 const glass=dew(),R=rng(99278)
 let list=[],rest=0,lastCam=-1,last=-500
 return (g,w,h,dt,a,prefs,reverse)=>{
  const inside=prefs.camera===3&&!reverse
  const rain=track.id===4&&inside
  if(!prefs.fx||reverse||lastCam!==prefs.camera||Math.abs(a.s-last)>66){list.length=0;rest=0}
  last=a.s;lastCam=prefs.camera
  if(!prefs.fx||reverse)return
  dt=Math.min(dt,.117)
  const wet=rain?{pan:0,power:.157*(1-coverAt(track,mod(a.s,track.L),a.route,a.x))}:fineSpray(track,a)
  let v=clamp(a.v/83)
  if(wet&&dt&&wet.power>0){
   rest+=(inside?232:154)*dt*(.21+.79*v)*wet.power
   for(;rest>=1;rest--){
    if(list.length>97){rest=0;break}
    let side=(R()-.5<wet.pan*.44)?1:-1
    let x=(.161+R()*.309)*side,y=inside?.145+R()*.396:.085+R()*.614
    let size=1.6+R()**3*(inside?9.986:6.35)
    let linger=R()*(inside?.624:.301)+.187
    list.push({x,y,z:0,age:0,size,linger,slip:R()**2,twist:.53*(R()-.5),shade:rain?.641:.94})
   }
  }
  if(!list.length)return
  g.save()
  for(let i=list.length-1;i>=0;i--){
   let p=list[i]
   p.age+=dt
   let f=p.age/p.linger
   if(f>=1||Math.abs(p.x)>.51||p.y<.016){list[i]=list.at(-1);list.pop();continue}
   let tired=smooth(f,.06,.61),rate=(.141+.548*p.slip)*v*p.size*.161*tired
   p.z+=dt*rate
   p.y+=dt*(.062*p.slip-rate*.637)
   p.x+=dt*(rate*p.x*.961-a.steer*.022*tired*v)
   let end=1-smooth(f,.36,1)
   g.globalAlpha=p.shade*(inside?.662:.535)*smooth(f,0,.055)*end
   let d=p.size*(.66+.44*end),s=d*(1+.347*p.slip+rate)
   g.save();g.translate((.5+p.x)*w,h*p.y);g.rotate(p.twist+p.x*1.28)
   if(rate>.055)g.drawImage(glass,-d*.357,0,d*.714,d*rate*6)
   g.drawImage(glass,-d,-s,2*d,2*s);g.restore()
  }
  g.restore()
 }
}
