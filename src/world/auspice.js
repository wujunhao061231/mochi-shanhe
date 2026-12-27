import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {mod,mix,rng,smooth,clamp} from '../data.js'
import {Quill,curve} from '../atelier/quill.js'
const {abs,min,max,sin,cos,atan2,hypot,sqrt,pow,exp}=Math
const cinnabar='#df3222',plum='#571124',amber='#ea7833',ochre='#e3843a',silk='#ffdc81',cream='#fff4bc',dusk='#3c1631',honey='#ffc254',wine='#962031',lake='#175963',celadon='#4dc0b8',ink='#152d41',tint='#42a195',shell='#ffede0',jade='#186471'

// Wing plan in metres. The coverts hide the base of the separate
// flight feathers. Each primary has a dark outer edge and a gold rachis.
// The painterly colour runs from the shoulder to the tapered tip.
function wing(q){
 const wing={life:1,axis:'x',m:4,n:12}
 const arm=t=>[.514+7.543*t,.01+.339*sin(t*PI)+.568*t*t,-1.271-1.224*sin(t*PI)+.85*t*t]
 const back=t=>[.581+7.624*t,.228*sin(PI*t)+.531*t*t,1.478+1.214*sin(PI*t)-1.344*t]
 q.add(32,8,(t,v)=>{
  const a=arm(t),b=back(t)
  return [mix(a[0],b[0],v),mix(a[1],b[1],v)+.34*sin(PI*v),mix(a[2],b[2],v)]
 },wine,{...wing,shade:cinnabar})
 for(let j=0;j<19;j++){
  let f=j/18,h=smooth(f,.386,1)
  const [x,y,z]=arm(.054+.943*f)
  const w=.267+sin(PI*f)*.187,r=1.375+4.019*h
  let z0=z+.681+.512*sin(PI*f),endZ=z0+3.646+2.041*sin(3.723*f)-3.196*h
  let endX=x+r+.316*cos(f*9.2)
  let tip=y+.436-.533*sin(PI*f)+1.279*h
  const path=[[x,y-.09,z0,w*.52,.037],[x+.33,y-.17,z0+1.243-.899*h,w*.971,-.235],
   [x+r*.616,y-.113+h*.241,mix(z0,endZ,.704)+.574*h,w,-.323],
   [x+r*.862,y+.105+h*.661,mix(z0,endZ,.921)+.372*h,w*.612,-.026],
   [endX,tip,endZ,.021,.251]]
  const col=j%5===1?cinnabar:j>14?plum:j<6?wine:amber
  const rim=j===18?cream:j%3===1?cinnabar:j>11?honey:ochre
  const axis=h>.592?'z':'x'
  q.ribbon(path,plum,{...wing,axis,tip:1.06,bow:.131,shade:j<6?dusk:wine})
  q.ribbon(path.map(([X,Y,Z,w,a])=>[X,Y-.035,Z,w,a]),col,{...wing,axis,shade:rim,tip:.861,bow:.146})
  for(let k of [-1,1])q.ribbon(path.map(([X,Y,Z,w,a])=>[X,Y+k*.092,Z,w,a]),honey,{...wing,axis,m:1,shade:cream,tip:.081})
 }
 for(let j=0;j<14;j++){
  let f=j/13,h=smooth(f,.23,.95)
  let [x,y,z]=arm(f*.98)
  let w=.617-.366*h,u=.821+1.289*h,d=2.483+.861*sin(PI*f)-2.414*h
  let path=[[x-.21,y,z+.106,.06],[x+.274,y-.239,z+.637,.433],[x+u*.776,y-.333,z+.68*d+.271,w],[x+u,y+.021,z+d,.012]]
  let c=j%3===0?celadon:j%3===1?honey:cinnabar
  for(let k of [-1,1]){
   const shape=path.map(([a,b,c,d])=>[a,y+k*(y-b+.171),c,d])
   q.ribbon(shape,j%3===0?ink:plum,{...wing,m:3,tip:1.21,shade:c})
   q.ribbon(shape.map(([a,b,c,d])=>[a,b+k*.063,c,d]),j%3===0?jade:amber,{...wing,m:2,tip:.665,bow:.178,shade:c})
  }
 }
 for(let k of [-1,1]){
  let p=Array.from({length:12},(_,j)=>{
   let [x,y,z]=arm(j/11)
   return [x,y+.14*k,z-.081,.104-.062*j/11]
  })
  q.line(p,plum,.147,{...wing,shade:honey,n:28,m:4})
  q.line(p.map(([a,b,c,d])=>[a,b+.02*k,c-.106,d*.416]),cream,.081,{...wing,n:28,m:4,shade:silk})
 }
}
// Every tail eye has its own spine. The phase for a plume is constant
// across its eye and all its ink contours, including the underside.
function stream(q){
 const keys=[[-.14,21.84,cinnabar,honey,.646],[1.51,24.173,plum,silk,.761],[2.648,19.76,jade,celadon,.632],[4.871,17.92,wine,honey,.524],[5.361,13.651,amber,cream,.39]]
 for(let j=0;j<keys.length;j++){
  const [x,z,c,e,w]=keys[j]
  let a=j*.951+q.side*.81
  const opts={life:2,phase:a,m:4,n:34,bow:.226}
  const P=(u,b=0)=>{
   let wave=smooth(u,0,.53)
   return [x*(.023+.977*u)+.953*wave*sin(u*6.47+a),.21+wave*(.845*cos(a+3.481*u)+1.121*u)+b,mix(1.942,z,u)]
  }
  let shape=[.161,.293,.322,.278,.246,.115,.172,.293,.471,.789,1,.964,.416,.011]
  let p=shape.map((r,i)=>[...P(i/13),r*w,.136*sin(i*.5+a)])
  q.ribbon(p,dusk,{...opts,shade:c,tip:1.158})
  q.ribbon(p.map(([X,Y,Z,W,K])=>[X,Y-.041,Z,W,K]),e,{...opts,shade:c,tip:.871})
  for(let k of [-1,1]){
   let below=b=>p.map(([X,Y,Z,W,K])=>[X,Y+k*b,Z,W,K])
   q.ribbon(below(.094),silk,{...opts,tip:.112,m:2,shade:cream})
   for(let [y,f,t,clr] of [[.146,.839,.656,honey],[.215,.837,.512,jade],[.274,.819,.386,ink],[.336,.831,.215,celadon]]){
    const [X,Y,Z]=P(f,y*k)
    q.oval([X,Y,Z],[w*t,.1,1.542*t],clr,{...opts,n:11,m:6,grade:-1,shade:t<.32?cream:clr})
   }
  }
 }
}
function vermilion(){
 const q=new Quill(398,true)
 q.oval([0,-.072,.261],[.917,.895,2.486],cinnabar,{shade:amber,grade:-1,n:28,m:16})
 q.line([[0,.08,-.433,1.011],[0,.015,-1.682,.832],[0,.31,-2.451,.537],[0,.881,-3.472,.338],[0,1.224,-4.171,.352]],cinnabar,.185,{n:21,m:12,shade:amber})
 q.oval([0,1.251,-4.236],[.47,.474,.841],amber,{n:16,m:12,grade:-1,shade:cinnabar})
 q.line([[0,1.222,-4.83,.251],[0,1.117,-5.472,.118],[0,.854,-5.781,.012]],silk,.2,{m:7,shade:ochre})
 q.pair(()=>{
  q.oval([.368,1.352,-4.592],[.12,.123,.179],ink,{n:8,m:6})
  q.oval([.449,1.406,-4.643],[.051,.051,.062],cream,{n:6,m:5})
  for(let i=0;i<5;i++){
   const h=i*.093
   q.ribbon([[.062+h,1.63,-4.515,.127],[.174+h,1.964-.127*i,-3.94,.152],[.231+2*h,2.221-.242*i,-3.231,.149],[.57+i*.19,2.634-.287*i,-1.921+.114*i,.021]],i%2?cinnabar:plum,{shade:i%2?cream:honey,n:13})
  }
  for(let i=0;i<7;i++){
   let u=i/6
   q.ribbon([[.321,.22,-2.127,.193],[.623+.273*u,.24-.734*u,-1.013,.286],[.642+.231*u,.731-1.345*u,.326,.311],[.597,.446-.971*u,1.536,.341],[.474,.038-.573*u,3.217-.817*u,.016]],i%2?ochre:wine,{axis:'y',shade:i%2?silk:cinnabar,n:13})
  }
  wing(q)
  stream(q)
 })
 const g=q.build(),arr=g.attributes.color.array
 for(let i=0;i<arr.length;i++)arr[i]*=arr[i]
 return g
}

