import * as T from 'three'
import {jetPigment} from '../../wash/jetPigment.js'
import {clamp,damp,trailing,rng,smooth} from '../../data.js'
import {washField} from '../../washField.js'

// The porcelain tail unfurls into a pair of breaking waves. They travel
// outwards, leaving a window around the pearl. The two banks of foam
// have different phases. Individual drops can leave either crest.
function streamGeometry(light){
 const vertex=[],flow=[],ix=[],r=rng(147316)
 for(let side of [-1,1]){
  for(let source of [1,0]){
   const n=light?6:14
   for(let j=0;j<n;j++){
    const steps=j===0?73:light?24:44
    const weight=[.853,.372,.201,.063,.079,.037][j]||.013+.052*r()
    const stroke=j===0?0:j===1?1:j===2?2:j===3||j===6?3:4
    let f=j===0?0:j===1?-.43:j===2?.39:j===3?.36:(r()-.5)*3.76
    let len=j===0?1:j===1?.921:j===2?1.181:j===3?1.044:.54+.64*r()
    for(let i=0;i<=steps;i++){
     let base=vertex.length/3
     for(let v of [-1,1]){
      vertex.push(i/steps,v,side)
      flow.push(source,stroke,weight,len,f)
     }
     if(i<steps)ix.push(base,base+1,base+2,base+1,base+3,base+2)
    }
   }
   // Small returning strokes roll up at the edge of the escaping water.
   for(let j=0;j<(light?1:4);j++){
    const steps=light?37:62
    for(let i=0;i<=steps;i++){
     let base=vertex.length/3
     for(let v of [-1,1]){
      vertex.push(i/steps,v,side)
      flow.push(source,6,[.091,.011,.058,.007][j],j<2?0:1,j%2)
     }
     if(i<steps)ix.push(base,base+1,base+2,base+1,base+3,base+2)
    }
   }
   // Tear-shaped flecks. Each quad also carries its own ink loading.
   for(let j=0;j<(light?22:103);j++){
    let k=vertex.length/3,p=r(),f=r(),a=r()
    for(let y of [-1,1])for(let x of [-1,1]){
     vertex.push(x,y,side)
     flow.push(source,5,p,f,a)
    }
    ix.push(k,k+1,k+2,k+1,k+3,k+2)
   }
  }
 }
 const g=new T.BufferGeometry()
 const attrs=new T.InterleavedBuffer(new Float32Array(flow),5)
 g.setAttribute('position',new T.Float32BufferAttribute(vertex,3))
 g.setAttribute('stream',new T.InterleavedBufferAttribute(attrs,4,0))
 g.setAttribute('lean',new T.InterleavedBufferAttribute(attrs,1,4))
 g.setIndex(ix)
 g.boundingSphere=new T.Sphere(new T.Vector3(0,.6,4),8)
 return g
}
const vertexShader=`
 attribute vec4 stream;
 attribute float lean;
 varying vec4 stroke;
 varying vec3 salt;
 uniform vec4 shape,turn;
 uniform float time;
 void main(){
  float k=position.z;
  bool crest=stream.x>.5;
  bool drop=stream.y==5.;
  bool curl=stream.y==6.;
  float load=crest?shape.x:shape.y*(1.-.36*k*turn.x);
  float t=time*(crest?6.71:7.961)+1.26*k;
  float u=position.x;
  float phase=lean;
  float v=position.y;
  float weight=stream.z*.758;
  float f=u*stream.w;
  if(drop){
   u=fract(time*(.971+stream.w*1.327)+lean);
   f=u*(.421+lean*.73);
   phase=2.821*(stream.z-.47);
  }
  float a=sin(f*9.77-t+phase*.423);
  float b=sin(14.21*f-t*1.54+.264*k);
  float swell=sin(3.141593*u);
  float wave=f*(1.186-.357*f);
  float yaw=turn.y*f*turn.z;
  float lift=turn.w;
  float x,y,z,wx,wy;
  float rib=drop?phase*.79:phase;
  float start=(crest?2.238:1.483);
  
  if(crest){
   float span=f*(1.003+.214*shape.z);
   float outflow=.153+.741*load;
   x=.441+.371*smoothstep(-.053,.233,span)+outflow*(1.184*wave+.344*sin(f*6.57)+.242*a*wave);
   y=.68+.147*sin(f*6.624+.161)+.061*a+lift-.15*wave;
   z=start+span*(2.083+3.306*load);
   x+=rib*(.129+.548*wave)+.106*b*wave;
   y+=rib*(.041+.458*wave)+.241*wave*a-.07*b*wave;
   wx=.29+.183*b;
   wy=.172+.137*a;
  }else{
   // The wave beside the sliding wheel starts on the ground and
   // uncurls into the air, always below the far edge of the bonnet.
   x=.959+load*(wave*1.216+.246*a*wave+.206*sin(4.23*f));
   y=.073+load*((.293+.179*a)*swell+.136*wave*b+.179*wave);
   z=start+f*(1.052+3.161*load);
   x+=wave*rib*.681;
   y+=wave*rib*.374;
   wx=.234+.109*b;
   wy=.244+.139*a;
  }
  if(!crest){
   x=mix(.958,x,.633);
   z=mix(start,z,.563);
   y*=.544;
  }
  x=k*x+yaw;
  y+=.081*wave*shape.z;
  float alpha=min(1.,load)*(crest?.659:.581);
  vec4 mv;
  if(curl){
   float seed=stream.w;
   float w=sin(t*.673+seed*2.971);
   float radius=.371-.33*u+.013*w;
   float angle=-.411+7.147*(1.-pow(1.-u,1.38));
   float spiral=seed>.5?-1.:1.;
   float brush=weight*(.286+.722*swell)*(1.-pow(u,3.));
   float l=mix(1.,.671,seed)*(crest?.811:.546)*(.663+.336*load);
   float d=(radius+v*brush+lean*.043)*l;
   float height=crest?.789:.357;
   float base=(crest?1.211:1.19)+.517*seed+.146*w;
   x=k*(base+l*.371*smoothstep(.0,.621,u)-d*cos(angle))+.221*yaw;
   y=height+.138*seed+.134*w+spiral*d*sin(angle);
   z=start+.113+.72*seed+u*(1.71+.32*lean)+.151*w;
   mv=modelViewMatrix*vec4(x,y,z,1.);
   alpha*=(crest?1.:.0)*smoothstep(.0,.311,u)*(1.-smoothstep(.79,1.,u))*(.679+.274*w);
   stroke=vec4(u,v,lean>.5?3.:0.,k*.21+seed);
  }else if(drop){
   float size=(.0042+.026*pow(stream.w,3.6))*(.682+.462*load)*sqrt(swell);
   float ang=1.883*lean+u*1.741;
   x+=k*(wave*.473+u*.661*sin(ang));
   y+=u*(.537*stream.w+.36*phase)+swell*.272-.211*u*u;
   if(!crest)y=.061+.293*max(.0,y);
   mv=modelViewMatrix*vec4(x,y,z,1.);
   vec2 p=vec2(position.x*.696,position.y*(1.+1.36*lean))*size;
   mv.xy+=mat2(cos(ang),-k*sin(ang),k*sin(ang),cos(ang))*p;
   alpha*=smoothstep(.01,.28,u)*(1.-smoothstep(.491,1.,u));
   stroke=vec4(position.xy,stream.y,lean);
  }else{
   float width=weight*sqrt(max(0.,swell))*(1.+.14*a+.291*b)*(.783+.371*load);
   float spread=v*width;
   x+=k*spread*wx;
   y+=spread*wy;
   z+=v*width*.09*sin(8.77*f-t);
   mv=modelViewMatrix*vec4(x,y,z,1.);
   alpha*=smoothstep(.021,.127,u)*(1.-smoothstep(.43,1.,u));
   stroke=vec4(u,v,stream.y,lean);
  }
  salt=vec3(alpha*smoothstep(1.183,3.11,-mv.z),crest?shape.w:0.,shape.z);
  gl_Position=projectionMatrix*mv;
 }`
