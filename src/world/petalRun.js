import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,mod,clamp,smooth,mix} from '../data.js'
const {sin,cos,abs,min,max,pow}=Math
const brass='#ed9342',sun='#ffe98c',rice='#fff4bf',wet='#8d452a',leaf='#f6c864',jade='#478f76',salmon='#d25222'

// A leading stroke, two curved fins and thin broken lines form a school
// moving towards the lively side of each wheel. Flat on the stone. No UI.
function heading(o,w){
 const k=Math.sign(w.rate),g=new T.BufferGeometry()
 const ix=[],col=[],marks=[],R=rng(61491+w.key)
 const at=s=>w.r*k*(.314+.239*smooth(s,-114,-16))
 for(let i=0;i<5;i++){
  const long=i===0,band=Math.floor((i+1)/2)
  const n=long?88:57,edge=i===0?0:i%2?1:-1
  for(let j=0;j<=n;j++){
   let u=j/n
   let x=edge*(.732*band+.16*sin(u*19.531+i))
   let h=long?.091:band===1?.067:.031
   let s=mix(-114,-w.r-.417,u)
   let width=h*(.611+.573*R())*smooth(u,.03,.226)*(1-.57*smooth(u,.897,1))
   const left=marks.length
   for(let dir of [-1,1]){
    marks.push([s,x+dir*width,i,u,0])
    let c=new T.Color(dir>0?i%2?brass:sun:i%2?rice:brass)
    col.push(c.r*.97,c.g*.97,c.b*.97)
   }
   if(j)ix.push(left-2,left-1,left,left,left-1,left+1)
  }
 }
 const bandEnd=marks.length
 const shapes=[]
 function stroke(a,b,c,n,points,colA,colB,lo=0){
  const first=marks.length
  for(let j=0;j<=n;j++){
   let u=j/n
   for(let dir of [-1,1]){
    let [s,x]=points(u,dir)
    marks.push([s,x,a,u,b,c,lo])
    let t=new T.Color(dir<0?colA:colB),f=(.569+.563*sin(PI*u))*(dir<0?.946:1.53)
    col.push(t.r*f,t.g*f,t.b*f)
   }
   const i=first+2*j
   if(j)ix.push(i-2,i-1,i,i,i-1,i+1)
  }
 }
 for(let f=0;f<6;f++){
  for(let j of [-1,1]){
   stroke(f,1,0,14,(u,d)=>[-u*4.267,j*(.061+1.07*sin(1.982*u)+.18*sin(u*6.342)+d*(.014+.216*sin(PI*u)**.816))],sun,rice)
   stroke(f,1,1,15,(u,d)=>[-1.491-u*4.48,j*(.088+.717*sin(2.082*u)+d*(.036+.139*sin(PI*u)**.79))],brass,sun)
   stroke(f,1,2,11,(u,d)=>[-5.14-u*2.954,j*(.363+.631*sin(1.791*u)+d*(.021+.071*sin(PI*u)))],rice,brass)
  }
  stroke(f,1,3,26,(u,d)=>[.876-u*6.69,.174*sin(u*5.97)+d*(.038+.264*sin(u*PI)**.72*(1-.74*u))],brass,sun)
 }
 const pos=new T.BufferAttribute(new Float32Array(marks.length*3),3).setUsage(T.DynamicDrawUsage)
 const tones=new T.Float32BufferAttribute(col,3).setUsage(T.DynamicDrawUsage)
 g.setIndex(ix);g.setAttribute('color',tones);g.setAttribute('position',pos)
 const m=new T.Mesh(g,basic('#fff',{vertexColors:true,transparent:true,opacity:.9,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-3}))
 m.frustumCulled=false;m.visible=false;m.userData.noReflection=true
 o.scene.add(m)
 const q={},cent=o.t.sample(w.s-44)
 return (time,eye)=>{
  m.visible=(cent.x-eye.x)**2+(cent.z-eye.z)**2<212*212
  if(!m.visible)return
  for(let i=0;i<marks.length;i++){
   let [z,x,n,u,fish,l]=marks[i]
   let a=(n+time*.936)%6
   let f=fish?z-107.922+16.121*a:z
   let sway=.359*sin(f*.186-2.43*time)*(.3+.7*smooth(f,-37,-12))
   let pulse=pow(.5+.5*sin(.39*f-time*6.121),3)
   let size=fish?smooth(f,-102,-91)*(1-smooth(f,-29,-w.r-2.041)):1
   let offset=at(f)+sway+.463*sin(f*.139+k)*(.34+.66*smooth(-f,17,56))
   let drift=fish?.137*sin(5*time+u*5+a)*u:0
   let side=offset+x*size+drift*size
   let d=o.t.sample(w.s+f,side,fish?.069:.058,q)
   let heat=fish?1.137+.579*sin(l*1.17+a)**2:.296+pulse*.873
   if(fish&&size<=.002)d.y-=3.2
   pos.setXYZ(i,d.x,d.y,d.z)
   const j=i*3
   tones.setXYZ(i,col[j]*heat,col[j+1]*heat,col[j+2]*heat)
  }
  pos.needsUpdate=tones.needsUpdate=true
 }
}
function petals(o,w){
 const g=new T.BufferGeometry(),ix=[],colors=[],flights=[],R=rng(96171+19*w.key)
 const color=[rice,brass,sun,jade,salmon,leaf,salmon,sun]
 let n=0
 for(let i=0;i<103;i++){
  let a=i*TAU/103,k=i%2?1:-1
  const scale=.257+.514*R(),ratio=.32+.177*R()
  let speck=i>42
  const c=new T.Color(speck?rice:color[i%8])
  const m=speck?2:5
  flights.push([k,sin(a),cos(a),R(),R(),.234+.736*R(),scale*(speck?.377:1),ratio,m])
  for(let j=0;j<=m;j++){
   for(let h of [1.372,.821,1.012]){
    let f=h*(speck?1.573:1)*(.614+.643*j/m)
    colors.push(c.r*f,c.g*f,c.b*f)
   }
   if(j)for(let k=0;k<2;k++)ix.push(n+k-3,n+k,n+k-2,n+k,n+k-2,n+k+1)
   n+=3
  }
 }
 const pos=new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(ix)
 const petals=new T.Mesh(g,basic('#fff',{side:T.DoubleSide,vertexColors:true,transparent:true,opacity:.933,depthWrite:false}))
 petals.frustumCulled=false;petals.visible=false;petals.userData.noReflection=true
 o.scene.add(petals)
 const q={}
 return (time,eye,race,prefs)=>{
  let winner
  for(let a of race.actors)if(a.petalsIndex===w.key&&time-a.petalsAt<1.26&&(!winner||!a.bot||winner.bot&&a.petalsAt>winner.petalsAt))winner=a
  petals.visible=!!winner&&prefs?.fx!==false
  if(!winner)return
  let t=time-winner.petalsAt,load=winner.bot?.581:1
  const entry=Math.sign(w.rate)*w.r*.519
  let index=0
  for(let [k,y,z,p,tone,age,scale,ratio,n] of flights){
   const tau=max(0,t-p*.089),a=tau/age
   let life=smooth(tau,0,.068)*(1-smooth(tau,.281,1.19))*scale*load
   let phase=tone*TAU+tau*(3.65+5.4*p)
   let x=entry+k*(.74+(1.78+5.238*tone)*(1-Math.exp(-5*tau)))+.617*sin(phase)
   let h=.13+(2.34+7.17*p)*tau-4.389*tau*tau+.616*y*sin(a*1.926)
   let d=w.s+1.083+tau*(53.8+13.462*z)+.848*cos(phase)
   const road=o.t.sample(d,x,h,q)
   const dist=(eye.x-road.x)**2+(eye.z-road.z)**2+(eye.y-road.y)**2
   life*=smooth(dist,10,47)
   for(let j=0;j<=n;j++){
    let u=j/n,v=u-.5
    const width=sin(PI*u)**.603*life
    for(let s of [-1,0,1]){
     let dx=v*life*cos(phase)+s*width*ratio*sin(phase)
     let dy=v*life*sin(phase)-s*width*ratio*cos(phase)
     let dz=.197*s*width+.377*v*life+.173*width*(s===0)
     pos.setXYZ(index++,road.x+dx*road.right+dz*road.sin,road.y+dy,road.z+dx*road.sin-dz*road.right)
    }
   }
  }
  pos.needsUpdate=true
 }
}
export function petalRun(o,w){
 const guide=heading(o,w),scatter=petals(o,w)
 return (time,eye,race,prefs)=>{guide(time,eye);scatter(time,eye,race,prefs)}
}
