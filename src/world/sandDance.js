import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {mod,mix,clamp,smooth,rng} from '../data.js'
import {ringingSand,slideBed} from '../sandScore.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
const {sin,cos,max,min,sqrt,abs,pow}=Math
const pair=[-1,1]
// Dust is drawn against the actual banking of the track. A particle's
// rise, drift and fall all take place in road coordinates. No particles
// are simulated when the crest is out of view.
function spindrift(o){
 const {t,scene}=o,n=196,m=17,ix=[],positions=[],seeds=[],palette=[]
 let R=rng(949122)
 for(let j=0;j<n;j++){
  let s=8307+R()*689
  let side=j%2===1?-1:1
  let band=j%4?0:1
  let mid=band?ringingSand(s)+side*4.28:side*(11.62+R()*4.816)
  let reach=4+R()*18.7,right=(R()-.5)*1.627
  let phase=R()*TAU
  let size=band?.039+R()*.076:.074+R()*.326
  let speed=.68+R()*1.139,lift=.107+.58*R()
  let color=new T.Color(band?j%3?'#fff3ba':'#ffee7d':j%5?'#ffda94':'#ce7326')
  let begin=positions.length/3
  for(let i=0;i<=m;i++){
   let u=i/m,k=s+u*reach
   let x=(band?ringingSand(k)+side*4.228:mid)+right*2.17*u-.89*sin(PI*u)+.28*sin(u*PI*2+phase)
   x=clamp(x,-16.041,16.041)
   let offset=lift*(1.094+.497*sin(phase+u*4.195))*sin(PI*u)+.126
   for(let side of pair){
    let p=t.sample(k,x,.121+offset+size*side)
    positions.push(p.x,p.y,p.z)
    seeds.push(u,side,phase,speed);palette.push(color.r,color.g,color.b)
   }
   if(i<m){
    let a=begin+2*i
    ix.push(a,a+1,a+2,a+1,a+3,a+2)
   }
  }
 }
 let g=new T.BufferGeometry()
 g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('dune',new T.Float32BufferAttribute(seeds,4));g.setAttribute('pigment',new T.Float32BufferAttribute(palette,3))
 const mat=new T.ShaderMaterial({uniforms:{age:o.clock},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
 vertexShader:`
  uniform float age;
  attribute vec4 dune; attribute vec3 pigment;
  varying vec3 thread; varying float alpha;
  void main(){
   float u=dune.x;
   float t=age*dune.w+dune.z;
   float v=fract(t*.471)*1.7-.35;
   float value=pow(max(0.,1.-abs(u-v)*2.65),1.85);
   vec3 q=position;
   q.y+=sin(u*3.14159)*(.137+.228*sin(t*1.37-4.84*u));
   alpha=smoothstep(.0,.12,u)*(1.-smoothstep(.69,1.,u))*(.53*value+.13)*(1.-smoothstep(43.,219.,length(q-cameraPosition)));
   thread=pigment*(.917+.392*value);
   gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);
  }`,
 fragmentShader:`
  varying vec3 thread; varying float alpha;
  void main(){
   gl_FragColor=vec4(thread,alpha);
   #include <colorspace_fragment>
  }`})
 const layer=new T.Mesh(g,mat)
 layer.renderOrder=2;layer.visible=false
 scene.add(layer)
 return layer
}

export function grains(o){
 if(o.t.id!==2)return
 const {t}=o
 const flakes=foil(o,1270,['#ffe397','#f7a54b','#ffebc1','#ad4420','#fff99d','#c78641'])
 const ribbon=filament(o,72),haze=spindrift(o)
 const p={},q={},mark=new T.Vector3()
 const stream=rng(78713)
 const bed=Array.from({length:692},(_,i)=>[stream(),stream(),stream(),stream(),i%6])
 return (r,prefs)=>{
  let s=mod(r.me.s,t.L),show=s>8010&&s<9142&&prefs?.fx!==false
  haze.visible=show
  if(!show){if(r.me.s>0){flakes.flush();ribbon.end()}return}
  let time=r.t,count=prefs?.quality===0?267:bed.length
  for(let j=0;j<count;j++){
   let [seed,dx,v,size,dye]=bed[j]
   let place=8330+mod(seed*686+time*(6.92+v*3.132),686)
   if(place<s-6||place>s+147)continue
   let f=mod(time*(.554+.6*v)+size*26.19,1)
   let x=ringingSand(place)+(j%2?1:-1)*(4.124+.8*cos(v*30)+.862*dx)-1.364*f
   let height=sin(PI*f),radius=(.018+size*.066)*height
   t.sample(place,x,.146+height*(.188+1.1*v),q)
   flakes.leaf(q,0,0,0,radius,radius*(1.71+.622*dx),9.381*dx+2.17*f,time*7.19+13.179*v,dye,height*.893)
  }
  for(let car of r.actors){
   let w=car.sonar
   if(!w||car.air||car.scatter||car.route||car.done||car.out||car.v<14)continue
   let d=mod(car.s,t.L)
   if(d<8325||d>9123||d-s>118||d-s< -8)continue
   const first=car===r.me,front=first&&r.p.camera>=2
   let age=time-w.fire,voice=w.voice,ready=w.ready
   let release=w.fired&&age<1.376
   if(w.fired&&!release)continue
   if(!w.fired&&voice<.04)continue
   let glow=release?1-smooth(age,.437,1.376):voice
   let beat=clamp(time-w.heard),wide=ready?.36+.21*sin(beat*16.92):.225
   let rate=release?clamp(age/.926):0
   let fan=release?2.83+3.11*sqrt(rate):1.131+voice*1.773
   let n=first?prefs?.quality===0?78:151:21
   for(let k of pair){
    for(let j=0;j<n;j++){
     let [seed,dx,v,size,dye]=bed[j+(k<0?134:330)]
     let f=mod(time*(1.452+.412*v)+13.342*seed,1)
     let ease=sin(f*PI)
     let x=car.x+k*(.982+(.571+.458*dx)*fan*f+.451*ease*cos(f*12.491+seed))-.186*size
     let z=d-(front?-6.67:1.52)-(front?-5.122:1.56+4.383*v)*f
     let up=.151+(.291+.778*size)*ease*(release?2.161*glow+.99:.486+wide+voice*.692)
     t.sample(z,x,up,p)
     let unit=(.017+size*.056)*ease*(.529+.581*glow)
     flakes.leaf(p,0,0,0,unit,unit*(1.719+dx),k*(.314+f*1.47),dx+time*(9.15-v),dye,ease*glow*(first?.946:.772))
    }
    if(ready||release){
     const pulse=release?rate:mod((time-w.heard)*1.203,1)
     let length=release?31:13
     for(let h=0;h<(first?6:2);h++){
      let base=t.sample(d,car.x)
      ribbon.brush(u=>{
       const span=length*(.2+.8*pulse)
       let v=u*PI,ds=span*(1-u)+.671*h
       let x=car.x+k*(1.35+((release?5.231:3.843)+.224*h)*sin(.817*v+.556*pulse)+.524*sin(1.842*v+.328*h))
       let rise=(.122+.318*sin(v)+h*.091)*glow
       t.sample(d+ds,x,rise,q)
       return mark.copy(q)
      },base.right,base.sin,h%3===0?2:0,(.043+.013*h)*glow,(.4-.031*h)*glow,time*.941+h,.107+.23*h)
     }
    }
   }
  }
  flakes.flush();ribbon.end()
 }
}
