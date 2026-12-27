// The air, mist and the undersea ink wash share a single world-space water
// line. Both eyes (main camera and rear view) evaluate their own ray length.
export const tideMath=`
float submersion(vec3 p){
 return smoothstep(-1.7,1.7,-p.y-2.+.096*sin(p.x*.36+p.z*.28));
}
float lacing(vec2 p,float time){
 p+=vec2(.331*time,-.117*time);
 p+=.57*vec2(sin(1.83*p.y+.58*time),cos(.876*p.x+.311*time));
 float f=sin(2.358*p.x+sin(p.y*2.96))+sin(3.273*p.y+cos(.773*p.x+.712*time));
 float g=sin(1.751*p.y+1.543*p.x+1.54*sin(.984*p.y))+cos(2.277*p.x-1.61*p.y+.794*time);
 float a=abs(f+.252*g),b=abs(g);
 float edge=1.-smoothstep(.034,.211,min(a,b));
 return edge*(.41+.59*abs(sin(2.651*p.x+time*.863)))+.091*(.5+.5*cos(4.386*p.x+f*3.1));
}
vec3 bathyal(vec3 eye,vec3 d,float time){
 float py=max(.061,d.y+.18);
 vec2 at=eye.xz*.0113+d.xz*(2.31/py);
 float level=smoothstep(7.,46.,-eye.y);
 float mist=.54+.33*cos(at.x*1.58+time*.413+sin(at.y*1.15))+.11*cos(at.x*5.17+time*.127);
 float caustic=lacing(at*1.574,time);
 vec3 floorTint=mix(vec3(.016,.13,.126),vec3(.008,.047,.117),level);
 vec3 middle=mix(vec3(.048,.341,.341),vec3(.011,.154,.232),level);
 vec3 top=mix(vec3(.55,.802,.593),vec3(.136,.638,.651),level);
 vec3 c=mix(floorTint,middle,smoothstep(-.6,.13,d.y));
 c=mix(c,top,smoothstep(.021,.8,d.y)*(.69+.313*mist));
 c+=vec3(.21,.325,.249)*caustic*smoothstep(.09,.66,d.y);
 float ray=abs(sin(3.621*d.z+2.16*d.x+2.06*d.y+time*.111));
 float shaft=pow(max(0.,ray),8.)*smoothstep(-.076,.676,d.y)*(.52+.48*mist);
 return c+shaft*vec3(.114,.233,.189);
}
`
export const tideSky=`
  float depth=submersion(cameraPosition);
  if(depth>.001)col=mix(col,bathyal(cameraPosition,d,clock),depth);
`
export const tideSurface=`
  vec3 atSea=cameraPosition+hazeRay;
  float more=submersion(atSea);
  float wetEye=submersion(cameraPosition);
  if(more>.001||wetEye>.001){
   float vis=length(hazeRay);
   vec3 dc=hazeRay/max(vis,.001);
   float sheer=smoothstep(-1.5,1.2,-atSea.y-1.83);
   float murk=smoothstep(12.,46.,-atSea.y);
   float water=clamp((more*.61+wetEye*.39),0.,1.);
   float path=vis*water;
   float distFade=1.-exp(-.000118*path*path);
   float rays=lacing(atSea.xz*.235+atSea.y*vec2(.041,.071),tideTime);
   vec3 absorption=mix(vec3(.858,.963,1.014),vec3(.714,.909,1.073),murk);
   // 木料和铜饰在近处保留暖色，沿视距逐渐染回黛青。
   float gilt=smoothstep(.047,.23,gl_FragColor.r-gl_FragColor.b+.32*(gl_FragColor.r-gl_FragColor.g));
   absorption+=gilt*(1.-distFade)*vec3(.243,.093,-.164);
   vec3 lit=gl_FragColor.rgb*mix(vec3(1.),absorption,sheer);
   lit+=vec3(.073,.143,.136)*(rays+.051)*sheer*(1.-distFade);
   float layer=max(smoothstep(0.,66.,path)*.478,distFade);
   // At shallow angles the underside of the surface reflects the ocean.
   // Fully emergent scenery vanishes as a submerged eye looks along it.
   float veil=(1.-smoothstep(.24,.72,dc.y))*smoothstep(2.,11.,-cameraPosition.y);
   layer=mix(layer,1.,veil*(1.-more));
   vec3 wash=linearToOutputTexel(vec4(bathyal(cameraPosition,dc,tideTime),1.)).rgb;
   wash*=vec3(.914,1.,1.);
   gl_FragColor.rgb=mix(lit,wash,clamp(layer+.061*water,0.,1.)*max(wetEye,more));
  }
`

