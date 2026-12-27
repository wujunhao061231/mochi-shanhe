import * as T from 'three'
import {basic,geom,texture,imgs,TAU,PI,surface} from '../util.js'
import {clamp,mix,mod,smooth,rng} from '../data.js'
import {skin} from '../craft.js'
import {pondLevel} from './shuStone.js'
import {beam,chain,jewel,carved,relief,ovalArc} from './toolkit.js'
import {piece} from './fabrication.js'

const {sin,cos,abs,min,max}=Math
const stone='#7e7861',moss='#5e6650',lime='#c5ad8d',soot='#32251c',bronze='#ac713d',stain='#512e1a'
const dye='#7d2415',honey='#d09b51',reed='#b16d37',fir='#794322',elm='#503320',spruce='#855137',glaze='#35574e'
const gold='#d19c56',smoke='#5b5647',pearl='#f6d490',charcoal='#35281e',dark='#282320'
const hub={x:409,y:149.783,z:-126},both=[-1,1],omega=.3165
// The first bucket crosses the pool on the feed side.
const enter=PI+Math.asin((hub.y-pondLevel)/12.95)+.013
const rimStart=enter*24/TAU,beats=omega*24/TAU
const axis=(x,y,z)=>[hub.x+z,hub.y+y,hub.z-x]
const xyz=(x,y,z)=>({x:hub.x+z,y:hub.y+y,z:hub.z-x})

