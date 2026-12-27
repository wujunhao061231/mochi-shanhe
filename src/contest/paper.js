import {onPaper} from './deckWash.js'
import * as T from 'three'
import {washField,inks} from '../washField.js'
import {canvas,texture,TAU} from '../util.js'
import {CARS,clamp,mix,smooth} from '../data.js'

// A single double-sided ink mesh. Interleaved pairs are the two edges
// of each nib. Start a fresh strip at every lift of the brush, never
// connect the trails of two actors. No per-effect meshes or render passes.
const cap=49152,step=10
const {sin,cos,abs,sqrt,PI}=Math
export const sides=[-1,1]
export const ivory=[1,.978,.843],milk=[.974,1,1],gold=[1,.751,.335],honey=[1,.894,.552]
export const cinnabar=[.818,.143,.075],ink=[.097,.101,.142],smalt=[.055,.334,.502]
export const rgb=str=>[1,3,5].map(n=>parseInt(str.slice(n,n+2),16)/255)
export const washes=inks.map((a,i)=>[...a.map(rgb),rgb(CARS[i].fx)])
const vert=`
 attribute vec4 dye;
 attribute vec3 brush;
 varying vec4 tonality;
 varying vec3 quill;
 varying float depth;
 varying vec2 eyeXY;
 void main(){
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
  depth=gl_Position.w;
  eyeXY=gl_Position.xy;
  quill=brush;
  tonality=dye;
 }`
