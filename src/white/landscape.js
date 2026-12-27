import * as T from 'three'
import {rng,smooth} from '../data.js'
import {spiralLandmark,gallery,roadMargin,dividerSpans} from './landmark.js'
const {sin,cos,PI,min,max}=Math
function skyDome(scene){
 const sky=new T.Mesh(new T.SphereGeometry(1690,44,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 dir;
   void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;
   float hash(vec2 f){f=fract(f*vec2(37.39,71.137));f+=dot(f.yx,f+31.53);return fract(f.x*f.y);}
   float wash(vec2 p){
    vec2 f=fract(p),a=f*f*(3.-2.*f);p=floor(p);
    return mix(mix(hash(p),hash(p+vec2(1,0)),a.x),mix(hash(p+vec2(0,1)),hash(p+1.),a.x),a.y);
   }
   void main(){
    vec3 d=normalize(dir);
    float u=clamp(d.y,0.,1.),sun=distance(d,normalize(vec3(-.203,.135,-1.)));
    vec3 col=mix(vec3(.94,.89,.759),vec3(.222,.512,.59),smoothstep(-.033,.61,u));
    float sweep=d.x+.48*d.z;
    vec2 uv=vec2(sweep*5.,d.y*52.+d.z*1.1);
    float w=.55*wash(uv)+.3*wash(uv*2.3)+.15*wash(uv*6.8);
    col=mix(col,vec3(.975,.921,.811),smoothstep(.54,.84,w)*.63);
    col+=vec3(.233,.105,.029)*exp(-3.95*sun);
    col=mix(col,vec3(1.,.738,.339),.86-.86*smoothstep(.049,.05,sun));
    for(int i=0;i<2;i++){
     float j=float(i);
     vec2 m=vec2(sweep*4.,12.44+4.*j+3.7*d.z);
     float top=.026+.108*wash(m)+.099*wash(m*2.3)+.037*wash(m*6.53)+.017*wash(m*18.31)+.006*wash(m*53.58)-.048*j;
     col=mix(col,vec3(.326,.536,.526),(.26+j*.138)*smoothstep(.0,.13,u)*(1.-smoothstep(top,top+.003,u)));
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
 }))
 sky.renderOrder=-12;sky.frustumCulled=false;scene.add(sky)
 return sky
}
function ink(){
 const verts=[],colors=[],indices=[],c=new T.Color()
 function vertex(x,y,z,color,v=1){
  verts.push(x,y,z);c.set(color)
  colors.push(v*c.r,v*c.g,v*c.b)
 }
 function weave(m){
  const edge=verts.length/3-2*m
  for(let j=0;j<m;j++){
   const a=edge+j,b=edge+(j+1)%m
   indices.push(a,b,a+m,a+m,b,b+m)
  }
 }
 function mesh(scene){
  if(!verts.length)return
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(indices)
  const paint=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
  // 让远树与山脊淡入同一层青灰，避免白色树冠在天际闪动。
  paint.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',`
   float air=1.-exp(-0.000011*vFogDepth*vFogDepth);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.82,.862,.819),air);
  `)}
  const mesh=new T.Mesh(g,paint)
  g.computeBoundingSphere()
  scene.add(mesh)
  return mesh
 }
 return {vertex,weave,mesh,point:()=>verts.length/3,tri:(a,b,c)=>indices.push(a,b,c)}
}
function ridges(g,rand,x,z,r,h){
 const n=24,d=.19*r*(rand()-.5),f=.41*r*(rand()-.5),spin=rand()*6.28
 const tint=new T.Color().setHex(rand()>.6?0x6e9b96:0x53847f)
 const tiers=[[0,1],[.24,.83],[.38,.68],[.49,.62],[.66,.48],[.84,.39],[.938,.29],[.987,.212],[1,.114],[1.012,0]]
 const foot=new T.Color(0xe2e3d3),top=new T.Color(0x95ac8b)
 for(let i=0;i<tiers.length;i++){
  const [y,w]=tiers[i]
  for(let j=0;j<n;j++){
   const a=spin+j*2*PI/n
   const width=r*w*(.912+.124*sin(3*a+spin)+.095*cos(7*a+.2)+.065*sin(5*a+7*y)+.097*rand())
   const light=.83+.17*cos(a+.45)+.18*cos(a*9+spin)+.078*sin(11*a+.5+y)
   const colour=tint.clone().multiplyScalar(light).lerp(top,smooth(y,.853,1)*.84).lerp(foot,(1-smooth(y,.04,.64))*.78)
   g.vertex(x+cos(a)*width+d*y,-1.1+h*y*(1+.074*w*sin(2*a+1.3)+.029*sin(a*5)*w),z+sin(a)*width+f*y,colour)
  }
  if(i)g.weave(n)
 }
}
// 弯外山松具备完整枝干，疏密和朝向随生长位置变化。弯内仅放低草滩和砾石。
function pine(g,rand,x,z,h){
 const angle=rand()*6.28,side=.29*rand()+.06
 function twig(X,Y,Z,x,y,z,r,u){
  for(let k of [0,1]){
   for(let j=0;j<5;j++){
    const a=j*1.2566+angle
    g.vertex((k?x:X)+(k?u:r)*cos(a),k?y:Y,(k?z:Z)+(k?u:r)*sin(a),0x483c34,.91+.32*cos(a+.9))
   }
  }
  g.weave(5)
 }
 function leaves(x,y,z,w){
  for(let j=0;j<3;j++){
   for(let k=0;k<9;k++){
    const a=angle+k*.69813,r=(j===1?.91:.16)*w*(.77+.43*rand())
    const u=(j===0?-.197:(j===1?.03:.192))*w
    g.vertex(x+cos(a)*r,y+u+.082*w*rand(),z+sin(a)*r,j===0?0x162f30:j===1?0x2f5149:0x5a7559,.87+.21*rand()+.17*cos(a+.53))
   }
   if(j)g.weave(9)
  }
 }
 let X=x,Y=-.18,Z=z
 for(let i=1;i<=5;i++){
  const f=i/5,dx=x+h*(side*f*cos(angle)+.05*sin(i*2+angle)),dz=z+h*(side*f*sin(angle)+.04*cos(i*2+angle))
  twig(X,Y,Z,dx,f*h,dz,.0054*h*(6-i),.0054*h*(5.09-i))
  X=dx;Y=f*h;Z=dz
  if(i<2)continue
  const rad=(.38-.2*f)*h
  for(let j=0;j<(i===5?1:2);j++){
   const a=angle+i*1.82+j*3.24,w=rad*(i===5?.15:.54+.56*rand())
   const u=X+w*cos(a),v=Y+(.053+rand()*.084)*h,l=Z+w*sin(a)
   twig(X,Y,Z,u,v,l,h*.016,h*.003)
   leaves(u,v,l,h*(.175+.09*rand()))
   leaves(u+h*.075*cos(a+2.1),v+h*.044,l+h*.065*sin(a+2.1),h*.139)
  }
 }
}
function stone(g,rand,x,z,r,h){
 const a0=rand()*6.28
 for(let i=0;i<3;i++){
  for(let j=0;j<7;j++){
   const a=a0+j*.8976,w=[1,.82,.23][i]*(.89+.29*rand())*r
   g.vertex(x+cos(a)*w,[0,.74,1][i]*h*(1+.096*sin(a))-.11,z+sin(a)*w*.75,i===0?0x4d5a52:i===1?0x7b8774:0xadb095,.864+.27*cos(a+.51))
  }
  if(i)g.weave(7)
 }
}
function reeds(g,t,s,free){
 const rand=rng(s*317+35)
 for(let u=0;u<44;u++){
  const d=rand()>.5?1:-1,station=s+rand()*180
  const h=.53+rand()*.72,offset=d*(t.course.width+2.97+rand()**2*7.3)
  const p=t.sample(station,offset)
  if(free(p.x,p.z)<2.45)continue
  for(let k=0;k<13;k++){
   const x=p.x+rand()*2-1,z=p.z+rand()*3-1,w=.097+.17*rand()
   const n=g.point()
   g.vertex(x,-.13,z,0x52664e)
   g.vertex(x+w,-.13,z+.19,0x73815c)
   g.vertex(x+.342,.23+rand()*h,z+.24,rand()>.43?0xe0c382:0xcabd77)
   g.tri(n,n+1,n+2)
  }
 }
}
// 一张按米展开的地色图，软影在建场时烘进底色，不占透明绘制。
function field(scene,t){
 const {x0,x1,z0,z1}=t.bounds
 const x=(x0+x1)*.5,z=(z0+z1)*.5,n=2048,w=max(x1-x0,z1-z0)+1160,f=n/w
 const c=document.createElement('canvas');c.width=c.height=n
 const g=c.getContext('2d'),rand=rng(34417)
 g.fillStyle='#c5c5a4';g.fillRect(0,0,n,n)
 function fade(x,z,r,h,color){
  g.save();g.translate(x,z);g.scale(r,h)
  const a=g.createRadialGradient(0,0,0,0,0,1)
  a.addColorStop(0,color);a.addColorStop(1,'#a1ad9300');g.fillStyle=a
  g.fillRect(-1,-1,2,2);g.restore()
 }
 for(let i=0;i<6300;i++){
  const r=7+rand()**3*122
  fade(rand()*n,rand()*n,r,r*.57,i%2?'#63897591':'#ead09091')
 }
 g.translate(n/2,n/2);g.scale(f,f);g.translate(-x,-z)
 g.beginPath()
 for(let i=0;i<=t.L;i+=3){
  const p=t.sample(i)
  g.lineTo(p.x,p.z)
 }
 for(let k=0;k<7;k++){
  g.strokeStyle='rgba(57,72,54,.134)';g.lineWidth=2*t.course.width+2.5+Math.pow(k,1.5)*2.1;g.stroke()
 }
 const img=g.getImageData(0,0,n,n)
 for(let i=0;i<img.data.length;i+=4){
  const v=(rand()-.5)*33
  for(let k=0;k<3;k++)img.data[i+k]+=v
 }
 g.putImageData(img,0,0)
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const land=new T.Mesh(new T.PlaneGeometry(w,w),new T.MeshBasicMaterial({map:tex}))
 land.rotation.x=-PI/2;land.position.set(x,-.079,z);scene.add(land)
 return (a,b,i,j,o)=>fade(a,b,i,j,'rgba(33,57,49,'+o+')')
}
export function panorama(t,scene){
 const rand=rng(299413),sky=skyDome(scene),g=ink()
 const ground=field(scene,t)
 const {x0,x1,z0,z1}=t.bounds,edge=t.course.width
 const margin=roadMargin(t),sites=[]
 function free(x,z){
  let room=margin(x,z)
  for(const a of sites)room=min(room,Math.hypot(x-a.x,z-a.z)-a.radius)
  return room
 }
 // 墙根和墙头禁种，避免进入视野的枝叶以及与对向车道相交的碎石。
 for(const {a,start,side} of dividerSpans(t)){
  for(let s=a.s+4;s>start-5;s-=6){
   const p=t.sample(s,side*(edge+.5))
   sites.push({x:p.x,z:p.z,radius:4})
  }
 }
 // 入弯可先见塔尖。折返半径缩小后，塔仍保持原有尺度。
 const bend=t.turns.find(b=>b.kind==='hairpin'||Math.abs(b.deg)>=160)
 let flutter
 if(bend){
  for(const off of [42,53,34]){
   const p=t.sample(bend.s+.5*bend.b+(bend.pin?1.17:.81)*bend.r,-bend.side*(edge+off))
   if(margin(p.x,p.z)<22)continue
   flutter=spiralLandmark(scene,{...p,r:bend.pin?54:min(54,bend.r)})
   sites.push({...p,radius:17})
   ground(p.x,p.z,24,24,.92);ground(p.x+2,p.z+12,21,35,.59)
   break
  }
 }
 // 双顶点换向之前和长弧中段各一处，其他弯不重复铺满同一地标。
 for(const kind of ['double','sweep']){
  const bays=kind==='double'?3:5
  for(const a of t.turns){
   if(a.kind!==kind)continue
   const p=t.sample(a.s+(a.e-a.s)*(kind==='double'?.71:.49),-a.side*(edge+21))
   if(free(p.x,p.z)<17)continue
   sites.push({...p,radius:15})
   const structure=ink()
   gallery(structure,p,bays);structure.mesh(scene)
   for(let k=-bays;k<=bays;k++)ground(p.x+2*k*p.sin,p.z-2*k*p.right+1,8.3,9.7,.35)
   break
  }
 }
 // 松开弯心的横向视野，避免绕回时被近景遮住出口。
 for(let x=x0-540;x<x1+570;x+=110){
  for(let z=z0-490;z<z1+520;z+=117){
   const u=x+rand()*99,v=z+rand()*105,d=free(u,v)+edge
   if(d<118||d>480)continue
   const w=min(85+rand()*73,d*.57)
   const inSun=v<-315&&u>-242&&u<112
   ridges(g,rand,u,v,w,(.462+.59*rand())*w*(inSun?.29:1))
  }
 }
 g.mesh(scene)
 const clusters=[]
 for(let i=0;i<t.L;i+=180){
  const plants=ink()
  for(let j=0;j<31;j++){
   const s=i+rand()*180,d=rand()<.5?1:-1,p=t.sample(s,d*(edge+6+rand()**2*47))
   // 按最近一侧护栏留足砾石、树冠和副松的空间，折返处须同时避让对向道路。
   const span=free(p.x,p.z)
   if(span<6)continue
   const u=p.curve*d>.001
   if(!u&&span>10&&j<12&&rand()>.26){
    const h=min((span-1.5)*.92,5+rand()*11)
    pine(plants,rand,p.x,p.z,h)
    ground(p.x,p.z,h*.28,h*.4,.62)
    ground(p.x+1.1,p.z+.68*h,h*.42,h*.72,.42)
    if(rand()>.64)pine(plants,rand,p.x+4,p.z+2,min(span-5.5,h*.61))
   }
   const w=.91+rand()*3.1,h=.35+rand()*(u?.63:1.8)
   stone(plants,rand,p.x,p.z,w,h)
   ground(p.x,p.z+.41*h,w*1.69,w*1.43,.71)
  }
  reeds(plants,t,i,free)
  const cluster=plants.mesh(scene)
  if(cluster)clusters.push(cluster)
 }
 return camera=>{
  sky.position.copy(camera.position)
  // 雾后整批剔除松石，远山和高塔仍保留在天际。
  for(const c of clusters){
   const {center,radius}=c.geometry.boundingSphere
   c.visible=camera.position.distanceToSquared(center)<(410+radius)**2
  }
  if(flutter)flutter(performance.now()*.001)
 }
}