// One broad, slow overshot wheel and a long shaft. Its buckets are
// staggered and open at the back where the supply channel ends.
function waterMill(b){
 const p=(a,r,z=0)=>[r*cos(a),r*sin(a),z]
 const n=24
 beam(b,[0,0,-11.146],[0,0,9.676],.488,elm,.486,10,skin.wood)
 for(let k of both){
  const z=k*1.887
  for(let [a,d,h,c] of [[0,1.47,1.317,stain],[1.443,2.265,1.176,fir],[2.251,2.544,1.051,honey],[2.532,2.721,.649,charcoal]]){
   beam(b,[0,0,a*k],[0,0,d*k],h,c,h*.994,16)
  }
  for(let i=0;i<n;i++){
   const t=i*TAU/n,a=t+.081,q=t+TAU/n
   beam(b,p(t-.241,.798,z*.756),p(t,12.312,z),.284,i%2?fir:spruce,.186,5,skin.wood)
   if(i%2===0){
    beam(b,p(t,2.273,z*.79),p(q,11.721,z),.127,honey,.12,4)
    beam(b,p(q,2.273,z*.79),p(t,11.712,z),.127,elm,.11,4)
   }
   for(let [r,c,w] of [[3.63,elm,.116],[7.094,bronze,.182],[10.719,stain,.244],[11.842,fir,.327],[12.578,stain,.282]]){
    beam(b,p(t,r,z),p(q,r,z),w,c,w,5,skin.wood)
   }
   b.quad(p(t,11.972,z),p(t,12.553,z),p(q,12.553,z),p(q,11.972,z),i%2?reed:fir,.944,skin.wood)
   beam(b,p(t,12.126,z),p(t,12.126,z*1.22),.158,charcoal,.171,6)
   jewel(b,...p(t,12.126,z*1.222),.19,.193,.165,honey,6,3)
   beam(b,p(t+.126,11.016,z*1.083),p(t+.128,11.837,z*1.08),.086,bronze,.101,4)
   if(i%3===2)jewel(b,...p(a,7.13,z*1.013),.209,.246,.253,dye,6,3)
  }
 }
 for(let i=0;i<n;i++){
  let u=i*TAU/n
  for(let j=0;j<4;j++){
   const q=(d,k)=>p(u+.16-.173*d,10.887+2.063*d,k*2.061)
   let a=j/4,z=a+.249
   b.quad(q(a,-1),q(a,1),q(z,1),q(z,-1),j===3?bronze:fir,.72+.089*j,skin.wood)
  }
  for(let h of [-.092,.097]){
   beam(b,p(u+h,11.966,-2.144),p(u+h,11.966,2.144),.131,stain,.14,5,skin.wood)
  }
  for(let k of both){
   beam(b,p(u+.156,10.916,k*2.063),p(u,12.921,k*2.066),.16,reed,.153)
  }
 }
 // The crank pin and the connecting beam use this same 1.431 m throw.
 for(let k of both){
  let z=k>0?9.347:-10.876
  beam(b,[0,0,z-.216],[0,0,z+.21],.741,stain,.734,10)
  beam(b,[0,0,z],[1.477,0,z],.387,elm,.28,7,skin.wood)
  beam(b,[1.431,0,z-.491],[1.431,0,z+.48],.241,bronze,.243,10)
 }
}
function axleCradle(b){
 for(let k of both){
  for(let f of both){
   let x=f*4.261,z=k*3.483
   b.pole(x,z,-34.224,25.716,1.687,smoke,1.292,8,skin.brick)
   b.pole(x,z,-9.273,.828,1.515,stone,1.503,8,skin.wall)
   b.pole(x,z,-8.514,.425,1.462,moss,1.421,8,skin.brick)
   beam(b,[x,-8.119,z],[.173*f,-.561,z],.571,fir,.519,7,skin.wood)
   beam(b,[x,-8.119,z],[x,-1.371,z],.415,spruce,.416,7,skin.wood)
   beam(b,[x,-7.629,z],[4.391*f,-1.033,7.696*k],.446,elm,.417,6,skin.wood)
   // Keep the transverse ties underneath the 12.95 m sweep.
   if(k>0)beam(b,[x,-13.684,z],[x,-13.684,-z],.527,elm,.52,6,skin.wood)
   for(let h of [-6.7,-2.046])b.pole(x,z,h,.292,.469,bronze,.469,8)
  }
  for(let y of [-1.212,-4.736]){
   b.clad(skin.wood,0,y,3.546*k,13.41,.716,.823,elm)
   b.clad(skin.wood,0,y-.304,3.546*k,11.527,.533,.626,fir)
  }
  b.clad(skin.wood,0,-.719,k*3.53,3.011,.783,1.423,stain)
  b.clad(skin.wood,0,.438,k*3.53,2.69,.492,1.471,reed)
  for(let d of both)b.pole(d*.906,k*3.53,-.61,1.544,.171,bronze,.171,7)
 }
}
function pushBar(b){
 beam(b,[0,0,0],[0,8.624,0],.197,reed,.237,8,skin.wood)
 for(let h of [0,8.624]){
  beam(b,[0,h,-.314],[0,h,.314],.352,stain,.344,9)
  jewel(b,0,h,.318,.173,.177,.067,gold,8,3)
  jewel(b,0,h,-.318,.173,.177,.067,gold,8,3)
 }
}
function stamp(b){
 b.clad(skin.wood,0,-3.096,0,.948,4.149,1.024,fir,1,.72)
 b.clad(skin.wood,0,-3.176,0,1.116,1.672,1.216,elm)
 b.clad(skin.wall,0,-3.355,0,1.152,.303,1.243,moss)
 for(let y of [-2.766,-1.981,.56])b.prism(0,y,0,1.121,.186,1.275,bronze)
}
export function shuMillModels(make,id){
 if(id!==6)return
 make('dyerWheel',waterMill)
 make('axleCradle',axleCradle)
 make('millRod',pushBar)
 make('millStamp',stamp)
}
function pool(o){
 const {t,scene,light,terrain}=o
 let R=rng(61722)
 let m=basic('#fff',{map:texture(imgs.rockwash,true,1),side:T.DoubleSide})
 m.map.wrapS=m.map.wrapT=T.MirroredRepeatWrapping
 m.onBeforeCompile=sh=>{
  sh.uniforms.wetClock=o.raceClock
  sh.fragmentShader='uniform float wetClock;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv*2.-1.;
   float ripple=length((p-vec2(.06,.24))*vec2(.89,1.65));
   float wave=cos(39.*ripple-3.1*wetClock);
   vec2 u=p*vec2(1.43,2.97);
   float wet=texture2D(map,u+vec2(.054*wetClock,.017*wave)).r;
   float wash=texture2D(map,u*3.16+vec2(.03*wetClock,.04*wetClock)).g;
   float eve=abs(sin(21.*p.x+3.22*wet+.46*wetClock))*.57;
   vec3 jade=mix(vec3(.027,.112,.103),vec3(.18,.39,.293),clamp(wet*1.17+.052*wave+.266*wash,0.,1.));
   float gold=pow(max(0.,.528*wash+.477*wet+.207*wave-.126),5.);
   float foam=smoothstep(.972,1.06,length(p)+.036*wave)+(.531+.3*wave)*(1.-smoothstep(.032,.27,ripple));
   diffuseColor.rgb=mix(jade,vec3(.723,.861,.727),clamp(.828*foam+.777*gold+.079*eve,0.,1.));
  `)
 }
 m.customProgramCacheKey=()=> 'shuBasin'
 const edge=(a,r,y)=>[hub.x+26.72*r*cos(a),pondLevel+y,hub.z+43.12*r*sin(a)]
 surface(scene,m,1,92,(u,v)=>edge(v*TAU,u*1.044,.014*cos(12*v*TAU)*u),false,(u,v)=>[.5+.51*u*cos(v*TAU),.5+.51*u*sin(v*TAU)])
 piece(o,'sluiceRing',b=>{
  for(let j=0;j<82;j++){
   let a=j*TAU/82,z=(j+1)*TAU/82,h=.338+R()*.576
   let q=edge(a,1.022,-.39)
   let floor=min(-2.61,terrain.at(q[0],q[2])-pondLevel-15.17)
   let p=(d,r,y)=>edge(d?a:z,r,y)
   for(let k of [1.006,1.081]){
    b.quad(p(0,k,floor),p(1,k,floor),p(1,k,h),p(0,k,h),j%4===2?moss:stone,.86+.206*R(),skin.brick)
   }
   b.quad(p(0,1.006,h),p(1,1.006,h),p(1,1.081,h),p(0,1.081,h),lime,.722+.211*R(),skin.wall)
   if(j%4===2)beam(b,p(0,1.017,h),p(1,1.017,h),.152,moss,.152,4)
  }
 })
}

function trough(o){
 const R=rng(97216)
 const p=(a,y,h=0)=>[hub.x+a,y,h]
 const rail=(x,u,v=0)=>[hub.x+x,168.233-u*3.959+v,-82.18-u*33.751]
 piece(o,'headRace',b=>{
  for(let j=0;j<=6;j++){
   let u=j/6
   if(j<6){
    for(let x of [-2.26,-1.611,-.827,0,.827,1.611,2.26]){
     let y=abs(x)>2.21?.214:-.727
     beam(b,rail(x,u,y),rail(x,(j+1)/6,y),.569,j%2?elm:fir,.57,4,skin.wood)
     if(abs(x)>2.21){
      beam(b,rail(x,u,-.433),rail(x,(j+1)/6,-.433),.468,stain,.45,4)
      beam(b,rail(x,u,.723),rail(x,(j+1)/6,.723),.143,reed,.145)
     }
    }
   }
   beam(b,rail(-3.112,u,-1.442),rail(3.112,u,-1.442),.423,fir,.41,6,skin.wood)
   if(j>4)continue
   let z=rail(0,u)[2],deck=rail(0,u)[1]
   for(let k of both){
    let x=hub.x+k*2.419
    let bottom=Math.min(o.terrain.at(x,z)-8.936,deck-17)
    b.pole(x,z,bottom,deck-bottom-14.99,.928,smoke,.711,8,skin.brick)
    beam(b,[x,deck-16.24,z],rail(2.419*k,u,.534),.456,fir,.393,6,skin.wood)
    beam(b,rail(2.419*k,u,-13.33),rail(-2.419*k,u,-1.342),.21,elm,.213)
    beam(b,rail(2.419*k,u,-7.029),rail(2.419*k,(j+1)/6,-1.44),.327,elm,.241,6)
    for(let y of [-1.366,-9.027,-12.362])b.pole(x,z,deck+y,.241,.543,bronze,.529,7)
   }
  }
  for(let z of [-10.876,9.347]){
   const q=(x,y,d=0)=>axis(x,y,z+d)
   let base=q(0,-12.371)
   b.pole(base[0],base[2],111,25.286,2.883,smoke,2.41,10,skin.brick)
   const vat=(i,r,y)=>q(r*cos(i*TAU/16),y-hub.y,r*sin(i*TAU/16))
   for(let i=0;i<16;i++){
    for(let d of [2.412,2.803])b.quad(vat(i,d,136.08),vat(i,d,138.274),vat(i+1,d,138.274),vat(i+1,d,136.08),i%2?elm:fir,.976,skin.wood)
    b.quad(vat(i,2.411,138.274),vat(i,2.811,138.274),vat(i+1,2.811,138.274),vat(i+1,2.411,138.274),reed)
    for(let h of [136.361,137.896])beam(b,vat(i,2.815,h),vat(i+1,2.815,h),.09,bronze)
    b.quad(vat(i,2.413,138.141),vat(i+1,2.413,138.141),vat(i+1,0,138.141),vat(i,0,138.141),'#365251',.77+.32*R())
   }
   // Small folds of rinsed cloth hang over the apron of each vat.
   for(let i=0;i<7;i++){
    let a=TAU*i/7,r=1.411+.61*R()
    jewel(b,...q(sin(a)*r,-11.473,cos(a)*r),.514,.211,.533,i%2?lime:'#7e9389',7,3)
   }
   for(let k of both){
    let p=q(k*2.151,0)
    b.pole(p[0],p[2],135,17.063,.347,fir,.301,8,skin.wood)
    b.pole(p[0],p[2],150,.314,.428,bronze,.426,7)
    beam(b,q(k*2.151,-8.98),q(k*2.151,-1.452,z<0?6:-5),.329,elm,.31,6)
   }
   for(let y of [-1.192,-5.917,1.897])for(let k of both){
    beam(b,q(-2.637,y,k*.913),q(2.637,y,k*.913),.274,spruce,.285,5,skin.wood)
   }
  }
 })
 // The top channel has a steady shallow current, then a free fall
 // against the paddles. Keep these two speeds independent.
 let mat=basic('#a9d5c0',{map:texture(imgs.rockwash,true,1),side:T.DoubleSide})
 mat.map.wrapS=mat.map.wrapT=T.MirroredRepeatWrapping
 mat.onBeforeCompile=sh=>{
  sh.uniforms.tide=o.raceClock
  sh.vertexShader='uniform float tide;\n'+sh.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vMapUv=uv*vec2(.61,3.742)-vec2(.007*tide,.447*tide);
  `)
 }
 mat.customProgramCacheKey=()=> 'headRaceWater'
 surface(o.scene,mat,6,25,(u,v)=>rail((u-.5)*4.508,v,.373+.037*sin(v*81+u*3)))
}
function water(o){
 const {t,at,terrain,stream}=o
 let p=t.sample(7225,0,0,{},5),x=hub.x-p.x,turn=PI+p.heading
 const chin=p.z+82.18
 let q=stream(7225,x,168.496-p.y,5,turn,[
  [2.179,38.317,-26.932,4.718],[1.568,32.317,-20.026,5.796],[1.618,17.838,-16.538,7.116],
  [.713,11.381,-9.381,7.911],[.117,2.576,.136,8.154],[0,-.423,chin+1.162,4.091]
 ],.612)
 for(let [s,w,h,k,type] of [[-11,10,21,-17,1],[-6,7,14,-8,2],[7,10,35,-22,2],[12,7,11,-15,1],[16,8,8,-18,3],[-17,9,24,-19,0]]){
  let a=q(s,h,k)
  o.buttress(a,w,a.y,type,.163*s,.981,1.273)
 }
 let base=q(0,-1.241,-1.41),floor=terrain.at(base.x,base.z)-18.318
 at('jianCliff3',{...base,y:floor},.113,9.148,base.y-floor,10.81)
 stream(7225,x,168.496-p.y,5,turn,[
  [0,-3.71,chin+33.77,3.968],[0,-10.132,chin+35.294,4.291],
  [-.176,-16.556,chin+31.122,5.487],[-.284,-31.221,chin+29.991,5.519]
 ],.818,1,false)
 // A fork of the same stream spills down the eastern face to meet
 // the landing. The line is deliberately visible through the open end.
 const fall=stream(7225,-20.247,-.821,5,PI-.813+p.heading,[
  [3.41,25.14,-24.81,3.17],[2.29,16.97,-15.377,4.43],[.128,4.611,-5.77,7.747],
  [-.131,.267,-.254,8.852],[-3.131,-12.134,7.437,8.071],
  [-7.467,-26.842,12.272,10.717],[-8.453,-34.321,16.372,13.734]
 ],.894)
 for(let [x,y,z,w,kind] of [[-18.43,11,-9,8.96,0],[-11,17,-14,8.337,1],[9,27,-24,9.377,2],[9,13,-12,8.373,2],[-1,26,-29,8.482,3],[-4,6,-5,5.376,1]]){
  let a=fall(x,y,z)
  o.buttress(a,w,a.y,kind,x*.492,.833,1.13)
 }
 let a=fall(-6,-30,2),low=terrain.at(a.x,a.z)-15
 if(a.y>low+1)at('jianCliff3',{...a,y:low},.177,8.2,a.y-low,8.468)
}
export function rinseMill(o){
 const {at,t,model}=o
 pool(o)
 water(o)
 gorgeFalls(o)
 trough(o)
 t.sluice={...hub,beats,rimStart}
 splinters(o)
 o.reserved.push({...hub,radius:32.114},{x:410,z:-151,radius:24.453},{x:410,z:-91,radius:24.315})
 at('axleCradle',hub,PI*.5)
 at('dyerWheel',hub,PI*.5)
 const wheel=model.dyerWheel.data.at(-1),unit=new T.Object3D()
 wheel.b.radius+=2.371
 const bars=[]
 for(let z of [-10.876,9.347]){
  let push=xyz(1.431,0,z),foot=xyz(0,-8.624,z)
  at('millRod',push,PI*.5,1,1,1,PI)
  at('millStamp',foot,PI*.5)
  let rod=model.millRod.data.at(-1),stamp=model.millStamp.data.at(-1)
  rod.b.radius+=3.281;stamp.b.radius+=1.832
  bars.push({z,rod,stamp})
 }
 for(let k of ['dyerWheel','millRod','millStamp'])model[k].animated=true
 return r=>{
  const angle=omega*(r?.t||0)
  unit.position.copy(hub);unit.rotation.set(0,PI*.5,angle,'YXZ')
  unit.updateMatrix();wheel.mat.copy(unit.matrix)
  const u=1.431*cos(angle),v=1.431*sin(angle)
  const extension=Math.sqrt(8.624**2-u*u)
  for(let {z,rod,stamp} of bars){
   unit.position.copy(xyz(u,v,z));unit.rotation.set(0,PI*.5,Math.atan2(u,-extension),'YXZ')
   unit.updateMatrix();rod.mat.copy(unit.matrix)
   unit.position.copy(xyz(0,v-extension,z));unit.rotation.set(0,PI*.5,0,'YXZ')
   unit.updateMatrix();stamp.mat.copy(unit.matrix)
  }
 }
}

