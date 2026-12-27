import * as T from 'three'
import {clamp,smooth,mix} from '../data.js'
import {geom,mesh,basic,color} from '../util.js'

// Two watercourses, drawn backwards from the shore seen from the road.
// The western one has islands of emergent reed and silt between the piers.
export const wells=[
 // 东泉沿现主路的外岸转折，水面越过低湿的左路肩。
 [[463,-904,2],[458,-951,12],[464,-999,23],[480,-1052,36],[495,-1101,43],[514,-1148,47],[527,-1186,47],[548,-1233,47],[572,-1277,48],[611,-1301,53],[664,-1304,50],[717,-1301,43],[774,-1306,37],[817,-1292,31],[854,-1250,22],[862,-1202,14],[862,-1155,2]],
 [[-148,529,3],[-194,522,14],[-223,510,23],[-250,496,31],[-279,494,36],[-307,473,42],[-334,449,49],[-352,423,52],[-362,395,54],[-378,374,44],[-385,343,34],[-391,309,16],[-389,286,7],[-352,270,9],[-323,262,5]]
]
const waterbeds=wells.map(path=>{
 const data=[]
 const pt=(i,j)=>path[clamp(i,0,path.length-1)][j]
 let x=path[0][0],z=path[0][1],w=path[0][2]
 for(let i=0;i<path.length-1;i++)for(let v=.25;v<1.01;v+=.25){
  const q=path[i].map((b,k)=>{
   const a=pt(i-1,k),c=pt(i+1,k),d=pt(i+2,k)
   return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*b-a-3*c+d)))
  })
  let dx=q[0]-x,dz=q[1]-z,dr=q[2]-w
  data.push({x,z,w,dx,dz,dr,u:1/(dx*dx+dz*dz)})
  ;[x,z,w]=q
 }
 return data
})
export function springDistance(x,z){
 let east=x>0
 if(east?x<320||x>1015||z<-1453||z>-786:x<-501||x>-104||z<194||z>614)return 1e3
 let d=1000
 for(let v of waterbeds[east?0:1]){
  let a=x-v.x,b=z-v.z
  if(a*a+b*b>20500)continue
  let t=clamp((a*v.dx+b*v.dz)*v.u)
  let i=a-v.dx*t,j=b-v.dz*t
  d=Math.min(d,Math.sqrt(i*i+j*j)-v.w-t*v.dr)
 }
 if(d>85)return d
 if(!east){
  d=Math.max(d,9.26-Math.hypot(.661*(x+335)+.616*(z-409),.986*(x+335)-1.278*(z-409)))
  d=Math.max(d,7.43-Math.hypot(.694*(x+256)+.516*(z-512),.884*(x+256)-1.15*(z-512)))
 }
 return d+(east?.92:1.549)*(Math.sin(.085*x+.236*z)+.561*Math.cos(.235*x-.034*z))
}

export function seaOfSand(x,z,fromRoad,station,base,h,soil){
 const f=smooth(fromRoad,1.3,83)
 const run=x*.0417+z*.0381+1.623*Math.sin(x*.0173-z*.0149)+Math.cos(.0318*z+.01*x)*.791
 const notch=1-Math.abs(Math.cos(run*.5+.243*Math.sin(run)))
 const second=Math.sin(x*.0932+z*.0742+3.71*Math.sin(.029*x-.013*z))
 const crest=5.1+35*notch+1.821*second+6.781*Math.sin(.0117*x-.016*z)
 let steep=station>5400&&station<6750||station>587&&station<1246
 let field=mix(base,Math.max(.27,base*.367+crest*(steep?1.66:1.079)),f*.938)
 field=mix(field,h-.434+soil*1.32,1-smooth(fromRoad,1,13.96))
 let temple=station>34&&station<222||station>1214&&station<1752||station>3851&&station<4636
 if(temple){
  let e=smooth(station,4277,4377)*(1-smooth(station,4422,4513))
  field=mix(h+.031+(soil-.55)*.967,field,smooth(fromRoad,16+e*27,47+e*31))
 }
 const road=smooth(station,269,402)*(1-smooth(station,669,771))+smooth(station,2782,2877)*(1-smooth(station,3647,3737))+smooth(station,4658,4826)*(1-smooth(station,5311,5720))+smooth(station,5962,6113)*(1-smooth(station,6552,6719))
 if(road>0)field=mix(field,h-.12+.853*(soil-.351),road*(1-smooth(fromRoad,19.7,34.33)))
 let d=springDistance(x,z)
 if(d<64){
  let lip=d>0?d*(.216+soil*.083):-5.33*smooth(-d,0,14.86)+d*.147
  field=mix(-1.037+lip,field,smooth(d,3.21,60))
 }
 return field
}

