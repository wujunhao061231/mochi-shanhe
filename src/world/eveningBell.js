import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {mix,rng,mod,clamp,smooth} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'
import {beam,chain,carved,jewel,ovalArc} from './toolkit.js'
import {crown} from './skyPavilion.js'
import {inscription} from './inscribed.js'
import {brass,light,shadow,coal,teal,jade,oak,verm,paper,slate,silver,windBell} from './starGate.js'
const {abs,sin,cos,sqrt,max,min,pow,exp,atan2,ceil}=Math
const lacquer='#a43a29',wood='#66392d',dark='#342933',green='#194142',silk='#ebbf6c',tile='#26424a',russet='#9f5a37',bronze='#ae7642',copper='#987343',ink='#553c43',grey='#867877',mineral='#996d67',verdant='#44715d',gold='#ddab59'
const pair=[-1,1]
const ring=(a,y,r)=>[r*cos(a),y,r*sin(a)]

function tower(b){
 const corner=(i,h,r)=>ring((i+.5)*PI/4,h,r)
 for(let [y,h,r,R,c,tex] of [[-21,20.7,10.747,8.179,grey,skin.brick],[-3.181,1.732,8.615,8.832,ink,skin.wall],[-1.495,1.127,8.852,9.321,grey,skin.brick],[-.474,.487,9.627,9.628,silver,skin.lintel],[.012,.234,9.361,9.12,bronze,skin.wall]]){
  b.pole(0,0,y,h,r,c,R,16,tex)
 }
 for(let j=0;j<8;j++){
  const [x,,z]=corner(j,0,6.941)
  for(let [y,h,r,R,c,l] of [[.22,.786,.717,.569,grey,skin.brick],[.9,.336,.595,.59,ink],[1.142,11.31,.428,.364,lacquer,skin.wood],[1.207,.235,.481,.477,brass],[9.796,.239,.414,.426,silk],[10.13,1.211,.408,.518,teal,skin.lintel]]){
   b.pole(x,z,y,h,r,c,R,10,l)
  }
  for(let i=0;i<4;i++){
   const r=1.116+.517*i
   let a=(j+.5)*PI/4
   beam(b,ring(a,10.852+.401*i,6.918-r),ring(a,10.852+.401*i,6.918+r),.277,i%2?green:verm,.291,6,skin.wood)
   beam(b,corner(j,10.942+.401*i,6.919),corner(j+1,10.942+.401*i,6.919),.253,i===2?brass:green,.251,6,skin.lintel)
  }
  for(let k of pair)carved(b,[corner(j,8.515,6.941),corner(j+k*.074,9.768,6.824),corner(j+k*.261,10.515,6.53),corner(j+k*.381,10.843,6.441)],jade,.168,5,4)
  let [u,,v]=corner(j,0,9.61)
  windBell(b,u,11.617,v,1.376,teal)
  let start=corner(j,1.548,8.997),end=corner(j+1,1.548,8.997)
  beam(b,start,end,.128,lacquer,.141,6,skin.wood)
  beam(b,corner(j,.618,8.997),corner(j+1,.618,8.997),.116,wood,.111,6,skin.wood)
  for(let m=0;m<8;m++){
   let f=m/8,q=m?.079:.191
   let x=mix(start[0],end[0],f),z=mix(start[2],end[2],f)
   b.pole(x,z,.212,m?1.318:1.743,q,m?verm:lacquer,q,6,skin.wood)
   if(!m)jewel(b,x,2.099,z,.244,.376,.244,brass,7,4)
  }
  for(let h of [14.2,17.22]){
   beam(b,corner(j,h,6.131),corner(j+1,h,6.131),.34,teal,.341,6,skin.lintel)
  }
  let u0=corner(j,14.241,5.892),v0=corner(j+1,14.241,5.892)
  b.quad(u0,v0,corner(j+1,17.162,5.892),corner(j,17.162,5.892),j%2?'#ffbd79':'#f69c4c',1.22,skin.screen,[0,0,1,0,1,1,0,1])
  b.pole(u0[0],u0[2],13.238,4.596,.305,verm,.364,8,skin.wood)
  for(let k of pair){
   let f=.5+k*.276
   b.pole(mix(u0[0],v0[0],f),mix(u0[2],v0[2],f),14.22,3.051,.115,wood,.111,5)
  }
 }
 for(let k of pair)beam(b,[-6.674,11.109,k*.391],[6.674,11.109,k*.391],.383,wood,.383,7,skin.wood)
 crown(b,12.262,10.641,4.816,8,tile,gold)
 crown(b,17.728,8.941,6.921,8,green,brass)
 for(let j=0;j<7;j++)b.pole(0,0,24.892+j*.533,.233,.772-.072*j,gold,.631-.072*j,12)
 b.pole(0,0,24.622,4.517,.191,teal,.027,8)
 jewel(b,0,28.915,0,.35,.396,.35,light,9,6)
}
// Patina gathers under the cast bands. The lower lip is scalloped and
// the inside profile turns back upward, so the bell reads as hollow.
function bronzeBell(b){
 const profile=[
  [.213,-.361,ink],[1.173,-.723,bronze],[1.84,-1.125,verdant],[2.096,-1.476,green],
  [2.252,-1.524,brass],[2.241,-1.663,light],[2.117,-1.721,copper],[2.316,-2.271,bronze],
  [2.458,-2.329,green],[2.473,-2.494,gold],[2.386,-2.534,copper],[2.632,-5.823,verdant],
  [2.737,-5.914,bronze],[2.821,-6.037,light],[2.782,-6.167,ink],[2.852,-6.846,jade],
  [3.134,-7.098,brass],[3.214,-7.336,light],[3.11,-7.497,bronze],[2.882,-7.468,dark],
  [2.636,-6.963,dark],[2.29,-5.719,dark],[1.747,-2.223,green],[.015,-1.502,ink]
 ]
 const step=TAU/48
 for(let i=0;i<48;i++){
  const p=(n,u)=>{
   let [r,y,c]=profile[n],a=(i+u)*step
   return ring(a,y+.322*cos(a*8)*smooth(-y,5.663,7.286),r)
  }
  for(let m=0;m<profile.length-1;m++){
   b.quad(p(m,0),p(m,1),p(m+1,1),p(m+1,0),profile[m][2],.921+.314*sin(.57+i*step)+.09*cos(i*TAU*.378),skin.lintel)
  }
 }
 for(let j=0;j<8;j++){
  const a=TAU*j/8
  beam(b,ring(a,-2.389,2.394),ring(a,-5.924,2.708),.083,brass,.09,7)
  for(let e of [-1,0,1])for(let i=0;i<3;i++){
   const y=-2.921-.571*i,r=2.47+.057*i,m=a+.392699+e*.199
   let point=ring(m,y,r+.011)
   jewel(b,...point,.157,.157,.157,bronze,6,4)
   beam(b,point,ring(m,y,r+.277),.113,brass,.073,6)
  }
  for(let k of pair){
   let c=a+PI*.125
   let p=[[0,-5.45],[.083,-5.126],[.19,-5.014],[.237,-5.268],[.131,-5.394],[.152,-5.194]]
   chain(b,p.map(([q,y])=>ring(c+q*k,y,2.646+(abs(y)-5.31)*.06)),gold,.061)
  }
  jewel(b,...ring(a,-6.445,2.822),.182,.217,.186,gold,7,4)
 }
 for(let k of pair){
  ovalArc(b,k*.378,-.46,0,.498,.469,bronze,.148,0,TAU,14)
  carved(b,[[k*.216,-.15,0],[k*.897,-.222,.1],[k*1.071,-.558,.11],[k*1.486,-.921,.05]],jade,.13,6,3)
 }
 b.pole(0,0,-7.321,6.106,.128,wood,.126,8)
 jewel(b,0,-7.342,0,.457,.517,.457,brass,10,6)
 b.pole(0,0,-9.52,2.013,.184,lacquer,.1,9)
 b.pole(0,0,-9.6,.147,.193,silk,.193,8)
}
export function mountainBellModels(make,id){
 if(id!==7)return
 make('cloudTower',tower)
 make('templeBell',bronzeBell)
}

