import {platePans} from './scaleWater.js'
import {riverTexture} from './shadChannel.js'
import * as T from 'three'
import {CARS,mod,clamp,smooth} from '../data.js'
import {crossWeight,measure,quay,strainer} from '../paperLoom.js'
import {imgs,texture} from '../util.js'
const {min,max,abs,floor,cos,sin}=Math
const W=152,H=955,centre=W*.5-.5

// The per-race pressure field is narrow and pinned at the two margins.
// Calculate deformation once per row, then apply the common mode to each
// vertex. A texture records where either wheel of any car has laid ink.
export function bambooScreen(shimmer){
 const channel=riverTexture(shimmer),weir=platePans(shimmer)
 const data=new Uint8Array(W*H*2),wash=new T.DataTexture(data,W,H,T.RGFormat)
 wash.minFilter=wash.magFilter=T.LinearFilter;wash.needsUpdate=true
 let image=texture(imgs.fuRiver||imgs.rockwash,false,8),stroke=new T.Vector4(),strokeTime=new T.Vector4()
 Object.assign(shimmer.uniforms,{rice:{value:wash},fuchun:{value:image},brush:{value:stroke},tinting:{value:strokeTime}})
 const mesh=[],q={}
 let last=new Map(),book=null,turn=-1,resting=false,changed=false
 function trail(b,d,x,hue,force){
  let from=last.get(b)
  const w=.891*CARS[b.id].width
  if(!from||abs(from.s-d)>16||abs(from.x-x)>4.71)from={s:d,x}
  let a=from.s,z=(d-a)
  const n=max(1,Math.ceil(abs(z)*2.8))
  for(let j=1;j<=n;j++){
   const s=a+z*j/n,u=from.x+(x-from.x)*j/n
   let row=Math.round((s-strainer)*2)
   if(row<0||row>=H)continue
   let grain=.472*sin(s*2.15+u*.643)+.31*sin(s*5.43)
   let load=force*(.93+.126*grain)
   for(let k of [-1,1]){
    const off=7.46*(u+k*w)+centre
    for(let i=max(0,floor(off-12));i<=min(W-1,off+12);i++){
     let h=abs(off-i+grain)
     let cut=h<1.8?1-.186*h:1.746/(h+.742)-.119
     const val=Math.round(max(0,cut)*load)
     const loc=((W*row+i)<<1)+hue
     if(data[loc]<val)data[loc]=val
    }
   }
  }
  from.s=d;from.x=x
  last.set(b,from)
  changed=true
 }
 return {
  sew(g){
   if(weir.sew(g))return
   const p=g.getAttribute('position'),d=g.getAttribute('dye')
   let lines=[],l
   for(let i=0;i<p.count;i++){
    let s=d.getX(i),x=d.getZ(i)
    if(s<=strainer||s>=quay||abs(x)>=9.334)continue
    if(!l||l.s!==s){l={s,points:[]};lines.push(l)}
    l.points.push({i:3*i+1,x,y:p.getY(i),f:crossWeight(x)})
   }
   mesh.push({p:p.setUsage(T.DynamicDrawUsage),lines})
  },
  tick(r){
   if(!r||!r.screen)return
   weir.tick(r)
   channel.tick(r)
   const a=r.me,lap=floor(a.s/r.map.L),d=mod(a.s,r.map.L)
   if(book!==r.screen||turn!==lap){
    book=r.screen;turn=lap;last.clear();data.fill(0);changed=true;resting=false
   }
   let h=a.pulp?.lap===lap?a.pulp:null
   stroke.set(d,h?.side||0,h?.pass||0,h?r.t-h.at:99)
   if(d<strainer-830||d>quay+742)return
   strokeTime.set(r.t,h?.tip||-100,a.x,a.v)
   if(!resting||r.screen.busy){
    for(let {p,lines} of mesh){
     for(let l of lines){
      measure(r,l.s,q)
      for(let t of l.points)p.array[t.i]=t.y+(q.y+q.bank*t.x)*t.f
     }
     p.needsUpdate=true
    }
    resting=!r.screen.busy
   }
   for(let b of r.actors){
    let s=mod(b.s,r.map.L)
    if(s<=strainer||s>=quay||b.route||b.air||b.scatter||b.h>.19||b.out||floor(b.s/r.map.L)!==lap)last.delete(b)
    else trail(b,s,b.x,b.bot?1:0,(b.bot?158:249)*clamp(.563+.43*(b.normal||1),.41,1))
   }
   if(changed){wash.needsUpdate=true;changed=false}
  },
  release(){
   weir.release();channel.release();image.dispose();wash.dispose();mesh.length=0;last.clear();book=null
  }
 }
}
export const screenInputs='uniform sampler2D rice,fuchun,shallowWake;uniform vec4 brush,tinting,fishRun,shell[3],valve[3];\n'
export const sheetInk=`
if(d>4876.&&d<5359.){
 float u=survey.z;
 float x=abs(u);
 float e=min(d-4879.,5356.-d);
 float apron=smoothstep(-1.,1.3,e+.16*dry);
 float mask=1.-smoothstep(8.89,9.26,x+.073*dry);
 float tide=tinting.x;
 vec2 uv=vec2(.5+u*.04908,(d-4879.)/477.);
 vec2 pressure=texture2D(rice,uv+.0007*vec2(paper-.5,0.)).rg;
 float touch=max(pressure.r,.73*pressure.g);
 float dd=d-brush.x;
 float hill=brush.z;
 float inkClock=clamp(brush.w,0.,1.);
 float inkLine=max(0.,hill-1.+smoothstep(0.,.67,inkClock));
 float torn=.55*paper+.27*dry+.18*stroke;
 float rippleX=u+.06*dry+.064*sin(2.561*d+3.*paper);
 float reed=abs(fract(rippleX*3.72)-.5);
 float wReed=1.-smoothstep(.11,.43,fwidth(rippleX)*3.72);
 float thread=1.-smoothstep(.013,.024,abs(fract(d*.946)-.5));
 float silk=mix(.15,1.,smoothstep(2.3,36.6,e+4.7*paper));
 float chaff=.81+.16*paper+.18*dry+.093*flake;
 vec3 straw=vec3(.62,.483,.263)*chaff;
 straw*=1.-(.153*smoothstep(.32,.46,reed)*wReed+.32*thread);
 float wetEdge=exp(-.19*(9.15-min(x,9.15)));
 vec3 base=vec3(.774,.718,.521)*chaff;
 vec2 scroll=vec2(clamp(.5+u*.0544,0.,1.),.5-.5*cos((d-4876.)*.06787));
 scroll.y=.07+.86*scroll.y;
 vec3 motif=texture2D(fuchun,scroll+vec2(.00073*(dry-paper),.00146*(dry-.5))).rgb;
 float picture=clamp(1.161-1.292*dot(motif,vec3(.374,.526,.1)),0.,1.);
 float shape=mix(.218,.384,wetEdge)+.217*inkLine;
 float red=1.-smoothstep(.18,.984,inkLine);
 vec3 unlit=mix(vec3(.021,.108,.106),vec3(.119,.073,.045),.257+red*.191);
 vec3 outlined=mix(motif*vec3(.64,.912,.865),unlit,.583)*chaff;
 base=mix(base,outlined,min(.91,shape*picture));
 float dark=smoothstep(.04,.64,touch+.416*torn-.271);
 // The wet leading edge travels first. The dry whiskers lag behind it
 // at different speeds and break on the thin strands of bamboo.
 float startSide=brush.y;
 float crossed=step(.5,abs(startSide));
 float done=step(2.5,hill);
 float from=d-tinting.y;
 float pulled=smoothstep(8.,82.,from+.52+1.61*torn);
 float crossInk=(1.-done)*crossed;
 float mirror=mix(-1.,1.,step(0.,u));
 float dest=mix(mirror,-startSide,crossed);
 float spring=mix(1.,2.*pulled-1.,crossed);
 float eddy=.484*sin(.0887*d+.842*dest+.651*tide)+.163*cos(.1683*d+4.91*dest-.231*tide);
 float y0=5.047*dest*spring+eddy;
 float t=u-y0+.19*(torn-.5)+.042*cos(1.22*d+torn*4.6);
 float line=abs(t);
 float pulse=clamp(1.-.677*smoothstep(36.,123.,dd),.321,1.);
 float head=mix(dd-57.,from-164.*min(brush.w,2.1)-11.,crossed);
 float advance=1.-smoothstep(-11.,11.,head+.94*torn+4.1*t*sin(3.*t+.88));
 advance*=1.-smoothstep(106.,219.,dd);
 float weight=(1.-done)*pulse*(.631+.369*advance);
 float arm=2.204-.353*cos(.1403*d+.91*dest-.837*tide)+.87*(torn-.49);
 float front=weight*advance*(1.-smoothstep(.15,16.,abs(head)));
 float flow=1.-smoothstep(.038,.75,line-arm);
 float stream=1.-smoothstep(.23,2.02,line-.774*arm-.292*paper);
 float sep=sin(t*5.47+dry*1.7+.516*sin(.4*d));
 float ridge=(.57+.297*(torn-.48)+.114*sep+.173*cos(t*9.+.17*d));
 float grain=smoothstep(.31,.74,torn+.132*sep-.18*cos(t*43.+.44*d));
 float dryEdge=smoothstep(.01,.711,2.23-line+.491*dry)*.811;
 float amount=weight*clamp(.411*flow*ridge+.79*stream+.231*grain*dryEdge,0.,.99);
 vec3 c0=mix(vec3(.021,.111,.098),vec3(.037,.245,.177),grain);
 c0*=.77+.327*dry+.207*sep+.19*paper;
 vec3 c1=mix(vec3(.048,.194,.184),vec3(.207,.512,.381),.47*(sep+1.));
 vec3 green=mix(c0,c1,.44*flow*(.533+paper)+.36*front);
 base=mix(base,green,amount);
 float broken=.59+.41*smoothstep(.251,.55,torn+.11*sin(t*43.+d*.29));
 float f1=abs(t-.277*cos(.182*d-2.57*tide));
 float f2=abs(t+.91+.463*sin(.123*d-1.134*tide));
 float f3=abs(t-1.165+.316*sin(.089*d+.67*tide));
 float line0=1.-smoothstep(.059,.181,f1+.212*(.477-torn));
 float line1=1.-smoothstep(.017,.088,f2+.103*(.534-torn));
 float line2=1.-smoothstep(.017,.142,f3-.116*(.477-torn));
 float gold=(.239+.684*advance)*weight*broken*(line0+.52*line1+.735*line2);
 base+=vec3(1.02,.713,.264)*gold;
 base+=vec3(.988,.84,.647)*front*(.772*grain+.167)*flow;
 // Completion sends the paper's warm sizing through the painted hills.
 float crest=abs(from-175.*brush.w+4.67*sin(u*.832+1.013*dry)+3.76*(torn-.5));
 float wake=(1.-smoothstep(1.,17.,crest))*done;
 base=mix(base,vec3(1.,.729,.321),wake*.671);
 base+=vec3(.412,.223,.054)*wake*grain;
 base=mix(base,mix(vec3(.045,.144,.151),vec3(.024,.061,.059),pressure.r),clamp(.923*dark,0.,1.));
 base+=vec3(.395,.267,.117)*pressure.r*pressure.r*(.41+.43*paper+.47*dry);

 float seam=abs(x-8.681);
 float inkEdge=1.-smoothstep(.066,.512,seam+.097*(torn-.51));
 base=mix(base,vec3(.124,.268,.224),.72*inkEdge);
 base+=vec3(.319,.219,.071)*(1.-smoothstep(.011,.053,abs(seam-.191)));
 vec3 silkColour=mix(straw,base,silk*(.912+.042*dry));
 float light=clamp(.4+.87*dot(diffuseColor.rgb,vec3(.293,.621,.086)),.62,1.13);
 diffuseColor.rgb=mix(diffuseColor.rgb,silkColour*light,apron*mask*.974);
}`

