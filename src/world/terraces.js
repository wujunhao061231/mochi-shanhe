import * as T from 'three'
import {clamp,mix,smooth} from '../data.js'
import {PI,TAU,basic,texture,mesh,imgs} from '../util.js'

// Flat fields share a water level. Individual bands vary in height so the
// contour lines do not behave like a flight of uniform steps.
const floorOf=h=>Math.floor((h-.913)/3.431)
const band=k=>k*3.431+.913+.467*Math.sin(k*1.42)+.228*Math.sin(k*2.318)
function indexOf(h){
 const i=floorOf(h)
 return h<band(i)?i-1:h>=band(i+1)?i+1:i
}
// 两层水槽之间实际高差超过一百五十米。如果只按最近路面作高度，
// 两条路的中垂线会出现笔直的土墙。由下槽和上槽共同决定这里的山体断面。
function chutes(field,near,nodes,t,limit){
 const {X,Z,w,h,step,ys}=field
 const low=[],high=[]
 for(let s=1610;s<=2570;s+=7.12)low.push(t.sample(s,0))
 for(let s=4440;s<=5550;s+=7.12)high.push(t.sample(s,0))
 const foot=(land,x,z)=>{
  let best=196*196,mark=null
  for(let q of land){
   let dist=(q.x-x)**2+(q.z-z)**2
   if(dist<best){best=dist;mark=q}
  }
  return mark?[Math.sqrt(best),mark.y]:null
 }
 for(let j=1;j<h-1;j++){
  let z=Z+step*j
  if(z< -825||z> -348)continue
  for(let i=1;i<w-1;i++){
   let x=X+step*i,k=i+j*w,s=nodes[near[k]]?.s
   if(!s||x< -371||x>516||s<1632||s>2570&&s<4440||s>5549)continue
   let lower=foot(low,x,z)
   if(!lower||lower[0]<21)continue
   let upper=foot(high,x,z)
   if(!upper||upper[0]<18)continue
   const [d,y]=lower,[e,top]=upper,L=d+e
   let weight=(1-smooth(L,203,287))*smooth(d,21,37)*smooth(e,18,32)*(1-smooth(d,151,191))*(1-smooth(e,151,191))
   if(weight===0)continue
   // 底层稻田、错开的石脉、山阴的青苔台，与上层水渠各自留有净空。
   let u=x+z*.497,v=x*.804-z*.73
   let noise=.48*Math.sin(.072*u-.018*z)+.33*Math.cos(.15*v+.049*u)+.15*Math.cos(.268*x-.192*z)+.104*Math.sin(.281*x+.281*z)
   let reach=d+Math.min(15,L*.115)*noise+.09*(d-e)*noise
   let v0=clamp((reach-19)/(L-39))
   let bed=y-.2+.383*(d-19)+2.355*noise
   let belt=top-7-.177*(e-18)+4.3*noise
   let weight1=.33*smooth(v0,.218,.405)+.25*smooth(v0,.429,.598)+.42*smooth(v0,.594,.916)
   let target=mix(bed,belt,weight1)
   ys[k]=mix(ys[k],Math.min(target,limit[k]),weight)
  }
 }
}
export function terraceProfile(field,nodes,nearest,track,limit){
 chutes(field,nearest,nodes,track,limit)
 const {w,h,X,Z,step,ys,stone,at}=field
 let n=w*h
 const near=new Uint8Array(n),strength=new Float32Array(n),water=new Float32Array(n),grain=new Float32Array(n)
 for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){
  let k=i+j*w
  let a=nodes[nearest[k]]
  if(!a)continue
  let x=X+i*step,z=Z+j*step
  near[k]=((x-a.a.x)**2+(z-a.a.z)**2<69**2&&Math.abs(ys[k]-a.a.y)<33)?1:0
  let ix=(ys[k+1]-ys[k-1])*.5/step,iz=(ys[k+w]-ys[k-w])*.5/step
  let slope=Math.hypot(ix,iz)
  const hard=Math.max(Math.abs(ys[k+1]-ys[k]),Math.abs(ys[k-1]-ys[k]),Math.abs(ys[k-w]-ys[k]),Math.abs(ys[k+w]-ys[k]))/step
  strength[k]=(1-smooth(Math.max(slope,hard*.733),.92,1.547))*smooth(ys[k],-2,4.2)
  let t=a.s/track.L
  let wet=smooth(t,.092,.184)*(1-smooth(t,.384,.45))+.681*(1-smooth(t,.013,.087))+.896*smooth(t,.827,.961)
  const patch=.15*Math.sin(.0621*x-.053*z+.674)+.22*Math.cos(.041*x+.022*z)
  water[k]=clamp(wet*.94+.078+patch)
  grain[k]=clamp(.328+.515*smooth(t,.28,.641)*(1-smooth(t,.77,.873))+.167*Math.sin(.051*x+.026*z)+.213*Math.sin(.019*z-.027*x))
 }
 // 悬壁上的田沿收回到坡腰。临近陡坡的田面若只切一半，会留下竖向梯齿。
 const runout=strength.slice()
 for(let j=2;j<h-2;j++)for(let i=2;i<w-2;i++){
  const k=i+j*w
  if(!strength[k])continue
  let e=runout[k]
  for(let z=-1;z<=1;z++)for(let x=-1;x<=1;x++){
   const l=k+z*w+x
   e=Math.min(e,runout[l]+.156*(x*x+z*z))
  }
  strength[k]=smooth(e,.25,.948)
 }
 const ground=(x,z,arr=ys)=>{
  let y=at(x,z,arr)
  return arr===ys?mix(y,band(indexOf(y)),at(x,z,strength)):y
 }
 Object.assign(field,{at:ground,terrace:{strength,water,grain,near,height:at}})
}
function paddyMaterial(clock,light){
 const tex=texture(imgs.rockwash,true,4)
 tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping
 const m=basic('#fff',{map:tex,side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.wind=clock
  sh.vertexShader='uniform float wind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    vec3 transformed=position;
    if(uv.x>2.)transformed.xz+=vec2(.071,.134)*sin(dot(position.xz,vec2(.768,.503))+wind*1.916);
  `)
  sh.fragmentShader='uniform float wind;\n'+sh.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',`
   vec3 world=siteXYZ;
   vec3 d=world-cameraPosition;
   float dist=length(d);
   vec3 ray=d/max(dist,.001);
   vec3 face=abs(normalize(cross(dFdx(world),dFdy(world))));
   vec3 p=world*.042;
   vec3 ink=texture2D(map,p.xz*.63+vec2(.082,.11)).rgb;
   vec3 paper=texture2D(map,vec2(p.x-p.z*.7,p.y*.86+.311*p.z)*2.173).rgb;
   float wash=ink.g*.581+paper.r*.419;
   float rockInk=texture2D(map,vec2(p.z+.61*p.x,p.y)*2.37).r;
   vec3 rock=mix(vec3(.045,.066,.043),vec3(.383,.284,.121),.091+.416*face.y+.491*rockInk);
   rock*=.483+.811*rockInk+.338*paper.b;
   rock*=.471+.642*wash+.422*vColor.r;
   if(face.y<.786){
    vec2 fold=vec2(world.x*.876+world.z*.491,world.y);
    float pigment=texture2D(map,fold*vec2(.092,.024)+.12*ink.yz).r;
    float drip=texture2D(map,fold*vec2(.331,.056)+vec2(.23*rockInk,.12*wash)).r;
    float slash=texture2D(map,vec2(.118*fold.x,.661*p.y+1.63*p.z)+.188*paper.gb).g;
    float shade=clamp(.67*pigment+.36*drip+.58*slash-.12,0.,1.);
    vec3 cyan=mix(vec3(.013,.035,.033),vec3(.223,.341,.266),shade);
    float layer=.5+.5*sin(.431*world.y+.051*world.x+.167*world.z+5.47*wash);
    cyan*=.491+.56*layer+.681*slash+.231*face.x+.15*drip;
    float moss=smoothstep(.49,1.,face.y*.53+1.94*pigment-.68*slash+.39*layer-.29);
    cyan=mix(cyan,vec3(.106,.229,.047)*(.48+shade+.21*layer),moss*.631);
    rock=mix(cyan,rock,smoothstep(.226,.786,face.y)*.761);
   }
   float level=vMapUv.x;
   float stepFace=1.-step(-.25,level);
   float force=smoothstep(.21,.946,vMapUv.y);
   float outline=1.-smoothstep(.022,.116,abs(level-.036));
   float seam=smoothstep(.85,.994,level);
   float soil=1.-smoothstep(.075,.231,level);
   float cell=fract(13.47*sin(floor(world.y*2.+.2)*.174));
   vec2 q=world.xz;
   float plotMix=(.561+.439*sin(q.x*.044+q.y*.027+cell*5.68));
   float breeze=sin(q.x*.768+q.y*.503+wind*1.916+ink.g*4.217);
   float rows=.5+.5*sin(dot(q,vec2(12.24,6.577))+.456*breeze);
   float ripeness=clamp(.88*vColor.b+.297*plotMix-.12+.171*cell,0.,1.);
   vec3 rice=mix(vec3(.112,.202,.038),vec3(.659,.515,.087),smoothstep(.018,.577,ripeness));
   rice=mix(rice,vec3(.796,.368,.041),smoothstep(.602,.962,ripeness));
   rice*=.718+.71*wash+.184*rows+.136*breeze;
   float wave=.5+.5*sin(q.y*3.618+.67*q.x+sin(wind*.961+p.x*46.)*.9+wind*1.41);
   vec3 gleam=vec3(.279,.523,.498);
   float w=.138*wave+.481*ink.r+.251*sin(q.x*.056+p.z*1.241);
   gleam=mix(gleam,vec3(.986,.842,.466),smoothstep(.483,.957,w+.193));
   gleam+=vec3(.47,.404,.213)*pow(max(0.,dot(normalize(vec3(ray.x,-ray.y,ray.z)),normalize(vec3(.267,.244,-1.)))),37.)*(.42+.58*wave);
   float isWet=smoothstep(.467,.578,vColor.g+.186*cell-.093);
   vec3 plot=mix(rice,gleam,isWet);
   vec3 lip=mix(vec3(.058,.088,.011),vec3(.252,.245,.046),ink.r);
   plot=mix(plot,lip,soil*.896);
   plot=mix(plot,vec3(.588,.423,.136),outline*(.43+.35*wash));
   plot*=1.-.481*seam;
   float top=clamp(2.172+level,0.,1.);
   // 田坎下缘是褐土，碎青苔压在夯土缝里。露出水面的穗尖在坎顶迎风分层。
   vec2 sideXZ=vec2(1.734*q.x+q.y,.743*q.y-q.x);
   vec3 peel=texture2D(map,vec2(.26*sideXZ.x+.041*sideXZ.y,top*.943+.1*paper.g)).rgb;
   float soilStroke=clamp(.36*ink.r+.363*paper.g+.332*peel.g+.29*rockInk,0.,1.);
   float furrow=top+.136*peel.r+.213*paper.g+.024*sin(sideXZ.x+sideXZ.y);
   float dry=1.-isWet;
   vec3 bank=mix(vec3(.03,.024,.009),vec3(.309,.193,.062),smoothstep(.084,.637,furrow));
   float seamY=sin(68.*furrow+5.3*peel.r-2.*paper.g);
   float shade=smoothstep(.239,.701,soilStroke);
   bank*=.316+.587*shade+.7*peel.g+.146*seamY+.15*paper.r;
   bank=mix(bank,vec3(.119,.18,.026),smoothstep(.423,.827,furrow-.44*peel.g)*.553);
   vec3 straw=mix(vec3(.093,.149,.019),vec3(.661,.371,.046),ripeness*dry);
   float blades=sin(23.*sideXZ.y+7.33*top+8.76*rockInk+1.7*breeze);
   float leaves=smoothstep(.732,.968,furrow+.081*blades);
   float sunLine=smoothstep(.85,1.,top-.31*peel.g+.174*paper.r);
   bank=mix(bank,straw*(.493+.862*peel.g+.281*shade+.162*blades+.306*sunLine),leaves);
   plot=mix(plot,bank,stepFace);
   if(stepFace<.5 && level<1.5)force*=smoothstep(.721,.976,face.y);
   if(level>1.5){
    float blade=level-2.;
    vec3 head=mix(straw*.563,straw*1.288+vec3(.134,.126,.035),blade);
    plot=head*(.694+.704*wash+.222*peel.g+.17*breeze);
   }
   diffuseColor.rgb=mix(rock,plot,force);
  `)
 }
 m.customProgramCacheKey=()=>'paddy-fields'
 light.receive(m)
 return m
}

// Clip the original ground triangles with horizontal planes. The top and
// bottom of each contour use the same XZ values, including at tile seams.
function paddyPatch(field,a,b,n){
 const {w,h,X,Z,step,ys,stone,terrace:{strength,water,grain,near}}=field
 const positions=[],attrs=[],colour=[],tris=[]
 let stopX=Math.min(w-1,a+n),stopZ=Math.min(h-1,b+n)
 const vert=(p,y,k)=>{
  positions.push(p[0],y,p[2])
  attrs.push(k,p[3]);colour.push(p[4],p[5],p[6])
 }
 const top=(poly,y,span)=>{
  let k=positions.length/3
  for(let p of poly)vert(p,mix(p[1],y,p[3]),clamp((p[1]-y)/span))
  for(let i=2;i<poly.length;i++)tris.push(k,k+i-1,k+i)
 }
 const split=(v,y,low)=>{
  let hi=[]
  let a=v[v.length-1]
  for(let b of v){
   if((a[1]<y)!==(b[1]<y)){
    let r=(y-a[1])/(b[1]-a[1])
    let c=[mix(a[0],b[0],r),y,mix(a[2],b[2],r),mix(a[3],b[3],r),mix(a[4],b[4],r),mix(a[5],b[5],r),mix(a[6],b[6],r)]
    low.push(c);hi.push(c)
   }
   if(b[1]<y)low.push(b)
   else hi.push(b)
   a=b
  }
  return hi
 }
 // 岸线三角丛。每丛贴着实际田埂生长，顶端高低和斜势按同一块田的风向变化。
 let seed=42+a*183+b*237
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
 let detailed=false
 function fringe(s,t,y){
  if(!detailed||Math.min(s[3],t[3])<.843||y<-.1)return
  const dx=t[0]-s[0],dz=t[2]-s[2],len=Math.hypot(dx,dz)
  const wet=(s[5]+t[5])*.5,dry=1-smooth(wet,.37,.75)
  let buzz=.5+.5*Math.sin(s[0]*.226+s[2]*.387+4*y)
  let base=(.387+dry*.266)*(.53+.76*buzz)
  for(let d=rand()*.469;d<len;d+=.27+rand()*.457){
   let k=d/len,e=s[0]+k*dx,z=s[2]+k*dz,h=base*(.359+rand()*.591)
   let nx=dx/len,nz=dz/len
   let j=positions.length/3,bow=(rand()-.53)*.86
   for(let l=0;l<2;l++){
    let u=l?.153:.102
    let bx=e+nx*bow*.253,bz=z+nz*bow*.253
    let stem=s[5]<.57?1:.73
    vert([bx-u*nx,y,bz-u*nz,s[3],s[4],s[5],s[6]],y-.076,2)
    vert([bx+u*nx,y,bz+u*nz,s[3],s[4],s[5],s[6]],y-.071,2)
    let sl=bow+(l?-.132:.111)
    vert([e+sl*nx+.126,y,z+sl*nz+.073,s[3],s[4],s[5],s[6]],y+h*stem*(l?.792:1),3)
    tris.push(j,j+1,j+2);j+=3
   }
  }
 }
 const triangle=(p,q,r)=>{
  detailed=p[7]||q[7]||r[7]
  let mx=Math.max(p[1],q[1],r[1]),mn=Math.min(p[1],q[1],r[1])
  if(mx<-2.12)return
  if(Math.max(p[3],q[3],r[3])<.001){
   let a=positions.length/3
   for(let pt of [p,q,r])vert(pt,pt[1],.5)
   tris.push(a,a+1,a+2)
   return
  }
  let v=[p,q,r],level=indexOf(mn),y=band(level),high=band(level+1)
  while(high<=mx){
   let low=[]
   v=split(v,high,low)
   if(low.length>2){
    top(low,y,high-y)
    let s=low[low.length-1]
    for(let t of low){
     if(s[1]===high&&t[1]===high){
      let k=positions.length/3
      vert(s,mix(high,y,s[3]),-2.172);vert(t,mix(high,y,t[3]),-2.172)
      vert(s,high,-1.172);vert(t,high,-1.172)
      tris.push(k,k+1,k+2,k+2,k+1,k+3)
      fringe(s,t,high)
     }
     s=t
    }
   }
   if(v.length<3)return
   level++;y=high;high=band(level+1)
  }
  top(v,y,high-y)
 }
 const cells=[]
 for(let j=b;j<=stopZ;j++){
  let row=[]
  for(let i=a;i<=stopX;i++){
   const k=j*w+i
   row.push([X+i*step,ys[k],Z+j*step,strength[k],stone[k],water[k],grain[k],near[k]])
  }
  if(cells.length){
   const prev=cells[cells.length-1]
   for(let i=0;i<row.length-1;i++){
    triangle(prev[i],row[i],prev[i+1])
    triangle(prev[i+1],row[i],row[i+1])
   }
  }
  cells.push(row)
 }
 if(!tris.length)return null
 let shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 shape.setAttribute('uv',new T.Float32BufferAttribute(attrs,2))
 shape.setAttribute('color',new T.Uint8BufferAttribute(colour.map(x=>Math.round(x*255)),3,true))
 shape.setIndex(tris)
 shape.computeBoundingSphere()
 return shape
}
export function terraces(scene,t,field,light,clock){
 const m=paddyMaterial(clock,light)
 let n=22
 for(let b=0;b<field.h-1;b+=n)for(let a=0;a<field.w-1;a+=n){
  let g=paddyPatch(field,a,b,n)
  if(g)light.cast(mesh(scene,g,m))
 }
 return field
}
