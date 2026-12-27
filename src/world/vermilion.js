// Long double-sided bands of silk unfurl from the launch posts. Their
// hems follow the climbing wall, so the space between them stays clear
// all the way to the road beyond the cave. The two sides cross only high
// above the driver, on the illuminated face of the arch.
import * as T from 'three'
import {geom,mesh,TAU} from '../util.js'
import {curve} from '../atelier/quill.js'
import {mix,rng,smooth} from '../data.js'
const {sin,cos}=Math
const hem=[
 [8597,11.89,3.46,.02],[8616,12.95,5.07,.82],[8632,10.6,8.54,1.01],[8650,13.8,6.94,.667],
 [8666,14.03,4.72,1.417],[8683,10.21,7.26,1.193],[8696,10.74,14.89,.991],
 [8704,15.3,24.67,1.61],[8711,15.41,31.66,1.621],[8719,10.7,37.183,1.426],
 [8725,2.49,38.747,.994],[8733,-8,36.249,1.02],[8740,-11.84,29.43,1.144],
 [8753,-14.13,19.631,1.351],[8765,-11.36,11.74,.797],[8777,-14.57,9.41,.939],
 [8791,-21,11.48,1.083],[8805,-29,17.041,.611],[8828,-45,19.371,.012]
]
export function sunsetSilk(o,uniforms){
 const {t}=o
 const R=rng(85961),v=[],uv=[],ix=[],seam=[],life=[]
 const path=curve(hem),n=196,m=4
 function fabric(side,j){
  const base=v.length/3
  const z=(side<0?0:1.421)+.187*j
  for(let i=0;i<=n;i++){
   const u=i/n
   const [d,x,h,w]=path(u)
   let upper=smooth(d,8688,8722)*(1-smooth(d,8740,8783)),knot=smooth(d,8597,8613)
   let s=d+knot*((side<0?-1.4:1.2)+1.41*j+2.863*upper*side)
   const b=sin(.064*s+z)
   let p=t.sample(s,x*side+knot*.877*b*(side+.737*j))
   let y=h+knot*(1.37*side*b-2.47*side*upper+1.217*j)
   let width=w*(j===0?1.192:j===1?.142:.084)
   for(let l=0;l<=m;l++){
    const a=i*(m+1)+l+base
    v.push(p.x,p.y+y,p.z)
    uv.push(u,l/m*2-1)
    seam.push(width,p.right,p.sin,s)
    life.push(z,side,j,knot)
    if(l<m&&i<n)ix.push(a,a+1,a+m+1,a+m+1,a+1,a+m+2)
   }
  }
 }
 // Small squares of gold leaf leave the outer hem in the draught.
 // Each leaf rides the same moving front, then turns about a fold.
 function leaf(side){
  const u=.08+.789*R(),p=path(u)
  let [d,x,h,w]=p
  const b=v.length/3,width=.047+.093*R(),seed=TAU*R()
  const q=t.sample(d,x*side),speed=.19+R()*.82
  for(let l=0;l<4;l++){
   v.push(q.x,q.y+h,q.z)
   uv.push(l%2?1:-1,l<2?-1:1)
   seam.push(width,q.right,q.sin,d)
   life.push(seed,side,3,speed)
  }
  ix.push(b,b+1,b+2,b+1,b+3,b+2)
 }
 for(let side of [-1,1]){
  for(let j of [0,1,-1])fabric(side,j)
  for(let i=0;i<249;i++)leaf(side)
 }
 const g=geom(v,ix,uv)
 g.setAttribute('seam',new T.Float32BufferAttribute(seam,4))
 g.setAttribute('life',new T.Float32BufferAttribute(life,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=16.3
 const mat=new T.ShaderMaterial({uniforms,side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,vertexShader:wind,fragmentShader:ink})
 const obj=mesh(o.scene,g,mat)
 obj.renderOrder=4;obj.name='绶带穿霞'
 obj.visible=false
 return obj
}

const wind=`
 uniform vec2 inkBow;
 uniform float skyLeap;
 attribute vec4 seam,life;
 varying vec2 span;
 varying vec4 dye;
 varying float light;
 void main(){
  float z=life.x,k=life.y,j=life.z,s=seam.w,t=inkBow.x;
  vec2 n=seam.yz;
  vec2 along=vec2(n.y,-n.x);
  float width=seam.x;
  vec3 pos=position;
  // Time controls the lead, distance controls the trailing edge.
  float delta=s-inkBow.y;
  float unfold=s-8596.;
  float lead=t*133.+max(inkBow.y-8596.,0.)*.359;
  float fresh=smoothstep(-23.,17.,lead-unfold);
  float back=smoothstep(-47.,12.,delta);
  float amount=skyLeap*fresh*back;
  float glow=smoothstep(-2.,21.,lead-unfold)*(1.-smoothstep(27.,74.,lead-unfold));
  if(j<2.5){
   float bend=.526*sin(.107*s-4.37*t+z)+.321*cos(.246*s+z-t*3.14)+.673*sin(.39*s-3.97*t);
   float rot=1.127+.538*bend+1.243*sin(.116*s-t*3.63+z);
   float v=uv.y,u=uv.x,clasp=life.w;
   float billow=(-.294+.389*bend+.155*k)*clasp*(.43+.58*amount);
   float off=width*(v+(.238+.131*bend)*(1.-v*v))*mix(.013,1.,fresh);
   off+=clasp*j*(1.231+.546*sin(z+u*4.27+1.103*t));
   pos.xz+=n*(clasp*(.413*bend+.664*sin(.127*s+z-t*4.371))+off*cos(rot));
   pos.y+=billow+off*sin(rot)+clasp*(.408*j+.39*bend-.127*v*v);
   pos.xz+=along*clasp*(.317*off+.694*sin(.27*s-2.15*t+z));
   span=vec2(u,v);
   light=.37+.453*sin(rot+.47)+.24*cos(rot*1.36+z)+.157*v+.539*glow;
  }else{
   float age=clamp((lead-unfold)/107.,0.,2.);
   float speed=life.w;
   float turn=11.394*t+4.74*z;
   float angle=turn*.614;
   float across=age*(cos(z+.352*age)*4.2+.6+2.34*speed);
   pos.xz+=n*(across+uv.x*width*cos(turn))+along*(age*10.071*speed+uv.y*width*sin(angle));
   pos.y+=age*(2.6+sin(z)*4.27)-age*age*2.13+uv.x*width*sin(turn)+uv.y*width*cos(angle);
   amount*=1.-smoothstep(.49,1.641,age);
   span=uv;
   light=.53+.47*cos(angle+turn);
  }
  vec4 eye=viewMatrix*vec4(pos,1.);
  gl_Position=projectionMatrix*eye;
  amount*=smoothstep(3.756,9.37,-eye.z)*(1.-smoothstep(101.,181.,-eye.z));
  dye=vec4(amount,j,k,glow);
 }`
const ink=`
 varying vec4 dye;
 varying float light;
 varying vec2 span;
 uniform sampler2D paper;
 uniform vec2 inkBow;
 void main(){
  float u=span.x,v=span.y,w=abs(v);
  float alpha=dye.x;
  if(alpha<.007)discard;
  vec3 gold=vec3(1.573,.798,.214);
  if(dye.y>2.5){
   gl_FragColor=vec4(mix(vec3(.862,.261,.033),vec3(1.427,1.122,.677),light),alpha*(.411+.583*light));
  }else{
   vec2 q=vec2(u*12.,.017+v*.196);
   vec2 grain=texture2D(paper,q).rg;
   float fibre=texture2D(paper,q*vec2(.58,5.79)).r;
   float bristle=grain.g+.461*fibre;
   float edge=smoothstep(.77,.927,w+.041*grain.r);
   float fine=1.-smoothstep(.018,.052,abs(w-.714+.023*grain.r));
   float ink=sin(189.*u+grain.r*.832-.91*inkBow.x+.363*v);
   float arc=1.-smoothstep(.021,.071,abs(v-.415*ink-.082*sin(u*411.)));
   float thread=clamp(edge*.93+.88*fine+.63*arc*bristle,0.,1.);
   vec3 base=mix(vec3(.319,.002,.008),vec3(1.244,.109,.027),.16+.481*light+.26*grain.g);
   vec3 color=mix(base,gold,max(thread,.781*abs(dye.y)));
   color*=.511+.55*light+.23*bristle;
   color+=vec3(.617,.25,.02)*dye.w;
   alpha*=.413+.378*smoothstep(.14,.89,bristle)+.21*edge;
   gl_FragColor=vec4(color,min(alpha,.973));
  }
  #include <colorspace_fragment>
 }`
