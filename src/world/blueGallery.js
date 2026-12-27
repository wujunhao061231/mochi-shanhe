import * as T from 'three'
import {PI,TAU,geom,mesh,texture,color,imgs,basic} from '../util.js'
import {clamp,smooth,mix,rng} from '../data.js'
import {piece} from './fabrication.js'
import {ridgeAt} from './azureLedge.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {skin} from '../craft.js'

const {sin,cos,abs,pow,max,min}=Math
const pair=[-1,1]
const jade='#297973',blue='#1f6073',red='#b04122',seal='#ce6027',wood='#863826',dark='#452827'
const sage='#91ac89',ink='#192e39',milk='#ffe7be',brass='#dfa753',silver='#b7c6b6',slate='#3c4c51'
export const blueBays=[[6113,6197,7],[6216,6324,9]]
const hinge=(b,x,k,mode)=>{
 let base=mode?blue:jade
 b.clad(skin.brick,x,-24,0,1.936,23.81,2.171,slate,.916,.78)
 b.clad(skin.brick,x,-.347,0,1.813,.684,1.789,silver,1,.934)
 b.pole(x,0,.285,.676,.811,sage,.652,8)
 b.pole(x,0,.886,.171,.731,brass,.783,8)
 b.pole(x,0,1.05,6.973,.537,wood,.489,12,skin.wood)
 for(let [y,h,c,r] of [[1.05,.4,ink,.597],[1.481,.13,brass,.568],[1.623,.667,base,.565],[2.281,.125,brass,.553],[6.208,.132,brass,.526],[6.376,.683,base,.541],[7.059,.17,brass,.548]])b.pole(x,0,y,h,r,c,r,10)
 // Bracket arms overlap in alternating directions. The first brace
 // springs out of the post, the outer pairs support the projecting eave.
 for(let j=0;j<4;j++){
  let h=7.111+.354*j,w=1.437+j*.916,l=1.017+.862*j
  b.clad(skin.wood,x,h,0,w,.291,.671,j%2?red:base)
  b.clad(skin.wood,x,h+.037,0,.717,.356,l,j%2?base:wood)
  for(let s of pair){
   let d=x+s*(w*.5-.199)
   b.prism(d,h+.273,0,.511,.173,.806,j%2?brass:jade)
   b.prism(x,h+.256,s*(l*.5-.166),.821,.186,.424,seal)
  }
 }
 for(let s of pair){
  let z=s*.506
  const p=(d,y)=>[x-k*d,y,z]
  chain(b,[[...p(.023,5.463),.271],[...p(.898,5.767),.241],[...p(2.287,7.116),.298],[...p(3.58,8.448),.237]],base,.162,7)
  chain(b,[[...p(.151,5.619),.059],[...p(.916,5.892),.054],[...p(2.148,7.121),.062],[...p(3.612,8.547),.041]],brass,.093,5)
  chain(b,[[...p(1.613,6.457),.134],[...p(2.671,6.771),.184],[...p(3.046,7.211),.133],[...p(2.844,7.532),.065],[...p(2.679,7.191),.04]],seal,.13,6)
  beam(b,[x,5.958,z],[x,8.331,s*3.82],.192,red,.269,6)
 }
 beam(b,[x,8.33,0],[x+k*3.034,9.477,0],.201,ink,.144,6)
 const d=x-k*3.086
 b.pole(d,0,7.11,1.495,.047,dark,.062,5)
 b.lantern(d,6.675,0,mode?'#fff2ac':'#f85d28',1.162)
}