export function sandInk(m,clock){
 m.onBeforeCompile=sh=>{
  sh.uniforms.sunWind=clock
  sh.fragmentShader='uniform float sunWind;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec3 p=siteXYZ;
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    if(n.y<0.)n=-n;
    vec2 wind=vec2(dot(p.xz,vec2(.74,.671)),dot(p.xz,vec2(-.671,.74)));
    vec2 paper=texture2D(map,wind*.022+vec2(.01,.003)*p.y).rg;
    float rust=texture2D(map,p.xz*.065+vec2(p.y*.039,.03*paper.r)).r;
    float sweat=texture2D(map,p.xz*.748).r;
    float chord=wind.x+p.y*.94+1.621*sin(wind.y*.347)+.877*cos(wind.y*.765+wind.x*.253);
    float wave=chord*6.746+3.851*paper.x;
    float antialias=1.-smoothstep(.214,2.764,fwidth(wave));
    float ripples=sin(wave)*.67+.313*cos(wave*2.08+.074*sunWind);
    float slope=dot(n,vec3(-.396,.629,.67));
    float dry=smoothstep(.12,.691,paper.x+.241*sweat);
    vec3 pigment=mix(vec3(.398,.092,.039),vec3(.957,.528,.167),.255+.94*slope);
    pigment=mix(pigment,vec3(1.,.846,.431),smoothstep(.423,.979,.77*slope+.242*dry+.195*paper.r));
    pigment*=.804+.276*rust+.178*sweat+.19*paper.r;
    pigment*=1.+antialias*ripples*(.075+.146*rust);
    pigment+=vec3(.407,.16,.079)*smoothstep(.716,.933,rust+.076*sweat);
    pigment*=mix(vec3(.737,.732,.816),vec3(1.),smoothstep(-1.,1.68,p.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,pigment,.854);
  `)
 }
 m.customProgramCacheKey=()=>'sand-grain-2'
}

// Only the bed can hold water. Each vertex records depth for translucent
// edges and pale mineral deposits, with strokes drawn in world space.
export function springWater({t,scene,clock,terrain}){
 if(t.id!==2)return
 const c=color('#80ceb7'),blue=color('#126874'),sand=color('#ecc674')
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.wtime=clock
  sh.vertexShader='varying vec3 bank;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    bank=position;
   `)
  sh.fragmentShader='varying vec3 bank;uniform float wtime;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=bank.xz;
   vec3 d=normalize(bank-cameraPosition);
   vec2 old=p;
   p+=vec2(.51*cos(p.x*.41+.945*p.y)+.449*sin(p.y*1.431+wtime*.643),.62*sin(p.y*.631+1.361*p.x+wtime*.523)+.121*cos(p.x*1.56-.78*p.y));
   float u=dot(p,vec2(.376,1.52));
   float a=sin(1.14*u+wtime*1.932+1.87*sin(p.x*.539+p.y*.729));
   float b=cos(dot(p,vec2(.829,-1.46))+wtime*1.549+a*.963);
   float h=sin(p.x*2.34+p.y*6.4+wtime*2.53+2.38*b+.417*sin(wtime*3.48+u));
   float g=pow(1.-max(0.,-d.y),3.1);
   float brush=sin(old.x*.718+old.y*.349+1.637*cos(.873*u+.261*wtime));
   float flake=smoothstep(1.27,1.94,h+b)*smoothstep(.12,.93,a)*(.5+.479*brush);
   flake*=1.-.753*smoothstep(.24,2.941,fwidth(old.x+.75*old.y));
   vec3 shade=diffuseColor.rgb*(.971+.112*a+.116*b+.058*h);
   shade=mix(shade,vec3(.839,.818,.417),.034+.156*g);
   diffuseColor.rgb=shade+flake*vec3(.781,.96,.611);
  `)
 }
 const bodies=[]
 for(let [x0,z0,W,H] of [[376,-1415,554,566],[-477,211,379,378]]){
  const step=3.19,w=Math.ceil(W/step),h=Math.ceil(H/step)
  let vs=[],ix=[],uv=[],rgb=[]
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   const x=x0+i*step,z=z0+j*step,d=springDistance(x,z)
   let depth=-1-terrain.at(x,z),a=c.clone().lerp(blue,smooth(depth,.214,3.67))
   a.lerp(sand,1-smooth(depth,-.463,.617))
   vs.push(x,-.968,z);uv.push(x,z);rgb.push(a.r,a.g,a.b)
   if(i<w&&j<h&&d<(x>380&&z<-939?32.45:7.5)){
    let k=j*(w+1)+i
    ix.push(k,k+w+1,k+1,k+1,k+w+1,k+w+2)
   }
  }
  let o=mesh(scene,geom(vs,ix,uv,rgb),m)
  o.name='泉湾'+x0;o.userData.noReflection=true
  // 倒影和泉底共享顶点、索引与岸线，避免赛道迁移后还在旧坐标投影。
  bodies.push({geo:o.geometry,y:-.968,box:[x0,z0,x0+W,z0+H],edge:springDistance})
 }
 return bodies
}