function gorgeFalls(o){
 const {at,t,terrain,stream}=o
 let r=rng(66783)
 let fall=stream(7261,19.866,6.31,5,-1.244,[
  [-5,59,-18,4.78],[-3,48,-14,7.351],[.57,41.626,-10.77,12.122],
  [-2.127,26.339,-5.622,14.052],[.677,10.311,1.526,12.664],
  [-1.772,3.276,5.126,17.381],[.073,-9.37,8.72,17.816],
  [-.748,-17.125,10.813,13.318],[-.262,-69.478,14.142,11.126]
 ],1.141)
 for(let [x,y,z,w,i,m] of [
  [-7,56,-21,11,1,1.526],[-18,51,-17,13,0,1.323],[-24,31,-10,11.1,1,1.601],
  [-9,36,-9,7,0,.997],[-12,33,-5,6,2,1.188],[-17,12,2,4.981,2,.837],
  [7,67,-27,14,0,1.73],[16,53,-14,12,2,1.454],[12,41,-10,8,0,1.314],
  [14,23,-4.377,6.43,0,.959],[17,20,-4.613,8.381,1,1.523],[13,12,2,6.11,2,.944],
  [-31,19,-12,9,1,1.174],[32,48,-20,15,0,1.989],[39,64,-28,18,1,2.17],
  [47,27,-11,11,2,1.113],[45,14,-6,8,1,1.386]
 ]){
  let p=fall(x,y,z)
  o.buttress(p,w,p.y,i,-1.274+.761*r(),.819,m)
 }
 for(let [s,x,w,dy,i,m] of [
  [7087,33,13,12,3,1.45],[7122,44,21,31,2,1.661],[7136,28,12,12,0,1.347],[7157,26,11,3,0,.878],
  [7169,46,25,33,1,1.99],[7195,28,11,7,0,1.362],[7202,17,6,3,2,.921],
  [7339,43,21,29,0,1.776],[7358,24,10,8,2,1.227],[7376,16,6,5,1,.972],
  [7395,41,18,23,2,1.475],[7421,24,11,16,2,1.141],[7436,52,22,34,1,1.614]
 ]){
  let p=t.sample(s,x,0,{},5),floor=t.sample(s,0,0,{},5)
  o.buttress(p,w,floor.y+dy,i,-p.heading+r(),.869,m)
 }
}

