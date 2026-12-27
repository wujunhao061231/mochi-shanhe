// 雁翎栈。贴着带二次横坡的栈道展开。板缘木翼向空谷张开，抬起的部分不会扫进可驾驶区。
import * as T from 'three'
import {PI,TAU,basic,canvas,texture,surface} from '../util.js'
import {leaf,gilt,cream,groundInk,wake} from './inkmarks.js'
import {landing,feathers} from './plumeArt.js'
import {flightDeck as f} from '../paths/wingRoad.js'
import {clamp,mix,smooth,rng,mod} from '../data.js'
import {buildPart,articulate} from './movingPart.js'
import {relief,jewel,chain,beam,carved} from './toolkit.js'
import {skin} from '../craft.js'
const {max,min,sin,cos,pow,abs,atan}=Math
const slate='#253944',canal='#315d5e',lead='#527a74',near='#7fa99d',moss='#a0bf9d',ivory='#fff3ce'
const shell='#833a2f',cedar='#693426',brass='#c18b54',coal='#33232e',red='#cd5433'
function cast(o){
 const {scene,t}=o,from=11086,to=11303
 const c=leaf(feathers,512,1536),mat=groundInk(c)
 const wind=new T.Vector4(0,-1,0,0)
 mat.onBeforeCompile=sh=>{
  sh.uniforms.quill=({value:wind})
  sh.fragmentShader='uniform vec4 quill;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   float u=p.x, v=p.y, s=11086.+v*217.;
   float axis=abs(u-.5)*2.;
   float rip=sin(6.21*p.x+91.527*v)*.5+.5;
   float phase=clamp(v+.014*rip,0.,1.);
   float a=smoothstep(.001,.17,phase)*(1.-smoothstep(.778,.995,phase));
   vec4 ink=texture2D(map,vec2(p.x,fract(p.y*3.61)));
   float brush=.013*sin(34.*u+37.*v)+.006*sin(433.*u-211.*v);
   float wash=smoothstep(.009,.084,.5-.5*axis-.403*(1.-a)+brush*(1.-a));
   float bar=smoothstep(11231.,11235.,s-rip*.6)*(1.-smoothstep(11243.,11246.,s-rip*.6));
   float wing=abs(s-11236.28-abs(u-.39)*3.57);
   float strokes=(1.-smoothstep(.28,.88,wing))+.586*(1.-smoothstep(.031,.28,abs(wing-1.14)));
   float chase=fract(-quill.x*.52+v*4.+.026*rip+.012*u);
   float sun=pow(max(.0,1.-chase),9.);
   float vein=.26+.74*smoothstep(.087,.718,ink.r);
   float bloom=1.-smoothstep(.0,11.,abs(s-11254.-74.*quill.y));
   float ash=smoothstep(11243.,11257.,s)*(1.-smoothstep(11258.,11271.,s));
   ink.rgb*=.89+.079*sin(v*342.6)+.073*rip;
   ink.rgb=mix(ink.rgb,vec3(.018,.179,.203)+vec3(.065,.062,.043)*rip,bar*.78);
   ink.rgb=mix(ink.rgb,vec3(.177,.194,.151),.19);
   ink.rgb+=vec3(1.,.644,.259)*(strokes+vein*(sun*(.084+quill.z*.355)+bloom*.653*quill.w)+.219*ash);
   diffuseColor*=vec4(ink.rgb,.873*wash*smoothstep(.0,.032,v)*(1.-smoothstep(.871,1.,v)));
  `)
 }
 const board=surface(scene,mat,19,267,(u,v)=>{
  const s=mix(from,to,v),border=-t.sample(s).left+.533
  const x=mix(border,f.mark+.807,u)
  let p=t.sample(s,x,.031)
  return [p.x,p.y,p.z]
 })
 board.renderOrder=-14
 const g=groundInk(leaf(landing,512,1536)),flare=new T.Vector4(0,0,0,0)
 g.onBeforeCompile=sh=>{
  sh.uniforms.plume={value:flare}
  sh.fragmentShader='uniform vec4 plume;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 p=vMapUv;
   vec4 ink=texture2D(map,p);
   float row=p.y*5.-plume.x*1.43;
   float edge=smoothstep(.29,.378,abs(p.x-.5));
   float glow=1.-smoothstep(.037,.232,abs(fract(row)-.5));
   float d=length(vec2(.14*(p.x-plume.z),p.y-plume.y));
   float echo=1.-smoothstep(.009,.033,abs(d-plume.w*.226));
   // 落羽图左右两端的收翎记号。压线松方向，留手刹继续沿弧线滑行。
   float quill=abs(p.x-.54);
   float timeMark=abs(p.y*116.-87.8-3.8*quill-.46*sin(quill*6.283));
   float rib=(1.-smoothstep(.15,.436,timeMark))+.85*(1.-smoothstep(.05,.203,abs(timeMark-1.11)));
   float barb=(1.-smoothstep(.21,.69,timeMark))*(.562+.438*cos(p.x*147.+timeMark*22.));
   float head=(1.-smoothstep(.01,.198,abs(timeMark-.609)))*smoothstep(.103,.443,quill);
   float drip=.02*sin(169.*p.x)+.009*sin(776.*p.x);
   float wet=smoothstep(.00,.16,p.y+drip)*(1.-smoothstep(.832,.998,p.y+drip));
   ink.rgb+=vec3(.866,.598,.295)*(.31*edge*glow+echo*(1.-smoothstep(.38,1.2,plume.w)));
   float stroke=max(rib,barb)*(.884+.082*sin(55.*p.x)+.034*sin(724.*p.x));
   ink.rgb=mix(ink.rgb,vec3(.711,.998,.913),stroke)+head*vec3(.541,.661,.436);
   diffuseColor*=vec4(ink.rgb,wet*max(ink.a,.89*stroke));
  `)
 }
 const ribbon=surface(scene,g,10,134,(u,v)=>{
  const x=mix(-4.664,7.149,u)
  const p=t.sample(11303+116*v,x,.033)
  return [p.x,p.y,p.z]
 })
 ribbon.renderOrder=-15
 return (r,s)=>{
  const active=s>10697&&s<11616,b=r.me.roadArt?.bow,t=r.t,bell=b&&b.wind>0
  board.visible=ribbon.visible=active
  if(!active)return
  const j=r.map.raised
  wind.set(t%160,j?t-j.t:-2,bell?smooth(s,11153,11238):0,j?1-smooth(t-j.t,.379,.807):0)
  flare.set(t%160,b?.clear?(b.landed-11303)/116:.5,b?.clear?(b.from+b.shift+4.664)/11.813:.5,b?.clear?t-b.down:80)
 }
}
// 铜销穿过木榫，羽轴和翎片沿同一枢轴倾转。
function vane(b,high){
 const length=high?9.57:7.38
 const form=(a,r)=>{
  const d=r*2-1,k=pow(max(0,sin(a*PI)),.692),l=length*a
  return [-l,.243+.657*sin(PI*a*.92)-.389*a+.166*k*(1-d*d),l*(.138+.266*a)+d*(1.349-.3*d)*k]
 }
 relief(b,form,18,8,(a,v)=>a<.174?shell:v<.167||v>.918?brass:v<.444?slate:canal,skin.wood,(a,v)=>1.03+.193*sin(PI*v))
 const stem=[]
 for(let j=0;j<=15;j++){
  let t=j/15,c=form(t,.5);c[1]+=.072
  stem.push([...c,.156-.123*t])
 }
 chain(b,stem,gilt,.149,6)
 for(let side of [-1,1]){
  for(let i=1;i<13;i++){
   let t=i/16,long=t+.141*(1-t*.877)
   const sheet=(a,v)=>{
    const m=sin(a*PI)
    const c=form(mix(t,long,a)+(v-.51)*m*.086,.5+side*.492*pow(a,.767))
    c[1]+=.044+.128*m*sin(v*PI)
    return c
   }
   let ink=side>0?i%4===1?near:lead:i%3===1?canal:slate
   relief(b,sheet,5,4,(_,v)=>v>=.97?i%3?brass:ivory:ink)
  }
  const fringe=[]
  for(let i=1;i<=15;i++){
   let p=form(i/16,side>0?.981:.024);p[1]+=.031;fringe.push(p)
  }
  chain(b,fringe,brass,.047,5)
 }
 beam(b,[0,.143,-.66],[0,.143,.66],.339,cedar,.332,10,skin.wood)
 for(let k of [-1,1]){
  beam(b,[0,.143,.513*k],[0,.143,.709*k],.367,brass,.332,10)
  jewel(b,0,.148,.773*k,.183,.18,.141,red)
 }
}
function bracket(b){
 const p=(-.622)
 b.clad(skin.wood,0,p-.193,0,1.538,.451,1.623,cedar)
 b.prism(0,p+.168,0,1.622,.121,1.798,brass)
 b.prism(.623,-1.924,0,.509,1.113,1.169,coal)
 for(let k of [-1,1]){
  beam(b,[.645,-2.185,k*.379],[-.577,-.767,k*.379],.159,shell,.179,5,skin.wood)
  b.clad(skin.wood,.028,p+.181,k*.692,.462,.696,.211,shell)
  jewel(b,.026,.152,k*.717,.293,.281,.109,brass,8,5)
  jewel(b,.022,.152,k*.824,.164,.152,.083,canal,8,5)
 }
}
function vanes(o){
 const parts=[0,1].map(k=>buildPart(o,'quill'+k,b=>vane(b,k),o.wood,231))
 const base=buildPart(o,'quillBrass',bracket,o.wood,215)
 const pins=[]
 for(let i=0;i<20;i++){
  const s=11136+i*7.711,scale=.772+.251*sin(PI*i/19)
  const p=o.t.sample(s,-o.t.sample(s).left-1.381,.467),h=-p.heading
  const still=articulate(o,base,p,h)
  still(p,h,scale,0,p.pitch)
  pins.push({s,p,h,scale,pose:articulate(o,parts[+(i%3!==1)],p,h,scale)})
 }
 return (r,s)=>{
  if(s<10722||s>11696)return
  const w=r.map.raised
  for(let i=0;i<pins.length;i++){
   const {s:m,p,h,pose,scale}=pins[i],phase=.532*i-3.842*r.t
   const d=s-m
   const on=r.me.roadArt?.bow?.wind>0?smooth(d,-43,-6)*(1-smooth(d,2,42)):0
   const age=w?r.t-w.t-(m-11258)/264:90
   const fan=smooth(age,-.125,.212)*(1-smooth(age,.384,1.469))
   const lift=.346+.092*cos(phase)+.186*sin(PI*i/19)+.23*on+.418*fan
   pose(p,h,scale,-lift,p.pitch-.412-.097*cos(phase))
  }
 }
}
export function flightStairs(o){
 const fan=vanes(o),panel=cast(o),scatter=wake(o,cream,56)
 return r=>{
  if(!r)return
  const s=mod(r.me.s,o.t.L)
  const b=r.me.roadArt?.bow
  scatter(r,b?b.down>0?r.t-b.down:b.kick>0?r.t-b.kick:r.t-b.wind:90,b?.down>0?b.clear?.934:.528:b?.kick>0?.789:.401)
  panel(r,s)
  fan(r,s)
 }
}
