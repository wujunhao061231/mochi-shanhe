// 画绢用物理距离铺纹。树脂矿砂、细金线、青绿的皴擦来自同一张随车墨场。
export const onPaper=`
  if(tint>14.5){
   float d=abs(v);
   vec4 f=texture2D(grain,vec2(u*.0208,.082*v+u*.006));
   vec4 l=texture2D(grain,vec2(.047*u,.303*v+.045*f.x));
   vec4 k=texture2D(grain,vec2(.176*u-.031*f.x,v*.547+.116*f.y));
   float cliff=f.r-.5, gran=l.g-.5, tooth=.143*(l.a-.46)+.108*gran;
   float ribs=abs(d+.058*cliff+.053*gran-.926);
   float wire=(1.-smoothstep(.006,.026,ribs))*(.46+.51*l.g);
   float gilt=smoothstep(.577,.719,k.g+.45*gran);
   float water=v+.139*cliff+.018*gran;
   float sheet=1.-smoothstep(.924,1.025,d+.118*cliff+.051*(k.g-.49)+.04*gran);
   vec3 ochre=vec3(.968,.727,.374),linen=vec3(.975,.918,.754),shale=vec3(.054,.137,.193);
   if(tint<15.5){
    // 山水长卷。远山落在近山的背面，山脚给一湾素水。
    float spur=.63+.105*sin(u*.39+v*2.73)+.206*cliff+.081*gran+.039*(k.g-.49);
    float wide=smoothstep(spur-.33,spur-.23,d+.053*l.x);
    float far=smoothstep(spur-.47,spur-.32,d+cliff*.22);
    float edge=smoothstep(spur-.063,spur+.017,d);
    float tip=1.-smoothstep(.004,.039,abs(d-spur+.015*(k.x-.5)));
    float slope=l.g+.261*f.g-.482;
    float pond=abs(water+.105*sin(u*.49)+.039*gran);
    float gleam=1.-smoothstep(.003,.027,pond+.034*cliff);
    vec3 mist=mix(vec3(.47,.789,.688),linen,.48+cliff*.89);
    c=mix(mist,vec3(.34,.638,.639),far*.836);
    c=mix(c,vec3(.062,.428,.447)+slope*vec3(.21,.356,.323),wide*.795);
    c=mix(c,vec3(.058,.219,.305)+slope*.307,edge*.914);
    c+=vec3(.22,.236,.112)*tip+linen*(.077*gilt+.25*gleam)*(.3+l.g);
    c+=.092*gran+tooth;
   }else if(tint<16.5){
    // 五色石。金泥填缝，脉络沿断口变窄，各色互相渗入。
    vec2 p=vec2(.125*u+.256*cliff,water*1.83+.47*cliff+.154*gran);
    float h=sin(p.x*2.81+p.y)+cos(p.x-2.23*p.y)+.551*sin(3.73*p.y+2.21*p.x);
    float s=abs(h+.633*cliff+.117*gran);
    float crack=1.-smoothstep(.011,.11,s);
    vec3 fall=mix(vec3(.56,.216,.235),vec3(.779,.477,.262),smoothstep(-2.,-.42,h));
    vec3 pool=mix(vec3(.29,.695,.604),vec3(.092,.305,.461),smoothstep(.58,2.,h));
    c=mix(fall,pool,smoothstep(-.21,.21,h));
    c=mix(c,linen,smoothstep(.517,.854,f.b+.338*gran)*.83)+.142*cliff+tooth;
    c+=ochre*(.73*crack+.147*gilt);
   }else if(tint<17.5){
    // 拱券纹，楔石的横向接缝和水波交错。
    float block=abs(fract(u*.236+.316*v*v+.107*cliff+.038*gran)-.5);
    float ridge=1.-smoothstep(.008,.045,block);
    float fold=.51+.344*cos(water*14.+.77*u)+cliff*.343;
    c=mix(vec3(.117,.294,.36),vec3(.632,.708,.669),fold)+tooth;
    c+=.119*l.g+.096*k.g;
    c=mix(c,shale,.612*ridge);
    c+=ochre*(.183*gilt+.614*(1.-smoothstep(.01,.034,abs(block-.051))));
   }else{
    // 悬毫的逆锋留出丝白，浓墨积在行笔两边。
    float brush=smoothstep(.319,.61,.61*k.b+.39*f.g+.462*l.a+.047*sin(v*145.));
    c=mix(shale,vec3(.415,.613,.686),.56*l.g+.124*k.g+.319*cliff);
    c+=linen*smoothstep(.665,.85,l.b+.277*gran)+.147*gran;
    alpha*=.237+.763*brush;
    wire*=.2;
   }
   alpha*=sheet;
   c=mix(c,ochre+.321*gilt+.287*l.r,wire);
  }else`

