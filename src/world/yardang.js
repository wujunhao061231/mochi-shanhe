import * as T from 'three'
import {basic,TAU} from '../util.js'
import {rng,mix,smooth} from '../data.js'
const {sin,cos,pow,abs}=Math
const patina=['#bd6745','#bc6d4a','#d88b55','#efa970','#eca862','#ac6150','#c77547','#d6925b','#b3653e','#b36b52','#ba6d46','#ce885d','#da9663','#df9758','#e7a765','#dc9959','#ecb869','#ffd796']
// A windward shelf and a blown-out lee. Each hard bed overhangs its
// softer base. Joint lines persist through several layers and die out
// under the sloping cap, so beds can be read from a racing camera.
export function yardang(b,variant){
 const R=rng(26183+variant*783)
 const tuples=[
  [[0,0,1,.69,1,0],[.19,.61,.61,.29,.68,.35],[-.38,-.51,.38,.38,.48,-.74]],
  [[0,.07,.96,.67,1,-.29],[-.32,-.18,.45,.87,.84,.07],[.63,-.068,.47,.441,.58,.946]],
  [[0,.06,.78,.672,.821,.05],[.19,-.17,.43,.57,1,.833],[.54,.37,.42,.434,.574,.721],[-.63,.13,.58,.37,.427,-.43]],
  [[0,-.087,.997,.49,.67,.07],[-.26,.042,.731,.632,1,.366],[.645,.029,.47,.342,.82,.089],[-.69,-.21,.45,.281,.731,.191]]
 ][variant]
 for(let [k,[cx,cz,w,d,h,turn]] of tuples.entries()){
  const N=k===0?42:k===1?31:21
  const tilt=R()*.181+.091
  const cap=(variant===2||variant===1&&k)?.185+.226*R():.428+.311*R()
  const cx0=.22*R()+.31,shift=R()*2.172
  const Y=[-.173,.086,.258,.311,.334,.393,.411,.475,.6,.633,.661,.709,.764,.817,.844,.894,.931,.972,.999]
  const RIM=[1.214,1.012,.915,.818,.853,.795,.854,.804,.679,.647,.688,.652,.589,.553,.595,.543,.497,.415,.131]
  const hand=Array.from({length:N},(_,i)=>{
   const a=TAU*(i+R()*.372)/N
   const cut=pow(.5+.5*sin(a*7.0+2.81*shift),5)
   const x=cos(a),z=sin(a)
   let gr=.871+.091*sin(a*3.0+shift)+.079*sin(a*5.0+.716)-.146*cut-.084*R()**5
   return {x,z,a,gr,light:.982+R()*.071-.271*cut,vein:R(),edge:.286+R()*.483}
  })
  const rings=Y.map((v,j)=>hand.map(({x,z,gr,a,vein,edge},i)=>{
   let scarp=RIM[j]+(cap-.516)*smooth(v,.247,.703)*(1-.64*smooth(v,.919,1))
   let lip=.031*cos(a*4+v*13+shift)+.033*sin(a*5+v*3.25+shift)+.016*sin(a+v*23)-.051*vein
   let sh=gr*(scarp+lip*(.597+.446*sin(i+v*18)))
   let xx=sh*x+v*cx0*.753
   let zz=sh*z*(1.027+.229*x)+.14*sin(v*3.1-.41)
   let ty=v+Math.max(0,v)*(-.093*x*sh+tilt*.23*sin(a*3.0+v*2.66)+.031*(edge-.6))+.031*z*sh
   let skew=w*xx,depth=d*zz
   return [cx+skew*cos(turn)+depth*sin(turn),ty*h,cz-skew*sin(turn)+depth*cos(turn)]
  }))
  for(let i=0;i<N;i++){
   let l=(i+1)%N,{light}=hand[i]
   for(let j=0;j<rings.length-1;j++){
    let row=rings[j],next=rings[j+1],a=row[i],u=row[l],v=next[l],z=next[i]
    let g=j===3||j===5||j===9||j===13
    let c=patina[j],value=(g?.824:.96)*light*(.931+.121*R())
    b.quad(a,u,v,z,c,value)
   }
   const peak=[cx+w*cx0*.758*cos(turn),h*1.008,cz-w*cx0*.758*sin(turn)]
   b.quad(rings.at(-1)[i],rings.at(-1)[l],peak,peak,patina.at(-1),.921)
  }
 }
}
// Iron-red seams, warm lime crusts and a cooler glaze where the wind
// has scooped the sandstone. Suppress the narrow strata with distance.
export function windCut(paper){
 const m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=siteXYZ;
   vec3 N=normalize(cross(dFdx(p),dFdy(p)));
   vec2 flatRock=mix(p.xy,p.zy,abs(N.x));
   flatRock.y+=abs(N.y)*.24*(p.x+p.z);
   vec3 A=texture2D(map,vec2(p.x-.853*p.z,p.y+.106*p.x)*.019).rgb;
   vec3 B=texture2D(map,vec2(flatRock.x*.168,flatRock.y*.042)+A.rg*.391).rgb;
   vec3 C=texture2D(map,vec2((p.x+p.z*.681)*.267,p.y*.54)+.23*B.gb).rgb;
   float shade=.5+.5*dot(N,normalize(vec3(-.421,.652,.163)));
   float sun=smoothstep(.117,1.03,shade*.881+A.r*.429+.147*B.b);
   float bed=p.y+.046*p.z+.743*sin(p.x*.087+p.y*.056)+3.26*A.r+.39*B.r;
   float fe=sin(bed*2.51+.4*B.g)+.453*sin(bed*6.);
   float edge=1.-smoothstep(.091,.74,fwidth(bed));
   float iron=(1.-smoothstep(-1.18,-.12,fe))*.39*edge;
   float white=smoothstep(.495,1.15,fe)*.23*edge;
   float splits=(1.-smoothstep(.053,.231,B.g))*(.076+.361*A.b)*(1.-abs(N.y));
   vec3 base=diffuseColor.rgb;
   base=mix(base,base*vec3(.66,.65,.84)+vec3(.025,.018,.031),iron);
   base+=vec3(.344,.231,.134)*white;
   base*=.934+.147*sin(.746*bed+2.*B.r)+.117*cos(.14*p.x-.167*p.z+1.16*p.y+.87*C.r);
   base=mix(base*.731+vec3(.051,.028,.077),base*vec3(1.024,1.079,.977),sun);
   diffuseColor.rgb=base*(.571+.242*A+.597*B+.617*C-splits)+.034*sun*A.rgb;
  `)
 }
 m.customProgramCacheKey=()=>'blownCliffA'
 return m
}

// A longitudinal ridge seen from both sides. The first straight and the
// pipa jump run beside the same hills, at two different elevations.
// Support eroded shelves between vertical faults, including the lee side.
export function escarpment(b,variant,width,height){
 const R=rng(71423+variant*36139)
 const N=variant?66:54
 const lift=R()*TAU
 const ribs=Array.from({length:N},(_,i)=>{
  const a=TAU*(i+.38*R())/N
  const x=Math.sign(sin(a))*pow(abs(sin(a)),.86)
  const z=Math.sign(cos(a))*pow(abs(cos(a)),.685)
  const grain=sin(a*11+lift+1.21*sin(3*a))*.64+.36*sin(21*a+.674)
  const cut=pow(.5+.5*cos(a*8-1.719*sin(3*a)+lift),3.3)
  const tower=smooth(.561*grain+.199*sin(a*4.0)+.451*cos(a*7.0+lift),-.91,.95)
  const lean=.136*cos(4*a+.7)+.04*sin(7*a)
  return {x,z,a,cut,grain,tower,lean,seed:R(),soft:.281+.637*R()}
 })
 // Pairs of thin, hard strata form projecting cornices. Faces use
 // the next row's azimuth, so the last triangle always closes the seam.
 const banks=[[-.59,1.064],[-.093,1.026],[.132,.969],[.214,.902],[.267,.878],[.295,.943],[.351,.927],[.386,.876],[.486,.823],[.53,.853],[.559,.911],[.589,.866],[.717,.833],[.791,.796],[.808,.842],[.865,.819],[.93,.784],[.947,.798],[.984,.73],[1,.63]]
 const rows=banks.map(([u,c],j)=>ribs.map(({a,x,z,grain,cut,tower,seed,soft,lean})=>{
  const h=smooth(u,.35,1)
  const drift=.618*sin(1.718+u*TAU+a*5.04)+.512*grain
  const valley=cut*(.857+.142*cos(7*u+.5*a))
  const fault=.008*(seed-.5)+.0031*drift-.004*cut
  const tilt=u*u*(.029*sin(a*2+lift)+.011*cos(3*a))
  const w=c*(.943+.067*drift-.179*valley)+.273*lean-.068*h
  const depth=c+.138*drift-.372*valley+.127*(seed-.5)+.047*grain-.067*h
  const X=width*(.528*w*x+.017*u+.069*u*lean+.113*h*lean)
  const Z=-10.18+10.11*z*depth+u*(.59+2.76*lean)
  const wind=.028*sin(4*a+u*1.13)+.019*cos(a*2-u*2.1)
  const Y=height*(u+tilt+.44*wind+fault-.004*valley+.004*grain+h*h*(.027*tower-.035-.014*valley))
  return [X,Y,Z]
 }))
 const oxide=['#ad5d3a','#bf6b42','#d3824c','#cd7645','#bf7040','#d7854e','#efa86c','#d4834d','#cc763f','#ce8249','#df9250','#f0a464','#df955f','#d0864c','#f4b176','#e8945e','#d7894e','#f3af64','#e59459','#f6b977']
 let front=[.011*width,height*.987,-9.933]
 for(let i=0;i<N;i++){
  const k=(i+1)%N,{a,cut,tower,grain,soft}=ribs[i]
  const side=.957+.229*grain+.077*cos(5*a)-.438*cut+.076*tower
  for(let j=0;j<rows.length-1;j++){
   const p=rows[j],q=rows[j+1]
   const shadow=([4,9,13,16].includes(j)?.927-.11*cos(4*a+j*7.15):1)
   const band=side*(.877+.129*soft+.057*R())*shadow
   let mineral=((i*23)%9===6||cos(8.01*a+j*.083+lift)>.48)?oxide[(j+2+i%4)%oxide.length]:oxide[j]
   b.quad(p[i],q[i],q[k],p[k],mineral,band)
  }
  const edge=rows.at(-1)
  b.quad(edge[i],front,front,edge[k],oxide.at(-1),.91+.17*tower)
 }
}
