import * as T from 'three'
import {clamp,smooth,mix,rng,mod} from './data.js'
import {PI,TAU,canvas,mesh,basic,texture} from './util.js'
import {shape,plumage} from './inkSwallow.js'
import {nearFeather,perches} from './featherTurn.js'
import {pen} from './wash/nib.js'
const {abs,min,max,sin,cos,sqrt}=Math
// 整笔铺在实际曲面上，中心留出路砖。收笔向内翻，枯笔露出墨底。
// 这两幅路标共用七段纵向笔迹和一个燕剪轮廓。飞燕是独立的立体模型。
function stroke(blue){
 const g=canvas(512,1024),R=rng(83701)
 const ink=blue?'#073432':'#5d260c',col=blue?'#15c5b7':'#ff9f18'
 const bright=blue?'#80ffda':'#ffd569',tip=blue?'#eaffed':'#fff8c6'
 const draw=(line,c,h=1,w=1,n=23)=>pen(g,line.map(([x,y,b])=>[x,y,b*w]),c,10004+Math.floor(230*R()),n,h,3)
 const path=(line)=>{
  draw(line,ink,.84,1.376,47)
  draw(line,col,.95,1,34)
  draw(line,bright,.943,.551)
  draw(line,tip,.95,.183,14)
 }
 for(const k of [-1,1]){
  g.save();g.translate(256,0);g.scale(k,1)
  const arc=[[4,15,.31],[68,117,8],[149,215,23],[192,315,33],[179,437,49],[124,585,27],[74,761,7],[37,991,.5]]
  path(arc)
  draw([[13,56,.1],[88,173,1.3],[176,299,6],[159,459,13],[88,622,.4]],tip,.82)
  draw([[207,185,.51],[231,304,5],[218,431,11],[168,564,5],[112,671,1]],bright,.919)
  // 燕剪从肩部扬起，尾部以一笔收束。
  path([[1,401,48],[46,393,46],[111,361,36],[143,334,28],[126,389,24],[67,448,18],[28,471,10],[0,463,11]])
  draw([[138,375,1],[123,435,13],[83,473,15],[58,483,1]],bright)
  path([[2,442,27],[24,506,21],[45,571,12],[119,686,1]])
  for(let i=0;i<100;i++){
   const y=130+R()*646,f=R()**2
   let x=105+74*cos((y-350)*.006)+R()*91-26
   g.fillStyle=i%3===0?tip:i%4===1?ink:bright
   g.globalAlpha=.391+.534*R()
   g.beginPath();g.ellipse(x,y,.53+f*2.833,1.214+R()*3.315,-.406,.01,TAU);g.fill()
  }
  g.restore()
 }
 path([[255,512,1],[256,426,44],[256,389,36],[256,331,1]])
 const tex=texture(g.canvas,false,8)
 tex.name='掠燕·'+(blue?'青墨':'金墨')
 return tex
}
const N=44
function curve(scene,blue){
 const geo=new T.BufferGeometry()
 const v=new T.BufferAttribute(new Float32Array((N+1)*9),3)
 let ix=[],uv=[]
 for(let i=0;i<=N;i++){
  let a=i*3
  for(let j=0;j<3;j++){
   uv.push(j*.5,i/N)
   if(i&&j>0)ix.push(a+j-4,a+j-3,a+j-1,a+j-3,a+j,a+j-1)
  }
 }
 geo.setAttribute('position',v);geo.setIndex(ix)
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const mat=basic('#fff',{map:stroke(blue),transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})
 const o=mesh(scene,geo,mat);o.frustumCulled=false
 o.renderOrder=.7
 const lamp={value:0},loop={value:0}
 mat.onBeforeCompile=sh=>{
  sh.uniforms.inkT=loop;sh.uniforms.inkPower=lamp
  sh.fragmentShader='uniform float inkT; uniform float inkPower;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float wave=vMapUv.y-fract(inkT);
    float streak=exp(-63.*wave*wave);
    diffuseColor.rgb*=1.+inkPower*(streak*.66+.093);
    diffuseColor.rgb+=vec3(.16,.165,.096)*streak*inkPower;
  `)
 }
 mat.customProgramCacheKey=()=>'lightbrush'
 function set(t,g){
  const y=blue?g.y:g.x,s=blue?g.e:g.s
  for(let i=0;i<=N;i++){
   const u=i/N,at=s+(u-.52)*(blue?24.3:32.5)
   const m=y+(blue?g.x-y:-g.side*1.737)*(1-smooth(u,0,.537))
   const radius=blue?Math.max(3.53,g.reach):Math.max(3.94,g.margin)
   for(let j=0;j<3;j++){
    const x=m+(j-1)*radius
    const p=t.sample(at,x,.071)
    v.setXYZ(i*3+j,p.x,p.y,p.z)
   }
  }
  v.needsUpdate=true
 }
 return {set,draw(t,alpha,fx){
  o.visible=alpha>.004;mat.opacity=alpha
  loop.value=fx?t*1.112+(blue?.63:0):0;lamp.value=fx?alpha:0
 }}
}
export function swiftTrail(scene,r){
 const t=r.map
 if(r.p.mode>=4||!perches[t.id])return ()=>{}
 const ground=[curve(scene,false),curve(scene,true)]
 const clock={value:0},quill=shape(),flight=plumage(clock)
 const cap=8,A=new T.InstancedBufferAttribute(new Float32Array(cap*3),3).setUsage(T.DynamicDrawUsage)
 quill.setAttribute('voyage',A)
 const flock=new T.InstancedMesh(quill,flight,cap),locator=new T.Object3D()
 flock.frustumCulled=false;flock.count=0;flock.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(flock)
 let active=null
 const draw=(s,x,h,scale,dir,beat,bank,tilt,shade,i=0)=>{
  if(scale<.034||flock.count>=cap)return
  const p=t.sample(s,x,h)
  locator.position.set(p.x,p.y,p.z)
  locator.rotation.set(p.pitch+tilt,-p.heading-dir,p.bank+bank,'YXZ')
  locator.scale.setScalar(scale);locator.updateMatrix()
  let idx=flock.count++
  flock.setMatrixAt(idx,locator.matrix)
  A.setXYZ(idx,i*1.538+.1,beat,shade)
 }
 return (prefs,hood)=>{
  const a=r.me,d=mod(a.s,t.L),g=nearFeather(a,t,175,88)
  const now=r.t,fx=prefs.fx
  clock.value=fx?now:.582
  flock.count=0
  if(!g||a.scatter||r.reverse||a.air&&a.h>2.1){
   ground.forEach(v=>v.draw(now,0,fx))
   flock.visible=false
   return
  }
  if(active!==g){ground.forEach(v=>v.set(t,g));active=g}
  const fade=1-smooth(g.s-d,118,172)
  const fetched=g.s===a.wingCue?.s&&now-a.wingCue.t<5
  const stage=fetched?a.wingCue.style:'',age=fetched?now-a.wingCue.t:0
  const hid=1-smooth(d-g.s,6,26),rise=stage==='rise',fold=stage==='fold'
  const first=fade*hid*(fetched?1-smooth(age,.05,.41):1)
  const second=(1-smooth(g.e-d,65,135))*smooth(d,g.s-116,g.s-52)*(1-smooth(d-g.e,4,25))*
    (fold?1-smooth(age,0,.17):rise?1-smooth(age,.08,.37):a.wingTurn?1:d>g.s+13?.074:.499)
  ground[0].draw(now,first,fx)
  ground[1].draw(now,second,fx)
  if(fx){
   for(let k=0;k<2;k++){
    const pos=k?g.e:g.s,x=k?g.y:g.x,base=k?second:first
    // 在驾驶者抵达前收翅向外让开，任何视角都不从镜头前穿过。
    const approach=smooth(pos-d,hood?11:3,hood?19:12)
    const bank=g.side*(.038+.14*sin(4.6*now+k))
    const taper=base*approach
    draw(pos+.707*sin(now*2.4+k),x+.19*sin(now*3.37),1.062+.126*sin(now*5.12+k),taper*.98,g.side*.121,12.349,bank,.141,k?-1.4:1.4,k)
   }
   if(stage&&age<1.184){
    let many=fold?3:rise?4:1
    for(let j=0;j<many;j++){
     const v=clamp((age-j*.053)/(j?.864:.964))
     let side=j%2?-g.side:g.side
     const alpha=smooth(v,0,.174)*(1-smooth(v,.628,1))
     const high=smooth(v,0,.764)
     const ahead=hood?14:9
     let s=d+ahead+v*(15+4*j)+j*2.4
     let x=side*(t.sample(s).width*(.499+.583*high)+.419*j)
     let y=1.16+high*(3.173+j*.717)+.162*sin(now*11+j)
     let safety=hood?smooth(abs(x-a.x),2.7,4.41):1
     draw(s,x,y,alpha*(j===0?.913:.617)*safety,side*(.13+.26*high),13.71,-side*(.34+.14*j),.32-high*.19,rise?-1.4:1.4,2+j)
    }
   }
  }
  flock.visible=flock.count>0
  if(flock.visible){flock.instanceMatrix.needsUpdate=true;A.needsUpdate=true}
 }
}