function palette(o,u){
 return new T.ShaderMaterial({
  uniforms:{timbre:u,paper:{value:o.rock.map}},
  side:T.DoubleSide,vertexColors:true,
  vertexShader:`
   attribute vec3 soul,mark;
   varying vec3 tint;
   varying vec4 plate;
   uniform vec4 timbre;
   mat2 turn(float a){
    float c=cos(a),s=sin(a);return mat2(c,s,-s,c);
   }
   void main(){
    float clock=timbre.x,phase=timbre.y;
    float glide=timbre.w;
    vec3 p=position;
    if(soul.x==1.){
     // During recovery the wrist stays tucked as the forearm rises.
     float side=sign(p.x),span=abs(p.x);
     float outer=smoothstep(2.7,9.1,span);
     float a=phase-.599*outer-.109*p.z;
     float shoulder=.158+glide*(.398*sin(a)+.091);
     float wrist=.022+glide*(.487*sin(a-.741)-.147);
     float tip=glide*.254*sin(a-1.186-.211*p.z);
     float x=span-.632;
     vec2 f=vec2(x,p.y);
     if(x>7.386)f=turn(tip)*(f-vec2(7.386,.4))+vec2(7.386,.4);
     if(x>3.527)f=turn(wrist)*(f-vec2(3.527,.3))+vec2(3.527,.3);
     f=turn(shoulder)*f;
     p.xy=vec2(side*(f.x+.632),f.y);
     p.z+=.843*outer*glide*cos(a-.517);
    }else if(soul.x==2.){
     float u=smoothstep(1.97,22.,p.z);
     float q=clock*3.13-.378*p.z;
     float stagger=soul.y;
     p.y+=u*(1.3*sin(q+.37*stagger)+.655*sin(q*1.512+stagger))-.256*u;
     p.x+=u*(1.693*cos(q*.736-.281*stagger)+.847*sin(q+stagger));
     p.x+=u*u*timbre.z;
    }else if(p.z>0.){
     p.y-=.082*glide*sin(phase-1.17)*p.z;
    }
    p.y-=.372*glide*sin(phase-.227);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    tint=color;
    plate=vec4(uv,mark.y,abs(p.x)+p.z*.35);
   }`,
  fragmentShader:`
   varying vec3 tint;
   varying vec4 plate;
   uniform vec4 timbre;
   uniform sampler2D paper;
   void main(){
    vec2 pos=vec2(plate.x*.69+plate.z*.047,plate.y*.23+.46*plate.z);
    float grain=texture2D(paper,pos).r;
    float wash=texture2D(paper,3.84*pos+grain*.07).g;
    float striation=.079*cos(33.81*plate.y+1.974*grain+plate.x*4.);
    float f=.613+.417*grain+.329*wash+striation;
    float lit=pow(max(0.,cos(plate.w*.75-4.42*timbre.x)),7.);
    vec3 copper=vec3(1.,.634,.137);
    float rim=smoothstep(.3,.5,abs(plate.y-.5));
    vec3 c=tint*(f+.243*lit)+copper*(.094*lit+.009)*rim;
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
   }`
 })
}
// The phoenix takes its own path. It has a minimum airspeed even if
// the player brakes or reverses during the flyby.
const route=curve([[6424,-18.8,23.4],[6456,-7.9,8.27],[6488,-3.8,7.76],[6520,4.2,9.9],
 [6552,5.1,11.48],[6584,-2.6,9.33],[6616,-8.93,9.63],[6648,-6.1,12.33],
 [6680,6.91,16.77],[6712,19.72,31.36],[6744,28.74,53.41]])
