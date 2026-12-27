import * as T from 'three'

const {PI,sin,cos,abs,pow,min}=Math
const stone=0xdedfd4,paper=0xfaf6e8,shadow=0x859494,timber=0x664338,red=0xb3482a
const tile=0x718381,glaze=0x42827f,ink=0x35474a,ochre=0xc39950
const theta=PI/4,c=cos(theta/2),s=sin(theta/2)

// 七重八角楼阁。塔身、翼角、斗拱和栏杆共享一个静态网格，檐下阴影烘入顶点色。
// 塔基沿弯外山脚落地，随弯径等比伸缩，内弯始终留给驾驶视线。
export function spiralLandmark(scene,center){
 const root=new T.Group()
 root.name='回澜塔'
 root.position.set(center.x,0,center.z)
 const scale=min(1.18,.0198*center.r)
 root.scale.setScalar(scale)
 scene.add(root)
 const xyz=[],rgb=[],indices=[],colour=new T.Color()
 function quad(a,b,d,e,paint,light=1,top=light){
  const n=xyz.length/3
  xyz.push(...a,...b,...d,...e)
  colour.setHex(paint)
  const {r,g,b:blue}=colour
  for(const k of [light,light,top,top])rgb.push(r*k,g*k,blue*k)
  indices.push(n,n+1,n+2,n,n+2,n+3)
 }
 // 每面以中线为正，u 是左右两个翼角之间的有符号比例。
 const faces=Array.from({length:8},(_,i)=>{
  const a=theta*i+.21,l=cos(a),w=sin(a)
  const p=(r,u,h)=>[r*(c*l-u*s*w),h,r*(c*w+u*s*l)]
  const light=.81+.17*cos(a+1.8)
  function panel(r,u,v,y,z,t,L=1,H=L){
   quad(p(r,u,y),p(r,v,y),p(r,v,z),p(r,u,z),t,L*light,H*light)
  }
  function beam(r,u,v,y,z,d,t){
   const front=r+d,q=r/front
   panel(front,u*q,v*q,y,z,t)
   for(const a of [u,v])quad(p(r,a,y),p(front,a*q,y),p(front,a*q,z),p(r,a,z),t,.58*light)
   quad(p(r,u,z),p(r,v,z),p(front,v*q,z),p(front,u*q,z),t,1.08)
  }
  return {p,panel,beam,light}
 })
 function band(r,y,R,h,t,L=1,H=L){
  for(const {p,light} of faces){
   const k=r>R?1.025:light
   quad(p(r,-1,y),p(r,1,y),p(R,1,h),p(R,-1,h),t,k*L,k*H)
  }
 }
 function profile(rows){
  for(let i=1;i<rows.length;i++){
   const [r,y]=rows[i-1],[R,h,t,l,u]=rows[i]
   band(r,y,R,h,t,l,u)
  }
 }
 // 退台石岸与青瓷色压线。
 profile([[12.86,-3],[12.86,-.35,shadow,.35,.78],[12.54,-.14,stone],[12.54,.31,glaze],
  [12.86,.37,stone],[12.86,.58,stone],[11.43,.58,paper],[10.2,3.72,stone,.62,.89],
  [10.55,3.91,shadow],[10.55,4.28,stone],[10.92,4.32,shadow],[10.92,4.57,paper],[0,4.57,stone]])
 for(let j=0;j<8;j+=2){
  const {panel,p}=faces[j]
  for(let n=0;n<12;n++){
   const r=12.58-.213*n,y=.58+n*.333
   panel(r,-3.4/r,3.4/r,y,y+.333,shadow,.72,1)
   quad(p(r,-3.4/r,y+.333),p(r,3.4/r,y+.333),p(r-.215,3.4/(r-.215),y+.333),p(r-.215,-3.4/(r-.215),y+.333),paper)
  }
 }
 let floor=4.57
 const heights=[6.4,6.1,5.85,5.65,5.4,5.2,4.95]
 for(let level=0;level<7;level++){
  const span=heights[level],high=floor+span,r=7.94-level*.59
  const outer=r*1.19+1.61,ceiling=high-1.68,roofEnd=level===6?.68:r-.51
  const rail=r+.97,lift=outer*.084
  if(level)profile([[rail-.12,floor-.22],[rail+.18,floor-.02,timber],[rail+.18,floor+.18,red],[r-.15,floor+.18,paper]])
  for(const {p,panel,beam,light} of faces){
   panel(r,-1,1,floor,ceiling,stone,1.09,.4)
   // 回廊背后的暗门与竖棂。
   const sill=floor+.21,lintel=floor+span*.5
   panel(r+.024,-.366,.366,sill,lintel,ink,.8,.38)
   for(let j=-2;j<=2;j++){
    const u=j*.183
    panel(r+.052,u-.015,u+.015,sill,lintel,timber)
   }
   beam(r,-.408,.408,lintel-.072,lintel+.117,.13,timber)
   for(const d of [-1,1]){
    beam(r,d*.804,d*.917,floor+.14,ceiling,.165,red)
    beam(r,d*.767,d*.96,floor+.17,floor+.42,.205,paper)
   }
   if(level){
    for(let i=-2;i<=2;i++)beam(rail-.14,i*.428-.029,i*.428+.029,floor+.175,floor+.998,.125,timber)
    beam(rail-.14,-1,1,floor+.83,floor+.97,.17,red)
   }
   panel(r+.06,-1,1,ceiling-.53,ceiling,timber,.71,.91)
   for(const u of [-.824,0,.824]){
    beam(r,u-.083,u+.083,ceiling-.68,ceiling-.37,.44,red)
    beam(r,u-.179,u+.179,ceiling-.385,ceiling-.155,.76,glaze)
    beam(r,u-.247,u+.247,ceiling-.16,ceiling+.119,1.05,timber)
   }
   // 四段屋面截线共用正脊，向檐角渐抬，翘角处收细朱边。
   const eave=(u,v,h)=>{
    const a=pow(abs(u),3.44),d=r+(outer-r)*v
    return p(d*(1+v*a*.028),u,ceiling+h+a*lift*v*v)
   }
   const tip=(u)=>p(roofEnd,u,level===6?48.17:high+.02)
   const seg=(a,b)=>{
    quad(eave(a,0,0),eave(b,0,0),eave(b,1,-.272),eave(a,1,-.272),timber,.29*light,.61*light)
    quad(eave(a,1,-.272),eave(b,1,-.272),eave(b,1,-.064),eave(a,1,-.064),red,.82*light,1.14*light)
    quad(eave(a,1,-.064),eave(b,1,-.064),eave(b,1,.115),eave(a,1,.115),glaze,.72*light,1.19*light)
    const ridge=abs(a+b)>1.8
    const slate=ridge?stone:tile
    quad(eave(a,1,.115),eave(b,1,.115),eave(b,.51,.424),eave(a,.51,.424),slate,1.02*light,1.43*light)
    quad(eave(a,.51,.424),eave(b,.51,.424),eave(b,.05,.95),eave(a,.05,.95),slate,1.43*light,1.17*light)
    quad(eave(a,.05,.95),eave(b,.05,.95),tip(b),tip(a),slate,1.17*light,.64*light)
   }
   const stops=[-1,-.927,-.8,-.6,-.32,0,.32,.6,.8,.927,1]
   for(let i=1;i<stops.length;i++)seg(stops[i-1],stops[i])
   // 翼角风铎，只在一侧绘制一次。
   const x=outer*1.025,y=ceiling+lift
   panel(x,.985,1,y-.82,y-.25,timber)
   quad(p(x,.955,y-.99),p(x,1.03,y-.99),p(x,1.011,y-.72),p(x,.976,y-.72),ochre,light)
   panel(x,.98,1.006,y-1.38,y-.99,red)
  }
  floor=high
 }
 // 覆钵、相轮和刹尖。
 profile([[.68,48.17],[1.13,48.26,glaze],[1.13,48.48,stone],[.74,48.81,paper],
  [.51,49.45,glaze],[.235,49.67,ochre],[.18,53.66,timber],[.52,53.93,ochre],[.43,54.42,ochre],[.135,54.79,ochre],[0,56,ochre]])
 for(let j=0;j<7;j++){
  const h=49.71+.527*j,r=1.196-j*.118
  profile([[.19,h],[r,h+.082,timber],[r,h+.219,ochre],[.179,h+.304,ochre]])
 }
 const shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 shape.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 shape.setIndex(indices)
 root.add(new T.Mesh(shape,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))

 // 刹顶两条窄绸随同一阵风弯卷，位置复用，不在逐帧回调中创建几何。
 const cloth=new T.BufferGeometry(),N=22,clothIndices=[]
 const vertices=new T.BufferAttribute(new Float32Array(2*(N+1)*6),3).setUsage(T.DynamicDrawUsage)
 for(let j=0;j<2;j++)for(let i=0;i<N;i++){
  const n=j*(N+1)*2+i*2
  clothIndices.push(n,n+1,n+3,n,n+3,n+2)
 }
 cloth.setAttribute('position',vertices);cloth.setIndex(clothIndices)
 const ribbons=new T.Mesh(cloth,new T.MeshBasicMaterial({color:red,side:T.DoubleSide}))
 cloth.boundingSphere=new T.Sphere(new T.Vector3(5,52,1),9)
 root.add(ribbons)
 function flutter(time){
  for(let j=0;j<2;j++)for(let i=0;i<=N;i++){
   const u=i/N,t=time*3.1-7.9*u+j*.6,x=u*(j?8.92:11.77)
   const y=53.5-u*(j?3.25:2.04)+.58*u*sin(t*1.19)
   const z=x*(j?-.087:.17)+u*(sin(t)+.426*cos(t*1.47))
   const h=(j?.143:.227)*(1-u**7),a=.53*sin(t)
   const n=2*(j*(N+1)+i)
   vertices.setXYZ(n,x,y+h*cos(a),z+h*sin(a))
   vertices.setXYZ(n+1,x,y-h*cos(a),z-h*sin(a))
  }
  vertices.needsUpdate=true
 }
 flutter(0)
 return flutter
}

