import * as T from 'three'
import {clamp,mod,smooth,mix} from '../data.js'
import {basic,TAU} from '../util.js'
import {billow,span,windWidth,falls} from '../sandGate.js'
import {ochreSpan,ironLayers} from './ochreSpan.js'
import {foil} from './goldFoil.js'
const {sin,cos,sqrt,min,max,abs}=Math
const deep='#512a37',brick='#ab4a26',sand='#ec9a45',yellow='#ffc45c',sun='#fff7bf'

function falling(o,g){
 const p=o.t.sample(g.s)
 const m=basic('#fff',{side:T.DoubleSide,transparent:true,depthWrite:false,forceSinglePass:true})
 const holes=Array.from({length:6},()=>new T.Vector4(0,0,0,0))
 const gust=new T.Vector4(0,0,0,g.index)
 m.onBeforeCompile=sh=>{
  sh.uniforms.gust={value:gust}
  sh.uniforms.holes={value:holes}
  sh.uniforms.paper={value:o.paper}
  sh.vertexShader='varying vec3 sand; uniform vec4 gust;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   sand=position;
   float slip=1.-smoothstep(1.,20.,position.y);
   transformed.z+=.323*sin(.346*position.x+.275*position.y+gust.x*1.156)+.213*cos(position.y*.412+position.x*.653+gust.x*1.62);
   transformed.z+=slip*slip*(.495*cos(gust.x*4.74+position.x*.612));
  `)
  sh.fragmentShader='varying vec3 sand;uniform vec4 gust,holes[6];uniform sampler2D paper;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float time=gust.x;
   float y=sand.y,x=sand.x;
   float low=smoothstep(1.,17.,y);
   float curl=.236*sin(y*.43+x*.81+1.486*time)+.141*cos(y*.513+time*.887+x*.53);

   // Two independent sheets, one close to the lip and one lifted off
   // the face. Let gravity accelerate the grain, with no texture wrap
   // at the mouth of the opening.
   vec2 tex=vec2(x+.21*cos(y*.643+time*3.17),-sqrt(max(.0,24.-y))*8.31);
   float field=.161*sin(x*.816+y*.21+time*2.639);
   vec3 ocher=texture2D(paper,vec2(.12*tex.x,.021*(tex.y+13.64*time))).rgb;
   float coarse=texture2D(paper,vec2(.173*tex.x,.137*(tex.y+21.7*time))+ocher.rg*.296).b;
   float fine=texture2D(paper,vec2(.993*tex.x,.372*(tex.y+18.11*time))+ocher.gb*.117).r;
   float v=tex.x+.258*curl+.121*ocher.r;
   float streaming=.491+.221*cos(v*7.13+4.48*ocher.r+.449*curl)+.159*cos(v*15.23+6.451*coarse)+.133*sin(v*26.31+field);
   float chalk=.372*coarse+.326*fine+.302*ocher.g;
   float wobble=.219*sin(y*1.047+time*3.32)+.278*curl+.511*(chalk-.51);
   float foot=(1.-smoothstep(0.,2.813,y));
   float slit=x-gust.y-.764*sin(y*.46+time*.761)*low;
   float score=abs(slit)+wobble-gust.z*(1.-smoothstep(3.,12.2,y));
   float after=10.;
   float spin=0.;
   for(int i=0;i<6;i++){
    vec4 h=holes[i];
    if(h.y>.025){
     float radius=max(h.y,.1);
     vec2 d=vec2(x-h.x,(y-h.w-.693)*.631);
     float edge=length(d)+.203*sin(y*.741+time*3.031)-radius+.321*wobble;
     after=min(after,edge);
     spin=max(spin,(1.-smoothstep(.12,1.274,h.z))*(1.-smoothstep(.1,2.59,abs(edge))));
    }
   }
   if(gust.w<.5){
    vec2 q=vec2(x+3.511,.976*(y-5.47));
    score=min(score,length(q)+.72*wobble-3.851);
   }
   score=min(after,score);
   float flume=smoothstep(-.576,1.233,score);
   float jet=(1.-smoothstep(.8,3.44,abs(score)))*(.151+.397*streaming);
   float ray=(1.-smoothstep(.094,.572,abs(score+.245*coarse)))*(.419+.654*fine);
   float patina=clamp(.54*chalk+.916*streaming-.186,.0,1.);
   vec3 pigment=mix(vec3(.263,.077,.043),vec3(.872,.39,.126),patina);
   pigment=mix(pigment,vec3(1.08,.726,.277),smoothstep(.342,.908,chalk)*.683);
   float shadow=.251*low+.31*smoothstep(4.,13.81,abs(x));
   pigment*=1.-shadow;
   pigment+=vec3(.54,.285,.097)*jet;
   pigment+=vec3(.61,.716,.347)*ray+vec3(.46,.514,.451)*spin;
   pigment+=vec3(.134,.06,.01)*foot;
   float op=flume*(.414+.347*patina+.584*low+.061*foot)+ray*.814+jet*.533;
   // The sand can push back, but it never blinds the cockpit on exit.
   op*=.275+.725*smoothstep(1.32,8.17,gustDistance);
   diffuseColor=vec4(pigment,min(1.,op));
  `)
  sh.vertexShader='varying float gustDistance;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngustDistance=length(mvPosition.xyz);')
  sh.fragmentShader='varying float gustDistance;\n'+sh.fragmentShader
 }
 m.customProgramCacheKey=()=>'wind-billow'
 let geo=new T.PlaneGeometry(34,27,69,41)
 geo.translate(0,10.5,0)
 const batch=new T.Mesh(geo,m)
 batch.visible=false;batch.rotation.y=-p.heading
 batch.position.set(p.x,p.y,p.z)
 batch.renderOrder=2
 batch.name='穿风・'+g.index
 o.scene.add(batch)
 return (r,d,flakes,timing)=>{
  const time=r.t
  batch.visible=d<229&&d> -89
  if(!batch.visible)return
  const line=billow(g,time),w=span(g,time)
  gust.set(time,line,w,g.index)
  let j=0
  const ellipses=[]
  for(let z of r.windGates?.[g.index]||[]){
   let x=windWidth(z,time)
   if(x>.021&&j<6){
    holes[j++].set(z.x,x,time-z.t,z.height)
    ellipses.push([z.x,x])
   }
  }
  for(;j<6;j++)holes[j].y=0
  if(!timing||d< -6||d>151)return
  function place(x,y,z,k,h,roll,turn,tint,alpha){
   if(x<-15||x>15||y<-.74)return
   for(let [c,b] of ellipses)if((x-c)**2+y*y*.34<b*b*.884)return
   flakes.leaf(p,x,y+p.bank*x,z,k,h,roll,turn,tint,alpha)
  }
  for(let i=0;i<317;i++){
   const u=(.12378*i+time*(.631+.134*sin(i*16)))%1
   let sign=i&1?-1:1
   let width=(i*.41771)%1
   let x=line+(w-.287+width*width*12.833+.128*sin(8.72*time+i))*sign
   const y=16.91*(1-u*u)
   if(!g.index&&(x+3.516)**2+(y-5.47)**2<14.6)continue
   let z=.73+1.14*sin(i*1.579+u*3.41)+.46*cos(i*1.33)
   const tint=i%5,k=.023+.052*(.5+.5*sin(8.17*i))
   if(i%4)place(x,y,z,k,k*(1.814+u*3.73),.058*sin(u*31.63+i),u*7.8+i,tint<2?4:tint-1,.84)
   const a=(time*2.813+.1822*i)%1
   const step=width+.142*sign
   x+=a*step*3.684
   place(x,1.646*a*(1-a)*(1+1.46*step),1.12+a*2.964,k*1.461,k*1.87,TAU*a*sign,a*9.414,i%3+1,sin(a*3.14159)*.94)
  }
 }
}
export function windCaves(o){
 if(o.t.id!==2)return
 const flow=foil(o,1187,[deep,brick,sand,yellow,sun,'#48c2c3'])
 o.canyonInk=ironLayers(o)
 let glass=falls.map(f=>{ochreSpan(o,f);return falling(o,f)})
 let shown=false
 return (r,prefs)=>{
  const s=mod(r.me.s,o.t.L)
  if(s<4751||s>5522){
   if(shown){shown=false;flow.flush();for(let draw of glass)draw(r,333)}
   return
  }
  shown=true
  const effects=prefs?.fx!==false
  for(let [i,g] of falls.entries())glass[i](r,g.s-s,flow,effects)
  if(effects)for(let a of r.actors){
   if(!a.sandMarks)continue
   for(let q of a.sandMarks){
    if(!q)continue
    let age=r.t-q.t
    if(age>.846)continue
    let hole=q.order==='open',success=q.order!=='dust'
    let p=o.t.sample(falls[q.g].s,q.x,q.height)
    for(let i=0;i<(hole?181:77);i++){
     let side=i%2?1:-1,u=i*.631456%1,v=i*.283394%1,w=i*.303544%1
     let a0=age-.087*w
     if(a0<0)continue
     let y=.481+u+a0*(8.743*u-1.812)-7.68*a0*a0
     if(y<-.193)continue
     let x=side*(1.147+.49*v+a0*(3.42+u*11.441))
     let z=2.31*w-(1-.37*u)*a.v*a0
     let k=.028+.043*w
     flow.leaf(p,x,y,z,k,k*(2.16+1.34*u),v*4.341+age,9*age+w*TAU,success?(hole&&i%3===1?5:3+i%2):1+i%2,.861*(1-smooth(age,.274,.823)))
    }
   }
  }
  flow.flush()
 }
}
