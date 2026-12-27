import * as T from 'three'
import {basic,geom,TAU,color} from '../util.js'
import {clamp,mix,smooth,rng} from '../data.js'
import {riverLevel as level} from '../winterCrest.js'

const {sin,cos,pow,abs,hypot}=Math
// Close-up: the fine comb follows gravity, the dark vein crosses it.
// At a distance the same wash runs across a group of columns. A faint
// blue interior remains even in the shadow of a high bridge.
function enamel(paper){
 const m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 shell;varying vec2 relief;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   shell=normal;relief=uv;
  `)
  sh.fragmentShader='varying vec3 shell; varying vec2 relief;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   {
   vec3 p=siteXYZ;
   vec3 view=normalize(cameraPosition-p);
   vec3 chip=normalize(cross(dFdx(p),dFdy(p)));
   vec3 q=dot(shell,view)<0.?-shell:shell;
   vec3 n=normalize(q+chip*.257);
   vec2 s=vec2(.631*p.x-.594*p.z,p.y);
   vec2 u=vec2(.336*p.x+.872*p.z,p.y+.057*p.x);
   vec2 w=vec2(p.x+.143*p.y,p.z+.06*p.y);
   float bow=texture2D(map,s*vec2(.029,.016)).g;
   float water=texture2D(map,u*vec2(.097,.012)+bow*.11).g;
   float moss=texture2D(map,w*.049+vec2(.211,.074)*bow).g;
   float rib=texture2D(map,vec2(s.x*.256+.121*moss,s.y*.031)+.031*water).r;
   float flake=texture2D(map,u*vec2(.864,.034)+.016*rib).g;
   float line=texture2D(map,s*vec2(1.891,.264)+.041*water+.174*flake).r;
   float paper=texture2D(map,vec2(w.x+.344*u.y,u.y-w.y*.673)*.439).g;
   float dull=clamp(.121+.394*bow+.31*water+.271*rib+.244*flake+.121*line-.091,0.,1.);
   float shelf=u.y*.216+.784*moss+bow*.56-.16*u.x;
   float slit=abs(fract(shelf)-.431);
   float strata=(1.-smoothstep(.006,.013+min(.18,fwidth(shelf)),slit))*smoothstep(.34,.671,paper);
   float graz=pow(1.-clamp(dot(n,view),0.,1.),2.);
   vec3 moon=normalize(vec3(.58,.37,-.83));
   float halo=.5+.5*dot(moon,n);
   float glint=pow(max(0.,dot(reflect(-view,n),moon)),57.);
   float flow=pow(max(0.,.641*line+.484*flake+.21*paper-.213),3.);
   float edge=clamp(.19+relief.y*.57+.413*rib-.29*moss,0.,1.);
   float layer=clamp(.071+dull*.642+halo*.21+.111*graz,0.,1.);
   vec3 dark=vec3(.007,.021,.056);
   vec3 blue=mix(dark,vColor.rgb,layer)*(.495+.606*halo+.281*moss);
   blue+=vec3(.005,.151,.237)*(.051+.699*edge)*(.379+.16*bow+.571*water);
   blue+=vec3(.178,.434,.489)*(graz*.54+.439*flow+.477*strata);
   blue+=vec3(.297,.382,.464)*(.538*glint+.163*max(0.,rib-.284)+.084*line)*edge;
   float ledge=.525*relief.x+.716*max(0.,n.y)+.166*bow+.226*paper+.214*moss+.143*water;
   float flurry=smoothstep(.875,1.227,ledge);
   vec3 white=mix(vec3(.219,.397,.54),vec3(.89,.999,1.082),clamp(.231*bow+.246*water+.21*paper+.478*halo-.078,0.,1.));
   diffuseColor.rgb=mix(blue,white,flurry)*(.723+.273*paper+.217*line);
   }
  `).replace('#include <color_fragment>','')
 }
 m.customProgramCacheKey=()=>'ice-falls-glaze'
 return m
}
function nest(o,mat,salt){
 const R=rng(753411+salt),vs=[],ix=[],uv=[],rgb=[]
 const navy=color('#163158'),deep=color('#215f89'),pool=color('#63bfce'),milk=color('#b5dfed')
 function strip(h,w,pt,side=1,loop=false){
  const start=vs.length/3
  for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
   let [x,y,z,chalk,light,fog]=pt(i/w,j/h,i,j)
   vs.push(x,y,z);uv.push(chalk,light)
   let tide=fog<0?deep.clone().lerp(navy,-fog):fog<.6?deep.clone().lerp(pool,fog/.6):pool.clone().lerp(milk,(fog-.6)/.4)
   rgb.push(tide.r,tide.g,tide.b)
   if(j&&i){
    let d=start+j*(w+1)+i,c=d-1,b=d-w-1,a=b-1
    if(side>0)ix.push(a,b,c,b,d,c)
    else ix.push(c,b,a,c,d,b)
   }
  }
 }
 function flush(name){
  if(!ix.length)return
  let key='rime_'+name+'_'+salt
  const batch=o.model[key]=o.pack.asset(geom(vs,ix,uv,rgb),mat)
  if(__DEV__)batch.tag=key
  o.at(batch,{x:0,y:0,z:0})
 }
 const at=(s,x,h,...q)=>{
  let a=o.t.sample(s,x)
  return [a.x,level+h,a.z,...q]
 }
 // A pendant, an apron or a rising toe, with an off-centre spine. The
 // ring collapses at both poles so the silhouette works from above too.
 function flute(s,x,h,r,H,tilt,side,tip,colour,broad=1){
  let w=r>2.6?12:r>.6?9:6
  const a=TAU*R(),lean=.103+.251*R(),swing=.107*(R()-.5)
  const turns=H<0?7:8
  strip(turns,w,(u,v,i,j)=>{
   const t=H<0?[0,.037,.158,.397,.66,.839,.968,1][j]:[0,.116,.377,.599,.752,.872,.939,.983,1][j]
   let phi=u*TAU+a+swing*t
   let lid=H<0?0:smooth(t,.86,1)
   let radius=H<0?
    [0,.896,1,.838,.621,.333,.116,0][j]:
    [0,1.16,1.031,.987,.963,.928,.816,.52,0][j]
   let ribs=sin(a+phi*3+.51*t)*.103+cos(phi*5-.416*t)*.136
   let d=radius*(1+ribs+.041*sin(phi*8+.774*a))
   let tipAt=t*t*tip*lean
   let wS=s+broad*r*(d*cos(phi)+tipAt)+tilt*t
   let wX=x+r*d*sin(phi)+side*t+.216*r*sin(a)*t*(1-t)
   let y=h+H*t+r*d*(.161*sin(3*phi+.67*t)+.223*sin(2*phi)+.217*cos(phi))*(1-lid*.646)
   let mist=H<0?.24-.13*t:.191+.856*lid
   return at(wS,wX,y,mist,.19+.53*t+.462*ribs,clamp(colour+.246*ribs+.19*t,-1,1))
  },H<0?1:-1)
 }
 return {strip,flush,at,flute,R}
}


