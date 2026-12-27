import {canvas,TAU,PI} from '../util.js'
import {rng,clamp,mix,smooth} from '../data.js'
const {sin,cos,sqrt,abs,max,min}=Math
export const rice='#fff3d3',pine='#102723',soot='#0c1d1e',mineral='#76d6b6',vermilion='#df502b',sun='#ffce71',silver='#f9fbde'

// A sheet lives in design coordinates. Only a handful of highly variable
// strokes are made on the live HUD. Dry fibres and grain are cached.
const paintings=new Map()
export function plate(key,w,h,draw,scale=2){
 let cache=paintings.get(key)
 if(cache)return cache
 const g=canvas(Math.ceil(w*scale),Math.ceil(h*scale))
 g.scale(scale,scale);g.translate(.5*w,.5*h);draw(g)
 cache=g.canvas
 paintings.set(key,cache)
 return cache
}
export function put(g,s,x=0,y=0,w=s.width*.5,h=s.height*.5){
 g.drawImage(s,x-.5*w,y-.5*h,w,h)
}
function sample(p,q,r,s,u){
 return q+.5*u*(r-p+u*((2*p-5*q+4*r-s)+u*(3*(q-r)+s-p)))
}
function spread(nodes,grain){
 const line=[]
 for(let k=1;k<nodes.length;k++){
  const b=nodes[k-1],c=nodes[k],a=nodes[k-2]||b,d=nodes[k+1]||c
  let n=Math.max(3,Math.ceil(Math.hypot(b[0]-c[0],b[1]-c[1])/grain))
  for(let j=0;j<n;j++){
   let f=j/n
   line.push([sample(a[0],b[0],c[0],d[0],f),sample(a[1],b[1],c[1],d[1],f),max(.018,sample(a[2],b[2],c[2],d[2],f))])
  }
 }
 line.push(nodes.at(-1).slice())
 for(let i=0;i<line.length;i++){
  let [x,y]=line[i-1]||line[i],[u,v]=line[i+1]||line[i],w=max(.01,Math.hypot(x-u,y-v))
  line[i].push((y-v)/w,(u-x)/w)
 }
 return line
}
export const spot=(g,x,y,r,ink,lean=-.44,k=.72)=>{
 g.beginPath();g.fillStyle=ink;g.ellipse(x,y,r,r*k,lean,0,TAU);g.fill()
}
// Pressure is the full width of the brush. Build the loaded belly first.
// Each loose hair retains its lateral position as the tip turns.
export function pen(g,nodes,ink,seed=74,hairs=12,wet=.86,grain=1.95){
 const line=spread(nodes,grain),R=rng(seed)
 g.save()
 const alpha=g.globalAlpha
 g.fillStyle=ink;g.beginPath()
 for(let d of [-1,1]){
  let i=d===1?line.length-1:0
  for(;i>=0&&i<line.length;i-=d){
   const [x,y,w,dx,dy]=line[i],r=d*w*(.363+.062*R())
   g.lineTo(x+r*dx,y+r*dy)
  }
 }
 g.closePath();g.globalAlpha=alpha*wet;g.fill()
 g.strokeStyle=ink
 for(let j=0;j<hairs;j++){
  const centre=(j%2?-1:1)*(.227+.319*R()),wide=abs(centre)>.43
  const freq=.038+.091*R(),phase=R()*TAU
  const start=wide?Math.floor(.142*R()*line.length):0,stop=line.length*(wide?1-.226*R():1)
  g.globalAlpha=alpha*(.27+.63*R())
  g.lineWidth=(wide?.21:.451)+R()*(wide?.367:.973)
  g.beginPath()
  for(let i=start;i<stop;i++){
   let [x,y,w,dx,dy]=line[i]
   const u=centre+.032*sin(i*freq+phase)+R()*.022
   g.lineTo(x+dx*w*u,y+dy*w*u)
  }
  g.stroke()
 }
 g.restore()
}
// One tapered stroke, for live timers and shrinking arcs.
export function swift(g,points,ink){
 g.beginPath();g.fillStyle=ink
 const n=points.length-1
 for(let k=0;k<=n;k++){let [x,y,v,w]=points[k];g.lineTo(x-v,y-w)}
 for(let k=n;k>=0;k--){let [x,y,v,w]=points[k];g.lineTo(x+v,y+w)}
 g.closePath();g.fill()
}
export function arcPen(g,x,y,r,a,b,ink,d=3,tilt=1){
 if(Math.abs(b-a)<.007)return
 const n=Math.max(7,Math.ceil(Math.abs(b-a)*Math.sqrt(r)*1.418)),p=[]
 for(let i=0;i<=n;i++){
  let t=i/n,v=mix(a,b,t),u=cos(v),q=sin(v),h=r+.419*sin(v*5)-.254*sin(v*9)
  let size=d*.54*(.122+.902*sin(PI*t**.614))*(.981+.075*sin(v*17))
  p.push([x+u*h,y+q*h*tilt,u*size,q*size*tilt])
 }
 swift(g,p,ink)
}
export function ground(g,x,y,w,h,mode=0,alpha=1){
 const a=plate('back'+mode,322,116,c=>{
  const R=rng(764+mode*17747)
  const deep=['#0c2222','#142028','#0c322e','#55251b'][mode%4]
  let shade=c.createRadialGradient(0,0,12,0,0,135)
  shade.addColorStop(0,deep+'ee');shade.addColorStop(.613,deep+'ca');shade.addColorStop(1,deep+'00')
  c.save();c.scale(1.132,.346);c.fillStyle=shade;c.fillRect(-144,-160,288,320);c.restore()
  c.lineCap='round'
  for(let i=0;i<362;i++){
   const f=R()*2-1,v=33*f,w=134*(1-.316*f*f)
   let dx=w*R()**2*.29,tail=w*R()**1.38*.356
   c.globalAlpha=(.18+R()*.53)*(1-.491*abs(f))
   c.strokeStyle=i%8?deep:i%3?'#162e2d':'#18282a'
   c.lineWidth=.433+R()*4.61
   c.beginPath()
   c.moveTo(-w+dx-3*sin(f*16),v-3.218*cos(f*13)+R()*4)
   c.bezierCurveTo(-43,v+3.416,11,v+.386,w-tail+11*sin(f*9),v-6.151+4*R());c.stroke()
  }
  for(let j=0;j<93;j++){
   let t=TAU*R(),v=.783+.201*R()
   c.globalAlpha=R()*.64+.12
   spot(c,152*v*cos(t),48*v*sin(t)-3*cos(t),.41+R()**3*4.49,deep,-.28,.27+R()*.58)
  }
 })
 g.save();g.globalAlpha*=alpha;put(g,a,x,y,w*1.31,h*1.53);g.restore()
}
export function dryLine(g,x,y,w,d,ink){
 if(w<.3)return
 swift(g,[[x-1,y,0,d*.041],[x+2,y,0,d*.394],[x+w*.093,y-.67,0,d*.571],[x+w*.42,y-.65,0,d*.278],[x+w*.928,y+.43,0,d*.447],[x+w+2,y-.57,0,d*.061]],ink)
}
export function bud(g,x,y,r,colour,tip=rice){
 spot(g,x,y,r*1.15,soot,-1.1,.734)
 spot(g,x,y,r,colour,-1.04,.853)
 spot(g,x-.137*r,y-.268*r,r*.669,tip,-.81,.573)
}
