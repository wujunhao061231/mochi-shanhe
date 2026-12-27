import * as T from 'three'
import {strokeDrive} from './strokeDrive.js'
import {streamInk} from './atelier/ink/smoke.js'
import {waterPrint,springTide} from './atelier/cobalt/wake.js'
import {CARS,trailing,clamp,damp,mix,rng,smooth,mod} from './data.js'
import {PI,TAU,V,mesh,texture,canvas,color,basic,blobTexture} from './util.js'

// Animated, fading plumes. One material for the car's whole exhaust array.
export function exhaustMaterial(id){
 return new T.ShaderMaterial({
  uniforms:{age:{value:0},ink:{value:color(CARS[id].fx)},heat:{value:1}},
  side:T.DoubleSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,forceSinglePass:true,
  vertexShader:`
    varying vec2 v;
    uniform float age;
    void main(){
      v=uv;
      vec3 p=position;
      float l=uv.y;
      p.xy*=.846+.21*sin(l*25.-age*57.)+.075*cos(l*57.-age*31.);
      p.xy+=vec2(sin(l*17.-age*22.),sin(l*10.+age*30.))*.036*l;
      p.y+=l*.066;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
  fragmentShader:`
    varying vec2 v;
    uniform float age,heat;
    uniform vec3 ink;
    void main(){
      float t=v.y;
      float wave=.36*sin(t*35.-age*81.)+.61*cos(44.*v.x-t*13.+age*7.);
      float sparks=1.-smoothstep(.16,.94,t+wave*t*.28);
      vec3 core=mix(ink*1.32,vec3(1.,.961,.838),1.-smoothstep(.012,.31,t));
      gl_FragColor=vec4(core,sparks*(.46+.21*wave)*heat);
      #include <colorspace_fragment>
    }`
 })
}
// Two broad strokes and their dry tips travel around the fenders.
// The back remains open above the lamps, even on the shortest chassis.
export function guardSurface(id){
 const c=CARS[id],pos=[],ix=[]
 const divisions=72
 for(let layer=0;layer<6;layer++){
  for(let j=0;j<=divisions;j++){
   let n=pos.length/3,u=j/divisions
   pos.push(u,-1,layer,u,1,layer)
   if(j<divisions)ix.push(n,n+1,n+2,n+2,n+1,n+3)
  }
 }
 let shape=new T.BufferGeometry()
 shape.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 shape.setIndex(ix)
 shape.boundingSphere=new T.Sphere(new T.Vector3(0,.64,0),3.814)
 const mat=new T.ShaderMaterial({
  uniforms:{
   time:{value:0},ink:{value:color(c.fx)},life:{value:0},pulse:{value:0},
   span:{value:new T.Vector2(c.width+.343,c.length+.455)}
  },transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   varying vec2 brush;
   varying vec3 stroke;
   uniform float time,pulse;
   uniform vec2 span;
   void main(){
    float u=position.x,v=position.y;
    float side=mod(position.z,2.);
    float layer=floor(position.z*.5);
    float minor=step(.5,layer);
    float inner=step(1.5,layer);
    float a=1.412*time+.418+.843*layer+side*3.14159265;
    float angle=a-u*(2.86-minor*.84)-inner*2.38;
    float nib=pow(max(0.,sin(3.14159265*pow(u,.649))),.688);
    float wander=.074*cos(3.*angle+time*3.7)+.041*sin(7.*angle-time*5.2);
    float forward=cos(angle),across=sin(angle);
    float flank=across*across;
    float depth=.974+.115*u+.041*layer+.039*wander+.082*pulse;
    float rise=.481+.394*flank+.12*layer-.376*inner;
    float h=rise+wander+.253*(u-.5)+.097*cos(a*.83);
    float radius=(.112+.082*flank-.073*minor+.081*pulse)*(1.-.42*inner)*(.063+.957*nib);
    vec2 oval=vec2(across,forward);
    oval*=1.+.173*vec2(forward*forward,flank);
    vec3 p=vec3(oval.x*span.x*(depth+.035*v*nib),h+radius*v,oval.y*span.y*(depth+.02*v*nib));
    brush=vec2(u,v);
    stroke=vec3(layer,nib,flank);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   }
  `,
  fragmentShader:`
   varying vec2 brush;
   varying vec3 stroke;
   uniform float time,life,pulse;
   uniform vec3 ink;
   float hash(float x){return fract(sin(x*13.133)*1137.134);}
   void main(){
    float u=brush.x,v=brush.y+.075*sin(49.*u+2.314*stroke.x)+.049*sin(137.*u);
    float edge=1.-smoothstep(.633,.989,abs(v));
    float strake=floor((v+u*.083)*18.);
    float fade=stroke.y*(.638+.362*stroke.z);
    float sugar=hash(strake+37.*stroke.x);
    float dry=smoothstep(.02,.38,.327+.731*sugar-u*.694);
    float hair=1.-smoothstep(.023,.104,abs(v-.461));
    vec3 dark=mix(vec3(.019,.026,.018),ink*.368,.648);
    vec3 col=mix(dark,ink,clamp(.327+.821*stroke.y-.361*u+.244*sugar,.0,1.));
    col=mix(col,vec3(1.,.812,.379),max(hair*.68,step(1.5,stroke.x)*.79));
    col=mix(col,vec3(1.,.974,.801),(.592+.247*pulse)*(1.-smoothstep(.014,.273,u)));
    float alpha=fade*edge*max(hair*.819,dry)*(.75+.14*pulse)*smoothstep(.01,.214,life);
    gl_FragColor=vec4(col,alpha);
    #include <colorspace_fragment>
   }
  `
 })
 let s=new T.Mesh(shape,mat)
 s.renderOrder=3;s.visible=false
 return s
}

