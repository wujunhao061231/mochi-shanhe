import {sunsetSilk} from './vermilion.js'
import {wishes} from './wishSilk.js'
import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {clamp,mix,mod,rng,smooth} from '../data.js'
const {sin,cos,max,min,hypot,abs}=Math

// Spray caught in the draught. Each layer is wound around the tangent,
// so the two edges remain under the ledge when the camera turns. Cars
// displace the nearest folds by their own speed, direction and height.
function ribbons(o,uniforms){
 const R=rng(378451),{t}=o,vs=[],uv=[],axes=[],flow=[],ix=[]
 const bank=(d,x,h,w,size,dip,type)=>{
  const dir=x<0?-1:1,q=t.sample(d,x)
  const base=vs.length/3,seed=R()*TAU
  // A shallow bow cancels the straight edge of a camera-facing plane.
  let n=5,m=3
  for(let i=0;i<=n;i++){
   const f=2*i/n-1
   for(let j=0;j<=m;j++){
    const g=2*j/m-1
    let u=x+dir*f*w,ds=d+f*dip+.07*(g*g-f*f)*w
    const p=t.sample(ds,u)
    vs.push(p.x,p.y+h+g*size+.127*size*sin(f*6+seed),p.z)
    uv.push(f,g)
    axes.push(q.right*dir,q.sin*dir,size,dir)
    flow.push(ds,abs(u),seed,type)
    let k=base+i*(m+1)+j
    if(i<n&&j<m)ix.push(k,k+1,k+m+1,k+m+1,k+1,k+m+2)
   }
  }
 }
 for(let side of [-1,1]){
  for(let i=0;i<36;i++){
   let s=8547+i*9.226+R()*4.2
   let level=R(),rich=smooth(s,8581,8698)*(1-smooth(s,8782,8860))
   if(i%2===1&&rich<.14)continue
   let x=13.714+R()*6.927
   let w=5+6*R()
   bank(s,x*side,-2.741+4.661*level, w,1.73+3.81*R(),R()*6-4,.411+.436*rich)
  }
  // Low rolling edges, with a continuous space in the middle.
  for(let i=0;i<22;i++){
   let d=8612+i*8.152+2*R(),height=.53+.86*R()
   bank(d,side*(7+R()*3.18),height*.459,3.42+2.462*R(),height,(R()-.6)*7,.341+R()*.258)
  }
  // Tight streamers descend beside the lips of the opening.
  for(let i=0;i<16;i++){
   let h=5.071+i*1.862
   let s=8702+7*R()+h*.154
   bank(s,side*(14.63+R()*3.15),h,3.736+R()*5.28,1.532+R()*4.473,1+R()*5.18,1.036+R()*.453)
  }
 }
 const g=geom(vs,ix,uv)
 g.setAttribute('bend',new T.Float32BufferAttribute(axes,4))
 g.setAttribute('zone',new T.Float32BufferAttribute(flow,4))
 g.computeBoundingSphere();g.boundingSphere.radius+=17
 let m=new T.ShaderMaterial({
  uniforms,transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,
  vertexShader:`
   uniform vec4 vehicle[6];
   uniform vec2 moment;
   attribute vec4 bend,zone;
   varying vec2 v;
   varying vec4 ink;
   varying vec3 mark;
   void main(){
    float s=zone.x,k=zone.z,r=zone.y;
    float t=moment.x;
    float rush=0.,h=0.;
    for(int i=0;i<6;i++){
     vec4 f=vehicle[i];
     if(f.z<.01||abs(f.x-s)>46.)continue;
     float along=(f.x-s)/(12.+f.z*17.);
     float dx=r-f.y*bend.w;
     float wave=smoothstep(-1.331,-.417,along)*(1.-smoothstep(.129,1.127,along));
     float amp=f.z*exp(-.021*dx*dx)*wave;
     rush=max(amp,rush);
     h=max(h,amp*(.391+.221*f.w));
    }
    float tall=step(.96,zone.w);
    float gust=sin(k*.71+t*.737+s*.018);
    float drift=.638*sin(t*.917+k+uv.y*.82)+.363*gust;
    float side=drift+1.161*tall*sin(t*.61+k)+rush*4.621;
    float rise=.236*bend.z*drift+.56*h*(1.+.417*sin(t*4.31+k));
    rise+=.77*tall*sin(t*1.093+uv.x*.77+k);
    vec3 p=position+vec3(side*bend.x,rise,side*bend.y);
    float driftZ=rush*2.937;
    p.xz+=vec2(bend.y,-bend.x)*bend.w*driftZ;
    vec4 eye=viewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float near=smoothstep(1.621,8.161,-eye.z);
    float far=1.-smoothstep(83.,201.,-eye.z);
    float tint=smoothstep(8619.,8704.,s)*(1.-smoothstep(8737.,8841.,s));
    ink=vec4(k,rush,zone.w,near*far*mix(.53,1.,moment.y));
    v=uv;
    mark=vec3(tint,tall,r);
   }`,
   fragmentShader:`
    varying vec2 v;
    varying vec4 ink;
    varying vec3 mark;
    uniform sampler2D paper;
    uniform vec2 moment;
    void main(){
     vec2 p=v;
     float t=moment.x,k=ink.x;
     vec2 q=vec2(.391*k,.632*k)+p*vec2(.57,.416);
     q.x+=.126*t+.164*ink.y;
     q.y+=.063*sin(t*.713+3.613*p.x+k)+mark.y*t*.176;
     float grain=texture2D(paper,q).r;
     float swash=texture2D(paper,q*vec2(1.43,3.763)+vec2(-.213*t,.038*k)).g;
     float dry=texture2D(paper,q*vec2(3.141,6.221)).r;
     float edge=smoothstep(.99,1.16,grain+.447*swash);
     float breath=grain*.621+.471*swash+.318*dry;
     float rad=dot(p,p)+.48*(.631-breath);
     float stain=1.-smoothstep(.047,1.0,rad);
     float alpha=.392*ink.z*ink.w*stain*smoothstep(.113,.928,breath+.16);
     alpha*=smoothstep(1.921,6.113,mark.z)*(1.-.183*ink.y);
     vec3 low=mix(vec3(.27,.356,.472),vec3(.614,.372,.311),mark.x*.641);
     vec3 high=mix(vec3(.911,.941,.991),vec3(1.066,.814,.626),mark.x*.933);
     vec3 col=mix(low,high,smoothstep(-.112,.972,.621*breath+.18*p.y+.101*ink.y+edge*.126));
     gl_FragColor=vec4(col,min(.69,alpha));
     #include <colorspace_fragment>
    }`
 })
 const cloud=mesh(o.scene,g,m)
 cloud.name='天门吐雾';cloud.renderOrder=1
 return cloud
}

