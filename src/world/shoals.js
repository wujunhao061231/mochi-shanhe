import * as T from 'three'
import {rng,mix,clamp} from '../data.js'
import {PI,TAU,color,basic,mesh,canvas,texture} from '../util.js'
import {Quill} from '../atelier/quill.js'
const sin=Math.sin,cos=Math.cos,pow=Math.pow
const back='#16435a',ivory='#ffefb0',edge='#3da89b'
// Local X points towards the nose. The head is almost rigid. Pressure
// waves run along three hinges down the narrow caudal peduncle.
function bream(golden){
 const b=new Quill(1237,true)
 const sides=golden?'#fd9447':'#71dddc'
 b.add(11,9,(u,v)=>{
  let r=sin(u*PI)**.741*(.643+.62*u)+.085,q=v*TAU
  let x=-.469+.994*u
  let band=golden?1:(.963+.182*cos(27*x))
  return [x,.237*r*cos(q),.122*r*sin(q),band]
 },golden?'#912519':back,{shade:golden?'#ffe692':'#f1f9cc',grade:-1})
 for(let k of [-1,1]){
  b.ribbon([[-.421,0,.01,.034],[-.555,k*.056,.013,.097],[-.707,k*.168,0,.084],[-.812,k*.283,.026,.003]],sides,{axis:'y',n:6,m:2,shade:ivory})
  b.oval([.349,.058,.087*k],[.044,.044,.023],'#172222',{n:6,m:4})
  b.oval([.362,.073,.107*k],[.018,.018,.005],ivory,{n:4,m:3})
  b.ribbon([[.263,-.026,.104*k,.004],[.03,.067,.119*k,.036],[-.198,.004,.088*k,.031],[-.432,.025,.013*k,.002]],ivory,{axis:'y',n:6,m:2})
  b.ribbon([[.161,-.031,.107*k,.011],[-.04,-.167,.176*k,.051],[-.139,-.243,.196*k,.002]],sides,{axis:'y',m:1,n:4})
 }
 b.ribbon([[.257,.158,0,.009],[-.024,.249,.002,.074],[-.217,.217,.005,.056],[-.391,.113,.024,.001]],sides,{axis:'y',m:2,n:7})
 return b.build()
}
function manta(){
 const b=new Quill(1300,true)
 // A broad crescent folds over two articulated wing joints on either side.
 for(let k of [-1,1]){
  b.add(24,6,(u,v)=>{
   let x0=1.311-.771*u-.913*u*u,x1=-1.185+.99*u-.215*u*u
   let x=mix(x0,x1,v),y=.23*sin(v*PI)*(1-u)+.065*sin(u*6)
   return [x,y,k*(2.291*u+.018),.804+.173*sin(7*u+v*PI)]
  },'#426c8c',{shade:'#51beb7'})
  b.add(24,6,(u,v)=>{
   let x0=1.311-.771*u-.913*u*u,x1=-1.185+.99*u-.215*u*u
   let x=mix(x0,x1,v),y=-.187*sin(v*PI)*(1-u)+.065*sin(u*6)
   return [x,y,k*(2.291*u+.018)]
  },'#fdf8dc',{shade:'#86c7c3'})
  b.line([[.88,0,.45*k,.128],[1.279,-.096,.491*k,.116],[1.49,.028,.368*k,.073],[1.518,.139,.299*k,.009]],'#22506a',.09,{shade:'#8fdad5'})
  b.oval([1.043,.058,.433*k],[.097,.083,.077],'#182b35')
  for(let i=0;i<57;i++){
   let x=b.r()*.886-.367,z=.405+1.15*b.r()
   b.oval([x,.283-z*.057,z*k],[.018,.008,.019],'#c4eee4',{n:4,m:2})
  }
 }
 b.line([[-.782,.017,0,.138],[-1.433,.029,0,.046],[-2.09,.17,.051,.028],[-3.41,.241,.046,.003]],back,.007,{n:19,m:5})
 return b.build()
}
function swimmer(pack,clock,kind){
 const ray=kind===2
 const g=ray?manta():bream(kind)
 let rgb=g.attributes.color.array
 for(let i=0;i<rgb.length;i++)rgb[i]*=rgb[i]
 const m=basic(0xffffff,{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.marineTime=clock
  sh.vertexShader='uniform float marineTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float phase=fract(.137*anchor.x+.041*anchor.z+.071*anchor.y)*6.283;
   float localPhase=marineTime*${ray?'1.264':'5.16'}+phase;
   ${ray?`
    float turn=sign(position.z);
    float reach=abs(position.z);
    for(int j=0;j<3;j++){
     float point=.31+float(j)*.659;
     if(reach>point){
      float q=turn*sin(localPhase-float(j)*.784)*.291;
      float y=transformed.y,z=transformed.z-point*turn;
      transformed.z=y*sin(q)+z*cos(q)+point*turn;
      transformed.y=y*cos(q)-z*sin(q);
     }
    }
    transformed.y+=.144*sin(localPhase-.641);
    transformed.z+=.27*smoothstep(1.17,3.86,-position.x)*cos(1.51*localPhase+position.x);
   `:`
    for(int j=0;j<3;j++){
     float point=.014-float(j)*.269;
     if(position.x<point){
      float q=sin(localPhase-float(j)*.748)*(.18+.041*float(j));
      float x=transformed.x-point,z=transformed.z;
      transformed.x=point+x*cos(q)-z*sin(q);
      transformed.z=x*sin(q)+z*cos(q);
     }
    }
   `}
   // The school rounds a continuous orbit, rotating with its tangent.
   float swim=marineTime*${ray?'.39':'.587'}+.177*phase+.08*anchor.x-.12*anchor.z;
   vec2 radius=vec2(${ray?'2.54,1.361':'4.66,2.67'});
   vec2 tangent=normalize(radius*vec2(cos(swim),-sin(swim)));
   transformed.xz=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*transformed.xz+radius*vec2(sin(swim),cos(swim));
   transformed.y+=.256*sin(1.486*swim);
  `)
 }
 m.customProgramCacheKey=()=>'sea-life-'+kind
 const set=pack.asset(g,m)
 set.tag=ray?'manta':'fish'
 set.geo.boundingSphere.radius+=ray?3.86:5.14
 set.reach=119
 return set
}
function bubbles(scene,clock){
 let R=rng(1951),v=[],k=[]
 for(let i=0;i<1266;i++){
  v.push(R(),R(),R())
  k.push(R()*6.28,R()**2,R())
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('form',new T.Float32BufferAttribute(k,3))
 let mat=new T.ShaderMaterial({depthWrite:false,transparent:true,uniforms:{time:clock},
  vertexShader:`
   uniform float time;
   attribute vec3 form;
   varying float op;
   void main(){
    vec3 box=vec3(74.,39.,74.);
    vec3 p=position*box;
    p.y+=time*(.56+form.y*.915);
    p.x+=.62*sin(time*.919+form.x);
    p.z+=.38*cos(time*1.34+form.x);
    vec3 q=mod(p-cameraPosition+box*.5,box)-.5*box;
    vec4 mv=modelViewMatrix*vec4(q+cameraPosition,1.);
    float k=1.-smoothstep(17.,36.,length(q));
    op=k*smoothstep(1.5,9.,-cameraPosition.y)*(.43+.527*form.z);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp((23.+108.*form.y)/max(1.,-mv.z),1.2,18.);
   }`,
  fragmentShader:`
   varying float op;
   void main(){
    vec2 q=(gl_PointCoord-.5)*2.;
    float dist=length(q);
    float glint=1.-smoothstep(.112,.413,length(q+vec2(.326,.345)));
    float a=.086+.43*smoothstep(.444,.884,dist)+glint;
    gl_FragColor=vec4(.796,1.,.966,a*op*(1.-smoothstep(.809,.943,dist)));
    #include <colorspace_fragment>
   }`
 })
 let pts=new T.Points(geo,mat)
 pts.frustumCulled=false;pts.renderOrder=4;scene.add(pts)
}
export function shoals({t,scene,pack,clock,at}){
 let fish=[0,1,2].map(k=>swimmer(pack,clock,k)),R=rng(91459)
 const school=(s,j,x,h,count,kind,facing)=>{
  let yaw=-t.sample(s,0,0,{},j).heading+facing
  let large=kind===2
  for(let i=0;i<count;i++){
   let arc=(R()-.5)*2.51
   let along=large?i*23:sin(arc)*5+R()*2.6,off=large?i*7.1:cos(arc)*6.27+R()*3.53-6.2
   // 给竞渡的鲲留出独立水层。主路小鱼只在两侧珊瑚旁回旋。
   let side=!j&&s>3877&&s<4489?(x>0?1:-1)*11.748:0
   let p=t.sample(s+along,x+off+side,h+(R()-.5)*(large?1.2:1.743),{},j)
   const scale=large?2.14+R()*.283:.638+.699*R()
   if(p.y>-3.8-scale)continue
   at(fish[kind],p,yaw+.17*R(),scale,scale,scale,(R()-.5)*.107,(R()-.5)*.119)
  }
 }
 for(let s=3366,i=0;s<5580;s+=60+R()*39,i++){
  let d=i%2?-1:1
  if((s>3460&&s<3600)||(s>4600&&s<4820)||s>5510)continue
  const kind=i%4===2?2:i%3?0:1
  school(s,0,kind===2?-3.3:d*(i%2?7.9:4.728),kind===2?8.48:7.197+R()*.79,kind===2?2:13+Math.floor(14*R()),kind,d>0?.371:PI+.2)
 }
 for(let f of t.forks.filter(a=>a.kind==='reef'||a.kind==='wreck')){
  for(let d=53;d<f.len-34;d+=64+R()*31){
   let side=R()<.5?1:-1
   school(f.s+d/f.scale,f.id,side*4.26,7.143+R()*1.24,18,R()>.56?1:0,side>0?PI+.31:.97)
  }
 }
 school(4163,3,-3.46,8.89,2,2,.51)
 school(5411,4,-4.6,8.41,1,2,1.362)
 bubbles(scene,clock)
}
