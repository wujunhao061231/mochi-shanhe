import * as T from 'three'
import {PI,TAU,canvas,texture,basic} from '../util.js'
import {mod,clamp,mix,rng,smooth} from '../data.js'
import {local} from '../portals.js'
import {buildPart,articulate} from './movingPart.js'
import {beam,jewel,chain} from './toolkit.js'
import {songPaint} from './royalTile.js'
const {sin,cos,abs,pow,max,min,exp}=Math
const {wood,teal,ebony,gold,red}=songPaint
const both=[-1,1]

// Three hand-drawn repeat-free silk patterns. Several dry passes are
// placed over a light wash, before fine threads and the woven selvedge.
function bambooBlind(seed){
 const g=canvas(1536,512),R=rng(4781621+seed*1371)
 const homes=['#ece2bf','#cee2c5','#ede7ce']
 const black=['#224142','#344e45','#3f3940'][seed]
 let fade=g.createLinearGradient(0,0,0,512)
 fade.addColorStop(0,'#827762');fade.addColorStop(.2,homes[seed]);fade.addColorStop(.837,'#f0dbb1');fade.addColorStop(1,'#c49e73')
 g.fillStyle=fade;g.fillRect(0,0,1536,512)
 const line=(points,c,d)=>{
  g.beginPath()
  for(let p of points)g.lineTo(...p)
  g.strokeStyle=c;g.lineWidth=d;g.stroke()
 }
 const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
 function wash(x,y,r,h,c,n){
  const height=u=>y-h*max(0,1-abs(u)**1.12)**.736*(.861+.19*sin(u*8.111+2*n)+.085*sin(28*u+.186)+.056*cos(u*54.136+n))
  let edge=[]
  for(let i=0;i<=181;i++){
   let u=i/90.5-1
   edge.push([x+r*u,height(u)+R()*h*.041])
  }
  const rag=g.createLinearGradient(0,y-h,0,y)
  rag.addColorStop(0,c+'9a');rag.addColorStop(.376,c+'76');rag.addColorStop(.898,c+'17');rag.addColorStop(1,c+'00')
  g.beginPath()
  for(let q of edge)g.lineTo(...q)
  g.lineTo(x+r,y+h);g.lineTo(x-r,y+h);g.fillStyle=rag;g.fill()
  line(edge,c+'61',.78)
  for(let i=0;i<267;i++){
   let u=R()*2-1,l=h*(.07+R()*.442),a=x+r*u,b=height(u)
   let pts=[]
   for(let j=0;j<10;j++)pts.push([a+u*l*.06*j+.034*l*sin(.614*j+n)+R()*2,b+.104*j*l])
   line(pts,c+(i%3?'21':'32'),R()*1.816)
   if(i%6===0)dot(a,b-2,R()*3.19,c+'73')
  }
 }
 function fir(x,y,h,a){
  line([[x,y],[x-h*a*.56,y-h*.4],[x+a*h,y-h]],black+'b6',h*.069)
  for(let j=0;j<34;j++){
   let k=R(),u=(R()-.5)*.627
   dot(x+h*(u+a*(1-k)),y-h*(1-k*.673),h*(.021+R()*.127),black+'7a')
  }
 }
 const s=[1087,346,781][seed]
 dot(s,227,76,'#c94627ba')
 for(let j=0;j<12;j++)dot(s+R()*6,224+R()*4,69+R()*12,'#df573a0f')
 for(let i=0;i<=12;i++)wash(i*149-134,358,123+207*R(),123+149*R(),seed===1?'#577c6d':'#616d73',i)
 for(let i=0;i<=7;i++){
  let x=i*242-85,y=453-R()*26,w=268+207*R(),h=(i%2?96:161)+99*R()
  wash(x,y,w,h,seed===2?'#4f4954':'#2a5755',7+i)
  for(let j=0;j<14;j++){
   let a=R()*w-w*.5
   if(R()<.791)fir(x+a,y-h*.549+abs(a)*.192+R()*36,7+R()*33,(R()-.5)*.46)
  }
 }
 for(let j=0;j<27;j++){
  let x=487+27*j,y=174+66*sin(x*.0073+seed*.71)+R()*92,a=4+R()*13
  g.fillStyle=black+'db'
  g.beginPath();g.moveTo(x,y)
  g.quadraticCurveTo(x-a*.43,y-a*.71,x-a,y-a*.34)
  g.quadraticCurveTo(x-.37*a,y-.51*a,x,y+a*.131)
  g.quadraticCurveTo(x+a*.316,y-a*.668,x+a,y-a*.711)
  g.quadraticCurveTo(x+a*.319,y-a*.91,x,y);g.fill()
 }
 for(let k of both){
  g.save();g.translate(k===1?0:1536,0);g.scale(k,1)
  for(let i=0;i<6;i++){
   let x=46+54*R(),y=14+R()*44
   const ang=.113+.268*i
   for(let j=0;j<5;j++){
    let d=33+65*R(),q=x+sin(ang)*d,z=y+cos(ang)*d
    line([[x,y],[q,z]],black+'d5',7.21-j)
    line([[x,y],[q+5,z]],'#6b705d94',1.87)
    for(let n=0;n<6;n++){
     let t=ang-1+R()*2.7,L=21+66*R()
     g.beginPath();g.moveTo(q,z);g.quadraticCurveTo(q+L*.41*sin(t)-9,z+L*.58*cos(t),q+L*sin(t),z+L*cos(t))
     g.quadraticCurveTo(q+L*.381*sin(t)+9,z+L*.6*cos(t),q,z)
     g.fillStyle=black+(n%3?'c8':'a1');g.fill()
    }
    x=q;y=z
   }
  }
  g.fillStyle=seed===1?wood:teal;g.fillRect(0,0,53,512)
  for(let x of [8,38,47,67]){g.fillStyle='#dbb26c';g.fillRect(x,0,3,512)}
  for(let i=0;i<37;i++)line([[9,i*14],[22,i*14+9],[36,i*14]],'#edc885b5',1.35)
  g.restore()
 }
 g.fillStyle=black;g.fillRect(0,461,1536,51)
 for(let y of [469,474,505]){g.fillStyle='#eed27f';g.fillRect(0,y,1536,2)}
 for(let i=0;i<82;i++){
  let x=i*20
  line([[x,482],[x+9,493],[x+19,482]],'#f4ce83bc',2.21)
 }
 for(let i=0;i<512;i+=3){
  g.fillStyle=i%2?'#f5efcb34':'#1e232c1f';g.fillRect(0,i,1536,1.1)
 }
 for(let i=0;i<1536;i+=9){g.fillStyle='#31251721';g.fillRect(i,0,2,512)}
 for(let i=0;i<44321;i++){g.fillStyle=R()>.47?'#f4e9c427':'#371b181f';g.fillRect(R()*1536,R()*512,R()*2.73,.41+R())}
 return texture(g.canvas)
}
function roller(b){
 beam(b,[-10.079,0,0],[10.079,0,0],.178,ebony,.186,12)
 for(let k of both){
  for(let j=0;j<4;j++){
   let x=9.051+j*.26
   beam(b,[k*x,0,0],[k*(x+.184),0,0],j===2?.294:.216,j%2?gold:teal,.234,8)
  }
  jewel(b,10.063*k,0,0,.199,.293,.293,red,8,5)
  for(let d of both)chain(b,[[k*9.683,-.135,0],[k*(9.683+d*.064),-.617,.066],[k*(9.683+d*.136),-1.249,.13,.018]],d>0?red:gold,.052,4)
 }
}
export function paintingSilk(o,s,y,w,index){
 const pivot=o.t.sample(s),n=66,rows=26
 const g=new T.BufferGeometry(),ix=[],uv=[],col=[]
 for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
  const k=j*(n+1)+i,u=i/n,v=j/rows
  let shade=.873+.069*cos(63.46*u+.415)+.146*v
  uv.push(u,1-v);col.push(shade,shade,shade)
  if(i&&j)ix.push(k-n-2,k-n-1,k-1,k-1,k-n-1,k)
 }
 let pos=new T.BufferAttribute(new Float32Array(uv.length/2*3),3).setUsage(T.DynamicDrawUsage)
 g.setIndex(ix);g.setAttribute('position',pos);g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 const tex=new T.Float32BufferAttribute(uv,2).setUsage(T.DynamicDrawUsage);g.setAttribute('uv',tex)
 const silk=new T.Mesh(g,basic('#fff',{vertexColors:true,map:bambooBlind(index),side:T.DoubleSide}))
 silk.position.copy(pivot);silk.rotation.y=-pivot.heading
 g.boundingSphere=new T.Sphere(new T.Vector3(0,y-3,0),w+5)
 o.scene.add(silk)
 const part=buildPart(o,'blindRoller',roller)
 const lower=articulate(o,part,local(pivot,0,y-6,0),-pivot.heading)
 const ratio=w/9.237
 const maxLength=6.316
 o.at(part,local(pivot,0,y+.073,0),-pivot.heading,ratio,1,1)
 return (time,eye,r)=>{
  let pull=0
  for(let a of r.actors){
   let gap=s-mod(a.s,o.t.L)
   if(gap>127||gap< -88||a.out||a.route)continue
   let travel=clamp((a.v-24)/62)
   pull=max(pull,smooth(42+28*travel-gap,0,52)*(1-smooth(-gap,6,77)))
  }
  const roll=clamp(.036+.811*pull+.023*sin(2.114*time+index))
  const len=maxLength*(1-roll)
  let wind=sin(1.717*time+.6*index)
  let tip=.14*wind+.729*pull*(1-pull)
  let up=y-len+.046*wind
  lower(local(pivot,0,up,tip),-pivot.heading,[ratio,1,1])
  if((pivot.x-eye.x)**2+(pivot.z-eye.z)**2>442*442)return
  for(let j=0;j<=rows;j++)for(let i=0;i<=n;i++){
   let u=i/n,v=j/rows,idx=j*(n+1)+i
   const x=(u*2-1)*w,flap=sin(PI*v)*len*.081
   const dy=.073*cos(u*13+time)*flap
   const z=tip*v+flap*(.791+sin(5*v-2.964*time+u*7)*.392+.194*sin(52.7*u+time))
   pos.setXYZ(idx,x,mix(y,up,v)+dy,z)
   tex.setXY(idx,u,(1-v)*(1-roll))
  }
  tex.needsUpdate=pos.needsUpdate=true
 }
}
