import * as T from 'three'
import {PI,TAU,basic,blobTexture} from '../util.js'
import {rng,smooth,mod,mix,clamp} from '../data.js'
import {shoals,twoLit,lightsOn,fishGuide,jumpFish} from '../lanternSwim.js'
import {apron,flank} from '../leaps.js'
import {fishSchool} from './glowingFish.js'

const {sin,cos,min,max,abs,sqrt,hypot,atan2}=Math
const sides=[-1,1]

// A brush tail fades over its own arclength. It follows the same piece
// of the street as its lantern and can vanish without leaving a decal.
export function filament(o,lanes=139){
 const m=19
 const positions=new T.BufferAttribute(new Float32Array(lanes*(m+1)*2*3),3).setUsage(T.DynamicDrawUsage)
 const dye=new T.BufferAttribute(new Float32Array(lanes*(m+1)*2*4),4).setUsage(T.DynamicDrawUsage)
 const ix=[]
 for(let j=0;j<lanes;j++)for(let i=0;i<m;i++){
  const base=(j*(m+1)+i)*2
  ix.push(base,base+1,base+2,base+1,base+3,base+2)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',positions);g.setAttribute('color',dye);g.setIndex(ix)
 const holder=new T.Mesh(g,basic('#fff',{vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 holder.material.onBeforeCompile=sh=>{
  sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   #ifdef USE_COLOR_ALPHA
    vColor.a*=smoothstep(.831,3.237,-mvPosition.z);
   #endif
  `)
 }
 holder.material.customProgramCacheKey=()=>'strandsAtEye'
 const pigment=['#ffb44a','#50dfce','#ffe8a1','#e34e28'].map(c=>new T.Color(c))
 holder.frustumCulled=false;holder.visible=false;holder.renderOrder=6;o.scene.add(holder)
 let active=0
 function brush(pt,dx,dz,color,size,opacity,phase,edge=0){
  if(active===lanes||opacity<.019||size<=0)return
  const dye0=pigment[color]
  for(let i=0;i<=m;i++){
   let u=i/m,sway=.821+.126*sin(phase+u*TAU*2.172)
   let p=pt(u),w=size*(.245+.891*sin(PI*sqrt(u)))*sway
   const dt=active*(m+1)*2+i*2
   const offset=.072*sin(u*TAU*1.37+phase)*sqrt(u)
   for(let j=0;j<2;j++){
    let k=2*j-1
    positions.setXYZ(dt+j,p.x+dx*(offset+k*w),p.y+edge*k*w,p.z+dz*(offset+k*w))
    dye.setXYZW(dt+j,dye0.r,dye0.g,dye0.b,opacity*(1-u)**1.564*sway)
   }
  }
  active++
 }
 function end(){
  g.setDrawRange(0,active*m*6);positions.needsUpdate=dye.needsUpdate=holder.visible=active>0
  active=0
 }
 return {brush,end}
}
function twins(o,school,draw,r,s){
 const t=o.t,time=r.t,mask=lightsOn(r.me,t),me=r.me
 const ready=twoLit(mask),hood=r.p.camera>=2
 const tmp={}
 for(let [i,spot] of shoals.entries()){
  const d=spot.s-s
  if(d>224||d< -66)continue
  let lit=mask&(1<<i),age=lit&&me.carpWhich===i?time-me.carpSpark:88
  let spring=smooth(age,0,.617)*(1-smooth(age,.689,1.38))
  let step=time*1.716+i*2.182
  let glow=lit?1.21+.776*spring:.911+.114*cos(step)
  for(let j=0;j<6;j++){
   let k=(j&1)?1:-1,n=Math.floor(j/2)
   const f=step-.726*n
   let x=(n===0?4.366:5.832)*k*cos(f*.517)+.426*spot.x
   let h=6.587+(k<0?.011:1.319)+.712*sin(f)*k+n*.351+2.93*spring
   let along=spot.s+6+11.6*n+6.338*sin(f*.517)+k*3.771
   const p=t.sample(along,x,h,tmp)
   let a=-p.heading+(k>0?PI*.5:-PI*.5)+.686*sin(.844*f)+.209*n
   let scale=[.894,.574,.408][n]
   school[(j+i+(n===2?1:0))%2].send(p,a,scale,i*19+j,glow,n?.27:lit?.7:0,.281*k*cos(f)+.28*spring,.123*k*sin(f*.813),3.651+.217*j)
   if(n===0)for(let l of [0,1]){
    const q=t.sample(along,x,h)
    const side=sin(a),fwd=cos(a)
    draw(u=>{
     let tail=scale*(1.263+u*9.487+1.691*l)
     return {x:q.x+tail*side+fwd*.404*sin(f-u*7.892)*u,
      y:q.y+(.21-.394*l)*scale+u*.944*sin(u*7.779-f+l*.736)+u*tail*.073,
      z:q.z+tail*fwd-side*.404*sin(f-u*7.892)*u}
    },.36*fwd,-.36*side,l===0?2:i%2?1:0,l?.147:.062,.76,f,1)
   }
  }
 }
 if(!mask||s<3286||s>3829)return
 let age=time-me.carpSpark
 const both=ready?2:1
 for(let j=0;j<both;j++){
  let k=j?1:-1
  let turn=smooth(age,.015,.598),stage=smooth(s,3710,3802)
  let active=1-smooth(s,3796,3826)
  const offset=k*(2.569+.377*sin(age*4.341+k))
  let ahead=mix(7.241,hood?3.714:1.813,turn)+(ready?16.1:5.421)*stage
  const follow=d=>mix(me.x,fishGuide(s+d),stage)
  let x=clamp(follow(ahead)+offset,-7.716,7.716),y=1.134+.293*sin(time*6.181+k)+1.179*(1-turn)+2.912*stage
  const q=t.sample(s+ahead,x,y)
  let size=(hood?.284+.097*stage:.334+.109*stage)*active*(.919+.213*(1-turn))
  school[j].send(q,-q.heading+k*.431*cos(4*time+k),size,27+j,1.139+.33*(1-turn),.319,.137*smooth(s,3722,3789),k*.236*cos(time*4.714),6.681)
  for(let h=0;h<2;h++){
   draw(u=>{
    const d=ahead-size*(1.33+u*16)
    let xx=clamp(follow(d)+offset+k*(.186+.671*u)*sin(-5*time+u*7.117+h*.73),-8.7,8.7)
    return t.sample(s+d,xx,y+.156*h-.246*u+.277*sin(5.216*u-time*3.716),tmp)
   },q.right,q.sin,h===1?2:j,h===1?.023:.073,(h?.57:.841)*active,j+time,.481)
  }
 }
}
// Red and blue lanterns split around the lane and dart over the player's
// shoulders. A missed row still leaves a clear, viable lower road.
function aboveRoofs(o,r,s,school,draw){
 const t=o.t,time=r.t,a=r.me,glide=a.lanternRide
 if(!glide||s<3822||s>4079||!a.air)return
 const fade=smooth(a.air,0,.269)*(1-smooth(s,3961,3999))*(1-smooth(a.air,3.34,3.87))
 const scratch={}
 for(let j=0;j<10;j++){
  let k=j%2?1:-1,m=j>>1,seed=m*1.173+k*.816
  const cycle=time*2.793-seed
  let lead=5.343+6.673*m+2.291*cos(cycle*.667+k),size=(m<2?.637:.63-m*.044)*fade
  let angle=time*2.285+seed
  let x=clamp(a.x*.231+fishGuide(s+lead)*.513+k*([4.26,7.72,4.71,8.665,3.59][m]+.891*cos(angle)),-10.87,10.87)
  const h=a.h+[.728,3.376,1.418,.041,3.681][m]+.943*cos(angle+k)+.17*m+.071*lead*a.pitch
  const p=t.sample(s+lead,x,h)
  let level=1.087+.114*sin(angle*.912)
  school[(j+m)%2].send(p,-p.heading+k*(.227+.383*sin(angle)),size,11+j,level,m%4===2?.639:.163,.117*cos(angle)-.08*sin(1.67*angle),k*.337*cos(angle),6.336)
  if(m>4)continue
  for(let l=0;l<3;l++){
   let phase=l*2.944+angle
   const rate=(m===0?11.79:16.34)+l*1.527
   draw(u=>{
    let off=u*(.731*m+.714)*sin(angle+u*4.913-.56*l)
    let x1=x+off+.171*sin(phase+u*7.641)
    let d=lead-rate*u-size*1.431
    let y=h+.158*(l-1)-.587*u+.316*sin(phase*.742+u*8)
    return t.sample(s+d,x1,y,scratch)
   },p.right,p.sin,l===2?2:(j+m)%2,l===1?.218:l===2?.041:.084,(l===1?.198:.71)*fade,phase,.498)
  }
 }
}
function gullies(o,r,s,school,draw){
 if(s<3852||s>4355)return
 for(let i=0;i<19;i++){
  let u=i/18,base=4057+u*140,v=i*.886
  if(s<base-185||s>base+18)continue
  let f=.92*r.t-v,x=9.735*cos(v*.782-r.t*.53),h=9.799+1.197*sin(f*1.463)
  let p=o.t.sample(base+cos(f)*2.437,x,h)
  let angle=atan2(5.311*sin(v*.782-r.t*.53),8.741)
  school[(i/3|0)%2].send(p,-p.heading+angle,.617+sin(v*.663)**2*.278,i,1.149,.361,.237*cos(f),.136*cos(v))
 }
}
export function lanternStreet(o){
 if(o.t.id!==1)return
 const school=[fishSchool(o,false),fishSchool(o,true)]
 const trails=filament(o)
 return (r,eye,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,o.t.L)
  school[0].start(r.t);school[1].start(r.t)
  if(s>=3015&&s<=4400){
   twins(o,school,trails.brush,r,s)
   carpWind(o,r,s,school,trails.brush,prefs)
   aboveRoofs(o,r,s,school,trails.brush)
   gullies(o,r,s,school,trails.brush)
  }
  school[0].end();school[1].end();trails.end()
 }
}

function carpWind(o,r,s,school,draw,prefs){
 if(s<3634||s>3843||!twoLit(lightsOn(r.me,o.t)))return
 let strength=smooth(s,3634,3684)*(1-smooth(s,3823,3843))
 let t=r.t,mem={},ramp=o.t.jumps.find(j=>j.s===jumpFish)
 if(!ramp||strength<.01)return
 for(let k of sides){
  let p=o.t.sample(jumpFish,k*2.42-3.8,3.782+.286*cos(t*3.217+k))
  const side=k>0?1:0,phase=t*2.147+k*PI
  school[side].send(p,-p.heading+.254*k,.427*strength,64+k,1.267,0,.551+.137*sin(t*2.413),k*.38)
  let n=prefs?.fx===false?2:4
  for(let j=0;j<n;j++){
   let w=j===0?.148:j%2?.051:.026
   draw(u=>{
    let d=u*(ramp.len+48+2.4*j),f=clamp(1-d/ramp.len)
    let x=ramp.x+k*((1.842+.26*j)+.164*sin(d*.433+phase)+.932*u)
    let h=f>0?ramp.h*apron(f)*flank(ramp,x):0
    h+=.043+f*f*(.216+.412*j)+.033*sin(phase+u*16)*f
    return o.t.sample(jumpFish-d,x,h,mem)
   },p.right,p.sin,j===0?2:side,w,strength*(.741+.239*cos(t*5.613-j)),phase+j*.387,.14)
  }
 }
}

