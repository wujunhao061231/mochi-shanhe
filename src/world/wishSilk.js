import * as T from 'three'
import {rng,mix} from '../data.js'
import {PI,TAU,geom,mesh} from '../util.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {beam,carved,jewel} from './toolkit.js'
import {windBell} from './starGate.js'

const lacquer='#76352c',brass='#c58c49',ink='#483433',cloth='#c12d17',stone='#8f8482',teal='#235558',gilt='#ffe198'
const {min,max,hypot,sin,cos}=Math
const xyz=p=>[p.x,p.y,p.z]

// The cloth is fastened to a sagging cord on the mountain side of
// each post. The bell gets its own short arm pointing over the shoulder.
export function votivePost(b){
 b.clad(skin.brick,0,-1.27,0,.862,1.549,.917,stone,.807,.947)
 b.clad(skin.brick,0,.21,0,.904,.158,.954,stone,1.211)
 b.pole(0,0,.342,4.863,.172,lacquer,.14,8,skin.wood)
 for(let [y,r,c] of [[.318,.304,ink],[.611,.266,brass],[.74,.222,ink],[1.187,.187,brass],[3.921,.196,ink],[4.163,.19,brass],[4.647,.203,brass]]){
  b.pole(0,0,y,.106,r,c,r,8)
 }
 carved(b,[[-.421,4.598,0,.056],[.259,4.334,0,.133],[1.101,4.603,.037,.091],[1.426,5.072,0,.047],[1.206,5.119,0,.016]],teal,.114,6,3)
 carved(b,[[0,3.977,0,.128],[.366,4.124,0,.102],[.699,4.408,0,.051]],brass,.061,5,2)
 beam(b,[0,4.296,.03],[1.125,4.593,.017],.031,gilt,.031)
 windBell(b,1.101,3.493,.038,1.13,brass)
 for(let i=0;i<3;i++){
  let a=i*TAU/3
  b.pole(.147*cos(a),.147*sin(a),4.729,.361,.083,teal,.011,5)
 }
 jewel(b,0,5.184,0,.202,.323,.206,brass,7,4)
 b.pole(0,0,5.413,.304,.073,gilt,.003,5)
}
const cords=[
 [-1,8482,8503,8527,8553,8583,8609],
 [-1,8631,8658,8683,8703],
 [1,8537,8562,8586],
 [1,8644,8667,8696,8710],
 [-1,8758,8773,8793],[1,8761,8779,8804]
]
export function wishes(o,uniforms){
 const {at,t,terrain}=o,R=rng(74292891)
 const v=[],st=[],ix=[],seam=[],ways=[]
 // Two tails leave the knot, one a little shorter, so the free ends
 // can twist past one another. In the shader the pin at u=0 never moves.
 function tie(pos,p,side,d,len,width,seed,tint){
  const n=11
  let base=v.length/3
  for(let i=0;i<=n;i++)for(let j of [-1,1]){
   const u=i/n
   v.push(...pos)
   st.push(u,j)
   seam.push(len,width,seed,tint)
   ways.push(p.right,p.sin,d,side)
   const k=base+2*i
   if(j===1&&i<n)ix.push(k,k+1,k+2,k+1,k+3,k+2)
  }
 }
 for(const [side,...list] of cords){
  const posts=[]
  for(let d of list){
   let q=t.sample(d,side*12.288)
   const scale=(d>8706?1.053:.87)+R()*.227
   q.y=max(q.y-.383,min(terrain.at(q.x,q.z)-.128,q.y+.156))
   at('wuVotive',q,-q.heading+(side>0?PI:0),scale)
   let base=terrain.at(q.x,q.z)
   posts.push({foot:q,head:local(q,0,4.724*scale,0),d,base,scale})
  }
  piece(o,'wuVows'+list[0],b=>{
   for(let {foot:q,scale,base} of posts){
    let y=min(q.y-1.264,base-2.328)
    b.clad(skin.brick,q.x,y,q.z,.718*scale,q.y-y-.416,.742*scale,stone,.816,.981)
   }
   for(let i=1;i<posts.length;i++){
    const {head:p,d:s}=posts[i-1],{head:q,d:e}=posts[i]
    const sag=.68+.235*R()
    const cord=u=>[mix(p.x,q.x,u),mix(p.y,q.y,u)-4*u*(1-u)*sag,mix(p.z,q.z,u)]
    for(let j=0;j<9;j++)beam(b,cord(j/9),cord((j+1)/9),.047,brass,.047,4)
    const n=6+Math.floor(9*R())
    for(let j=0;j<n;j++){
     let u=.033+.934*(j+R()*.775)/n
     let anchor=cord(u),d=mix(s,e,u),a=t.sample(d),shade=R()
     let w=.092+.103*R(),len=.73+1.348*R(),seed=TAU*R()
     const left=shade<.137
     beam(b,cord(u-.0057),cord(u+.0057),.114,left?gilt:cloth,.091,5)
     tie(anchor,a,side,d,len,w,seed,shade)
     if(j%3!==2)tie(anchor,a,side,d,len*.747,w*.772,seed+2.06,shade*.63+.157)
    }
   }
  })
 }
 const g=geom(v,ix,st)
 g.setAttribute('seam',new T.Float32BufferAttribute(seam,4))
 g.setAttribute('axis',new T.Float32BufferAttribute(ways,4))
 g.computeBoundingSphere()
 g.boundingSphere.radius+=4
 const m=new T.ShaderMaterial({
  uniforms,side:T.DoubleSide,vertexShader:wind,fragmentShader:dye
 })
 let cloths=mesh(o.scene,g,m)
 cloths.name='天门祈愿'
 return cloths
}

