import * as T from 'three'
import {TAU,PI,geom,mesh,texture,canvas} from '../util.js'
import {clamp,smooth,mix,mod,rng} from '../data.js'
import {Quill,curve} from '../atelier/quill.js'
import {moonSpray} from '../wuSong.js'
const {cos,sin,sqrt,hypot,max,min,abs,atan2,exp}=Math
const ink='#411b2d',rose='#ad2128',coral='#ea5d36',rouge='#e22f29',gold='#ffbf43',silk='#ffedab',ivory='#fffde7',blush='#f8ac79',teal='#1a8c83',dark='#863924',leaf='#65c89e'
const pair=[1,-1]

// The ribs of the lantern run from pole to pole. Small circles of
// red and gilded paper cover the joints, as on a folded festival light.
function rabbitPaper(){
 const q=new Quill(812,true)
 function lamp(at,size,c,d,life=0,phase=1){
  const [x,y,z]=at,[w,h,r]=size
  q.add(32,19,(u,v)=>{
   let a=TAU*u,b=PI*v,t=sin(b)
   return [x+w*t*sin(a),y+h*t*cos(a),z+r*cos(b),1,1]
  },c,{life,phase,shade:d,grade:-1,wind:1})
 }
 lamp([0,-.024,.172],[1.029,1.067,1.852],silk,ivory)
 lamp([0,.611,-1.384],[.872,.892,.979],silk,ivory,1)
 lamp([0,.353,2.035],[.548,.551,.58],blush,ivory,6)
 q.line([[0,.381,-2.276,.104],[0,.467,-2.388,.083],[0,.502,-2.338,.037]],rose,.1,{life:1})
 q.line([[0,.429,-2.371],[0,.315,-2.299],[0,.264,-2.265]],dark,.019,{life:1})
 // A ruyi knot at the back of the collar with two loose streamers.
 for(let j=0;j<3;j++){
  let p=[]
  for(let i=0;i<29;i++){
   let a=i/28*TAU
   p.push([.872*sin(a),.16+1.022*cos(a),-.916+j*.113+.197*cos(a)])
  }
  q.line(p,j===1?rouge:gold,j===1?.116:.04,{n:36,m:5})
 }
 q.oval([0,1.194,-.601],[.312,.322,.301],gold,{shade:coral})
 q.oval([0,1.442,-.579],[.178,.159,.198],teal,{shade:leaf})
 q.pair(k=>{
  lamp([.471,.134,-2.004],[.424,.365,.332],silk,ivory,1)
  let eye={life:1,n:14,m:10}
  q.oval([.737,.731,-1.837],[.124,.192,.213],ink,eye)
  q.oval([.785,.711,-1.88],[.104,.161,.158],rose,eye)
  q.oval([.851,.784,-1.936],[.047,.083,.078],ivory,eye)
  q.line([[.768,.831,-1.984,.018],[.796,.902,-1.841,.041],[.836,.879,-1.656,.051],[.88,.92,-1.471,.009]],dark,.03,{life:1})
  q.oval([.836,.423,-1.751],[.043,.079,.143],coral,eye)
  q.line([[.019,.31,-2.278],[.091,.272,-2.266],[.182,.33,-2.235]],dark,.015,{life:1})
  // The two ears bend about separate paper collars, with a red inlay
  // visible from behind and a much wider lining seen from the side.
  let path=curve([[.289,1.131,-1.572,.112],[.487,1.651,-1.18,.213],[.687,2.157,-.723,.333],[.853,2.65,-.118,.352],[.946,3.002,.403,.266],[1.013,3.23,.809,.017]])
  function spot(u,v){
   const [x,y,z,d]=path(u)
   let a=TAU*v
   return [x+d*(.566*sin(a)+.377*cos(a)),y+d*.694*cos(a),z-d*.615*cos(a)]
  }
  const ear={life:2,phase:k,n:23}
  q.add(23,14,spot,ivory,{...ear,shade:silk})
  for(let a of [.191,.716]){
   q.add(17,4,(u,v)=>{
    let p=spot(.12+u*.833,a+(v-.5)*.26*sin(PI*u))
    return [p[0]+(a<.5?.023:-.023),p[1],p[2]]
   },rose,{...ear,shade:coral})
  }
  for(let u of [.168,.212,.775]){
   let p=[]
   for(let j=0;j<=12;j++)p.push(spot(u,j/12))
   q.line(p,u===.168?rouge:gold,.027,ear)
  }
  // Shoulder and deep haunch articulate independently.
  lamp([.704,-.221,.937],[.643,.788,.879],silk,ivory,3)
  let rear={life:4,phase:k}
  q.line([[.789,-.198,.737,.517],[.841,-.681,.63,.421],[.819,-.946,1.31,.311],[.752,-1.131,1.711,.193],[.731,-1.497,1.997,.201]],ivory,.22,{...rear,m:12,shade:silk})
  q.oval([.741,-1.516,2.024],[.234,.199,.413],silk,{...rear,shade:ivory})
  q.oval([.767,-1.283,1.862],[.24,.142,.244],rouge,rear)
  q.oval([.779,-1.175,1.811],[.252,.064,.232],gold,rear)
  let arm={life:5,phase:k}
  q.line([[.605,.113,-.721,.408],[.66,-.388,-.822,.347],[.533,-.81,-1.152,.244],[.528,-.917,-1.738,.201]],ivory,.21,{...arm,m:10,shade:silk})
  q.oval([.528,-.999,-1.839],[.209,.216,.323],silk,{...arm,shade:ivory})
  q.oval([.53,-.897,-1.46],[.239,.232,.087],teal,arm)
  q.oval([.547,-.862,-1.361],[.242,.231,.049],gold,arm)
  // A cut plum blossom and its scrolling leaves wrap the haunch.
  const flank=(u,v,bias=.019)=>{
   let n=sqrt(max(.008,1-u*u-v*v))
   return [.704+(.643+bias)*n,-.221+(.788+bias)*v,.937+(.879+bias)*u]
  }
  for(let j=0;j<5;j++){
   const a=TAU*j/5
   q.add(12,5,(u,v)=>{
    let theta=a+.57*(2*v-1)*sin(PI*u),d=.118+.542*u
    return flank(.24+d*cos(theta),.066+d*sin(theta))
   },rose,{shade:rouge,life:3})
  }
  for(let j=0;j<2;j++){
   let p=[]
   for(let i=0;i<=18;i++){
    let a=TAU*i/18,z=j?.885:.156
    p.push(flank((j?0:.24)+cos(a)*z,(j?0:.066)+sin(a)*z,.023))
   }
   q.line(p,j?coral:gold,.024,{life:3,n:25})
  }
  let cord=[[.03,1.156,-.692,.082],[.473,1.412,-.473,.151],[1.073,1.421,.083,.138],[1.394,.931,1.352,.164],[1.744,.773,2.41,.161],[2.136,1.416,3.61,.147],[2.526,1.63,4.657,.026]]
  q.ribbon(cord,rouge,{life:7,shade:coral,n:26,axis:'y'})
  q.line(cord.map(([x,y,z,w])=>[x+.013,y+.882*w,z,Math.min(.024,w)]),gold,.02,{life:7,shade:silk,n:26})
  q.ribbon(cord.slice(1).map(([x,y,z,w])=>[x*.961,y+.32,z*1.236,w*.43]),teal,{life:7,shade:leaf,n:26,axis:'y'})
 })
 const geo=q.build()
 let a=geo.attributes.color.array
 for(let i=0;i<a.length;i++)a[i]*=a[i]
 geo.computeBoundingSphere();geo.boundingSphere.radius+=3
 return geo
}