// Sunlight projected back through the notch onto drifting cloud
// layers. Each sample lies on the same ray as the paving reflection.
function radiance(o,uniforms){
 const p=o.t.sample(8737),R=rng(864173)
 const v=[],uv=[],ix=[],veins=[]
 for(let j=0;j<17;j++){
  const L=j*10.413+R()*2.047
  const x=p.x-.955*L,y=p.y-.243*L,z=p.z+.298*L
  const entropy=R(),base=v.length/3
  for(let k=0;k<4;k++){
   let side=k%2?21:-21,h=k<2?-1:49
   v.push(x+.298*side,y+h,z+.955*side)
   uv.push(side,h)
   veins.push(L,entropy)
  }
  ix.push(base,base+1,base+2,base+1,base+3,base+2)
 }
 const g=geom(v,ix,uv)
 g.setAttribute('veil',new T.Float32BufferAttribute(veins,2))
 const m=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,forceSinglePass:true,
  vertexShader:`
   attribute vec2 veil;
   varying vec2 v,stepper;
   varying float depth;
   void main(){
    vec4 pos=viewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*pos;
    depth=-pos.z;
    stepper=veil;v=uv;
   }`,
  fragmentShader:`
   varying vec2 v,stepper;
   varying float depth;
   uniform vec2 moment;
   uniform sampler2D paper;
   void main(){
    float D=stepper.x;
    float fade=(1.-smoothstep(114.,173.,D))*smoothstep(3.,46.,depth)*(1.-smoothstep(186.,294.,depth));
    float y=v.y,x=v.x;
    vec2 q=v*vec2(.037,.029)+vec2(.29,.611);
    float ink=texture2D(paper,q+vec2(.0041*moment.x,0.)).r;
    float light=texture2D(paper,q*vec2(2.418,1.671)+vec2(-.0213*moment.x,.1071*stepper.y)).g;
    float end=18.46-14.7*smoothstep(23.,46.,y);
    float outline=1.-smoothstep(end-3.4,end+.274,abs(x)+1.26*ink);
    outline*=smoothstep(-.97,6.,y)*(1.-smoothstep(39.,47.,y));
    float rays=pow(smoothstep(.045,.913,ink+.421*light),2.);
    float shaft=.291+.709*smoothstep(.273,.782,rays+.263*sin(.493*x+.621*ink));
    float power=fade*outline*(.00091+.0241*moment.y*rays)*(.23+.611*stepper.y)*shaft;
    gl_FragColor=vec4(.922,.362,.072,power);
    #include <colorspace_fragment>
   }`
 })
 const obj=mesh(o.scene,g,m)
 obj.name='天光';obj.renderOrder=2
 return obj
}
export function sunPortal(o){
 const cars=Array.from({length:6},()=>new T.Vector4(-1000,0,0,0))
 const uniforms={inkBow:{value:new T.Vector2()},skyLeap:{value:0},paper:{value:o.rock.map},vehicle:{value:cars},moment:{value:new T.Vector2()}}
 const cloud=ribbons(o,uniforms),sun=radiance(o,uniforms),silk=wishes(o,uniforms),bow=sunsetSilk(o,uniforms)
 return r=>{
  let d=r?.me?mod(r.me.s,o.t.L):0
  silk.visible=d>8037&&d<9259
  sun.visible=cloud.visible=d>8193&&d<9106
  if(!silk.visible){bow.visible=false;return}
  const fx=r.p.fx!==false
  uniforms.moment.value.set(fx?r.t:0,fx?1:0)
  const a=r.me
  const from=a.lastRamp-Math.floor(a.s/o.t.L)*o.t.L
  const elapsed=r.t-(a.rampTime??-100)
  const lit=fx&&from>8594&&from<8599&&!a.route&&elapsed>0&&elapsed<4.91
  const amount=lit?smooth(elapsed,0,.11)*(1-smooth(elapsed,3.412,4.91))*(1-smooth(d,8753,8804)):0
  uniforms.skyLeap.value=amount
  bow.visible=amount>.003
  uniforms.inkBow.value.set(elapsed,d)
  for(let i=0;i<6;i++){
   let a=r.actors[i]
   if(!fx||!a||a.out||a.route)cars[i].set(0,0,0,0)
   else cars[i].set(mod(a.s,o.t.L),a.x,smooth(a.v,2,91),a.h)
  }
 }
}
