import {threadArt} from './peonyRoute.js'
import {skinSheet} from './lotusHide.js'
// Signed offset, in metres, is interpolated across the real mesh, even
// when the bank varies and the slip face is much wider than the city path.
export const mica=`
 float lat=survey.z;
 float eddy=sin(d*.169+lat*.46+.74*wind)+.531*sin(d*.421+lat*1.416);
 float flow=wetTime*.261;
 vec2 windgrain=vec2(lat*.334,d*.152+lat*.017);
 float fleck=texture2D(roadMarks,windgrain+vec2(.92,0.)).r;
 float brushed=texture2D(roadMarks,windgrain*vec2(.611,4.01)+vec2(-.28,wetTime*.027)).g;
 float shade=.67*paper+.33*flake;
 float powder=clamp(.623+(side-.753)*1.171+shade*.632+eddy*.13,.0,1.);
 float spiral=lat*3.82+d*4.227+2.784*sin(d*.271+lat*.51)-1.72*eddy;
 float rolloff=1.-smoothstep(.83,4.69,fwidth(spiral));
 float sweep=.5+.5*cos(spiral+1.428*fleck);
 float lip=pow(sweep,3.)*(1.-.67*shade);
 vec3 amber=mix(vec3(.649,.334,.128),vec3(.974,.681,.349),shade);
 amber*=.866+.161*dry+.131*brushed+rolloff*(.226*lip-.067*sweep-.027);
 amber+=vec3(.18,.106,.076)*pow(max(0.,grain-.236*fleck),9.)*overhead;
 #if LYRE_WOOD==0
  float dune=smoothstep(.31,.95,m);
  float blend=.097+.91*dune;
  float coast=smoothstep(.36,.826,v+eddy*.143+.126*paper);
  diffuseColor.rgb=mix(diffuseColor.rgb,amber,blend*clamp(.103+.54*dune+powder*coast,.0,1.));
  float windLine=sin(d*.033-.21*lat+eddy*.17)+.638*cos(d*.071+lat*.181);
  float verge=smoothstep(.436,.883,side+.22*windLine);
  diffuseColor.rgb=mix(diffuseColor.rgb,amber,verge*(.071+.445*dune)*powder);
  float old=abs(sin(.023*d+.087));
  diffuseColor.rgb*=mix(vec3(.953,.86,.77),vec3(.926,1.073,1.123),old*old*(1.-dune));
  if(d>2014.&&d<2719.){
   // Wet stone. A scalloped wash follows the actual line of contact
   // with the lake, including the bank and both sloping approaches.
   float shore=smoothstep(2014.,2155.,d)*(1.-smoothstep(2586.,2719.,d));
   float r=(pRoad.y+.968)*34.48276+.173*sin(.617*d+1.14*wetTime+1.15*eddy);
   float seep=shore*(1.-smoothstep(-.072,3.33,r+.69*windLine-.713*shade));
   float bronze=cos(.716*d+.61*brushed);
   float reed=sin(8.646*r+1.87*bronze+2.613*fleck-1.49*wetTime);
   float lace=pow(.5+.5*reed,3.)*(1.-smoothstep(.33,1.727,fwidth(r)))+(1.-smoothstep(-.081,.111,abs(r)-.358));
   float glaze=shade*.219+.714;
   vec3 slab=glaze*mix(diffuseColor.rgb*vec3(.921,.921,.874),vec3(.487,.368,.199),.163);
   diffuseColor.rgb=mix(diffuseColor.rgb,slab,shore);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.461,.78,.946)+vec3(.036,.11,.084),seep);
   diffuseColor.rgb+=seep*seep*lace*vec3(.562,.722,.531)*(.39+.414*brushed);
   wet+=.58*seep;
  }
  if(d>4928.&&d<5417.){
   float lane=d<(5047.35+5329.75)*.5?d-5047.35:d-5329.75;
   float lip0=lane+1.035*eddy+1.413*windLine+.61*lat;
   float lip1=lane+.71*sin(.736*lat+wetTime*1.674)+.518*windLine;
   float toe=1.-smoothstep(4.7,16.6,abs(lip1));
   float gloom=1.-smoothstep(5.7,24.97,abs(lip0-3.151)-3.67*side);
   float freckle=sin(4.78*lip1+3.16*stroke+2.13*brushed-3.16*wetTime);
   float scatter=toe*(.17+.35*side+smoothstep(.09,.88,freckle+.41*powder)*.329);
   diffuseColor.rgb=mix(diffuseColor.rgb,amber,scatter);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.451,.396,.598),gloom);
   diffuseColor.rgb+=vec3(.162,.093,.047)*toe*freckle*freckle*shade;
  }
  if(d>6140.&&d<6811.){
   float darkFleet=0.;
   for(int k=0;k<4;k++){
    vec4 b=yardang[k];
    if(dot(b.zw,b.zw)<.0001)continue;
    vec2 axis=normalize(b.zw),stream=pRoad.xz-b.xy;
    float sail=length(b.zw);
    float lon=dot(axis,stream)*.043;
    float across=stream.x*axis.y-stream.y*axis.x;
    float shot=length(vec2(lon,across*.119));
    float blade=length(vec2(lon-.775,across*.067));
    float veil=1.-smoothstep(.316,1.243,shot+.127*shade);
    float crest=1.-smoothstep(.012,.539,abs(lon-.696)+.456*blade);
    darkFleet+=sail*(veil+.256*crest);
   }
   diffuseColor.rgb*=mix(vec3(1.),vec3(.537,.585,.72),clamp(darkFleet,.0,1.));
  }
  ${skinSheet}
  if(d>8116.&&d<9162.){
   float slant=smoothstep(8116.,8367.,d)*(1.-smoothstep(9022.,9162.,d));
   float fade=smoothstep(8314.,8453.,d)*(1.-smoothstep(8888.,8988.,d));
   float fall=-3.16+6.08*smoothstep(8601.,8819.,d)+1.219*sin((d-8520.)*.0228-.146);
   float delta=lat-fall;
   float contour=delta+.389*eddy+.166*sin(.077*d+delta);
   float bed=fade*(1.-smoothstep(2.719,5.39,abs(contour)+.932*(shade-.508)));
   float seam=fade*(1.-smoothstep(.0,.848,abs(abs(contour)-4.363)));
   float shift=sin(d*.424+lat*.333+sin(.134*d+lat)-flow*9.54);
   float tide=smoothstep(.86,1.05,shift+.183*(brushed-.41));
   float veins=(.55+.45*sin(7.8*contour+3.*fleck+1.1*eddy))*(.59+.41*cos(d*.536+1.8*contour));
   float foil=smoothstep(.52,.921,brushed+.197*fleck);
   vec3 wave=mix(vec3(.448,.125,.044),vec3(.94,.416,.096),shade);
   wave*=.853+.22*brushed+.148*powder+rolloff*.108*lip;
   wave+=vec3(.562,.368,.128)*foil*veins*(.581+.29*shift)+vec3(.29,.193,.084)*tide*foil;
   amber=mix(amber*vec3(.987,.951,.889),wave,bed);
   amber+=seam*vec3(.73,.539,.397)*(foil*.76+.22*veins)*(.786+tide*.317);
   amber*=1.-.12*rim;
   diffuseColor.rgb=mix(diffuseColor.rgb,amber,slant);
  }
 #else
  float patina=.5+.5*sin(d*.024+eddy*.132);
  diffuseColor.rgb*=mix(vec3(.691,.829,.867),vec3(1.097,.943,.813),patina);
  diffuseColor.rgb+=vec3(.091,.078,.039)*grain*rim;
  if(d>9888.&&d<10503.){
    float t=abs(lat-.333*sin(d*.181+lat*.51));
    float taper=1.-smoothstep(5.5,8.22,t);
    float figure=smoothstep(.21,.77,sin(t*1.71-.17*d+1.7*eddy));
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.166,1.916,2.43),.634*taper);
    diffuseColor.rgb+=vec3(.132,.075,.034)*figure*taper*pow(shade,2.);
  }
 #endif
 ${threadArt}
`
