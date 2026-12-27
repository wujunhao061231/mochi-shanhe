import * as T from 'three'
import {curve} from '../atelier/quill.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
import {basic,PI,TAU} from '../util.js'
import {mountainStand,resonator} from './stringArcs.js'
import {notesInAir} from './goldFoil.js'
import {fabric} from './windSleeves.js'
import {middle,chord,windAt} from '../sandScore.js'
import {sculpt,jewel,plate,corolla} from './azurite.js'
import {articulate,buildPart} from './movingPart.js'
import {filament} from './lanternStreet.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'

const {sqrt,abs,max,min,sin,cos,atan2,pow}=Math
const lacquer='#8a3123',coin='#e5963c',red='#c74b26',dark='#451d20',tan='#fcbd61',dust='#f8d18e',turquoise='#168c84',lake='#145352',gilt='#ffe087',milk='#fff1b7',jade='#85dbad',fern='#638d5f'
const pair=[-1,1]
function lute(q){
 const profile=curve([[0,.006],[.117,1.248],[.663,2.188],[1.779,2.82],[3.193,2.84],[4.72,2.221],[6.16,1.334],[7.34,.764],[8.839,.496],[10.22,.371],[11.174,.374]])
 const edge=(u,k,w=1,z=.357)=>{let [y,x]=profile(u);return [k*x*w,y,z]}
 // Rounded wooden back, dark rib, scalloped purfling, flat face.
 q.add(41,22,(u,v)=>{
  let [y,x]=profile(u),a=v*PI
  return [x*cos(a),y,.116-(.386+x*.392)*sin(a)]
 },dark,{shade:lacquer})
 q.add(41,4,(u,v)=>edge(u,v*2-1,1,.328),coin,{shade:'#d3612c'})
 for(let k of pair){
  q.add(41,3,(u,v)=>edge(u,k,1,.113+v*.222),dark,{shade:lapis(k)})
  for(let [i,w,c] of [[1,.081,dark],[.974,.061,gilt],[.922,.032,red],[.884,.029,lake]]){
   q.line(Array.from({length:35},(_,j)=>edge(j/34,k,i)),c,w,{n:45,m:5})
  }
  // A curved sound hole at each shoulder with a fine inlaid rim.
  let h=u=>[k*(1.19+.45*sin(PI*(u+.11))),1.826+2.52*u,.354]
  let pts=Array.from({length:11},(_,j)=>h(j/10))
  let hole=pts.map(([x,y,z],i)=>[x,y,z+.096,.039+.086*sin(i*.314)])
  q.line(pts,gilt,.154,{n:21});q.line(hole,dark,.087,{n:21,shade:lake})
  for(let p of [pts[0],pts.at(-1)])plate(q,p[0],p[1],.411,.146,.163,lak(k),dark)
  // Engraved vine and flame-shaped leaves at the shoulders.
  let vine=curve([[k*1.235,1.062,.422],[k*1.963,1.764,.422],[k*2.173,2.961,.422],[k*1.913,4.161,.422],[k*.806,6.285,.422]])
  q.line(Array.from({length:23},(_,j)=>vine(j/22)),red,.03,{n:26,shade:lake})
  for(let i=0;i<15;i++){
   let a=(i+.44)/16
   let [x,y,z]=vine(a),[b,c]=vine(a+.052),side=k*(i%2?1:-1)
   q.leaf([[x,y,z],[x+side*.08,y+.18,z],[b+side*.275,c+.119,z]],[[x,y,z],[b+side*.251,y+.068,z],[b+side*.275,c+.119,z]],i%2?turquoise:red,{n:5,m:2,shade:i%2?lake:coin})
  }
 }
 // Lacquered guard and bridge under the four twisted strings.
 plate(q,0,2.765,.364,1.432,1.739,red,lacquer)
 corolla(q,0,2.794,.411,1.264,lake,coin,milk,12)
 corolla(q,0,2.794,.532,.667,red,milk,tan,7)
 for(let k of pair){
  q.line([[k*.037,1.141,.536],[k*.632,1.129,.542],[k*.923,1.24,.521],[k*1.18,1.169,.412]],dark,.176,{n:14,m:7})
  q.line([[k*.041,1.106,.677],[k*.75,1.096,.709],[k*.943,1.19,.656]],gilt,.041)
 }
 q.add(4,5,(u,v)=>[(v*2-1)*(.456-.161*u),5.56+5.644*u,.366+.125*sin(PI*v)],dark,{shade:lake})
 for(let j=0;j<11;j++){
  let y=5.364+4.994*(j/10)**1.314,x=.583-j*.026
  q.line([[-x,y,.516],[0,y,.576],[x,y,.516]],j<7?tan:turquoise,j<7?.062:.097,{m:7,n:7,shade:j<7?milk:jade})
 }
 q.line([[0,10.82,.076,.322],[0,11.36,.093,.39],[0,11.712,-.576,.399],[0,11.733,-1.85,.281],[0,11.786,-2.314,.425]],red,.39,{n:24,m:9,shade:dark})
 for(let i=0;i<4;i++){
  let k=(i-1.5),x=.246*k
  q.line([[x,1.052,.721],[x,1.252,.79],[.167*k,7.679,.716],[.132*k,11.201,.695],[.133*k,11.822,.26],[.14*k,12.083,-.739]],milk,.027,{n:41,m:4})
  let s=i%2?1:-1,z=-.673-.413*i
  q.line([[s*.279,11.74,z,.141],[s*.718,11.74,z,.078],[s*.97,11.74,z,.201],[s*1.34,11.74,z,.249]],dark,.126,{n:9,m:7,shade:lake})
  q.oval([s*1.357,11.74,z],[.084,.227,.223],gilt,{n:10,m:5,shade:coin})
  q.oval([x,1.123,.735],[.057,.056,.058],milk,{n:8,m:4})
 }
 q.oval([0,11.343,.574],[.409,.413,.117],red,{n:16,m:9,shade:lake})
 corolla(q,0,11.351,.719,.352,turquoise,gilt,milk)
 jewel(q,[0,-.31,.218],1.269,.392,turquoise,jade)
 jewel(q,[0,-1.383,.212],1.264,.27,lacquer,gilt)
}
function lapis(k){return k<0?turquoise:lake}
function lak(k){return k<0?dark:lacquer}
function bridgePost(b){
 b.pole(0,0,-.549,.981,.817,dark,.739,12,skin.wood)
 for(let [y,c,r] of [[-.932,coin,.929],[-.711,red,.917],[-.556,lake,.881],[-.372,turquoise,.865],[-.172,coin,.911],[-.041,gilt,.857],[.063,dark,.836]]){
  b.pole(0,0,y,.16,r,c,r,12)
 }
}
function lutePin(q){
 q.line([[0,.026,0,.541],[0,.486,0,.342],[0,1.346,0,.22],[0,1.946,0,.443],[0,2.374,0,.217],[0,2.76,0,.647],[0,3.04,0,.565]],turquoise,.387,{n:23,m:12,shade:lake})
 for(let [y,r] of [[.346,.473],[1.604,.317],[1.953,.463],[2.264,.326],[2.684,.591],[2.966,.719]]){
  q.oval([0,y,0],[r,.112,r],tan,{n:16,m:6,shade:gilt})
 }
 q.oval([0,3.133,0],[.5,.536,.5],red,{n:16,m:7,shade:coin})
 jewel(q,[0,3.961,0],1.322,.485,lacquer,tan)
 corolla(q,0,2.429,.648,.539,lacquer,turquoise,gilt)
}


