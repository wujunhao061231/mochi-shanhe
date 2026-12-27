import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {mix,clamp,smooth,mod,rng} from '../data.js'
import {feathers} from './barnSwallow.js'
import {filament} from './lanternStreet.js'
import {threadLayer} from './windPaper.js'

const {abs,sin,cos,min,max,sqrt,atan2}=Math
const night='#16192d',ink='#101623',silver='#fff6da',ice='#bfdfcd',indigo='#254873',jade='#236370',teal='#59a9a2',gold='#ffba48'
function form(){
 const q=new Quill(4962,true),tags=[]
 const zone=k=>{while(tags.length<q.vertex.length/3)tags.push(k)}
 q.oval([0,.021,.047],[.127,.123,.291],silver,{n:11,m:7,shade:'#7ca2a5'})
 q.oval([0,.057,-.128],[.131,.142,.17],night,{n:11,m:7,shade:indigo})
 q.oval([0,.147,-.212],[.104,.1,.096],ink,{n:9,m:6,shade:jade})
 q.line([[0,.153,-.271,.046],[0,.146,-.353,.021],[0,.131,-.398,.003]],night,.036,{n:5,m:5,shade:indigo})
 q.oval([0,.086,.147],[.12,.076,.211],jade,{n:10,m:6,shade:night})
 q.pair(()=>{
  q.oval([.094,.157,-.228],[.017,.018,.021],gold,{n:6,m:4})
  q.oval([.107,.161,-.232],[.012,.013,.014],ink,{n:6,m:4})
  q.oval([.114,.17,-.235],[.006,.006,.008],silver,{n:5,m:4})
  zone(0)
  let vane=(u,v,h=0)=>{
   let x=.072+.59*u,y=.073+sin(u*PI)*.114-.057*u+.031*sin(PI*v)
   let z=-.136+.136*u+.235*u*u+v*(.369-.223*u)-.12*sin(PI*u)
   return [x,y+h,z]
  }
  q.add(17,7,(u,v)=>vane(u,v),night,{shade:jade})
  for(let j=0;j<9;j++){
   let w=j/9
   let row=(u,z=0,d=.021)=>[
    .119+w*.426+u*(.049+.203*w),.104+.109*sin(w*PI)-.166*u*u+z,
    -.09+.179*w+u*(.368+.131*w),d]
   q.ribbon([row(0,0,.045),row(.29,0,.054),row(.71,0,.047),row(1,0,.007)],j%2?indigo:jade,{n:6,m:3,shade:night})
   if(j<7)q.ribbon([row(.224,.009,.026),row(.593,.013,.036),row(.733,.014,.002)],silver,{n:6,m:2,shade:ice})
  }
  for(let k of [-1,1]){
   q.add(10,6,(u,v)=>vane(.041+.617*u,.076+.806*v,.026*k),silver,{shade:ice})
  }
  q.ribbon([[.096,.092,-.137,.027],[.336,.222,-.18,.059],[.51,.163,-.103,.041],[.657,.066,.197,.008]],jade,{axis:'y',m:2,n:8,shade:indigo})
  zone(1)
  for(let j=0;j<3;j++){
   let mid=.019+j*.034,tip=.022+j*.069
   let line=[[mid,.074,.166,.029],[mid*1.32,.098,.378,.043],[(mid+tip)*.56,.062,.679-.09*j,.042],[tip,.023,.973-.127*j,.004]]
   q.ribbon(line,j===1?jade:indigo,{n:10,m:2,shade:j===1?teal:night})
   if(!j)q.ribbon(line.map(([x,y,z,w])=>[x,y+.009,z,w*.379]),night,{n:9,m:2})
  }
  zone(2)
 })
 let g=q.build(),arr=g.attributes.color.array
 for(let j=0;j<arr.length;j++)arr[j]*=arr[j]
 g.setAttribute('zone',new T.Float32BufferAttribute(tags,1))
 return g
}
export function magpie(o){
 if(o.t.id!==1)return
 let R=rng(28453),t=o.t,v=new T.Object3D(),clock={value:0},g=form()
 let material=feathers(clock),count=48
 let flock=new T.InstancedMesh(g,material,count)
 let data=new T.InstancedBufferAttribute(new Float32Array(count*4),4)
 g.setAttribute('glide',data.setUsage(T.DynamicDrawUsage))
 flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 flock.frustumCulled=false;flock.visible=false
 o.scene.add(flock)
 const silk=threadLayer(o,132,'#ffdfa6',.837),shimmer=filament(o,43)
 let flights=Array.from({length:36},(_,i)=>({j:i>>1,k:i%2?1:-1,s:2647+i*5.815,w:.978+R()*.671,seed:R()*TAU}))
 const anchor=t.sample(2788,0,0,{},5),mem={}
 let n=0
 function put(s,x,h,k,w,phase,pitch,yaw,bank,flash,pace=0){
  if(w<.017||n>=count)return
  let p=t.sample(s,x,h,mem,5)
  v.position.copy(p)
  v.rotation.set(pitch,-p.heading-yaw,bank,'YXZ')
  v.scale.setScalar(w);v.updateMatrix()
  data.setXYZW(n,phase,13.967+3.178*sin(phase),pace,flash)
  flock.setMatrixAt(n++,v.matrix)
 }
 return (r,eye,prefs)=>{
  if(!r)return
  flock.visible=false;silk.mesh.visible=false;shimmer.end()
  if((eye.x-anchor.x)**2+(eye.z-anchor.z)**2>458*458)return
  let a=r.me,s=mod(a.s,t.L),time=r.t
  let w=a.weaving,holding=w?.held===true&&a.route===5
  let up=w?.home!=null&&a.route===5?time-w.home:-1
  n=0;clock.value=time
  // A low river of magpies is visible even from the ground route.
  for(let {j,k,s:S,seed,w:size} of flights){
   let d=mod(S+time*10.91,214.66),ss=2664+d
   let span=ss-s
   let fold=smooth(d,0,23)*(1-smooth(d,194,214.66))
   let wave=.227*time+.213*j
   let raise=holding||up>=0?smooth(span,54,24)*(1-smooth(-span,1,52)):0
   let x=k*(9.855+1.607*sin(time*.673+seed)+1.361*sin(.078*d))
   let y=-1.64+1.928*sin(.058*d+wave)+1.311*cos(time*1.39+seed)+raise*(4.68+.133*j)
   put(ss,x,y,k,fold*size,seed,.186*cos(d*.055+wave)+.25*raise,.13*k*cos(time*.671+seed),.27*sin(d*.092+seed),raise*.45,.117)
  }
  // A close pair carries a gilded loop. It stays clear of the player's
  // wheels, and flies apart when the line is paid out or broken.
  if(a.route===5&&w&&(holding||up>=0&&up<2.782||w.broken!=null&&time-w.broken<1.284)){
   let cut=!holding&&up<0,age=time-w.start
   let e=holding?0:smooth(cut?time-w.broken:up,0,cut?1.263:2.624)
   let f=smooth(age,0,.573)
   let scale=smooth(age,0,.241)*(1-smooth(e,.786,1))*smooth(a.v,3.71,22)
   let angle=time*1.907
   for(let k of [-1,1]){
    let ahead=5.637+1.916*cos(angle+k)+e*18.288
    let off=k*(1.919+.416*cos(angle*.873+k*.371)+e*1.267)
    let h=2.211+(1-f)*3.571+sin(angle+k)*.452+e*(cut?4.018:9.749)
    let large=1.519-.162*f
    put(s+ahead,off,h,k,scale*large,k*2.51,.051-.332*(1-f)+e*.392,.121*sin(angle),k*.292*cos(angle*.933),cut?.1:.529+.411*e,.476)
    if(scale>.118&&prefs?.fx!==false){
     let p=t.sample(s+ahead,off,h,{},5)
     const curve=(u,l=0,dx=0,dy=0)=>t.sample(s+ahead-.647-u*(ahead+5.91),
      off+dx+k*(.721*u+.126*l*sin(PI*3*u+time*6)),mix(h,1.144+1.438*e,u)+dy+.21*u*sin(u*10.163-time*6.34+l)-.444*sin(PI*u),{},5)
     if(!cut)for(let j of [-1,1]){
      let light=j>0?.717:.351
      shimmer.brush(u=>curve(u,j),p.right,p.sin,j>0?0:2,.056,scale*light,angle+j,.783)
     }
     for(let j=0;j<14;j++){
      let u=mod(time*(.755+.024*j)+j*.21,1),q=(1-u)**1.11
      let dx=sin(j*42.548+time)*u*.491,dy=.126+u*(.211+cos(j*8.911+time*2.184)*.773)
      shimmer.brush(x=>curve(u+.033*x,1,dx,dy),p.right,p.sin,j%3?2:0,.013+q*.039,scale*q*.983,j+angle,.931)
     }
    }
    if(scale>.6){
     for(let l of [-1,1]){
      let last
      for(let j=0;j<=22;j++){
       let u=j/22
       let q=t.sample(s+ahead-1.046-(ahead+5.173)*u,
        off+k*(.681*u+.117*l*sin(u*PI*3+time*6)),
        mix(h,1.144+1.434*e,u)+u*.19*sin(u*10.163-time*6.34+l)-.481*sin(PI*u),{},5)
       if(last&&(!cut||j%3))silk.line(last,q)
       last=q
      }
     }
    }
   }
   if(up>=0&&up<2.46){
    for(let j=0;j<10;j++){
     let k=j%2?1:-1,q=(j>>1)/5,t1=up-q*.766
     if(t1<0)continue
     let u=smooth(t1,0,1.716),x=k*(3.366-6.681*u),h=3.277+2.764*sin(u*PI)+3.356*u+q*2.726
     let pos=s+23.649+15.616*q-11.978*u
     put(pos,x,h,k,(1.011+.333*q)*smooth(t1,0,.323)*(1-smooth(t1,1.442,1.881)),j,.161,-.289*k,.411*k,.748,1)
    }
   }
  }
  silk.end();shimmer.end()
  flock.count=n;flock.visible=n>0
  if(n)data.needsUpdate=flock.instanceMatrix.needsUpdate=true
 }
}