// An azimuthal brushstroke passes over the ledges, but the middle of
// the windscreen stays clear. The bell is also audible with FX off.
function echoes(o,p){
 const verts=[],uv=[],ix=[],props=[],ink=[]
 const R=rng(164913),n=128
 for(let j=0;j<22;j++){
  let wave=j%3,az=R()*TAU,len=.81+1.613*R(),w=.263+.671*R()
  let core=j<6
  let c=new T.Color(core?'#fee298':j%5===0?'#7adaca':'#eb9929')
  let seed=R()
  for(let i=0;i<=n;i++){
   let t=i/n,a=az+t*len,k=verts.length/3
   for(let side of pair){
    verts.push(cos(a),0,sin(a))
    uv.push(t,side)
    props.push(wave,seed,core?.916*w:w*.446,i/n)
    ink.push(c.r,c.g,c.b)
   }
   if(i)ix.push(k-2,k-1,k,k,k-1,k+1)
  }
 }
 const g=geom(verts,ix,uv,ink)
 g.setAttribute('info',new T.Float32BufferAttribute(props,4))
 g.boundingSphere=new T.Sphere(new T.Vector3(),131)
 const material=new T.ShaderMaterial({
  uniforms:{age:{value:11},paper:{value:o.rock.map}},
  side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,vertexColors:true,blending:T.AdditiveBlending,
  vertexShader:`
    uniform float age;
    attribute vec4 info;
    varying vec4 shade;
    varying vec2 strand;
    void main(){
     float v=info.y;
     float passed=age-.213*info.x-.078*v;
     float t=clamp(passed/1.88,0.,1.);
     float a=uv.x;
     float tilt=1.8*cos(6.9*position.x+v*5.75)+1.373*sin(position.z*15.+v);
     float radius=3.85+102.41*t+2.*v+t*tilt;
     float aperture=pow(max(0.,sin(3.14159*a)),.518)*info.z*(1.9+3.*t);
     float f=tilt*(.12+.812*t)+7.27*t*cos(1.08*v+position.z*3.07);
     vec3 pt=position*(radius+uv.y*aperture);
     pt.y=f+t*(8.37+6.*v)+.525*sin(23.*a+v*8.+t*6.)+.554*aperture*uv.y;
     float coverage=smoothstep(0.,.146,passed)*(1.-smoothstep(.778,1.89,passed));
     vec4 mv=modelViewMatrix*vec4(pt,1.);
     float far=smoothstep(13.,33.,-mv.z);
     shade=vec4(color,coverage*far*.798);
     gl_Position=projectionMatrix*mv;
     strand=vec2(uv.x,uv.y+.037*cos(63.*uv.x+v*5.42));
    }`,
  fragmentShader:`
   varying vec4 shade;
   varying vec2 strand;
   uniform sampler2D paper;
   void main(){
    vec2 x=strand;
    float grain=texture2D(paper,vec2(x.x*.957+x.y*.022,x.y*.352)).g;
    float l=abs(x.y+.23*(grain-.43));
    float v=(.698*exp(-4.7*l)+.81*exp(-13.*l)+.239*exp(-17.*abs(l-.571)));
    v*=.34+.721*grain+.218*cos(x.y*31.18+3.31*grain);
    gl_FragColor=vec4(shade.rgb,v*shade.a);
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,g,material,p.x,p.y,p.z)
 obj.name='山鸣'
 obj.visible=false;obj.renderOrder=3
 return obj
}
function overlook(o){
 const {t,at,model}=o
 const s=6206,x=31.231,p=t.sample(s,x),yaw=-p.heading-.732,scale=1.546
 p.y=t.sample(s).y-1.148
 model.cloudTower.reach=281
 model.templeBell.reach=273
 const root=min(p.y-44,o.terrain.at(p.x,p.z)-9.117)
 at('wuling3',{...p,y:root},yaw,16.796,p.y-root-2.462,16.174)
 at('cloudTower',p,yaw,scale)
 const hinge={...p,y:p.y+10.937*scale}
 at('templeBell',hinge,yaw,scale)
 model.templeBell.animated=true
 const bell=model.templeBell.data.at(-1)
 const obj=new T.Object3D()
 obj.position.set(hinge.x,hinge.y,hinge.z)
 obj.scale.setScalar(scale)
 const waves=echoes(o,{...p,y:p.y+5.171*scale})
 return r=>{
  if(!r?.me)return
  let age=r.bellMark?r.t-r.bellMark.time:10
  const v=age<0||age>5?0:.132*exp(-1.311*age)*sin(5.943*age)
  waves.visible=!!r.p.fx&&age>=0&&age<2.618
  if(waves.visible)waves.material.uniforms.age.value=age
  obj.rotation.set(.653*v,yaw,v+.014*sin(r.t*1.84),'YXZ')
  obj.updateMatrix()
  bell.mat.copy(obj.matrix)
 }
}
export function eveningBell(o){
 const {t,at}=o
 t.shelters.push({s:5665,back:15.3,front:15.28,route:0,h:31},{s:6126,back:12.48,front:12.6,route:0,h:86})
 ropeway(o)
 terrace(o)
 return overlook(o)
}

function ropeway(o){
 const {t,at,terrain}=o
 const p=t.sample(5642),R=rng(32519)
 const rope='#8c653d',darkRope='#432d26'
 const yaw=-p.heading,eye=(x,y,z=0)=>local(p,x,11.319+.0077*x*x+.078*x+y,z)
 const point=(...args)=>{const v=eye(...args);return [v.x,v.y,v.z]}
 for(let k of pair){
  let q=eye(34.58*k,-.571,-1.65),h=min(q.y-33,terrain.at(q.x,q.z)-9.532)
  at('wuling3',{...q,y:h},yaw-.374,13.58,q.y-h,15.02)
  at('wuPavilion',eye(34.21*k,-.784),yaw+(k<0?PI:0)+PI/2,.957)
  for(let j=0;j<3;j++){
   const f=eye(k*(22.701+j*4.53),-7.221+3.771*R(),3.851+j*4.012)
   o.summit(f,6.113+R()*1.116,f.y,j?3:5,-p.heading,1,.86+R()*.367,j===1?4:k<0?1:3)
  }
 }
 piece(o,'cloudRope',b=>{
  for(let i=-42;i<42;i++){
   let x=i*.689,e=x+.646,z=1.636+.109*R()
   let c=[wood,russet,shadow,ink][Math.floor(R()*4)]
   let a=point(x,0,-z),d=point(x,0,z),f=point(e,0,z),g=point(e,0,-z)
   b.quad(a,d,f,g,c,1.077,skin.wood)
   b.quad(a,g,point(e,-.171,-z),point(x,-.171,-z),darkRope,1,skin.wood)
   b.quad(d,f,point(e,-.171,z),point(x,-.171,z),c,.81,skin.wood)
   for(let k of pair){
    if(i%2===0){
     for(let h of [-.311,1.176,1.377])beam(b,point(x,h,k*1.48),point(x+1.378,h,k*1.48),h<0?.151:.086,h<0?darkRope:rope,h<0?.151:.086,5)
     beam(b,point(x,-.336,k*1.48),point(x,1.533,k*1.48),.075,rope,.066,5)
     beam(b,point(x,1.286,k*1.48),point(x+1.378,-.268,k*1.48),.046,rope,.043,4)
     if(i%6===0){
      beam(b,point(x,-.384,k*1.48),point(x,3.053+.001*x*x,k*1.826),.057,rope,.058,4)
      for(let y of [1.28,1.45])beam(b,point(x,y,k*1.38),point(x+.271,y,k*1.574),.114,verm,.082,6)
     }
    }
   }
  }
  for(let k of pair){
   let upper=[]
   for(let i=-23;i<=23;i++){
    const x=i*1.321
    upper.push(point(x,3.036+.001*x*x,k*1.827))
   }
   chain(b,upper,darkRope,.101,6)
   for(let j of pair)beam(b,point(28.961*j,-2,k*1.754),point(28.961*j,4.81,k*1.754),.213,oak,.177,7,skin.wood)
  }
  for(let i=-3;i<4;i++){
   let [x,y,z]=point(i*8.268,-1.322,1.293)
   windBell(b,x,y,z,1.44)
  }
 })
 for(let [x,z,i,d] of [[-21,.09,3,0],[-14,.38,1,.3],[-12,-.024,0,.4],[-5,.08,4,-.1],[.321,-.076,2,.3],[8,.264,3,-.6],[10,.13,5,-.2],[20,.519,1,-1.3]]){
  at('resident'+i,eye(x,.017,z),yaw+d,1.111)
 }
}
function terrace(o){
 const {at,t,summit}=o,R=rng(586276)
 const q=(s,x,y)=>({...t.sample(s,x),y:t.sample(s).y+y})
 for(let [s,x,h,y] of [[6161,19,0,4],[6177,20,2,1],[6182,28,6,2],[6224,28,4,0],[6238,29,8,3],[6251,32,13,5],[6289,39,20,2],[6298,31,13,0],[6323,25,10,2],[6354,49,27,1]]){
  let p=q(s,x,h)
  summit(p,x*.275,p.y,5,-p.heading,.89,1.132+.247*R(),y)
 }
 // A stepped, masonry procession walk ascending from the bell court.
 const step=(j,offset,h)=>{
  const k=j/120
  const s=6218+87.748*k
  let x=19.71+3.4*cos(k*PI*2.291)+offset
  return q(s,x,k*18.16-4.427+h)
 }
 for(let i=4;i<120;i+=9){
  let p=step(i,0,-1.887)
  let foot=min(p.y-12,o.terrain.at(p.x,p.z)-12)
  at('wuling3',{...p,y:foot},-p.heading,6.79,p.y-foot,11.87)
 }
 let end=step(120,0,-.314)
 at('wuFoundation',end,-end.heading,1.08,1.211,1.08)
 at('wuPavilion',end,-end.heading-.412,1.087)
 piece(o,'prayerSteps',b=>{
  const pt=(...v)=>{const p=step(...v);return [p.x,p.y,p.z]}
  for(let j=0;j<120;j++){
   let i0=pt(j,-2.86,0),i1=pt(j,2.86,0),e0=pt(j+1,-2.86,-.212),e1=pt(j+1,2.86,-.212)
   e0[1]=i0[1];e1[1]=i1[1]
   let c=[grey,slate,'#b5a69b','#968f8d'][Math.floor(R()*4)]
   b.quad(i0,i1,e1,e0,c,1,skin.wall)
   b.quad(e0,e1,pt(j+1,2.86,0),pt(j+1,-2.86,0),ink,1,skin.brick)
   for(let k of pair){
    const x=k*2.845
    b.quad(pt(j,x,0),pt(j,x,-3.143),pt(j+1,x,-3.143),pt(j+1,x,0),j%7?grey:ink,.894,skin.brick)
    let out=x+k*.176
    if(j%2===0){
     beam(b,pt(j,out,-.278),pt(j+2,out,-.278),.182,wood,.189,6,skin.wood)
     beam(b,pt(j,out,-2.934),pt(j+2,out,-2.934),.273,green,.268,6,skin.wood)
    }
    if(j%8===0){
     beam(b,pt(j,out,-.287),pt(j,out,-3.141),.207,verm,.213,6,skin.wood)
     for(let a of pair)beam(b,pt(j,out,-3.111),pt(j+4,out,-1.73+a*1.266),.169,wood,.176,6,skin.wood)
     if(j<112)beam(b,pt(j+4,out,-.493),pt(j+8,out,-2.916),.168,wood,.169,6,skin.wood)
    }
    if(j%4)continue
    for(let h of [.139,1.476])beam(b,pt(j,x,h),pt(j+4,x,h),.14,h>1?brass:wood,.142,6,skin.wood)
    let [X,Y,Z]=pt(j,x,-.11)
    b.pole(X,Z,Y,1.964,.197,verm,.184,6,skin.wood)
    jewel(b,X,Y+1.968,Z,.23,.197,.23,gold,6,4)
    if(j%20===0&&k<0){
     b.pole(X,Z,Y,4.312,.119,wood,.098,6,skin.wood)
     b.lantern(X,Y+4.471,Z,'#dd5929',1.659)
    }
   }
  }
 })
 for(let i of [14,19,57,88,91,106]){
  let p=step(i,1-.848*(i%3),.062)
  at('resident'+(i%6),p,-p.heading+(i%2?0:PI),1.186)
 }
 for(let [s,k,h] of [[5812,1,3],[5867,-1,5],[5914,-1,7],[5995,-1,2],[6048,-1,4],[6086,-1,5],[6102,-1,-2],[6167,-1,-2],[6200,-1,-3],[6231,-1,-5],[6263,-1,-3],[6315,-1,2],[6353,-1,3],[6389,1,9],[6436,1,8]]){
  let p=q(s,k*(20.84+4.774*R()),h)
  summit(p,6.46,p.y,3,-p.heading+.27,.934,.681+R()*.632,s%3?Math.floor(R()*3):5)
 }
 let p=q(6048,15.728,-1.441)
 inscription(o,p,'松风',1,4.553,8.727,'#f8d491','山',.541,'#675551')
}
