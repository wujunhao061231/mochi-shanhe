// 盘龙雪垄。金、朱、白三笔沿着路面的纵坡和路拱铺开。
// 绳梢只在后轮附近离开冰面，不横过追逐镜头或驾驶舱。
import * as T from 'three'
import {PI,TAU,surface} from '../util.js'
import {rng,smooth,mod,mix,clamp} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {leaf,path,press,ruyi,groundInk,wake} from './inkmarks.js'
import {reel as W,coilX} from '../paths/iceWhip.js'
import {pairedEaves} from './bronzeEcho.js'
import {lacquer} from './snowTop.js'
const {min,max,abs,sin,cos}=Math
const gilt='#ffca50',celadon='#144858',pale='#fff8ce',red='#d83320',white='#f8fffe',jade='#69ffef',black='#1b303d'
function sweep(g,dir){
 const R=rng(5537+dir)
 g.save();g.translate(512,210);g.scale(dir,1)
 const gold=dir<0,t=gold?gilt:red
 const bow=[[-491,89,.05],[-331,93,13],[-78,76,38],[116,45,78],[341,-21,107],[474,-116,.11]]
 press(g,bow,gold?'#652d10':'#761d1a',519,2.48)
 pen(g,bow.map(([x,y,w])=>[x,y,.83*w]),t,342,12,1)
 pen(g,bow.map(([x,y,w])=>[x+1,y-w*.255,w*.117]),pale,127,11,1)
 const tips=[[459,-101,.01],[389,-65,61],[317,-54,61],[199,-87,54],[65,-111,1]]
 press(g,tips,gold?'#cc771a':red,692,2.3)
 pen(g,tips.map(([x,y,w])=>[x-11,y-1,w*.581]),pale,814,9,.961)
 pen(g,[[109,156,.1],[228,122,26],[329,64,48],[376,11,41],[436,-58,.01]],gold?gilt:red,72,11,.978)
 pen(g,[[109,151,.31],[258,94,13],[341,37,23],[422,-42,.12]],pale,821,9,.92)
 for(let k=0;k<2;k++)ruyi(g,-223+k*124,27-14*k,.805+k*.326,gold?gilt:red,-.236)
 for(let j=0;j<99;j++){
  const x=R()*827-456
  spot(g,x,67-x*.11+R()*159-101,R()**2*5+.4,j%3?t:pale,-.36,.399)
 }
 g.restore()
}
function close(g,w,h){
 g.translate(w*.5,h*.51)
 for(let i of [0,1]){
  const bow=[[-462,-110,.04],[-287,-24,18],[0,13,45],[296,-24,19],[462,-110,.16]]
  g.save();g.translate(0,i?67:-28)
  pen(g,bow,celadon,107+i,16,.988)
  pen(g,bow.map(([x,y,w])=>[x,y,w*.679]),white,725+i,12,.956)
  pen(g,bow.map(([x,y,w])=>[x,y+.307*w,w*.127]),gilt,808,8,.912)
  g.restore()
 }
}
function ice(g,w,h){
 const R=rng(23122)
 // 冰刀压出的雾白，笔腹留一片青色。每一段的断头和分叉随冰纹错开。
 for(let j=0;j<46;j++){
  const x=w*(.16+.68*R()),z=h*(.14+.92*R())
  const c=j%3===0?'#92f9ea':j%3===1?white:'#24566c'
  const span=min(z,67+h*.837*R()),v=R()*21+3
  const a=[[x,z,.32],[x+3+R()*26,z-span*.293,v],[x+R()*19-8,z-span*.531,v*.768],[x,z-span,.11]]
  pen(g,a,c,j+7,12,.172+.22*R())
 }
 for(let k of [-1,1]){
  for(let j=0;j<4;j++){
   let x=w*(.5+.284*k),z=h-j*h*.242
   let m=x+k*(R()*29-9),e=white
   let arc=[[m-42*k,z+71,.03],[m+12*k,z-84,17],[m+33*k,z-213,29],[m+21*k,z-379,9],[m-11*k,z-531,.01]]
   const fray=(d,l)=>arc.map(([x,y,t])=>[x+d*k,y,t*l])
   pen(g,fray(0,1.63),celadon,84+j,18,.61)
   pen(g,fray(2,.831),'#affdeb',686+j,13,.966)
   pen(g,fray(-4,.463),white,776+j,11,1)
   pen(g,fray(-17,.111),gilt,712+j,4,.874)
   for(let n=0;n<4;n++){
    const a=R()*PI,d=R()*38+11
    const y=z+47-111*n,u=m+21*k
    arcPen(g,u,y,d,-a,PI*.75+a,white,5+3*R())
    arcPen(g,u,y,d*.661,PI*.68-a,PI*1.81+a,celadon,4)
    ruyi(g,u,y+20,.67,j%2?'#bfffea':white,PI*.5)
   }
  }
  for(let j=0;j<116;j++){
   let z=w*(.5+.283*k)+k*(81*R()-32),p=h*R(),y=(11+R()*41)*k
   let col=j%3?white:j%4?'#9df1dc':celadon
   const marks=[[z,p,R()*9],[z+y*.91,p-31*R(),R()*4],[z+y,p-52*R(),.281]]
   pen(g,marks,col,811+j,7,.81)
  }
 }
}
function groove(o){
 const start=4578,end=W.finish
 const m=groundInk(leaf(ice,384,2048))
 m.fog=false
 const rate=new T.Vector4(0,0,-4,0)
 m.onBeforeCompile=sh=>{
  sh.uniforms.cutWave={value:rate}
  sh.fragmentShader='uniform vec4 cutWave;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   vec4 stain=texture2D(map,p);
   float d=cutWave.z-p.y;
   float flow=.057*pow(1.-fract(p.y*5.7-cutWave.x*1.74+.083*sin(p.x*15.59)),4.);
   float flash=(1.-smoothstep(0.,.062,abs(d)))*.794;
   float bloom=smoothstep(-.05,.012,d)*cutWave.y;
   float wake=(1.-smoothstep(.011,.14,abs(p.y-cutWave.w)))*.327;
   stain.rgb+=vec3(.271,.536,.494)*bloom*(flow+flash+wake+.134);
   stain.a*=(.154+.796*bloom)*(1.-smoothstep(.884,1.,p.y));
   diffuseColor*=stain;
  `)
 }
 m.customProgramCacheKey=()=> 'whipBlue'
 const lane=path(o,m,(start+end)*.5,x=>coilX(mix(start,end,x)),12.761,end-start,.03,0,2)
 return (r,at,soft)=>{
  const w=r.works?.iceTop,age=w?r.t-w.t:99
  lane.visible=at>4252&&at<end+34
  const live=w?1-smooth(age,W.spin-1.448,W.spin):0
  rate.set(soft?0:r.t,live,w?(w.s-start+W.front*age)/(end-start):-4,soft?-6:(at-start)/(end-start))
  m.opacity=live>.01?.974:.721
 }
}
function braid(g,w,h){
 const R=rng(751)
 g.translate(w*.5,0)
 for(let j=0;j<5;j++){
  const x=17*j-34
  pen(g,[[x,h,.23],[x,h-57,27],[x+2,h*.55,36],[x,0,27]],j%2?red:'#732516',146+j,10,1)
 }
 for(let j=0;j<97;j++){
  const z=h*(j/96)
  pen(g,[[-47,z-4,1],[-26,z-8,12],[2,z,14],[43,z+12,1]],j%3?'#ff5d21':gilt,33+j,5,.998)
  spot(g,-7+R()*18,z,R()*6+2,pale,.188,.387)
 }
}
function whip(o){
 const mat=groundInk(leaf(braid,128,1536)),n=68
 const net=surface(o.scene,mat,1,n,()=>[0,0,0])
 net.frustumCulled=false;net.visible=false;net.renderOrder=-9;mat.fog=false
 const verts=net.geometry.attributes.position
 verts.setUsage(T.DynamicDrawUsage)
 const p={},q={},pivot=o.t.sample(W.pivot)
 const side=-pivot.left-3.524
 return (r,at,soft)=>{
  net.visible=at>4354&&at<4690
  if(!net.visible)return
  const w=r.works?.iceTop,age=w?r.t-w.t:99
  const b=r.me.roadArt?.whip
  const tension=b?.caught||b?.snapped&&r.t-b.stamp<.619
  const tight=tension?1:0,pull=soft?0:tension?b.draw*.537:0
  const release=b?.snapped?smooth(r.t-b.stamp,.012,.617):0
  const drop=w?smooth(age,W.spin-.966,W.spin):1
  const start=tension?mix(at-1.581,W.pivot-.183,release):4551.164
  const x=tension?mix(b.tail,side,release):-6.146
  const flare=tension?1-release:drop
  net.visible=flare>.003
  if(!net.visible)return
  mat.opacity=flare*(.87+tight*.13)
  mat.color.setRGB(1+.8*pull,1+.721*pull,1+.534*pull)
  for(let j=0;j<=n;j++){
   const u=j/n,y=sin(PI*u),base=mix(start,W.pivot,u)
   const delta=mix(x,side,u)+(tension?.882*(1-pull):2.761)*sin(TAU*1.371*u)*y
   const s=base+.571*cos(u*TAU)*y
   const h=.084+3.17*smooth(u,.799,1)+pull*y*(.542+.46*cos(19*u-r.t*26))
   let width=.157-.041*u+.024*sin(26*u)
   if(!tension)width+=.045*y
   const flat=1-smooth(u,.79,1)
   o.t.sample(s,delta-flat*width,h,p)
   o.t.sample(s+.31*(1-flat),delta+flat*width,h+.212*(1-flat),q)
   verts.setXYZ(2*j,p.x,p.y,p.z);verts.setXYZ(2*j+1,q.x,q.y,q.z)
  }
  verts.needsUpdate=true
 }
}
// 雪屑从陀尖切出的浅环弹起。近景可见进动，远景只保留两圈飞白。
function snowWake(o){
 const base=o.t.sample(W.pivot)
 const origin=o.t.sample(W.pivot,-base.left-3.524,1.051)
 const tex=leaf((g,w,h)=>{
  pen(g,[[2,26,.5],[47,19,8],[133,26,21],[210,23,11],[254,21,.46]],white,503,11,.95)
  pen(g,[[11,39,.38],[76,32,4],[147,42,9],[224,35,.13]],jade,233,7,.86)
 },256,56)
 const mat=groundInk(tex)
 mat.depthWrite=false;mat.fog=false
 const host=new T.InstancedMesh(new T.PlaneGeometry(1,1),mat,126)
 host.frustumCulled=false;host.visible=false;host.renderOrder=1
 host.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(host)
 const R=rng(5852),temp=new T.Object3D()
 const grains=Array.from({length:126},(_,i)=>[R(),R(),R(),R(),R()])
 return (r,s,soft)=>{
  const w=r.works?.iceTop,d=w?r.t-w.t:99
  const amount=smooth(d,0,.119)*(1-smooth(d,W.spin-1.25,W.spin))
  host.visible=abs(s-W.pivot)<228&&!!amount&&!soft
  if(!host.visible)return
  mat.opacity=.936*amount
  for(let i=0;i<126;i++){
   let [x,v,z,k,h]=grains[i],q=(d*(.739+v*.801)+x)%1,arc=i<47
   const alpha=arc?TAU*(i%23)/23+(.27+d*(i<23?4.86:7.47)):TAU*z-q*(.613+v*1.738)
   const rad=arc?1.47+1.216*(i<23?.441:1.041)+.081*h:1.295+q*(1.661+k*1.224)
   const rise=arc?.152+(i<23?.137:.644)+sin(alpha*3+d*2)*.197:.068+q*(1-q)*(3+6*h)
   temp.position.set(origin.x+cos(alpha)*rad,origin.y+rise,origin.z+sin(alpha)*rad)
   temp.rotation.set(arc?.577:.767+z,-alpha-PI*.5,arc?.116*sin(d*2+alpha):q*3-1,'YXZ')
   const power=arc?.671+z*.562:sin(q*PI)
   temp.scale.set(power*(arc?.738:.17+.362*k),power*(arc?.109:.082+.092*v),1)
   temp.updateMatrix();host.setMatrixAt(i,temp.matrix)
  }
  host.instanceMatrix.needsUpdate=true
 }
}
export function snowRing(o){
 const first=path(o,leaf(g=>sweep(g,-1),1024,384),4520,1.861,14.74,14.2,.053,0,6)
 const flick=path(o,leaf(g=>sweep(g,1),1024,384),4550,-6.395,12.634,12,.056,0,7)
 const free=path(o,leaf(close,1024,384),4593,.826,17.531,11.632,.06,0,6)
 const lash=whip(o),carve=groove(o),top=lacquer(o),shards=snowWake(o),bells=pairedEaves(o,close)
 const chips=wake(o,white,59),opal=wake(o,jade,32)
 return (r,eye,prefs)=>{
  if(!r)return
  const a=r.me,at=mod(a.s,o.t.L),soft=prefs?.fx===false
  const live=at>4200&&at<4792
  first.visible=flick.visible=free.visible=live
  bells(r,at,soft);top(r,soft);shards(r,at,soft);carve(r,at,soft);lash(r,at,soft)
  if(!live){chips(r,8);opal(r,8);return}
  const b=a.roadArt?.whip
  const age=b?.snapped?r.t-b.stamp:9
  const l=soft?0:1-smooth(age,.04,.47)
  flick.material.color.setRGB(1+l*.362,1+l*.295,1+l*.25)
  chips(r,soft?9:age,.733)
  opal(r,soft?9:age-.075,.593)
 }
}