export function approach(t,d){
 let [s,x,h]=route((d-6424)/320)
 return t.sample(s,x,h)
}
export function auspice(o){
 const {t}=o
 const u={value:new T.Vector4()}
 const b=mesh(o.scene,vermilion(),palette(o,u)),fall=down(o)
 b.name='丹凤';b.visible=false
 // Render both wings through the same articulation in the sun pass.
 b.material.allowOverride=false
 o.light.cast(b)
 b.geometry.computeBoundingSphere()
 b.geometry.boundingSphere.radius+=6
 return r=>{
  b.visible=false;fall.visible=false
  if(!r?.me||r.p.fx===false)return
  let s=mod(r.me.s,t.L)
  if(s<6330||s>6810)return
  let bird=r.phoenix
  let d=bird&&bird.lap===Math.floor(r.me.s/t.L)?bird.flight:s+54.8
  if(d<6424||d>=6744)return
  const p=approach(t,d),a=approach(t,d-.83),c=approach(t,d+.83)
  const dX=c.x-a.x,dZ=c.z-a.z
  let turn=atan2(dX,-dZ)
  let rise=atan2(c.y-a.y,hypot(dX,dZ))
  const w=approach(t,d+7),z=approach(t,d-7)
  let curl=((w.x+z.x-2*p.x)*cos(turn)+(w.z+z.z-2*p.z)*sin(turn))
  const phase=r.t*4.713+.741*sin(1.95*r.t)
  let beat=(.181+.819*(1-smooth(d,6463,6504))+.796*smooth(d,6581,6648))
  if(r.me.air>.071&&d>6512&&d<6597)beat+=.212*sin(PI*(d-6512)/85)
  b.visible=true;fall.visible=true
  fall.material.uniforms.air.value.set(d,r.t,smooth(r.me.air,0,.55))
  b.position.set(p.x,p.y,p.z)
  b.rotation.set(rise*.451+.044,-turn,clamp(-curl*.486,-.361,.361),'YXZ')
  u.value.set(r.t,phase,clamp(curl,-1,1)*3.25,beat)
 }
}

