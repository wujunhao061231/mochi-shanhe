import {kinetic} from './kinetic.js'
// Secondary strokes and moving parts. The seed doubles as the pivot depth
// on isolated petals. Anchors are in the same space as their parent sheet.
export const NIB=25,FLAKE=26,DANGLE=27,BEAT=28
export const ORRERY=29,SLAT=30,FOLD_OUT=31,STRAW=32,ECHO=33,
 LEVER=34,PIPE=35,ACCORDION=36,TINT=37,SWAY=38,REEL=39,BEAD=40,WEIGH=41,FOX=42,PLATE=43,SOUTH=44,BLADE=45,SKYSTONE=46,ORB=47,JADEHALF=48
export const gestures=`
 if(k>48.5){
    ${kinetic}
    return;
 }
 if(k>24.5){
    if(k<25.5){
     float curl=pow(u,1.52)*w;
     float theta=phase+t*4.03-u*(5.7+lift);
     p.y+=curl*(.044*sin(theta)+.098*air+.058*boost-.11*settle);
     p.x+=curl*(.021*cos(theta)+clamp(p.x*4.,-1.,1.)*(.035*lift+.057*skid)-.24*side);
     p.z+=curl*(.014*sin(theta-.9)+.148*lift);
     lightPulse=vec2(curl*(.087+.259*flash)*streak,-.07*lift);
    }else if(k<26.5){
     vec3 centre=vec3(dir*phase,range,mark.y);
     float phi=fract(centre.z*2.74+centre.x*8.61+centre.y*3.1);
     float s=fract(t*(.337+.18*phi)+phi);
     float a=s*(5.4+phi*3.2);
     vec3 point=p-centre;
     point.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*point.xy;
     p=centre+point*smoothstep(.0,.17,min(s,1.-s));
     p.y+=s*(.257+.122*sin(1.2*a)-.411*s+.224*lift);
     p.x+=s*(dir*.173-.227*side+.157*cos(a));
     p.z+=s*(.491+.128*sin(a)+.585*lift);
     lightPulse.x=.183*streak+.095*flash;
    }else if(k<27.5){
     float length=max(0.,phase-p.y);
     float dx=w*(.166*sin(phase*21.+t*3.5)-side*.68);
     float dz=w*(.12*cos(t*3.91)+.515*speed+.34*boost-.16*settle);
     p.x+=sin(dx)*length;
     p.z+=sin(dz)*length;
     p.y+=length*(1.-cos(dx)*cos(dz));
     lightPulse.x=.092+.3*streak*flash;
    }else if(k<28.5){
     float run=fract(t*.381+.176*phase-u*.537);
     float pulse=1.-smoothstep(.0,.196,abs(run-.517));
     lightPulse.x=w*(pulse*(.314+.371*spell)+.119*boost+.18*hit);
    }else if(k<29.5){
     // Freely rotating armilla around the local vertical at z = phase.
     float a=w*rotor;
     p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xz-vec2(0.,phase))+vec2(0.,phase);
     lightPulse.x=.17*streak+.111*spell+.21*verse.y;
    }else if(k<30.5){
     float q=sin(t*2.076+phase);
     p.y+=w*(.018*q-.129*settle+.026*speed+.05*air+.072*spell);
     p.x+=w*.048*side;
     lightPulse.x=.07*streak+.222*verse.y*step(phase,verse.z);
    }else if(k<31.5){
     float fold=.048*sin(t*1.96+phase)+.11*boost+.153*f+.135*verse.x+.093*skid;
     float q=fold/(1.+.53*abs(fold));
     p.x*=1.+w*(q-.168);
     p.y+=w*(r*.31*q-.05*settle);
     p.z-=w*r*.236*q;
     lightPulse.x=.121*streak+.119*flash;
    }else if(k<32.5){
     float q=sin(phase+t*5.2-3.6*u);
     float hinge=w*u*u;
     p.y+=hinge*(.031*q+.167*speed+.12*boost-.115*settle);
     p.x+=hinge*(.04*q-.106*side);
     p.z+=hinge*(.136*speed+.021*j);
     lightPulse.x=.153*streak*flash;
    }else if(k<33.5){
     float q=.5+.5*sin(phase+4.18*t);
     p.z+=w*(.016*q+.08*verse.y+.041*flash);
     p.y+=w*(.018*l+.039*air-.027*settle);
     lightPulse.x=.09*q+.352*flash*pow(q,3.)+.273*verse.y;
    }else if(k<34.5){
     // A rigid hinged piece in the local xy plane. The sign of range
     // supplies its direction, the absolute value gives the pivot height.
     float a=dir*sign(w)*(.223*sin(t*2.93+mark.y)+.391*flash+.11*air-.163*settle);
     vec2 axis=vec2(dir*phase,abs(w));
     p.xy=axis+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy-axis);
     lightPulse.x=.188*flash*streak;
    }else if(k<35.5){
     float q=sin(t*3.537+phase);
     float lit=smoothstep(phase-.3,phase+.24,verse.z)*spell;
     p.y+=w*(.038*q+.05*speed+.123*lit-.109*settle+.056*air);
     lightPulse.x=.337*lit+.189*streak*flash+.12*verse.y;
    }else if(k<36.5){
     float q=(.063+.03*speed)*sin(t*4.27)+.213*boost+.093*spell-.116*settle;
     p.z+=w*(p.z-phase)*q;
     lightPulse.x=.255*boost+.213*streak*flash;
    }else if(k<37.5){
     float q=sin(phase+t*2.17);
     p.y+=w*(.018*q+.026*speed+.042*air-.027*settle);
     lightPulse=vec2(.042+.119*q+.23*streak+.113*flash,.081*q);
    }else if(k<38.5){
     float q=sin(phase+t*2.842);
     p.x+=w*(.045*q+.118*side+.141*skid*clamp(p.x*1.32,-1.,1.));
     p.y+=w*(.026*j+.042*flash-.077*settle+.139*air);
     p.z+=w*.019*l;
     lightPulse.x=.161*streak+.192*verse.y;
    }else if(k<39.5){
     float a=w*rotor;
     vec2 point=vec2(phase,mark.y);
     p.yz=point+mat2(cos(a),sin(a),-sin(a),cos(a))*(p.yz-point);
     lightPulse.x=.128*streak+.15*flash;
    }else if(k<40.5){
     float recent=clamp(verse.z-phase+.33,0.,1.)*spell;
     float at=phase<1.5?entries.x:phase<2.5?entries.y:entries.z;
     float clack=smoothstep(.0,.22,at);
     float position=w*max(.1+.086*sin(t*1.867+phase)+.41*recent+.347*verse.y,clack*.958);
     p.y+=position;
     p.z-=position*.387;
     lightPulse.x=.128*streak+.218*recent+.517*clack;
    }else if(k<41.5){
     float weight=.111*sin(t*1.88)+.496*side;
     float a=weight*.292;
     float x0=p.x+.641*w*weight;
     float y0=p.y-phase;
     p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*vec2(x0,y0)+vec2(0.,phase);
     lightPulse.x=.118*streak+.152*flash;
    }else if(k<42.5){
     float tip=pow(u,1.467)*w;
     float curl=phase+t*2.83-u*3.1;
     p.x+=tip*(.089*sin(curl)+sign(phase)*(.17*boost+.096*spell)-.272*side);
     p.y+=tip*(.063*cos(curl)+.174*air+.094*flash-.115*settle);
     p.z+=tip*(.081*l+.104*speed+.22*skid);
     lightPulse.x=streak*(.148+.279*spell);
    }else if(k<43.5){
     float turn=t*2.3+phase;
     float pulse=.071*(.19*sin(turn)+.238*speed+.522*flash+hit+.317*verse.y);
     p.y+=w*pulse;
     p.x*=1.+w*pulse*.56;
     p.z+=w*pulse*(p.z-1.23);
     lightPulse.x=.142*streak+.33*hit+.14*flash;
    }else if(k<44.5){
     float a=-heading;
     p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xz-vec2(0.,phase))+vec2(0.,phase);
     lightPulse.x=.15*flash+.071*streak;
    }else if(k<45.5){
     float rest=.031*sin(t*1.63+phase);
     float form=spell*(.311+.689*verse.x);
     vec2 pivot=vec2(sign(p.x)*.381,.609);
     float a=-dir*(form*.498*w+.119*air+rest);
     p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy-pivot)+pivot;
     p.y+=w*(.067*boost+.231*form+.029*j);
     p.x+=w*dir*(.129*form+.033*boost);
     lightPulse.x=.071+.426*streak+.312*verse.y;
    }else if(k<46.5){
     // Five pieces of the sky. The entire bevel, seam and back of
     // each gem share a single local frame, even across the centreline.
     vec2 axis=vec2(sin(phase),cos(phase));
     vec2 center=vec2(0.,.942)+axis*.703;
     float wave=sin(phase*2.63+t*1.94);
     float open=(1.-.94*verse.x)*spell;
     float a=.074*wave+.093*axis.x*open-.102*side;
     vec2 v=p.xy-center;
     p.xy=center+mat2(cos(a),sin(a),-sin(a),cos(a))*v;
     p.xy+=axis*(.018*wave+.122*open+.051*boost+.032*air+.064*hit+.017*speed);
     p.xy+=vec2(-.041*side,.022*sin(t*2.11)+.037*air-.021*settle);
     p.z+=.021*wave+.076*open*w+.024*boost;
     lightPulse=vec2(.147*streak+.177*open+.28*verse.y+.084*hit,.069*wave);
    }else if(k<47.5){
     float swing=t*2.176;
     float a=.139*sin(swing)+.67*rotor;
     vec2 offset=vec2(-side*.104+.036*sin(swing),.035*cos(swing*1.17)+.067*air+.127*flash-.042*settle);
     p.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xz-vec2(0.,phase))+vec2(0.,phase);
     p.xy+=offset;
     p.z+=.063*speed+.033*boost;
     lightPulse=vec2(.117*streak+.247*flash+.113*hit,.031*sin(swing));
    }else if(k<48.5){
     float close=max(max(spell,hit),verse.y);
     float pull=(1.-close)*(.059+.022*sin(t*2.119)+.027*speed);
     p.x+=phase*pull;
     p.y+=.017*sin(1.916*t+phase*.263)-.026*settle+.034*air;
     p.z+=.032*close;
     lightPulse.x=.059+.14*streak+.352*close+.327*hit;
    }
    return;
   }
`