const fragmentShader=`
 ${jetPigment}
 uniform sampler2D field;
 uniform float time;
 varying vec4 stroke;
 varying vec3 salt;
 void main(){
  float u=stroke.x,v=stroke.y,code=stroke.z;
  if(salt.x<.017)discard;
  vec3 ivory=vec3(1.,1.,.928);
  vec3 blue=vec3(.041,.164,.368);
  vec3 teal=vec3(.062,.571,.716);
  vec3 jade=vec3(.464,.942,.895);
  vec3 gold=vec3(1.,.79,.392);
  float a=salt.x;
  vec3 c;
  if(code>4.5){
   float d=length(vec2(u*(1.+.381*v),v));
   if(d>1.)discard;
   float seed=fract(stroke.w*7.17);
   c=seed>.886?gold:seed>.53?ivory:seed>.19?jade:blue;
   c=mix(c,ivory,.56*(1.-smoothstep(.06,.42,length(vec2(u-.27,v+.36)))));
   a*=1.-smoothstep(.667,1.,d);
  }else{
   float seed=stroke.w;
   float g=u-.842*time;
   vec2 s=vec2(g*.773+seed,.341*v+.038*sin(u*17.-time*7.6));
   vec4 a1=texture2D(field,s);
   vec4 a2=texture2D(field,vec2(s.x*.298,.121*v+.068*a1.r+seed));
   float y=v+.29*(a1.r-.5)+.127*(a2.b-.483);
   float vabs=abs(y),tip=smoothstep(.16,.91,u);
   float dry=smoothstep(.0,.379,.565*a2.b+.311*a1.r+.247*a1.a-.471*tip-.274*vabs);
   float white=smoothstep(.43,.736,.464*a2.b+.448*a1.r+.081*a1.b+.128*y);
   c=mix(blue,teal,smoothstep(-.77,.271,y+.38*a1.g));
   c=mix(c,jade,.671*white+.326*smoothstep(.314,.834,y));
   c=mix(c,ivory,smoothstep(.693,.823,y)+.131*a2.a);
   if(code>.5&&code<1.5)c=mix(blue,jade,.17+.531*white);
   if(code>1.5&&code<2.5)c=mix(jade,ivory,.661+.329*a1.b);
   if(code>2.5&&code<3.5)c=mix(gold,ivory,.57*a1.g);
   if(code>3.5)c=seed>.92?gold:seed<-.74?teal:ivory;
   float cap=smoothstep(.631,.978,white)*smoothstep(.214,.561,y)*(.83+.172*sin(g*13.62));
   if(code<.5)c=mix(c,ivory,cap);
   c=mix(c,ivory,.28*salt.z);
   a*=dry*(.683+.327*a2.b)*(1.-smoothstep(.597,1.,vabs))*(.863+.31*white);
  }
  dyeJet(c,a,salt.y,stroke.xy,time,field);
  gl_FragColor=vec4(c*c,min(1.,a));
  #include <colorspace_fragment>
 }`