function plume(){
 const g=canvas(144),R=rng(124147)
 let p=g.createImageData(144,144)
 for(let j=0;j<144;j++)for(let i=0;i<144;i++){
  let k=4*(i+144*j),x=i/72-1,y=j/72-1
  let d=x*x+y*y
  let turbulence=.15*Math.sin(x*19+y*6+Math.cos(y*13))+.13*Math.cos(y*25+x*18)+.09*Math.cos(y*9-x*7)
  let a=clamp(1-Math.sqrt(d)+turbulence,.0,1)*smooth(1-d,.002,.649)
  p.data[k]=p.data[k+1]=p.data[k+2]=255
  p.data[k+3]=Math.floor(249*a*(.83+.17*R()))
 }
 g.putImageData(p,0,0)
 return texture(g.canvas,false,1)
}
function particleCloud(scene){
 const max=720,R=rng(72)
 const pos=new Float32Array(max*3),ink=new Float32Array(max*3),dims=new Float32Array(max*3)
 const geom=new T.BufferGeometry()
 for(let [key,a] of [['position',pos],['dye',ink],['style',dims]])geom.setAttribute(key,new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage))
 const smoke=plume()
 let m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  uniforms:{scale:{value:750},stamp:{value:smoke}},
  vertexShader:`attribute vec3 dye;attribute vec3 style;
   uniform float scale;varying vec4 t;varying float mode;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    float dist=max(.5,-p.z);
    gl_PointSize=clamp(style.y*scale/dist,1.,233.);
    gl_Position=projectionMatrix*p;
    t=vec4(dye,style.x*smoothstep(.68,2.75,dist));
    mode=style.z;
   }`,
  fragmentShader:`uniform sampler2D stamp;varying vec4 t;varying float mode;
   void main(){
    vec2 d=gl_PointCoord-.5;
    float a=texture2D(stamp,gl_PointCoord).a;
    if(mode>.5)a=max(a,1.-smoothstep(.055,.39,length(d)));
    gl_FragColor=vec4(t.rgb,a*t.w);
    #include <colorspace_fragment>
   }`
 })
 const cloud=new T.Points(geom,m)
 cloud.frustumCulled=false;cloud.renderOrder=9;scene.add(cloud)
 let pops=[],cache=new Map()
 function push(x,y,z,vx,vy,vz,sec,size,alpha,col,style=0,jitter=.018){
  if(pops.length>=max)pops.shift()
  if(!cache.has(col))cache.set(col,color(col))
  pops.push({x:x+R()*jitter,y:y+R()*jitter,z:z+R()*jitter,vx,vy,vz,sec,size,alpha,c:cache.get(col),style,t:0})
 }
 function step(dt,cam,renderer){
  m.uniforms.scale.value=.524*renderer.domElement.height*cam.projectionMatrix.elements[5]
  let k=0
  for(let i=pops.length-1;i>=0;i--){
   let p=pops[i];p.t+=dt
   if(p.t>=p.sec){pops.splice(i,1);continue}
   let u=clamp(p.t/p.sec)
   p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt
   p.vy-=p.style?10.4*dt:-.055*dt
   let v=k*3
   pos[v]=p.x;pos[v+1]=p.y;pos[v+2]=p.z
   ink[v]=p.c.r;ink[v+1]=p.c.g;ink[v+2]=p.c.b
   dims[v]=p.alpha*(1-u)**1.36;dims[v+1]=p.size*(p.style?1-.56*u:.51+2.16*Math.sqrt(u));dims[v+2]=p.style
   k++
  }
  cloud.visible=!!k
  if(!k)return
  for(let attr of Object.values(geom.attributes))attr.needsUpdate=true
  geom.setDrawRange(0,k)
 }
 return {step,push,clear(){pops.length=0;geom.setDrawRange(0,0);cloud.visible=false},dispose(){smoke.dispose()}}
}
function trailRibbons(scene,capacity,glow,brush=false){
 let N=capacity*6,idx=0,geo=new T.BufferGeometry()
 const pos=new Float32Array(N*3),stats=new Float32Array(N*3),rgb=new Float32Array(N*3)
 for(let [name,a] of [['position',pos],['stats',stats],['dye',rgb]])geo.setAttribute(name,new T.BufferAttribute(a,3).setUsage(T.DynamicDrawUsage))
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,depthTest:true,side:T.DoubleSide,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1,
  blending:glow?T.AdditiveBlending:T.NormalBlending,uniforms:{clock:{value:0}},
  vertexShader:`attribute vec3 stats;attribute vec3 dye;uniform float clock;
   varying float k;varying vec4 c;varying float wet;
   void main(){
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    k=stats.z;wet=stats.x;
    c=vec4(dye,stats.y*max(0.,1.-(clock-stats.x)*${glow?'4.56':brush?'.881':'.243'}));
   }`,
  fragmentShader:`varying vec4 c;varying float k;varying float wet;void main(){
   ${brush?`
    float lane = k + .023*sin(wet*43.) + .035*cos(wet*20.+k*3.);
    float grain = fract(43758.54*sin(floor(61.*lane+sin(wet*163.)*.38)*27.71));
    float fade = 1.-smoothstep(.43+.38*grain,1.,abs(lane));
    float hair = (.65+.35*grain)*smoothstep(.02,.115,grain);
    float gilt = smoothstep(.66,.8,abs(lane)) + .91*(1.-smoothstep(.012,.034,abs(lane+.343)));
    if(abs(lane)>.675&&grain<.71)hair*=.24;
    gl_FragColor=vec4(mix(c.rgb,vec3(1.,.71,.26),clamp(gilt,0.,1.)),c.a*hair*fade);
   `:`gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.26,.98,abs(k))));`}
   #include <colorspace_fragment>
  }`})
 const object=mesh(scene,geo,material);object.renderOrder=1;object.frustumCulled=false;object.visible=false
 let filled=0,changed=false,last=-100
 function strip(from,to,c,time,alpha){
  if(!from||Math.abs(from.s-to.s)>11.85||time-from.t>.079||from.route!==to.route)return
  if(Math.abs(from.y-to.y)>2.31)return
  let ofs=idx*18
  for(let f of [0,2,1,1,2,3]){
   let v=f>1?to:from,sign=f&1?1:-1
   pos[ofs]=v.x+v.wx*sign;pos[ofs+1]=v.y+v.wy*sign;pos[ofs+2]=v.z+v.wz*sign
   rgb[ofs]=c.r;rgb[ofs+1]=c.g;rgb[ofs+2]=c.b
   stats[ofs]=v.t;stats[ofs+1]=alpha;stats[ofs+2]=sign;ofs+=3
  }
  changed=true;idx=(idx+1)%capacity;filled=Math.min(capacity,filled+1);last=time
 }
 function tick(now){
  object.visible=now-last<(glow?.219:brush?1.146:4.2)
  material.uniforms.clock.value=now
  if(!changed)return
  for(let attr of Object.values(geo.attributes))attr.needsUpdate=true
  changed=false;geo.setDrawRange(0,filled*6)
 }
 return {tick,strip,clear(){idx=0;filled=0;changed=false;last=-100;object.visible=false;geo.setDrawRange(0,0)}}
}