function stilts(o,mat,s,k,F,H,bay){
 const {flute,R,flush}=nest(o,mat,Math.round(s*5)+k)
 for(let l=-bay-1.52;l<=bay+2;l+=2.77){
  let lip=F+2.452*sin(.236*l+.741*k)-.851
  let ws=s+l,w=.926+.42*R()
  let r=3.17*w,high=H*w*(.831+.226*cos(.872*l))
  flute(ws,k*lip,-7,r,high+7,.81*k,k*3.74,.17,-.472+w*.184,1.166)
  for(let j=-1;j<=1;j++){
   let d=high*(.579+.635*R())
   let radius=(.41+.58*R())*1.131
   let pos=lip-r*.91+1.186
   flute(ws+.842*j,k*pos,-2,radius,d+2,.232*j,k*.719,0,.151+.118*R())
   if(j===0)flute(ws+.312,k*(pos-1.081),d+.29,radius*.414,-d*(.321+.463*R()),.1,-.096*k,0,.518)
  }
  if(R()>.63)continue
  flute(ws+.573,k*(lip-r-1.11),-1.93,1.442,2.411+R()**2*2.163,.171*k,.16*k,0,.39,1.34)
 }
 flush('pier')
}
function cascade(o,mat,a,b,k,H,dx,side){
 const {strip,flute,R,at,flush}=nest(o,mat,Math.round(a*3)+k)
 const mid=(b+a)*.5,F=.5*(b-a)
 const shape=s=>{
  const u=(s-mid)/F,e=pow(Math.max(0,1-u*u),1.28)
  const cut=pow(.5+.5*cos(s*.151+.613),.91)
  let y=H*e*(.684+.326*cut+.105*cos(.481*s)+.046*sin(1.57*s))
  let x=dx+(1-e)*19.63+3.168*sin(s*.151)+1.234*cos(.271*s+.43)+.571*sin(s*1.09)
  return {s,x:Math.max(23.4,x),y:y+1.384,e}
 }
 // The lip curls back onto a rough snow shelf. Alter the flow direction
 // along the ribbons so successive lips cannot form extruded walls.
 const rows=[[-5,-17],[-.4,-4.3],[.13,-1.47],[.36,1.074],[.72,.331],[.92,.593],[1,1.431],[1.041,4.66],[1.031,9.13],[.956,15.7],[.563,21],[0,26.37]]
 strip(rows.length-1,Math.ceil(F*2.2),(u,v,i,j)=>{
  let s=mix(a,b,u),{x,y,e}=shape(s)
  let [f,w]=rows[j]
  let h=(f<0?f:y*f)+.397*sin(s*.39+j*.53)+1.041*cos(s*.84-j*.513)
  const drift=1.91*sin(s*.18+.743*f)+.718*sin(s*1.713-.212*h)
  const q=sin(.49*s+.076*h)+.312*cos(2.487*s+.138*h)
  return at(s+drift*.73,k*Math.max(18.4,x+w+q+h*side),h,j>5?.98:j<3?.694:.122,.29+.21*q,e*(.197*q-.32))
 },k)
 for(let s=a+2.7;s<b-3.073;s+=.757+R()*1.863){
  let {x,y,e}=shape(s)
  let r=.871+R()*2.013
  let high=y*(.761+.264*R()),front=x+side*high
  flute(s,k*(x-1.16),-5.1,r,high+5.281,k*.541,(front-x)*k,.38,-.23+.367*R(),1.128)
  if(e>.211){
   for(let j=-1;j<=1;j++){
    let h=high*(.774+.22*R()),lip=front-r*(.56+.46*R())
    let length=h*(.821*R()+.156)
    flute(s+j*.631,k*lip,h,(.426+R()*.564)*r*.61,-length,.413*R(),k*(-.44+.84*R()),.17,.187+R()*.461)
   }
  }
  if(R()<.81)flute(s,k*Math.max(19,x-r-1.711),-1.761,r*1.26,2.674+R()*5.11,.342,k*.76,.12,.427,1.276)
 }
 flush('fall')
}
function fan(o,mat,s,k,f,h,step){
 const {flute,flush,R}=nest(o,mat,s+k)
 for(let i=0;i<step;i++){
  let z=R()*2-1,x=f+11.4*R(),H=h*pow(1-abs(z),.643)*(.457+.87*R())
  let r=1.096+R()*2.834
  flute(s+z*16,k*x,-4.731,r,H+5.143,-H*.27,k*(H*.528+.711),.413,.167+.461*R(),1.23)
 }
 flush('fan')
}
export function iceFolds(o){
 const m=o.light.receive(enamel(o.paper))
 for(let k of [-1,1]){
  stilts(o,m,k<0?10128:10134,k,31.81,29,11.2)
  stilts(o,m,k<0?10190:10180,k,24.71,18,6.1)
 }
 cascade(o,m,9910,10034,-1,47,25.656,.127)
 cascade(o,m,9974,10114,1,36,27.3,.107)
 cascade(o,m,10203,10329,-1,39,23.94,.051)
 cascade(o,m,10218,10395,1,48,34.18,-.126)
 fault(o,m,10256,11.7,.397,17.81,73881)
 fault(o,m,10296,15.7,-.218,15.14,77092)
 fan(o,m,9944,1,25.3,23,22)
 fan(o,m,10080,-1,21.8,13,19)
 fan(o,m,10387,-1,28.6,16,26)
 fan(o,m,10469,1,31,19,38)
 fan(o,m,10509,-1,38,17,34)
}