function ribs(b,mode){
 let under=mode?jade:blue
 for(let k of pair){
  let x=12.361*k
  hinge(b,x,k,mode)
  beam(b,[k*12.91,9.372,0],[k*.086,12.996,0],.344,red,.32,6,skin.wood)
  beam(b,[k*9.23,8.795,0],[k*7.137,10.93,0],.162,brass,.221,6,skin.wood)
  for(let j=0;j<4;j++){
   let u=(1.124+2.159*j)*k
   b.prism(u,9.612,0,.336,2.876-.566*j,.533,red)
   b.prism(u,9.543,0,.617,.231,.847,brass)
  }
  for(let s of pair){
   const q=(d,h)=>[k*d,h,s*.41]
   chain(b,[q(2.321,9.698),q(4.954,10.541),q(6.341,10.339),q(7.072,9.351)],under,.161,5)
   for(let j=0;j<6;j++){
    let p=1.601+1.18*j
    chain(b,[q(p-.513,9.577),q(p,10.404),q(p+.514,9.577)],brass,.072,4)
   }
  }
 }
 b.prism(0,8.424,0,28.609,.134,1.102,brass)
 b.clad(skin.lintel,0,8.562,0,28.829,.819,1.183,under,1.113)
 b.prism(0,9.387,0,28.831,.16,1.041,seal)
 b.clad(skin.wood,0,10.763,0,14.97,.36,.634,wood)
 if(!mode)return
 b.clad(skin.rail,0,7.933,0,9.047,.648,1.292,under)
 for(let k of pair){
  b.prism(0,7.839,k*.713,8.567,.081,.099,brass)
  for(let j of pair){
   let x=j*4.717
   jewel(b,x,8.583,k*.611,.48,.544,.143,seal,8,5)
   jewel(b,x,8.583,k*.712,.197,.241,.159,brass,8,5)
  }
 }
}
export function galleryKit(make){
 make('qingBeam',b=>ribs(b,0))
 make('qingOuter',b=>ribs(b,1))
 make('qingWindow',b=>{
  // View the landscape through a double concentric opening with a
  // diagonal wood lattice above and below the line of sight.
  for(let i=0;i<16;i++){
   const v=i*TAU/16+PI/16,u=v+TAU/16
   const f=(a,scale,x)=>[x,4.749+3.264*sin(a)*scale,4.15*cos(a)*scale]
   for(let [r,w,c,x] of [[1,.179,red,0],[.932,.059,brass,.041],[1.173,.127,jade,.033]])beam(b,f(v,r,x),f(u,r,x),w,c,w,6)
   beam(b,f(v,1,0),f(u,1.17,0),.071,jade,.09,4)
  }
  for(let k of pair){
   b.prism(0,4.717+k*3.528,0,.465,.174,12.224,red)
   for(let j=0;j<4;j++){
    let z=k*(5.582-.397*j)
    b.prism(0,1.264,z,.18,j>2?1.448:6.977,.116,j%2===0?red:brass)
    if(j>2)b.prism(0,6.793,z,.178,1.357,.122,red)
   }
  }
 })
 make('cloudLintel',b=>{
  b.prism(0,8.36,0,29.68,.32,2.37,red)
  b.clad(skin.lintel,0,8.68,0,29.862,.754,2.12,blue)
  b.prism(0,9.418,0,30.48,.243,2.262,brass)
  b.roof(0,9.622,0,32.377,7.816,4.86,ink,silver,true,.697)
  for(let i of pair){
   let x=11.089*i
   chain(b,[[x,14.437,0,.384],[x+i*.883,14.743,0,.441],[x+i*1.536,15.36,0,.278],[x+i*1.605,16.072,0,.113]],brass,.2,7)
   for(let j=0;j<4;j++)b.prism(i*(14.826-j*.718),9.637+.026*j,2.541,.256,.118,1.756,j%2?wood:jade)
  }
 })
}

