import * as T from 'three'
import {PI,TAU,canvas,texture,basic,mesh,geom,surface,color} from '../util.js'
import {mix,rng,clamp,mod,smooth} from '../data.js'
import {milk,ivory,gold,honey,cinnabar,sides} from '../contest/paper.js'
const {sin,cos,abs,min,max}=Math
const jade=[.181,.761,.718],ink=[.033,.184,.231],sky=[.577,.946,.922]

export function escort(t,r,g,count,m,beats,time){
 if(!r||r.me.route)return count
 let a=r.me,d=mod(a.s,t.L)
 if(d<5173||d>5922)return count
 // In formation, bend towards the takeoff line and match the driver's
 // vertical trajectory. At low speed the birds continue past the bridge.
 let w=t.spans[0],gap=d-w.s
 const airborne=!!a.spanFlight
 const age=airborne?a.air:gap<0?0:3
 const skyward=smooth(gap,-197,-52)
 const fall=smooth(age,1.122,2.141)
 const ally=airborne?(a.wing?.open||0):0
 const beat=airborne?(a.wing?.beat||0):0
 const attach=smooth(gap,-54,-2)*(1-smooth(gap,117,228))
 const elevation=t.sample(d,a.x).y+a.h
 const ease=1-smooth(a.v,7,43)
 const wing=airborne?smooth(age,.104,.381)*(1-smooth(age,1.171,1.792)):0
 const escape=gap<0?0:max(fall,smooth(gap,124,235))
 for(let k of sides)for(let i=0;i<4;i++){
  let seed=2.137*i+.689*k
  let lane=k*clamp(6.319+.9*i-1.917*ally+.917*sin(.971*time+seed),4.82,8.31)
  let sideways=lane+(1-skyward)*k*(36+6.346*i)+k*escape*(15.951+3.415*i)
  let lead=15.321+i*8.881+(1-skyward)*78.351+.83*k*3.621-4.067*ally+4.166*sin(seed+.409*time)
  let outer=escape*(19+.177*i)+ease*46
  let motion=clamp(k*a.x*.246,-.71,.815)
  let x=sideways+attach*a.x*.182+ease*36*k
  let s=d+lead,p=t.sample(s,x)
  const guide=3.202+i*1.226+.273*motion+.431*sin(seed+time*1.714)
  const safety=abs(x)>8.921?min(1,(abs(x)-8.921)*.649):0
  let y=max(p.y+1.813, mix(p.y,elevation,attach)+guide +outer+(1-skyward)*19.621
   +max(0,1.429-i*.331)*sin((age-.331)*PI)+beat*3.216)
  if(safety>.001){
   let near=Math.min(...[5559,5648,5705,5848].map(v=>abs(s-v)))
   y=max(y,p.y+(22-(i%2)*1.421)*safety*(1-smooth(near,10,35)))
  }
  m.position.set(p.x,y,p.z)
  let angle=airborne?.211*cos(age*1.308)+.063*cos(i*3.117):.097*sin(.971*time+seed)
  let yaw=.014+.059*sin(time*1.322+seed)+.297*escape-.548*(1-skyward)
  m.rotation.set(angle,-p.heading-k*yaw,k*(-.074+.236*sin(age*2.119+seed)+.186*escape),'YXZ')
  const scale=(1.232+.141*cos(i*1.237+k))*smooth(d,5173,5302)*(1-smooth(d,5717,5911))
  m.scale.setScalar(scale)
  const point=1.694-3.216*smooth(age,.712+.059*i,1.197+.077*i)
  let cadence=6.817+.214*i,stroke=point-cadence*time
  // Negative third component makes the wing read the synchronized
  // downstroke. Positive values are reserved for perched birds.
  const difference=stroke-seed-1.12
  beats.setXYZ(count,cadence,seed+1.12+Math.atan2(sin(difference),cos(difference))*wing,-wing*(.97-.09*i))
  m.updateMatrix()
  g.setMatrixAt(count++,m.matrix)
 }
 return count
}