// Transverse seams over the gorge. Faces curl down at both ends,
// thinning into combs of blue ice. Two unequal ridges leave an oblique
// slot of sky between them, visible in the driver's mirror on the floor.
function fault(o,mat,a,span,skew,H,seed){
 const {strip,at,flute,flush,R}=nest(o,mat,seed)
 const base=(x,y=0)=>{
  const rail=abs(x)
  const angle=x*.317+seed
  const roll=sin(angle)*.587+.313*sin(1.729*angle)+.282*sin(3.113*angle)
  const edge=smooth(rail,10,36)
  let floor=H+.511*roll+1.049*sin(.147*x-1.361)+.817*cos(x*.0628+seed)
  floor=mix(floor,-4.838,edge)
  const f=sin(x*.17+seed)*.73+.511*cos(.481*x)+.271*sin(1.219*x+seed)+.142*sin(2.15*x)
  let d=span*(.811+.081*f+.128*sin(x*.078))+.941*roll+edge*4.741
  const s=a+skew*x+1.367*f+2.261*sin(.112*x+.43)
  let height=(H+8.71+.741*roll+1.251*cos(.161*x))*(1+.36*edge)
  let top=height+6.813*sin(x*.076+.161*seed)+1.396*f
  return {s,d,floor,top:Math.max(floor+6.17,top)}
 }
 const curve=[[0,0],[-.27,.051],[-.53,.012],[-.794,.064],[-.873,.211],[-.919,.384],[-.984,.516],[-.913,.767],[-.864,.872],[-.716,.927],[-.463,.994],[0,1],[.414,.963],[.611,.894],[.857,.684],[.818,.541],[.954,.407],[.886,.249],[.703,.118],[.592,.043],[.394,.096],[.182,.066],[0,0]]
 const nx=93
 strip(curve.length-1,nx,(u,v,i,j)=>{
  let x=(u-.5)*79
  const {s,d,floor,top}=base(x)
  let [f,q]=curve[j]
  const phi=v*TAU
  let yr=.294*sin(1.073*x+1.144*phi)+.427*cos(phi*6.01+.381*x)
  let y=mix(floor,top,q)+yr
  if(i===0||i===nx)y=-2.711
  const z=s+d*f+.621*sin(x*.69+phi*3)+1.439*cos(x*.193+phi*2)
  let lid=smooth(q,.723,.948)
  return at(z,x,y,lid,.367+f*.115+yr*.26,.384-.796*q+.17*yr)
 },-1)
 for(let j=-1;j<=1;j+=2){
  for(let x=-27;x<27;x+=R()*.661+.316){
   let {s,d,floor,top}=base(x)
   let y=mix(floor,top,.491+.391*R())
   let tooth=2.18+.717*sin(x*.724)+1.523*R()**2
   const stop=Math.max(Math.abs(x)<17.78?9.22:1.72,floor-tooth)
   let len=y-stop,r=.207+.766*R()**1.8
   let rear=s+j*d*(.858+.117*R())
   if(len<1.466||len<r*2)continue
   flute(rear,x,y,r,-len,-j*.237,.272*sin(x*.51),-.072,.151+R()*.416)
   if(R()>.391)flute(rear+j*.683,x+.259,y-.447,r*.369,-len*(.417+.543*R()),-.183*j,.183,.23,.61)
   if(abs(x)<17.61&&R()>.359)flute(s+j*d*.339,x,floor+2.319,.211+.294*R(),-2.411-R()*1.761,.193,-.022,.03,.57)
  }
 }
 flush('chasm')
}