export function inkWake(scene,r,renderer,actors){
 const ink=trailRibbons(scene,471,false,true),marks=trailRibbons(scene,1320,false),wash=trailRibbons(scene,387,true),cloud=particleCloud(scene)
 const stroke=strokeDrive(scene,r,cloud)
 const fx=CARS.map(q=>color(q.fx)),rubber=color('#141b20'),dye=color('#061f21'),water=color('#adccc5')
 const furrow=color('#602b17'),stages=[null,color('#e2fcf5'),color('#fa6137')]
 const floss=[color('#cf4432'),color('#ffe49d'),color('#7ad7cf')]
 const t=r.map,soil=t.id===2?'#edd0a6':t.id===3?'#dcf3ff':'#dbe2df',R=rng(255779)
 const rings=r.actors.map(()=>({}))
 const tides=actors.map((v,i)=>v.auto.userData.cobalt?springTide(v.auto,!!i):v.auto.userData.ink?streamInk(v.auto,!!i):null)
 const pigment=tides.some(Boolean)?waterPrint(scene,actors):null
 const contact=V(),jet=V()
 let rear=actors.map(v=>v.wheels.filter(w=>w.position.z>0))
 let last=-1,timer=0
 function update(cam,prefs,events=[]){
  const now=r.t,dt=clamp(now-last,0,.078)
  if(now<last){
   ink.clear();marks.clear();wash.clear();cloud.clear()
   for(let i=0;i<rings.length;i++)rings[i]={}
  }
  last=now
  if(dt>0){
   stroke.open(events,prefs)
   for(let i=0;i<r.actors.length;i++){
    let a=r.actors[i],tr=rings[i]
    const tide=tides[i]
    if(a.out||i&&(a.s-r.me.s>82||a.s-r.me.s<2||prefs.quality===0)){
     if(tide)tide(a,now,dt,false,false)
     continue
    }
    let track=t.sample(a.s,a.x,0,{},a.route)
    let dy=track.y+a.h,boost=trailing(a)
    const drifting=a.drift>.159&&(!a.freeDrive||Math.abs(a.driftAngle)>.055)
    let slip=!track.gap&&a.v>7.5&&a.h<.12&&(drifting||a.tireSlip>.65||a.brake)
    if(tide)tide(a,now,dt,prefs.fx&&!a.scatter,slip)
    let dir=Math.sin(a.yaw),cos=Math.cos(a.yaw)
    for(let k of [-1,1]){
     let wheel=rear[i][k===1?1:0]
     const actor=actors[i]
     let off=wheel.position.x,march=wheel.position.z
     const x=a.x+cos*off-march*dir
     let p=t.sample(a.s-(march*cos+dir*off)/track.scale,x,.043,{},a.route)
     wheel.getWorldPosition(contact)
     p.x=contact.x;p.z=contact.z
     let s=a.s
     let smear={s,x:p.x,y:p.y,z:p.z,t:now,wx:p.right*.194,wy:p.bank*.194,wz:p.sin*.194,route:a.route}
     let wet=track.wash&&a.h<.14&&a.v>6
     if(wet&&prefs.fx){
      // Outer wheel throws higher water, then a broad, low bow wave.
      let w=track.wash*clamp(a.v/61)
      const outer=a.drift*Math.max(0,-Math.sign(a.slipAngle)*k)
      let count=Math.ceil(dt*(i?52:prefs.quality===0?126:268)*w)
      for(let j=0;j<count;j++){
       let v=k*w*(1.3+6.17*R()+outer*3.12)-dir*3.9,length=a.v*dt*j/count
       let size=R()**3*.174+.028
       let hue=R()<.74?'#fffce5':'#ace7e0'
       cloud.push(p.x-p.sin*length,p.y+.077,p.z+p.right*length,p.right*v+1.567*p.sin,(1.13+5.31*R()+outer*3.717)*w,p.sin*v-1.567*p.right,.176+.244*R(),size,.831,hue,1,.023)
      }
      if(w>.13)cloud.push(p.x,p.y+.165,p.z,p.right*k*2.96*w,.672*w,p.sin*k*2.96*w,.226,.724+R()*.476,.49*w,'#eafaf3')
      let bead={s,t:now,x:p.x,y:p.y+.115,z:p.z,wx:p.right*.323,wy:.015,wz:p.sin*.323,route:a.route}
      wash.strip(tr['w'+k],bead,fx[a.id],now,.404*w);tr['w'+k]=bead
     }else tr['w'+k]=null
     let spray=0
     if(prefs.fx&&p.pool&&!wet&&a.v>9&&a.h<.114&&!p.gap){
      let speed=clamp(a.v/79),outer=a.drift*Math.max(0,-Math.sign(a.slipAngle)*k)
      spray=p.pool*speed*clamp(a.normal??1,.081,1.122)
      let power=(.29+.87*spray)*smooth(a.v,9,31)
      let hz=(i?48:prefs.quality===0?82:244)*power*dt
      let samples=Math.floor(hz+R())
      for(let j=0;j<samples;j++){
       let length=(j+R())/samples*a.v*dt,fan=k*(.582+R()*4.33+outer*3.638)*power-dir*4.11
       let vx=p.right*fan+p.sin*a.v*.237,vz=p.sin*fan-p.right*a.v*.237
       let h=.04+R()*.111,vy=(.82+2.627*R()+outer*1.957)*power
       let ttl=clamp((vy+Math.sqrt(vy*vy+20*h))*.088,.064,.291)
       cloud.push(p.x-length*p.sin,p.y+h,p.z+length*p.right,vx,vy,vz,ttl,.024+R()**2*.106,(i?.382:.724)*power,R()>.4?'#e4f4f4':'#d0ded3',1)
      }
      if(R()<dt*(i?21:64)*power)cloud.push(p.x,p.y+.126,p.z,p.right*k*1.71+p.sin*a.v*.222,.61,p.sin*k*1.71-p.right*a.v*.222,.149+.08*R(),.531+.419*R(),(i?.154:.273)*power,'#d6e4e1')
      if(!i&&spray>.213){
       let bead={...smear,wx:p.right*.235,wy:p.bank*.235,wz:p.sin*.235}
       wash.strip(tr['r'+k],bead,water,now,.204*power)
       tr['r'+k]=bead
      }
     }else tr['r'+k]=null
     if(prefs.fx&&a.flour?.live&&a.flour.value>.066&&!a.air&&a.v>5){
      const ink=a.flour.value,rate=smooth(a.v,5.27,48.81)
      const outer=a.drift*Math.max(0,-Math.sign(a.slipAngle)*k),d=rate*Math.sqrt(ink)
      const toss=d*(.57+.77*outer+.419*a.drift)
      const n=Math.floor(dt*toss*(i?48:prefs.quality?183:102)+R())
      for(let j=0;j<n;j++){
       const step=(j+R())/n*a.v*dt
       const side=k*(1.73+4.41*R()+6.41*outer)+a.vx*.18-dir*4.17
       const v=(.128+.254*R())*a.v,dy=p.bank*side+v*Math.sin(p.pitch)
       const h=(.571+2.617*R()+1.118*outer)*d
       cloud.push(p.x-step*p.sin,p.y+.125-step*Math.sin(p.pitch),p.z+step*p.right,p.right*side+v*p.sin,h+dy,p.sin*side-v*p.right,.142+.193*R(),.034+.132*R()**2,i?.446:.746,R()<.231?'#b2dee7':'#f6f7ee',1,.024)
      }
      if(R()<dt*toss*(i?16:61)){
       const side=k*(1.966+R()*4.17)-dir*2.91,v=.164*a.v
       cloud.push(p.x,p.y+.147,p.z,p.right*side+p.sin*v,.676+.866*d+v*Math.sin(p.pitch)+p.bank*side,p.sin*side-p.right*v,.264+.144*R(),.518+R()*.879,(i?.169:.363)*d,'#e0eceb')
      }
      spray=clamp(toss)
     }
     if(prefs.fx&&track.flurry>.007&&!a.air&&a.h<.141&&a.v>5){
      const speed=smooth(a.v,5,58),outer=a.drift*Math.max(0,-Math.sign(a.slipAngle)*k)
      const w=clamp(track.flurry*.841,0,1.4)*speed
      const count=Math.floor(dt*(i?39:prefs.quality?215:87)*w+R())
      for(let n=0;n<count;n++){
       const cut=(n+R())/count*a.v*dt
       const side=k*(1.27+R()*5.92+outer*4.21)-dir*5.82
       let v=(.163+.32*R())*a.v
       const h=(.56+R()*2.383+.814*outer)*w+p.bank*side+Math.sin(p.pitch)*v
       const chunk=R()**2
       cloud.push(p.x-cut*p.sin,p.y+.073-cut*Math.sin(p.pitch),p.z+cut*p.right,p.right*side+v*p.sin,h,p.sin*side-v*p.right,.113+.167*R(),.038+.123*chunk,i?.47:.867,chunk<.16?'#a6c3e2':'#effaff',1,.021)
      }
      if(R()<dt*w*(i?21:88)){
       const u=k*(2.47+R()*3.97)-dir*3.73,v=.21*a.v
       cloud.push(p.x,p.y+.254,p.z,p.right*u+p.sin*v,.887+1.233*w+v*Math.sin(p.pitch)+p.bank*u,p.sin*u-p.right*v,.263+.122*R(),.632+R()*.973,(i?.166:.312)*w,'#e4f1f9')
      }
      spray=clamp(w)
     }
     // Fine grains and two shallow furrows survive on the descent even
     // under a straight, unbraked wheel. Coarser amber sand throws a fan.
     const dune=t.id===2&&!a.route&&a.v>8&&a.h<.18&&mod(s,t.L)>8213&&mod(s,t.L)<9117
     // 收沙后车辙先变浅，外轮笔锋再露出。首个换边与铺路材质共用过渡段。
     const grains=dune?1-smooth(mod(s,t.L),9007,9103):0
     if(grains){
      const c=a.sonar||{},f=c.friction||0,d=grains*clamp(a.v/77),lift=f*(c.ready?1:.22+(c.voice||0)*.39)
      const nib={...smear,wx:p.right*.227,wy:p.bank*.227,wz:p.sin*.227}
      marks.strip(tr['sand'+k],nib,furrow,now,grains*(.304+.198*f))
      tr['sand'+k]=nib
      if(prefs.fx){
       let qty=Math.floor((i?35:prefs.quality?193:89)*dt*d+R())
       for(let j=0;j<qty;j++){
        let dx=k*(1.278+R()*(3.317+3.713*lift))-dir*5.251
        let dh=(.629+R()*1.476+lift*1.362)
        let l=a.v*dt*(j+R())/qty
        let z=p.z+l*p.right,y=p.y+.121-l*Math.sin(p.pitch)
        let x=p.x-l*p.sin,v=(.24+R()*.19)*a.v
        let light=R()<.55
        let tone=light?lift>.32?'#ffdb79':'#efb66d':R()<.5?'#c68c4f':'#d48940'
        cloud.push(x,y,z,p.right*dx+p.sin*v,dh+v*Math.sin(p.pitch)+p.bank*dx,p.sin*dx-p.right*v,.114+R()*.158,.021+.09*R()**2,(i?.49:.83)*d,tone,1,.038)
       }
       if(R()<(i?17:68)*dt*d)cloud.push(p.x,p.y+.236,p.z,p.right*k*3.46+p.sin*a.v*.32,1.946+a.v*.28*Math.sin(p.pitch),p.sin*k*3.46-p.right*a.v*.32,.224+.137*R(),.603+.413*R(),i?.15:.296+.145*lift,'#f6bf7a')
      }
     }else tr['sand'+k]=null
     let sliding=!wet&&!(track.flurry>.012)&&!p.gap&&slip
     if(!i&&sliding&&grains<1&&!spray)stroke.wheel(p,k,dt,prefs,1-grains)
     if(sliding&&tide){
      pigment.paint(tr[k],smear,k,a.drift,a.brake,i)
      tr[k]=smear
     }else if(sliding){
      marks.strip(tr[k],smear,rubber,now,(.38+.45*a.drift)*(1-.386*spray))
      tr[k]=smear
      if(i===0&&prefs.fx&&a.drift>.21){
       let radius=.279+a.drift*.295+.214*a.driftCharge
       let nib={s,t:now,x:p.x,y:p.y+.044,z:p.z,wx:p.right*radius,wy:p.bank*radius,wz:p.sin*radius,route:a.route}
       ink.strip(tr['b'+k],nib,dye,now,.41+.585*a.drift);tr['b'+k]=nib
       if(R()<.71&&prefs.quality>0){
        const move=k*(R()*5+1.078)-dir*2.77
        cloud.push(p.x,p.y+.23,p.z,p.right*move,1.24+R()*3.1,p.sin*move,.25+R()*.42,.061+R()**3*.25,.944,'#0c2327',1)
       }
      }
      let level=i?1:Math.ceil(dt*(prefs.quality===0?49:137))
      for(let j=0;j<level;j++){
       let w=j/level*a.v*dt,tx=p.x-w*p.sin,tz=p.z+w*p.right
       let velocity=k*(R()*3.4+.81)-dir*3.4
       cloud.push(tx,p.y+.128,tz,p.right*velocity,.77+R()*1.46,p.sin*velocity,.284+R()*.39,.82+R()*.51,(i?.28:.538)*(.27+.73*Math.min(1,a.tireSlip+.21))*(1-.667*spray),soil)
       if(!i&&a.driftTier>=2&&R()<.55)cloud.push(tx,p.y+.12,tz,R()*3-1.5,.76+R()*2,.65+R(),.236,.13,1,a.driftTier===3?'#ffdc70':'#94ebfb',1)
      }
     }else tr[k]=tr['b'+k]=null
     let key='f'+k
     let age=!i&&r.weft?.t!==undefined?now-r.weft.t:-1
     if(boost&&!tide&&a.v>21&&prefs.fx){
      // Trace the true outer edge of the turning car. In flight,
      // the ribbon also responds to the full rotation of the chassis.
      let cdata=CARS[a.id]
      let pt=actor.auto.localToWorld(jet.set(.908*cdata.width*k,.68,.89*cdata.length))
      const tier=a.boost?a.surgeTier||1:0
      let tone=tier===1?'#ecfffe':tier===2?'#ff7953':CARS[a.id].fx
      let c={s,x:pt.x,y:pt.y,z:pt.z,t:now,wx:.055*p.right,wy:.067,wz:.055*p.sin,route:a.route}
      wash.strip(tr[key],c,stages[tier]||fx[a.id],now,a.boost?.631:.382);tr[key]=c
      if(!i&&R()<.508)cloud.push(c.x,c.y,c.z,k*2,.544+2*R(),0,.192,.098+R()*.071,.939,tone,1,.095)
     }else tr[key]=null
     if(boost&&age>=0&&age<1.612&&a.hit<.01&&prefs.fx&&a.v>19){
      const pt=actor.auto.localToWorld(jet.set(.796*CARS[a.id].width*k,.68,.82*CARS[a.id].length))
      for(let j=0;j<3;j++){
       let phase=age*15+j*2.0944,envelope=smooth(age,0,.21)*(1-smooth(age,1.236,1.612))
       let across=(.186+.132*Math.sin(phase))*k*envelope
       let v={s,t:now,x:pt.x+p.right*across,y:pt.y+.182*Math.cos(phase)*envelope,z:pt.z+p.sin*across,wx:.022*p.right,wy:j?.046:.082,wz:.022*p.sin,route:a.route}
       let id='silk'+k+j
       wash.strip(tr[id],v,floss[j],now,envelope*(j?.67:.94));tr[id]=v
      }
     }else if(!i)tr['silk'+k+0]=tr['silk'+k+1]=tr['silk'+k+2]=null
    }
    if(i)continue
    let burst=(k,num,hue,up=1)=>{
     let m=t.sample(a.s,a.x+k*1.028,.457+a.h,{},a.route)
     for(let j=0;j<num;j++){
      let v=R()*8-4,u=R()*12-4
      cloud.push(m.x,m.y,m.z,v,(R()*5-.8)*up,u,.29+R()*.35,.047+.18*R(),1,hue,1,.097)
     }
    }
    for(const e of events){
     if(e.type==='takeoff'&&prefs.fx)for(let k of [-1,1])burst(k,24,e.val===6?'#edaa63':'#ffedba',1.15)
     if(e.type==='precision'&&prefs.fx)for(let k of [-1,1])burst(k,21,'#ffeab9',1.46)
     // 护栏墨迹已由 contest/impacts 绘制，不再叠第二组橙色火花。
     if(e.type==='hit'&&!e.rail)burst(e.val,Math.ceil(26*(e.force??1)),'#ffbc59')
     if(e.type==='resonate'||e.type==='skill'||e.type==='blast'||e.type==='art'||e.type==='guard')for(let k of [-1,1])burst(k,15,CARS[a.id].fx,1.33)
     if(['letter','mend','apex','survive'].includes(e.type))for(let k of [-1,1]){burst(k,17,'#ffcf62',1.91);burst(k,14,'#10212a',1.23)}
     if(e.type==='seal')for(let k of [-1,1])burst(k,5,'#ffd381',.7)
     if(e.type==='land')for(let j=0;j<5+14*(e.hard||.8);j++)cloud.push(track.x+R()*2-1,dy+.181,track.z,R()*14-7,R()*3,R()*13-6,.46,1.046,.674,soil)
    }
   }
  }
  if(dt>0)stroke.finish(dt,prefs)
  pigment?.tick(now)
  ink.tick(now);marks.tick(now);wash.tick(now);cloud.step(dt,cam,renderer)
 }
 return {update,dispose:cloud.dispose}
}
