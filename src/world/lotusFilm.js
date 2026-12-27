import * as T from 'three'
import {smooth,clamp,mod,mix} from '../data.js'

export function shallowMirror(t,shimmer){
 const a=new Float32Array(24)
 let u=shimmer.uniforms
 u.skiffs={value:a}
 u.pondMatrix={value:new T.Matrix4()}
 u.pondImage={value:null}
 u.pondVisible={value:0}
 return (r,prefs)=>{
  if(!r)return
  let i=0
  for(let car of r.actors){
   let s=mod(car.s,t.L)
   if(car.route!==1||s<324||s>702||car.h>.3||car.v<2||car.out||car.scatter)continue
   a[i++]=s
   a[i++]=car.x
   a[i++]=clamp(car.vx/Math.max(21,car.v),-.71,.71)
   a[i++]=smooth(car.v,1.9,67)
  }
  a.fill(0,i)
 }
}
export const wetHeader='uniform mat4 pondMatrix; uniform sampler2D pondImage; uniform float pondVisible; uniform vec4 skiffs[6];\n'

// Use the same reflection colour buffer that the rest of the lake uses.
// A few centimetres of water remain transparent enough to see the grain
// and the joints of the boards. Each car makes two divergent wave trains.
export const lotusFilm=`
 if(m< -2.5&&d>320.&&d<694.&&survey.z>.011){
  float cover=smoothstep(.14,.923,survey.z);
  float row=across*5.965;
  float shade=0.,foam=0.,motion=0.;
  for(int j=0;j<6;j++){
   vec4 bow=skiffs[j];
   if(bow.w<.001)break;
   float aft=(bow.x-d)*.8764;
   if(aft< -3.1||aft>34.7)continue;
   float curl=aft*bow.z;
   float dx=abs(row-bow.y+curl*.768);
   float cusp=dx-1.01-(.061+.081*bow.w)*(aft+.12);
   float belly=smoothstep(-1.86,.796,aft)*(1.-smoothstep(3.,27.,aft));
   float width=.076+.037*max(0.,aft);
   float lip=1.-smoothstep(.016,width+.119,abs(cusp-.16*stroke));
   float impact=bow.w*belly*(1.-smoothstep(.3,3.834,abs(cusp)));
   float surge=sin(11.817*cusp+.693*aft+wetTime*4.13+1.567*flake);
   float line=smoothstep(-.17,.756,surge);
   float inner=1.-smoothstep(.19,1.313,cusp);
   shade+=impact*(.171+.296*line)*inner;
   foam+=impact*(lip*.926+line*.316*inner)*(.836+.421*dry);
   motion+=surge*impact;
  }
  float count=sin(d*3.318+wetTime*1.516+2.14*across);
  float rain=cos(across*21.546-.796*d+wetTime*1.88+1.129*count);
  float streak=sin(across*11.338+d*1.21-wetTime*.629+rain*1.871);
  float spec=pow(max(0.,(.51*streak+.49*rain)*.72+.28*flake),5.);
  vec3 surface=vec3(.137,.298,.253)*(.912+.084*(count+rain));
  surface+=vec3(.472,.477,.346)*spec;
  vec4 skim=pondMatrix*vec4(pRoad.x,-1.97,pRoad.z,1.);
  if(pondVisible>.5&&skim.w>.1){
   vec2 u=skim.xy/skim.w*.5+.5;
   float border=1.-smoothstep(.42,.49,max(abs(.5-u.x),abs(.5-u.y)));
   vec2 distort=vec2(.0041*count+.0032*rain+.0091*motion,.0061*streak+.004*rain+.0066*motion);
   vec4 ink=texture2D(pondImage,u+distort);
   surface=mix(surface,ink.rgb,.641*ink.a*border);
  }
  vec3 bed=diffuseColor.rgb*vec3(.796,.957,1.);
  vec3 clear=mix(bed,surface,.541+.314*w);
  float line=smoothstep(.86,.947,v)*(.55+.38*streak);
  float breaker=clamp(.741*foam+shade+.244*line,0.,1.);
  diffuseColor.rgb=mix(diffuseColor.rgb,mix(clear,vec3(.816,.985,.931),breaker),cover);
  wet=mix(wet,.167,cover);
 }`

