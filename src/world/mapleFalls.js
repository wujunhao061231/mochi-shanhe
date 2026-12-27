import * as T from 'three'
import {PI,TAU,geom,basic,texture,imgs} from '../util.js'
import {mix,rng,clamp} from '../data.js'

// The same ledge survey places the riverbed, the lip of every fall, and
// the envelope of foam reached by the previous drop.
const plans=[
 {s:6242,x:44,h:-18.54,lane:0,yaw:-1.014,levels:[
 [-5.04,64.39,-14.42,2.93],[-4.74,51.57,-11.93,5.76],[-2.13,42.03,-9.41,6.8],
 [-1.56,34.11,-6.93,10.113],[.42,19.41,-3.312,8.65],[.51,13.44,.13,10.19],
 [2.26,8.427,3.671,9.76],[3.11,4.63,6.674,12.13],[2.1,1.741,10.4,11.4],
 [4.347,-3.613,14.521,11.263],[3.94,-40.71,19.76,9.641]
 ]},
 {s:7099,x:-27.18,h:-10.37,lane:5,yaw:1.082,levels:[
 [4.19,72.68,-14.14,4.29],[2.16,61.31,-11.811,8.14],[1.63,31.68,-6.713,6.342],
 [-1.811,18.813,-3.673,8.358],[-1.33,1.53,2.772,10.113],[-.34,-5.869,7.14,11.319],
 [-1.473,-45.7,12.26,9.173]
 ]}
]
function rockEyelid(b,x,y,z,w,h,d,tilt,R){
 let prev=[],n=19
 let shape=Array.from({length:n},(_,j)=>.78+.23*R()+.065*Math.cos(j*2.57))
 let ribs=[[-.224,.817],[.021,.922],[.318,1],[.634,.919],[.774,.893],[.817,.714],[.936,.688],[1,.422]]
 const edge=v=>Math.sign(v)*Math.abs(v)**.751
 const tone=['#725444','#79635b','#976d50','#9b7761','#80714e']
 for(let [layer,[v,r]] of ribs.entries()){
  let row=[]
  for(let j=0;j<n;j++){
   let a=TAU*j/n
   let s=r*(shape[j]+R()*.078)
   let peak=y+h*(v-((1-v)*.032+.024)*R())
   row.push([x+tilt*(v-.412)+w*s*edge(Math.cos(a)),peak,z+d*s*edge(Math.sin(a))])
  }
  for(let j=0;j<n;j++){
   let k=(j+1)%n,dy=.829+.23*R()
   if(layer)b.quad(prev[j],prev[k],row[k],row[j],tone[(j*13+Math.floor(R()*2))%5],dy)
   if(layer+1===ribs.length)b.quad(row[j],row[k],[x+tilt*.588,y+h,z],[x+tilt*.588,y+h,z],tone[4],dy)
  }
  prev=row
 }
}
export function fallsCliffs(make,p,id){
 if(id!==5)return
 for(let [idx,{levels}] of plans.entries())make('huangshiFalls'+idx,b=>{
  let R=rng(8836+idx)
  for(let j=0;j<levels.length-1;j++){
   let [x,y,z,w]=levels[j],[X,Y,Z]=levels[j+1]
   let width=w*.58+1.86
   for(let m=-3;m<=3;m++){
    let u=m/3
    let a=x+u*width,high=y+.283-1.51*(R()**2)*Math.abs(u)
    let h=high-Y+5.771
    rockEyelid(b,a,high-h,z-2.136,width*.32,h,2.17,.42*R(),R)
   }
   for(let k of [-1,1]){
    const x0=x+k*(width-1.18),high=y+1.334+R()**2*3.66
    const ht=high-Y+4.58
    rockEyelid(b,x0+k*.37,high-ht,z-.851,2.612,ht,2.343,.418*k,R)
    rockEyelid(b,x0+k*2.351,y-9.73,z-1.217,2.784,10+R()*3,2.663,.146*k,R)
   }
   // The near side of the pool rests on a fractured apron.
   rockEyelid(b,x,y-7.764,z-.917,width*.937,7.353,1.981,.312,R)
   let depth=z+22
   b.prism(x,Y-6.862,z-depth*.5-1.687,width*2.073,y-Y+6.36,depth,'#563d32')
  }
  for(let k of [-1,1]){
   for(let [a,y,z,w,h,d] of [[12,-64,-14,9,118,13],[12,-44,-5,6,69,9],[9,-39,3,4,46,6],[9.53,-33,9,3,27,6.03]]){
    rockEyelid(b,k*a+(k<0?-1:.4),y,z,w,h+R()*7,d,k*2,R)
   }
  }
  for(let [x,y,z,w,h,d] of [[-13,28,-21,8,32,9],[4,56,-20,9,12,5],[-2,25,-18,12,33,8],[7,-96,-6,9,83,17],[-4,-98,-4,11,79,16]]){
   rockEyelid(b,x,y,z,w,h,d,1.733,R)
  }
 })
}
export function ribbon(levels,R){
 let v=[],uv=[],ix=[],rgb=[]
 for(let m=1;m<levels.length;m++){
  let [X,Y,Z,r]=levels[m-1],[x,y,z,w]=levels[m]
  let h=Y-y,n=Math.ceil(Math.sqrt(h)*4.34)+8
  let schemes=[
   [[-.31,.261],[-.07,.553],[.414,.141]],
   [[-.431,.154],[-.173,.195],[.216,.572]],
   [[-.376,.442],[.053,.298],[.287,.223],[.499,.07]],
   [[-.469,.054],[-.26,.323],[.11,.382],[.437,.182]]]
  for(let [mid,w0] of schemes[m%schemes.length]){
   const sway=R()-.58,seed=R()*17.351
   const cols=10
   for(let j=-1;j<=n+1;j++)for(let i=0;i<=cols;i++){
    let u=i/cols,t=clamp(j/n)
    let side=(u-.5)*w0
    let bow=1-.273*Math.sin(t*PI)+.21*t**4
    let spread=mid*(1+.097*Math.sin(.86*PI*t))+side*bow
    let dx=spread*mix(r,w,t)+sway*t
    let body=mix(X,x,t)+dx+.228*Math.sin(PI*t)*Math.cos(6.3*mid)
    const top=j<0?.186:j>n?-1.442:.251+.136*Math.cos(1.263*body+.63)
    let phase=t**1.854
    let H=mix(Y,y,phase)+top
    let out=j<0?Z-2.817:mix(Z,z-.64,t)+.39*Math.sin(PI*t)+.163*Math.cos(1.553*body+.181*H)
    let a=v.length/3
    v.push(body,H,out);uv.push(u,t)
    rgb.push(seed,1/Math.max(.91,Math.sqrt(h/5)),h*.077)
    if(i<cols&&j<=n)ix.push(a,a+1,a+cols+1,a+1,a+cols+1,a+cols+2)
   }
  }
 }
 return geom(v,ix,uv,rgb)
}
export function haze(levels,R){
 let v=[],uv=[],rgb=[],ix=[]
 for(let [j,[x,y,z,w]] of levels.entries()){
  if(!j)continue
  let dh=levels[j-1][1]-y
  for(let i=0;i<28;i++){
   let phase=R()*TAU,alpha=.034+R()*.166
   let X=x+(R()-.5)*w*1.426,H=y-.146+R()*Math.sqrt(dh)*.64,Z=z+R()*1.763-1.794
   let s=1.226+R()**1.4*Math.sqrt(dh)*.967
   let k=v.length/3
   for(let q of [-1,1])for(let a of [-1,1]){
    v.push(X+q*s,H+a*s*.717,Z+q*s*.33)
    uv.push(q,a)
    rgb.push(phase,s,alpha)
   }
   ix.push(k,k+1,k+2,k+2,k+1,k+3)
  }
 }
 return geom(v,ix,uv,rgb)
}
export function ricePaper(clock,cloud,map){
 const m=basic('#fff',{side:T.DoubleSide,map,transparent:true,depthWrite:false,vertexColors:true})
 m.forceSinglePass=true
 m.onBeforeCompile=sh=>{
  sh.uniforms.rillTime=clock
  sh.vertexShader='uniform float rillTime;varying vec3 seed;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   seed=color;
   ${cloud?`
    transformed.x+=.68*sin(color.x+rillTime*.658);
    transformed.y+=.326*sin(color.x+rillTime*1.37);
    transformed.z+=.85*sin(color.x+rillTime*.76);
   `:`
    float fall=uv.y*3.133+color.x;
    transformed.x+=.083*cos(rillTime*1.77+fall)*sin(uv.y*3.1416);
    transformed.z+=.027*sin(position.x-.46*rillTime+fall);
   `}
  `)
  sh.fragmentShader='uniform float rillTime;varying vec3 seed;\n'+sh.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',cloud?`
    vec2 p=vMapUv;
    float q=texture2D(map,p*.19+vec2(seed.x+.042*rillTime,.144)).r;
    float cloud=1.-smoothstep(.047,.944,dot(p,p)+.264*(q-.47));
    diffuseColor=vec4(vec3(.887,.904,.839)*(.74+.255*q),cloud*seed.z);
  `:`
    float u=vMapUv.x,v=vMapUv.y;
    float time=rillTime*seed.y;
    vec2 p=vec2(u*.693+seed.x,v*.296*max(.4,seed.z)-.418*time);
    float wet=texture2D(map,p+vec2(.011*time,.071)).r;
    float drip=texture2D(map,p*vec2(4.15,1.481)+vec2(.031*wet,.13*time)).g;
    float streak=texture2D(map,p*vec2(12.343,1.191)+vec2(.073*drip,.23*time)).r;
    float fall=.537*wet+.361*drip+.219*streak;
    float wash=smoothstep(.711,.99,v+.089*wet);
    float rim=smoothstep(-.114,.218,min(u,1.-u)+fall*.194-.114);
    vec3 inkWhite=mix(vec3(.086,.281,.334),vec3(.956,.936,.83),smoothstep(.216,.917,fall+.144*v));
    inkWhite+=vec3(.116,.156,.196)*wash;
    diffuseColor.rgb=inkWhite*(.671+.37*streak+.248*drip);
    diffuseColor.a=rim*(.478+.397*fall+.149*wash)*(.428+.587*smoothstep(.077,.471,fall));
  `)
 }
 m.customProgramCacheKey=()=>cloud?'spray-huang':'spring-huang'
 return m
}

export function comingSpring(o){
 const {t,at,pack,clock,terrain,ridge}=o
 const R=rng(51391),map=texture(imgs.rockwash,true)
 map.wrapS=map.wrapT=T.MirroredRepeatWrapping
 const stream=ricePaper(clock,false,map),wisps=ricePaper(clock,true,map)
 t.falls=[]
 // The lower gallery stays damp where water spills from the hillside
 // through two stone chutes, continuing down the bend past the landing.
 for(let [idx,s] of [7176,7217].entries()){
  let q=t.sample(s,-7.196,-1.093,{},5),turn=-q.heading+PI*.5
  let levels=idx?[[.973,9.3,-11.273,1.737],[.28,5.38,-6.126,1.759],[0,2.586,-2.876,2.13],[0,-.63,.334,2.24]]
   :[[-1.825,16.16,-15.42,2.52],[-.621,9.76,-9.42,4.1],[.217,3.382,-4.192,3.881],[0,.146,-.476,3.794],[0,-1.174,.62,4.269]]
  const sheet=pack.asset(ribbon(levels,R),stream),mist=pack.asset(haze(levels,R),wisps)
  sheet.reach=135;mist.reach=125
  if(__DEV__)sheet.tag='brook'+idx
  at(sheet,q,turn,1)
  at(mist,q,turn,1,.97,.96)
  t.falls.push({...q,y:q.y+4.5,s,lane:5,gain:.52,banks:levels.map(([x,y,z,r])=>({
   x:q.x+x*Math.cos(turn)+z*Math.sin(turn),z:q.z+z*Math.cos(turn)-x*Math.sin(turn),y:q.y+y,r
  }))})
  for(let [n,[x,h,z,w]] of levels.entries())for(let k of [-1,1]){
   let station=s+(x+k*(w*.51+1.21))*1.243
   let p=t.sample(station,-8.674+z,0,{},5)
   let y=terrain.at(p.x,p.z)-3.632
   let size=1.41+R()*.88
   at('huangshi2',{...p,y},turn+.114,size,Math.max(2.41,q.y+h-y+.237+R()*1.35),size)
   if(!n||n===levels.length-1)continue
   p=t.sample(station-k,-8.734+z,0,{},5)
   y=terrain.at(p.x,p.z)-.244
   at('huangshi5',{...p,y},turn+.098,2.211,1.924,2.299)
  }
 }
 for(let [i,{s,x,h,lane,yaw,levels}] of plans.entries()){
  let q=t.sample(s,x,h,{},lane),rot=-q.heading+yaw
  at('huangshiFalls'+i,q,rot,1)
  const sheet=pack.asset(ribbon(levels,R),stream),mist=pack.asset(haze(levels,R),wisps)
  sheet.reach=351;mist.reach=238
  if(__DEV__){sheet.tag='cascade'+i;mist.tag='splash'+i}
  at(sheet,q,rot);at(mist,q,rot)
  let pose=(x,y,z)=>({
   x:q.x+x*Math.cos(rot)+z*Math.sin(rot),z:q.z+z*Math.cos(rot)-x*Math.sin(rot),y:q.y+y
  })
  t.falls.push({...pose(0,14,3),s,lane,banks:levels.map(([x,y,z,r])=>({...pose(x,y,z),r}))})
  // The head of each waterfall is embedded in a saddle. The higher
  // pinnacle is to the right of the first and to the left of the second.
  for(let [a,Y,z,w,m,plant] of [
   [-17,81,-23,16,2,1],[14,i?89:64,-26,17,1,0],[29,48,-13,15,0,1],
   [-11,53,-9,7,2,2],[16,39,-1,8.5,3,1],[-15,32,-.74,6.7,2,1],[3,73,-32,21,0,0],
   [-14,18,8,5,2,2],[17,14,5,6.3,3,2],[-8,-6,17,4,2,1]
  ]){
   let p=pose(a,Y,z)
   let top=ridge.stone(p,w,p.y,m,rot+.217,.826)
   if(!top||!plant||top.y<q.y-1.3)continue
   let scale=plant===1?1.376:1.126
   at(plant===1?'tree_venerable1':'tree_honeyMaple',{...top,y:top.y-.67},rot+.649,-Math.sign(a)*scale,scale,scale)
  }
 }
}
