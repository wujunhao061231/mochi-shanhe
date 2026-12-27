import * as T from 'three'
import {PI,TAU,V} from '../util.js'
import {skin} from '../craft.js'
import {rng,mix,smooth} from '../data.js'
import {beam,chain,carved,relief,jewel} from './toolkit.js'
import {skiff,foamUnderKeel} from './boats.js'
import {pond} from './lotus.js'
const straw='#b89b60',wood='#885833',rope='#473834',light='#f2d5a0',dark='#322b26',ochre='#785030',slate='#394c49',feather='#1d2a30'
const sin=Math.sin,cos=Math.cos
const signs=[-1,1]
const lever=7.935,pivot=2.755,beamH=3.175,side=4.904

function bird(b,x,y,z,k){
 let a=(u,h,w=0)=>[x+u*k,y+h,z+w]
 for(let i of signs)beam(b,a(.063,.01,i*.048),a(.011,.31,i*.06),.028,ochre,.038,4)
 jewel(b,x,y+.334,z,.328,.18,.163,feather,7,4)
 for(let i of signs){
  let u=i*.081
  b.quad(a(-.49,.257,u*.91),a(-.025,.464,u*1.66),a(.198,.412,u*1.85),a(.002,.211,u*1.672),'#2b3434')
 }
 chain(b,[a(.162,.353),a(.293,.559),a(.289,.712),a(.393,.812)],feather,.068,6)
 jewel(b,x+k*.39,y+.812,z,.122,.091,.086,'#283335',6,4)
 beam(b,a(.431,.811),a(.647,.786),.041,straw,.019,4)
 beam(b,a(-.118,.297),a(-.594,.19),.086,feather,.063,4)
}
function hand(b,x,y,z,pose){
 let a=(u,h,w)=>[x+u,y+h,z+w]
 for(let k of signs){
  let i=k*.224
  b.prism(x+i,y,z,.291,.123,.138,dark)
  chain(b,[a(i,.106,k*.036),a(i+.117,.516,k*.126),a(.006,.843,k*.11)],slate,.112,6)
 }
 beam(b,a(-.04,.671,0),a(.185,1.294,0),.336,slate,.245,9)
 beam(b,a(.021,.904,0),a(.064,.994,0),.332,dark,.309,8)
 beam(b,a(.195,1.199,0),a(.254,1.376,0),.425,'#a88950',.236,9)
 jewel(b,x+.273,y+1.517,z,.164,.211,.172,'#b88555',8,5)
 b.pole(x+.261,z,y+1.639,.257,.511,straw,.104,14,skin.sail)
 b.pole(x+.261,z,y+1.605,.042,.5,ochre,.506,14)
 for(let k of signs){
  let end=a(pose?.676:.533,pose?1.286:1.091,.152*k)
  chain(b,[a(.142,1.256,.239*k),a(.374,.978,.289*k),end],slate,.103,5)
  jewel(b,...end,.071,.082,.073,straw,6,3)
 }
}
function float(b){
 for(let j=-5;j<=5;j++){
  let z=j*.318
  beam(b,[-4.588-(j%2)*.23,.096,z],[4.484-.082*(j%3),.164,z],.172,j%2?straw:wood,.144,6,skin.wood)
 }
 for(let x of [-3.711,-1,1.677,3.757])b.clad(skin.wood,x,.224,0,.136,.094,3.78,dark)
 for(let j=0;j<21;j++)b.clad(skin.wood,-4+j*.396,.311,0,.382,.109,3.183,j%3===0?straw:wood)
 for(let k of signs){
  b.pole(pivot,k*.34,.346,2.991,.161,wood,.129,7)
  beam(b,[pivot+1.21,.396,k*.728],[pivot,2.78,k*.34],.108,ochre)
  beam(b,[pivot-1.61,.442,k*.58],[pivot,2.701,k*.34],.125,ochre)
  b.pole(-3.224,k*1.389,.394,2.06,.082,dark,.083,6)
  chain(b,[[-4.32,2.398,k*1.412],[-3.33,2.72,k*1.412],[-2.05,2.334,k*1.412]],wood,.076,5)
  b.pole(-3.407,k*1.608,-12,12.978,.113,dark,.111,7)
  b.pole(3.933,k*1.612,-12,13.31,.112,dark,.135,7)
 }
 relief(b,(u,v)=>[-4.598+2.88*u,2.274+sin(u*PI)*.434,3.418*(v-.5)],8,3,'#a7915d',skin.sail)
 b.lantern(-2.58,1.912,1.34,'#df582d',.652)
 beam(b,[pivot,beamH,-.624],[pivot,beamH,.624],.156,dark)
 hand(b,-.894,.423,.452,true)
 b.pole(-2.537,.168,.413,.649,.465,ochre,.57,11,skin.sail)
 b.pole(-2.537,.168,1.064,.094,.579,dark,.565,11)
 bird(b,3.848,1.314,1.631,-1)
 bird(b,-3.435,.98,-1.599,1)
}
function arm(b){
 beam(b,[-3.014,0,0],[lever,0,0],.216,wood,.097,7,skin.wood)
 beam(b,[lever-.08,0,0],[lever+.1,0,0],.143,dark,.137,7)
 for(let i=0;i<8;i++){
  let x=-2.734+i*1.428
  beam(b,[x,0,0],[x+.097,0,0],.237-i*.014,i<2?rope:light,.237-i*.014,7)
 }
 beam(b,[-2.324,0,-.784],[-2.324,0,.912],.067,rope)
}
function corner(x,z){
 return [x*side,-4.642+.43*(2-x*x-z*z)-2.775*(1-x*x)*(1-z*z),z*side]
}
function frame(b){
 b.pole(0,0,-.393,.432,.168,rope,.168,7)
 for(let i of signs)for(let k of signs){
  const list=[[0,-.241,0,.123],[i*2.26,-.566,k*2.26,.111],[i*4.121,-1.926,k*4.121,.064],[i*side,-3.426,k*side,.041]]
  carved(b,list,straw,.089,6,5,skin.wood)
  beam(b,list[3],corner(i,k),.031,rope,.029,4)
  jewel(b,i*side,-4.668,k*side,.134,.081,.126,'#af4b30',6,4)
 }
 for(let k of signs){
  for(let i=0;i<2;i++){
   let line=Array.from({length:11},(_,j)=>i?corner(k,j*.2-1):corner(j*.2-1,k))
   chain(b,line,rope,.046)
  }
 }
}
function whiteSail(b){
 skiff(b,false,true)
 b.pole(1.84,-.647,.582,12.257,.126,rope,.075,8)
 const cloth=(u,v)=>[1.84+(u-.727)*(8.01-3.772*v*v),2.717+v*(8.252+1.337*u)+.259*u*u,-1.179+.735*u+sin(PI*u)*.925*sin(PI*(.12+v*.821))]
 relief(b,cloth,10,9,(v,u)=>u<.109?'#aa8063':'#ede5c8',skin.sail)
 for(let i=0;i<9;i++)chain(b,Array.from({length:6},(_,n)=>cloth(n*.2,i/8)),i%4?'#927653':rope,i%4?.032:.067)
 for(let k of signs)beam(b,[1.84,12.733,-.647],[k*5.332,1.456,.24],.033,rope,.016,4)
 b.quad([1.84,12.762,-.647],[.421,12.682,-.562],[-1.217,12.154,-.397],[1.842,12.151,-.647],'#b54628',1,skin.cloth)
}
export function fishingModels(make,p,id){
 if(id!==4)return
 make('fisherRope',b=>beam(b,[0,0,0],[0,1,0],.032,rope,.032,5))
 make('fisherDock',float);make('fisherArm',arm);make('fisherFrame',frame)
 make('returnBoat',whiteSail)
 make('blackPunt',b=>skiff(b,false,true))
 make('heronPunt',b=>{
  skiff(b,false,true)
  hand(b,2.903,.623,-.03,false)
  for(let j of [-1,1])for(let m of [0,1,2])bird(b,-3.054+.944*m,.812+(2-m)*.074,j*1.189,j)
  beam(b,[3.491,1.743,.14],[6.629,-.349,.991],.041,wood,.066)
 })
 make('fisherMoor',b=>{
  for(let i=0;i<3;i++)b.pole(.173*i-.143,i%2*.19,-13,14.938-i*.292,.089,wood,.094,7,skin.wood)
  for(let j of [0,1])b.pole(.024,.086,1.003+j*.379,.084,.294,rope,.283,8)
  b.pole(-.151,.019,1.721,.183,.101,'#e7ded1',.104,6)
  bird(b,-.062,1.924,.046,1)
 })
}