const frag=`
 precision highp float;
 uniform sampler2D grain;
 uniform float windscreen;
 uniform sampler2D letters;
 varying vec4 tonality;
 varying vec3 quill;
 varying float depth;
 varying vec2 eyeXY;
 void main(){
  vec3 c=tonality.rgb;
  float alpha=tonality.a;
  float u=quill.x, v=quill.y;
  bool passing=quill.z>31.5;
  float tint=quill.z-(passing?32.:0.);
  ${onPaper} if(tint>13.5){
   // A short burst from a split brush. The dark deposit widens under
   // pressure, drawing out into several streaks and fine gold fibres.
   vec4 rag=texture2D(grain,vec2(.193*u+.023*v,.346*v-.039*u));
   vec4 tip=texture2D(grain,vec2(.242*u,.684*v-.016*u+.011*rag.r));
   float h=v+.196*(rag.g-.52)+.098*(tip.r-.51);
   float edge=abs(h);
   float dry=.66*tip.b+.34*rag.a;
   float bank=1.-smoothstep(.529,1.014,edge+.328*(.5-rag.r));
   float rib=1.-smoothstep(.01,.179,abs(h+.19-.117*rag.r));
   float fringe=1.-smoothstep(.032,.094,abs(edge-.674+.155*tip.g));
   float gilt=smoothstep(.31,.63,dry+.155*tip.r);
   alpha*=bank*(.162+.838*smoothstep(.194,.511,dry+.271*rib));
   c*=.64+.478*(1.-edge)+.396*(rag.r-.46);
   c+=gilt*(vec3(.678,.623,.51)*rib+vec3(.873,.582,.253)*fringe);
  }else if(tint>12.5){
   // A cut droplet lit along the convex edge. Four corners per fleck,
   // never a glowing rectangular sprite.
   float a=2.*u-1.;
   float b=(v+.139*(1.-a*a))*(1.+.297*a);
   float r=a*a+b*b;
   float crest=(.91-a*a)*smoothstep(.13,.74,-b);
   float body=1.-smoothstep(.41,1.03,r);
   alpha*=body;
   c*=.918+.164*(1.-r);
   c+=vec3(.34,.314,.25)*crest;
  }else if(tint>8.5&&tint<9.5){
   // A feathered pool of light. Interpolate across the ellipse instead
   // of a square sprite. One local pigment layer, no screen-wide bloom.
   vec2 h=vec2(u*2.-1.,v);
   float r=h.x*h.x+(1.-h.x*h.x)*h.y*h.y;
   float soft=max(0.,1.-r);
   alpha*=soft*soft*(.29+.71*soft);
   c+=vec3(.047,.055,.031)*soft;
  }else if(tint>4.5&&tint<5.5){
   alpha*=texture2D(letters,vec2(u,.5+.498*v)).a;
  }else{
   vec4 field=texture2D(grain,vec2(.419*u+.032*v,.176*v+.095*u));
   vec4 fine=texture2D(grain,vec2(.542*u,.141*v+.022*field.r+.009*sin(17.*u)));
   float edge=abs(v+(.124*field.r+.127*field.g-.124));
   float flank=smoothstep(.68,1.,edge);
   float wash=field.r-.5;
   float dry=fine.b+.42*(field.g-.5);
   float drag=smoothstep(.103,.443,dry);
   float speckle=(field.a-.5)*.099;
   if(tint>11.5){
    // Each pass leaves a soft bank of diluted ink, interrupted dry
    // filaments and a few flecks of mica in the belly of the stroke.
    float x=v+.152*wash+.076*(fine.g-.47);
    float line=1.-smoothstep(.028,.157,abs(x-.117-.153*wash));
    float fork=1.-smoothstep(.007,.061,abs(x+.474+.159*field.b));
    float spine=1.-smoothstep(.097,.907,abs(x));
    float fleck=smoothstep(.632,.875,fine.g+.14*field.r);
    c*=.711+.398*spine+.329*wash+.19*(field.r-.44);
    c+=vec3(.461,.421,.269)*(line*.769+fork+fleck*.437)*drag;
    alpha*=smoothstep(.134,.534,dry+.19*spine)*(.815*spine+.239*fork+.091*line)*(1.-flank);
   }else if(tint>10.5){
    // Pairs of raised silk threads on a translucent fold.
    float seam=abs(v+.06*wash+.053*field.g);
    float thread=1.-smoothstep(.013,.076,abs(seam-.731));
    float crest=1.-smoothstep(.06,.47,abs(v-.213+.233*wash));
    c*=.813+.239*crest+.148*field.g+.208*wash;
    c+=.298*vec3(1.,.79,.25)*thread*drag+speckle;
    alpha*=(.83+.17*drag)*(1.-smoothstep(.808,1.036,edge));
   }else if(tint>9.5){
    // Nacre: interference lines follow the tilt of each sliver. Avoid
    // time-driven hue changes while a surface is resting.
    float ripple=.17*field.r+.21*fine.r+.057*field.g;
    float band=sin(u*12.7-5.31*v+14.87*ripple);
    float rim=1.-smoothstep(.028,.132,abs(edge-.785));
    c+=vec3(.204,-.072,-.193)*band+.341*wash+.16*(field.g-.5);
    c+=vec3(.239,.31,.346)*rim+.233*smoothstep(.708,.967,band);
    alpha*=(1.-smoothstep(.859,1.021,edge))*(.873+.127*drag);
   }else if(tint<.5){
    // Broken loading, collected pigment at the edge, hairlines in the centre.
    c*=.999+.286*wash+.19*(field.g-.5)+speckle-.241*flank;
    alpha*=mix(.21,1.,drag)*smoothstep(.019,.49,field.g+wash*.14)*(1.-smoothstep(.575,1.,edge));
   }else if(tint<1.5){
    // Filled silk / a controlled outline with a slightly serrated edge.
    c*=.991+.379*wash+.213*(field.g-.5)+speckle-.177*flank;
    alpha*=(.67+.33*drag)*(1.-smoothstep(.872,1.119,edge));
   }else if(tint<2.5){
    // Gilt thread. The pigment still shows through the flecks of gold.
    c+=vec3(.21,.212,.134)*smoothstep(.536,.697,fine.g)+speckle;
    alpha*=(.73+.27*drag)*(1.-smoothstep(.703,1.14,edge));
   }else if(tint<3.5){
    alpha*=smoothstep(.058,.66,field.g+.49*wash)*pow(max(0.,1.-edge*edge),2.);
    c+=.11*wash;
   }else if(tint>7.5){
    // Feathered edges, dense pigment in the folded parts of incense.
    float ink=smoothstep(.17,.88,.59*field.g+.41*fine.r+.21*wash);
    float haze=1.-smoothstep(.196,.987,edge+.25*wash-.062*dry);
    c+=vec3(.152,.195,.16)*wash+speckle-.098*flank;
    alpha*=haze*(.33+.67*ink);
   }else if(tint>6.5){
    // Thick wet stroke. A broken reflection sits just inside one side
    // of the meniscus, over the rougher, nearly black face.
    float line=1.-smoothstep(.039,.196,abs(v-.587-.218*wash));
    float bead=smoothstep(.295,.715,fine.g+.18*field.r-.153);
    c*=.84+.344*wash+.24*(field.g-.42)-.368*flank;
    c+=vec3(.582,.696,.718)*line*bead+speckle;
    alpha*=(.936+.064*drag)*(1.-smoothstep(.817,1.076,edge));
   }else if(tint>5.5){
    c=mix(c,vec3(.063,.227,.231),.37*smoothstep(.554,.789,field.g));
    c+=.38*wash+.23*(field.g-.5)+speckle-.241*flank;
    c+=vec3(.37,.296,.133)*smoothstep(.651,.736,fine.r)*drag;
    alpha*=.416+.584*drag;
   }else{
    c*=1.+.154*wash+speckle;
   }
  }
  alpha*=smoothstep(.532,2.296,depth)*(1.-smoothstep(79.,154.,depth));
  // 只收去冲向镜头的飞刃、弓箭和其后方飞白。保留车身附墨与地面印迹。
  if(passing&&depth<15.){
   vec2 q=eyeXY/max(.06,depth);
   float bank=smoothstep(.17,.73,length(vec2(q.x, .81*(q.y+.27))));
   float dist=smoothstep(4.47,13.5,depth);
   float quiet=mix(.051,.623,bank)*smoothstep(1.31,5.92,depth);
   alpha*=mix(quiet,1.,dist);
  }
  // The projected width of a stroke can grow very rapidly at arm's
  // length. Ease the pigment near the horizon, preserving both margins
  // and the physical position of a warning or an outgoing volley.
  if(windscreen>.5&&depth<18.){
   vec2 at=eyeXY/max(depth,.01);
   float margin=smoothstep(.146,.782,length((at-vec2(0.,.176))*vec2(.99,1.36)));
   float open=smoothstep(2.38,11.86,depth);
   float line=smoothstep(.54,.94,min(tonality.g,tonality.r));
   float bright=smoothstep(.42,.84,tonality.g)*smoothstep(.73,1.,tonality.b);
   float edgeInk=max(line,bright*.452);
   float base=.048+.144*margin+(.103+.282*margin)*edgeInk;
   float deposit=mix(base,.46+.492*margin+.117*edgeInk,open);
   deposit=mix(deposit,1.,smoothstep(.30,.86,-at.y));
   alpha*=mix(deposit,1.,smoothstep(10.1,18.,depth));
  }
  if(alpha<.028)discard;
  gl_FragColor=vec4(max(vec3(0.),c)*max(vec3(0.),c),min(alpha,1.));
  #include <colorspace_fragment>
 }`