const wind=`
 attribute vec4 seam,axis;
 uniform vec4 vehicle[6];
 uniform vec2 moment;
 uniform float skyLeap;
 varying vec4 shade;
 varying vec2 cloth;
 void main(){
  float u=uv.x,v=uv.y,t=moment.x,s=axis.z,k=axis.w;
  float L=seam.x,w=seam.y,z=seam.z;
  float wave=0.,push=0.;
  for(int i=0;i<6;i++){
   vec4 a=vehicle[i];
   float d=a.x-s;
   if(a.z<.012||d< -43.||d>71.)continue;
   float span=smoothstep(-33.,3.,d)*(1.-smoothstep(4.,59.,d));
   float weight=span*a.z*(.51+.49*smoothstep(-5.,6.5,a.y*k));
   push=max(push,weight);
   wave=max(wave,weight*smoothstep(0.,2.163,a.w));
  }
  float flare=smoothstep(-58.,-13.,vehicle[0].x-s)*(1.-smoothstep(-9.,16.,vehicle[0].x-s))*skyLeap;
  float angle=.627*sin(z+s*.14-t*1.354);
  float pulse=moment.y*(.218+.252*sin(t*1.428+s*.163));
  float lift=.082+.18*sin(z*3.41)+.116*cos(.31*s)+.357*u+pulse;
  lift+=1.137*push+.235*wave+.724*flare;
  float bend=sin(5.415*u-t*4.79+z)*(.145+.168*push);
  vec2 normal=axis.xy*k;
  vec2 along=vec2(axis.y,-axis.x);
  vec2 gust=normalize(along+normal*(.321+angle+.687*push));
  float twirl=.317+z+.468*t+sin(u*3.863+z-3.54*t)-2.11*u;
  float wide=w*(.416+.604*smoothstep(.0,.257,u))*(1.-.291*step(.921,u)*max(0.,v));
  vec3 p=position;
  p.xz+=gust*L*u*sin(lift)+normal*bend*u;
  p.y-=L*u*cos(lift)+.13*bend*u;
  p.xz+=v*wide*(cos(twirl)*vec2(-gust.y,gust.x)+sin(twirl)*gust*cos(lift));
  p.y+=v*wide*sin(twirl)*sin(lift);
  vec4 mv=viewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  shade=vec4(.494+.396*sin(twirl+.7)+.217*bend,seam.w,-mv.z,max(flare,.48*wave));
  cloth=uv;
 }`
const dye=`
 uniform sampler2D paper;
 varying vec4 shade;
 varying vec2 cloth;
 void main(){
  float u=cloth.x,v=cloth.y;
  vec2 fibre=texture2D(paper,vec2(u*.438+shade.y,v*.105)).rg;
  vec3 ink=mix(vec3(.387,.014,.019),vec3(1.226,.093,.027),shade.y);
  if(shade.y<.117)ink=vec3(1.126,.512,.109);
  vec2 diamond=abs(vec2(4.86*(u-.731),.865*v));
  float weave=abs(diamond.x+diamond.y-.498);
  float feather=1.-smoothstep(.054,.084,weave+.047*fibre.g);
  float border=smoothstep(.772,.849,abs(v))*(1.-smoothstep(.91,.953,abs(v)));
  float tip=smoothstep(.813,.863,u)*(1.-smoothstep(.871,.893,u));
  vec3 gold=vec3(1.342,.738,.156);
  vec3 col=mix(ink,gold,max(feather,max(border,tip))*(.515+.481*fibre.r));
  col*=.541+.621*shade.x+.427*fibre.g;
  col+=gold*shade.w*(.197+.471*u+.206*fibre.r);
  col=mix(col,vec3(.599,.473,.509),smoothstep(31.,241.,shade.z));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`

