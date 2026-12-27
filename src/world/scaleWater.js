import * as T from 'three'
import {bridges,sillHeight} from '../fishWeir.js'
import {mod} from '../data.js'

// Retain just the elastic part of the span. At the joint, both adjacent
// patches have the same original height and pinned slope.
export function platePans(shimmer){
 const shell=bridges.map(([s,x,span])=>new T.Vector4(s,x,span,92))
 const valve=bridges.map(()=>new T.Vector4(0,0,91,91))
 Object.assign(shimmer.uniforms,{shell:{value:shell},valve:{value:valve}})
 const decks=[]
 return {
  sew(g){
   const dye=g.getAttribute('dye')
   if(dye.getX(0)>751)return false
   const p=g.getAttribute('position'),points=[]
   for(let n=0;n<p.count;n++){
    let s=dye.getX(n),x=dye.getZ(n)
    if(Math.abs(x)>9.43)continue
    let k=bridges.findIndex(([m,u,h])=>Math.abs(m-s)<h)
    if(k<0)continue
    points.push({k,s,x,y:p.getY(n),i:n*3+1})
   }
   if(points.length)decks.push({p:p.setUsage(T.DynamicDrawUsage),points,flat:true})
   return true
  },
  tick(r){
   if(!r.weirs)return
   const a=r.me
   let s=mod(a.s,r.map.L)
   if(s>1569&&s<r.map.L-591)return
   let move=false
   for(let z of r.weirs){
    const {i}=z
    shell[i].w=r.t-z.up
    valve[i].set(z.y,z.roll,r.t-z.twin,i===a.sills.spot?r.t-a.sills.at:99)
    if(z.y||z.roll)move=true
   }
   for(let g of decks){
    if(!move&&g.flat)continue
    for(let t of g.points)g.p.array[t.i]=t.y+sillHeight(r.weirs[t.k],t.s,t.x)
    g.p.needsUpdate=true;g.flat=!move
   }
  },
  release(){decks.length=0}
 }
}