function paperLight(o,pose){
 return new T.ShaderMaterial({
  uniforms:{moment:pose,grain:{value:o.rock.map}},
  side:T.DoubleSide,vertexColors:true,
  vertexShader:`
   varying vec3 tint;
   varying vec4 panel;
   varying vec3 pos;
   attribute vec3 soul,mark;
   uniform vec4 moment;
   mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   void main(){
    float piece=soul.x,side=sign(position.x);
    float t=moment.x*8.231;
    float run=moment.y,pose=moment.z;
    vec3 p=position;
    if(piece>6.5){
     float f=clamp((p.z+.433)/5.12,0.,1.);
     p.x+=side*.376*f*sin(p.z*1.716-t);
     p.y+=.524*sin(p.z*1.74+side*.612-1.111*t)*f-.776*pose*f;
    }else if(piece>5.5){
     p.y+=.177*sin(t*1.137);
     p.x+=.166*cos(t*.83);
    }else if(piece>4.5){
     float beat=.41*sin(t+.277*side)-.65*pose-.12;
     p.yz=turn(beat*.71)*(p.yz-vec2(.043,-.656))+vec2(.043,-.656);
    }else if(piece>3.5){
     float beat=.345*sin(t-1.06+.186*side)+.197*pose;
     p.yz=turn(-beat)*(p.yz-vec2(-.24,.817))+vec2(-.24,.817);
    }else if(piece>2.5){
     p.z-=.135*sin(t-1.06+.284*side);
    }else if(piece>.5){
     if(piece>1.5){
      float ear=.33*pose+.182*sin(t-1.65+.319*side)+.091*side;
      p.yz=turn(ear)*(p.yz-vec2(1.15,-1.523))+vec2(1.15,-1.523);
      p.xy=turn(-side*.115*pose)*(p.xy-vec2(.313*side,1.15))+vec2(.313*side,1.15);
     }
     p.yz=turn(.077*sin(t)+.223*run)*(p.yz-vec2(.513,-1.263))+vec2(.513,-1.263);
     p.z-=.211;
     p.xz=turn(moment.w)*(p.xz-vec2(0.,-1.016))+vec2(0.,-1.016);
    }
    panel=vec4(uv,mark.z,mark.y);
    tint=color;
    pos=p;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec3 tint;
   varying vec4 panel;
   varying vec3 pos;
   uniform sampler2D grain;
   uniform vec4 moment;
   void main(){
    vec2 base=.5+.433*sin(vec2(pos.z-.24*pos.x,pos.y+pos.x*.197));
    float bits=texture2D(grain,base).g;
    float paper=texture2D(grain,base*5.47+.012*bits).r;
    float rib=abs(fract(panel.x*16.+.004*bits)-.5);
    float width=clamp(fwidth(rib),.014,.65);
    float shade=1.-smoothstep(.004,.037+.467*width,rib);
    float rim=1.-smoothstep(.58,1.041,abs(2.*panel.y-1.));
    float screen=smoothstep(.001,.009,panel.z);
    vec3 bamboo=vec3(.612,.169,.021);
    float warm=.831+.179*bits+.142*paper+.074*cos(moment.x*5.+1.37*pos.z);
    vec3 color=mix(tint,tint*vec3(1.073,.953,.788),screen)*warm;
    color=mix(color,bamboo,screen*(.78*shade*(1.-width)+.28*(1.-rim)));
    color*=.689+.377*smoothstep(-1.3,.719,pos.y);
    color+=screen*rim*vec3(.285,.176,.063)*(.934+.082*sin(3.*moment.x+panel.w));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 })
}

function guiFlower(){
 const q=new Quill(817,true)
 function flower(x,y,z,r,angle){
  for(let layer=0;layer<2;layer++)for(let i=0;i<4;i++){
   let a=angle+PI*.5*i+.47*layer
   let w=r*(layer?.666:1)
   q.add(14,10,(u,v)=>{
    let h=(v-.5)*1.464*sin(PI*(u*.866+.09))**.367
    let d=w*(.127+u*(.913-.116*(v-.5)**2))
    return [x+cos(a+h)*d,y+sin(a+h)*d,z+w*(.217*u-.26*sin(u*PI)+.21*layer+.129*(1.-cos(h*3.164)))]
   },layer?coral:dark,{shade:layer?silk:gold})
   let edge=[]
   for(let j=0;j<=11;j++){
    const h=(j/11-.5)*1.464*sin(PI*.956)**.367
    const d=w*(1.04-.116*(j/11-.5)**2)
    edge.push([x+d*cos(a+h),y+d*sin(a+h),z+w*(.24+.21*layer+.129*(1.-cos(h*3.164)))])
   }
   q.line(edge,silk,.023*r,{n:12})
   q.line([[x,y,z],[x+.229*w*cos(a),y+.229*w*sin(a),z+.074*r],[x+.335*w*cos(a),y+.335*w*sin(a),z+.362*r]],gold,.047*r)
   q.oval([x+.335*w*cos(a),y+.335*w*sin(a),z+.355*r],[.061*r,.061*r,.058*r],ivory,{n:7,m:5})
  }
  q.oval([x,y,z+.25*r],[.22*r,.219*r,.19*r],silk,{shade:gold})
 }
 q.pair(()=>{
  q.ribbon([[.141,-.023,-.11,.08],[.712,-.411,-.38,.388],[1.467,-.516,-.454,.271],[1.763,-.436,-.291,.021]],teal,{axis:'y',shade:leaf})
  q.line([[0,0,-.068],[.592,-.337,-.131],[1.119,-.477,-.169],[1.751,-.438,-.262]],silk,.031)
 })
 flower(0,.071,0,1.018,.733)
 flower(.793,-.517,.217,.393,-.037)
 flower(-.814,.671,-.122,.341,.504)
 let g=q.build(),v=g.attributes.color.array
 for(let k=0;k<v.length;k++)v[k]*=v[k]*1.237
 return g
}

// Evaluate transverse movement against true station. A non-uniform
// parameter here would make the driver catch the lantern on the exit.
const spine=curve([
 [28,19],[17,9.55],[5.82,8.74],[-6.66,7.44],[-9.01,6.914],
 [-7.06,7.167],[-4.116,8.83],[6.361,8.781],[9.439,6.167],
 [9.334,6.77],[4.141,9.666],[-2,13.713],[-17.881,26.144],[-34,45.23]
])
function waypoint(t,d){
 let [x,h]=spine((d-7892)/394)
 return t.sample(d,x,h,{},4)
}
export function moonHare(o){
 const {scene,t}=o
 const pose={value:new T.Vector4()}
 const rabbit=mesh(scene,rabbitPaper(),paperLight(o,pose))
 rabbit.name='玉兔灯';rabbit.visible=false;rabbit.material.allowOverride=false
 o.light.cast(rabbit)
 let mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
 const spray=mesh(scene,guiFlower(),mat)
 const branch=t.sample(moonSpray.s,moonSpray.x,moonSpray.h,{},4)
 spray.name='金桂';spray.visible=false
 spray.position.copy(branch)
 const dust=silkFlowers(o,branch)
 return r=>{
  rabbit.visible=dust.visible=spray.visible=false
  if(!r?.me)return
  let a=r.me,s=mod(a.s,t.L),lap=Math.floor(a.s/t.L)
  if(s<7780||s>8368)return
  const bloom=r.cassia?.lap===lap?r.t-r.cassia.t:-1
  const accepted=bloom>=0
  if(s>7817&&s<8052){
   let pulse=1.119+.071*sin(r.t*3.473)
   let grow=smooth(s,7825,7886)*(1-smooth(s,8041,8052))
   if(accepted)grow*=1-smooth(bloom,0,.094)
   spray.visible=grow>.013
   spray.rotation.set(0,-branch.heading+.281*sin(2.12*r.t),.061*sin(r.t*2.),'YXZ')
   spray.position.y=branch.y+.087*sin(r.t*4.3)
   spray.scale.setScalar(pulse*grow)
  }
  if(r.p.fx===false)return
  if(a.route!==4||s<7832||s>8299)return
  const d=r.hare?.lap===lap?r.hare.flight:s+51.4
  dust.visible=true
  dust.material.uniforms.season.value.set(d,r.t,bloom,smooth(d,7892,7941)*(1-smooth(d,8229,8299)))
  if(d<=7892||d>8286)return
  let size=smooth(d,7892,7937)*(1-smooth(d,8206,8286))
  if(size<=.001)return
  const p=waypoint(t,d),l=waypoint(t,d-2),q=waypoint(t,d+2)
  const turn=atan2(q.x-l.x,l.z-q.z)
  const lift=atan2(q.y-l.y,hypot(q.x-l.x,q.z-l.z))
  const rise=smooth(d,7996,8031)*(1-smooth(d,8101,8142))
  const beat=r.t*8.231
  rabbit.visible=true
  rabbit.scale.setScalar(1.614*size)
  rabbit.position.set(p.x,p.y+.212*sin(beat),p.z)
  rabbit.rotation.set(.42*lift+.087*cos(beat)-.091*rise,-turn+.253*sin((d-7954)*.038),.112*cos(beat*.61)+.11*rise,'YXZ')
  pose.value.set(r.t,lift,rise,.337*sin(1.64*r.t)-.412*cos((d-7923)*.044))
 }
}

// Three families share one draw. The near spray marks the playable
// line with gold petals, the long stream follows the lantern, and
// flecks lift away from the flower only after a real collection.
function silkFlowers(o,branch){
 const v=[],uv=[],tint=[],motion=[],axis=[],ix=[],R=rng(68414)
 const pool=[gold,coral,silk,ivory,'#ffcd59','#7bcdb7','#ffe7a2'].map(k=>new T.Color(k))
 for(let i=0;i<1258;i++){
  const mode=i<814?0:i<1024?1:2
  const ratio=R(),a=R()*TAU
  const s=mode===0?7892+394*ratio:mode===1?7982+(moonSpray.s-7982)*ratio:moonSpray.s
  const x=mix(-.819,moonSpray.x,ratio)
  const p=!mode?waypoint(o.t,s):mode===1?o.t.sample(s,x,1.717+1.197*ratio+sin(PI*ratio)*.693,{},4):branch
  let chance=R()
  const size=(.052+.23*chance**2.1)*[1,.843,.94][mode]
  const c=pool[Math.floor(R()*(mode===1?5:7))],l=v.length/3
  for(let j=0;j<4;j++){
   v.push(p.x,p.y,p.z)
   uv.push(j%2?1:-1,j<2?-1:1)
   tint.push(c.r,c.g,c.b)
   motion.push(s,mode,size,a)
   axis.push(p.right,p.sin,chance)
  }
  ix.push(l,l+1,l+2,l+1,l+3,l+2)
 }
 let g=geom(v,ix,uv,tint)
 g.setAttribute('flight',new T.Float32BufferAttribute(motion,4))
 g.setAttribute('across',new T.Float32BufferAttribute(axis,3))
 g.computeBoundingSphere();g.boundingSphere.radius+=38
 let mat=new T.ShaderMaterial({
  side:T.DoubleSide,forceSinglePass:true,depthWrite:false,transparent:true,vertexColors:true,blending:T.AdditiveBlending,
  uniforms:{season:{value:new T.Vector4()}},
  vertexShader:`
   uniform vec4 season;
   attribute vec4 flight;
   attribute vec3 across;
   varying vec2 frag;
   varying vec4 flame;
   void main(){
    float hour=season.y,mode=flight.y,a=flight.w,k=across.z;
    float turn=hour*(3.12+2.26*k)+a;
    float da=season.x-flight.x,t=clamp(da/78.,0.,1.);
    vec3 p=position;
    float wind=.5+.5*sin(turn+a);
    float h=0.,x=0.,len=0.,fade=0.;
    float radius=flight.z;
    if(mode<.5){
     float side=sign(sin(a))*(1.465+.727*cos(a*6.614));
     x=side+(t*5.33+.888)*sin(a*9.)+cos(turn)*t;
     h=sin(a*3.93)+.531*cos(turn)-t*(.76+6.31*k);
     len=2.7*t;
     fade=smoothstep(0.,7.,da)*(1.-smoothstep(31.,76.,da))*season.w;
    }else if(mode<1.5){
     float u=clamp((flight.x-7982.)/64.8,0.,1.);
     x=(.614+.521*u)*cos(turn*.517+a);
     h=.587*sin(turn*.517+a)+.341*cos(a*31.);
     fade=(.462+.372*wind)*smoothstep(0.,.421,u);
     fade*=1.-step(0.,season.z);
    }else{
     float lag=.132*fract(18.19*a+23.43*k);
     t=clamp((season.z-lag)/(.426+.591*k),0.,1.);
     float jump=t*(2.-t);
     float spread=(3.129+10.31*fract(k*18.27+a))*jump;
     float push=sin(a*24.8+19.43*k);
     x=cos(a)*spread-1.847*jump;
     h=(.47+.541*sin(a))*spread+4.31*t-5.91*t*t;
     len=(19.4+25.188*k+13.13*push)*jump;
     fade=.787*smoothstep(.0,.126,t)*(1.-smoothstep(.352,1.,t));
    }
    p+=vec3(x*across.x+len*across.y,h,x*across.y-len*across.x);
    vec4 eye=viewMatrix*vec4(p,1.);
    vec2 q=uv*radius*vec2(1.,.733+.266*sin(1.16*turn));
    eye.xy+=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
    gl_Position=projectionMatrix*eye;
    frag=uv;
    flame=vec4(mix(color*vec3(1.,.611,.258),vec3(.971,.267,.027),.37),(.514+.423*wind)*fade*smoothstep(2.,10.,-eye.z));
   }`,
  fragmentShader:`
   varying vec2 frag;varying vec4 flame;
   void main(){
    vec2 p=abs(frag)-vec2(.273);
    float petal=1.-smoothstep(.049,.144,dot(p,p));
    float rim=exp(-3.46*dot(frag,frag));
    gl_FragColor=vec4(flame.rgb,(.624*petal+.431*rim)*flame.a);
    #include <colorspace_fragment>
   }`
 })
 const dust=mesh(o.scene,g,mat)
 dust.name='月下桂子';dust.renderOrder=3;dust.visible=false
 return dust
}