function canopy(o,from,to,n,idx){
 const {t,at}=o
 const pitch=(to-from)/n
 for(let j=0;j<=n;j++){
  const s=from+j*pitch,q=t.sample(s)
  const end=!j||j===n
  at(end?'qingOuter':'qingBeam',q,-q.heading,1,1,1,q.bank,q.pitch)
  if(end)at('cloudLintel',q,-q.heading,1,1,1,q.bank,q.pitch)
  if(j<n)for(let k of pair){
   if(k>0&&(j+idx)%3!==0)continue
   let p=t.sample(s+pitch*.5,12.772*k)
   at('qingWindow',p,-p.heading,1,1,1-12.772*k*p.curve,p.bank,p.pitch)
  }
 }
 t.shelters.push({s:(from+to)*.5,back:.5*(to-from),front:.5*(to-from),h:7.821,route:0})
 piece(o,'青廊'+from,b=>{
  const line=(j,u,v,x,h,c,layer=skin.wood,r=.53)=>{
   const d=from+pitch*j/4,e=d+pitch/4
   let l=ridgeAt(t,d,u,v),a=ridgeAt(t,e,u,v),q=ridgeAt(t,e,x,h),z=ridgeAt(t,d,x,h)
   let w=Math.hypot(x-u,h-v)*.414
   b.quad(l,a,q,z,c,r+.38,layer,[0,0,1,0,1,w,0,w])
  }
  for(let j=0;j<n*4;j++)for(let k of pair){
   const panel=(x,h,u,v,c,layer,r)=>line(j,k*x,h,k*u,v,c,layer,r)
   const skylight=(j%8===5||j%8===6)&&j>3&&j<n*4-3
   panel(10.438,-1.168,14.279,-1.136,slate,skin.brick)
   panel(14.279,-1.136,14.279,.043,slate,skin.rock)
   panel(14.279,.043,10.941,.034,silver,skin.brick)
   panel(12.3,.116,12.3,1.095,ink,skin.rail)
   panel(12.179,1.093,12.683,1.093,red,skin.wood)
   panel(12.16,8.417,12.16,9.814,red,skin.lintel)
   panel(11.967,8.491,12.897,8.491,brass,skin.wood)
   panel(11.867,9.906,14.941,9.209,wood,skin.wood)
   panel(14.941,9.208,15.661,9.333,sage,skin.brick)
   panel(15.661,9.333,15.571,9.619,jade,skin.lintel)
   // Shallow eave, steepening towards the central purlin. Every other
   // bay contains an open lantern well with a projecting bronze rim.
   let roof=x=>9.494+.082*(15.67-x)+.0101*(15.67-x)**2
   for(let m=0;m<6;m++){
    if(!m&&skylight)continue
    let u=m*2.612,x=(m+1)*2.612
    panel(u,roof(u),x,roof(x),blue,skin.tile,.631)
    panel(u,roof(u)-.266,x,roof(x)-.266,m%2?'#5f3625':'#613d2a',skin.wood,.568)
    panel(x,roof(x)-.493,x,roof(x)-.231,m%3===0?brass:jade)
   }
   if(skylight){
    panel(2.611,roof(2.611)-.46,2.611,roof(2.611)+.171,brass)
    const d=from+pitch*j/4
    for(let u of [d,d+pitch/4])beam(b,ridgeAt(t,u,0,roof(0)),ridgeAt(t,u,k*2.611,roof(2.611)),.23,brass,.218,6)
   }else panel(.182,roof(0)-.297,.182,roof(0)+.29,ink,skin.wood)
  }
 })
}
export function buildGallery(o){
 for(let i=0;i<blueBays.length;i++)canopy(o,...blueBays[i],i)
 embroidery(o);windows(o)
}

function embroidery(o){
 const vertices=[],colors=[],uv=[],indices=[],threads=[]
 const {t,scene,clock}=o
 const R=rng(844663)
 for(let [start,end,n] of blueBays){
  // The two selvedges are pinned to the same crossbeams as the purlin.
  // Only the folded scarf between them is caught by the air.
  for(let j=0;j<n;j++)for(let k of pair){
   if(k>0&&(j%2===0))continue
   let pos=start+j*12,turn=R()*TAU,bottom=vertices.length/3
   let m=21,r=13,w=k>0?.961:1.206,quiet=j%3===0
   let c=quiet?color('#ebc18a'):k>0?color('#bf4126'):color('#268778')
   for(let i=0;i<=m;i++)for(let a=0;a<=r;a++){
    const u=i/m,v=a/r,s=pos+u*12,hang=sin(PI*u),fall=hang*(quiet?1.327:2.178)
    const x=k*(9.391+.361*hang+.172*sin(11*u+.854*v))
    let h=8.453-fall-(w+.173*sin(15.42*u+turn))*v-.251*v*v
    const p=t.sample(s,x,h)
    const b=bottom+i*(r+1)+a
    vertices.push(p.x,p.y,p.z)
    colors.push(c.r,c.g,c.b)
    uv.push(u,v);threads.push(p.right*k,p.sin*k,turn,hang)
    if(i<m&&a<r)indices.push(b,b+1,b+r+1,b+1,b+r+1,b+r+2)
   }
  }
 }
 let g=geom(vertices,indices,uv,colors)
 g.setAttribute('cord',new T.Float32BufferAttribute(threads,4))
 const m=new T.ShaderMaterial({
  transparent:true,depthWrite:false,vertexColors:true,forceSinglePass:true,side:T.DoubleSide,
  uniforms:{beat:clock},vertexShader:`
   uniform float beat;
   attribute vec4 cord;
   varying vec2 tex;
   varying vec3 dye;
   varying float depth;
   void main(){
    float u=uv.x,v=uv.y;
    float phi=cord.z+u*12.19-beat*3.81;
    float wind=.521*cos(phi+v*.746)+.382*sin(7.47*u-2.38*beat+cord.z);
    float bend=cord.w*(.72+.854*v);
    vec3 p=position;
    float distance=length(p-cameraPosition);
    float draft=1.-smoothstep(6.,30.,distance);
    p.xz+=cord.xy*(bend*(wind*.466+.497*draft-.461)+.133*sin(phi+v*4.)*v);
    p.y+=bend*(.426*wind+.751*draft);
    vec4 view=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*view;
    depth=-view.z;
    tex=uv;
    dye=color*(.847+.293*wind+.46*pow(.5+.5*sin(31.3*u-4.*v-beat),2.));
   }`,fragmentShader:`
    varying float depth;
    varying vec2 tex;
    varying vec3 dye;
    void main(){
     float a=tex.x,b=tex.y;
     float edge=min(b,1.-b);
     float selvage=1.-smoothstep(.025,.033,edge);
     float hem=1.-smoothstep(.005,.013,abs(edge-.082));
     vec2 turn=vec2(fract(a*7.)-.5,b-.5);
     vec2 swirl=turn*vec2(1.42,.89);
     float petal=length(swirl)-.19-.053*cos(6.*atan(swirl.x,swirl.y));
     float thread=(1.-smoothstep(.013,.029,abs(petal)))*.633;
     float line=(1.-smoothstep(.018,.039,abs(b-.54-.16*sin(43.98*a))))*.683;
     float gold=max(max(selvage,hem),max(thread,line));
     vec3 col=mix(dye,vec3(1.,.687,.219),gold);
     gl_FragColor=vec4(col,(.768+.183*gold)*(1.-smoothstep(68.,143.,depth)));
     #include <colorspace_fragment>
    }`
 })
 mesh(scene,g,m).renderOrder=2
}

