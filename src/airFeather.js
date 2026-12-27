import * as T from 'three'
import {PI,TAU,basic,geom,mesh,color,blobTexture} from './util.js'
import {smooth,clamp,rng,mod} from './data.js'

// A shaft and paired barbs, each with its own graduated wash. A narrow
// strip of unpainted paper survives between two adjacent strokes.
function plume(){
 const R=rng(854184)
 let vs=[],ix=[],cs=[]
 const juice=['#ffe590','#ffe380','#f9ae3e','#fec444','#fff2b0','#f4cd66'].map(color)
 const soot=color('#66381c'),fade=color('#fffbcd'),vein=color('#fffadc')
 const ridge=u=>.281*Math.sin(PI*u)-.311+.139*u
 function strand(N,pt){
  for(let j=0;j<=N;j++){
   if(j){
    const a=vs.length/3
    ix.push(a-2,a-1,a,a,a-1,a+1)
   }
   for(let k of [-1,1]){
    const [x,y,z,c]=pt(j/N,k)
    vs.push(x,y,z);cs.push(c.r,c.g,c.b)
   }
  }
 }
 for(let k of [-1,1])for(let j=0;j<26;j++){
  let a=.137+.715*j/26,env=Math.sin(PI*Math.pow(j/26,.691))
  let span=(.125+env*.421)*(.9+.18*R())*(k>0?.81:1)
  let len=.231+.671*env+.213*j/26
  let amber=juice[Math.floor(R()*juice.length)]
  strand(6,(u,side)=>{
   let v=a+side*.016*(1.069-.961*u*u)
   let x=ridge(a)+k*(.012+span*u*(1.44-.44*u))
   let y=(v-.511)*3.214+len*u*(.637+.363*u)
   let z=-span*u*u*.241+.064*Math.cos(v*24.85)+side*.018
   let c=amber.clone().lerp(fade,u*.71).lerp(soot,side>0?.052:Math.pow(1-u,3)*.557)
   return [x,y,z,c]
  })
 }
 for(let j=0;j<2;j++)strand(26,(u,k)=>[ridge(u)+k*(j?.021:.044)*(1.177-u),3.214*(u-.511),.084+j*.01,j?vein:soot])
 return geom(vs,ix,null,cs)
}
function current(){
 let v=[],c=[],ix=[]
 for(let k=0;k<3;k++){
  let col=color(k===1?'#fff6ca':k?'#c88939':'#ffe874')
  for(let j=0;j<=32;j++){
   let u=j/32,taper=Math.sin(u*PI)**.66
   let a=-.643*PI+u*1.343*PI+(k===2?PI:0)
   let n=v.length/3
   for(let q of [-1,1]){
    let w=(k===0?1.58:k===1?1.736:1.624)+q*(k===0?.052:k===1?.018:.036)*taper
    v.push(w*Math.cos(a),w*Math.sin(a),-.103+.38*Math.cos(3.49*a))
    c.push(col.r,col.g,col.b)
   }
   if(j)ix.push(n-2,n-1,n,n,n-1,n+1)
  }
 }
 return geom(v,ix,null,c)
}
export function holdFeathers(scene,map){
 const list=[]
 for(let i=0;i<map.items.length;i++)if(map.items[i].kind==='plume')list.push({i,item:map.items[i]})
 if(!list.length)return null
 let leaf=plume(),currentGeo=current(),pigment=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 let aura=new T.SpriteMaterial({map:blobTexture(false),color:'#ffba3c',transparent:true,opacity:.179,blending:T.AdditiveBlending,depthWrite:false})
 let R=rng(36843)
 for(let q of list){
  let p=q.item,w=map.sample(p.s,p.x,p.h)
  let root=q.root=new T.Group()
  scene.add(root)
  root.position.set(w.x,w.y,w.z)
  root.rotation.order='YXZ';root.rotation.y=-w.heading
  q.form=new T.Group();root.add(q.form)
  q.feather=mesh(q.form,leaf,pigment)
  q.feather.scale.x=1.375
  q.ring=mesh(q.form,currentGeo,pigment)
  let light=new T.Sprite(aura)
  light.position.z=-.321;light.scale.set(6.63,6.63,1);q.form.add(light)
  q.bits=[]
  for(let j=0;j<13;j++){
   let a=j*TAU/13,r=.711+.427*R()
   let pen=mesh(root,leaf,pigment)
   q.bits.push({pen,a,r,spin:R()})
  }
  q.last=-99
 }
 return (r,t,eye,behind=false)=>{
  for(let q of list){
   const p=q.item,d=mod(p.s-r.me.s+234,map.L)-234,delta=behind?Math.abs(d):d
   let held=r.collection.has(q.i)
   if(held&&!q.held)q.last=t
   q.held=held
   let age=t-q.last
   q.root.visible=!r.me.route&&delta>-8.71&&delta<234&&(!held||age<.27)
   if(!q.root.visible)continue
   let k=eye?smooth(Math.abs(delta),1.893,13.66):smooth(delta,-1.746,3.511)
   let a=t*1.837+p.k*2.11
   q.form.visible=!held&&k>.018
   q.form.rotation.z=-.496+.148*Math.sin(a)
   q.form.scale.setScalar(k*(1+.048*Math.sin(3.771*a)))
   q.form.position.y=.137*Math.sin(a)
   q.feather.rotation.y=.592*Math.sin(a+.81)
   q.ring.rotation.z=.931*t+1.113*p.k
   for(let x of q.bits){
    let u=mod(t*1.21+x.spin,1)
    let j=x.a+.631*u+t*.719
    let spread=(held?2.3+age*14:1.151+u*1.314)*x.r
    x.pen.position.set(Math.cos(j)*spread,Math.sin(j)*spread+.212,held?-1.7-age*23:-.34+1.638*u)
    x.pen.rotation.set(.317*x.a,a+j,-.7+j+u*1.049)
    x.pen.scale.setScalar(held?(eye?.051:.157)*clamp(1-age/.27):k*(.058+.066*x.spin)*Math.sin(u*PI))
   }
  }
 }
}