const calligraphy=Array.from("长风万里下笔成章山河入画")
let font=null
function print(){
 if(font)return font
 const g=canvas(256*calligraphy.length,256)
 g.font='222px Brush,serif';g.fillStyle='white';g.textAlign='center';g.textBaseline='middle'
 calligraphy.forEach((v,i)=>g.fillText(v,i*256+128,128,238))
 font=texture(g.canvas,false,2);font.userData.persist=true
 return font
}
export class Pen {
 constructor(scene){
  const g=this.geo=new T.BufferGeometry()
  const ib=this.data=new T.InterleavedBuffer(new Float32Array(cap*step),step).setUsage(T.DynamicDrawUsage)
  const ix=this.idx=new T.BufferAttribute(new Uint16Array(3*cap),1).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',new T.InterleavedBufferAttribute(ib,3,0))
  g.setAttribute('dye',new T.InterleavedBufferAttribute(ib,4,3))
  g.setAttribute('brush',new T.InterleavedBufferAttribute(ib,3,7))
  g.setIndex(ix)
  g.boundingSphere=new T.Sphere(new T.Vector3(),1)
  const mat=new T.ShaderMaterial({uniforms:{grain:{value:washField()},letters:{value:print()},windscreen:{value:0}},
   transparent:true,depthWrite:false,vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,forceSinglePass:true})
  const mesh=this.mesh=new T.Mesh(g,mat)
  mesh.frustumCulled=false;mesh.renderOrder=17;mesh.name='行笔'
  scene.add(mesh)
  // 桥面在车身和薄墨上色之前画。两个 drawRange 共用同一批顶点和索引，
  // 六辆车同时作画也只多一次绘制，且不会把通透的车壳染成桥面颜色。
  const bed=new T.BufferGeometry()
  for(let key in g.attributes)bed.setAttribute(key,g.getAttribute(key))
  bed.setIndex(ix)
  const ribbon=this.ribbon=new T.Mesh(bed,mat)
  ribbon.name='卷上路';ribbon.visible=false;ribbon.frustumCulled=false;ribbon.renderOrder=1.2
  scene.add(ribbon)
  this.frame={};this.start()
 }
 start(){this.bedSize=0;this.n=0;this.used=0;this.capped=false;this.updated=0}
 // Reproject a point from the car builder's model into the current nib
 // space. This accounts for wheel load, drift, suspension and road bank.
 // Only the owner shells used in a given frame update their matrices.
 socket(a,x,y,z,index=0){
  const nodes=this.rigs,rig=nodes&&nodes[a.slot]
  const table=this.sockets||(this.sockets=[])
  const out=table[index]||(table[index]={})
  if(!rig){out.x=x;out.y=y;out.z=-z;return out}
  const flag=1<<a.slot
  if(!(this.updated&flag)){rig.updateWorldMatrix(true,false);this.updated|=flag}
  const d=rig.matrixWorld.elements
  const X=d[0]*x+d[4]*y+d[8]*z+d[12]-this.px
  const Y=d[1]*x+d[5]*y+d[9]*z+d[13]-this.py
  const Z=d[2]*x+d[6]*y+d[10]*z+d[14]-this.pz
  out.x=X*this.c+Z*this.s;out.z=X*this.s-Z*this.c
  out.y=Y-this.pitch*out.z-this.bank*out.x
  return out
 }
 finish(){
  this.ribbon.visible=this.bedSize>0
  this.ribbon.geometry.setDrawRange(0,this.bedSize)
  this.mesh.visible=this.used>this.bedSize
  this.geo.setDrawRange(this.bedSize,this.used-this.bedSize)
  if(!this.used)return
  this.data.clearUpdateRanges();this.data.addUpdateRange(0,this.n*step)
  this.idx.clearUpdateRanges();this.idx.addUpdateRange(0,this.used)
  this.data.needsUpdate=this.idx.needsUpdate=true
 }
 at(track,q,id,offset=0,yaw=0,alpha=1){
  this.track=track
  const p=track.sample(q.s,q.x,0,this.frame,q.route)
  let h=p.heading+yaw
  this.px=p.x;this.py=p.y+.055+offset;this.pz=p.z
  this.pitch=p.pitch;this.bank=p.bank;this.c=cos(h);this.s=sin(h)
  this.crossing=false;this.quiet=false;this.fold=0;this.pose=null;this.inkTail=null;this.visor=0;this.al=alpha;this.w=washes[id];this.seq=id*.073
 }
 vertex(x,y,z,rgb,opacity,u,v,k){
  if(this.pose){
   const a=this.sideShift,b=this.arch,dx=(y-.766)*.193+z*.081
   y+=this.lift*(y*.67+.19)+x*a*.611
   z+=x*a*1.1+b*dx
   x=x*this.width+b*x*dx+a*(.442+.063*z)
  }
  if(this.fold){
   // Tuck the held pose against the shoulders. Never transform a road
   // hazard, an aim mark or detached contact ink in this block.
   const f=this.fold
   x*=1-.194*f
   y+=f*(.472-y)*.314
   z+=(.318-z)*f*.241
  }
  if(this.visor>=3){
   // Approaching the camera, feed the burst into the windscreen margins.
   // Keep it above the actual dashboard and away from the road centre.
   const wide=this.visor===3
   opacity*=1.21*smooth(abs(x),.46,1.112)
   x=x*(wide?.619:.889)+Math.sign(x)*(wide?.663:.818)
   y=(wide?.456:.713)+y*(wide?.53:.661)
   z=(wide?3.729:3.512)+z*.278
  }else if(this.visor===2){
   // The victim must also read the direction of the blow from inside
   // the cockpit. Keep the road and both dashboard needles uncovered.
   opacity*=1.27*smooth(abs(x),.389,1.173)*smooth(y,-.21,.51)
   x=x*.674+Math.sign(x)*.738;y=.762+.629*y;z=4.19+.216*z
  }else if(this.visor){
   // Project side motifs just over the front wings. The central opening
   // is kept clear for lane choice in first-person and bonnet cameras.
   opacity*=.789*smooth(abs(x),.571,1.746)
   x=x*.68+Math.sign(x)*.54;y=y*.557+.172;z=z*.316+3.146
  }
  let q=this.data.array,l=(this.n++)*step
  q[l++]=this.px+this.c*x+this.s*z
  q[l++]=this.py+y+this.bank*x+this.pitch*z
  q[l++]=this.pz+this.s*x-this.c*z
  q[l++]=rgb[0];q[l++]=rgb[1];q[l++]=rgb[2]
  q[l++]=opacity*this.al;q[l++]=u;q[l++]=v;q[l++]=this.crossing?k+32:k
 }
 edge(x,y,z,dx,dy,dz,color,alpha,u,style=1,first=false){
  if(this.n+2>=cap){this.capped=true;return}
  if(first)this.seq=(this.seq+.371)%17
  if(!first){
   let q=this.idx.array,p=this.n,l=this.used
   q[l++]=p-2;q[l++]=p-1;q[l++]=p
   q[l++]=p;q[l++]=p-1;q[l++]=p+1
   this.used=l
  }
  if(style<15&&style!==5&&style!==9&&style!==13)u+=this.seq
  this.vertex(x-dx,y-dy,z-dz,color,alpha,u,-1,style)
  this.vertex(x+dx,y+dy,z+dz,color,alpha,u,1,style)
 }
 glyph(x,y,z,k,d,c,a=1,plane=0){
  const h=d*.5,theta=plane*PI*.5
  for(let i=0;i<2;i++)this.edge(x+d*(i-.5),y,z,0,h*cos(theta),h*sin(theta),c,a,(i*.984+k+.008)/calligraphy.length,5,!i)
 }
 // Make a stroke in one of three nib planes, joining points of varying
 // radius. All coordinates in metres with positive z along the road.
 path(points,c,alpha=1,kind=1,plane=0){
  let n=points.length-1
  for(let i=0;i<=n;i++){
   const v=points[i],a=points[Math.max(0,i-1)],b=points[Math.min(i+1,n)]
   let dx=b[0]-a[0],dy=b[plane===1?2:1]-a[plane===1?2:1]
   const w=v[3]||0,r=w/Math.max(.00001,sqrt(dx*dx+dy*dy))
   this.edge(v[0],v[1],v[2],plane===2?0:-dy*r,plane===2?w:plane?0:dx*r,plane===1?dx*r:0,
    v[5]||c,alpha*(v[4]??1),i/n,kind,!i)
  }
 }
 // Quadratic brushstroke with asymmetric loading and independently
 // tapered ends. plane 0 faces the chase camera, 1 lies on the deck.
 curve(x,y,z,mx,my,mz,ex,ey,ez,w,c,al=1,kind=0,plane=0,f=.04,e=.019,n=9){
  for(let i=0;i<=n;i++){
   let u=i/n,v=1-u,t=v*v,g=2*u*v,q=u*u
   let dx=(mx-x)*v+(ex-mx)*u,dy=plane===1?(mz-z)*v+(ez-mz)*u:(my-y)*v+(ey-my)*u
   let m=w*(t*f+g*1.853+q*e)
   let r=m/Math.max(.00001,sqrt(dx*dx+dy*dy))
   this.edge(t*x+g*mx+q*ex,t*y+g*my+q*ey,t*z+g*mz+q*ez,
    plane===2?0:-dy*r,plane===2?m:plane?0:dx*r,plane===1?dx*r:0,c,al,u,kind,!i)
  }
 }
 oval(x,y,z,rx,ry,c,a=1,angle=0,tilt=0,kind=1,n=9){
  const dx=cos(angle),dy=sin(angle),cz=cos(tilt),sz=sin(tilt)
  for(let i=0;i<=n;i++){
   const p=PI*i/n,xq=-rx*cos(p),h=ry*sin(p)
   this.edge(x+dx*xq,y+xq*dy*cz,z+xq*dy*sz,-h*dy,h*dx*cz,h*dx*sz,c,a,i/n,kind,!i)
  }
 }
 ring(x,y,z,rx,ry,w,c,a=1,tilt=0,turn=0,off=0,arc=TAU,style=2,n=22,taper=false){
  const dx=cos(turn),dy=sin(turn),cz=cos(tilt),sz=sin(tilt)
  for(let i=0;i<=n;i++){
   let u=i/n,theta=off+u*arc,h=sin(theta),k=cos(theta)
   let px=rx*dx*k-ry*dy*h,py=rx*dy*k+ry*dx*h
   let weight=taper?w*(.029+sin(u*PI)):w
   let wx=weight*(dx*k-dy*h),wy=weight*(dy*k+dx*h)
   this.edge(x+px,y+py*cz,z+py*sz,wx,wy*cz,wy*sz,c,a,u*1.91,style,!i)
  }
 }
}