// Each string has a separate bridge and vibration clock. Cars hit it
// in the air column above the central gold strip. The vibrating saddle
// remains below the lowest legal flight path through that interval.
function plucked(o){
 const {t}=o,n=56
 const pegs=buildPart(o,'pipaSock',bridgePost)
 const pin=sculpt(o,'tuningPeg',lutePin)
 const bead=sculpt(o,'pipaLotus',q=>corolla(q,0,0,0,.57,turquoise,gilt,milk))
 const x=14.027
 let at=chord.map(s=>t.sample(s))
 let instruments=[],rings=[]
 const positions=new T.BufferAttribute(new Float32Array(4*(n+1)*4*3),3).setUsage(T.DynamicDrawUsage)
 const dye=new T.BufferAttribute(new Float32Array(positions.array.length),3).setUsage(T.DynamicDrawUsage)
 const g=new T.BufferGeometry(),ix=[]
 g.setAttribute('position',positions)
 g.setAttribute('color',dye)
 for(let i=0;i<4;i++){
  let p=at[i]
  let pairR=[]
  for(let k of pair){
   let foot=local(p,k*x,-.297,0)
   o.at(pegs,foot,-p.heading,1,2.38,1)
   instruments.push(articulate(o,pin,foot,-p.heading,1))
   pairR.push(articulate(o,bead,local(p,middle*k,lift(1,.5+.5*k*middle/x,0),.019),-p.heading,.81))
  }
  rings.push(pairR)
  for(let j=0;j<n;j++){
   let b=(i*(n+1)+j)*4
   for(let k=0;k<4;k++){
    let u=b+k,v=b+((k+1)%4)
    ix.push(u,v,u+4,v,v+4,u+4)
   }
  }
 }
 g.setIndex(ix)
 let strands=new T.Mesh(g,basic('#fff',{side:T.DoubleSide,vertexColors:true}))
 strands.frustumCulled=false
 strands.visible=false
 o.scene.add(strands)
 const points=new T.Vector3()
 const halo=filament(o,53)
 function lift(dt,u,time){
  const f=u*2-1
  let idle=sin(time*2.091+2.671*f)*.037
  let thrust=dt<.721?1.218*sin(dt*33)*Math.exp(-4.1*dt):0
  return -1.215+3.356*f*f+(1-f*f)*(idle+cos(5.273*f)*thrust)
 }
 const punch=t=>t<1.078?Math.exp(-3.67*t):0
 function animate(r,show){
  strands.visible=show
  if(!show){halo.end();return}
  const time=r.t
  for(let j=0;j<4;j++){
   let s=chord[j],p=at[j]
   let a=99,x0=0
   for(let car of r.actors){
    if(!car.lyre)continue
    let dt=time-car.lyre.ring[j]
    if(dt>=0&&dt<a){a=dt;x0=car.lyre.side}
   }
   let energy=punch(a)
   for(let k of pair){
    const u=.5+.5*k*middle/x
    instruments[j*2+(k===1?1:0)](local(p,k*x,-.297,0),-p.heading+k*energy*.37,1+.121*energy,k*sin(a*27)*.123*energy)
    rings[j][k===1?1:0](local(p,k*middle,lift(a,u,time),.019),-p.heading,.83+.671*energy,k*.224*time)
   }
   let w=windAt(s,time)
   for(let i=0;i<=n;i++){
    const u=i/n,lat=x*(2*u-1),y=lift(a,u,time),h=(j*(n+1)+i)*4
    const stripe=abs(lat)<middle+.21
    let r=(stripe?.17:.125)+.158*energy
    let sh=.896+.078*sin(time*3.831-j*1.032-lat*.865)
    for(let k=0;k<4;k++){
     let d=PI*.5*k,y1=y+cos(d)*r,z=sin(d)*r+.213*sin(PI*u)*w
     positions.setXYZ(h+k,p.x+p.right*lat-p.sin*z,p.y+y1,p.z+p.sin*lat+p.right*z)
     let f=(k<2?1:.713)*sh
     dye.setXYZ(h+k,f*(stripe?1.8:.863)+energy,f*(stripe?1.039:.428)+energy,f*(stripe?.302:.049)+.643*energy)
    }
   }
   if(a<.876){
    for(let k of pair)for(let i=0;i<6;i++){
     let e=clamp(a*1.422),angle=.231+i*.922
     halo.brush(u=>{
      let f=clamp(e-u*.379)
      let lat=mix(x0,k*x,f)
      let h=lift(a,.5+lat/(2*x),time)+sin(PI*f)*(2.29+1.54*cos(angle+a*8.93))+.143*i
      let z=sin(angle+f*2.139)*1.71
      return points.set(p.x+p.right*lat-p.sin*z,p.y+h,p.z+p.sin*lat+p.right*z)
     },p.sin,-p.right,[1,0,2,2,0,2][i],.066+.026*i,.722*(1-e*e),angle,.81)
    }
   }
  }
  positions.needsUpdate=dye.needsUpdate=true;halo.end()
 }
 return animate
}