export function springTide(auto,light){
 const u={field:{value:washField()},time:{value:0},shape:{value:new T.Vector4()},turn:{value:new T.Vector4()}}
 const mat=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 const node=new T.Mesh(streamGeometry(light),mat)
 node.name='双潮';node.renderOrder=6;node.visible=false
 auto.add(node)
 const shape=u.shape.value,turn=u.turn.value
 return function rise(a,t,dt,active,sliding){
  if(!active){
   shape.set(0,0,0,0);node.visible=false
   return
  }
  const cast=trailing(a),slip=a.slipAngle||0
  const v=smooth(a.v,4,37)
  const magic=cast?v*(a.boost?1:.884):0
  const drift=sliding&&a.drift>.159?.643*v*clamp(.241+.736*a.drift):0
  if(magic>0)shape.w=a.boost?a.surgeTier||1:0
  shape.x=damp(shape.x,magic,magic>shape.x?27:45.21,dt)
  shape.y=damp(shape.y,drift,drift>shape.y?18:24.6,dt)
  shape.z=damp(shape.z,a.skill>0?1:0,11,dt)
  turn.set(clamp(2.1*slip,-1,1),Math.sin(slip),3.413,a.heave-1.72*a.lean)
  u.time.value=t
  node.visible=shape.x>.023||shape.y>.023
 }
}

