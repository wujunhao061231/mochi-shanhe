import {paintBox,motion,fibres} from '../ink/temper.js'
import * as T from 'three'
import {color} from '../../util.js'
import {baked,lightVec,uvMatrix,studioEnv,shadowAtlas,studioFragment} from '../../bake.js'
import {lightField,sunSample} from '../../sun.js'
import {alive} from '../life.js'
import {sceneLight} from '../../finish.js'
import {washField} from '../../washField.js'
import {painting} from './scroll.js'

const vert=`
 attribute vec3 mark,soul;
 uniform vec4 action,state,imprint,verse;
 uniform float clock,rotor,heading;
 uniform vec2 currentRotation,levelRotation;
 uniform vec4 axle[4];
 uniform vec3 binding;
 varying vec3 pt,wp,norm,hue,memo;
 varying vec2 pairUV,luster;
 varying float depth;
 void main(){
  vec3 p=position;
  float type=soul.x;
  float phase=soul.y;
  float w=soul.z;
  float power=action.w,roll=action.y,up=state.w,call=state.x;
  float water=max(power,call),side=sign(p.x);
  float t=clock*(1.95+action.x)+phase;
  float u=uv.x;
  float flow=.5+.5*sin(4.18*p.z-4.127*clock+1.13*p.y);
  float outcry=clamp(verse.y+imprint.x,0.,1.);
  if(type==1.){
   // Porcelain tail leaves unroll together at the start of a spell.
   float sweep=smoothstep(.783,2.59,p.z);
   float lift=sweep*w;
   p.y+=lift*(.029*sin(t-2.81*p.z)+.132*call+.061*power+.086*up+.047*state.z);
   p.x+=lift*(.043*roll+.041*side*call+.037*power*side);
   p.z+=.071*lift*water;
  }
  if(type==2.){
   float weight=smoothstep(.24,.985,u)*w;
   float ripple=sin(t-p.z*5.31-.381*p.x);
   p.y+=weight*(.016*ripple+.032*power+.04*call+.031*up);
   p.x+=weight*(.014*sin(t*1.56+p.z*4.71)+.033*call*side);
  }
  if(type==3.){
   // A drop or pearl. This offset is constant across the whole object.
   p.y+=w*(.026*sin(t)+.039*call+.032*power);
  }
  if(type==4.){
   float plait=smoothstep(.05,1.,u);
   p.y+=plait*w*(.053*sin(t*1.42+u*5.2)+.153*power+.061*call+.017*up);
   p.z+=plait*w*(.064*power+.027*call);
   p.x+=plait*w*(.057*roll+.063*sin(t*1.256-u*6.31)*(.487+.51*water));
  }
  if(type==5.){
   float run=w*smoothstep(1.69,2.39,p.z);
   p.y+=run*(.047*sin(t+1.43*p.z)+.082*call+.069*power);
   p.x+=run*(.061*roll+.014*sin(t*1.11-p.z*4.721));
   p.z+=.046*power*run;
  }
  vec3 n=normal;
  ${motion}
  if(type==7.&&w>.5){
   float turn=phase>.5?currentRotation.x:currentRotation.y;
   // Counter-rotate instruments inside the moving rim. All four wheels
   // read the same heading as the wooden pointer, mirrored on the right.
   if(w>1.5){
    turn=phase>.5?levelRotation.x:levelRotation.y;
    turn+=w<2.5?-sign(position.x)*heading:.223*roll+.021*sin(clock*2.);
   }
   float k=sin(turn),s=cos(turn);
   mat2 orbit=mat2(s,k,-k,s);
   p.yz=orbit*p.yz;
   n.yz=orbit*n.yz;
  }
  if(binding.y>.001){
   float a=fract(mark.y*.7313+phase*.19337);
   float q=binding.y*(.49+.81*a);
   float v=6.2831853*a;
   p.x+=q*(sin(v)*1.213+.42*p.x);
   p.y+=q*(.529+1.152*a)+.077*q*position.z;
   p.z+=q*(.721*cos(v)+.418*p.z);
  }
  vec4 world=modelMatrix*vec4(p,1.);
  vec4 mv=viewMatrix*world;
  pt=position;
  wp=world.xyz;
  norm=normalize((vec4(normalMatrix*n,0.)*viewMatrix).xyz);
  depth=-mv.z;
  hue=color;
  memo=mark;
  pairUV=uv;
  float wave=1.-smoothstep(.047,.877,abs(p.z+2.58-5.68*(1.-imprint.w)));
  float shine=type==7.?.497+.307*sin(3.*atan(position.y,position.z)+rotor*1.584+phase):flow;
  luster=vec2(clamp(.211*action.x+.631*power+.811*call+.237*up+.181*state.z,0.,1.),clamp(.621*shine*water+.551*call*wave+.571*outcry,0.,1.));
  gl_Position=projectionMatrix*mv;
 }`