function windows(o){
 const {scene,t,clock}=o
 const vertices=[],colors=[],uv=[],indices=[],phase=[]
 const R=rng(3914)
 function sheet(s,axis,dx,x0,x1,y0,y1,w0,w1,depth,amount,c){
  let base=vertices.length/3
  for(let i=0;i<=8;i++)for(let k of pair){
   let u=i/8,x=mix(x0,x1,u),w=mix(w0,w1,u),v=axis?k*w:0
   let q=t.sample(s+u*dx+v,x+(axis?0:k*w),mix(y0,y1,u))
   vertices.push(q.x,q.y,q.z);uv.push(k,u)
   colors.push(c.r,c.g,c.b)
   phase.push(depth,amount)
   let j=base+i*2
   if(i&&k===1)indices.push(j-2,j-1,j,j,j-1,j+1)
  }
 }
 let amber=color('#ffe59b'),linen=color('#ebffdb')
 for(let [start,end,n] of blueBays){
  let flow=start<6200?1:-1
  for(let j=0;j<n;j++){
   let s=start+12*j+5
   if((j+flow)%3!==0)for(let u=0;u<3;u++){
    let x=11.789+R()*.347,r=1.126+2.343*R()
    sheet(s+u*1.562,1,9.026,x,-4.121+u,8.171-1.046*u,.076,r*.637,r,angle(),.143-u*.021,amber)
   }
   if(j%2===1){
    sheet(s+3.49,0,3,1.62,-4.31,12.16,.055,1.46,3.427,angle(),.187,linen)
    sheet(s+4.61,0,3.723,.31,-5.131,12.18,.068,1.167,3.977,angle(),.146,amber)
   }
  }
 }
 function angle(){return R()*TAU}
 const g=geom(vertices,indices,uv,colors)
 g.setAttribute('air',new T.Float32BufferAttribute(phase,2))
 const m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,vertexColors:true,
  uniforms:{hour:clock},
  vertexShader:`
   varying vec2 tex,mist;
   varying vec3 hue;
   varying float depth;
   attribute vec2 air;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    depth=-p.z;mist=air;tex=uv;hue=color;
   }`,
  fragmentShader:`
   uniform float hour;
   varying vec2 tex,mist;
   varying vec3 hue;
   varying float depth;
   void main(){
    float trans=pow(max(0.,1.-abs(tex.x)),1.217)*smoothstep(.0,.125,tex.y)*(1.-smoothstep(.632,1.05,tex.y));
    float edge=tex.x+tex.y*.056;
    float streak=.568+.226*sin(31.*edge+mist.x+hour*.161)+.132*cos(65.*edge-mist.x+hour*.311);
    float a=trans*streak*mist.y*smoothstep(.781,4.732,depth)*(1.-smoothstep(65.,129.,depth));
    gl_FragColor=vec4(hue,a);
    #include <colorspace_fragment>
   }`
 })
 mesh(scene,g,m).renderOrder=3
}