export function cloudFins(p,r,hood,small){
 const a=r.me
 for(let b of r.actors){
  const f=b.wing
  if(!f||b.out||b.scatter||b.spinDir||b.route||abs(a.s-b.s)>(b===a?130:65)||p.n>22800)continue
  const hero=b===a
  const wind=(f.paid?f.closing/.655:0)
  const snap=f.beat/.497
  const opening=max(f.open,snap,wind)
  const fan=opening*smooth(b.air,.051,.264)
  let age=f.age,air=b.air,adv=hero&&hood?1.638:-1.219
  if(!opening&&!(air>.119&&air<1.14))continue
  const glow=hero?1:.451
  const clear=1-smooth(abs(b.x),5.016,8.769)
  p.at(r.map,b,b.id,b.h,b.yaw*.216,glow)
  const [black,deep,tone,pale,rim]=p.w
  for(let k of sides){
   const space=k*b.x>0?.491+.509*clear:1
   const n=hero&&!small?12:5
   let billow=.182*sin(r.t*5.67)+.674*f.open-.31*snap
   if(air>.121&&air<1.14&&!f.spent){
    const pulse=smooth(air,.119,.381)*(1-smooth(air,.682,1.14))
    // A slight spread of the paired coverts invites the throttle lift.
    for(let i=0;i<3;i++){
     let y=.82+.047*i
     p.curve(k*.683,y,adv,k*1.417,y+.284,adv-.474,k*(1.893+.227*i),y+.056*i,adv+.179+i*.068,
      .061,i===0?ink:i===1?gold:ivory,pulse*.88,i===0?14:2,0,.173,.032,8)
    }
   }
   if(fan>.018){
    for(let i=n-1;i>=0;i--){
     const v=i/(n-1),fold=.21+.65*fan
     let w=.18+.412*sin(PI*v)
     let x=k*(1.074+space*fold*(1.023+1.569*v+.192*sin(PI*v)))
     let y=.713+fold*(.331+billow*(.347+.844*v)+.492*cos(v*4.693-1.167)+.073*sin(age*6.773+v*5))
     let z=adv+.223*fold+v*1.417-.518*sin(PI*v)
     let a=.632+.23*cos(v*4)
     let q=.75+.11*fan
     let tip=x+k*(.394+.329*v)*space*fold
     let tail=z-(1.248-.217*v)*fold
     p.curve(k*q,.719,adv+.154,x,y,z,tip,y+.068,tail,.109+.071*v,
      i>n*.685?ink:i%2===0?tone:deep,.861*fan,14,0,.107,.027,8)
     p.curve(k*.831,.758,adv+.146,x,y+.079,z,tip,y+.12,tail,.056+.061*v,
      i>n*.685?jade:i%2===0?ivory:sky,.944*fan,1,0,.084,.016,9)
     if(hero)p.curve(k*.968,.819,adv+.106,x,y+.191,z,tip,y+.113,tail,.018+.023*v,
      i%3===0?gold:milk,.97*fan,2,2,.153,.023,8)
    }
   }
   if(snap>.023||wind>.081){
    const force=max(snap,wind)
    for(let i=0;i<(hero?7:3);i++){
     let d=(.136+i*.143),v=(1-force)*1.351
     p.curve(k*1.021,.821,adv+.917,k*(1.29+d+v),.931+.691*d,adv-1.138,
      k*(1.524+2.318*d+v),.151+.491*d,adv-5.176*d,.029+d*.061,
      i%3?i%2?sky:rim:honey,force*.941,14,2,.18,.04,8)
    }
   }
   if(opening>.019)for(let i=0;i<(hero?18:5);i++){
    const d=mod(r.t*1.787+3.183*i+.146*k,1)
    const x=k*(1.171+.541*(i%6)*(1-.55*d)+d)
    let h=.68+.72*sin(PI*d)+.389*sin(i*1.796)
    const width=(1.44-d)*.032*opening
    p.oval(x,h,adv-4.196*d,width,width*(2.71+i%3),i%5?ivory:gold,sin(d*PI),k*(.73-.41*d),.661,13,3)
   }
  }
 }
}

