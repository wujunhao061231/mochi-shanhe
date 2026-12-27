import * as T from 'three'
import {rng,mix,smooth,clamp} from '../data.js'
import {PI,TAU,basic,surface,imgs,texture} from '../util.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {local} from '../portals.js'
import {poolSpring as pool} from './shuStone.js'
import {orient} from './shuVillage.js'
import {beam,chain,relief,jewel} from './toolkit.js'
import {piece} from './fabrication.js'

const {sin,cos,abs,pow,max,min}=Math
const forest=['#20523e','#306147','#385d40','#638342','#708b4d','#819851','#96ad60']
const dark='#263d29',green='#547946',olive='#929247',earth='#524838',moss='#68734c',grey='#768672',frost='#b2b691',straw='#c19b5f'
const bronze='#6d472c',rope='#b8995e',fir='#644320',shoot='#d6ad71',rust='#97401d',deep='#3a281b'
const both=[-1,1]
const xyz=p=>[p.x,p.y,p.z]

function grove(b,i){
 // Paint the outer whorl and its neighbours with the same leaf sheet as
 // the close plants. Two tapered strokes suffice for a distant stalk.
 const R=rng(5438451+991*i)
 for(let j=0;j<9;j++){
  let x=R()*3.476,z=(R()-.5)*7.388,H=11.487+9.744*R(),yaw=R()*TAU
  let lean=(i===0?-2.468:2.418)+R()*2.881,wind=R()*5-2
  let at=u=>[x+lean*u*u,H*u,z+wind*u*u]
  let c=forest[Math.floor(R()*4)]
  for(let k of [0,.5]){
   let p=at(k),q=at(k+.5)
   if(k===0)p[1]-=5.648
   beam(b,p,q,.167*(1-.721*k),c,.108*(1-k),3)
  }
  for(let k=0;k<7;k++){
   let q=at(.513+.081*k),a=yaw+k*2.399
   let dx=cos(a),dz=sin(a),f=3.231+2.561*R(),h=1.178+1.097*R()
   let Y=R()*1.782-.712
   function blade(u,v){
    return [q[0]+f*u*dx-v*dz,q[1]+Y*u+v*h,q[2]+f*u*dz+v*dx]
   }
   let shade=k>4?forest[3+Math.floor(R()*4)]:forest[1+Math.floor(R()*4)]
   b.quad(blade(0,-1),blade(0,1),blade(1,1),blade(1,-1),shade,.699+.317*R(),21)
  }
 }
}
function sheath(b){
 const R=rng(733533)
 for(let j=0;j<8;j++){
  let x=1.074*R(),z=(R()-.5)*3.78,h=.39+.966*R(),r=.156+.106*R()
  b.pole(x,z,-.54,h+.495,r,shoot,r*.173,6)
  for(let k=0;k<5;k++){
   let y=k*.167*h,t=r*(1-.143*k),a=j+k*2.396
   b.pole(x,z,y,h*.211,t,k%2?bronze:olive,t*.847,6)
   const p=(u,w)=>[x+sin(a)*u*t+cos(a)*t*.7*w,y+(u-.773)*.522*h,z+cos(a)*u*t-sin(a)*t*.69*w]
   b.quad(p(.764,-1),p(.764,1),p(1.511,.076),p(1.511,-.076),k>2?green:shoot)
  }
 }
}
export function groveModels(make,id){
 if(id!==6)return
 for(let i=0;i<2;i++)make('bambooInkHill'+i,b=>grove(b,i))
 make('springShoot',sheath)
}

