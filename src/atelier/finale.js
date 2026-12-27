// The body, raised outlines and painted eyes use the same coordinate
// transform. Offsets are local to a joint, never computed from UVs.
export const TRAIN=70,HALBERD=71,FOOTBALL=72,LACE=73
export const SHELL=74,WHISK=75,COIL=76,WIRE=77,FIR=78
export const ARCH=79,HAIRPIN=80,REED=81,HAMMER=82,STAR=83
export const finale=`
 if(k<70.5){
  float stepOut=smoothstep(.0,.76,spell+boost*.34);
  float a=-phase*(.083*stepOut+.012*air+.007*sin(t*1.729+abs(phase)*.8))+.031*side;
  vec2 base=vec2(0.,.89);
  vec2 v=p.xy-base;
  p.xy=base+mat2(cos(a),sin(a),-sin(a),cos(a))*v;
  float tip=smoothstep(.08,.761,length(v));
  p.z+=tip*(.034*sin(t*1.629+phase*.856)+.049*boost-.096*stepOut);
  // The outermost vanes lift above the painted shoulder at full spread.
  p.y+=.239*stepOut*smoothstep(1.,3.,abs(phase))*(.47+.53*tip);
  lightPulse.x=.126*streak+.276*verse.y+.153*stepOut*tip;
 }else if(k<71.5){
  float a=-phase*(.025*sin(2.476*t)+.185*spell+.102*verse.y+.047*air);
  vec2 pivot=vec2(.392*phase,1.13);
  p.xy=pivot+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy-pivot);
  p.z+=.037*hit+.064*verse.y;
  lightPulse.x=.138*streak+.319*verse.y+.061*spell;
 }else if(k<72.5){
  vec3 centre=vec3(0.,1.267,1.675);
  float a=rotor*1.33+.277*sin(t*1.915);
  vec3 q=(p-centre)*(1.-.89*entries.w);
  q.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*q.yz;
  q.y+=.043*sin(t*2.413+.7)+.108*air+.182*verse.y+.067*spell;
  q.x+=-.074*side+.015*sin(t*1.041);
  p=q+centre;
  lightPulse.x=.121*streak+.201*verse.y;
 }else if(k<73.5){
  float tip=smoothstep(1.072,2.505,p.z);
  p.x+=tip*(.036*sin(t*4.32-p.z*6.+phase)-.122*side);
  p.y+=tip*(.081*sin(t*4.12-p.z*5.83+phase)+.097*speed+.123*boost+.094*verse.y+.098*air);
  p.z+=tip*(.118*speed+.03*sin(t*2.71+phase));
  lightPulse.x=.092*streak+.23*verse.y;
 }else if(k<74.5){
  vec3 c=vec3(0.,1.437,1.684);
  vec3 v=p-c;
  float a=.074*sin(t*1.708)-.076*side+.069*air;
  v.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*v.xy;
  p=c+v*(1.+.041*verse.y);
  p.y+=.028*sin(t*2.246)+.049*spell;
  lightPulse.x=.132*streak+.192*verse.y;
 }else if(k<75.5){
  float a=rotor*2.41;
  vec2 centre=vec2(0.,1.663);
  vec2 r=p.xz-centre;
  float g=spell*(.481+.519*abs(sin(3.01*t)));
  r.x+=.033+.038*g;
  p.xz=centre+mat2(cos(a),sin(a),-sin(a),cos(a))*r;
  p.y+=.019*sin(t*3.21)+g*.026;
  lightPulse.x=.117*streak+.216*verse.y;
 }else if(k<76.5){
  float a=-rotor*1.38;
  vec2 centre=vec2(1.296,1.762);
  p.yz=centre+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-centre);
  lightPulse.x=.114*streak+.169*verse.y;
 }else if(k<77.5){
  float bow=sin(clamp((p.z+2.053)/3.811,0.,1.)*3.141593);
  p.y+=bow*(.027*sin(t*3.241-3.2*p.z)+.187*spell-.084*verse.y);
  p.x+=bow*(.015*sin(3.97*t+phase)+.031*side)*(1.-spell);
  lightPulse.x=.08*streak+.341*verse.y;
 }else if(k<78.5){
  float tip=smoothstep(.997,1.581,p.y);
  float breeze=sin(2.78*t-.79*p.x+phase);
  p.x+=w*tip*(.037*breeze-.067*side);
  p.z+=w*tip*(.043*speed+.059*boost+.016*breeze);
  p.y+=w*tip*(.012*breeze+.027*verse.y);
  lightPulse.x=.047*streak+.186*verse.y;
 }else if(k<79.5){
  // Cap stones seat from the two springers towards the crown.
  float top=1.-abs(phase);
  float rain=sin(t*1.91+phase*3.141593);
  float seal=smoothstep(.31*top,.52+.41*top,spell);
  p.y+=w*(.043+.087*top+.016*rain)*(1.-seal);
  lightPulse.x=.148*seal*streak+.265*verse.y;
 }else if(k<80.5){
  // Each pendant swings at its own length about the same ring eye.
  vec3 centre=vec3(phase,w,1.716);
  vec3 v=p-centre;
  float phi=2.18*t+abs(phase)*3.91;
  float a=.139*sin(phi)+.173*side+.109*spell*sin(2.17*phi);
  float tilt=.12*sin(phi*.84)+.141*speed+.134*boost+.129*air;
  v.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*v.xy;
  v.yz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*v.yz;
  p=centre+v;
  lightPulse.x=.173*streak+.309*verse.y+.125*spell;
 }else if(k<81.5){
  float h=smoothstep(.151,2.161,p.z);
  float beat=.042*sin(3.36*t-p.z*3.+phase)+.192*verse.y+.12*air;
  p.y+=w*h*(beat+.064*spell-.042*side*phase);
  p.x+=w*h*(.059*spell*dir+.017*side);
  lightPulse.x=.129*streak+.225*verse.y;
 }else if(k<82.5){
  vec2 c=vec2(.918,1.146);
  float v=sin(2.47*t+.43*phase);
  float a=.053*v+.161*spell-.276*verse.y+.062*boost;
  p.yz=c+mat2(cos(a),-sin(a),sin(a),cos(a))*(p.yz-c);
  lightPulse.x=.115*streak+.283*verse.y;
 }else if(k<83.5){
  float u0=fract(t*(.47+.071*w)+phase);
  float flight=4.*u0*(1.-u0);
  float bloom=(.417+.181*boost+.401*spell)*flight;
  p.x+=phase>.5?-.273*bloom:.273*bloom;
  p.y+=.448*bloom+.161*verse.y;
  p.z+=u0*(.131+.277*speed);
  lightPulse.x=.176*streak+.534*bloom;
 }
`
