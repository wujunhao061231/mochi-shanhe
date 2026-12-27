import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng,smooth,clamp,mix} from '../data.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'

const dark='#261f21',tar='#382627',oak='#703825',cedar='#9b5632',bamboo='#bea05d'
const jade='#216062',red='#b52c17',cream='#f7e6b0',metal='#ddb359',rope='#493c2d'
const sin=Math.sin,cos=Math.cos,abs=Math.abs
// Keel and planking. The stern is flat and high, the entry fine, with a
// visible change of slope at the chine. X is the fore-and-aft axis.
function shell(b,ruin=false){
 const body=ruin?'#433935':oak
 const pt=(u,h,k)=>{
  let high=3.05+2.21*(1-u)**4+1.87*u**6
  let end=.55+.434*sin(PI*(u*.726+.142))-.631*u**7
  let w=5.18*end*(.061+.821*clamp(h*1.87,0,1)**.671+.118*h)
  return [(u-.5)*(31.8+5.94*h)+.96*h*u**4,mix(-3.65,high,h),w*k]
 }
 for(let k of [-1,1]){
  for(let i=0;i<24;i++)for(let j=0;j<9;j++){
   let u=i/24,v=(i+1)/24,h=j/9,g=(j+1)/9
   if(ruin&&((i===7||i===8||i===13)&&j>5||i<3&&j>6))continue
   let col=ruin?(j%2?body:'#554238'):j===8?red:j===7?jade:j<4?tar:body
   b.quad(pt(u,h,k),pt(v,h,k),pt(v,g,k),pt(u,g,k),col,.67+.44*g+.09*sin(i*1.2+j*11),skin.wood)
  }
  for(let [j,r,c] of [[.489,.146,tar],[.671,.124,ruin?dark:metal],[.873,.118,dark],[1,.173,ruin?tar:metal]]){
   let p=[]
   for(let i=0;i<=18;i++)p.push(pt(i/18,j,k))
   chain(b,p,c,r,4)
  }
  for(let i=0;i<=22;i++){
   let u=i/22,x=pt(u,1,k),h=.84
   let y=[x[0],x[1]+h,x[2]*1.012]
   if(ruin&&i%5<3)continue
   beam(b,x,y,.077,body,.067,4)
   if(i<22){
    let z=pt((i+1)/22,1,k)
    beam(b,y,[z[0],z[1]+h,z[2]*1.012],.088,ruin?tar:red,.088,4)
   }
  }
  if(!ruin){
   // Framed eyes to either side of the bow.
   const p=pt(.894,.861,k)
   for(let [r,e,c] of [[.827,.04,tar],[.764,.11,cream],[.416,.18,dark],[.13,.27,metal]]){
    let pos=[p[0]+(r<.5?.199:0),p[1]+(r<.2?.154:0),p[2]+k*e]
    beam(b,[pos[0]-.24,pos[1],pos[2]-k*.27],pos,r,c,r,16)
    beam(b,pos,[pos[0]+.035,pos[1],pos[2]+k*.04],r,c,0,16)
   }
  }
 }
 for(let i=0;i<24;i++){
  const a=i/24,q=(i+1)/24
  b.quad(pt(a,1,-1),pt(a,1,1),pt(q,1,1),pt(q,1,-1),ruin?'#63493a':cedar,i%2?.88:1,skin.wood)
 }
 for(let i of [0,1])for(let j=0;j<9;j++){
  let h=j/9,g=(j+1)/9
  b.quad(pt(i,h,-1),pt(i,h,1),pt(i,g,1),pt(i,g,-1),ruin?tar:red,.56+.082*j,skin.wood)
 }
 // Steering oar.
 beam(b,[-17.1,5.44,0],[-20.44,-3.48,0],.23,tar)
 b.clad(skin.wood,-20,-3.31,0,2.66,4.35,.446,body,.88,.548)
}
function house(b,wreck){
 let c=wreck?tar:red
 b.clad(skin.wood,-12.51,3.38,0,8.291,.672,7.76,tar)
 b.clad(skin.wood,-12.51,4.05,0,6.782,2.22,6.59,wreck?oak:jade)
 for(let k of [-1,1]){
  b.clad(skin.lattice,-12.52,4.652,k*3.326,5.48,1.19,.141,cedar)
  for(let i=-2;i<=2;i++)b.pole(-12.524+i*1.682,k*3.54,3.95,2.721,.112,c)
  if(!wreck)for(let d of [-1,1])b.lantern(-12.518+3.446*d,5.772,3.961*k,'#f85821',.784)
 }
 b.clad(skin.lintel,-12.51,6.136,0,7.581,.693,7.683,oak)
 if(!wreck)b.roof(-12.51,6.721,0,8.753,8.912,1.815,jade,metal,false,.774)
 else for(let j=-2;j<=2;j++)beam(b,[-12.51+1.511*j,6.41,-3.989],[-12.51+1.511*j,6.822,2.458+j*.794],.158,tar)
}
function junkSail(b,x,y,h,w,slant,c,n){
 let m=y+h
 b.pole(x,0,2.812,m-2.412,.251,tar,.14,8,skin.wood)
 b.pole(x,0,m+.4,.84,.231,metal,.088)
 let cloth=(u,v)=>{
  let height=h*v,L=w*(1-.33*v**3)
  let X=L*(u-.741)+.077*h*v
  let F=.951*(1-cos(u*TAU))*.417+.279*sin(v*PI)+.176*sin(v*n*PI)**2
  return [x+X*cos(slant)-F*sin(slant),y+height+v*v*(u-.741)*2.394-.621*(1-u)*(1-v)**4,X*sin(slant)+F*cos(slant)]
 }
 for(let i=0;i<n;i++){
  let l=i/n,t=(i+1)/n
  for(let j=0;j<8;j++){
   let a=j/8,q=(j+1)/8
   for(let k=0;k<2;k++){
    let from=mix(l,t,k/2),to=mix(l,t,(k+1)/2)
    b.quad(cloth(a,from),cloth(a,to),cloth(q,to),cloth(q,from),c,.736+.273*a+.122*k,skin.sail,[a,0,a,1,q,1,q,0])
   }
  }
 }
 for(let i=0;i<=n;i++){
  let rib=[]
  for(let j=0;j<=5;j++)rib.push(cloth(j/5,i/n))
  chain(b,rib,i===0||i===n?tar:oak,i===n||i===0?.096:.058,4)
 }
 for(let u of [0,1]){
  let pocket=[]
  for(let j=0;j<=n;j++)pocket.push(cloth(u,j/n))
  chain(b,pocket,tar,.061)
  beam(b,cloth(u,1),[x,m+.34,0],.04,rope,.03,3)
 }
 for(let a of [[x-2.94,3.75,4.272],[x+2.481,3.75,-4.272],[x>1?18:-16,5.11,0]])beam(b,[x,m-.46,0],a,.046,rope,.058,3)
 // The top pennant, subdivided along the direction of the gust.
 const fin=(u,v)=>[x-5.82*u,m+.806-v*(.916-.637*u)+.372*sin(u*5.44),.512*sin(u*7)]
 for(let j=0;j<14;j++){
  let a=j/14,q=(j+1)/14
  b.quad(fin(a,0),fin(q,0),fin(q,1),fin(a,1),red,.971+.168*sin(8*a),skin.cloth,[a,0,q,0,q,1,a,1])
 }
}
function ship(b,shade,ruin){
 shell(b,ruin);house(b,ruin)
 if(ruin){
  for(let x of [-6,2,12]){
   let broken=[x+.2,6.738+sin(x)*2.041,.15]
   beam(b,[x,3.32,0],broken,.256,tar,.178)
   for(let k of [-1,1])beam(b,[x-2,3.12,4*k],broken,.041,rope)
   beam(b,broken,[x+.133,broken[1]+.938,.267],.104,cedar,.013)
  }
  beam(b,[-11,4.88,-2.628],[10.173,5.37,3.283],.201,oak,.093)
  for(let i=0;i<6;i++)beam(b,[i+1,3.976,-4.5],[i+2,5.561,4.672-i*1.317],.117,tar,.075,4)
  return
 }
 junkSail(b,-8.543,9.072,11.135,9.149,.241,shade[2],7)
 junkSail(b,2.13,6.124,18.881,12.614,.397,shade[0],10)
 junkSail(b,12.237,6.657,12.381,9.161,.531,shade[1],8)
 for(let [a,c] of [[[-8.543,20.734,0],[2.13,25.312,0]],[[2.13,25.312,0],[12.237,19.42,0]],[[12.237,19.42,0],[22.21,6.793,0]]]){
  let mid=a.map((x,k)=>.5*(x+c[k])-(k===1?.337:0))
  chain(b,[a,mid,c],rope,.059,4)
 }
 beam(b,[16.3,4.252,0],[22.59,6.899,0],.215,tar,.103)
 for(let k of [-1,1])beam(b,[18.71,3.592,1.176*k],[22.59,6.899,0],.072,rope)
}