function weave(pack,clock){
 const grid=new T.PlaneGeometry(2,2,18,18)
 const pos=grid.attributes.position
 for(let i=0;i<pos.count;i++)pos.setXYZ(i,...corner(pos.getX(i),pos.getY(i)))
 const mat=new T.ShaderMaterial({
  uniforms:{rain:clock},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   varying vec2 v;
   varying vec3 ray;
   varying float h;
   void main(){
    v=uv;
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    ray=p.xyz-cameraPosition;
    h=p.y;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`
   varying vec2 v;
   varying vec3 ray;
   varying float h;
   uniform float rain;
   void main(){
    vec2 q=vec2(v.x+v.y,v.y-v.x)*27.;
    vec2 d=abs(fract(q-.5)-.5);
    vec2 r=1.-smoothstep(vec2(.013),vec2(.039)+.82*fwidth(q),d);
    float stroke=max(r.x,r.y);
    float fog=1.-smoothstep(56.,162.,length(ray));
    float spec=.5+.5*cos(q.x*.6+rain*2.73+8.2*v.y);
    float water=smoothstep(-2.16,-1.85,h);
    vec3 col=mix(vec3(.12,.093,.065),vec3(.061,.126,.094),.52*spec+.48*water);
    gl_FragColor=vec4(col,fog*(.132+.287*stroke+.086*spec)*water);
    #include <colorspace_fragment>
   }`
 })
 let set=pack.asset(grid,mat);set.animated=true;set.reach=186
 return set
}
export function riverLife({t,at,pack,clock,terrain,clear,mark,near,model}){
 const {fisherArm:post,fisherFrame:bow}=model,cloth=weave(pack,clock),boats=[],rigs=[],foam=foamUnderKeel(pack,clock),R=rng(438893)
 const rope=model.fisherRope,drops=rainDrain(pack,clock)
 post.animated=bow.animated=rope.animated=true
 function lift(s,x,yaw,scale=1,f=1){
  let p=t.sample(s,x,0,{},f)
  p.y=-2
  let a=-p.heading+yaw,dx=cos(a),dz=-sin(a)
  const obj=(m,d,h,y=0)=>{
   let q={x:p.x+dx*d*scale,y:p.y+h*scale,z:p.z+dz*d*scale}
   at(m,q,a,scale,scale,scale,y)
   return m.data[m.data.length-1]
  }
  at('fisherDock',p,a,scale)
  at(foam,{...p,y:-1.971},a,4.571*scale,1,1.688*scale)
  for(let j=0;j<=4;j++)mark({x:p.x+dx*j*scale*3.2,z:p.z+dz*j*scale*3.2},4.418*scale)
  let pole=obj(post,pivot,beamH,.43),frame=obj(bow,pivot+lever,beamH),net=obj(cloth,pivot+lever,beamH)
  frame.b.radius+=7.1;net.b.radius+=7.1;pole.b.radius+=3.2
  let cord=obj(rope,0,1.7),drip=obj(drops,pivot+lever,beamH)
  cord.b.radius+=4;drip.b.radius+=7.1
  rigs.push({p,dx,dz,a,pole,frame,net,cord,drip,scale,beat:R()*6.28})
 }
 // Three spanned lifts in deeper water, with the long end of each
 // lever reaching into the river, well clear of the submerged road.
 lift(461.2,29.8,2.763,1.149)
 lift(541,-26.6,-.111,1.064)
 lift(665.7,29.157,3.662,1.328)
 lift(5154,43.516,-2.364,1.18,0)
 lift(6478,-53.267,-.504,1.213,0)
 function boat(m,s,x,yaw,z=1,f=0,drift=0){
  let p=t.sample(s,x,0,{},f),a=-p.heading+yaw
  let ds=7.623*z+drift
  if(!clear.rim(p,ds)||near(p,ds*.864))return false
  for(let j of [-1,0,1])if(terrain.at(p.x+j*cos(a)*ds,p.z-j*sin(a)*ds)>-2.064)return false
  mark(p,ds*.89);p.y=-2.038
  let k=model[m]
  at(m,p,a,z)
  at(foam,{...p,y:-1.97},a,5.42*z,1,1.338*z)
  if(drift){
   k.animated=foam.animated=true
   let ship=k.data[k.data.length-1],wake=foam.data[foam.data.length-1]
   ship.b.radius+=drift;wake.b.radius+=drift
   boats.push({ship,wake,x:p.x,z:p.z,dx:cos(a)*drift,dz:-sin(a)*drift,phase:R()*TAU})
  }
  return true
 }
 const black='blackPunt',sail='returnBoat',heron='heronPunt'
 // Lower route. A cormorant skiff and a willow-framed view ahead, then
 // a flotilla as the river widens toward the main channel.
 for(let [s,x,m,a,z] of [[418,21,sail,1.089,1.237],[466,-17,heron,1.842,1.073],[502,15.86,black,1.24,1.161],[541,43,sail,2.874,1.635],[572,19.486,heron,-1.971,1.123],[631,-17.384,sail,.868,1.192],[661,-41.72,black,2.117,1.623],[701,18.736,black,1.72,1.146],[738,27.82,sail,-1.48,1.631]]){
  boat(m,s,x,a,z,1)
 }
 for(let [s,x,m,a,z,f=0] of [[314,-24,black,1.172,1.335],[499,-24,sail,-1.435,1.537],[534,23,sail,2.182,1.343],[726,-19.4,heron,.966,1.41],[972,24.62,sail,.721,1.339],[1031,32,black,1.38,1.438],[1219,-26,black,1.653,1.2],[3361,19.2,heron,.894,1.127],[3331,-26.431,black,.921,.963],[3513,21.4,sail,1.672,1.364],[3661,-18,black,1.727,1.36],[5042,-23,sail,1.427,1.27,4],[5153,21.42,heron,1.862,1.288,4],[5261,-41.2,black,2.853,1.565,4],[5558,32.36,sail,1.671,1.484],[5681,-26.718,heron,-1.301,1.41],[6571,-33,black,.624,1.079],[6902,-21.1,sail,-.883,1.259],[6951,-29,sail,-1.436,1.326]])boat(m,s,x,a,z,f)
 for(let [s,e,k,d,group,bearing] of [[365,1041,-1,35,0,1.66],[465,816,1,51,0,1.09],[972,1186,1,48,0,2.183],[1452,2224,1,36,0,.513],[3235,3678,1,39,0,2.19],[4601,4986,1,38,1,.682],[5016,5752,-1,77,1,2.55],[5291,5728,1,34,2,1.88],[6362,6934,-1,43,2,.83],[7051,7390,1,36,0,1.671]]){
  for(let u=s;u<e;u+=22+R()*59)for(let j=0;j<5+group*3;j++){
   let x=k*(d+R()*121),m=R()<.291+group*.17?sail:R()<.537?'ferry':black
   if(m===black&&R()<.326)m=heron
   let z=.813+R()*.82+group*.142
   boat(m,u+R()*71.692,x,bearing+(R()-.5)*1.522,z,0,j%3===1?6.623+R()*7.48:0)
  }
 }
 for(let [s0,s1,x,f] of [[198,277,-15,0],[447,533,9.817,1],[541,629,10.67,1],[488,565,-10.823,1],[643,717,-11.481,1],[731,807,16.245,1],[1158,1307,-14.28,0],[1952,2173,16,0],[3021,3148,16.582,0],[3168,3386,14.449,0],[3266,3491,-12.35,0],[3458,3673,14.25,0],[3681,3773,-14.56,0],[5187,5294,-13.864,4],[5341,5554,14.829,0],[5561,5643,-16.643,0],[6522,6671,-15.96,0],[6968,7126,-16.539,0],[7114,7161,16.17,0]]){
  pond(at,t,terrain,clear,s0,s1,x,f,1.247)
  if(f===1||s0>=3000&&s0<4000)pond(at,t,terrain,clear,s0+15,s1,x*1.396,f,1.052)
 }
 for(let [s0,s1,x,f] of [[471,563,9.063,1],[593,718,-9.36,1],[3273,3443,-12.217,0],[5451,5641,14.2,0]]){
  for(let s=s0;s<s1;s+=14+R()*31){
   let p=t.sample(s,x,0,{},f)
   if(terrain.at(p.x,p.z)>-2.05||!clear.rim(p,1.027))continue
   p.y=-2;at('fisherMoor',p,TAU*R(),.757+R()*.448)
  }
 }
 const matrix=new T.Object3D(),up=V(0,1,0),path=V()
 const place=(x,y,z,yaw,roll,sz,record)=>{
  matrix.position.set(x,y,z)
  matrix.rotation.set(0,yaw,roll,'YXZ')
  matrix.scale.setScalar(sz);matrix.updateMatrix()
  record.mat.copy(matrix.matrix)
 }
 return (time,race)=>{
  for(let [i,{p,dx,dz,a,pole,frame,net,cord,drip,scale,beat}] of rigs.entries()){
   let period=.678*time+beat
   let age=i>2?99:(race?.t||0)-(race?.fishRuns?.[[0,1,3][i]]?.at??-99)
   let move=smooth(age,0,.791)*(1-smooth(age,1.527,2.755))
   let angle=.043+.813*mix(smooth(.5-.5*cos(period),.141,.853),1,move)
   let x=p.x+dx*pivot*scale,z=p.z+dz*pivot*scale,y=p.y+beamH*scale
   place(x,y,z,a,angle,scale,pole)
   let arm=cos(angle)*lever*scale
   place(x+dx*arm,y+sin(angle)*lever*scale,z+dz*arm,a,0,scale,frame)
   net.mat.copy(frame.mat);drip.mat.copy(frame.mat)
   // A taut lanyard joins the fisher's hands to the short arm.
   let rx=-.218*scale,rz=.452*scale
   matrix.position.set(p.x+dx*rx-dz*rz,p.y+1.709*scale,p.z+dz*rx+dx*rz)
   let r=-2.324*scale*cos(angle)
   path.set(x+dx*r-dz*rz,y-2.324*sin(angle)*scale,z+dz*r+dx*rz).sub(matrix.position)
   matrix.scale.set(scale,path.length(),scale)
   matrix.quaternion.setFromUnitVectors(up,path.normalize())
   matrix.updateMatrix()
   cord.mat.copy(matrix.matrix)
  }
  for(let {ship,wake,x,z,dx,dz,phase} of boats){
   let travel=sin(time*.092+phase)
   for(let k of [ship,wake]){
    k.mat.elements[12]=x+dx*travel
    k.mat.elements[14]=z+dz*travel
   }
  }
 }
}

// Water caught in the weave drains below it. Each filament begins at a
// knot of the actual pouch and is clipped by the world-space water line.
function rainDrain(pack,clock){
 let g=new T.BufferGeometry(),pos=[],uv=[],ix=[],R=rng(437230)
 for(let i=0;i<223;i++){
  let a=corner(R()*1.96-.98,R()*1.96-.98),j=pos.length/3
  for(let [u,v] of [[-1,0],[-1,1],[1,1],[1,0]]){pos.push(...a);uv.push(u,v)}
  ix.push(j,j+1,j+2,j,j+2,j+3)
 }
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(ix)
 let mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  uniforms:{rain:clock},
  vertexShader:`
   uniform float rain;
   varying float alpha;
   void main(){
    vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
    float r=fract(position.x*13.2+position.z*3.787);
    float u=fract(r*5.491+rain*(1.21+r));
    p.y-=3.94*u*u+uv.y*(.224+r*.651);
    vec4 q=viewMatrix*p;
    q.x+=uv.x*(.009+r*.012);
    alpha=.414*smoothstep(-2.08,-1.94,p.y)*(1.-smoothstep(47.,95.,abs(q.z)));
    gl_Position=projectionMatrix*q;
   }`,
  fragmentShader:`
   varying float alpha;
   void main(){gl_FragColor=vec4(.90,.97,1.,alpha);}
  `
 })
 let set=pack.asset(g,mat)
 set.reach=112;set.animated=true
 return set
}
