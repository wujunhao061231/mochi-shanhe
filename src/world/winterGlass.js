import {riverLevel} from '../winterCrest.js'
import {standards} from '../iceHunt.js'
// Fractures continue uninterrupted under the low rope binding.
export const lakeCrackle=`
   vec2 dotIce(vec2 u){
    vec3 p=fract(vec3(u.xyx)*vec3(.1247,.1119,.11473));
    p+=dot(p,p.yzx+23.42);
    return fract((p.xx+p.yz)*p.zy);
   }
   vec2 faultIce(vec2 p){
    vec2 b=floor(p),d=fract(p);float a=21.,s=21.;
    for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){
     vec2 v=vec2(float(j),float(k));
     vec2 z=v-d+.083+.834*dotIce(b+v);
     float r=dot(z,z);
     s=min(r,s);
     if(r<a){s=a;a=r;}
    }
    return vec2(sqrt(s)-sqrt(a),a);
   }
`
const stroke=(g,i)=>`vec4(${g.s}.,${g.k}.,${g.sky},${g.low})`
const [one,two,three]=standards.map(stroke)
const brocade=`
 // Head and trailing flights of a feather. The ink lies in the ice.
 vec4 gate=d<4962.?${one}:d<5209.?${two}:${three};
 float dc=gate.x-d;
 if(dc>21.&&dc<113.){
  float idx=d<4962.?0.:d<5209.?1.:2.;
  float X=survey.z*gate.y;
  float lineAt=X>0.?gate.z:-gate.w;
  float isHigh=sign(lineAt);
  float delta=X-lineAt+.038*(dry-.4)+.068*(flake-.47);
  float len=sin(clamp((dc-23.)/88.,0.,1.)*3.14159265);
  float u=(dc-21.)/92.;
  float mark=sin(u*12.725+.3);
  float taper=sqrt(len);
  float fan=mark*.581+.246*sin(19.*u+1.39);
  float M=clamp(len+.3,0.,1.);
  float a=delta+fan*M;
  float wisp=abs(a-.136*taper+.27*sin(25.16*u));
  float field=abs(a+fan*.131)*(.821+.16*mark)/(.112+1.21*taper);
  float plumes=smoothstep(.14,.738,stroke*1.04+.17*micro);
  float angle=dc*.561-abs(a)*1.224;
  float fleck=pow(.5-.5*cos(angle*3.12),2.);
  float narrow=1.-smoothstep(.113,.661,field+.095*flake);
  float broad=(1.-smoothstep(.236,1.817,field))*(.51+.32*plumes);
  float edge=abs(field-.711-.175*sin(.614*dc+isHigh*3.84));
  float gilt=(1.-smoothstep(.032,.09+min(.173,fwidth(edge)),edge))*(.519+.471*micro);
  float dotty=(1.-smoothstep(.036,.063+min(.196,fwidth(a)),wisp))*(.68+.278*micro);
  float braid=smoothstep(.246,.61,abs(a))*(1.-smoothstep(.28,1.07,field));
  vec2 tip=vec2(a+.441,dc-39.);
  vec2 base=vec2(a-.377,(dc-95.)*.43);
  float rosette=1.-smoothstep(.037,.09+min(.143,fwidth(a)),abs(length(base)-(.84+.258*cos(6.*atan(base.y,base.x)))));
  float chip=1.-smoothstep(.047,.291,length(base));
  float fade=smoothstep(21.,34.,dc)*(1.-smoothstep(100.,111.,dc));
  float lock=abs(nock.x-idx)<.1&&isHigh*nock.y>0.5?clamp(nock.z+nock.w,0.,1.):0.;
  float wind=.5+.5*sin(dc*.461+wetTime*7.8+field*.49);
  float flux=lock*(.43+.57*wind);
  vec3 heavy=isHigh>0.?vec3(.549,.056,.017):vec3(.005,.221,.185);
  vec3 light=isHigh>0.?vec3(1.,.316,.057):vec3(.015,.879,.732);
  vec3 dust=isHigh>0.?vec3(1.,.758,.264):vec3(.567,1.,.926);
  vec3 ink=mix(heavy,light,.101+.546*plumes+.187*flux+.185*fleck);
  clearIce=mix(clearIce,heavy,fade*broad*.794);
  clearIce=mix(clearIce,ink,clamp(fade*(narrow*.739+.583*braid*(.691+.31*fleck)+.17*broad),0.,1.));
  float warm=max(max(gilt*.73,dotty),rosette+chip);
  clearIce=mix(clearIce,dust,fade*min(1.,warm*(.45+.36*wind+.484*flux)));
  clearIce+=fade*flux*(dust*warm*.477+light*(.471*broad+.837*narrow));
 }
`
export const winterFilm=`
 if(d>4669.&&d<5506.||d>9951.&&d<10754.){
  float mirror=smoothstep(4682.,4771.,d)*(1.-smoothstep(5412.,5501.,d));
  float polar=smoothstep(9951.,10049.,d)*(1.-smoothstep(10656.,10754.,d));
  float rink=max(mirror,polar);
  vec2 p=pRoad.xz;
  float soft=texture2D(roadMarks,p*.037).g;
  float micro=texture2D(roadMarks,p*vec2(.269,.819)).r;
  float sheet=texture2D(roadMarks,p*.011).g;
  vec2 grain=vec2(.094*p.x-.052*p.y,.052*p.x+.061*p.y);
  vec2 fracture=faultIce(grain+.032*micro+.108*soft);
  float cut=fracture.x;
  float F=min(.118,fwidth(cut));
  float lace=1.-smoothstep(.004,.012+F,cut);
  float vein=abs(abs(fract(grain.x*.836-.683*grain.y+soft*.217)-.5)-.173);
  float fork=1.-smoothstep(.0012,.017,vein);
  float grainy=smoothstep(.18,.74,dry*.397+.603*paper);
  float facet=1.-smoothstep(.0012+F,.06+F,cut);
  vec2 pool=vec2(.97*p.x-.16*p.y,.46*p.x+1.74*p.y)+.83*soft;
  vec2 dotP=dotIce(floor(pool));
  float air=length(fract(pool)-.186-.544*dotP);
  float bubble=(1.-smoothstep(.016,.045+fwidth(air),abs(air-.103*dotP.x)))*smoothstep(.534,.79,soft);
  float dust=pow(max(dot(normalize(vec3(-.671,.227,.681)),refl),0.),77.);
  float margin=smoothstep(.719,.995,side+.171*(sheet-.5)+.061*sin(2.162*d+micro));
  float airLight=(.277+.72*micro)*(.211*fork+.653*lace+.131*facet);
  float frostMix=clamp(margin*.811+.63*powder*side+.132*scud,0.,1.);
  float track=survey.z+.471*sin(d*.112+.397*across)+.051*(paper-.47);
  // Two narrow blades skid in parallel, with softened ends.
  float blade=abs(abs(fract(track*.3144+.26*sin(d*.081))-.5)-.06);
  float scratch=(1.-smoothstep(.0,.008+min(.02,fwidth(blade)),blade))*smoothstep(.301,.79,stroke)*overhead;
  vec3 clearIce=mix(vec3(.023,.087,.128),vec3(.147,.384,.436),clamp(.77*sheet+.35*soft+.261*micro-.147,0.,1.));
  clearIce=mix(clearIce,vec3(.056,.174,.233),.416*polar);
  clearIce*=.633+.41*grainy+.14*flake;
  clearIce+=vec3(.301,.544,.697)*(airLight+bubble*.192*overhead+scratch*.36);
  clearIce+=vec3(.84,.757,.523)*(dust*micro*.298+.026*flake);
  clearIce=mix(clearIce,snow,frostMix);
  clearIce+=vec3(.16,.171,.22)*w*(.252+.371*soft);
  float lower=smoothstep(9975.,10034.,d)*(1.-smoothstep(10475.,10552.,d));
  if((mirror>.031||lower>.01)&&pondVisible>.5){
   vec4 H=pondMatrix*vec4(p.x,mirror>.031?17.113:${riverLevel+.013},p.y,1.);
   vec2 ab=H.xy/max(.01,H.w)*.5+.5;
   vec2 tear=vec2(.0015*(soft-.5),.0045*(micro-.5));
   if(lower>.01)tear+=vec2(.006*(sheet-.421),.026*(soft-.381)+.011*(flake-.43))*.841;
   vec4 ink=texture2D(pondImage,ab+tear);
   ink=.676*ink+.324*texture2D(pondImage,ab-.521*tear);
   if(lower>.01){
    vec2 streak=vec2(.00081,.0061)*(.53+.761*soft);
    ink=.43*ink+.285*(texture2D(pondImage,ab-.67*tear+streak)+texture2D(pondImage,ab+.86*tear-streak));
   }
   float edge=max(abs(ab.x-.5),abs(ab.y-.5));
   float view=(1.-smoothstep(.395,.498,edge))*(1.-smoothstep(56.,144.,H.w));
   vec3 tint=mix(ink.rgb/max(.53,ink.a),vec3(.197,.324,.379),.16);
   clearIce=mix(clearIce,tint,(1.-frostMix)*view*ink.a*(.276+.402*w)*max(lower*(.531+.321*flake),mirror));
  }
  if(polar>.03){
   float brush=texture2D(roadMarks,grain*vec2(.337,2.614)+.31*soft).g;
   float chalk=texture2D(roadMarks,p*vec2(.151,.618)+.27*micro).r;
   float b=smoothstep(.468,.824,.21*brush+.27*micro+.244*sheet+.623*soft);
   float coral=smoothstep(.523,.792,brush*.346+chalk*.386+.333*micro+.174*paper);
   float ribbon=sin(grain.x*15.63+grain.y*3.57+3.14*sheet+.712*flake);
   float glaze=.148*flake+.452*brush+.211*chalk+.223*micro+.217*paper;
   clearIce*=.579+.327*glaze+.194*b+.12*coral;
   clearIce+=vec3(.184,.292,.371)*(.431*airLight+.22*coral*glaze+.085*b+.073*glaze*glaze+.053*ribbon*b);
   if(footfall.z>=0.&&footfall.z<8.63){
    vec2 r=vec2(survey.z-footfall.y,d-footfall.x);
    float t=footfall.z;
    float hard=footfall.w;
    float phase=length(r)+.316*soft+.43*micro-69.*t;
    float rim=1.-smoothstep(.051,1.64,abs(phase));
    float tone=1.-smoothstep(.16,1.27,abs(phase+5.1+soft));
    float splash=exp(-.0073*phase*phase)*(1.-smoothstep(.561,2.361,t));
    float wake=(rim+.643*tone+1.361*splash)*smoothstep(.0,.134,t)*(1.-smoothstep(.41,2.46,t));
    // Cracks open towards the low sun only beneath the leading edge.
    float shine=airLight+.081*coral+.086;
    vec3 sun=mix(vec3(.226,.788,1.18),vec3(1.21,.781,.352),hard);
    clearIce+=sun*shine*wake*1.09;
    if(hard>.5){
     float along=r.y-81.67*t;
     float u=(d-9963.)*.047-.74*t;
     float pos=3.141*sin(u)+1.631*sin(u*.49+.611);
     float z=survey.z-pos-footfall.y*(1.-smoothstep(0.,64.,r.y))+.367*(brush-.451)+.292*(micro-.434);
     float turn=sin(u*2.41+.81*t+.111*along);
     float edges=abs(abs(z)-(.53+.441*turn+.19*ribbon));
     float spine=exp(-.512*z*z)*(.396+.661*b);
     float pennant=.27*exp(-.54*abs(z))+.631*spine+.541*exp(-5.211*edges);
     float tails=exp(-.424*abs(z+2.741*turn))*b;
     float bloom=smoothstep(-89.,-16.,along)*(1.-smoothstep(-4.,21.,along));
     float haze=smoothstep(-219.,-56.,along)*(1.-smoothstep(-9.,32.,along));
     float fold=sin(2.47*z-.411*r.y);
     vec3 flame=mix(vec3(.133,.861,.974),vec3(1.13,.613,.112),.586+.231*turn+.177*fold);
     float strength=smoothstep(.04,.711,t)*(1.-smoothstep(4.57,6.31,t))*(1.-smoothstep(10264.,10361.,d))*smoothstep(0.,39.,r.y);
     clearIce+=strength*(flame*(bloom*pennant+haze*tails*.629)+vec3(.247,.741,1.148)*haze*shine*1.413);
    }
   }
  }
  if(mirror>.01){${brocade}}
  diffuseColor.rgb=mix(diffuseColor.rgb,clearIce,rink);
  wet=mix(wet,.046,rink);
 }
`
