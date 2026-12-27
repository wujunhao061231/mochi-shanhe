// 车轮水痕。u=里程，x=车轮横向米数。折射和墨色跟赛场时间一起暂停。
// 吸水的石缝保留底色，急流只在波前留白。所有通道共用一张宣纸颗粒图。
import {dams as C,springFront,rinseFactor,gyres} from './flood.js'
import {Vector4} from 'three'
export function riverFrame(uniforms){
 uniforms.ripples={value:Array.from({length:3},()=>new Vector4(0,0,-1,0))}
 uniforms.flexLight={value:new Vector4(0,0,0,0)}
 uniforms.wakePin={value:new Vector4(-100,0,0,0)}
 uniforms.waterGate={value:new Vector4(0,-30,-1,-1)}
 return r=>{
  const t=r.t,w=r.works?.flood,j=r.works?.plumes
  const active=w&&t-w.at<19
  uniforms.wakePin.value.set(active?springFront(w,t):-100,active?w.start:0,rinseFactor(j?.[0],t),rinseFactor(j?.[1],t))
  const rings=r.works?.an?.rings
  const s=r.me?.s%r.map.L
  if(s>=8340&&s<=9530||rings?.length){
   const z=uniforms.ripples.value
   let j=0
   if(rings)for(let k=rings.length-1;k>=0&&j<z.length;k--){
    const v=rings[k]
    if(t-v.at>2.29)continue
    z[j++].set(v.s,v.x,t-v.at,v.weight)
   }
   for(;j<3;j++)z[j].z=-1
   let p=r.map.sample(s,0,0),src=r.map.chart||r.map
   const v=src.sample(s)
   uniforms.flexLight.value.set(s,p.y-v.y,p.bank-v.bank,0)
  }
  const a=r.me?.roadArt?.intake
  uniforms.waterGate.value.set(t,active?t-w.at:-30,a?.side??0,a?.cut?t-a.cut:-99)
 }
}
export const springHeader='uniform vec4 wakePin,waterGate,ripples[3],flexLight;\n'
export const springFilm=`
 {
   float x=survey.z,now=waterGate.x;
   vec3 jade=vec3(.021,.288,.237),blue=vec3(.026,.166,.183);
   vec3 glint=vec3(.881,.928,.746),silt=vec3(.589,.375,.126);
   float neck=0.,lamina=0.,curl=0.,thread=0.;
   float patina=clamp(.492+.729*(paper-.452)+.629*(dry-.522),0.,1.);
   float live=0.;
   if(m<-.5){
    if(abs(m+8.)<.47){
     // 路面若离若合的细影来自两段弯竹，树冠缝隙保留透过的暖光。
     float arch=smoothstep(42.,78.,d)*(1.-smoothstep(126.,165.,d))
        +smoothstep(173.,201.,d)*(1.-smoothstep(244.,278.,d));
     vec2 under=vec2(x+.284*d,d-.69*x);
     float breeze=.196*sin(now*1.34+.117*d+.13*x);
     float ink=texture2D(roadMarks,under*vec2(.13,.041)+vec2(breeze*.059,.033*paper)).g;
     float stem=.5+.5*sin(1.56*under.y+1.615*sin(d*.143)+breeze+paper*5.16);
     float cuts=1.-smoothstep(.042,.311,abs(stem-.382));
     float tint=smoothstep(.238,.618,ink*.719+dry*.281-.083*cuts);
     float dapples=(.409+.527*tint+.197*cuts)*arch;
     diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.674,.561),dapples*.847);
     diffuseColor.rgb+=vec3(.088,.072,.027)*(1.-tint)*arch*(.371+dry);
     wet*=1.-.471*arch;
    }else if(abs(m+2.)<.46){
     float wetDepth=smoothstep(51.,101.,d)*(1.-smoothstep(149.,191.,d));
     float drift=.377*sin(d*.237-1.749*now)+.427*cos(d*.381-now*1.473);
     float arm=x+drift;
     float pulse=pow(.5+.5*cos(arm*5.645+2.638*stroke+1.388*sin(arm+d*.117)),8.);
     neck=wetDepth*(.744+.264*rim);
     lamina=neck*(.107+.244*pulse);
     float wave=pow(.5+.5*cos(2.218*d-3.64*now+1.135*abs(arm)+4.496*stroke),5.);
     thread=(.18+.741*rim)*wave*neck;
     curl=pulse*wave*neck;
    }else if(abs(m+1.)<.47||abs(m+7.)<.47||abs(m+3.)<.47){
     if(abs(m+1.)<.47){
      float at0=d<112.?75.:d<186.?148.:225.;
      float mult=d<112.?-1.:d<186.?1.:-1.;
      float side=d<112.?2.476:d<186.?2.311:2.278;
      float theta=d<112.?.236:d<186.?2.142:.746;
      float crossX=mult*(side+.649*sin(.071*(d-at0)+theta+1.236*now));
      float miss=abs(x-crossX+.353*(paper-.413));
      float spot=1.-smoothstep(9.16,23.617,abs(d-at0));
      float ripple=.5+.5*cos(.484*d-3.488*now+miss*2.141+.791*stroke);
      float fall=spot*(1.-smoothstep(0.947,2.038,miss));
      float flood=spot*smoothstep(.43,.96,cos(.576*d-2.889*now+1.631*stroke));
      lamina+=fall*(.481+.546*ripple);
      neck+=fall*.928;
      curl+=fall*pow(ripple,3.)*.646;
      thread+=spot*(1.-smoothstep(.086,.376,abs(miss-1.916)))*(.641+.29*flood);
     }
     if(abs(m+3.)<.47){
      // 地面投影按每一榀的实际里程排，不以屏幕位置或时间作假滑动。
      float first=step(298.,d);
      float start=mix(124.,372.,first);
      float local=d-start+.936+.089*x-.156*cos(x*.41);
      float amount=mix(3.,6.,first);
      float hoop=abs(local-8.877*clamp(floor(local/8.877+.5),0.,amount));
      float stain=1.-smoothstep(.523,2.131,hoop);
      float reed=1.-smoothstep(.081,.273,abs(hoop-.729));
      float cone=1.-smoothstep(.261,.717,abs(abs(x)-6.016));
      diffuseColor.rgb*=1.-(.119*stain+.064*reed+.131*cone*stain)*(.694+.541*paper);
      float wood=clamp(.3*stain+.291*reed,0.,1.);
      wet+=.051*wood;
     }
     float beam=1.-smoothstep(.113,.618,abs(abs(x)-(.443*sin(.073*d)+3.592)));
     float drip=.5+.5*sin(.496*d-2.914*now+dry*4.);
     float run=abs(m+7.)<.47?.567:abs(m+1.)<.47?.077:.257;
     lamina+=run*beam*drip;neck+=(beam+rim*.726)*run;
     curl+=run*beam*pow(drip,7.)*.669;
    }
   }else if(d>3390.&&d<3936.){
    // 金绳编股只标切入点。青绿波前在弯内折回，水花宽度与受力范围同步。
    float open=1.-smoothstep(.009,.384,waterGate.y);
    float p=abs(d-3475.424-1.492*x+.024*x*x);
    float cord=1.-smoothstep(.529,1.049,abs(p-1.677));
    float litRun=1.-smoothstep(4.,87.,p);
    float signInk=sin(4.797*x-1.577*now+3.77*paper)*.137+.86;
    diffuseColor.rgb*=1.-.481*(1.-smoothstep(2.618,3.017,p))*open;
    diffuseColor.rgb+=vec3(.887,.527,.139)*open*.341*(1.-smoothstep(.11,.33,abs(abs(p-1.692)-.876)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.21,.63,.098),cord*signInk*open);
    diffuseColor.rgb+=vec3(.115,.05,.003)*litRun*open*.752;
    float head=wakePin.x-d,dx=x+4.027*cos((d-3548.)*.01684);
    float dist=head+.046*dx*dx;
    float wave=clamp(floor(dist/${C.wake}+.5),0.,2.);
    float ridge=dist-wave*${C.wake};
    float noise=(stroke-.49)*3.301+cos(.242*d+1.967*x+2.311*now)*.593;
    float low=1.-smoothstep(4.76,${C.span},abs(ridge+.831*noise));
    float wetRun=smoothstep(wakePin.y-19.,wakePin.y+4.,d)*(1.-smoothstep(${C.reach-32}.,${C.reach}.,d));
    float along=1.-smoothstep(5.61,12.04,abs(dx));
    float surge=wetRun*low*(.223+.777*along);
    float rain=smoothstep(-4.,2.48,head)*(1.-smoothstep(66.,117.,head));
    float brush=smoothstep(.236,.663,patina);
    float fold=1.-smoothstep(.17,1.281,abs(ridge-noise*1.288));
    float inside=1.-smoothstep(.119,.769,abs(abs(ridge+noise*2.37)-4.2));
    neck=wetRun*rain*.447+surge;
    lamina=surge*(.383+.411*brush);
    thread=surge*(.617*inside+.914*fold);
    float groove=.5+.5*sin(dx*4.421+.263*d+2.271*now+3.47*flake);
    curl=surge*(.264+.631*pow(groove,6.))*brush+fold*surge;
    live=surge;
   }else if(d>5103.&&d<5618.){
    bool first=d<5380.;
    float k=first?1.:-1.,at=d-(first?${gyres[0].s}.:${gyres[1].s}.);
    float wid=first?${gyres[0].wide}.:${gyres[1].wide}.;
    float cleared=first?wakePin.z:wakePin.w;
    float moveX=x*k-(.885+.033*at+2.785*sin(.0391*at-1.294*now+(first?.0:${gyres[1].off})));
    float weight=1.-smoothstep(.437*wid,wid,abs(at));
    float jet=weight*(1.-smoothstep(2.65,6.41,abs(moveX+.825*(stroke-.53))));
    float arcLen=.213*at-now*1.501;
    float rings=length(vec2(moveX+.706*stroke,14.4*fract(.0184*at+.047*now)-7.2));
    float eddy=cos(rings*2.717+3.132*now+arcLen+.79*sin(2.294*moveX)+2.143*paper);
    float sand=jet*(1.-cleared)*(.328+.522*patina+.109*eddy);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.154,.094,.035),silt,patina),sand);
    float fly=pow(.5+.5*cos(4.43*moveX+9.*stroke+11.721*at+5.739*now),11.);
    diffuseColor.rgb+=vec3(.56,.385,.19)*fly*sand;
    neck=weight*rim*.639+jet*(.187+.782*cleared);
    lamina=weight*(1.-smoothstep(1.837,4.184,abs(moveX+4.958)));
    thread=weight*(1.-smoothstep(.22,.941,abs(abs(moveX-.56*eddy)-5.335)));
    curl=(.291*jet+.372*thread)*pow(.5+.5*eddy,5.)+cleared*jet*.481;
    live=cleared*jet;
   }else if(d>8693.&&d<9193.){
    // 侧索的回声。落地冲量由本场所有车叠加，最靠近车手的三圈涟漪轻描，
    // 水墨沿竹节延展，中央保留木纹。桥面起伏量来自同一帧的承载方程。
    float fan=smoothstep(8693.,8698.,d)*(1.-smoothstep(8726.,8754.,d));
    float line=abs(d-8713.48+.091*x*x);
    float outer=abs(abs(x)-6.857+.314*sin(d*.28));
    float lip=1.-smoothstep(.292,1.181,abs(line-2.36));
    float braid=1.-smoothstep(.069,.236,abs(outer-.52));
    float drag=fan*(.28+.31*patina);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.206,.155),drag);
    diffuseColor.rgb+=vec3(.762,.673,.331)*drag*(lip+.689*braid);
    float edge=smoothstep(.579,.92,v);
    float swash=.0;
    for(int i=0;i<3;i++){
     vec4 ring=ripples[i];
     if(ring.z<=0.||ring.z>2.29)continue;
     float dx=(x-ring.y)*1.274;
     float farLine=length(vec2(dx,d-ring.x));
     float origin=.982+.018*sin(23.15*dry+paper*18.18);
     float moving=farLine*origin-ring.z*93.74;
     float grain=stroke-.481;
     float end=smoothstep(.0,.158,ring.z)*(1.-smoothstep(.49,2.171,ring.z));
     float primary=1.-smoothstep(.131,1.741,abs(moving+grain*1.826));
     float echo=1.-smoothstep(.279,1.817,abs(moving+5.783+.915*cos(2.17*x)+grain*2.71));
     float wetWake=1.-smoothstep(3.,22.,abs(moving+8.17));
     swash=max(swash,(primary+.413*echo+.239*wetWake)*end*min(1.,ring.w));
    }
    float motionInk=swash*(.761+.239*patina);
    float dusk=1.-smoothstep(11.,48.,abs(d-flexLight.x));
    float gild=clamp(.38*abs(flexLight.y)+1.88*abs(flexLight.z)*abs(x),0.,1.);
    diffuseColor.rgb+=vec3(.529,.613,.427)*motionInk+vec3(.465,.244,.052)*dusk*gild*edge;
    wet+=motionInk*.28;
   }else if(d>9454.&&d<9802.){
    float fall=smoothstep(9455.,9494.,d)*(1.-smoothstep(9760.,9801.,d));
    float gap=5.449-4.607*smoothstep(9512.,9623.,d)+5.039*smoothstep(9652.,9774.,d);
    float axis=x-2.561*cos((d-9478.)*.01839);
    float dist=abs(axis)-gap;
    float flow=smoothstep(0.,1.,.5+.491*sin(.311*d-3.672*now+1.283*dist+3.4*stroke));
    float wisp=1.-smoothstep(2.146,4.66,abs(dist+.519*(stroke-.54)));
    float draw=mix(.533,1.,smoothstep(-1.,1.,waterGate.z*axis));
    neck=fall*wisp*draw;
    lamina=fall*draw*(1.-smoothstep(.423,2.14,abs(dist)))*(.196+.651*flow);
    thread=fall*draw*(1.-smoothstep(.149,.692,abs(abs(dist+.34*(paper-.4))-2.18)));
    float fleck=pow(.5+.5*cos(5.261*axis+6.618*paper-1.94*now+.217*d),6.);
    curl=fall*draw*wisp*(.26*flow+.597*fleck*flow);
    live=wisp*draw*fall;
    // 四道水帘的落水点只润湿外沿，窄口中间的主水仍能看清。
    float hit=x<0.?min(abs(d-9534.)*.079,abs(d-9643.)*.12):min(abs(d-9609.)*.063,abs(d-9709.)*.043);
    float across=abs(x);
    float bank=smoothstep(7.86,12.41,across)*(1.-smoothstep(.144,1.045,hit));
    float arc=length(vec2(14.27-across,hit*8.841))-.991*stroke;
    float splash=pow(.5+.5*cos(3.843*arc-6.143*now+2.11*stroke),5.);
    neck+=bank*.83;
    curl+=bank*(.431*splash+.31*stroke);
    live=max(live,bank*.74);
   }
   if(neck+lamina+curl+thread>.001){
    float water=clamp(.541*neck+.419*lamina,0.,.827);
    float fiber=.228+.872*patina;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(blue,jade,patina),water);
    diffuseColor.rgb+=vec3(.077,.275,.249)*lamina*fiber;
    diffuseColor.rgb=mix(diffuseColor.rgb,glint,clamp((thread+.476*curl)*fiber,0.,.953));
    float foam=clamp((patina*.617+.356)*curl,0.,1.);
    diffuseColor.rgb+=vec3(.227,.324,.273)*foam;
    wet+=.288*water+.172*live;
   }
 }
`

