// 车手在上层漂齐两段鱼纹后，青、金双鲤从弯道边缘起跳。展鳍、摆尾与碎瓷用同一套几何，
// 落地后留下两道开口的青花弧。保护失去时，两弧向撞击处打散，不盖住车头。
import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mix,smooth,clamp,rng} from '../data.js'
const {sin,cos,pow,sqrt,abs,min,max,floor}=Math
const body='#f0ebda',milk='#fffada',cobalt='#143773',celadon='#8be6e8',amber='#ffcb68',peach='#db5f2d',black='#1d1825'
function cut(){
 const rgb=[],vertices=[],index=[],coeff=[],colors=new Map()
 const vertex=(p,c,kind,z,u,v)=>{
  const co=colors.get(c)||new T.Color(c)
  colors.set(c,co)
  const i=vertices.length/3
  vertices.push(...p);rgb.push(co.r*z,co.g*z,co.b*z);coeff.push(kind,u,v)
  return i
 }
 function strip(n,h,f,c,type,shade=1){
  const base=vertices.length/3
  for(let j=0;j<=h;j++)for(let k=0;k<=n;k++){
   let a=k/n,b=j/h
   vertex(f(a,b),typeof c==='function'?c(a,b):c,type,typeof shade==='function'?shade(a,b):shade,a,b)
   if(k&&j){
    let p=base+k+(n+1)*j
    index.push(p-n-2,p-1,p,p,p-n-1,p-n-2)
   }
  }
 }
 function finish(){
  const g=new T.BufferGeometry()
  for(let [k,v] of [['position',vertices],['paperTint',rgb],['pen',coeff]])g.setAttribute(k,new T.Float32BufferAttribute(v,3))
  g.setIndex(index)
  return g
 }
 return {strip,finish,vertex,index}
}
function fish(){
 const {strip,finish}=cut()
 // 横剖面头短尾长。躯干到尾柄逐圈缩窄。
 const rows=[[0,.031,.047,-.083],[.057,.132,.117,-.046],[.134,.205,.196,-.014],[.275,.241,.282,0],[.479,.191,.265,.017],[.647,.121,.179,.047],[.831,.077,.086,.029],[1,.044,.051,.021]]
 function at(t,u,stretch=1){
  let j=0
  while(t>rows[j+1][0]&&j<rows.length-2)j++
  const a=rows[j],b=rows[j+1],k=smooth(t,a[0],b[0])
  return [cos(u)*mix(a[1],b[1],k)*stretch,sin(u)*mix(a[2],b[2],k)*stretch+mix(a[3],b[3],k),-1.23+1.946*t]
 }
 strip(46,20,(u,v)=>at(u,v*TAU),body,0,(u,v)=>.798+.37*sin(v*TAU)+.125*cos(v*TAU+1.116))
 for(let k of [-1,1]){
  // 眼圈与墨瞳分层，鳃边沿真实弧面走线。
  for(let [rx,cy,c] of [[.058,.199,amber],[.042,.226,black],[.013,.262,milk]]){
   strip(10,6,(u,v)=>[k*(cy+rx*.418*cos(u*TAU)*sin(v*PI)),.052+rx*sin(u*TAU)*sin(v*PI),-.962+rx*cos(v*PI)],c,1)
  }
  for(let i=0;i<3;i++){
   strip(24,1,(u,v)=>at(.183+.038*i+.053*sin(u*PI)+(.018-.004*i)*(v-.5),k<0?PI+(u-.5)*2.674:(u-.5)*2.674,1.026),i===1?amber:cobalt,1)
  }
  strip(19,6,(u,v)=>{
   const a=pow(u,.72),span=.07+.292*sin(u*PI)**.711
   return [k*(.155+.584*a),-.138-.163*sin(u*PI)+.107*v-.092*u,-.721+.961*u+span*(v-.5)]
  },(u,v)=>v<.16||u>.97?cobalt:v>.87?amber:celadon,2)
  // 腹鳍，细须和分叉尾扇。
  strip(14,3,(u,v)=>[k*(.122+.201*u),-.101-.162*u,-.208+.553*u+.272*(v-.5)*sin(PI*u)],milk,2)
  strip(18,1,(u,v)=>[k*(.034+.299*sin(2.286*u)),(v-.5)*.023*(1-.951*u)-.131-.149*sin(2*PI*u),-1.189+.627*u],amber,1)
  strip(26,7,(u,v)=>{
   const sweep=.163*u+.472*pow(u,1.731)*(.37+.66*v)+.075*sin(u*PI*1.381)
   return [(.162*v-.091)*sin(u*PI)+.112*k*u,k*sweep+.052,.521+u*(.669+.772*v)+.089*sin(u*3.264)]
  },(u,v)=>v<.113?cobalt:v>.94?amber:celadon,2)
  for(let j=0;j<5;j++){
   const v=.18*j+.123
   strip(18,1,(u,h)=>[(.162*v-.091)*sin(u*PI)+.112*k*u+.021,k*(.163*u+.472*pow(u,1.731)*(.37+.66*v)+.075*sin(u*PI*1.381))+.052+(.021-.017*u)*h,.521+u*(.669+.772*v)+.089*sin(u*3.264)],j===0?amber:milk,1)
  }
 }
 strip(25,6,(u,v)=>{
  const f=.191+u*.583,x=at(f,PI*.5)
  return [v*.074*sin(4.14*u),x[1]+sin(PI*u)**.527*v*(.159+.088*(1-u)),x[2]+v*.298]
 },(u,v)=>v>.88?amber:cobalt,2)
 // 贴着鳞背的一笔流云及尾端细丝。尾鞭的曲率比胸鳍滞后。
 for(let j=0;j<8;j++){
  const k=j%2?1:-1,phi=.981*j,d=.017+.039*(j%3)
  strip(35,1,(u,v)=>{
   let h=sin(u*PI)**.718
   return [k*(.127+.157*cos(phi+u*4.671)+.471*u),.127*sin(phi+3.714*u)+h*(d*(v-.5)+.527*sin(phi))+k*u*.472,.628+u*(1.791+.581*sin(phi))]
  },j%4===0?milk:j%3?celadon:amber,3)
 }
 return finish()
}
function scales(){
 const {strip,finish}=cut()
 const R=rng(381455)
 for(let j=0;j<3;j++){
  const h=.078+j*.104
  for(let n=0;n<23;n++)strip(3,1,(t,v)=>{
   const u=(n+.981*t)/23
   let a=mix(-1.043,1.324,u)+.056*j
   let line=.167*sin(PI*u)**.7
   return [(1.682+j*.093)*cos(a),.243+h+line*(v-.5)+.086*sin(4.021*a),2.668*sin(a)]
  },j===0?amber:j===1?cobalt:milk,4+.019*n+.0051*j)
 }
 for(let j=0;j<27;j++){
  const h=.242+.488*R(),p=j/27,q=p+.008+.026*R()
  const start=-1.153+2.546*p,end=-1.153+2.546*q,d=1.739+R()*.267
  strip(3,1,(u,v)=>{
   const a=mix(start,end,u)
   return [d*cos(a),h+.18*sin(4*a)+.283*(v-.5)*sin(u*PI),2.753*sin(a)]
  },j%3===0?celadon:j%4?milk:amber,5+.032*j)
 }
 return finish()
}
function art(hot,cover=false){
 return new T.ShaderMaterial({
  uniforms:{tick:{value:0},mixIn:{value:0},hot:{value:+hot},crack:{value:0},alpha:{value:0}},
  side:T.DoubleSide,depthTest:true,transparent:true,depthWrite:!cover,
  vertexShader:`
   attribute vec3 paperTint;
   attribute vec3 pen;
   varying vec3 tint;
   varying vec3 mark;
   uniform float tick,hot,crack,mixIn;
   void main(){
    vec3 p=position;
    mark=pen;
    float v=max(0.,p.z+1.23),t=tick*8.24+hot*3.16;
    if(pen.x<3.5){
     p.x+=(.023+.277*smoothstep(.241,3.64,v))*sin(t-1.57*v);
     p.y+=(.038*v)*cos(t*.93-1.227*v)*smoothstep(.47,2.1,v);
     if(pen.x>2.5)p.x+=.103*pen.y*cos(t+v*.771);
     p.z+=.072*sin(t*1.784-v)*smoothstep(1.234,2.17,v);
    }else{
     float f=atan(p.z*.73,p.x);
     p.y+=.026*sin(f*7.+tick*4.12)+.126*mixIn;
     if(crack>.0){
      float phi=fract(pen.x)*116.371;
      p.x+=crack*(sin(phi)*.951+.371);
      p.z+=(.613+sin(phi*.723))*crack*2.07;
      p.y+=crack*(1.473+1.451*cos(phi))-1.377*crack*crack;
     }
    }
    tint=paperTint;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec3 tint;
   varying vec3 mark;
   uniform float tick,hot,mixIn,alpha,crack;
   void main(){
    vec2 uv=mark.yz;
    vec3 pale=mix(vec3(.331,.939,1.133),vec3(1.389,.514,.086),hot);
    vec3 dark=mix(vec3(.017,.103,.323),vec3(.437,.041,.009),hot);
    vec3 rgb=mix(tint,vec3(tint.z,tint.y*.786,tint.x*.584),hot*.823);
    float opacity=alpha;
    if(mark.x<.5){
     vec2 u=uv*vec2(15.,18.);
     u.x+=step(.5,fract(u.y*.5))*.5;
     vec2 r=fract(u)-.5;
     float d=length(vec2(r.x-.134,r.y));
     float fade=smoothstep(.241,.289,uv.x)*(1.-smoothstep(.61,.938,uv.x));
     float line=(1.-smoothstep(.026,.108,abs(d-.421)))*smoothstep(-.081,.131,-r.x);
     float tone=sin(uv.x*25.345+sin(13.54*uv.y+uv.x*7.114)*1.88);
     rgb=mix(rgb,pale,.432*fade);
     rgb=mix(rgb,dark,.723*smoothstep(.4,.87,tone)*fade);
     rgb=mix(rgb,dark,fade*line*.839);
     rgb+=.286*mixIn+.115*smoothstep(.809,.987,sin(tick*4.116+uv.y*5.237+uv.x*21.574));
    }else if(mark.x>2.5&&mark.x<3.5){
     opacity*=.572*pow(1.-uv.x,.923);
     rgb+=.293*pale;
    }else if(mark.x>3.5){
     rgb+=pale*(.257+mixIn*.75+crack*.864);
     float f=smoothstep(.78,.972,cos(uv.x*9.424+tick*4.323));
     rgb+=f*.673;
     opacity*=min(.925,.465+.241*sin(uv.x*3.14159)+.293*mixIn);
     if(mark.x>4.5)opacity*=.869;
    }else if(mark.x>1.5){
     float fibre=smoothstep(.558,.849,cos(uv.y*42.412+uv.x*3.364));
     rgb=mix(rgb,dark,.315*fibre);opacity*=.69+.287*fibre;
    }
    if(opacity<.019)discard;
    gl_FragColor=vec4(rgb,opacity);
    #include <colorspace_fragment>
   }`
 })
}
function parts(o,fishSkin,glaze){
 const group=new T.Group(),actors=[]
 group.visible=false
 o.scene.add(group)
 for(let d of [-1,1]){
  const f=new T.Mesh(fishSkin,art(d<0)),g=new T.Mesh(glaze,art(d<0,true))
  g.rotation.y=d>0?0:PI
  f.renderOrder=3;g.renderOrder=3
  f.frustumCulled=g.frustumCulled=false
  actors.push({f,g,d})
  group.add(f,g)
 }
 return {group,actors,p:{}}
}
function colour(m,r,alpha,mixIn,crack=0){
 let u=m.material.uniforms
 u.tick.value=r.t
 u.alpha.value=alpha
 u.mixIn.value=mixIn
 u.crack.value=crack
 m.visible=alpha>.002
}
export function carpShell(o){
 const swim=fish(),rim=scales(),birds=[parts(o,swim,rim)]
 const effect=(r,prefs)=>{
  const a0=r.me
  for(let i=0,n=max(birds.length,r.actors.length);i<n;i++){
   let a=r.actors[i],h=birds[i]
   if(h)h.group.visible=false
   if(!a||a.done||a.out||a.scatter)continue
   let k=a.caseShell
   if(!k?.primed||k.lap!==floor(a.s/r.map.L)||a.s<a0.s-35||a.s>a0.s+141)continue
   const j=r.t-k.wrap,m=r.t-k.land,q=r.t-k.shatter,broken=k.spent
   if(j<0||broken&&q>.462||!broken&&r.t>(k.until||k.wrap+3.62)||k.closed&&!k.held&&!k.until)continue
   if(i&&!prefs?.fx||a.bot&&abs(a.s-a0.s)<4.41)continue
   if(!h)h=birds[i]=parts(o,swim,rim)
   const cabin=!a.bot&&r.p.camera>=2,tint=a.bot?.572:cabin?.633:1
   const after=k.land>0,fly=k.held||!k.closed,off=broken?1-smooth(q,.02,.394):1-smooth(m,1.791,2.742)
   const road=o.t.sample(a.s,a.x,a.h,h.p,a.route)
   const peak=after?1-smooth(m,.012,.487):1-smooth(j,.161,.596)
   const born=smooth(j,0,.187)
   const {group}=h
   group.visible=true
   group.position.set(road.x,road.y+.019,road.z)
   group.rotation.set(road.pitch,-road.heading-a.yaw*(cabin?.092:.817),road.bank,'YXZ')
   for(let {f,g,d} of h.actors){
    const out=after?smooth(m,0,.372):0,crack=broken?clamp(q/.463):0
    if(prefs?.fx!==false&&prefs?.quality!==0){
     const side=d*(3.194+.816*(1-born)+.229*peak+.196*sin(4.2*j)-.911*out)
     const flight=smooth(a.h,0,11)
     const h=(.633+.574*born+.273*peak+.19*sin(7.153*j+d)+flight*.511)*(1-.71*out)
     const s=(.21*peak+.807+.397*flight)*born*(1-.753*out)
     f.position.set(side,h,-1.041-.883*sin(4.616*j+.7*d)-1.361*(1-born)+out*1.257)
     if(cabin){f.position.x*=.844;f.position.z=-4.877-.317*cos(j*3.971+d);f.position.y=1.067+.483*sin(5.347*j+d)}
     f.scale.setScalar(s*(cabin?.603:1))
     f.rotation.set(.18*sin(5.661*j+d)-.179*out,d*(.736+.265*cos(4.571*j)+.139*flight-.334*out),-d*(.327+.193*cos(4.316*j)),'YXZ')
     colour(f,r,(!cabin||!r.reverse?1:0)*tint*born*(1-out)*(!k.closed?1-smooth(j,2.071,2.828):1),peak*.316)
    }else f.visible=false
    const v=after?smooth(m,.012,.232):0
    const chip=broken&&d===k.hand
    g.position.set(chip?-d*.487*crack:0,0,0)
    const size=.863+.145*v+(1-v)*.221
    g.scale.setScalar(size)
    colour(g,r,(cabin?(broken?.036:.316):1)*off*(.973-.176*smooth(m,.411,.988))*tint*v*(broken&&!chip?.322:1),peak,chip?crack:0)
   }
  }
 }
 return effect
}