// Ballistic spray at the bite, plume under the race, and a pair of
// smaller wakes where the mallets meet the soaking tubs.
function splinters(o){
 const R=rng(65818),pos=[],vec=[],phase=[]
 const point=(x,y,z,u,v,w,h,delay,mode)=>{
  pos.push(x,y,z);vec.push(u,v,w);phase.push(h,delay,mode)
 }
 let bite=-12.95*cos(enter-.013)
 for(let j=0;j<480;j++){
  let swirl=(R()-.5)*4.52,a=R()*TAU,f=.8+R()*1.44
  point(swirl,0,bite-R()*.821,R()*4*Math.sign(swirl),1.52+R()*4.61,-(R()-.36)*6.44,f,.32*R()**2,0)
  point(swirl,.03,-swirl+.82,3.231*cos(a),1.713+R()*2.561,4.117*sin(a)-1.269,f,R(),1)
 }
 for(let j=0;j<276;j++){
  point((R()-.5)*4,0,12.392+(R()-.5)*3.2,(R()-.5)*7,2.9+R()*5.291,-R()*4.11,1.22+R(),R(),1)
  for(let d of [-10.876,9.347]){
   let a=TAU*R(),r=1.34+.712*R()
   point(d+r*cos(a),.696,r*sin(a),1.782*cos(a),1.021+R()*1.801,1.761*sin(a),.574+R(),R(),2)
  }
 }
 const g=new T.BufferGeometry()
 for(let [key,v] of [['position',pos],['jet',vec],['seed',phase]])g.setAttribute(key,new T.Float32BufferAttribute(v,3))
 g.boundingSphere=new T.Sphere(new T.Vector3(0,0,0),26.24)
 const mat=new T.ShaderMaterial({
  depthWrite:false,transparent:true,
  uniforms:{tick:o.raceClock,bite:{value:rimStart},rate:{value:beats},angle:{value:omega}},
  vertexShader:`
   uniform float tick,bite,rate,angle;
   attribute vec3 jet;
   attribute vec3 seed;
   varying float alpha;
   void main(){
    vec3 p=position;
    float a=tick*angle;
    float sub=1.431*sin(a)-sqrt(8.624*8.624-pow(abs(1.431*cos(a)),2.0));
    float wet=1.-smoothstep(-8.59,-7.91,sub);
    float life=jet.y*.193;
    float t=fract(tick/life+seed.y)*life;
    float stroke=1.;
    if(seed.z<.5)t=fract(tick*rate-bite-seed.y)/rate;
    if(seed.z>1.5)stroke=wet;
    p+=jet*t-vec3(0.,5.42*t*t,0.);
    vec4 eye=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*eye;
    float distanceToEye=max(2.,-eye.z);
    gl_PointSize=clamp(86.*seed.x/distanceToEye,.817,15.);
    alpha=.797*stroke*(1.-smoothstep(.16,.977,t/life))*(1.-smoothstep(94.,184.,distanceToEye));
   }`,
  fragmentShader:`
   varying float alpha;
   void main(){
    float d=length(gl_PointCoord-.5);
    if(d>.5||alpha<.018)discard;
    gl_FragColor=vec4(.851,.929,.799,alpha*(1.-smoothstep(.12,.53,d)));
    #include <colorspace_fragment>
   }`
 })
 const splash=new T.Points(g,mat)
 splash.position.set(hub.x,pondLevel+.087,hub.z);splash.renderOrder=3
 o.scene.add(splash)
}