const frag=`
${studioFragment}
${sunSample}
 uniform sampler2D xuan,glyph;
 uniform vec3 inks[6];uniform float original;
 uniform float shine,clock,sweep,mist,fogDensity;
 uniform vec3 sceneLight,fogColor,binding;
 uniform vec4 imprint,action,state;
 varying vec3 pt,wp,norm,hue,memo;
 varying vec2 pairUV,luster;
 varying float depth;
 float sat(float a){return clamp(a,0.,1.);}
 float ring(float d,float w){
  return 1.-smoothstep(w*.38,w+.47*min(fwidth(d),.156),abs(d));
 }
 void main(){
  vec3 eye=normalize(cameraPosition-wp);
  vec3 N=normalize(norm);
  if(dot(N,eye)<0.)N=-N;
  float fres=1.-abs(dot(N,eye));
  int type=int(floor(memo.x+.1));
  vec2 uv=pairUV;
  vec2 along=vec2(.29*pt.x+.713*pt.z,.56*pt.y-.203*pt.x);
  vec4 wet=texture2D(xuan,along+memo.y*.033);
  vec4 paper=texture2D(xuan,along*3.5+vec2(.318*pt.z,.673*pt.x));
  vec4 drag=texture2D(xuan,vec2(uv.x*.364+.141*wet.r,uv.y*.216+uv.x*.117)+.0731*memo.y);
  vec4 wash=texture2D(xuan,uv*.671+along*.171+.021*memo.y);
  float grain=clamp(.362*paper.a+.257*wash.b+.13*wet.a+.291*drag.a,0.,1.);
  float moss=wet.r*.46+wash.g*.341+drag.r*.28;
  float rim=pow(fres,2.277);
  float distance=1.-smoothstep(16.,49.,depth);
  float glow=luster.x;
  float lit=luster.y;
  vec3 source=hue;
  vec3 soot=inks[0],ore=inks[1],current=inks[2],white=inks[3],cyan=inks[4],gold=inks[5];
  float loss=0.;
  if(type==2||type==10){
   float x=abs(uv.y-.5)*2.;
   float split=x+.122*(wash.r-.461)+.076*(drag.b-.52)+.096*(wet.g-.581);
   loss=smoothstep(.717,1.12,split);
   float bristle=smoothstep(.439,.701,drag.b+.159*(paper.a-.467));
   source=mix(source,ore+current*.41*wet.r,bristle*.186);
   source+=.171*bristle*loss*(cyan-soot);
   if(split>.977&&drag.a+.214*paper.g<.531)discard;
  }
  if(type==3||type==12){
   // Flow over the turn of the brush. A cold white rib is left in
   // reserve. Fine streaks follow the local direction of this piece.
   float u=uv.x,v=uv.y+.035*sin(23.*uv.x)+.132*(drag.b-.5);
   float w=sin(17.*u-4.*v-clock*(.493+2.14*glow)+wet.r);
   float tip=pow(sat(1.-v),2.);
   float clump=pow(sat(.79*wash.r+.43*wet.r),2.);
   float line=ring(v-.184-.043*w,.037);
   float lift=smoothstep(.712,.967,v+wet.g*.083);
   float edge=lift+line*.437;
   if(type==3){
    source=mix(source,white,.211+.487*clump);
    source=mix(source,ore,.42*pow(tip,.69)*(.713+.41*w));
    source=mix(source,current,smoothstep(.6,.99,v)*.517);
   }else{
    source=mix(source,ore,.57*(.34+tip));
    source=mix(source,cyan,smoothstep(.367,.783,clump)*.49+lift*.186);
   }
   source+=cyan*((.183+.209*lit)*edge+.163*lit*(.43+.57*w));
  }
  if(type==4||type==14){
   float v=type==4?uv.y:uv.y*.841;
   float a=sin(uv.x*21.83+1.13*wash.r-2.812*clock);
   float point=smoothstep(.443,.841,.637*wet.r+.387*wash.g+.21*drag.b);
   float line=ring(v-.292-.078*sin(uv.x*18.)+.086*(drag.b-.431),.041);
   source=mix(source,cyan,.09+.27*point+.41*line+.12*a*glow);
   source=mix(source,ore,.136+.163*sin(uv.x*8.23+.361));
   source+=lit*.343*cyan;
  }
  if(type==7||type==8||type==9||type==11){
   float band=type==7?.0:type==8?1.:type==9?2.:3.;
   vec2 pt2=clamp(uv+vec2(.004,.018)*(wet.ba-.47)+vec2(.001,.004)*(paper.ag-.5),.0,1.);
   vec2 st=vec2(.006+.988*pt2.x,1.-(.009+pt2.y*.232+.25*band));
   if(original>.5){
    vec4 tap=texture2D(glyph,st);
    source=mix(source,sqrt(max(vec3(0.),tap.rgb)),tap.a);
   }else if(type==11){
    // Preserve black glaze. Small inclusions pick up the local ore
    // without washing the entire panel in the paper atlas.
    float spot=smoothstep(.626,.771,.231*paper.a+.418*drag.g+.351*wash.r);
    source=mix(source,ore,.126*wet.g);
    source+=spot*(.094*white+.157*cyan)*distance;
   }
   if(type==11){
    source+=vec3(.029,.096,.109)*(.352+.731*glow+.461*lit)*drag.r;
    float d=abs(uv.y-.5)*2.;
    float w=sin(19.*uv.x+7.28*d-1.16*clock);
    float tooth=smoothstep(.31,.71,drag.b*.61+paper.g*.24+wash.r*.216+.073*w);
    source=mix(source,cyan,.257*tooth*smoothstep(.137,.813,d));
    source+=vec3(.037,.11,.165)*lit*w;
   }
  }
  ${fibres}
  float detail=type==5?.52:type==6?.41:1.;
  float dark=smoothstep(.443,.81,wet.r*.41+drag.b*.26+wash.r*.48);
  float light=dot(source,vec3(.291,.51,.199));
  float cobalt=original>.5?sat((source.b-source.r)*2.941):sat(2.14*(max(max(source.r,source.g),source.b)-min(min(source.r,source.g),source.b)));
  float noise=(moss-.484)*.247+(grain-.479)*.34+(paper.a-.523)*.122;
  source*=1.+detail*noise*mix(1.184,.48,light);
  source=mix(source,ore,(.026+.118*dark)*cobalt*detail);
  source+=mix(vec3(.037,.076,.079),vec3(.13,.174,.149),dark)*noise*detail;
  vec3 lightDir=normalize(vec3(-.381,.827,-.464));
  float shade=dot(N,lightDir)*.474+.526;
  float occ=occlusion(wp,N);
  float sun=baked>.5?1.:visibility(wp,.47);
  float tone=smoothstep(.117,.81,shade+noise*.41);
  float lambert=.759+.237*tone+.072*N.y;
  float ao=.487+.527*sqrt(occ);
  vec3 c=source*(lambert*ao);
  c+=vec3(.038,.043,.039)*(.67+.677*moss)*tone;
  c+=vec3(.027,.067,.099)*(1.-tone)*(.383+.64*cobalt);
  float cut=pow(sat(rim),1.873)*(.451+.539*paper.a);
  float glint=pow(sat(dot(N,normalize(eye+lightDir))),21.);
  c+=.043*glint*white*detail;
  c+=lit*(cobalt*.119+.044)*cyan*(.371+dark);
  if(type==5){
   c=mix(c,source,.384);
   c+=vec3(.113,.155,.149)*lit;
  }
  if(type==6){
   c+=source*(.097+.611*glint+.17*glow)+lit*white*.227;
  }
  if(type==13){
   c=mix(c,vec3(1.,.314,.142),smoothstep(1.5,2.94,shine)*.751);
   c+=vec3(.307,.067,.026)*max(.0,shine-1.36);
  }
  c=mix(c,soot,clamp(cut*detail*.394+.118*loss,0.,.717));
  float tear=pow(sat(.631*wet.g+.491*drag.b),2.);
  if(binding.x>.72)c=mix(c,soot,smoothstep(.706,1.,binding.x)*.23*tear);
  if(binding.y>.047||mist>.011){
   float dissolve=max(mist*.743,binding.y);
   float chip=.381*wash.a+.271*paper.b+.447*wet.r+.481*fract(memo.y*65.1);
   if(chip<dissolve*1.478)discard;
   c+=vec3(.076,.239,.231)*dissolve;
  }
  c+=vec3(.173,.071,.013)*imprint.x*.771;
  c=max(c,vec3(.004));c*=c;
  c*=mix(vec3(1.),sceneLight,.702);
  c*=mix(.53+.47*shadeInk,vec3(1.),sun);
  c=mix(c,fogColor,1.-exp(-fogDensity*fogDensity*depth*depth));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`
export function porcelain(kit=null){
 const m=new T.ShaderMaterial({uniforms:{
  ...paintBox(kit),...lightField,...alive(),...T.UniformsUtils.clone(T.UniformsLib.fog),
  sceneLight,studioEnv,baked,uvMatrix,lightVec,shadowAtlas,xuan:{value:washField()},glyph:{value:kit?washField():painting()},
  currentRotation:{value:new T.Vector2()},levelRotation:{value:new T.Vector2()},rimSize:{value:new T.Vector4()},steering:{value:new T.Vector4()},rocker:{value:new T.Vector3()},suspension:{value:new T.Vector4()},
  mist:{value:0},binding:{value:new T.Vector3()},clock:{value:0},shine:{value:1.36},wind:{value:0},sweep:{value:0},pigment:{value:color('#32629e')}
 },vertexShader:vert,fragmentShader:frag,vertexColors:true,side:T.DoubleSide,fog:true})
 if(!kit)m.map=m.uniforms.glyph.value
 return m
}