function greenBend(o){
 const {terrain,t,model,at,clear}=o,R=rng(660876)
 for(let i=0;i<3;i++)model['bambooInk'+i].reach=139
 model.bambooInkSmall.reach=99
 model.bambooInkHill0.reach=202;model.bambooInkHill1.reach=202
 model.springShoot.reach=93
 // Clearings fan out at the pool and at the two overlooks. Change the
 // angle of a cluster, not each culm, to leave occasional shafts of sun.
 const stands=[
  [8424,8462,1,.953],[8478,8526,1,1.155],[8566,8599,1,1.113],[8611,8663,1,.914],
  [8454,8508,-1,1.113],[8523,8572,-1,1.153],[8628,8688,-1,.947],
  [8726,8784,-1,.974],[8832,8879,-1,1.16],
  [8837,8897,1,1.198],[8946,8988,1,1.097],[9046,9113,1,.953],
  [8936,8998,-1,1.164],[9015,9041,-1,.959],[9082,9107,-1,.935]
 ]
 const rock=(s,x,d,r,thick)=>{
  let p=t.sample(s,x),g=terrain.at(p.x,p.z),a=R()*TAU,w=.671+1.174*R()
  if(!clear.rim(p,w*2.296+.127))return
  at('jianCliff4',{...p,y:g-2.292},a,r*w,d+2.292,thick*w)
 }
 for(let [a,z,k,m] of stands){
  let step=(z-a)/Math.max(3,Math.round((z-a)/6.638))
  for(let s=a;s<z;s+=step){
   let g=t.sample(s),w=edge(g,k),yaw=-g.heading+(k<0?PI:0)
   let l=(s-a)*.11661,sun=R()<.374
   const plant=(v,b,c,wide,H,turn=0,reserve=false)=>{
    let q=t.sample(v,k*(w+b)),y=terrain.at(q.x,q.z)
    if(y<g.y-17.58&&b<12||!clear.rim(q,1.307*wide+.233))return
    if(s>8635&&s<8862&&y<=pool.y+.198&&k>0)return
    at(c,{...q,y:y-.083},yaw+turn,wide,H,wide)
    if(reserve)o.reserved.push({...q,radius:Math.min(6.399,3.457*wide)})
   }
   let gap=4.998+2.661*R()+1.155*sin(l+a*.117)
   let scale=m*(.786+.323*R())
   let kind=R()<.461?2:R()<.772?1:0
   let height=(kind===2?1.087:.893)+R()*.261
   plant(s+.189*step*sin(l+2),gap,'bambooInk'+kind,scale,max(kind?1.13:.78,scale*height),1.196*(R()-.538),true)
   if(sun)plant(s+step*.421,gap+3.583,'bambooInk0',.927*m,m*(.862+R()*.287),1.82*R()-.702)
   if(R()<.516)plant(s+step*.291,2.047+R()*1.919,'bambooInkSmall',.688,.634+.526*R(),1.598*R()-.845)
   if(R()<.497)plant(s+step*.77,2.238+R()*2.003,'springShoot',.718,.619+.77*R(),.683*R()-.428)
   if(R()<.724)rock(s+step*.317,k*(w+3.348+R()*2.953),1.261*R()+.416,.873,1.117)
   if(sin(l*1.311+a*.614)>.762||R()<.141)continue
   let r=m*(.816+.331*R())
   plant(s+R()*2.215,9.214+R()*4.182,'bambooInkHill'+(R()<.664?0:1),r,m*(1.189+.261*R()),R()*.73-.445,true)
   if(sun&&R()>.36)plant(s+R()*5.283,17.618+R()*5.317,'bambooInkHill1',m*1.247,m*(1.256+R()*.722),.74*R()-.392)
  }
 }
}

