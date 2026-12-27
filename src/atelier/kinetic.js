// A moving assembly shares one shader coordinate frame. Options phase
// and range carry physical pivots, never independent per-vertex seeds.
export const HORN=49,FLIGHT=50,FINS=51,LANTERN_FRAME=52,LOCK=53
export const LUTE=54,ENAMEL=55,OAR=56,PITCHER=57
export const CANDY=58,MIRROR=59,YOYO=60,TASSEL=61
export const VELVET=62,YAK=63,SHADOW=64,TABLET=65
export const SILK=66,PROPELLER=67,RHINO=68,UNROLL=69
import {finale} from './finale.js'
export const kinetic=`
    if(k>69.5){
     ${finale}
    }else if(k<50.5){
     // Tips of the horn bow flex towards the nock, the grip stays put.
     float draw=spell*verse.x;
     float bend=.011*sin(t*2.67)+.113*draw-.026*verse.y+.032*air;
     float tip=smoothstep(.168,1.126,r);
     float nock=.347*draw-.087*verse.y;
     if(k<49.5){
      p.z+=mix(bend*tip,nock,phase>0.?1.-min(1.,r/1.143):0.);
      p.x*=1.-.041*tip*draw;
     }else{
      p.z+=nock;
     }
     lightPulse.x=.092*streak+.27*draw+.193*verse.y;
    }else if(k<51.5){
     // A fin rolls around a longitudinal sine travelling down the back.
     float v=smoothstep(.29,1.045,r);
     float caudal=smoothstep(.74,2.317,p.z);
     float wave=sin(t*(2.92+1.81*speed)-p.z*1.86);
     float turn=(.052+.133*speed+.072*boost)*wave;
     p.y+=w*((.52*v+.771*caudal)*turn+caudal*(.19*air+.098*flash)-.077*v*settle);
     p.x+=w*caudal*(.105*side+.048*cos(3.38*t-p.z*2.14));
     p.z+=w*v*.049*wave;
     lightPulse.x=.096*streak+.142*verse.y+.132*air;
    }else if(k<52.5){
     float a=.5*rotor;
     vec2 c=vec2(0.,phase);
     p.xz=c+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xz-c);
     lightPulse.x=.18+.072*sin(t*3.)+.21*verse.y;
    }else if(k<53.5){
     float free=(.031+.019*sin(phase*2.18+t*2.03))*(1.-spell);
     float apart=free+.103*hit+.056*boost+.117*verse.y;
     if(phase<.5)p.x+=w*apart;
     else if(phase<1.5)p.y+=w*apart;
     else p.z+=w*apart;
     lightPulse.x=.156*streak+.229*hit;
    }else if(k<54.5){
     float played=1.-smoothstep(.1,.6,abs(phase-mod(verse.z+3.,4.)));
     float tap=played*verse.y;
     float f=sin(3.141593*u);
     p.x+=f*(.003+.011*tap)*sin(52.*t+phase);
     p.y+=f*.016*tap;
     lightPulse.x=.29*streak+.13*boost+.93*tap;
    }else if(k<55.5){
     float glaze=smoothstep(phase-.47,phase-.04,mix(verse.z,verse.x*3.,verse.w));
     lightPulse.x=.18*streak+.381*glaze*spell+.28*verse.y;
     lightPulse.y=glaze*spell;
    }else if(k<56.5){
     float beat=sin(3.92699*t);
     float a=.223*beat+(.104+.079*speed)*sin(5.7*t)-.201*verse.y;
     float v=p.y-.838,z=p.z-phase;
     p.y=.838+v*cos(a)+z*sin(a)-(.061+.051*beat)*verse.y;
     p.z=phase+z*cos(a)-v*sin(a);
     lightPulse.x=.156*streak+.371*verse.y;
    }else if(k<57.5){
     float level=mix(.369+.265*sin(1.27*t),verse.x,spell);
     if(phase>1.)p.y-=w*pow(fract(phase+t*3.02),1.67);
     else p.y+=w*level;
     lightPulse.x=.106*streak+.283*verse.y;
    }else if(k<58.5){
     float ears=smoothstep(1.407,1.967,p.y);
     float flick=.059*sin(t*3.46+phase)+.104*verse.y+.045*speed;
     p.z+=w*(flick-.18*side)*ears;
     p.x+=w*ears*.024*sin(2.7*t);
     p.y+=w*ears*(.046*boost-.038*settle);
     lightPulse.x=.23*streak+.38*verse.y;
    }else if(k<59.5){
     float gleam=.76*sin(.91*t)+.492*side;
     lightPulse.x=.216*(1.-smoothstep(.01,.106,abs(p.x-gleam)))+.083*boost+verse.y*.713+.264*hit*spell;
     lightPulse.y=side;
    }else if(k<60.5){
     float slide=.377*side+.115*sin(2.06*t);
     float a=rotor*2.71;
     vec2 q=vec2(0.,phase);
     p.xy=q+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy-q);
     p.x+=slide;
     lightPulse.x=.138*streak+.376*verse.y;
    }else if(k<61.5){
     float tick=sin(t*6.9-p.z*2.46+phase);
     float f=w*u*u;
     p.y+=f*(.076*tick+.132*air+.103*verse.y-.062*settle);
     p.x+=f*(.078*sin(t*4.26-p.z*6.+phase)-.19*side);
     p.z+=f*(.041*tick+.096*boost);
     lightPulse.x=.142*streak+.258*verse.y;
    }else if(k<62.5){
     // Length measured from the centre of the flower. Let only the
     // outer tips dance, leaving the bases stitched to the same silk.
     float q=abs(w)*smoothstep(.131,.523,length(p.xy-vec2(0.,1.301)));
     float opened=smoothstep(phase-.8,phase,verse.z)*spell;
     p.xy+=q*(p.xy-vec2(0.,1.301))*(.042*sin(t*2.21+phase)+.146*opened+.042*boost);
     p.z+=q*(.033*sin(2.4*t+phase)+.053*speed+.047*opened);
     lightPulse.x=.126*streak+.273*opened+.16*verse.y;
    }else if(k<63.5){
     float high=smoothstep(.61,1.22,r);
     p.y+=high*(-.141*spell+.043*hit+.014*sin(2.14*t));
     p.z+=high*(.037*speed+.037*hit);
     lightPulse.x=.085*streak+.17*hit;
    }else if(k<64.5){
     vec3 centre=vec3(0.,phase,w);
     vec3 e=vec3(0.,.778,-.628);
     vec2 xy=vec2(p.x,dot(p-centre,e));
     float a=1.02*sin(t*.891)+.231*side;
     a=mix(a,(verse.x*2.-1.)*1.441,spell);
     vec2 next=mat2(cos(a),sin(a),-sin(a),cos(a))*xy;
     p+=vec3(next.x-xy.x,0.,0.)+(next.y-xy.y)*e;
    }else if(k<65.5){
     float mark=step(phase+1.,verse.z)*spell;
     float bob=.024*sin(phase*2.114+t*2.421+w*.92)+.021*air;
     p.y+=(1.-spell)*bob+mark*.022;
     p.z-=bob*.4+mark*.022;
     lightPulse.x=.171*streak+.36*mark+.113*verse.y;
    }else if(k<66.5){
     float pull=smoothstep(-1.938,1.141,p.z);
     float bow=sin(pull*3.141593);
     float wiggle=sin(t*4.36+p.z*3.53+phase);
     p.x+=w*bow*(.033*wiggle-.061*side)*(1.-.75*spell);
     p.y+=w*bow*(.063+.027*wiggle+.084*spell+.032*boost);
     lightPulse.x=.16*streak+.264*spell+.173*verse.y;
    }else if(k<67.5){
     float a=rotor*2.32;
     vec2 c=vec2(0.,phase);
     p.xz=c+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xz-c);
     lightPulse.x=.081*streak+.167*air+.163*verse.y;
    }else if(k<68.5){
     float side=smoothstep(.262,.86,r);
     p.x+=dir*.037*w*side*(streak+spell);
     p.y+=.018*w*side*sin(3.83*p.z-4.13*t+phase);
     lightPulse.x=.164*streak+.283*spell+.153*verse.y;
    }else if(k<69.5){
     float amount=.844+.092*sin(t*1.11);
     amount=mix(amount,.688+.312*verse.x,spell);
     if(w>.5){
       p.x-=sign(w-.7)*phase*(1.-amount);
     }else{
       p.x*=amount;
     }
     lightPulse.x=.105*streak+.127*verse.y;
    }
`

