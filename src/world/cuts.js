import * as T from 'three'
import {PI,TAU,canvas,texture,mesh,surface,basic,color,geom} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {arrowPrint} from './arrowPrint.js'
import {sluiceMark} from '../journeys/print.js'
import {twinCarp} from '../journeys/carpPrint.js'
import {twinPrint} from '../journeys/wingPrint.js'
import {flightInlay} from './craneLift.js'
import {flyingCircle} from '../inscriptions.js'

const gold='#f3c370',silk='#fff6cf',coral='#e04b26',jade='#287869',dark='#20252b'
function drawArbor(mode,id,p){
 const g=canvas(640,1024),R=rng(122126+id*914)
 const landing=mode==='land',plunge=mode==='drop',rise=mode==='soar'
 const tint=id===6&&landing?'#287565':id===6&&!plunge?'#305e53':landing?'#329589':plunge?'#b53721':rise?id===7?'#774684':'#196061':'#c26a29'
 g.translate(320,0)
 const path=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))}
 const line=(d,c,w)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke(new Path2D(d))}
 const fade=g.createLinearGradient(0,0,0,1024)
 if(landing){
  fade.addColorStop(0,tint+'00');fade.addColorStop(.84,tint+'8b');fade.addColorStop(1,tint+'99')
 }else{
  fade.addColorStop(0,tint+'c8');fade.addColorStop(.34,tint+'83');fade.addColorStop(1,tint+'00')
 }
 g.fillStyle=fade;g.fillRect(-320,0,640,1024)
 g.save()
 const y=landing?624:289
 g.translate(0,y)
 if(id===6&&!plunge){
  g.scale(1,1.69)
  flyingCircle(g,0,0,148,.086,landing?silk:gold,402+id,.368)
  flyingCircle(g,5,-3,121,.034,gold,111,.44)
  if(!landing){
   g.beginPath();g.arc(0,-109,56,0,TAU);g.fillStyle='#cc431d';g.fill()
  }
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   path('M0 -157L26 -77 33 53 0 64Z',k<0?silk:gold)
   path('M0 -129L9 -68 17 44 0 55Z',k<0?gold:silk)
   path('M0 48C53 49 66 74 107 35Q112 71 60 81C35 85 22 66 0 69Z',silk)
   path('M0 62L8 64L10 116 20 129L0 139Z',gold)
   for(let j=0;j<4;j++){
    let y=j*22-53
    path('M0 '+y+'l9 10-9 10-2-10Z','#23544e')
   }
   g.restore()
  }
 }else if(landing){
  g.scale(1,1.82)
  flyingCircle(g,0,0,191,.121,silk,104,.121)
  flyingCircle(g,0,0,149,.054,gold,401,.21)
  for(let j=0;j<8;j++){
   g.rotate(PI/4)
   path('M0 14Q-43 44-16 91L0 125 16 91Q43 44 0 14Q-17 64 0 93Q17 64 0 14',silk)
  }
  g.beginPath();g.arc(0,0,31,0,TAU);g.fillStyle=gold;g.fill()
 }else{
  // Wings lean toward the opening. Descending strokes contract inward,
  // ascending strokes flare outward from the ochre disc at the lip.
  g.scale(1,1.51)
  g.beginPath();g.arc(0,-38,69,0,TAU);g.fillStyle=plunge?'#641916':'#c83423';g.fill()
  flyingCircle(g,0,-38,83,.132,gold,82,.169)
  g.lineCap='round';g.lineJoin='round'
  for(let dir of [-1,1]){
   g.save();g.scale(dir,1)
   if(!plunge){
    path('M0 -85C31 -31 42 9 87 14C128 17 166 -86 287 -101C207 -62 216 -19 152 36Q129 52 91 54Q43 52 8 6L0 84Z',dark+'c4')
    path('M0 -111C26 -55 30 -3 83 -2C141 2 179 -105 298 -126C221 -83 212 -40 167 -5Q120 34 79 33Q48 36 13 -8L0 57Z',silk)
    for(let j=0;j<5;j++){
     g.save();g.translate(-15*j,26*j);g.scale(1-j*.05,1-j*.082)
     path('M93 41Q181 32 218 -38Q221 32 99 55L63 39Z',j%2?gold:silk)
     g.restore()
    }
   }else{
    for(let j=0;j<3;j++){
     g.save();g.translate(0,91*j-76);g.scale(1-.168*j,1)
     path('M0 0C43 36 92 27 147 -17Q230 -57 276 -32C177 -33 118 78 0 52Z',j===1?gold:silk)
     g.restore()
    }
   }
   g.restore()
  }
  if(rise)path('M0 -169Q-12 -57-28 -25Q-12 -34 0 -54Q12 -34 28 -25Q12 -59 0 -169Z',gold)
 }
 g.restore()
 for(let side of [-1,1]){
  g.save();g.scale(side,1)
  for(let i=0;i<4;i++){
   let x=254+i*15
   let fray=g.createLinearGradient(0,0,0,1024)
   fray.addColorStop(0,landing?silk+'00':silk)
   fray.addColorStop(.62,i%2?gold:silk)
   fray.addColorStop(1,landing?gold:gold+'00')
   line('M'+x+' 0L'+x+' 1024',fray,i===0?14:3)
  }
  if(!landing)for(let j=0;j<3;j++){
   g.save();g.translate(0,535+j*177);g.scale(1-j*.098,.874)
   path('M0 0C82 40 136 88 222 133C162 133 110 121 0 81Z',j%2?gold+'d0':silk+'ea')
   path('M0 12Q138 94 188 117Q131 94 0 38Z',tint+'ba')
   g.restore()
  }
  g.restore()
 }
 // Loss of pigment along the paper fibres softens the otherwise hard edge.
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<5921;i++){
  let x=R()*640-320,y=R()*1024
  g.globalAlpha=R()*.37;g.fillRect(x,y,R()*3,1+R()**5*37)
 }
 g.globalCompositeOperation='source-over';g.globalAlpha=1
 let h=landing?1014:6
 for(let d of [0,19,36]){
  g.fillStyle=d===19?gold:silk;g.fillRect(-320,h+(landing?-d:d),640,d===19?9:6)
 }
 return texture(g.canvas,false,8)
}
function pavement(scene,t,w,P,mode,mats){
 let landing=mode==='land'
 if(t.id===11&&w.soar&&landing)return
 const kiln=t.id===10&&w.soar,carp=t.id===10&&w.route===4
 const arrow=t.id===3&&w.route===2,yun=t.id===0&&!w.route,tag=carp?'carp'+mode:kiln?'hong'+mode:arrow?'arrow'+mode:yun?'crane'+mode:mode
 let m=mats[tag]||(mats[tag]=basic(0xffffff,{map:t.id===11?sluiceMark(w,landing):carp?twinCarp(landing):kiln?twinPrint(landing):arrow?arrowPrint(landing):yun?flightInlay(landing):drawArbor(mode,t.id,P),transparent:true,depthWrite:false,
  polygonOffset:true,polygonOffsetFactor:-1.35,polygonOffsetUnits:-1,side:T.DoubleSide}))
 let start=landing?w.e:w.s-(carp?77.21:Math.min(w.run-1,t.id===11&&w.soar?48:kiln?51:32))/w.scale
 let end=landing?w.e+(carp?56:kiln?37:21)/w.scale:w.s
 let mark=surface(scene,m,6,Math.max(6,Math.ceil((end-start)*1.34)),(u,v)=>{
  let s=mix(start,end,v),p=t.sample(s,0,0,{},w.route)
  let offset=mix(-p.left+.117,p.rightEdge-.117,u)
  return [p.x+p.right*offset,p.y+.043+offset*p.bank,p.z+p.sin*offset]
 })
 mark.renderOrder=1
}
// Long lines from the same s/x samples used by the car. No flat plane over
// a gap. Only two streams outside the rail and a few individual leaf tips.
function stream(scene,t,w,P,clock){
 const v=[],ix=[],uv=[],rgb=[],phase=[]
 const R=rng(t.id*97141+w.route*317),rise=w.soar,fall=w.drop
 const he=t.id===0&&w.route===0,arrow=t.id===3&&w.route===2
 const steps=he?91:52
 const lanes=rise?6:fall?3:4
 const left=w.s-(rise?31:23)/w.scale,right=w.e+(rise?51:32)/w.scale
 const pigments=t.id===10&&fall?['#f7fae9','#69d9fd','#edc26f']:arrow?['#ffebc3','#a4ebec','#ef442d','#ffe0a4']:t.id===6&&!fall?['#fff1b7','#439b93','#e97937','#ebeeca']:rise?(t.id===2?['#ffde8d','#ae2e16','#058a81','#f8814c','#f3bc6b','#ffefd9']:['#ffe3a2',t.id===7?'#8e578a':'#319192',silk,'#fff9e5',P.rim,'#fffadb']):fall?[silk,'#c23920',gold]:['#fff5b6',P.wood,'#d99334','#fcf4da']
 for(let side of [-1,1]){
  for(let j=0;j<lanes;j++){
   const co=color(pigments[j]),start=R()*TAU
   for(let i=0;i<=steps;i++){
    let u=i/steps,s=mix(left,right,u),q=t.sample(s,0,0,{},w.route)
    let x0=side<0?q.left:q.rightEdge
    const center=clamp((s-w.s)*w.scale/w.space)
    let arch=Math.sin(smooth(center)*PI)
    let high=he?5.67:rise?8.36:fall?2.86:t.id===6?1.667:3.54
    let reach=Math.sin(PI*u)**.67,wave=Math.cos(u*TAU*1.75+j*.573)
    let width=(t.id===6?.589:1)*(j%3===2?.36:j%3===1?.154:.058)*reach
    let bow=1.11+reach*(j*.61+.641+wave)+arch*(1.58+.13*j)
    let lift=(rise?.963:.785)+reach*(.684*wave+.427*j)+arch*high
    if(arrow){
     const release=Math.sin(PI*center)
     width*=j===2?.561:1.24
     lift=.71+.386*j+.433*wave*reach+release*(j===1?-1.97:2.23+j*.54)
     bow=1.469+reach*(.741+.39*j+.537*wave)+release*(1.39+j*.793)
     width*=smooth(u,.073,.237)*(1-smooth(u,.717,.912))
    }
    if(he){
     // Half of the brush rises, the other half curls down underneath the
     // deck. Keep a window for the crane formation and the far landing.
     const loop=Math.sin(PI*center)
     bow=1.31+reach*(.51*j+.876*wave)+arch*(4.92+1.27*j)
     width*=j<3?.82:1.45
     lift=.972+reach*(.438*wave+.218*j)+loop*(j<3?5.37+.349*j:-3.465-1.646*j)
     if(j>2&&loop<.284)width*=smooth(loop,.144,.284)
    }
    let h=q.y+q.bank*side*x0+lift
    for(let a of [-1,1]){
     let x=side*(x0+bow+a*width*Math.sin(u*12.149+j)),i0=v.length/3
     v.push(q.x+q.right*x,h+a*width,q.z+q.sin*x)
     rgb.push(co.r,co.g,co.b);uv.push(u,a);phase.push(start,reach,j)
     if(i<steps&&a<0)ix.push(i0,i0+1,i0+2,i0+1,i0+2,i0+3)
    }
   }
  }
 }
 const shape=geom(v,ix,uv,rgb);shape.setAttribute('seed',new T.Float32BufferAttribute(phase,3))
 const mat=new T.ShaderMaterial({
  side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,vertexColors:true,
  uniforms:{clock,lit:{value:he?.782:rise?1:.81},tint:{value:color(P.fog)}},
  vertexShader:`
   uniform float clock;
   attribute vec3 seed;
   varying vec3 dye;
   varying vec2 knot;
   varying float lightness;
   varying float distanceToEye;
   void main(){
    vec3 p=position;
    float phase=seed.x+15.78*uv.x-3.71*clock;
    p.x+=.351*seed.y*cos(phase);
    p.z+=.346*seed.y*sin(phase*.775);
    p.y+=seed.y*(.751*sin(phase)+.428*cos(phase*1.81));
    dye=color;
    knot=uv;
    lightness=seed.y;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    distanceToEye=-mv.z;
    gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`
   uniform float clock,lit;
   uniform vec3 tint;
   varying vec3 dye;
   varying vec2 knot;
   varying float lightness;
   varying float distanceToEye;
   void main(){
    float t=knot.x,grit=.783+.164*cos(16.*knot.y+3.*sin(7.*t));
    float shine=pow(.5+.5*cos(27.4*t-10.37*clock),7.);
    vec3 col=dye*grit+.36*shine*vec3(1.,.734,.29);
    float f=smoothstep(50.,245.,distanceToEye);
    float edge=1.-smoothstep(.414,.966,abs(knot.y));
    float wisp=.66+.34*smoothstep(.16,.31,.43*cos(113.*t+35.*knot.y-clock*5.)+.41*sin(51.*t-3.*clock+18.*knot.y)+.4);
    gl_FragColor=vec4(mix(col,tint,f),lit*lightness*(.88+.12*shine)*(1.-f)*(.166+.834*edge*wisp));
    #include <colorspace_fragment>
   }`
 })
 const ribbon=mesh(scene,shape,mat)
 ribbon.renderOrder=2
}
function wetDeck(scene,t,w,P,clock){
 let mat=new T.ShaderMaterial({
  defines:{HULL:t.id===10?1:0},
  side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true,
  uniforms:{clock,sea:{value:color(P.water)},haze:{value:color(P.fog)}},
  vertexShader:`
   varying vec2 at;
   varying vec3 point;
   void main(){
    at=uv;point=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 at;
   varying vec3 point;
   uniform float clock;
   uniform vec3 sea,haze;
   void main(){
    float d=abs(2.*at.x-1.);
    float tint=smoothstep(.047,.276,at.y)*(1.-smoothstep(.612,.889,at.y));
    vec3 viewDir=normalize(cameraPosition-point);
    float reflection=pow(1.-clamp(viewDir.y,.0,1.),2.);
    float x=at.x*19.,z=at.y*214.;
    float wave=sin(z*5.346+sin(2.71*x+.91*clock)+1.273*clock);
    wave+=.686*sin(3.54*z+.516*x+2.7*clock+.684*cos(6.4*x));
    float edge=smoothstep(.838,.988,d);
    float froth=smoothstep(.91,1.65,wave);
    float ripple=.049*wave+froth*.261;
    vec3 colour=mix(sea,haze,reflection*.678)+ripple*vec3(.66,.71,.57);
    colour=mix(colour,vec3(.922,.795,.371),edge*.42);
    float dist=length(point-cameraPosition);
    gl_FragColor=vec4(colour,(.465+.245*reflection+froth*.118)*tint*(1.-smoothstep(89.,227.,dist)));
    #if HULL==1
     gl_FragColor.a*=.167+.28*froth+edge*.512;
    #endif
    #include <colorspace_fragment>
   }`
 })
 const water=surface(scene,mat,9,Math.ceil((w.post-w.pre)/1.135),(u,v)=>{
  const s=mix(w.pre,w.post,v),p=t.sample(s,0,0,{},w.route),x=mix(-p.left,p.rightEdge,u)
  return [p.x+p.right*x,p.y+.062+x*p.bank,p.z+p.sin*x]
 })
 water.renderOrder=1
}
export function crossings(scene,t,P,clock){
 let mats={}
 for(let w of t.spans){
  if(w.wet){if(t.id!==0)wetDeck(scene,t,w,P,clock);continue}
  pavement(scene,t,w,P,w.kind,mats)
  pavement(scene,t,w,P,'land',mats)
  if((t.id!==7||!w.soar)&&(t.id!==2||w.route)&&(t.id!==10||!w.soar))stream(scene,t,w,P,clock)
 }
}
