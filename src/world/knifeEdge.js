import * as T from 'three'
import {basic,geom,TAU} from '../util.js'
import {clamp,smooth,rng,mix} from '../data.js'
import {falls} from '../plough.js'
import {piece} from './fabrication.js'
import {icicle} from './hoarfrost.js'

const {abs,sin,cos,hypot,pow}=Math
// Ink settles into vertical slate laminae. A second wash follows slope
// rather than elevation so only the horizontal ledges carry heavy snow.
function scree(canvas){
 const m=basic('#fff',{map:canvas,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 washN;\n'+sh.vertexShader.replace('#include <begin_vertex>','washN=normal;\n#include <begin_vertex>')
  sh.fragmentShader='varying vec3 washN;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=siteXYZ;
   vec3 a=normalize(washN);if(a.y<0.)a=-a;
   vec3 face=normalize(cross(dFdx(p),dFdy(p)));if(face.y<0.)face=-face;
   vec3 norm=normalize(mix(a,face,.257));
   vec3 light=normalize(vec3(.54,.68,-.63));
   float snowSun=dot(light,norm);
   vec2 v=vec2(dot(p.xz,vec2(.774,.921))+.11*p.y,p.y-.17*p.z);
   vec2 u=vec2(dot(p.xz,vec2(.98,-.469))-.16*p.y,p.y+.37*p.x);
   float flow=texture2D(map,p.xz*.0097+p.y*vec2(.001,.002)).g;
   float slab=texture2D(map,v*vec2(.039,.032)+.061*flow).g;
   float grain=texture2D(map,u*vec2(.132,.037)+.083*slab).r;
   float stone=texture2D(map,vec2(.118*(v.x*.425+u.x*.607),u.y*.427)+.031*grain).g;
   float scratch=texture2D(map,u*vec2(.514,.11)+.082*stone).r;
   float glint=texture2D(map,p.xz*.33+.079*v+.16*scratch).r;
   float edge=texture2D(map,p.xz*.064+vec2(.117,.021)*p.y-.17*flow).g;
   float dapple=texture2D(map,vec2(.077*v.x-.014*v.y,.029*u.y+.07*slab)+.072*grain).r;
   float folds=sin(v.y*.243+5.12*grain+2.41*stone+.113*u.x+5.81*dapple)*.31+1.41*dapple-.76;
   float exposure=vColor.r;
   float weight=vColor.g;
   
   float cover=norm.y+.37*slab+.289*grain+.197*stone+.068*scratch+.233*weight+.048*folds+.227*(dapple-.42);
   float wool=smoothstep(.987,1.298,cover);
   float chalk=smoothstep(.25,.747,slab+.31*flow+.197*snowSun-.158+.13*edge);
   float ink=.12*flow+.29*grain+.21*stone+.179*scratch+.156*slab+.037*folds+.142*snowSun+.219*(dapple-.342);
   vec3 iron=mix(vec3(.008,.014,.036),vec3(.108,.171,.256),smoothstep(.173,.773,ink));
   iron*=.822+.206*glint+.296*dapple+.159*slab;
   vec3 frost=mix(vec3(.147,.224,.379),vec3(.795,.93,1.034),.12+.204*snowSun+.394*chalk+.156*slab+.238*edge);
   frost*=.752+.193*grain+.19*glint+.136*stone;
   vec3 shade=mix(iron,frost,wool);
   shade+=vec3(.041,.093,.174)*smoothstep(.079,.41,cover-.774)*(1.-wool);
   shade+=vec3(.129,.148,.171)*smoothstep(.714,.938,scratch+.102*glint)*smoothstep(.17,.931,weight);
   diffuseColor.rgb=shade*(.276+.796*exposure)*(.88+.101*glint+.106*stone);
  `).replace('#include <color_fragment>','')
 }
 m.customProgramCacheKey=()=>'moon-escapement'
 return m
}
// d measures height along a transverse section, starting on the outside
// of the parapet. Velocity traces and mesh use the same curved section.
export function profile(t,g,s){
 const w=t.sample(s),v=s-g.s,r=v/g.r,skirt=1-smooth(abs(v),g.r+39,g.r+(v<0?116:114))
 const A=.627*sin(.0371*s)+.367*cos(s*.085)+.223*sin(s*.1513)
 const B=.71*sin(s*.1931+.7)+.319*sin(s*.417)+.147*cos(s*.721)
 const strut=sin(.071*s+2.11*g.k)*.498+.261*cos(.253*s)+.237*sin(.1141*s)
 const fur=.6*cos(.944*s)+.27*sin(1.118*s)+.124*sin(2.37*s)
 const foot=.472+1.43*(1-smooth(abs(r),.364,1.34))
 return {w,s,g,skirt,A,B,strut,fur,r,foot}
}
export function altitude(p,d){
 const {s,A,B,r,fur,strut,g,skirt}=p
 const rib=sin(.347*s+.121*d+1.26*A)+.373*cos(.174*s-.427*d)
 const chute=1-smooth(abs(r+.257*sin(.036*d)*g.k)+.171*B,.166,.756)
 const knoll=.506*strut+.215*sin(.217*s+.094*d)+.261*B
 const shoulder=(.383+A*.448+.232*B+.351*strut)
 const ledge=5.18+4.78*(strut+.61)+1.38*B
 const scale=g.k>0?1:.887
 let y=.31+.176*d+1.28*sin(.323*d-.61*A)*smooth(d,1,19)+.183*B
 y+=smooth(d,.61,4.774+2.16*knoll)*(.28+.816*strut+.39*B+.081*fur)
 y+=smooth(d,ledge-3.7,ledge+1.8+knoll)*(6.76+3.82*knoll+2.66*shoulder)
 y+=smooth(d,15.88+5.33*A,25.78+4.981*A+2.264*B)*(15.2+11.35*knoll+4.37*B)
 y+=smooth(d,22.77+4.57*B,43.67+11.3*A)*(16.6+9.74*shoulder)
 y+=smooth(d,39.1+5.26*A,58.84+7.9*strut)*(14.7+7.41*B+4.63*strut)
 y+=smooth(d,59+11.1*B,83.2+11.33*strut)*(11.98+10.33*shoulder+24.3*Math.max(0,knoll))
 y+=smooth(d,2.692,14.71)*(.646*fur+.743*rib+.343*cos(.814*d+3.212*A))
 // Soft runout above the wall, steepening to a hanging mass of snow.
 const valley=.26+.066*fur+.274*knoll+.24*d+.0096*d*d+.411*B+.918*sin(.134*d-.49*A)+.377*rib
 y=mix(y,valley,clamp(chute*.855+.019)*smooth(d,.7,6.2)*(1-smooth(d,54,82)))
 y*=scale
 y+=smooth(d,56.8,89.2)*(8.46*strut+11.6*A+3.74*B+1.16*rib)
 y+=1.31*smooth(d,21,58)*sin(.41*d+.181*s+.76*strut)
 const tail=smooth(d,38,95)
 y*=1-.244*tail
 y-=smooth(abs(s-g.s),g.r*.893,g.r+101)*(.093+.515*tail)*Math.max(0,y)
 y+=tail*(9.52*sin(s*.017+g.k*.881)+8.73*sin(d*.121+1.31*A))
 y-=smooth(d,84+7*strut,133)*(158+16.6*A)
 const shoulderFade=smooth(abs(s-g.s),g.r+18,g.r+116)
 return mix(-42,y,clamp(1.-shoulderFade+.142*sin(.11*s+.023*d)*sin(3.1416*shoulderFade)))
}
export function position(p,d,h=0){
 const {g,w}=p
 const dx=g.k*((g.k<0?w.left:w.rightEdge)+d)
 return [w.x+dx*w.right,w.y+w.bank*(dx-g.k*d)+h+altitude(p,d),w.z+dx*w.sin]
}
const levels=[.391,.77,1.222,1.81,2.37,3.02,3.98,4.72,5.44,6.27,7.13,8.01,8.89,9.785,10.573,11.667,12.803,14.056,15.35,16.84,18.51,19.998,21.78,23.61,25.31,27.194,28.91,31.17,33.84,36.013,38.196,41.31,45.11,48.64,51.92,55.61,59.58,63.1,66.61,70.18,74.87,79.11,84.5,90.77,97.69,107,119,133,149]
function face(o,g,mat,min,max,j){
 const {at,t,pack,model}=o
 const vs=[],ix=[],uv=[],rgb=[]
 const n=Math.ceil((max-min)*.783),M=levels.length
 for(let i=0;i<=n;i++){
  let d=mix(min,max,i/n)
  for(let h=0;h<M;h++){
   const seam=(i===0||i===n)?0:.413
   const z=d+seam*sin(17.081*d+41.276*h)
   const p=profile(t,g,z),l=levels[h]+(h>1?.197:0)*sin(3.61*d+51.23*h)
   let v=position(p,l)
   let high=smooth(l,8,72)*(1-.77*(1-smooth(abs(p.r),.352,1.02)))
   let angle=1.379*p.strut+1.711*p.A+.787*sin(.273*d+1.22*p.B)+1.287*sin(.037*d+.113*l)
   let bulge=high*(3.43*p.B+6.53*angle+1.213*sin(2.88*d+1.614*l))
   let slide=high*(8.76*sin(.074*l+angle*.124)+2.43*sin(.179*l+.11*d)+3.371*sin(.211*d))
   v[0]+=g.k*p.w.right*bulge+p.w.sin*slide
   v[2]+=g.k*p.w.sin*bulge-p.w.right*slide
   if(!h)v[1]-=51
   let light=clamp(.679+.116*sin(z*.061+l*.113)+.061*p.strut+.027*p.fur+.113*smooth(l,4,29),.42,1)
   let snow=1-smooth(abs(p.r)+.238*p.strut,.147,1.051)
   vs.push(...v);uv.push(z*.02,l*.03);rgb.push(light,snow,1)
   if(i<n&&h<M-1){
    let a=i*M+h,b=a+1,c=a+M,e=c+1
    if(g.k<0)ix.push(a,b,c,c,b,e)
    else ix.push(a,c,b,b,c,e)
   }
  }
 }
 let name='snowFlank_'+g.s+'_'+j
 const obj=model[name]=pack.asset(geom(vs,ix,uv,rgb),mat)
 if(__DEV__)obj.tag=name
 at(obj,{x:0,y:0,z:0})
}
function rim(o,g){
 const {at,t}=o,R=rng(73912+g.s)
 for(let side of [-1,1]){
  const ends=[g.r*.529,g.r+76]
  for(let v=ends[0];v<ends[1];v+=4.6+R()*7.3){
   const s=g.s+v*side,p=profile(t,g,s)
   let count=1+Math.floor(3.22*R())
   for(let j=0;j<count;j++){
    const d=5.93+R()*8.11+j*(5.8+R()*7.17)
    const grow=profile(t,g,s+R()*4.71-1.89)
    const [x,y,z]=position(grow,d),size=.736+R()**2*1.283
    if(d<size*6.76||grow.skirt<.84)continue
    const lean=clamp((altitude(grow,d+1.82)-altitude(grow,d-1.28))*.119,-.12,.229)
    const kind=R()<.173?'tree_juniper':'tree_snowPine'
    at(kind,{x,y:y-.871*size-Math.abs(lean)*3.56,z},R()*TAU,size,size*(.927+.231*R()),size,lean)
   }
  }
 }
}
export function cliffs(o){
 const m=o.light.receive(scree(o.paper))
 for(const g of falls){
  for(let j=-2;j<2;j++)face(o,g,m,g.s+j*111,g.s+(j+1)*111,j)
  strata(o,g,m)
  rim(o,g)
 }
}

// Interlocking sheets of darker rock break the long outlines of the
// couloirs. In the lee of each brow, the icicles hang vertically.
function strata(o,g,mat){
 const {at,pack,t,model}=o,R=rng(114782+g.s)
 const vs=[],ix=[],uv=[],rgb=[],drops=[]
 function ledge(s,d,l,width,rise,tilt,near){
  const p=profile(t,g,s),w=p.w
  if(p.skirt<.61)return
  const [x,y,z]=position(p,d),steps=9+Math.floor(R()*4)
  const phase=.478*R(),angle=.412*(R()-.5)+tilt
  const skirt=Math.max(rise+7.63,8.704+width*.891)
  let base=vs.length/3
  const dir=R()<.33?-1:1
  const wall=R()*.154+.712
  const point=(a,r,h)=>{
   const oblong=1+.11*cos(3*a+phase)+.073*sin(5*a+.72)
   const along=oblong*r*cos(a)*l+.135*r*sin(a)*width+dir*h*.19
   const away=oblong*r*sin(a)*width+along*angle
   return [x+w.sin*along+g.k*w.right*away,y+h+along*tilt,z-w.right*along+g.k*w.sin*away]
  }
  const rings=[[-skirt,.73],[-.94,1.011],[rise*.876-.338,.816],[rise*.883,wall+.17],[rise*.965,wall+.144],[rise*1.013,wall*.684],[rise+.136,.006]]
  for(let [j,[h,r]] of rings.entries()){
   for(let a=0;a<steps;a++){
    const u=a*TAU/steps+phase
    const light=[.34,.607,.746,.711,.891,.944,1][j]*(.92+.16*R())
    const v=point(u,r*(.939+.11*R()),h+Math.min(.21,rise*.056)*(R()-.5))
    vs.push(...v);uv.push(.011*v[0],v[1]*.015);rgb.push(light,j>=4?.984:.033,1)
    if(j){
     let i=base+j*steps+a,k=base+j*steps+(a+1)%steps
     ix.push(i-steps,i,k-steps,k-steps,i,k)
    }
    if(j===4&&near&&sin(u)<-.61&&rise>1.716&&d<13.48&&R()<.746){
     for(let k=0;k<1+R()*4;k++){
      let a=u+(R()-.5)*.379
      let b=point(a,wall+.137,h)
      drops.push([...b,.061+.176*R(),.613+2.673*R()**2])
     }
    }
   }
  }
 }
 for(let side of [-1,1]){
  for(let i=0;i<25;i++){
   const s=g.s+side*(g.r*.573+3.819*i+1.41*R())
   const d=6.723+R()*9.31
   const change=.274*R()-.191
   let size=1.416+3.284*R()
   for(let j=0;j<2;j++)ledge(s+2.311*j,d+j*2.731,2.31+R()*4.373,Math.min(d*.636,2.11+2.286*R()),size*(.723+.512*j),change,true)
  }
  for(let i=0;i<24;i++){
   const s=g.s+side*(g.r*.461+4.146*i+4.3*R())
   const d=24+R()*34.71
   const change=.481*R()-.218
   let h=6.941+R()*13.114
   for(let j=0;j<2;j++)ledge(s+3.9*j,d-5.36*j,5.332+R()*6.31,3.32+R()*5.277,h*(1-.279*j),change,false)
  }
 }
 let name='bandedShale'+g.s
 const item=model[name]=pack.asset(geom(vs,ix,uv,rgb),mat)
 if(__DEV__)item.tag=name
 at(item,{x:0,y:0,z:0})
 piece(o,'blueLedges'+g.s,b=>{
  for(const [x,y,z,w,h] of drops)icicle(b,x,y,z,w,h,.033*R(),.04*R(),true,R()<.381)
 })
}
