import {hubSpace,fitBody,wellCut} from './clearance.js'
import {soulSource,clothSource,alive} from './life.js'
import * as T from 'three'
import {color,V} from '../util.js'
import {lightField,sunSample} from '../sun.js'
import {washField,inks} from '../washField.js'
import {studioFragment,baked,shadowAtlas,lightVec,uvMatrix,studioEnv} from '../bake.js'
import {sceneLight} from '../finish.js'

const vert=`
 attribute vec3 mark;
 varying vec3 wp,normalW,vInk,flags;
 varying vec2 st;
 varying float depth;
 uniform float clock,sweep,wind;
 uniform vec3 binding;
 ${soulSource}
 ${clothSource}
 ${hubSpace}
 ${fitBody}
 void main(){
   vec3 p=position;
   live(p,soul,mark,uv);
   // Track a load back through the moving motif, fading into the
   // original pigment. A guarded strike closes inwards from the rim.
   float beat=max(imprint.x,imprint.w*.816);
   if(beat>.01){
    float f=1.-beat,across=clamp(abs(p.x)*.83,0.,1.);
    float place=imprint.z==2.?1.-across:imprint.z<0.?.51-.42*imprint.y*p.x:
      clamp((p.z+2.21)*.217+.117*abs(p.x),0.,1.);
    float transit=1.-smoothstep(.034,.247,abs(place-f*1.38));
    float moving=step(.5,soul.x);
    lightPulse.x+=transit*(.183+.557*moving)*smoothstep(.03,.43,beat);
   }
   ruffle(p,mark);
   tailor(p,soul.x);
   // Patches lift as whole strokes, with one phase per nib. At the peak
   // the paper is empty, so a reset never drags an intact car sideways.
   if(binding.y>.001){
    float a=fract(mark.y*.7313+soul.y*.19337);
    float q=binding.y*(.49+.81*a);
    float v=6.2831853*a;
    p.x+=q*(sin(v)*1.213+.42*p.x);
    p.y+=q*(.529+1.152*a)+.077*q*position.z;
    p.z+=q*(.721*cos(v)+.418*p.z);
   }
   vec4 vec=modelMatrix*vec4(p,1.);
   wp=vec.xyz;
   normalW=normalize((vec4(normalMatrix*normal,0.)*viewMatrix).xyz);
   st=uv;flags=mark;vInk=color;
   vec4 mv=viewMatrix*vec;
   depth=-mv.z;
   gl_Position=projectionMatrix*mv;
 }`