export const scaleLace=`
if(d>299.&&d<754.){
 int b=d<475.?0:d<636.?1:2;
 vec4 disc=shell[b],rim=valve[b];
 float grain=paper*.24+dry*.37+flake*.18+stroke*.21-.5;
 float dx=survey.z-disc.y, ds=d-disc.x;
 float root=abs(dx+.119*grain);
 float along=ds/disc.z;
 float tick=wetTime;
 float t=abs(rim.z-disc.w);
 float paired=1.-smoothstep(.27,.98,t);
 float done=1.-smoothstep(.172,1.328,rim.w);
 float scaleSide=sign(dx);
 float span=9.45-disc.y*scaleSide;
 float x=root/span;
 float dist=abs(survey.z);
 float clip=1.-smoothstep(8.91,9.392,dist+.17*grain);
 float y=along+.0018*grain;
 float soft=.013+.88*fwidth(y);
 // Paired cloisonné panels. The interlocking scales turn around each axle.
 float scallop=length(vec2(1.81*(x-.456),1.176*y));
 float lip=1.-smoothstep(1.-soft,1.01+soft,scallop);
 if(scallop<1.22){
  float cup=1.-smoothstep(.866,1.02,scallop);
  float slope=scaleSide*rim.y;
  vec2 uv=vec2(root*.343+.049*grain,ds*.1387-.42*x+.062*grain);
  vec2 l=fract(uv)-.5;
  vec2 f=fract(uv-.5)-.5;
  float face=l.y<abs(l.x)*abs(l.x)*1.48-.165?1.:0.;
  vec2 a=mix(l,f,face);
  float arc=min(length(vec2(l.x,1.36*(l.y+.171))),length(vec2(f.x,1.36*(f.y+.171))));
  float u=fract(uv.y-(.552-1.593*l.x*l.x));
  float w=fract(uv.y-(1.052-1.593*f.x*f.x));
  float v1=min(u,w);
  float edge=fwidth(survey.z)*.73+fwidth(ds)*.132+.022;
  float line=1.-smoothstep(.007,.015+edge,min(abs(u-.062),abs(w-.062)));
  float bell=.53+.47*sin(67.56*arc+dry+1.373*x);
  float satin=.817+.317*grain+.19*bell;
  float tip=1.-smoothstep(.014,.095+edge,v1);
  vec3 dark=vec3(.016,.069,.058),sea=vec3(.059,.223,.201);
  vec3 c=mix(dark,sea,smoothstep(.083,.62,v1)+.087*grain+.12*a.y);
  c*=satin*(1.-.31*tip+.66*rim.x+19.17*slope);
  c+=vec3(.118,.216,.134)*line*min(1.,.187/edge);
  float crest=abs(scallop-.963),chisel=abs(scallop-.913);
  float thread=1.-smoothstep(.004,.009+soft,chisel);
  float border=1.-smoothstep(.017,.029+soft,crest);
  float intact=.76+.24*smoothstep(-.351,.28,grain+.253*sin(root*21.8));
  vec3 cream=vec3(1.045,.743,.319)*intact;
  c=mix(c,dark,.527*(1.-cup));
  c=mix(c,cream*(.68+.736*grain),.67*border+.42*thread);
  float bow=clamp((rim.x*-.53-scaleSide*rim.y*14.521),0.,1.);
  float hand=1.-smoothstep(.046,.121,abs(.778-scallop));
  c+=vec3(.092,.323,.29)*hand*bow;
  float pressure=clamp(max(done,1.-smoothstep(.331,1.795,disc.w)),0.,1.);
  float wave=length(vec2(.78*dx,.41*(ds+8.)))-min(disc.w,rim.w)*19.999;
  float lobe=1.-smoothstep(.04,2.14,abs(wave+grain));
  float back=1.-smoothstep(.067,1.037,abs(wave+3.+.427*grain));
  float action=clamp(pressure*(.268+.63*done)*smoothstep(-.18,.512,-wave),0.,1.);
  vec3 jade=mix(vec3(.104,.937,.638),vec3(.993,.673,.262),paired);
  c+=jade*action*(.24+.73*arc+.26*line);
  c+=mix(cream,jade,.6)*(.319+intact)*(.294*back+.665*lobe)*(.842+.43*done);
  float eddy=abs(.843-scallop);
  c+=vec3(.213,.738,.712)*action*(1.-smoothstep(.017,.041,eddy));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,clip*lip*.938);
 }
 // One dry brush stroke approaching the seam. The narrow central incision
 // is the target; its two flanking hairs coincide with the wheel tracks.
 float leading=smoothstep(-74.,-49.,ds+grain*5.)*(1.-smoothstep(.473,.963,along));
 if(leading>0.){
  float drift=sin(ds*.203+tick*1.25+1.227*paper);
  float breadth=.262+.093*drift+.323*grain;
  float line=1.-smoothstep(breadth*.54,breadth+.124,root);
  float channel=1.-smoothstep(.516,1.16,root-.13*drift);
  float tip=abs(root-.94-.097*drift);
  float tracery=(1.-smoothstep(.031,.151,tip+.141*grain))*(.28+.65*lip);
  float scroll=sin(ds*1.57+6.451*root-6.01*tick+grain*4.);
  float flow=.535+.465*sin(ds*.436+1.07*root-4.183*tick);
  float grainLine=.782+.235*scroll+.533*grain;
  vec3 gold=mix(vec3(1.432,.819,.179),vec3(1.243,1.62,.763),done);
  float ink=clamp(.32*channel+.548*line,0.,.91);
  vec3 paint=mix(diffuseColor.rgb,vec3(.034,.117,.097),ink);
  paint+=gold*((.873+.427*flow)*line*grainLine+.376*tracery+.139*flow*channel);
  diffuseColor.rgb=mix(diffuseColor.rgb,paint,leading*clip);
 }
}`