function breeze(o,loom){
 const {t}=o
 let queue=[],temp=new T.Vector3()
 const leaf=buildPart(o,'turningVane',b=>{
  b.pole(0,0,-.068,8.57,.126,lacquer,.083,8,skin.wood)
  b.pole(0,0,.05,1.179,.306,lake,.179,8)
  for(let y of [1.23,1.44,5.423,7.83,8.112,8.34])b.pole(0,0,y,.159,.137,coin,.141,8)
  b.pole(0,0,8.51,.432,.12,tan,.288,8)
  b.pole(0,0,8.919,.594,.291,gilt,.053,8)
 })
 function add(p,s,k,w,j,span,paint,stake,fixed=false){
  let ribbon=loom.cut(span>20?63:38,w,paint[0],paint[1],span,false)
  queue.push({ribbon,p,s,k,j,span,fixed})
  if(stake)o.at(leaf,{...p,y:p.y-7.916},-p.heading)
 }
 for(let [s,side] of [[7542,-1],[7584,1],[7626,-1],[7668,1],[7706,-1],[7861,-1],[7893,1]]){
  const c=t.sample(s),p=t.sample(s,side*(c.width+.791),7.916)
  add(p,s,side,.487,side,13.167,[red,tan],true)
  add(p,s,side,.238,2.141,10.647,[lake,turquoise],false)
 }
 for(let [i,s] of chord.entries())for(let k of pair){
  let p=t.sample(s,k*14.027)
  p.y=t.sample(s).y+3.276
  add(p,s,k,.451,k*.391+i,9.741,[i%2===0?red:turquoise,gilt],false,true)
 }
 function knot(s,k,anchor){
  for(let j=0;j<3;j++){
   let p={...t.sample(s),...anchor}
   add(p,s,k,[.81,.571,.237][j],k+j*1.456,28.476-2.6*j,[[red,tan],[lake,turquoise],[coin,milk]][j])
  }
 }
 function update(time){
  for(let {s,p,k,j,ribbon,span,fixed} of queue){
   const n=ribbon.count
   for(let i=0;i<=n;i++){
    let u=i/n,v=span*u,t=time-.046*v,load=windAt(s,t)
    let wave=3.4*time-7.16*u+j
    let cross=fixed?.332*load:span>20?.74*load:.88*load
    let x=v*cross+u*(.821*sin(wave)+.326*sin(2.17*wave))
    let z=v*sqrt(1-cross*cross)
    let sag=u*(.442+.697*abs(load))
    let y=-sag+(.81*sin(wave-.31)+.43*cos(1.496*wave+.081*v))*u+(fixed?-.679*u:0)
    if(span>20){
     x+=3.271*sin(v*.321+j+time*.701)*sin(u*PI)+2*k*sin(u*PI)
     y+=u*(5.741*sin(wave*.383-.384)+2.87*sin(.224*v)-.133*v)
    }
    if(fixed){
     y-=v*.496
     x+=.274*k*v
    }
    temp.set(p.x+p.right*x-p.sin*z,p.y+y,p.z+p.sin*x+p.right*z)
    ribbon.section(i,temp,.29+.717*smooth(u,0,.257),1.271+.676*cos(wave)+.69*sin(.151*v+j))
   }
  }
 }
 return {knot,update}
}
export function luteBridge(o){
 if(o.t.id!==2)return
 const {t}=o
 resonator(o)
 const plinth=mountainStand(o)
 const instruments=sculpt(o,'celestialLute',lute,375)
 const loom=fabric(o),wind=breeze(o,loom),notes=plucked(o),bloom=notesInAir(o)
 let stakes=buildPart(o,'lutePlinth',b=>{
  b.pole(0,0,-2.132,1.893,.731,red,.781,12,skin.wall)
  b.pole(0,0,-.378,.45,1.059,coin,.941,12)
  b.pole(0,0,-.127,.671,.943,turquoise,.277,12)
 })
 for(let [s,x,k,size,z] of [[7617,-19.807,-1,1.552,.103],[7702,21.128,1,1.937,-.187],[7869,-21.881,-1,2.161,.173],[7963,24.851,1,1.673,.19]]){
  let p=t.sample(s,x,2.673),turn=-p.heading-k*.436
  const a=k<0?-.208:.173,b=z
  o.at(instruments,p,turn,size,size,size,a,b)
  const m=new T.Object3D()
  m.position.set(p.x,p.y,p.z);m.rotation.set(b,turn,a,'YXZ');m.scale.setScalar(size);m.updateMatrix()
  let anchor=new T.Vector3(0,11.764,-1.693).applyMatrix4(m.matrix)
  wind.knot(s,k,anchor)
  let foot=new T.Vector3(0,-1.79,.23).applyMatrix4(m.matrix)
  o.at(stakes,foot,turn,size,size,size,a,b)
  plinth(foot,turn,size)
 }
 loom.build()
 return (r,eye)=>{
  const d=mod(r.me.s,t.L),on=d>7199&&d<8344
  if(on)wind.update(r.t)
  loom.refresh(on)
  notes(r,d>7352&&d<8084)
  bloom(r)
 }
}