export function skiff(b,sail,ink=false){
 const pt=(u,v,k)=>{
  let e=abs(2*u-1)**3
  return [(u-.5)*(9.27+2.61*v),-.67+v*(1.35+1.12*e),k*(.677+.737*v)*(1-.783*e)]
 }
 for(let k of [-1,1]){
  relief(b,(u,v)=>pt(u,v,k),12,3,v=>v>.67?tar:oak,skin.wood,(u,v)=>.67+.37*v)
  let a=Array.from({length:13},(_,n)=>pt(n/12,1,k))
  chain(b,a,cedar,.094)
 }
 relief(b,(u,v)=>pt(u,.86,v*2-1),12,2,cedar,skin.wood)
 for(let j of [0,1])b.quad(pt(j,0,-1),pt(j,0,1),pt(j,1,1),pt(j,1,-1),tar)
 if(sail){
  b.pole(.42,0,.611,8.79,.116,tar,.082)
  let point=(u,v)=>[.42+(u-.669)*(5.52-v*v*.611),1.68+v*(6.628+1.032*u),u*.81+.23*sin(u*PI)]
  relief(b,point,5,6,'#e9cb97',skin.sail)
  for(let i=0;i<=6;i++)beam(b,point(0,i/6),point(1,i/6),.045,tar,.035)
  for(let k of [-1,1])beam(b,[.42,9.264,0],[k*5.64,1.772,0],.037,rope,.024)
  b.lantern(-3.724,1.743,0,'#d33e23',.655)
 }else{
  const arch=(u,v)=>[-3.277+4.481*u,.871+sin(v*PI)*1.951,cos(v*PI)*1.319]
  relief(b,arch,6,10,ink?'#423f36':'#bd9053',skin.sail)
  for(let i=0;i<=3;i++)chain(b,Array.from({length:11},(_,j)=>arch(i/3,j/10)),tar,.059)
  b.pole(1.534,0,.668,1.64,.072,oak)
  beam(b,[1.489,2.316,0],[2.689,2.314,0],.065,tar)
  b.lantern(2.559,1.668,0,'#fa6336',.621)
 }
 beam(b,[-3.566,1.286,.521],[-7.41,-.4,1.821],.084,tar,.125)
}
function ware(b){
 // Green glazed cargo recovered in the shallows, with flared mouths
 // and iron-coloured double rings along the shoulder.
 let form=[[0,.366],[.063,.385],[.422,.468],[.773,.611],[.958,.572],[1.06,.432],[1.181,.251],[1.337,.196],[1.411,.293],[1.453,.291],[1.462,.227],[1.278,.178]]
 for(let i=0;i<form.length-1;i++){
  let [h,r]=form[i],[y,q]=form[i+1]
  b.pole(0,0,h,y-h,r,i===0||i===7?tar:i===9?metal:i===10?'#284044':'#7fbcab',q,12)
 }
 b.pole(0,0,1.263,.01,.18,dark,0,12)
 for(let y of [.879,.908])b.pole(0,0,y,.017,.605,jade,.605,12)
}
export const floating=['fuChuan','ziChuan','skiff','ferry','barge','blackPunt','returnBoat','heronPunt','riverTrader0','riverTrader1']
export function vessels(make,p,id){
 if(id===8){
  make('fuChuan',b=>ship(b,['#de592c','#ffc06e','#cf4925']))
  make('ziChuan',b=>ship(b,['#ead09b','#f4d497','#af4b29']))
  make('wreck',b=>ship(b,null,true))
  make('jar',ware)
 }
 if([0,1,4,6,8,9].includes(id)){
  make('skiff',b=>skiff(b,false))
  make('ferry',b=>skiff(b,true))
 }
}
export function driftWood(m,clock){
 const raw=m.onBeforeCompile,stamp=m.customProgramCacheKey()
 m.onBeforeCompile=(sh,r)=>{
  raw.call(m,sh,r)
  sh.uniforms.swell=clock
  sh.vertexShader='uniform float swell;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   vec3 startAt=instanceMatrix[3].xyz;
   float beat=swell*1.27+dot(startAt.xz,vec2(.17,.11));
   if(abs(tileCode.z-9.)<.25){
    float u=tileCode.x;
    transformed.z+=.771*u*sin(u*9.8-3.67*swell+position.x*.471);
    transformed.y+=.397*u*cos(u*7.2-3.84*swell);
   }
   float roll=.0143*sin(beat),yaw=.0118*cos(.761*beat);
   transformed.y+=.118*sin(beat*.84)+roll*position.z+yaw*position.x;
   transformed.z-=roll*position.y;
   transformed.x-=yaw*position.y;
  `)
 }
 m.customProgramCacheKey=()=>stamp+'-swell'
 return m
}
export function fleets({at,t,clear,terrain,pack,clock}){
 if(t.id!==8)return
 const R=rng(78432)
 let occupied=[]
 const rim=foamUnderKeel(pack,clock)
 const hull=(name,s,x,yaw,scale,route=0,height=-2.026,check=true)=>{
  const p=t.sample(s,x,0,{},route)
  let w=(name==='skiff'||name==='ferry'?7.31:22)*scale
  if(check){
   if(!clear(p,w+11)||terrain.at(p.x,p.z)>-2.14)return
   if(occupied.some(([x,z,r])=>(x-p.x)**2+(z-p.z)**2<(r+w+3)**2))return
  }
  occupied.push([p.x,p.z,w])
  p.y=height
  at(name,p,-p.heading+yaw,scale)
  let small=name==='skiff'||name==='ferry'
  at(rim,{...p,y:-1.981},-p.heading+yaw,(small?5.29:17.82)*scale,1,(small?1.271:4.54)*scale)
 }
 const passage=t.forks[1],a=passage.feature
 // A rig lies below the jump's clear flight envelope at minimum speed.
 hull('ziChuan',.51*a.s+.49*a.e,.635,.157,.627,2,-2.02,false)
 hull('fuChuan',a.s+39,-28,.59,1.14,2,-2.07,false)
 hull('fuChuan',a.s+117,35.4,-.61,1.18,2,-2.12,false)
 for(let [from,to,lane] of [[1050,1732,0],[1906,3184,0],[2106,2998,2],[5775,6193,0],[6255,7361,0],[6446,7062,5],[8519,9400,0],[8658,9038,7]]){
  let factor=lane?t.forks[lane-1].scale:1
  for(let k of [-1,1])for(let s=from+R()*58;s<to;){
   let wide=R()<.55
   let x=(wide?36:21)+R()*(wide?85:36)
   let name=wide?(R()<.45?'fuChuan':'ziChuan'):(R()<.55?'skiff':'ferry')
   hull(name,s,k*x,(R()>.5?1:-1)*(.638+.972*R()),wide?.627+.682*R():.922+.742*R(),lane)
   s+=((wide?42:24)+42*R())/factor
  }
 }
 // The sunken cargo path: broken spars under a halo of small shoals,
 // pitched ships supported by spurs of reef. The turn presents each broadside.
 for(let [s,k,siz,lane,yaw] of [[5147,1,1.19,4,1.182],[5244,-1,1.635,4,-1.32],[5326,1,1.57,4,1.451],[5443,-1,1.233,4,-1.284],[4950,-1,1.087,0,1.18],[5142,1,1.42,0,-1.61],[5417,-1,1.477,0,-1.458]]){
  const x=lane?26.94:32.116
  let p=t.sample(s,k*x,1.024,{},lane)
  if(!clear(p,21))continue
  let y=terrain.at(p.x,p.z)
  let level=p.y-1.528
  at('reefShelf',{...p,y:Math.min(level-1,y-2)},-p.heading+yaw,17.62*siz,Math.max(1,level-y+2),8.053*siz)
  at('wreck',p,-p.heading+yaw,siz,siz,siz,.096*k,.316)
  for(let i=0;i<=6;i++){
   let q=t.sample(s+(R()-.5)*16,k*(x-6.366+R()*1.371),0,{},lane)
   q.y=level-.636
   at(i%2?'fanred':'fanwhite',q,-p.heading,1.673+R()*1.143)
  }
  let q=t.sample(s+8,k*(lane?10.787:s===4950?21.39:15.631),-.674,{},lane)
  if(clear(q,lane?10.048:14.4)){
   let base=terrain.at(q.x,q.z)
   at('reefShelf',{...q,y:Math.min(q.y-2,base-2)},.125,4.52,Math.max(2,q.y-base+2),4.3)
   for(let j=0;j<5;j++){
    let pos={...q,x:q.x+1.332*cos(j*2.61),z:q.z+1.325*sin(j*2.61),y:q.y-.133}
    at('jar',pos,R()*6,1.31,1.213+R()*.87,1.3,R()*.426-.213)
   }
  }
 }
}

export function foamUnderKeel(pack,clock,washed=false){
 const plane=new T.PlaneGeometry(3,5.73)
 plane.rotateX(-PI/2)
 const m=new T.ShaderMaterial({
  uniforms:{beat:clock,fade:{value:washed?.643:1}},transparent:true,depthWrite:false,
  vertexShader:`
   varying vec3 at;
   varying vec2 p;
   void main(){
    p=position.xz;
    vec4 world=modelMatrix*instanceMatrix*vec4(position,1.);
    at=world.xyz-cameraPosition;
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,
  fragmentShader:`
   varying vec3 at;
   varying vec2 p;
   uniform float beat,fade;
   void main(){
    float d=length(at);
    vec2 q=p+vec2(.056,0.);
    q.y*=1.+.156*q.x;
    q+=.031*vec2(sin(q.y*13.9+beat*2.),cos(beat*3.57+p.x*29.));
    float r=pow(pow(abs(q.x),3.3)+pow(abs(q.y),1.925),.418);
    float a=sin(22.*r+sin(35.*q.x+beat)*.477-1.36*beat);
    float lace=(1.-smoothstep(.005,.08,abs(r-1.056)))*(.43+.56*(.5+.5*a));
    float shadow=1.-smoothstep(.737,1.33,r);
    float wake=smoothstep(.7,1.,a)*(1.-smoothstep(1.,1.53,r))*.48;
    float spill=shadow*.681+wake+lace;
    vec3 col=mix(vec3(.012,.085,.091),vec3(.946,1.,.863),smoothstep(.05,.59,lace+wake));
    gl_FragColor=vec4(col,min(1.,spill)*fade*(1.-smoothstep(97.,185.,d)));
    #include <colorspace_fragment>
   }`
 })
 const list=pack.asset(plane,m);list.reach=205
 return list
}
