import {gestures} from './gestures.js'
import {clamp,damp,smooth,firing} from '../data.js'
import {V} from '../util.js'
import * as T from 'three'
// Each gesture is local to an ink stroke. The axle and central silhouette
// stay fixed, while the tips respond to slip, load, air and power.
export const CURRENT=1,PLUME=2,GLINT=3,STREAMER=4,FLOWER=5,SOLAR=6,BRANCH=7,
 WING=8,MANE=9,SURGE=10,CRANE=11,CAUDAL=12,STRING=13,FOLD=14,BELL=15,
 RING=16,BROCADE=17,SAIL=18,LEAF=19,LION=20,STEAM=21,KITE=22,LOTUS=23,SCROLL=24
export const soulSource=`
 attribute vec3 soul;
 uniform vec4 action,state,verse,imprint,entries;
 uniform float spirit,rotor,heading;
 varying vec2 lightPulse;
 void live(inout vec3 p,vec3 flag,vec3 mark,vec2 st){
   float k=flag.x,u=st.x;
   float speed=action.x,side=action.y,settle=action.z,boost=action.w;
   float spell=state.x,hit=state.y,skid=state.z,air=state.w;
   float f=max(0.,sign(p.x)*side);
   float phase=flag.y,range=flag.z;
   float t=clock;
   float flash=max(spell,boost);
   float lift=.26+.31*speed+.56*boost+.31*air+.24*skid+.34*spell;
   float j=sin(t*1.61+p.z*2.73+phase);
   float l=sin(t*3.42-p.z*3.26+phase);
   float r=abs(p.x);
   float dir=sign(p.x);
   lightPulse=vec2(0.);
   if(k<.5)return;
   float trace=fract(.234*t+.062*spirit+p.z*-.203+phase*.124);
   float streak=1.-smoothstep(.024,.141,abs(trace-.5));
   float w=range;
   ${gestures}
   if(k<1.5){
    // Undulation progresses from nose to tail.
    float roll=sin(3.16*p.z-2.32*t+phase);
    p.y+=w*lift*roll*.054;
    p.x+=w*(dir*.026*cos(3.3*p.z-2.32*t+phase)+.037*side);
    lightPulse=vec2((.168+.3*flash)*streak*w,roll*.032*w);
   }else if(k<2.5){
    // A rooted, splayed feather rotates around its leading end.
    float tip=smoothstep(.02,.98,u);
    float fold=w*tip*(.027*j+.053*air+.077*spell+.132*boost+.066*skid+.041*f-.064*settle);
    p.x+=dir*fold;
    p.y+=fold*1.444+.027*tip*l*lift;
    p.z+=.042*tip*lift*j;
    lightPulse.x=(.051+.36*flash)*tip*streak;
   }else if(k<3.5){
    float run=1.-smoothstep(.012,.163,abs(fract(.879*t-.124*phase)-.42));
    lightPulse=vec2(w*(.21*run+.63*spell+.91*hit+.061*speed),0.);
    p.x+=dir*w*hit*.029;
   }else if(k<4.5){
    float tip=pow(u,1.913)*w;
    float phase1=t*4.363-7.*u+phase;
    p.x+=tip*(.091*cos(phase1)+dir*boost*.138-side*.281);
    p.y+=tip*(.081*j+.125*sin(phase1)*lift-.118*settle+.184*air);
    lightPulse.x=tip*(.19+.24*spell)*streak;
   }else if(k<5.5){
    float sway=w*(.62+.23*lift);
    p.y+=sway*(.024*sin(2.*t+phase)+.044*skid+.038*f);
    p.x+=sway*(.013*cos(2.*t+phase)+.044*side);
    lightPulse.x=w*(.032+.123*skid+.094*spell)*(.5+.5*j);
   }else if(k<6.5){
    float a=w*rotor;
    float h=p.y-phase;
    p.xy=vec2(cos(a)*p.x-sin(a)*h,phase+sin(a)*p.x+cos(a)*h);
    lightPulse.x=.368*flash+.118*(.5+.5*j);
   }else if(k<7.5){
    float bend=w*u*u;
    p.x+=bend*(.023*j+.068*side);p.y+=bend*(.029*l-.061*settle+.038*boost);
    p.z+=bend*.036*j;
    lightPulse.x=streak*flash*.27;
   }else if(k<8.5){
    float span=max(0.,r-.313);
    float a=w*(.11*sin(t*3.65+phase)+.137*air+.207*boost+.131*spell+.086*f-.073*settle);
    p.y+=span*sin(a);p.x-=dir*span*sin(a*.81);
    lightPulse.x=streak*(.18+.23*flash+.19*f);
   }else if(k<9.5){
    p.y+=w*u*(.041*sin(t*5.83+phase-7.*u)*lift+.192*air-.117*settle);
    p.z+=w*u*.19*boost;
    lightPulse.x=streak*max(.08,flash)*.32;
   }else if(k<10.5){
    float curve=p.z*4.3-clock*3.32+phase;
    p.y+=w*(.025+.066*lift)*sin(curve);
    p.x+=w*(.063*lift*dir*cos(curve)+.12*side*max(.0,p.z-.2));
    lightPulse=vec2(.113+.21*flash+.114*streak,.16*w*cos(curve));
   }else if(k<11.5){
    // Sheets hinged on a single crease. The leading feather lags the tip.
    float span=max(.0,r-.422);
    float a=w*(.047*sin(2.1*t+phase)+.119*speed+.27*boost+.382*air+.098*f-.17*settle);
    p.x+=dir*span*(cos(a)-1.);
    p.y+=span*sin(a);
    p.z+=.067*span*(.4*speed-j);
    lightPulse.x=.148*flash*streak;
   }else if(k<12.5){
    // One travelling sine wave bends the ribcage, then the paired fins.
    float phase1=3.7*t-3.4*p.z+phase;
    float bend=w*w*(.026+.129*speed+.131*flash);
    p.x+=bend*sin(phase1)-w*.17*side;
    p.y+=.025*w*cos(phase1)+.03*air;
    float glow=.37*verse.y*(.5+.5*cos(phase1))+.076*sin(phase1);
    lightPulse=vec2(.095+.063*j+glow,.026*l*w);
   }else if(k<13.5){
    // String displacement has fixed nodes at the two bridges.
    float ring=verse.y*max(0.,1.-abs(phase-verse.z))+.31*boost+.21*speed;
    float amp=.012+.037*ring;
    p.y+=w*amp*sin(u*3.141593)*sin(t*(11.+phase*.903)+phase);
    lightPulse.x=.09*streak+.52*ring+.144*spell*step(phase,verse.z);
   }else if(k<14.5){
    float a=(.033*j+.147*hit+.13*flash-.14*side*dir)*w;
    float d=max(.0,r-.318);
    p.x+=d*dir*a*.48;
    p.y+=a*d;
    p.z+=.048*sin(phase+2.3*t)*d;
    lightPulse.x=streak*.214+.13*skid;
   }else if(k<15.5){
    float close=max(max(spell,hit),verse.y);
    float heave=w*.017*sin(1.92*t+phase);
    p.x+=dir*w*(.061+.031*j)*(1.-close);
    p.y+=heave-w*.039*settle;
    lightPulse.x=.033+.146*streak+.117*close+.48*hit;
   }else if(k<16.5){
    float wind=sin(t*1.72+phase);
    float gap=w*(.451+.369*wind+.467*speed+.87*boost);
    p.x+=dir*.068*gap;
    p.y+=w*(wind*.043+.074*flash-.08*settle);
    p.z+=.051*w*cos(phase+1.83*t);
    lightPulse.x=.14*w*(wind+.81)+streak*(.37+.31*flash);
   }else if(k<17.5){
    float a=sin(6.21*p.z-3.3*t+phase);
    p.y+=a*w*(.027+.053*lift);
    p.x+=w*(.018*l+clamp(p.x*2.6,-1.,1.)*.086*skid-.143*side);
    lightPulse=vec2(streak*(.14+.23*flash+verse.y*.36),.062*w*a);
   }else if(k<18.5){
    float mid=w<0.?0.:sin(st.y*3.14159);
    w=abs(w);
    float shape=w*(.023*sin(1.9*t+phase)+.059*speed+.081*verse.x+.071*flash)*smoothstep(.0,.62,1.72-p.y);
    p.x+=dir*mid*shape+.086*w*side;
    p.z+=shape*mid*(.64+.031*l);
    p.y+=w*(.036*j+.127*air-.094*settle);
    lightPulse.x=.13*streak+.12*verse.x;
   }else if(k<19.5){
    // Crescent and fragrant leaves. Negative weights mark the lit limb.
    if(w<0.){
     float q=verse.x*spell+.15*speed+.06*sin(t);
     lightPulse.x=.024+.066*flash+.081*streak;
     lightPulse.y=mark.x>13.5?min(1.,verse.x*spell+verse.y*.53):0.;
     p.y+=.018*sin(t*1.41);
    }else{
     p.x+=w*(.02*sin(t+phase)+.055*side);
     p.y+=w*(.035*sin(t*1.53+phase)+.04*air-.109*settle);
     lightPulse.x=.19*verse.y;
    }
   }else if(k<20.5){
    float drum=sin(11.7*t+phase)*(.166+.76*verse.y+.36*speed);
    float openEye=max(.0,max(spell,boost)+.23*hit);
    if(w<0.){
     float blink=pow(max(0.,cos(t*1.572+1.81)),113.)*(1.-openEye);
     p.y=.72+(p.y-.72)*(1.-.848*blink+.112*openEye);
     p.x+=dir*.017*openEye+.031*side;
     w=.35;
    }
    p.y+=w*(.035*drum+.036*j+.072*openEye-.131*settle);
    p.x+=w*(.049*side+.025*l);
    lightPulse.x=.047+.143*openEye+.283*verse.y;
   }else if(k<21.5){
    float dt=t*2.86+phase-u*5.;
    p.x+=u*w*(.059*sin(dt)-.066*side);
    p.z+=u*w*(.045*cos(dt)+.19*speed+.08*boost);
    p.y+=w*u*(.062*sin(dt)+.174*verse.x-.08*settle);
    lightPulse=vec2(.078+.21*verse.x,.186*sin(dt));
   }else if(k<22.5){
    float tip=max(.0,r-.242);
    float arc=w*(.193*air+.119*boost-.172*dir*side+.052*j-.141*settle);
    p.y+=tip*arc;
    p.x+=w*tip*.063*l;
    p.z+=w*.082*j*tip;
    lightPulse.x=.176*streak+.117*air;
   }else if(k<23.5){
    float a=phase;
    float liftPetal=w*u*u;
    float roll=liftPetal*(.045*j+.216*spell+.093*speed+.18*skid+.083*max(0.,sign(sin(a))*side));
    p.y+=liftPetal*.026*j-roll*.452;
    p.x+=sin(a)*roll;
    p.z+=cos(a)*roll;
    lightPulse.x=.106+.092*j+.138*streak;
   }else{
    float fun=sin(1.93*t-2.91*phase);
    p.x+=w*(.012*fun-.065*side);
    p.y+=w*(.019*fun+.076*spell+.027*boost-.063*settle);
    p.z+=w*.019*l;
    lightPulse.x=.23*streak+.19*spell*step(phase,verse.z)+.139*verse.y;
   }
 }
`
// Keep dense bodywork within the readable silhouette of the tyres.
// Only brush tips, pennants and cloth above the belt line can trail further.
export const clothSource=`
 float taper(float x,float base,float width){
    float d=max(0.,x-base);
    return min(x,base)+d/(1.+d/width);
 }
 void ruffle(inout vec3 p,vec3 mark){
   float air=sweep*mark.z;
   vec2 wave=vec2(sin(3.3*p.z-clock*9.6+p.y*2.),cos(4.*p.z-clock*13.+p.x));
   p.z+=air*.495;
   p.x+=air*(.045*wave.x+clamp(p.x*3.,-1.,1.)*.084-.27*wind);
   p.y+=air*(.087*wave.y+.101);
   float high=smoothstep(.74,1.053,p.y);
   float thin=smoothstep(.018,.241,mark.z);
   float peak=max(thin,high);
   // In low body panels the ink can overhang the box by a few centimetres.
   p.x=sign(p.x)*taper(abs(p.x),1.004,.124+.509*peak);
   if(p.z<0.)p.z=-taper(-p.z,2.214,.243);
   else p.z=taper(p.z,2.267,.154+1.28*peak);
 }
`
export const alive=()=>({heading:{value:0},verse:{value:new T.Vector4()},imprint:{value:new T.Vector4()},entries:{value:new T.Vector4()},rotor:{value:0},action:{value:new T.Vector4()},state:{value:new T.Vector4()},spirit:{value:0}})
export function breathe(node,now,dt,a=null,preview=0,fx=true){
 const mat=node?.userData?.tail
 const u=mat?.uniforms
 if(!u?.action)return
 if(!fx){u.imprint.value.set(0,0,0,0);u.entries.value.set(0,0,0,0);u.clock.value=0;u.heading.value=0;u.verse.value.set(0,0,0,0);u.action.value.set(0,0,0,0);u.state.value.set(0,0,0,0);u.sweep.value=0;return}
 let p=u.action.value,f=u.state.value
 const speed=a?smooth(a.v,1,99):preview*.81
 const turn=a?clamp(a.slipAngle*1.093+a.steer*.32,-1,1):preview*.55*Math.sin(now*2.87)
 const bump=a?clamp(a.fall/.29-a.heave*2,-.43,1):0
 const boost=a?(firing(a)?1:0):preview
 // 护栏冷却不再直接点亮车饰。独立的技能受击脉冲保持原强度。
 const hit=a?Math.max(a.hit/.186*((a.wall||a.rubbing)?.24:1),clamp((a.brushHit||0)/.36)):preview**4*.89
 const spell=a&&a.skill?1:preview
 p.set(speed,damp(p.y,turn,7.85,dt),damp(p.z,bump,16,dt),damp(p.w,boost,7.6,dt))
 f.set(damp(f.x,spell,4.71,dt),damp(f.y,clamp(hit),14,dt),a?a.drift:preview*.72,a?smooth(a.air,0,.41):.43*preview)
 const b=a?.focus,z=u.verse.value
 const entries=a?.posted
 u.entries.value.set(entries?.[0]||0,entries?.[1]||0,entries?.[2]||0,0)
 u.imprint.value.set((a?.washBeat||0)/.637,a?.washSide||0,a?.washCause||0,a&&a.skill?clamp(1-(b?.age||0)/.512):preview)
 const charge=a&&a.skill?clamp(b?.charge||0):preview
 let pulse=a&&a.skill?clamp((b?.glow||0)*1.35):preview
 if(a?.skill&&b&&a.id>=84){
  const t=b.age,id=a.id
  // Mechanical peaks of the calligraphy. These times are measured on
  // the same physics clock as the chosen strike, including rear casts.
  const at=id===85?t<.91?.573:1.344:id===86?.241:id===88?.496:
   id===90?t<1.198?.514:2.016:id===94?t<.549?.207:t<1.2?.832:1.621:
   id===95?b.light?.697:t<.91?.343:1.337:-1
  if(at>0)pulse=Math.max(pulse,1-smooth(Math.abs(t-at),.043,.246))
  if(id===86){
   const end=b.returnAt??2.433
   u.entries.value.w=smooth(t,.221,.415)*(1-smooth(t,end,end+.31))
  }
 }
 const gain=a&&a.skill?(b?.count||0):Math.ceil(preview*7)
 z.set(damp(z.x,charge,8,dt),damp(z.y,pulse,14,dt),gain,preview)
 u.sweep.value=.65*speed+.27*f.z+.439*p.w
 if(a?.id===66&&a.skill){
  const target=(b.count%3)*Math.PI*2/3,angle=u.rotor.value*.5
  u.rotor.value+=2*damp(0,Math.atan2(Math.sin(target-angle),Math.cos(target-angle)),16,dt)
 }else u.rotor.value+=Math.min(.12,dt)*(.273+1.54*p.x+4.16*p.w+1.9*f.x+(a?.id===81?4.36*f.w+2.14*z.x:0))
 u.clock.value=now;u.wind.value=p.y
 u.heading.value=a?-((node.parent?.rotation.y||0)+node.rotation.y+node.userData.chassis.rotation.y):now*.456
}
