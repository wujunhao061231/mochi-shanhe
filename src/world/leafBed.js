import * as T from 'three'
import {mapleBed,flowerBed} from '../surfaces.js'
import {fallShape} from '../weather.js'
import {TAU,color,basic,V,mesh} from '../util.js'
import {clamp,mix,rng,smooth,mod} from '../data.js'

function pressed(clock,light,petals){
 let paper=basic('#fff',{vertexColors:true,side:T.DoubleSide,map:fallShape(petals?'blossom':'maple'),alphaTest:.426,alphaToCoverage:true})
 paper.onBeforeCompile=sh=>{
  sh.uniforms.epoch=clock
  sh.vertexShader=`
   attribute vec4 seedloc;
   attribute vec4 roadFrame;
   attribute vec4 gust;
   attribute vec2 ground;
   uniform float epoch;
  `+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float entropy=seedloc.w,cycle=max(0.,epoch-gust.x);
   float lift=gust.y;
   float time=clamp(cycle/(.633+.727*entropy+.223*lift),0.,1.);
   time=pow(time,.646);
   float spin=time*(2.0-time);
   float envelope=sin(3.141593*time);
   float alive=lift*envelope;
   float move=lift*spin*(1.-smoothstep(1.63,4.81,cycle));
   float angle=41.73*entropy+gust.z*spin*lift*(6.5+12.1*entropy);
   float roll=.173*entropy+lift*spin*(11.853+7.587*entropy);
   float pitch=min(1.,alive*1.362)*sin(roll);
   float size=ground.x*(1.-smoothstep(46.,82.,distance(seedloc.xyz,cameraPosition)));
   vec3 q=position*size;
   float flip=sin(roll)*pitch;
   float x=q.x*cos(angle)+q.y*sin(angle)*(1.-flip);
   float z=-q.x*sin(angle)+q.y*cos(angle)*(1.-flip);
   float side=move*gust.z*(.431+1.597*entropy)+alive*.593*sin(time*9.1+entropy*78.);
   float along=move*(.517+gust.w*entropy)+alive*.42*sin(time*8.68+16.*entropy);
   x+=side;z+=along;
   float h=roadFrame.z*x+roadFrame.w*z+pitch*q.y;
   float arch=alive*(.21+1.181*entropy)*(.912+.37*cos(time*4.713));
   h+=max(0.,arch+.132*alive*sin(time*19.712+entropy*41.));
   transformed=seedloc.xyz+vec3(roadFrame.x*x+roadFrame.y*z,h,roadFrame.y*x-roadFrame.x*z);
   vColor.rgb*=.83+.17*entropy+.183*alive*(1.+pitch);
  `)
 }
 paper.customProgramCacheKey=()=>'gustInTheMaples'
 return light.receive(paper,'street')
}
const leafTones=['#9e2415','#ce2e0d','#dc3412','#f05b0e','#e68416','#eca42b','#edc34f','#b64513','#aa3217','#ed4618'].map(colorValue=>color(colorValue))

// Each leaf owns a position on an actual moving camber. Disturb only the
// handful of metre bins that the six wheel paths crossed since last frame.
export function leaffall({clock,scene,t,light}){
 const petals=t.id===7,bed=petals?flowerBed:mapleBed
 const material=pressed(clock,light,petals),R=rng(83279)
 const cassia=['#e09a35','#e8b541','#ffd049','#ffd672','#fddd81','#ffebb7','#fffcde','#e6921a','#dac984','#f9a526'].map(c=>color(c))
 const tones=petals?['#982036','#c43149','#e85966','#fa857a','#faa598','#ffc1a5','#f8e1d1','#d7253d','#da3955','#ffdacc'].map(c=>color(c)):leafTones
 let quad=new T.PlaneGeometry(1,1)
 const bins=Array.from({length:t.forks.length+1},()=>new Map()),groups=[]
 for(let lane=0;lane<bed.length;lane++){
  const speed=lane?t.forks[lane-1].scale:1
  for(let [start,end,density] of bed[lane]){
   for(let s0=start;s0<end;s0+=61/speed){
    let s1=Math.min(s0+61/speed,end),n=Math.ceil((s1-s0)*speed*(petals?51:lane?59:32))
    let home=[],frame=[],pigment=[],size=[],blow=[],batch={}
    const mid=(s0+s1)*.5,a=t.sample(mid,0,0,{},lane)
    let radius=0
    for(let i=0;i<n;i++){
     let s=mix(s0,s1,R()),q=t.sample(s,0,0,{},lane)
     let side=R()>.5?1:-1
     let thick=R()<(lane?.464:.671)
     let x=q.width*side*(thick?.671+.292*R():.89*R())
     if(q.gap)continue
     let u=t.sample(s,x,0,{},lane)
     if(u.litter<R()||u.gap)continue
     let id=home.length/4,k=R(),kind=(s>=7770&&s<8320||R()<.087)?4+Math.floor(3*R()):Math.floor(10*R())
     let c=(petals&&s>7200?cassia:tones)[kind],m=.64+.622*R(),sz=petals?.11+.211*R():.145+.322*R()
     pigment.push(c.r*m,c.g*m,c.b*m)
     home.push(u.x,u.y+.036+.026*k,u.z,k)
     frame.push(u.right,u.sin,u.bank,Math.tan(u.pitch))
     size.push(sz,0)
     blow.push(-10,0,0,0)
     let key=Math.floor(s)
     let row=bins[lane].get(key)
     if(!row)bins[lane].set(key,row=[])
     row.push({s,x,batch,i:id,r:k,edge:side,wide:q.width})
     radius=Math.max(radius,Math.hypot(u.x-a.x,u.z-a.z,u.y-a.y))
    }
    if(!home.length)continue
    const g=new T.InstancedBufferGeometry()
    g.index=quad.index;g.setAttribute('position',quad.attributes.position);g.setAttribute('uv',quad.attributes.uv)
    g.setAttribute('seedloc',new T.InstancedBufferAttribute(new Float32Array(home),4))
    g.setAttribute('roadFrame',new T.InstancedBufferAttribute(new Float32Array(frame),4))
    g.setAttribute('ground',new T.InstancedBufferAttribute(new Float32Array(size),2))
    g.setAttribute('color',new T.InstancedBufferAttribute(new Float32Array(pigment),3))
    batch.p=new T.InstancedBufferAttribute(new Float32Array(blow),4)
    batch.p.setUsage(T.DynamicDrawUsage)
    g.setAttribute('gust',batch.p)
    batch.count=g.instanceCount=home.length/4
    g.boundingSphere=new T.Sphere(V(a.x,a.y,a.z),radius+7)
    batch.obj=mesh(scene,g,material)
    batch.obj.name=petals?s0>7200?'fallen osmanthus':'fallen azalea':'wind-scattered maple'
    groups.push(batch)
   }
  }
 }
 quad.dispose()
 let last=[]
 return (now,cam,r,prefs)=>{
  for(let g of groups){
   const sphere=g.obj.geometry.boundingSphere
   g.obj.visible=sphere.center.distanceToSquared(cam)<(86+sphere.radius)**2
   g.obj.geometry.instanceCount=Math.ceil(g.count*(prefs?.quality===0?.47:1))
  }
  if(!r||prefs?.fx===false)return
  for(let j=0;j<r.actors.length;j++){
   let a=r.actors[j],lane=a.route,here=mod(a.s,t.L)
   let was=last[j]||(last[j]={s:here-2,x:a.x,lane})
   let start=was.lane!==lane||Math.abs(was.s-here)>12?here-1.79:was.s
   let x0=was.x
   was.s=here;was.x=a.x;was.lane=lane
   if(a.h>.665||a.v<5||a.out||a.finished||here<start||!bins[lane].size)continue
   let scale=lane?t.forks[lane-1].scale:1
   let l=start-1.37/scale,h=here+1.33/scale
   let speed=smooth(a.v,4,78),spin=clamp(Math.abs(a.slipAngle)*2.3)
   for(let k=Math.floor(l);k<=h;k++){
    let bucket=bins[lane].get(k)
    if(!bucket)continue
    for(let leaf of bucket){
     let {batch,s,x,i}=leaf
     if(!batch.obj.visible||s<l||s>h)continue
     let dx=x-mix(x0,a.x,clamp((s-start)/Math.max(here-start,.047)))
     const gust=(.184+1.042*speed+.25*spin)*(1-smooth(Math.abs(dx),.83,1.942+spin*1.35+speed*.943))
     let q=batch.p
     if(gust<.049||now-q.getX(i)<.631)continue
     let side=clamp(dx*.922+a.vx*.034,-1,1)
     side=Math.sign(side||1)*(.71+.29*Math.abs(side))
     if(x*side>0)side*=clamp((leaf.wide-Math.abs(x))*.51)
     q.setXYZW(i,now-clamp((h-s)*scale/a.v,0,.087),Math.min(1.318,gust),side,1.84+.87*speed+spin)
     batch.dirty=true
    }
   }
  }
  for(let g of groups)if(g.dirty){g.p.needsUpdate=true;g.dirty=false}
 }
}
