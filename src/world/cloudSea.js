// The two decks cross the winding road at several heights. Integrate
// a soft band along the ray, including from inside a layer. The profile
// is a smooth cubic whose derivative has a compact support.
export const wuHaze=`
uniform vec2 moonTide;
uniform sampler2D selenograph;
float wuColumn(float a,float b,float h,float w){
 float d=b-a;
 vec2 v=clamp((vec2(a,b)-h)/w,-1.,1.);
 vec2 t=v-v*v*v/3.;
 return abs(d)<.31?1.-v.x*v.x:w*(t.y-t.x)/d;
}
float wuFloor(vec2 p){
 return 8.75*sin(.0193*p.x+.0132*p.y+.092*solarTime)+6.29*cos(.0371*p.y+.0185*p.x-.164*solarTime)+3.128*sin(.0783*p.x-.033*p.y+.29*solarTime);
}
vec4 wuLayer(vec3 eye,vec3 ray,float road){
 float dist=min(road,244.);
 vec3 point=eye+ray*dist;
 if(max(point.y,eye.y)<49.||min(point.y,eye.y)>374.||dist<7.)return vec4(0.);
 float origin=eye.y+wuFloor(eye.xz);
 float end=point.y+mix(wuFloor(point.xz),0.,.741*smoothstep(56.,228.,dist));
 float under=wuColumn(origin,end,105.3,32.1);
 float over=wuColumn(origin,end,306.2,39.6);
 float breath=under+over;
 if(breath<.002)return vec4(0.);
 float day=over/breath;
 float y=mix(105.3,306.2,day);
 float d=end-origin;
 float part=mix(.437,clamp((y-origin)/((d>=0.?1.:-1.)*max(abs(d),.1)),.17,.809),smoothstep(51.,118.,abs(d)));
 vec2 xz=eye.xz+ray.xz*dist*part;
 xz+=vec2(-2.141,1.763)*solarTime;
 vec2 p=xz*.00952;
 float wave=.432*sin(p.y*4.12+.742*sin(p.x*3.7))+.374*sin(p.x*3.96-p.y*3.187+.473*cos(p.x*6.16))+1.;
 vec2 uv=.5+.438*sin(p*vec2(.533,.744)+vec2(.11*wave,-.008*solarTime));
 float wash=texture2D(art,uv).r;
 float silk=texture2D(art,.5+.414*cos(p*vec2(1.421,2.827)+vec2(-.02,.016)*solarTime+.446*wave)).g;
 float rough=.631*wash+.412*silk+.165*wave;
 float wisp=smoothstep(.173,.788,rough);
 float bottom=1.-smoothstep(-.446,.015,ray.y);
 float tau=max(0.,dist-12.)*breath*(.00256+wisp*.00627);
 float thin=.24+.489*bottom+.078*(1.-day);
 thin*=1.-smoothstep(.023,.281,ray.y);
 thin*=1.-.651*smoothstep(186.,386.,road);
 float sunray=smoothstep(.29,.96,dot(sunVec,ray));
 float sky=smoothstep(-.69,.163,ray.y);
 vec3 cool=mix(vec3(.229,.239,.377),vec3(.476,.408,.563),day);
 vec3 high=mix(vec3(.747,.714,.769),vec3(.963,.796,.718),day);
 high+=vec3(.077,.041,.02)*sunray;
 vec3 paint=mix(cool,high,.141+.573*wisp+.076*wave+.083*sky);
 paint*=mix(vec3(1.),vec3(.363,.621,.862),moonTide.x);
 float fade=smoothstep(23.,111.,dist);
 return vec4(paint,clamp((1.-exp(-tau))*(.13+.87*fade)*thin,.0,.914));
}`
export const wuSky=`
  float honey=length(sunVec-ray);
  if(honey<.759){
   vec2 e=vec2(dot(ray,vec3(-.298,0.,-.955)),ray.y-sunVec.y);
   float w=texture2D(art,.5+e*vec2(1.87,4.63)).g;
   float threads=texture2D(art,.47+e*vec2(.638,6.393)+solarTime*.0019).r;
   float glow=exp(-7.47*honey);
   float ring=1.-smoothstep(.066,.069,honey+.003*(w-.432));
   float film=smoothstep(.214,.56,threads+.217*w);
   vec3 core=mix(vec3(1.197,.472,.184),vec3(1.243,.886,.52),.536*film+.444*smoothstep(-.06,.04,e.y));
   c=mix(c,c*vec3(1.257,.938,.792)+vec3(.254,.077,.012),.712*glow);
   c=mix(c,core,ring*(.852+.148*film));
   c+=vec3(.466,.246,.147)*glow*(.676+.54*film+.31*w);
  }
  float midnight=moonTide.x;
  vec3 moonDir=normalize(vec3(-.986,.168+.041*midnight,.123));
  float moon=length(ray-moonDir);
  float radius=.065+.073*midnight;
  if(midnight>.001){
   float h=smoothstep(-.097,.476,ray.y+.083*c.g);
   vec3 deep=mix(vec3(.291,.411,.509),vec3(.016,.038,.117),h);
   vec3 night=mix(deep,c*vec3(.237,.421,.682),.377);
   float cool=exp(-3.07*moon);
   c=mix(c,night+vec3(.093,.116,.119)*cool,.979*midnight);
   if(ray.y>.023&&moon>radius){
    // A fine dusting of stars at a fixed celestial longitude.
    vec2 sq=vec2(yaw*3.141593,ray.y)*43.;
    vec2 cell=floor(sq);
    float star=fract(sin(dot(cell,vec2(34.37,121.19)))*1543.147);
    vec2 delta=fract(sq)-.225-.577*fract(vec2(star*5.41,star*18.73));
    float shine=1.-smoothstep(.004,.077,length(delta));
    c+=vec3(.74,.712,.512)*smoothstep(.893,1.,star)*shine*midnight*h*(.713+.286*moonTide.y*sin(solarTime*1.621+star*183.7));
   }
  }
  if(moon<.934){
   vec2 e=vec2(dot(ray,vec3(-.124,0.,-.992)),ray.y-moonDir.y);
   float r=texture2D(art,.53+e*vec2(2.65,5.22)).g;
   float d=moon+.0037*(r-.482);
   float disc=1.-smoothstep(radius-.0012,radius+.0021,d);
   float cut=smoothstep(.051,.053,length(e-vec2(.027,.016))+.003*r);
   float wax=mix(.69+.31*cut,1.,midnight);
   vec3 pearl=vec3(1.047,.953,.722)*(.866+.184*r);
   float halo=exp(-9.9*abs(moon-radius));
   if(midnight>.001){
    float gauss=exp(-77.*abs(moon-radius));
    c+=vec3(.286,.197,.079)*midnight*(halo+.79*gauss);
    if(d<radius+.0023){
     vec2 loc=.5+(e+vec2(.0023,.0016)*(r-.52))*(.49/radius);
     vec3 image=texture2D(selenograph,loc).rgb;
     image=pow(image,vec3(.871));
     vec2 p=e*vec2(2.17,12.79)+vec2(.744,.413);
     float veil=texture2D(art,.5+.466*sin(p+vec2(.073*solarTime*moonTide.y,0.))).g;
     float ink=smoothstep(.378,.826,veil-.49*e.y+.08*r);
     pearl=mix(pearl,image*(.983+.176*r)+vec3(.199,.094,.082)*ink,midnight*.947);
    }
   }
   if(midnight>.012&&moon<.463){
    // Flat strands of gold move in front of the disk. Deform their edges
    // in the same scroll space as the high mountains.
    vec2 silk=vec2(.371+e.x*1.378+.0047*solarTime*moonTide.y,.41+e.y*2.827);
    float shear=.0042*cos(silk.x*21.+7.*r)+.0127*sin(silk.x*8.)+.066*e.x;
    float linen=texture2D(art,vec2(silk.x,silk.y+2.377*shear)).r;
    float vi=e.y+shear+.047*(linen-.36);
    float strands=exp(-abs(vi+.096)*87.)+.561*exp(-abs(vi+.071)*147.)+.651*exp(-abs(vi-.061)*314.);
    float taper=1.-smoothstep(.087,.434,moon);
    float shade=taper*(.216*linen+.788*strands+.593*(1.-smoothstep(-.153,-.078,vi)));
    vec3 amber=mix(vec3(.951,.561,.224),vec3(.719,.684,.891),smoothstep(.126,.324,moon));
    c=mix(c,amber,clamp(shade*.661,0.,.74)*midnight);
    pearl=mix(pearl,vec3(1.091,.863,.567),clamp(.784*shade,0.,.836)*midnight);
   }
   c=mix(c,pearl,disc*wax);
   c+=vec3(.147,.113,.118)*exp(-8.187*moon);
  }
`
export const wuSurface=`
    if(fogZ>8.){
     vec4 gauze=wuLayer(cameraPosition,hazeRay/fogZ,fogZ);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(vec4(gauze.rgb,1.)).rgb,gauze.a);
    }
`