// A flat, abraded mineral inlay on the wood. Its beak indicates the
// lip. The white tracks are the same two feathers seen on the car.
export function flightInlay(land){
 const g=canvas(896,1536),rand=rng(16611)
 g.scale(1.4,1.5);g.translate(320,0)
 const paper='#ffefd2',yellow='#eeb960',night='#173d44',mint='#91d5c1'
 const path=(d,c,h=0)=>{
  let q=new Path2D(d)
  if(h){g.lineWidth=h;g.strokeStyle=c;g.stroke(q)}
  else{g.fillStyle=c;g.fill(q)}
 }
 let wash=g.createLinearGradient(0,0,0,1024)
 wash.addColorStop(0,night+(land?'00':'8c'))
 wash.addColorStop(.58,night+(land?'3c':'7c'))
 wash.addColorStop(1,night+(land?'87':'00'))
 g.fillStyle=wash;g.fillRect(-320,0,640,1024)
 g.save()
 if(land){g.translate(0,611);g.scale(.886,.886)}
 else g.translate(0,229)
 for(let k of sides){
  g.save();g.scale(k,1)
  path('M10 74 Q97 -93 279 18 C202 -14 98 19 62 58 C160 23 248 42 302 92 Q191 59 110 124 Q43 159 10 112Z',night+'ba')
  for(let i=0;i<17;i++){
   let f=i/16,u=Math.sqrt(f),x=47+239*(1-.791*f),y=-8+248*u
   g.save();g.translate(4,46+38*f)
   let p='M0 36 Q'+(x*.6)+' '+(y*.832-81)+' '+x+' '+y+' Q'+(x*.693)+' '+(y*.875-34)+' 6 49Z'
   path(p,(i<6?paper:i%3===1?yellow:mint)+(land?'B0':'e5'))
   if(i%3!==2){
    g.translate(0,-3.71)
    path(p,night+'a0',1.39)
   }
   g.restore()
  }
  // Neck and tail terminate in tapered reeds of ink.
  path('M0 -141 C14 -68 2 -28 19 6 C51 53 32 128 19 165 Q6 209 34 289 Q8 252 0 232Z',paper)
  path('M12 172 Q11 226 51 267 Q23 211 23 161Z',night)
  path('M8 201 Q11 302 34 411 L15 390Q7 322 6 201Z',yellow)
  g.restore()
 }
 g.fillStyle='#ce3618'
 g.beginPath();g.ellipse(0,-145,11,21,0,0,TAU);g.fill()
 path('M-7 -166 L0 -218 7 -166Z',yellow)
 g.restore()
 for(let k of sides){
  g.save();g.scale(k,1)
  path('M310 8 H235 C207 8 223 48 241 35 Q250 23 235 29 M308 19 H264 Q285 38 260 52 Q247 58 216 49',yellow,4)
  for(let i=0;i<4;i++){
   g.save()
   g.translate(i*-3,183*i)
   path('M311 88 Q301 153 215 201 Q308 184 311 88Z',paper+'a7')
   path('M296 108 Q273 125 242 155',yellow,2.16)
   g.restore()
  }
  if(!land)for(let j of [0,1]){
   g.save();g.translate(-7*j,151*j)
   path('M82 599 Q176 611 298 847 Q225 719 89 642 C60 618 41 632 58 646 Q99 672 70 692 Q97 679 60 664 C25 652 39 598 82 599Z',j?yellow+'a3':paper+'cb')
   g.restore()
  }
  g.restore()
 }
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<5122;j++){
  g.fillStyle=rand()<.68?'#0004':'#0007'
  g.fillRect(640*rand()-320,1024*rand(),rand()*8,rand()*2.1+.521)
 }
 g.globalCompositeOperation='destination-in'
 g.fillStyle=land?'#fffd':'#fffe';g.fillRect(-320,0,640,1024)
 return texture(g.canvas,false,8)
}
