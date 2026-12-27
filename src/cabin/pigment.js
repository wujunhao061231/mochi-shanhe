import * as T from 'three'
import {washField} from '../washField.js'
import {V,color} from '../util.js'

// Distinct supports interact with the same wet ink. The pattern is
// parameterised on each strip; it stays on the piece as the wheel turns.
export const INK=1, PAPER=2, CERAMIC=3, GILDING=4, LACQUER=5, CORD=6, WOOD=7,
 PATINA=8, LIGHT=9, CLOTH=10, JADE=11, IRIS=12, LETTER=13, SLIP=14
const vertexShader=`
attribute vec3 mark;
varying vec3 tint,flags,nrm,wd;
varying vec2 st;
void main(){
 vec4 world=modelMatrix*vec4(position,1.);
 nrm=normalize(normalMatrix*normal);
 wd=world.xyz;
 flags=mark;
 tint=color;
 st=uv;
 gl_Position=projectionMatrix*viewMatrix*world;
}`
const fragmentShader=`
varying vec3 tint,flags,nrm,wd;
varying vec2 st;
uniform float clock,shade,lift;
uniform vec3 accent,glow,amb,soot;
uniform sampler2D field,letters;
float sat(float x){return clamp(x,0.,1.);}
float line(float a,float b,float r){return 1.-smoothstep(r*.32,r,abs(a-b));}
float wave(float x){return sin(x)*.5+.5;}
void main(){
 float u=st.x,v=st.y,s=flags.y;
 float mode=floor(flags.x+.5);
 vec4 ink=texture2D(field,st*vec2(1.581,.748)+vec2(s,.69*s));
 vec4 dye=texture2D(field,vec2(u+s,.33*v-.046*sin(u*4.))+ink.rg*.047);
 float gr=(ink.a-.49)*.14+(dye.a-.49)*.072;
 float wash=ink.r*.54+dye.r*.46;
 float nap=dye.b*.687+ink.b*.313;
 float t=abs(2.*v-1.);
 vec3 n=normalize(nrm);
 if(!gl_FrontFacing)n=-n;
 vec3 eye=normalize(-wd);
 float face=abs(dot(n,eye));
 float rim=smoothstep(.79,.996,1.-face);
 vec3 light=normalize(vec3(-.42,.73,.47));
 float nd=dot(n,light)*.48+.52;
 float ambient=.674+.231*nd+.193*smoothstep(.326,.468,nd)+.107*n.y;
 vec3 c=tint;
 float specular=0.;
 vec3 paper=vec3(.979,.941,.853);
 if(mode<2.5){
   float field=.17*smoothstep(.19,.42,wash)+.15*smoothstep(.531,.60,wash)+.68*wash;
   c=mix(c*.63,c*1.11+paper*.17,field);
   c=mix(c,soot,.52*smoothstep(.803,.998,t+nap*.068));
   c=mix(c,paper,.51*smoothstep(.742,.931,nap+t*.117));
   if(mode>1.5)c=mix(c,paper,.024*sin(114.*st.y)+.084);
 }else if(mode<3.5){
   float glaze=wash+nap*.159;
   c=mix(c,paper,.155*glaze);
   c=mix(c,accent,.167*line(glaze,.58,.04));
   specular=.24;
 }else if(mode<4.5){
   c=mix(c,paper,.174*wash+.151*nd);
   c+=.058*line(nd,.715,.072);
   specular=.27;
 }else if(mode<5.5){
   c=mix(c*.746,c*1.037+.045,ink.r);
   c+=.047*line(dye.g,.612,.044);
   specular=.137;
 }else if(mode<6.5){
   float fibre=u*236.+v*13.;
   c*=.767+.234*wave(fibre)+.057*wave(fibre*3.)+.044*nap;
 }else if(mode<7.5||mode>13.5){
   float a=2.1*ink.r+v*12.+3.7*dye.r+u*.422;
   c*=.847+.118*wave(a*5.)+.143*wave(a*1.72)+.117*(nap-.425);
   if(mode>13.5)c+=.082*line(v,.811,.067);
   specular=.092;
 }else if(mode<8.5){
   float e=clamp(wash*.687+ink.g*.426-.041,0.,1.);
   c=mix(c*.691,c*1.09+.072,smoothstep(.28,.543,e));
   c=mix(c,vec3(.23,.52,.47),smoothstep(.6,.75,e)*.64);
   c*=.943+.14*nap;
 }else if(mode<9.5){
   c=mix(c,glow,.29*lift);
   ambient=1.03+lift*.211;
 }else if(mode<10.5){
   float twirl=sin(224.*u)*sin(v*148.);
   c*=.872+.187*wash+.087*twirl;
 }else if(mode<11.5){
   float jade=wash+.097*ink.g;
   c=mix(c*.90,paper,.17*jade+.245*pow(1.-face,2.));
   c=mix(c,paper,.227*line(jade,.519,.032)+.097*line(jade,.549,.011));
   specular=.174;
 }else if(mode<12.5){
   c=mix(c*.94,accent,.321*line(wash,.599,.043)+.147*smoothstep(.622,.83,ink.g));
   c=mix(c,paper,.34*smoothstep(.81,.928,ink.g));
   specular=.183;
 }else{
   vec4 marking=texture2D(letters,st);
   if(marking.a<.24+ink.a*.24)discard;
   c=mix(c,sqrt(marking.rgb),smoothstep(.253,.695,marking.a));
   ambient=1.;
 }
 float sheen=pow(max(dot(reflect(-eye,n),light),0.),16.);
 c+=specular*mix(c,paper,.78)*(sheen+.473*smoothstep(.63,.912,nd)*(.15+.65*wash));
 c=mix(c,soot,rim*.31);
 c=c*ambient+gr*.709;
 c*=mix(vec3(1.),amb,.641);
 // Reflective accents should not rise above the self-lit gauge faces.
 float night=1.-smoothstep(.768,.909,dot(amb,vec3(.316,.594,.09)));
 c*=1.-.133*night*smoothstep(.43,.81,max(max(c.r,c.g),c.b));
 if(mode!=9.)c*=1.-.291*shade;
 c+=glow*lift*.104*smoothstep(.441,.998,t);
 c=max(c,vec3(.021));
 gl_FragColor=vec4(c*c,1.);
 #include <colorspace_fragment>
}`
export function pigment(colors,atlas){
 const tone=c=>{let v=color(c);return {value:V(Math.sqrt(v.r),Math.sqrt(v.g),Math.sqrt(v.b))}}
 return new T.ShaderMaterial({vertexShader,fragmentShader,vertexColors:true,side:T.DoubleSide,
  uniforms:{clock:{value:0},shade:{value:0},lift:{value:0},amb:{value:V(1,1,1)},field:{value:washField()},letters:{value:atlas},
   glow:tone(colors.fx),accent:tone(colors.edge),soot:tone(colors.dark)}
 })
}
