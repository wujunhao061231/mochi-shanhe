import * as T from 'three'
import {PI,TAU,basic,color,geom,mesh,texture,imgs} from '../util.js'
import {bambooFalls} from './innerPass.js'
import {skin} from '../craft.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
const {sin,cos,abs}=Math
const umber='#63361f',ink='#37241e',hemp='#c0924e',corn='#eebb55',pale='#eed398',slate='#696458',pine='#487451',tile='#333a3a'
export function buckets(b){
 const polar=(r,t,z=0)=>[r*cos(t),r*sin(t),z]
 for(let z of [-.871,.871]){
  for(let j=0;j<20;j++){
   const u=j*TAU/20,v=u+TAU/20
   beam(b,polar(.29,u+.387,z*.39),polar(6.163,u,z),.149,umber,.111,5)
   beam(b,polar(2.371,u+.034,z*.58),polar(5.11,v,z),.054,ink,.063,4)
   beam(b,polar(1.694,u,z*.513),polar(1.694,v,z*.513),.063,hemp,.063,4)
   for(let [r,c,h] of [[5.139,umber,.142],[5.96,hemp,.139]]){
    beam(b,polar(r,u,z),polar(r,v,z),h,c,h,4)
   }
  }
 }
 for(let j=0;j<20;j++){
  let a=j/20*TAU
  for(let r of [5.42,6.069])beam(b,polar(r,a,-.93),polar(r,a,.93),.103,hemp,.103,4)
  let face=(offset,h,z)=>polar(5.92+offset,a+h,z)
  for(let e of [-1,1]){
   b.quad(face(-.198+e*.07,-.019,-.911),face(.522+e*.07,.03,-.911),face(.522+e*.07,.03,.911),face(-.198+e*.07,-.019,.911),e===1?hemp:umber,1,skin.wood)
  }
  // Inclined bamboo scoops fastened to each paddle.
  let a1=polar(5.71,a+.119,-1.146),a2=polar(5.914,a+.114,1.176)
  beam(b,a1,a2,.222,j%3?pine:hemp,.224,7)
  for(let z of [-1,.498,.861])beam(b,polar(5.81+z*.092,a+.115,z),polar(5.824+z*.092,a+.115,z+.11),.247,corn,.247,7)
  beam(b,polar(5.907,a+.114,1.171),polar(5.916,a+.114,1.185),.176,ink,.001,7)
 }
 beam(b,[0,0,-2.023],[0,0,2.023],.289,ink,.289,12)
 for(let k of [-1,1]){
  beam(b,[0,0,.14*k],[0,0,.647*k],.655,umber,.518,12)
  beam(b,[0,0,.626*k],[0,0,.67*k],.557,corn,.238,12)
 }
}
function trestle(b){
 for(let k of [-1,1]){
  let z=k*1.672
  for(let j of [-1,1]){
   b.pole(3.293*j,z,-10,4.487,.411,ink,.29,7)
   beam(b,[3.293*j,-5.759,z],[0,.288,z],.223,umber,.197,6,skin.wood)
   beam(b,[4.446*j,-6.471,z],[.084,-1.512,z],.118,ink,.099,4)
  }
  b.clad(skin.wood,0,-.519,z,2.887,.314,.539,hemp)
  b.clad(skin.wood,0,-4.36,z,6.899,.26,.441,hemp)
  for(let j of [-1,1])b.prism(.524*j,-.271,z,.195,.633,.47,ink)
 }
 // The water box sits below the upper part of the wheel. The flume drains
 // towards a bank without crossing the pavement on the inner side.
 b.clad(skin.wood,-4.65,2.22,-1.243,3.343,.198,.774,hemp)
 for(let k of [-1,1])b.prism(-4.65,2.346,-1.243+k*.336,3.344,.322,.143,umber)
 for(let x of [-5.89,-3.671])b.pole(x,-1.465,-9.3,11.679,.162,umber,.113)
 beam(b,[-4.65,2.473,-1.589],[-4.65,1.872,-6.7],.261,hemp,.244,7)
}
function bambooRaft(b){
 for(let j=-4;j<=4;j++){
  let z=j*.289,x=5.041-.016*j*j
  const c=j%2===0?hemp:pine
  beam(b,[-x,.057,z],[x,.057,z],.149,c,.149,6)
  for(let k of [-1,1])beam(b,[x*k,.057,z],[k*(x+.647),.426,z],.149,c,.115,6)
  for(let k of [-3.572,-2.038,.03,2.011,3.571])beam(b,[k,.057,z],[k+.108,.057,z],.158,pale,.158,6)
 }
 for(let x of [-4.136,-1.821,1.38,4.06])beam(b,[x,.218,-1.371],[x,.218,1.371],.099,ink,.099,6)
 const arch=(u,v)=>[-3.871+3.087*u,.203+sin(v*PI)*1.641,cos(v*PI)*1.291]
 relief(b,arch,8,7,'#c79643',skin.cloth)
 for(let j=0;j<=3;j++)chain(b,Array.from({length:10},(_,k)=>arch(j/3,k/9)),ink,.057)
 b.pole(.614,.45,.12,.781,.415,hemp,.618,8,skin.wood)
 b.pole(.614,.45,.907,.074,.618,umber,.118,8)
 beam(b,[3.322,.361,-1.321],[-3.433,.41,-1.437],.061,hemp,.061,6)
 b.pole(3.837,-.827,.097,2.737,.069,ink,.066)
 beam(b,[3.837,2.694,-.827],[3.83,2.701,.323],.047,umber,.043)
 b.lantern(3.83,2.153,.169,'#e9541b',.745)
}
export function millModels(make,p,id){
 if(id!==9&&id!==0)return
 make('waterWheel',buckets);make('wheelBed',trestle)
 if(id===9)make('bambooRaft',bambooRaft)
}
export function turnWheel(m,clock){
 const raw=m.onBeforeCompile,stamp=m.customProgramCacheKey()
 m.onBeforeCompile=(sh,r)=>{
  raw.call(m,sh,r)
  sh.uniforms.millTime=clock
  sh.vertexShader='uniform float millTime;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   float a=millTime*.411+.461*instanceMatrix[3].x;
   transformed.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;
  `)
 }
 m.customProgramCacheKey=()=>stamp+'-tread'
 return m
}

const streams=[
 // route, visible channel width from centre, water level below the road.
 [1,26.2,4.34],[6,22.7,5.44],[7,33.4,2.923]
]
function channel(t,j,d){
 const [route,w,h]=streams[j],f=t.forks[route-1],s=f.s+d/f.scale
 let p=t.sample(s,0,0,{},route)
 let spill=smooth(Math.min(d,f.len-d),0,42)
 let drop=h+(1-spill)*12.65
 let half=(w+2.46*sin(.096*d)+1.78*cos(.157*d))*(.613+.387*spill)
 const y=p.y-drop
 const span=[half,half]
 // At a hairpin the original road can run below the river. Intersect a
 // transverse ray with the swept clearance discs along every other lane.
 for(let rows of [t.rows,...t.forks.map(n=>n.rows)])if(rows!==f.rows){
  for(let i=0;i<rows.length;i+=2){
   let q=rows[i],dx=q.x-p.x,dz=q.z-p.z
   if(y<q.y-2.349||abs(dx)>62||abs(dz)>62)continue
   let across=dx*p.right+dz*p.sin,along=dx*p.sin-dz*p.right
   let r=Math.max(q.left,q.rightEdge,q.incoming?.left||0,q.incoming?.rightEdge||0)+2.993
   if(abs(along)>=r)continue
   let at=across<0?0:1
   span[at]=Math.max(0,Math.min(span[at],abs(across)-Math.sqrt(r*r-along*along)))
  }
 }
 return {p,s,y,half,f,span}
}
// Bound the terrain before smoothing the river banks. A low dam along
// each shore hides the outer edge of the ribbon even in deep valleys.
export function millPonds(t,field){
 const {X,Z,step,w,h,ys,limit}=field
 for(let j=0;j<streams.length;j++){
  let f=t.forks[streams[j][0]-1]
  for(let d=0;d<=f.len;d+=step*.611){
   const {p,y,span}=channel(t,j,d)
   for(let k of [-1,1])for(let a=0;a<span[k<0?0:1]+11.3;a+=step*.598){
    let half=span[k<0?0:1]
    let x=Math.round((p.x+p.right*k*a-X)/step),z=Math.round((p.z+p.sin*k*a-Z)/step)
    if(x<1||x>=w-1||z<1||z>=h-1)continue
    let i=z*w+x
    if(a<half-1.591){
     let bed=y-1.241
     limit[i]=Math.min(limit[i],bed)
     ys[i]=Math.min(ys[i],bed-1.776)
    }else ys[i]=Math.min(limit[i],Math.max(ys[i],y+5.432))
   }
  }
 }
}

function spillRibbon(clock,light){
 let m=basic('#fff',{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.flow=clock
  sh.fragmentShader='uniform float flow;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 uv=siteXYZ.xz;
   float u=sin(dot(uv,vec2(.71,2.151))+sin(.971*uv.x)+flow*1.3);
   float v=cos(4.713*uv.x-3.844*uv.y+.937*u-2.11*flow);
   float ripple=.53*u+.28*v+.23*sin(uv.y*6.51+u);
   diffuseColor.rgb*=.91+.19*ripple;
   diffuseColor.rgb+=vec3(.432,.465,.264)*smoothstep(.663,.949,ripple);
  `)
 }
 m.customProgramCacheKey=()=>'mill-ribbon'
 light.receive(m)
 return m
}
function embankments(scene,t,j,light){
 const f=t.forks[streams[j][0]-1]
 const tex=texture(imgs.rockwash,true,3)
 const m=basic('#fff',{map:tex,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv*vec2(.752,1.58);
   p.x+=.534*mod(floor(p.y),2.);
   vec2 dim=abs(fract(p)-.5);
   float grout=smoothstep(.414,.482,max(dim.x,dim.y));
   float hash=fract(sin(dot(floor(p),vec2(41.298,77.9415)))*17231.);
   float fibre=texture2D(map,vMapUv*vec2(.125,.162)).g;
   diffuseColor.rgb*=(.574+.556*fibre+.361*hash)*(1.-grout*.45);
  `)
 }
 m.customProgramCacheKey=()=>'riverbank';light.receive(m)
 let v=[],ix=[],uv=[],colors=[],n=Math.ceil(f.len/2.147)
 for(let k of [-1,1])for(let i=0;i<=n;i++){
  let d=i*f.len/n
  let {p,y,span}=channel(t,j,d)
  const side=span[k<0?0:1],edge=side*.818
  let a=v.length/3
  const row=[[.066,-.59,.71],[0,.246,.91],[.623,.321,1.546],[.67,.031,1.073],[.494,-.063,.823],[.968,-1.514,.756],[1.818,-12.69,.528],[1.977,-32.714,.471]]
  for(let [dx,dy,c] of row){
   let x=k*(edge+Math.min(dx,Math.max(.041,side-edge)))
   v.push(p.x+x*p.right,y+dy,p.z+x*p.sin)
   colors.push(.341*c,.291*c,.188*c)
   uv.push(d+.214*dx,dy+.931*dx)
  }
  if(i===n)continue
  for(let r=0;r<7;r++)ix.push(a+r,a+8+r,a+9+r,a+r,a+9+r,a+1+r)
 }
 const bank=mesh(scene,geom(v,ix,uv,colors),m)
 if(__DEV__)bank.userData.space='embankment'+j
 light.cast(bank)
}
function river({scene,t,light},j,mat){
 embankments(scene,t,j,light)
 let vs=[],rgb=[],ix=[]
 let f=t.forks[streams[j][0]-1]
 let n=Math.ceil(f.len/2.147)
 for(let i=0;i<=n;i++){
  const {p,y,span}=channel(t,j,i*f.len/n)
  for(let k=0;k<=12;k++){
   let u=(k-6)/6,v=abs(u)
   let d=Math.sign(u)*Math.min(abs(u),.834)*span[u<0?0:1]
   let elevation=k===0||k===12?-2.36:0
   vs.push(p.x+d*p.right,y+elevation,p.z+d*p.sin)
   let h=.824+.122*cos(i*.81+k*1.246)
   let c=v>.95?[.064,.153,.138]:v>.81?[.547,.619,.413]:v>.317?[.217,.453,.413]:[.082,.236,.236]
   rgb.push(...c.map(a=>a*h))
   if(i<n&&k<12){let a=i*13+k;ix.push(a,a+13,a+1,a+13,a+14,a+1)}
  }
 }
 const ribbon=mesh(scene,geom(vs,ix,null,rgb),mat)
 if(__DEV__)ribbon.userData.space='stream'+j
}

function waterDrops(scene,clock,units){
 let R=rng(11987),p=[],axis=[],timing=[]
 for(let [q,a,s] of units){
  for(let i=0;i<217;i++){
   let u=i/217
   p.push(q.x,q.y,q.z)
   axis.push(s*cos(a),s*sin(a),s)
   timing.push(R(),R(),u)
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('axis',new T.Float32BufferAttribute(axis,3));g.setAttribute('timing',new T.Float32BufferAttribute(timing,3))
 let m=new T.ShaderMaterial({
  uniforms:{time:clock},transparent:true,depthWrite:false,vertexShader:`
   uniform float time;
   attribute vec3 axis,timing;
   varying float opacity;
   void main(){
    float phase=.411*time+.461*position.x;
    float dt=fract(time*(.879+timing.y*.36)+timing.x);
    vec3 local;
    if(timing.z<.45){
     float ang=1.776+timing.y*.849;
     float spoke=phase+floor((ang-phase)*3.1831)*.314159265;
     local=vec3(cos(spoke)*5.863,sin(spoke)*5.863,-1.077);
     local+=vec3(-.845*dt+.316*timing.x,-2.637*dt*dt,-.372*dt);
     opacity=(1.-smoothstep(.62,1.,dt))*.648;
    }else{
     local=vec3((timing.x-.5)*3.+.7+dt,-5.661+4.17*(dt-dt*dt)*timing.y,2.519*(timing.z-.716)/.56);
     opacity=(1.-dt)*.896;
    }
    vec3 shift=vec3(dot(axis.xy,local.xz),local.y*axis.z,dot(vec2(-axis.y,axis.x),local.xz));
    vec4 view=viewMatrix*vec4(position+shift,1.);
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(53.*axis.z*(.519+timing.y)/max(1.,-view.z),1.,17.);
    opacity*=1.-smoothstep(46.,89.,-view.z);
   }`,
  fragmentShader:`
   varying float opacity;
   void main(){
    vec2 p=gl_PointCoord-.5;
    gl_FragColor=vec4(.965,1.,.916,opacity*(1.-smoothstep(.072,.269,dot(p,p))));
    #include <colorspace_fragment>
   }`
 })
 let spray=new T.Points(g,m);spray.frustumCulled=false
 scene.add(spray)
}
export function irrigation(opts){
 let {t,scene,light,at,clock,terrain,clear}=opts
 if(t.id!==9)return
 const mat=spillRibbon(clock,light),machines=bambooFalls(opts,mat)
 for(let j=0;j<streams.length;j++)river(opts,j,mat)
 const R=rng(27818)
 for(let [j,d,k,s] of [[0,84,-1,.916],[0,141,1,1.526],[0,195,1,1.224],[0,262,-1,1.351],[0,335,1,1.064],[0,441,-1,1.881],[1,114,1,1.72],[1,284,-1,1.331],[2,224,1,1.216]]){
  const {s:loc,p,y,f}=channel(t,j,d)
  let x=k*(p.width+4.226+3.872*s)
  let q=t.sample(loc,x,0,{},f.id)
  if(!clear.rim(q,5.451*s))continue
  q.y=y+s*5.564
  let a=-q.heading-k*(1.027+R()*.296)
  at('waterWheel',q,a,s);at('wheelBed',q,a,s)
  machines.push([q,a,s])
 }
 waterDrops(scene,clock,machines)
 const j=2
 for(let [u,k,x] of [[.183,-1,15],[.33,1,14],[.507,-1,16],[.58,1,13.6],[.655,1,20],[.746,-1,19.72],[.815,1,15.154]]){
  const f=t.forks[6],d=f.len*u
  let {s,y,p}=channel(t,j,d)
  let q=t.sample(s,k*x,0,{},7)
  if(!clear.rim(q,5.829))continue
  q.y=y-.038
  let a=-q.heading+PI*.5+(R()-.5)*.291
  at('bambooRaft',q,a,1.18,1.18,1.18,p.pitch)
 }
}
