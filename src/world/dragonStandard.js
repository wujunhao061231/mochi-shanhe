import * as T from 'three'
import {threadFlowers} from './threadFlowers.js'
import {kingfisher} from './kingfisher.js'
import {dragonFleet} from './dragonFleet.js'
import {gun,post,headStart,runningSide,windowSpan} from '../dragonRace.js'
import {canvas,texture} from '../util.js'
import {mod,smooth,rng} from '../data.js'

// A gold wake washed directly onto the deck. The nose is at the
// scoring line, the two open tails indicate the lane where a following
// car can borrow speed. No object circles the car or floats at eye level.
function riverGold(){
 const g=canvas(512,1024),R=rng(84754)
 const pale='#fff1ac',deep='#562512',red='#bc3417',gold='#ffc35b'
 for(let k of [-1,1]){
  g.save();g.translate(256,0);g.scale(k,1)
  const draw=(d,color,width,fill)=>{
   let p=new Path2D(d)
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(color){g.lineWidth=width;g.strokeStyle=color;g.stroke(p)}
  }
  draw('M0 18 C126 71 201 170 180 287 C168 360 76 486 131 630 C44 468 126 378 134 269 Q154 119 0 62Z',deep,5,red)
  draw('M0 21 C110 72 166 127 170 251 C175 374 92 463 126 615 C82 457 139 372 146 266 Q166 120 0 46Z',gold,4,pale)
  draw('M7 83 C97 237 48 237 100 304 C129 334 151 255 96 234 C136 244 124 291 110 285 C89 280 105 232 110 216 Q128 151 7 83Z',gold,5,gold)
  draw('M0 119 Q92 185 69 298 Q63 346 100 366 Q69 358 59 318 C34 249 64 245 0 119Z',deep,3,pale)
  draw('M106 113 Q243 190 191 367 Q169 438 166 473 C157 412 243 288 169 191 Q133 141 106 113Z',gold,4,gold)
  draw('M236 312 C226 454 125 457 149 594 C178 742 102 834 115 983 Q97 859 127 755 Q156 611 125 579 C98 459 203 445 236 312Z',deep,3,gold)
  draw('M208 401 Q119 476 164 601 C204 700 122 845 137 897',pale,5)
  for(let j=0;j<139;j++){
   let y=76+878*R(),x=155+34*Math.sin(y*.019)+(R()-.5)*103
   let a=1.41+R()*2.56
   g.fillStyle=j%2?pale:'#f6ad45b9'
   g.beginPath();g.ellipse(x,y,a*.746,a*4,.31*Math.cos(y*.019),0,Math.PI*2);g.fill()
  }
  g.restore()
 }
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<2064;i++){
  g.fillStyle='rgba(8,5,2,'+(.061+.54*R())+')'
  g.fillRect(512*R(),1024*R(),.51+2.41*R(),R()*29)
 }
 g.globalCompositeOperation='destination-in'
 const fade=g.createLinearGradient(0,0,0,1024)
 fade.addColorStop(0,'#fff');fade.addColorStop(.37,'#fffe');fade.addColorStop(.89,'#fff4');fade.addColorStop(1,'#fff0')
 g.fillStyle=fade;g.fillRect(0,0,512,1024)
 return texture(g.canvas,false,8)
}
function gildedWake(o){
 const {t}=o
 const rows=23
 const surface=new T.PlaneGeometry(1,1,2,rows)
 const pos=surface.attributes.position.setUsage(T.DynamicDrawUsage)
 const mat=new T.MeshBasicMaterial({map:riverGold(),transparent:true,opacity:.92,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1.11,polygonOffsetUnits:-1})
 const shape=new T.Mesh(surface,mat)
 shape.name='金明水纹';shape.frustumCulled=false;shape.userData.noReflection=true
 shape.visible=false;shape.renderOrder=1
 o.scene.add(shape)
 let p={}
 return r=>{
  shape.visible=false
  if(!r)return
  const a=r.me,d=mod(a.s,t.L),lap=Math.floor(a.s/t.L)
  if(d<gun-129||d>post+38||a.route)return
  let h=a.standard
  if(h&&h.lap!==lap)h=null
  if(!h&&d<gun&&a.v>16&&r.regatta?.length){
   const eta=(gun-d)/a.v
   h=r.regatta.find(q=>q.lap===lap&&r.t-q.t+eta<windowSpan)
  }
  const time=r.t,age=h?time-h.t:0
  const final=h?.endTime!=null?time-h.endTime:-1
  if(final>.454)return
  const leader=final>=0?h.finish:(h?h.leader:-1)
  const bearer=leader>=0?r.actors[leader]:null
  const front=bearer?bearer.s-h.origin:h?h.line:gun+headStart
  const x=bearer?bearer.x:runningSide(age)
  const gap=front-d
  if(gap< -6||gap>135)return
  const own=bearer===a,tail=own?4.68:bearer?13.13:24.74
  const w=own?2.293:bearer?2.986:3.237
  const f=own?.363:bearer?.702:.94
  mat.opacity=f*(1-smooth(gap,86,134))*(1-smooth(final,.13,.45))*(.952+.048*Math.cos(time*5.126))
  const base=front+(own?1.647:0)
  for(let i=0;i<=rows;i++){
   let q=i/rows
   const s=base-q*tail
   const ripple=(.081+.123*q)*Math.sin(q*8.371+time*4.194)
   t.sample(s,0,0,p)
   const reach=Math.min(w,p.width-.414)
   const aim=Math.max(-p.width+reach,Math.min(p.width-reach,x+ripple))
   for(let j=-1;j<=1;j++){
    t.sample(s,aim+j*reach,.041,p)
    pos.setXYZ(i*3+j+1,p.x,p.y,p.z)
   }
  }
  pos.needsUpdate=true;shape.visible=true
 }
}
export function goldLake(o){
 if(o.t.id!==1)return
 kingfisher(o)
 const flag=gildedWake(o),boats=dragonFleet(o),flowers=threadFlowers(o)
 return (r,eye,prefs)=>{if(!r)return;flag(r);boats(r.t,eye);flowers(r,eye,prefs)}
}