function poolPoint(o,s,x,h=0){
 let q=o.t.sample(s,x)
 q.y=pool.y+h
 return q
}
function springWater(o){
 const {t,at,terrain}=o,R=rng(871981)
 let jade=basic('#fff',{map:o.model.jianCliff2.mat.map,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1})
 jade.onBeforeCompile=sh=>{
  sh.uniforms.tide=o.raceClock
  sh.fragmentShader='uniform float tide;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   float q=length(p);
   float ripple=sin(tide*1.817+p.y*41.+p.x*11.)*.413+cos(p.y*121.+p.x*12.-tide*2.87)*.366;
   vec2 u=p*vec2(.77,2.13);
   float wash=texture2D(map,u*1.76+vec2(.016*tide,.056*tide)).r;
   float ink=texture2D(map,.617*u+.011*ripple).g;
   float rings=length((p-vec2(-.426,.431))*vec2(.361,1.43));
   float wake=cos(156.*rings+wash*1.917-tide*6.201)*exp2(-9.2*rings);
   float sky=clamp(.443+wash*.247-.372*ink+ripple*.158+.353*wake,0.,1.);
   float wall=smoothstep(.07,.321,p.x-.12*ripple+.208*wash-.274*ink);
   float green=smoothstep(.761,.969,q+.111*wash-.04*ripple);
   float fringe=smoothstep(.611,1.166,q+.314*wash+.04*ripple);
   float gold=smoothstep(.737,1.263,sky+.321*wash+fringe*.173);
   diffuseColor.rgb=mix(vec3(.016,.119,.11),vec3(.189,.466,.368),sky);
   diffuseColor.rgb*=1.-fringe*.312-.263*wall-.168*green;
   diffuseColor.rgb+=vec3(.588,.73,.582)*(1.-smoothstep(.024,.081,rings+.024*ripple));
   diffuseColor.rgb+=vec3(.677,.631,.512)*gold;
  `)
 }
 jade.customProgramCacheKey=()=>'greenSpring'
 const bank=(a,r,h)=>{
  let s=pool.s+sin(a)*r*pool.length,p=t.sample(s)
  return poolPoint(o,s,p.rightEdge+pool.offset+cos(a)*r*pool.width,h)
 }
 surface(o.scene,jade,15,97,(u,v)=>xyz(bank(v*TAU,u*1.067,.017*u*u*cos(TAU*8*v))),false,(u,v)=>[u*cos(v*TAU),u*sin(v*TAU)])
 for(let i=0;i<86;i++){
  let a=i*TAU/86
  if(cos(a)<-.816||R()<.141||abs(sin(a)*pool.length+pool.s-8789)<5.436)continue
  let u=.953+R()*.222,p=bank(a,u,.1)
  let y=terrain.at(p.x,p.z),h=.39+R()*(cos(a)>.143?5.681:2.06),w=1.13+R()*2.017
  if(!o.clear.rim(p,w*1.783))continue
  at('jianCliff4',{...p,y:min(y-w-2.15,pool.y-5.64)},a+R(),w,h+max(w+2.15,y-pool.y+5.64),w*.857)
  if(i%2===0&&y>pool.y-.13){
   let scale=1.117+R()*.894
   at(R()<.733?'bambooInkHill0':'bambooInk1',{...p,y:y-.173},-p.heading+R()-.5,scale,scale,scale)
  }
 }
}
export function groveGarden(o){
 greenBend(o)
 springWater(o)
 bambooFlume(o)
 springBank(o)
}

// Curved bamboo staves carry water out of the rock. When the bottom
// stave ends, the stream continues on a tangent and falls into the pool.
function bambooFlume(o){
 const {t,terrain}=o,R=rng(77278)
 const s=8789,x=27.78,p=orient(poolPoint(o,s,x),0,1)
 const V=(b,y,z)=>xyz(local(p,b,y,z))
 let h0=8.76,L=36.535
 const axis=u=>h0+(1-u)*6.149
 const P=(u,b,h)=>V(b,axis(u)+h,(u-1)*L)
 const segments=6
 piece(o,'aqueduct',b=>{
  for(let k=0;k<=segments;k++){
   let u=k/segments,v=(k+1)/segments
   let end=k===segments
   // Three large culms are lashed to a transverse saddle. Short nodes
   // remain exposed between the rope bindings.
   for(let j=-3;j<=3;j++){
    let a=j*.516,up=.083*j*j-.581
    if(!end){
     beam(b,P(u,a,up),P(v,a,up),.319,abs(j)===3?green:j%2?olive:bronze,.328,9,skin.wood)
     for(let l=0;l<5;l++){
      let U=mix(u,v,l/5)
      beam(b,P(U,a,up),P(U+.00179,a,up),.356,abs(j)===3?dark:straw,.355,9)
     }
    }
    if(end){
     beam(b,P(u-.00284,a,up),P(u+.0012,a,up),.337,straw,.331,9)
     beam(b,P(u,a,up),P(u+.00138,a,up),.267,deep,.267,9)
    }
   }
   if(end)continue
   let U=u+.0739
   beam(b,P(U,-2.826,-1.24),P(U,2.826,-1.24),.349,bronze,.382,7,skin.wood)
   for(let h of [-1.17,-1.041,-.914])beam(b,P(U,-1.983,h),P(U,1.983,h),.102,rope)
   for(let sign of both){
    let r=2.014*sign,foot=P(U,r*1.356,0),base=terrain.at(foot[0],foot[2])-3.71
    let head=P(U,r,.61)
    foot[1]=min(base,head[1]-8.19)
    beam(b,foot,head,.284,green,.211,7,skin.wood)
    let at=(t)=>foot.map((a,i)=>mix(a,head[i],t))
    for(let k=1;k<=10;k++)beam(b,at(k*.091),at(k*.091+.0053),.302-.071*k*.091,olive,.31-.071*k*.091,7)
    for(let dy of [-1.543,-1.371,-1.202])beam(b,P(U,r,dy),P(U,r,dy+.163),.307,rope,.302,7)
    beam(b,P(U,-r,-1.386),P(U,r*1.139,-6.161),.179,bronze,.184,6,skin.wood)
    if(k<segments-1)beam(b,P(U,r*1.087,-5.912),P(U+1/segments,r,-1.212),.166,bronze,.147,6)
   }
  }
 })
 const jade=basic('#fff',{map:o.model.jianCliff2.mat.map,side:T.DoubleSide})
 jade.onBeforeCompile=sh=>{
  sh.uniforms.feed=o.raceClock
  sh.fragmentShader='uniform float feed;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   float w=texture2D(map,vec2(vMapUv.x,vMapUv.y*3.82-feed*.49)).r;
   float curl=sin(168.*vMapUv.y-24.*feed+3.*w);
   diffuseColor.rgb=mix(vec3(.061,.243,.226),vec3(.792,.944,.848),w*.81+.267*curl);
  `)
 }
 jade.customProgramCacheKey=()=>'bambooLode'
 surface(o.scene,jade,6,64,(u,v)=>P(v,(u-.5)*2.584,.028+.029*sin(v*118+u*2.53)))
 const speed=4.528,down=6.149/L*speed
 const hit=(Math.sqrt(down*down+2*9.81*h0)-down)/9.81
 const span=(u,v)=>{
  let t=hit*v
  let h=h0+.017-down*t-4.905*t*t
  let a=TAU*u
  let streamWidth=1.316-.516*v+.124*cos(a*7)*v
  let d=sin(a)*(.157+v*.286)
  let vz=down+9.81*t,l=Math.hypot(vz,speed)
  return V(cos(a)*streamWidth,h+d*speed/l,speed*t+d*vz/l)
 }
 const clear=basic('#fff',{map:jade.map,side:T.DoubleSide,transparent:true,depthWrite:false})
 clear.onBeforeCompile=sh=>{
  sh.uniforms.feed=o.raceClock
  sh.fragmentShader='uniform float feed;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   float x=vMapUv.x,y=vMapUv.y,z=y*1.26-feed;
   vec2 a=vec2(1.71*x+.019*sin(3.*z),.61*z);
   float sheet=texture2D(map,1.-abs(fract(a*.5)*2.-1.)).g;
   vec2 b=a*vec2(6.17,.87)+vec2(sheet*.133,.11*x);
   float stream=texture2D(map,1.-abs(fract(b*.5)*2.-1.)).r;
   float white=smoothstep(.26,.955,.65*sheet+.48*stream+.213*y);
   diffuseColor.rgb=mix(vec3(.042,.221,.224),vec3(.928,.983,.836),white);
   diffuseColor.a=.488+.431*white;
  `)
 }
 clear.customProgramCacheKey=()=>'feedSpring'
 let jump=surface(o.scene,clear,36,32,(u,v)=>span(u,v*1.041))
 jump.renderOrder=3
 jump.userData.space='aqueductWater'
 let banks=Array.from({length:11},(_,j)=>{
  let v=j*.1,t=v*hit
  return {...local(p,0,h0-t*down-4.905*t*t,t*speed),r:1.31-.471*v}
 })
 t.falls.push({...banks.at(-1),banks,lane:0,s,gain:.284})
 // Bleached points ricochet outwards from the contact line. Their
 // launch speeds are keyed to the time of flight, not the frame rate.
 let seeds=[],clocks=[]
 for(let i=0;i<235;i++){
  let angle=TAU*R(),r=R()*2.624+.486
  seeds.push(cos(angle)*r,sin(angle)*r,(R()-.5)*1.614)
  clocks.push(R(),1.574+3.141*R(),.047+R()*.128)
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(seeds,3))
 g.setAttribute('beats',new T.Float32BufferAttribute(clocks,3))
 g.boundingSphere=new T.Sphere(new T.Vector3(),6.32)
 let foam=new T.ShaderMaterial({
  uniforms:{time:o.raceClock},transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec3 beats;
   uniform float time;
   varying float fade;
   void main(){
    float f=fract(beats.x+time*4.905/beats.y),t=f*beats.y/4.905;
    vec3 p=vec3(position.z+t*position.x,t*(beats.y-4.905*t),t*(position.y+1.56));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(1041.*beats.z/max(1.,-mv.z),1.,6.);
    fade=.613*(1.-f*f)*(1.-smoothstep(62.,187.,-mv.z));
   }`,
  fragmentShader:`
   varying float fade;
   void main(){
    vec2 p=gl_PointCoord-.5;
    gl_FragColor=vec4(.81,.94,.82,fade*(1.-smoothstep(.013,.266,dot(p,p))));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 })
 let mist=new T.Points(g,foam)
 mist.position.copy(banks.at(-1));mist.rotation.y=-p.heading
 mist.renderOrder=4;o.scene.add(mist)
 for(let [x,z,h,w] of [[-8,-34,17.233,8.473],[7,-32,19,7.593],[0,-37,16,7.28],[-15,-29,11.434,6.866],[19,-41,15.241,8.319]]){
  let q=local(p,x,h,z)
  o.buttress(q,w,q.y,2,-p.heading+(R()-.5)*1.033,.967,1.423)
 }
}

function springBank(o){
 let {t,at,terrain}=o,R=rng(834)
 for(let s=8678;s<8831;s+=3.171){
  let u=(s-pool.s)/pool.length
  let w=Math.sqrt(max(.03,1-u*u))*pool.width
  let x=pool.offset+t.sample(s).rightEdge+w*(.903+.174*R())
  let p=poolPoint(o,s,x)
  let g=terrain.at(p.x,p.z),h=.842+2.084*R()
  at('jianCliff4',{...p,y:pool.y-5.146},R()*TAU,2.074+1.867*R(),5.1+h,3.71)
  if(s>8780&&s<8798)continue
  if(R()>.21){
   let m=1.112+.847*R(),q=t.sample(s,x+3.588)
   at('bambooInk0',{...q,y:terrain.at(q.x,q.z)-.244},-q.heading+R()-.5,m,m*.92,m)
  }
  if(R()>.814){
   let q=t.sample(s,x-1.37),size=.91+R()*.416
   at('tree_cloudPine',{...q,y:p.y-.418},R()*TAU,size,size,size)
  }
 }
 for(let s=8673;s<8835;s+=3.217){
  let u=(s-pool.s)/pool.length,w=Math.sqrt(max(.03,1-u*u))*pool.width
  let x=pool.offset+t.sample(s).rightEdge-w*.866+R()*.831
  if(R()>.666)continue
  let q=poolPoint(o,s,x),d=.79+.713*R()
  at('jianCliff4',{...q,y:q.y-4.951},R()*TAU,d,4.929+.741*R(),1.393*d)
  if(R()<.437)at('bambooInkSmall',{...q,y:q.y-.032},R()*TAU,.612,.454,.751)
 }
}