// 以车道中心线的最近距离验算整个占地圆，包含回折后相邻的另一股车道。
// 只在建场时计算。采样间隔 ≤ 2m，给圆弧与采样点之间的弦差另留 12cm。
export function roadMargin(t){
 const stations=[]
 for(let i=0;i<t.L;i+=2)stations.push(t.sample(i))
 return (x,z)=>{
  let d=1e9
  for(const p of stations)d=min(d,(p.x-x)**2+(p.z-z)**2)
  return Math.sqrt(d)-t.course.width-.12
 }
}

// 临弯水榭，沿切线布置五开间。让檐角、栏板和灯笼提供不同高度的速度参照。
// 坐标 x 沿路，z 横向。所有构件并入所在区域植被的顶点批次。
export function gallery(g,p,bays){
 const point=(x,y,z)=>[p.x+x*p.sin+z*p.right,y,p.z-x*p.right+z*p.sin]
 const span=bays*2.1
 function quad(a,b,c,d,color,l=1,h=l){
  const n=g.point()
  g.vertex(...point(...a),color,l);g.vertex(...point(...b),color,l)
  g.vertex(...point(...c),color,h);g.vertex(...point(...d),color,h)
  g.tri(n,n+1,n+2);g.tri(n,n+2,n+3)
 }
 function block(x,y,z,w,h,d,color){
  const e=x+w/2,r=x-w/2,f=z+d/2,t=z-d/2,u=y+h
  quad([e,u,f],[r,u,f],[r,u,t],[e,u,t],color,1.07)
  for(const a of [e,r])quad([a,y,f],[a,y,t],[a,u,t],[a,u,f],color,.57,.75)
  for(const a of [f,t])quad([e,y,a],[r,y,a],[r,u,a],[e,u,a],color,.72,.95)
 }
 block(0,-.21,0,2*span+2,1.21,6.84,shadow)
 block(0,.9,0,2*span+2.34,.24,7.1,stone)
 block(0,5.24,0,2*span+1.45,.26,5.89,timber)
 block(0,5.5,0,2*span+1.94,.27,6.16,glaze)
 for(const d of [-1,1]){
  const z=d*2.41
  for(let i=0;i<=bays;i++){
   const x=i*4.2-span
   block(x,1.12,z,.4,4.17,.4,red)
   block(x,1.12,z,.56,.4,.56,paper)
   block(x,4.7,z,.73,.29,.88,timber)
   block(x,4.98,z,1.23,.27,1.22,ochre)
   if(i===bays||i===(bays-1)/2)continue
   block(x+2.1,2.04,z,4,.13,.21,red)
   block(x+2.1,1.14,z,4,.41,.18,timber)
   for(let j=1;j<7;j++)block(x+j*.6,1.55,z,.084,.51,.11,timber)
   if(i===0||i===bays-1){
    // 六棱宫灯，位于梁下避开视线。
    block(x+2.1,4.51,z,.064,.74,.064,ochre)
    for(let k=0;k<6;k++){
     const v=(j,y,r)=>[x+2.1+r*cos(j*PI/3),y,z+r*sin(j*PI/3)]
     for(const [a,r,b,R,h] of [[3.32,.21,3.53,.43,red],[3.53,.43,4.34,.43,0xe57936],[4.34,.43,4.59,.21,red]])
      quad(v(k,a,r),v(k+1,a,r),v(k+1,b,R),v(k,b,R),h,.85,1.15)
    }
    block(x+2.1,2.91,z,.073,.48,.073,red)
   }
  }
  // 两坡的瓦垄向两端渐次翘起，山面不做整面贴图。
  const roof=(u,v)=>[u*(span-2+4.27*v),9.17-5.5*v+2.19*v*v+1.28*abs(u)**6*v*v,d*4.51*v]
  for(let j=0;j<48;j++){
   const a=j/24-1,b=(j+1)/24-1
   for(let k=0;k<5;k++)quad(roof(a,k/5),roof(b,k/5),roof(b,(k+1)/5),roof(a,(k+1)/5),j%2?ink:tile,.74,.96)
   const eave=u=>{const [x,y,z]=roof(u,1);return [x,y-.28,z]}
   quad(eave(a),eave(b),roof(b,1),roof(a,1),ink,.7,1.2)
  }
  for(let j=0;j<5;j++){
   const hip=(v,k)=>[d*(span-2+4.27*v),9.17-5.5*v+2.19*v*v+1.28*k*k*v*v,k*4.51*v]
   for(let i=-6;i<6;i++)quad(hip(j/5,i/6),hip(j/5,(i+1)/6),hip((j+1)/5,(i+1)/6),hip((j+1)/5,i/6),tile,.55,.91)
  }
 }
 block(0,9.03,0,2*span-2,.33,.34,ink)
}

// 紧折返的两股路面共用一座分隔墙。平行段外再量到两条边线分开处，
// 同一份范围用于停绘普通护栏、立杆与植被，避免只在镜头前掩盖旧护栏。
export function dividerSpans(t){
 const list=[]
 for(const a of t.turns){
  if(!a.pin||a.kind!=='hairpin')continue
  const prev=t.turns[(a.n+t.turns.length-2)%t.turns.length]
  const straight=min(prev.run,a.run),offset=a.side*t.course.width
  let reach=straight
  while(reach<straight+24){
   const p=t.sample(a.s-reach,offset),q=t.sample(a.e+reach,offset)
   if(Math.hypot(p.x-q.x,p.z-q.z)>1.63)break
   reach+=.5
  }
  const start=a.s-reach,end=a.e+reach
  list.push({a,start,end,side:a.side})
 }
 return list
}