// Once the brush touches the road its print stays in world space. Store
// per-end time and accumulated distance, so the grain never swims as
// the car rounds a banked bend. Two wheels share a single ring buffer.
export function waterPrint(scene,actors=[]){
 const tint=(key,col)=>({value:Array.from({length:8},(_,j)=>{
  let spec=actors[j]?.auto?.userData.ink
  if(!spec)return new T.Vector3(...col)
  const c=new T.Color(spec[key])
  return new T.Vector3(Math.sqrt(c.r),Math.sqrt(c.g),Math.sqrt(c.b))
 })})
 const colours={pool:tint('dark',[.039,.159,.281]),mixing:tint('mid',[.061,.423,.628]),plum:tint('light',[.44,.872,.877]),tip:tint('white',[.987,.973,.843])}
 const widths={value:Array.from({length:8},(_,j)=>{
  let m=actors[j]?.auto?.userData.ink?.plume
  return new T.Vector3(...(m?.trail||(!m?[0,0,0]:m.kind==='fire'?[1,.97,.657]:[2,1,.891])))
 })}
 const max=1424
 const g=new T.BufferGeometry()
 const buffer=new T.InterleavedBuffer(new Float32Array(max*4*8),8)
 buffer.setUsage(T.DynamicDrawUsage)
 g.setAttribute('position',new T.InterleavedBufferAttribute(buffer,3,0))
 g.setAttribute('run',new T.InterleavedBufferAttribute(buffer,4,3))
 g.setAttribute('load',new T.InterleavedBufferAttribute(buffer,1,7))
 const ix=[]
 for(let i=0;i<max;i++){let k=i*4;ix.push(k,k+1,k+2,k+1,k+3,k+2)}
 g.setIndex(ix);g.setDrawRange(0,0)
 const m=new T.ShaderMaterial({
  uniforms:{now:{value:0},field:{value:washField()},...colours,widths},
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   attribute vec4 run;
   attribute float load;
   varying vec4 brush;
   varying vec2 level;
   uniform float now;
   void main(){
    vec4 view=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*view;
    float age=now-run.z;
    brush=vec4(run.xy,age,run.w);
    level=vec2(load,1.-smoothstep(58.,126.,-view.z));
   }`,
  fragmentShader:`
   uniform sampler2D field;
   uniform vec3 pool[8],mixing[8],plum[8],tip[8],widths[8];
   varying vec4 brush;
   varying vec2 level;
   void main(){
    float age=brush.z;
    if(age<-.01||age>4.16||level.y<.01)discard;
    float wet=1.-smoothstep(.04,.411,age);
    float shrink=1.-smoothstep(1.03,4.16,age);
    int slot=int(abs(brush.w)-.5);
    float s=brush.x,k=sign(brush.w);
    vec3 gait=widths[slot];
    float v=brush.y+.093*sin(1.749*s+.55*k)+.064*sin(3.167*s-1.7*k);
    vec4 q=texture2D(field,vec2(s*.212,.357*v+k*.141));
    vec4 d=texture2D(field,vec2(s*.121+.126*k,.091*v+.039*q.r));
    float y=v+.271*(q.g-.53)+.163*(d.r-.56);
    float w=abs(y);
    float dry=smoothstep(.021,.312,d.b*.58+q.r*.41+.2*q.a-.387*w-.137*(1.-shrink));
    float line=1.-smoothstep(.014,.061,abs(y+.388));
    float foam=smoothstep(.452,.731,.527*q.r+.534*d.b+.083*y);
    vec3 ink=mix(pool[slot],mixing[slot],.518*foam+.371*smoothstep(-.29,.541,y));
    ink=mix(ink,plum[slot],.24*foam+wet*.459*foam+line*.719);
    float rim=1.-smoothstep(.481,.948,w);
    float spark=smoothstep(.38,.691,w)*(1.-smoothstep(.812,1.,w))*smoothstep(.53,.831,d.b*.427+q.g*.524);
    ink=mix(ink,tip[slot],.671*spark*wet);
    if(gait.x>.5){
     float x=s*gait.y;
     float turn=sin(.823*x+k*.572);
     float split=.312*turn+.25*cos(x*1.579+k)+.12*(d.g-.4);
     float stroke=abs(y-split);
     if(gait.x<1.5){
      float nick=sin(8.211*x-y*7.9+q.r*2.73);
      float spur=abs(y+.42*nick+split*.372);
      stroke=min(stroke,spur+.095);
      rim*=1.-.51*smoothstep(.227,.952,stroke);
      ink=mix(ink,plum[slot],wet*smoothstep(.31,.72,q.r)*.55);
     }else if(gait.x<2.5){
      stroke=abs(abs(y)-.591-.094*sin(5.71*x));
      rim*=.261+.743*smoothstep(.131,.538,w);
     }else if(gait.x<3.5){
      float bud=length(vec2(fract(x*.32)-.5,(y+.38*turn)*.39));
      rim*=.43+.56*(1.-smoothstep(.12,.286,bud));
      stroke=abs(bud-.211)*2.773;
     }else if(gait.x<4.5){
      stroke=min(abs(y-.513*turn),abs(y+.513*turn));
      rim*=.31+.69*(1.-smoothstep(.07,.37,stroke));
     }else{
      float dot=abs(fract(.211*x)-.5);
      stroke=abs(abs(y)-.779+2.731*dot);
      rim*=1.-.46*smoothstep(.226,.572,dot);
     }
     ink+=tip[slot]*(1.-smoothstep(.014,.097,stroke))*(.24+.483*wet)*gait.z;
    }
    float alpha=level.x*level.y*shrink*max(rim*dry,spark);
    gl_FragColor=vec4(ink*ink,alpha);
    #include <colorspace_fragment>
   }`
 })
 const panel=new T.Mesh(g,m)
 panel.frustumCulled=false;panel.visible=false;panel.renderOrder=2
 panel.name='水轮飞白'
 scene.add(panel)
 let head=0,count=0,start=0,last=-10,queued=0
 function edge(p,i,k){
  let a=buffer.array
  for(let sign of [-1,1]){
   a[i++]=p.x+sign*p.wx
   a[i++]=p.y+sign*p.wy
   a[i++]=p.z+sign*p.wz
   a[i++]=p.walk
   a[i++]=sign*k
   a[i++]=p.t
   a[i++]=k
   a[i++]=p.load
  }
 }
 function paint(old,point,side,drift,brake,car=0){
  let w=(brake?.192:.236)+drift*(.289+.036*Math.sin(point.s*1.276))+.071*Math.sin(point.s*2.046+.193*side)
  const long=actors[car]?.auto?.userData.cobalt
  let amp=(long?.796:.914)*w/.194
  point.wx*=amp;point.wy*=amp;point.wz*=amp
  point.load=(long?.734:.887)*clamp((brake?.457:.549)+.459*drift)
  point.walk=0
  if(!old||point.t-old.t>.124||point.route!==old.route)return
  const d=Math.hypot(point.x-old.x,point.z-old.z,point.y-old.y)
  if(d>Math.max(3.11,(point.t-old.t)*163))return
  point.walk=old.walk+d
  if(d<.009)return
  if(!queued)start=head
  edge(old,head*32,side*(1+car))
  edge(point,head*32+16,side*(1+car))
  last=point.t;queued++;head=(head+1)%max
  count=Math.min(max,count+1)
 }
 function tick(now){
  m.uniforms.now.value=now
  if(now<last){last=-10;queued=0;head=0;count=0;g.setDrawRange(0,0)}
  panel.visible=now-last<4.16
  if(!queued)return
  const n=Math.min(queued,max-start)
  buffer.addUpdateRange(start*32,n*32)
  if(n<queued)buffer.addUpdateRange(0,(queued-n)*32)
  buffer.needsUpdate=true;queued=0
  g.setDrawRange(0,count*6)
 }
 return {paint,tick}
}
