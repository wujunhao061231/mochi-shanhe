// Roadside light has a baked falloff from each lantern. The moving
// signal line follows the clock of the gate itself, not the wall clock.
export const lampWash=`
   float fibreB=.681*paper+.319*dry;
   float fadeB=1.-smoothstep(29.,138.,length(pRoad-cameraPosition));
   float coals=.953+.031*sin(4.13*wetTime+.331*d)+.024*sin(wetTime*7.44+d*.093);
   float wick=roadLight.x*coals;
   float stain=.676+.346*fibreB+.46*flake;
   float flame=pow(.5+.5*cos((d+across)*.339+across*.937),2.)*.086;
   diffuseColor.rgb*=vec3(.859,.921,.987)*(.964+.113*fibreB);
   diffuseColor.rgb+=vec3(.238,.088,.019)*(wick*stain+.653*wick*wick+flame*rim);
   vec2 glazeCoord=vec2(d*.0543+across*.171,across*1.813+d*.0032);
   float glaze=texture2D(roadMarks,glazeCoord).g;
   float mottled=smoothstep(.231,.652,glaze+.161*stroke);
   wet+=.041*mottled+.124*wick;
   float pale=(.072+.128*wick)*mottled;
   float scuff=smoothstep(.123,.241,v)*(1.-smoothstep(.616,.976,v));
   diffuseColor.rgb+=pale*vec3(.427,.331,.178)*scuff*fadeB;
   // A red and gold smear below each sequential pair of pier lamps.
   if(m>-.5 && d>5217. && d<5457.){
    float bay=d<5284.?5253.:d<5341.?5312.:d<5392.?5368.:d<5429.?5412.:5441.;
    float signal=cos((canalTime+(5464.-bay)/68.3)*.490260-.472);
    float burning=smoothstep(-.025,.025,across*signal);
    float falloff=length(vec2((d-bay)*.097,(v-.947)*2.564));
    float shaft=pow(max(0.,1.-falloff*.557),2.)*(.476+fibreB*.662);
    diffuseColor.rgb+=mix(vec3(.086,.013,.007),vec3(.717,.286,.041),burning)*shaft;
   }
   if(m>-.5&&d>6852.){
    float sky=smoothstep(6830.,7089.,d)*(1.-smoothstep(9616.,9881.,d));
    float red=smoothstep(7664.,7754.,d)*(1.-smoothstep(8172.,8273.,d));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.832,.906,1.019)+vec3(.217,.027,-.201)*red,.817*sky);
    float glow=pow(.5+.5*cos(d*.3927+across*1.82),3.);
    diffuseColor.rgb+=vec3(.175,.087,.022)*glow*pow(v,3.)*sky*stain;
    wet+=.113*sky+.126*sky*(1.-smoothstep(.2,2.,pRoad.y));
    if(d>7645.&&d<8437.){
     float idx=d<7892.?0.:d<8185.?1.:2.;
     float centre=idx<.5?7784.:(idx<1.5?8028.:8354.);
     float hand=idx==1.?-1.:1.;
     float rel=d-centre,slow=1.-smoothstep(31.,114.,-rel);
     float tex=.227+1.463*stroke;
     float sight=smoothstep(-139.,-79.,rel)*(1.-smoothstep(1.,21.,rel));
     float basin=abs(across*hand-(.464+.077*slow+.025*sin(rel*.166)));
     float foot=1.-smoothstep(.064,.335,basin);
     float beamB=pow(max(0.,.5+.5*cos(rel*.34-5.176*canalTime-8.93*basin)),2.);
     float ellipse=max(0.,1.-2.64*basin);
     float current=(.047+.821*beamB)*foot*tex;
     float cutline=pow(max(0.,1.-78.*abs(.164-basin+.011*(paper-.5))),1.1);
     diffuseColor.rgb+=vec3(1.,.512,.081)*sight*(.145*current+.202*cutline*flake+.095*ellipse*ellipse);
     float canopy=1.-smoothstep(idx==1.?26.:16.,idx==1.?37.:25.,abs(rel));
     vec2 trim=vec2((d+across*9.126)*.291,across*8.181);
     float chequer=.5+.5*cos(6.283*trim.x);
     float chequer2=.5+.5*cos(6.283*trim.y);
     float grille=(1.-pow(chequer,5.))*(1.-pow(chequer2,5.));
     float lanternWarp=pow(.5+.5*cos(.846*rel+across*2.03),2.4);
     float pool=.22*canopy*grille*smoothstep(.262,.949,v)*(.6+.9*lanternWarp)*tex*coals;
     diffuseColor.rgb+=vec3(1.,.492,.133)*pool;
     wet+=.184*canopy+.136*sight*foot;
    }
   }
`