const frag=`
 ${studioFragment}
 ${sunSample}
 ${hubSpace}
 ${wellCut}
 varying vec2 lightPulse;
 uniform vec3 soot,ore,wash,pale,rim,sceneLight,fogColor;
 uniform float fogDensity,shine,clock,sweep,mist;
 uniform vec3 binding;
 uniform sampler2D xuan;
 uniform sampler2D glyph;
 varying vec3 wp,normalW,vInk,flags;
 varying vec2 st;
 varying float depth;
 float sat(float x){return clamp(x,0.,1.);}
 float arc(float x,float a,float d){return 1.-smoothstep(.002,d,abs(x-a));}
 void main(){
   float gap=binding.y>.12?1.:clearance();
   if(gap<0.)discard;
   vec3 normalFace=normalize(normalW);
   if(!gl_FrontFacing)normalFace=-normalFace;
   vec3 eye=normalize(cameraPosition-wp);
   float face=abs(dot(normalFace,eye));
   float key=dot(normalFace,normalize(vec3(-.59,.86,-.39)));
   if(baked>.5&&wp.y<0.)normalFace.y*=-1.;
   float mo=flags.x,s=flags.y;
   float u=st.x+lightPulse.y,v=st.y,t=abs(2.*v-1.);
   // The brush has a dry tip, a soft belly and a sediment line at its edge.
   vec2 q=vec2(u*1.032+s,v*.394-.78*s+.069*sin(4.*u+s));
   vec4 dye=texture2D(xuan,q);
   vec4 wet=texture2D(xuan,vec2(.586*u+s,v*.684)+.123*dye.rr);
   vec4 grain=texture2D(xuan,vec2(s+2.78*u,v*.937+.166*u));
   vec4 bristle=texture2D(xuan,vec2(.6*u+s,v*.336+.035*dye.r+.016*wet.g+.053*sin(2.2*u+s)));
   float flood=(dye.r-.5)*.712+(wet.r-.5)*.815+(dye.g-.5)*.171;
   float fibre=(bristle.b-.462);
   float paper=(grain.a-.5)*.093+(dye.a-.5)*.059;
   if(binding.y>.001){
    float dissolve=bristle.b*.381+.218*wet.g+.284*fract(s*.773)+.117*grain.g;
    if(dissolve<binding.y*.916-.069)discard;
   }
   float ao=occlusion(wp,normalFace);
   float diffuse=.687+.21*normalFace.y+.153*key;
   vec3 silk=vec3(1.,.992,.939);
   float light=diffuse*.516+(.503+.173*step(.47,diffuse+.14*flood))+.101*flood;
   vec3 pigment=vInk;
   vec3 c=pigment;
   float rimLine=1.-smoothstep(.053,.137+fibre*.044,face);
   if(mo<2.5||(mo>5.5&&mo<6.5)||mo>7.5){
     bool dry=mo>1.5&&mo<2.5;
     float end=pow(sat(u),3.5);
     float breakage=(dye.g-.5)*.081+(wet.g-.5)*.042+fibre*(.121+.211*end);
     float tip=(dry?.256:.024)+(.059+.438*end)*(dry?1.:.316);
     float edge=t+breakage*tip*3.33;
     float split=bristle.b*.613+wet.g*.219+grain.a*.125;
     if((edge>1.013)||(dry&&end*.694+.24*t>split+.29))discard;
     // Uneven pools of colour left by overlapping, partly dry bristles.
     float toe=smoothstep(.23,.857,abs(2.*st.x-1.));
     float bleed=.392*fibre+flood+.067*(grain.a-.5);
     float grainEdge=step(.771,t+bleed*.241);
     if(mo>5.5&&mo<6.5&&toe*(.481+.379*t+.433*bristle.b)>.936)discard;
     float stain=sat(flood+.491+.187*fibre+.048*t);
     float level=smoothstep(.332,.404,stain)*.178+smoothstep(.594,.662,stain)*.165+.655*stain;
     float body=.063+level*.952;
     c=mix(pigment*.756,pigment*1.124+.131*silk,body);
     float skip=smoothstep(.627,.827,bristle.b+.13*dye.g+.067*wet.a);
     float loose=skip*sat(.172*toe+.31*t*t+.069+.266*grainEdge);
     vec3 frost=mix(pale,silk,.54);
     c=mix(c,frost,loose*(dry?.839:.462));
     float runout=smoothstep(.57,.981,abs(bleed)+.14*t)*(.316+.64*toe);
     c=mix(c,ore*.782+pigment*.218,runout*.49);
     float deposit=arc(stain,.481,.033)*.176+smoothstep(.28,.676,abs(flood))*.241;
     c=mix(c,soot,.131*(1.-level)+deposit);
     c=mix(c,pigment*.58+.42*ore,smoothstep(.54,.984,edge+.135*stain)*.653);
     c=mix(c,soot,smoothstep(.867+.108*wet.r,1.,edge)*.756+.143*rimLine);
     float dash=smoothstep(.566,.903,fibre+.638*t*t+.127*(grain.a-.5))*sat(.383+.64*u);
     c=mix(c,silk,dash*(dry?.83:.47));
     float stroke=arc(t+.112*flood,.754,.035);
     c=mix(c,pale,stroke*smoothstep(.31,.603,dye.r+.168*fibre)*.352);
     if(mo>16.5){
       // A brushed reflection painted in polar coordinates on a shallow
       // spherical mirror. Keep the image continuous over the seam.
       vec2 C=vec2(cos(st.x*6.2831853),sin(st.x*6.2831853))*st.y;
       vec3 ray=reflect(-eye,normalFace);
       vec2 Q=vec2(C.x+.32*lightPulse.y+.57*ray.x,C.y+.53*ray.y);
       vec3 swash=texture2D(xuan,Q*.215+vec2(.186,.59)).rgb;
       float hills=.25*sin(Q.x*4.46+.483)+.214*sin(Q.x*9.2+.21)+.341*(swash.g-.46);
       float layer=smoothstep(-.062,.087,Q.y-hills);
       float layer2=smoothstep(-.043,.043,Q.y+.466-hills*.47-.21*swash.b);
       vec3 m=mix(soot,ore,.116+swash.g*.481);
       m=mix(m,wash*.812+.14*pale,layer2*.863);
       c=mix(m,pale*(.821+.225*swash.r),layer*.932);
       float line=arc(C.x-.55*C.y+.417*ray.z,.28,.043);
       c+=.191*line+.082*(swash.r-.47)+.043*sin(249.*st.y);
       c=mix(c,rim,smoothstep(.832,.985,st.y)*.371);
       light=1.;ao=1.;
     }else if(mo>15.5){
       // Cyan pigment advances from the petal base, pooling at the wire.
       float fill=smoothstep(st.x-.088,st.x+.09,lightPulse.y*1.21-.093+.091*flood);
       vec3 clay=mix(pale,vec3(.8,.708,.535),.26+.147*flood);
       vec3 glassPaint=mix(c,pigment,.336)+vec3(.029,.068,.063)*(.9+flood);
       c=mix(clay,glassPaint,fill);
       c=mix(c,ore,.24*smoothstep(.79,1.,t+.062*flood));
       light=mix(light,1.,.377);
     }else if(mo>14.5){
       // Quiet interference colour along each sliver of mother of pearl.
       float hue=face*4.9+s*1.04+.461*wet.g+.51*u+.13*fibre;
       vec3 pearl=.828+.146*sin(hue+vec3(.76,2.46,4.11));
       vec3 shell=mix(silk*pearl,pigment,.451+.138*flood);
       float fibrous=.029*sin(46.*(u+.19*v)+wet.r);
       c=mix(c,shell+fibrous,.79);
       c=mix(c,soot,(.061+.177*rimLine)*(.79-flood*.25));
       light=mix(light,1.,.32);
     }else if(mo>13.5){
       vec2 axis=st*2.-1.;
       float r=length(axis);
       float noon=lightPulse.y;
       float terminator=-(1.-noon*2.)*sqrt(max(0.,1.-axis.y*axis.y));
       if(r>1.||axis.x>terminator+.072+flood*.081)discard;
       c=mix(pigment,pale,.394+flood*.34);
       c=mix(c,rim,.137+.357*smoothstep(.83,.97,r));
       light=1.12;ao=1.;
     }else if(mo>12.5){
       float p1=sin(st.x*158.4)*sin(st.y*99.2);
       float warp=sin(st.x*547.+.26*fibre);
       c*=.95+.043*p1+.045*warp+.039*sin(st.y*413.);
       c=mix(c,pale,.18*step(.66,p1));
     }else if(mo>11.5){
       float ix=floor(flags.y+.1);
       vec2 uv=vec2((mod(ix,7.)+st.x)/7.,(1.-floor(ix/7.)+st.y)*.249);
       vec4 letter=texture2D(glyph,uv);
       c=mix(c,soot,letter.a);
     }else if(mo>10.5){
       float a=grain.g*.53+wet.r*.24+dye.g*.261;
       float cell=arc(a,.59,.047);
       c=mix(c,ore,.13);
       c=mix(c,pale,cell*.39);
       c+=smoothstep(.782,.881,a)*.239;
     }else if(mo>9.5){
       float vein=arc(flood,.113,.061);
       float mist=.13+.331*pow(1.-clamp(face,0.,1.),2.);
       c=mix(c,pale,mist+.175*vein);
       c=mix(c,wash,.26*sat(.33+flood));
       c+=lightPulse.x*.08;
     }else if(mo>8.5){
       float edge=1.-smoothstep(.41,1.,abs(t));
       float belly=edge*(.7+.21*dye.r+.18*sin(u*3.1416));
       c=mix(c,ore,.19*(1.-belly));
       c=mix(c,pale,.156*belly+.224*lightPulse.x);
       light=mix(light,1.069,belly*.68);
       ao=mix(ao,1.,.8*belly);
     }else if(mo>7.5){
       vec4 art=texture2D(glyph,vec2(sat(u),.001+.497*v));
       float mask=(1.-art.r)*art.a;
       if(flags.y<-.5)c=mix(c*.76,silk,.928*art.a);
       else c=mix(c,rim,sat(mask)*.92);
     }else if(mo>5.5){
       vec4 image=texture2D(glyph,vec2(u,.501+v*.498));
       c=mix(c,sqrt(image.rgb),image.a);
     }
   }else if(mo<3.5){
     // Suspended ink veils on a canopy. Keep the washes in the local
     // coordinates of the panel, with fine capillary borders at each ridge.
     float a=s+3.27*u;
     float fold=t+.104*sin(a*3.06)+.139*flood+.021*fibre;
     float rear=smoothstep(.314,.386,fold+.044*sin(a*7.31)+.057*wet.g);
     float near=smoothstep(.634,.672,fold-.092*sin(a*5.33+.314)+.094*dye.r);
     float morn=smoothstep(.2,.78,flood+.461+.057*cos(a*3.271));
     vec3 sky=mix(soot*.47,pigment,.367+.197*morn+.12*diffuse);
     c=mix(sky,mix(wash,pale,.634),(.124+.183*morn)*(1.-rear));
     c=mix(c,soot*.62,.26*near+.174*rimLine);
     float seam=arc(fold+.044*sin(a*7.31)+.057*wet.g,.34,.026);
     float reserve=smoothstep(.758,.972,dye.r+.055*fibre);
     c+=.052*seam+.027*fibre;
     c=mix(c,pale,reserve*.229);
     c*=.892+.138*diffuse;
   }else if(mo<5.5){
     float bright=mo<4.5?1.115:shine;
     float pulse=1.-smoothstep(.094,.674,t);
     c=mix(pigment,silk,(mo>4.5?.065:.44)*pulse+.261*max(bright-1.45,0.));
     c*=.97+.038*flood+.133*bright;
     if(mo>4.5){
       // Red pigment wicks along the braking stroke. Let the continuous
       // centre flare while the muted ends keep some visible grain.
       float edgeInk=sat(.45*(1.-face)+.167*wet.r+.56*pow(abs(2.*u-1.),3.));
       float glazing=smoothstep(1.5,2.93,bright);
       c=mix(c,c*vec3(.54,.38,.49)+.076*ore,(1.-glazing)*edgeInk);
       c+=vec3(.126,.219,.089)*arc(.71*fibre+.18*face,.29,.118)*(.463+glazing);
     }
     light=1.;ao=1.;
   }else{
     float wick=step(.54,bristle.b+.113*dye.g);
     c=mix(pigment*.659,pigment*1.127,.548+.189*key+.414*flood);
     c=mix(c,soot,rimLine*.23+.083*(1.-wick));
     c=mix(c,silk,wick*sat(flood+.04)*.265);
   }
   c=max(vec3(.012),c*(.951*light+.04)*(.56+.44*ao)+paper*.806);
   c=mix(c,mix(silk,rim,.625),sat(lightPulse.x));
   if(binding.x>.112||binding.z>.013){
    // Dry, broken edges carry wear. The centre of the car remains legible.
    float fray=smoothstep(.117,.96,binding.x);
    float brittle=smoothstep(.33,.72,t+.161*fibre)*smoothstep(.52,.874,bristle.b+.093*grain.g);
    c=mix(c,mix(soot,pale,.84),fray*.52*brittle);
    c=mix(c,silk,binding.z*.61*(.26+.74*wet.g));
    if(fray>.41&&t>.733&&brittle*fray>.603&&mo<2.5)discard;
   }
   if(mist>.01){
    if(.39*dye.r+.53*wet.r+.08*bristle.b<mist*.446)discard;
    c=mix(c,.64*pale+.36*wash,.291*mist);
   }
   if(gap<.071){
     float edge=1.-smoothstep(.009,.067,gap);
     c=mix(c,soot,.429*edge);
     c=mix(c,pale,(1.-smoothstep(.002,.007,gap))*(.189+.147*wet.g));
   }
   c*=c;
   c*=mix(vec3(1.),sceneLight,.728);
   if(baked<.5)c*=mix(.39+.61*shadeInk,vec3(1.),visibility(wp,.53));
   c=mix(c,fogColor,1.-exp(-fogDensity*fogDensity*depth*depth));
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
 }
`
export function pigments(id,map){
 const [soot,ore,wash,pale,rim]=inks[id].map(s=>{
  let c=color(s);return {value:V(Math.sqrt(c.r),Math.sqrt(c.g),Math.sqrt(c.b))}
 })
 const mat=new T.ShaderMaterial({
  uniforms:{...lightField,...alive(),rimPair:{value:new T.Vector4(0,0,0,0)},rimSize:{value:new T.Vector4()},steering:{value:new T.Vector4()},rocker:{value:new T.Vector3()},suspension:{value:new T.Vector4()},spirit:{value:id},soot,ore,wash,pale,rim,sceneLight,studioEnv,baked,uvMatrix,lightVec,shadowAtlas,
    coat:{value:1},pigment:{value:color(inks[id][2])},rough:{value:1},surf:{value:0},shine:{value:1.15},
    mist:{value:0},binding:{value:new T.Vector3()},clock:{value:0},sweep:{value:0},wind:{value:0},xuan:{value:washField()},glyph:{value:map},
    ...T.UniformsUtils.clone(T.UniformsLib.fog)},
  vertexShader:vert,fragmentShader:frag,side:T.DoubleSide,fog:true,vertexColors:true
 })
 mat.map=map;return mat
}
