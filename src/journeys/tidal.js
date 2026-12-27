// 低浪上的白线不是贴图。按赛道在世界中的切向铺开，在波顶被风掀起并开始碎落。
// 颗粒的落点在路沿以内。越靠近镜头、接近视线正中间，泡沫越薄。
import * as T from 'three'
import {mix,smooth,rng,clamp,mod} from '../data.js'
import {mesh,geom,color,PI,TAU} from '../util.js'
import {dams,gyres,channelX,frontFit,rinseFactor,sandAxis,springFront} from './flood.js'
const {sin,cos,abs,min,max,floor,exp,sqrt}=Math
const bands=3,taps=48,rows=6,travel=32
function curtain(o){
 const v=[],ix=[],uv=[]
 for(let j=0;j<bands;j++){
  for(let i=0;i<=taps;i++)for(let k=0;k<rows;k++){
   const n=v.length/3
   v.push(0,0,0);uv.push(i/taps,k/(rows-1))
   if(k&&i)ix.push(n-1,n-1-rows,n,n,n-1-rows,n-rows)
  }
 }
 const g=geom(v,ix,uv),pos=g.attributes.position.setUsage(T.DynamicDrawUsage)
 const mark=new T.Float32BufferAttribute(new Float32Array(pos.count),1).setUsage(T.DynamicDrawUsage)
 g.setAttribute('power',mark)
 const m=new T.ShaderMaterial({
  side:T.DoubleSide,depthWrite:false,transparent:true,forceSinglePass:true,uniforms:{tide:{value:0}},
  vertexShader:`
   attribute float power;
   varying vec4 wet;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    wet=vec4(uv.x,uv.y,power,-p.z);
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   uniform float tide;
   varying vec4 wet;
   void main(){
    float u=wet.x,v=wet.y,depth=wet.w;
    float r=(v-.027*sin(54.43*u+tide*5.91));
    float flicker=.5+.5*cos(u*179.214+.743*sin(v*4.819)-tide*4.532);
    float foam=.69+.153*cos(47.82*u+7.1*v+4.7*tide)+.107*sin(27.1*v+13.*u);
    vec3 base=mix(vec3(.014,.242,.216),vec3(.232,.636,.558),foam);
    base=mix(base,vec3(.938,.988,.886),smoothstep(.389,.911,r+.074*flicker+.097*cos(r*34.)));
    float alpha=clamp((.157+.194*v+.142*flicker+.331*smoothstep(.71,.883,r))*wet.z,0.,.849);
    gl_FragColor=vec4(base,alpha*(1.-smoothstep(.908,1.01,v))*smoothstep(2.03,10.74,depth)*(1.-smoothstep(92.,168.,depth)));
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,g,m);obj.frustumCulled=false;obj.visible=false;obj.renderOrder=2.91
 const line={}
 return (r,w,head)=>{
  if(!w){obj.visible=false;return}
  const now=r.t
  obj.visible=true;m.uniforms.tide.value=now
  let n=0
  for(let j=0;j<bands;j++){
   const at=head-dams.wake*j,axis=channelX(at)
   const age=now-w.at-.5*j
   const bank=smooth(age,.018,.261)*smooth(at,w.start-1,w.start+12)*(1-smooth(at,dams.reach-34,dams.reach))
   o.t.sample(at,0,0,line)
   const a=line.left,b=line.rightEdge
   for(let i=0;i<=taps;i++){
    let u=i/taps,x=mix(-a+.47,b-.47,u)
    let crest=at+.046*(x-axis)**2+.357*cos(u*31+now*4.22)
    let track=bank*frontFit(w,now,crest,x)
    const tilt=(.593+.217*sin(u*63.6+now*4.347)+.16*cos(u*37.3-now*3.106))*(1-.168*j)
    const height=track*tilt*(.413+.664*abs(x)/12)
    const weight=track*(.942-.176*j)
    for(let k=0;k<rows;k++){
     let f=k/(rows-1),s=crest+.893*f-6.227*(1-f)**2
     o.t.sample(s,x,.034+height*f*f*(1-.35*smooth(f,.78,1)),line)
     pos.setXYZ(n,line.x,line.y,line.z)
     mark.setX(n++,weight)
    }
   }
  }
  pos.needsUpdate=mark.needsUpdate=true
 }
}

// 同一批实例复用给浪花、飞沙、石门水线和木轮滴水。全部时序依赖比赛时间，
// 暂停、截图和回放时不会把粒子重新散一遍。
export function sprayInk(scene,n){
 const g=new T.InstancedBufferGeometry()
 const attr=(key,size)=>{
  const a=new T.InstancedBufferAttribute(new Float32Array(n*size),size).setUsage(T.DynamicDrawUsage)
  g.setAttribute(key,a);return a
 }
 const shot=attr('spout',4),velocity=attr('drop',4),ink=attr('mark',4)
 g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,-1,1,0,1,-1,0,1,1,0],3))
 g.setIndex([0,1,2,2,1,3])
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec4 spout,drop,mark;
   varying vec4 paper;varying vec2 tex;
   void main(){
    vec4 p=modelViewMatrix*vec4(spout.xyz,1.);
    vec3 v=mat3(modelViewMatrix)*drop.xyz;
    vec2 along=normalize(v.xy+vec2(.0001,.0002));
    float behind=.87+.127*position.y;
    p.xy+=spout.w*(along*drop.w*position.y+vec2(-along.y,along.x)*position.x*behind);
    gl_Position=projectionMatrix*p;
    float vis=smoothstep(2.42,6.73,-p.z)*(1.-smoothstep(88.,164.,-p.z));
    paper=vec4(mark.xyz,mark.w*vis);
    tex=position.xy;
   }`,
  fragmentShader:`
   varying vec4 paper;varying vec2 tex;
   void main(){
    vec2 p=tex;
    p.x+=.17*(p.y*p.y-.53);
    float k=1.-smoothstep(.217,.933,dot(p,p));
    gl_FragColor=vec4(paper.rgb,paper.a*k);
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(scene,g,mat);obj.frustumCulled=false;obj.visible=false;obj.renderOrder=4.3
 let i=0
 return {
  put(x,y,z,vx,vy,vz,size,l,c,a){
   if(i>=n||a<.029)return
   shot.setXYZW(i,x,y,z,size);velocity.setXYZW(i,vx,vy,vz,l)
   ink.setXYZW(i,c.r,c.g,c.b,a);i++
  },
  seal(){
   obj.visible=i>0;g.instanceCount=i
   if(i)shot.needsUpdate=velocity.needsUpdate=ink.needsUpdate=true
   i=0
  }
 }
}
const shade=['#eeffd8','#c0ecd8','#7bcec6','#e8b95b','#a37c3e','#fedb88','#e1feef','#68d5d2'].map(c=>color(c))
export function waterFeather(o){
 const draw=curtain(o),R=rng(72631),splash=sprayInk(o.scene,1248)
 const dots=Array.from({length:728},(_,i)=>({k:R(),n:R(),v:R(),f:R(),z:R(),size:.034+.083*R()**2,h:sin(i*1.963)}))
 const p={}
 function off(r){draw(r,null);splash.seal()}
 return function(r,eye,prefs){
  const speed=mod(r.me.s,o.t.L)
  const on=!!(prefs?.fx??r.p.fx)
  const flux=r.works?.flood,head=flux?springFront(flux,r.t):0
  const wave=flux&&head<dams.reach+85&&abs(speed-head)<286?flux:null
  const sand=speed>4920&&speed<5640
  const gate=speed>=9350&&speed<=9789
  const shallows=speed>2411&&speed<2771&&r.me.route===2
  const canal=r.me.route===1&&r.me.canal
  if(!wave&&!sand&&!gate&&!shallows&&!canal)return off(r)
  draw(r,wave,head)
  if(!on)return splash.seal()
  const count=prefs?.quality===0?322:prefs?.quality===2?709:523
  const now=r.t
  if(wave){
   for(let i=0;i<count;i++){
    const u=dots[i],j=i%3
    let center=head-dams.wake*j
    const age=now-wave.at-.53*j
    if(age<=0||center>dams.reach+4)continue
    let x=channelX(center)+18.46*(u.k-.5)
    let val=now*(1.718+.438*u.z)+u.v,life=val-floor(val)
    let s=center+.046*(x-channelX(center))**2-1.13-6.46*life+2.135*u.z
    const a=frontFit(wave,now,s,x)
    if(!a)continue
    const q=4*life*(1-life),u0=x>=0?1:-1
    const peak=(.227+u.f**2*(.717+.442*smooth(abs(x),2.841,8.167)))*a
    o.t.sample(s,0,0,p)
    const side=x+u0*life*u.n*1.463
    if(side>p.rightEdge-.336||side<.336-p.left)continue
    const y=p.y+side*p.bank+.093+q*peak+.269*(1-life)
    const glow=a*sin(PI*life)*(.781+.208*u.z)
    splash.put(p.x+p.right*side,y,p.z+p.sin*side,p.sin+1.94*u0*p.right*u.n,(1-2*life)*4.5*peak,-p.right+1.94*u0*p.sin*u.n,u.size*(u.f+.386),1.35+u.z*1.435,shade[i%3],glow)
   }
  }
  if(sand){
   for(let k=0;k<2;k++){
    const v=gyres[k]
    if(speed<v.s-204||speed>v.s+109)continue
    const w=r.works.plumes?.[k],lift=rinseFactor(w,now),t=w?now-w.t:-1
    // 被车尾甩起的砂在外岸落下。内侧留给下一辆车的清水线。
    const blow=t<0?0:smooth(t,0,.269)*(1-smooth(t,.713,1.147))
    for(let i=0;i<count;i++){
     const u=dots[i]
     let s=v.s+v.wide*2*(u.k-.5)
     if(s<speed-18||s>speed+130)continue
     let at=.916*now+u.f,life=at-floor(at),arc=sin(PI*life)
     const point=sandAxis(v,s,now)
     let off=life*(4+9.4*blow)-2.14+(u.z-.5)*3.884+blow*3.587
     let side=point+v.side*off
     const f=1-smooth(abs(u.k-.5),.19,.5)
     o.t.sample(s,0,0,p)
     if(side>p.rightEdge-.21||side<.21-p.left)continue
     const dy=(.211+.613*blow)*arc*u.v+.487*blow*u.n
     const y=p.y+side*p.bank+.037+dy
     const wash=(lift-blow>.25),power=(.847-.357*lift+.109*blow)*f*arc
     splash.put(p.x+p.right*side,y,p.z+p.sin*side,p.right*v.side,(.5-life)*2.056,p.sin*v.side,.064+.061*u.v,.876+u.n*.96,shade[wash?i%3:3+i%3],power)
    }
   }
  }
  if(gate||shallows||canal){
   const a=r.me
   const rate=(canal?min(1.39,canal.fit+.71*(1-smooth(r.t-canal.at,.032,.37))):shallows?smooth(speed,2511,2553)*(1-smooth(speed,2629,2672)):a.roadArt?.intake?.amp||0)*smooth(a.v,13,48)
   if(rate>.067&&!a.air&&a.h<.092)for(let i=0;i<147;i++){
    const side=i%2===0?1:-1,u=dots[i]
    let at=3.011*now+u.f,life=at-floor(at),arc=sin(PI*life)
    const x=a.x+side*(.786+life*1.527*u.k)-a.vx*life*.248
    o.t.sample(a.s-1.47-(a.v*life*.142),x,.096+(.341+.395*u.z)*arc,p,a.route)
    splash.put(p.x,p.y,p.z,-p.sin+.728*side*p.right,(.5-life)*1.38,p.right+.728*side*p.sin,u.size,1.632+u.v,shade[i%3],rate*.811*arc)
   }
  }
  splash.seal()
 }
}