// The lightly painted filaments and fragments remain in world space.
// Their cutoff is behind the camera plane, with a soft fade inside 5 m.
function down(o){
 const R=rng(751839)
 const v=[],uv=[],seed=[],along=[],rgb=[],ix=[]
 const colours=[cream,silk,honey,amber,'#ff9347','#69d0d9',shell].map(c=>new T.Color(c))
 for(let j=0;j<1794;j++){
  const x=R(),s=6439+x*257.839
  let p=approach(o.t,s)
  let weight=R(),k=R()>.5?1:-1,side=R()
  let w=.032+.216*weight**3
  let a=R()*TAU,c=colours[Math.floor(R()*colours.length)]
  let q=v.length/3
  for(let i=0;i<4;i++){
   v.push(p.x,p.y,p.z)
   rgb.push(c.r,c.g,c.b)
   uv.push(i%2?1:-1,i<2?1:-1)
   seed.push(s,a,w,k*side)
   along.push(p.right,p.sin)
  }
  ix.push(q,q+1,q+2,q+2,q+1,q+3)
 }
 let g=geom(v,ix,uv,rgb)
 g.setAttribute('vein',new T.Float32BufferAttribute(seed,4))
 g.setAttribute('axis',new T.Float32BufferAttribute(along,2))
 g.computeBoundingSphere()
 g.boundingSphere.radius+=31
 let m=new T.ShaderMaterial({
  transparent:true,side:T.DoubleSide,forceSinglePass:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,
  uniforms:{air:{value:new T.Vector3()}},
  vertexShader:`
   attribute vec4 vein;
   attribute vec2 axis;
   uniform vec3 air;
   varying vec2 c;
   varying vec4 shine;
   void main(){
    c=uv;
    float distance=air.x-vein.x,t=clamp(distance/73.,0.,1.),a=vein.y;
    float flare=.5+.5*cos(air.y*5.51+a*4.1);
    float amount=smoothstep(.17,8.3,distance)*(1.-smoothstep(41.,73.,distance))*smoothstep(6433.,6466.,air.x)*(1.-smoothstep(6699.,6742.,air.x));
    float dt=2.141*air.y+a;
    float x=vein.w*(8.61+t*7.99)+.88*t*sin(a+dt);
    float y=.34*cos(dt*1.119)+t*(sin(a)*6.111-6.86)-1.41*sin(abs(vein.w)*6.2+vein.x*.079);
    vec3 p=position+vec3(axis.x*x,y,axis.y*x);
    vec4 q=viewMatrix*vec4(p,1.);
    float angle=a+t*2.33+air.y*(.71+.221*a);
    vec2 xy=uv*vein.z*(.78+.457*flare);
    xy.x*=1.63+1.44*air.z;
    q.xy+=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*xy;
    float clear=smoothstep(3.,14.,-q.z);
    shine=vec4(color,amount*clear*(.565+.52*flare));
    gl_Position=projectionMatrix*q;
   }`,
  fragmentShader:`
   varying vec2 c;
   varying vec4 shine;
   void main(){
    vec2 p=vec2(c.x,c.y+.377*c.x*c.x);
    float n=dot(p,p);
    float gleam=.317*exp(-4.*n)+.853*exp(-8.21*(.48*p.x*p.x+1.56*p.y*p.y));
    gl_FragColor=vec4(shine.rgb,gleam*shine.a);
    #include <colorspace_fragment>
   }`
 })
 const object=mesh(o.scene,g,m)
 object.name='凤羽';object.renderOrder=2
 return object
}
