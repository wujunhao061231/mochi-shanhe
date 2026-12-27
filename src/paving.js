import {springFilm,springHeader} from './journeys/waterInk.js'
import {coloursOf} from './journeys/atlas.js'
import * as T from 'three'
import {fuyangSlate} from './world/wetPavers.js'
import {fishWater} from './world/shadChannel.js'
import {scaleLace} from './world/scaleWater.js'
import {screenInputs,sheetInk} from './world/dangLian.js'
import {snowStones,oldWall} from './world/snowStones.js'
import {imprint} from './world/snowPack.js'
import {lakeCrackle,winterFilm} from './world/winterGlass.js'
import {wetHeader,lotusFilm} from './world/lotusFilm.js'
import {surfaceArt} from './world/lotusHide.js'
import {mica} from './world/mica.js'
import {lampWash} from './world/oilLight.js'
import {wisp} from './world/mistSpan.js'
import {breakingWater} from './world/tideDeck.js'
import {ochrePavers,blueFlags,riverPavers} from './world/stonecut.js'
import {reflectDye} from './contest/afterglow.js'
import {graniteDust} from './world/wuRoad.js'
import {rng,mix,clamp,smooth} from './data.js'
import {texture,canvas,imgs,TAU,PI,color,basic} from './util.js'

function brush(g,r,x,y,size,amount,k){
 g.fillStyle=k
 for(let i=0;i<amount;i++){
  const rad=(r()-.5)*size
  g.save();g.translate(x+rad*.69,y+size*(r()-.5))
  g.rotate(rad*.005+(r()-.5)*.38)
  g.fillRect(0,0,r()*2.23+.6,r()*28+5);g.restore()
 }
}
const themes=[
 ['#7f9690','#233f3b','#e0e7ce','#416462','#b2ae82','#613023'],
 ['#8f8171','#342e28','#fadcaf','#685047','#c3995d','#603526'],
 ['#cca474','#82522f','#ffe0b4','#a6643e','#e5b66f','#205b5b'],
 ['#637897','#233750','#dce8f1','#465b72','#abbfca','#384b60'],
 ['#617777','#243733','#dce7e2','#425652','#c1bb9e','#354941'],
 ['#9e806b','#493524','#f4dfbd','#6e4434','#d7a962','#913c29'],
 ['#8b8872','#322e23','#e8e1bf','#655f40','#c4a25f','#754024'],
 ['#847c82','#2b283c','#daceda','#6b5e72','#d8bf8d','#80454b'],
 ['#958c76','#33454b','#e6e0bc','#586a70','#ecd193','#a35438'],
 ['#968363','#392e20','#ebd190','#716446','#eace77','#925731'],
 ...coloursOf('stones')
]
import {jadeRoad} from './journeys/jadeCut.js'
import {kilnTiles,firedClay} from './journeys/blueWash.js'
export function paperRoad(id){
 if(imgs['road'+id])return texture(imgs['road'+id],true,8)
 if(id===10)return kilnTiles()
 if(id===11)return jadeRoad()
 if(id===4)return fuyangSlate()
 if(id===3)return snowStones()
 if(id===2)return ochrePavers()
 if(id===1)return riverPavers()
 if(id===0)return blueFlags(id,['#839694','#233936','#dfe7cc','#4d6a64','#d1b47b','#164344'])
 let [base,shade,light,stone,trim,border]=themes[id]
 let g=canvas(1024,2048),R=rng(75993+id)
 const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 const line=(x,y,a,b,c,w=1)=>{
  g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=c;g.lineWidth=w;g.stroke()
 }
 rect(0,0,1024,2048,base)
 let roughness=[31,27,20,28,18,27,27,24,28,34,...coloursOf('rough')][id]
 let h=[128,64,256,64,64,128,128,64,64,128,...coloursOf('tile')][id],width=[203,131,309,163,193,211,172,161,212,183,...coloursOf('paver')][id]
 // Course-specific joint spacing and slightly chipped bevelled flagstones.
 for(let y=0,j=0;y<2048;y+=h,j++){
  for(let x=-width*(.19+.61*R());x<1024;){
   let w=width*(.839+.33*R()),k=R()
   g.globalAlpha=.013+.087*R()
   rect(x,y,w,h,k<.477?shade:light)
   g.globalAlpha=id===2?.26:1
   line(x,y,x+w,y,shade+'69',1.69);line(x,y+1.67,x+w,y+1.67,light+'77',1.29)
   line(x,y,x,y+h,shade+'81',1.87);line(x+1.66,y,x+1.66,y+h,light+'55',1.26)
   let slope=(R()-.5)*.084,dist=h*R()
   for(let a=0;a<9;a++){
    let dx=R()*w
    line(x+dx,y+1,x+dx+R()*9,y+R()*2.66+1,R()<.5?shade+'6c':light+'8c',.84+R()*1.43)
   }
   if(R()<.29){
    let b=x+capped(w*R(),0,w)
    line(b,y,b+18*R(),y+3+R()*11,shade+'5b',1+R())
   }
   x+=w
  }
 }
 g.globalAlpha=1
 function capped(a,b,c){return clamp(a,b,c)}
 // Layered ink washes and a fine uneven paper tooth instead of asphalt stripes.
 g.save()
 g.globalCompositeOperation='soft-light'
 for(let j=0;j<2;j++){g.globalAlpha=.636;g.drawImage(imgs.rockwash,0,j*1024,1024,1024)}
 g.restore()
 let image=g.getImageData(0,0,1024,2048)
 let v=0
 for(let j=0;j<2048;j++)for(let i=0;i<1024;i++,v+=4){
  let x=(R()-.5)*roughness+1.48*Math.cos(j*.096+i*.153)
  for(let k=v;k<v+3;k++)image.data[k]+=x
 }
 g.putImageData(image,0,0)
 for(let i=0;i<103;i++){
  brush(g,R,1024*R(),2048*R(),38+R()*160,45,R()<.5?light+'21':shade+'12')
 }
 for(let side of [0,1]){
  g.save()
  if(side===1){g.translate(1024,0);g.scale(-1,1)}
  const shadow=g.createLinearGradient(0,0,241,0)
  shadow.addColorStop(0,shade+'9d');shadow.addColorStop(.54,shade+'10');shadow.addColorStop(1,shade+'00')
  rect(0,0,245,2048,shadow)
  // Braided edge of gold and mineral pigment, inset into a run of kerbstones.
  rect(0,0,56,2048,stone)
  for(let i=0;i<2048;i+=64){
   rect(0,i,49,61,(R()<.47?light:shade)+'1b');rect(0,i,51,2,shade+'96')
   rect(9,i,21,64,border+'83')
  }
  for(let x of [7,31,51])line(x,0,x,2048,trim,2)
  for(let i=0;i<2048;i+=128){
   g.save();g.translate(18,i)
   g.globalAlpha=.824
   g.strokeStyle=trim;g.lineWidth=1.47
   g.stroke(new Path2D('M-5 0 H6V19H-5V11H1V6H-5V44H6V28H-1V35H6V64H-5V93H5V85H-1V79H5V117H-5V101H1V108H-5V128'))
   g.restore()
  }
  line(61,0,61,2048,trim+'dc',3.62)
  line(65,0,65,2048,light+'8a',1.2)
  // Subtle material change and inlaid wayfinding lozenges. No highway lane paint.
  for(let i=0;i<2048;i+=256){
   g.save();g.translate(340,i+82)
   if(i%512===0){
    path('M0 -27L7 0 0 29 -7 0Z',light+'ad')
    path('M0 -15L3 0 0 15 -3 0Z',shade+'78')
    line(0,41,0,93,light+'8d',2.07)
   }
   g.restore()
  }
  for(let n=0;n<23;n++){
   let x=124+R()*369
   g.save();g.beginPath();g.moveTo(x+9,0)
   g.bezierCurveTo(x+R()*18,732,x-19,1114,x+9,2048)
   g.strokeStyle=shade+'0a';g.lineWidth=3+R()*13;g.stroke();g.restore()
  }
  if(id===3||id===2){
   let k=id===3?'#f2f7ff':'#ffe2a6'
   for(let j=0;j<2048;j++){
    let w=39+25*Math.cos(j*PI/256)+10*Math.sin(j*PI/128)+16*R()
    rect(0,j,Math.max(2,w),1,k+(id===3?'ba':'77'))
    for(let n=0;n<8;n++)rect(Math.max(0,w-15)+R()**2*120,j,R()*2+1,3,k+'5b')
   }
   for(let n=0;n<44;n++)brush(g,R,105*R(),2048*R(),104,61,k+'38')
  }else{
   for(let i=0;i<125;i++){
    let x=68+R()**3*121,y=2048*R()
    g.save();g.translate(x,y);g.rotate(TAU*R())
    g.scale(.45+.51*R(),.55+.53*R())
    path('M-8 0Q-3 -4 6 -3L9 1 Q4 4 -8 0Z',R()<.5?'#7f33228b':'#eed880bd');g.restore()
   }
  }
  g.restore()
 }
 function path(d,k){g.fillStyle=k;g.fill(new Path2D(d))}
 return texture(g.canvas,true,8)
}
import {rainFilm} from './world/rainMirror.js'
export function roadSheen(mat,id,p,clock,shared=null,timber=false,puddle=null,shade=null,shimmer=null){
 const wash=shared||texture(imgs.rockwash,true,2)
 wash.wrapS=wash.wrapT=T.MirroredRepeatWrapping
 const shine=[.111,.152,.044,.152,.256,.103,.087,.159,.167,.092,...coloursOf('shine')][id],base=color(p.fog)
 mat.onBeforeCompile=sh=>{
  sh.uniforms.roadMarks={value:wash}
  sh.uniforms.film={value:base}
  sh.uniforms.wetTime=clock
  if(shimmer)Object.assign(sh.uniforms,shimmer.uniforms)
  sh.vertexShader='attribute vec3 dye;varying vec3 survey,pRoad;\n'+sh.vertexShader.replace('#include <project_vertex>','survey=dye;pRoad=position;\n#include <project_vertex>')
  sh.fragmentShader=(id===2?surfaceArt+'uniform vec4 yardang[4];uniform sampler2D peony;uniform vec4 sewing;\n':'')+'uniform sampler2D roadMarks;uniform float wetTime;uniform vec3 film;varying vec3 survey,pRoad;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
  #include <map_fragment>
  vec3 dir=normalize(pRoad-cameraPosition);
  vec3 n=normalize(cross(dFdx(pRoad),dFdy(pRoad)));
  vec2 q=pRoad.xz*.032;
  float paper=texture2D(roadMarks,q).g;
  float dry=texture2D(roadMarks,q*5.18).r;
  vec3 refl=reflect(dir,n);
  float w=pow(1.-abs(dot(dir,n)),2.);
  float ripple=.09*dry+.08*paper;
  float glare=pow(max(0.,dot(normalize(refl.xz),normalize(vec2(${p.sunDir[0].toFixed(4)},${p.sunDir[2].toFixed(4)})))),8.);
  float across=vMapUv.x*2.-1.;
  float v=abs(across),d=survey.x;
  float m=survey.y;
  vec2 brushUV=vec2(across*.968,d*.0125)+vec2(.007*sin(d*.137),across*.022);
  float flake=texture2D(roadMarks,brushUV).r;
  float stroke=.41*paper+.23*dry+.36*flake;
  float wet=${shine.toFixed(3)};
  float rim=smoothstep(.69,1.,v);
  float side=v+(.53-stroke)*.359;
  float overhead=1.-smoothstep(24.,89.,length(pRoad-cameraPosition));
  diffuseColor.rgb*=.768+paper*.242+dry*.071+flake*.228;
  // The surface either side of the wheel tracks catches the light.
  float polished=1.-smoothstep(.02,.079,abs(fract((across+1.)*1.62+.041)-.5));
  diffuseColor.rgb*=1.+.035*polished-.049*rim;
  #if ${timber?1:0}==1
   float fibre=texture2D(roadMarks,vec2(d*.92,vMapUv.x*1.134)).g;
   diffuseColor.rgb*=.897+fibre*.223;
   diffuseColor.rgb*=1.-.077*smoothstep(.02,.094,abs(sin(across*8.46)))*rim;
   wet*=.691;
  #endif
  #if ${id}==0
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.47,.865,.769),smoothstep(.682,1.109,side)*(.32+max(m,.0)));
   diffuseColor.rgb+=vec3(.047,.094,.093)*smoothstep(.53,.779,stroke)*(.182+rim);
   ${id===0?wisp:''}
   ${id===0&&shimmer?lotusFilm:''}
   if(m< -1.5&&m> -2.5&&d>3336.&&d<3626.){
    float opening=smoothstep(3350.,3395.,d)*(1.-smoothstep(3567.,3610.,d));
    float film=survey.z;
    float front=1.-smoothstep(.041,.16,abs(film-.617+.34*(stroke-.45)));
    vec2 cell=vec2(d*.84+across*1.846,across*4.1);
    float r1=length(fract(cell*.425+vec2(.23,.754))-.5);
    float r2=length(fract(cell*.991+vec2(.42,.53))-.5);
    float glaze=pow(.5+.5*sin(26.74*r1-9.74*wetTime+1.76*flake),6.)+pow(.5+.5*cos(12.61*r2-12.2*wetTime+4.*stroke),4.);
    float thread=.5+.5*cos(d*.948+across*12.62+5.*flake+wetTime*3.13);
    float line=pow(.5+.5*sin(d*.797-across*3.49+2.*thread),6.);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.613,.783,.851),opening*.677+film*.323);
    diffuseColor.rgb+=vec3(.054,.104,.135)*opening*(.671+.172*thread+.414*line);
    diffuseColor.rgb+=vec3(.094,.276,.317)*film*(.472+.583*glaze+.437*thread)+vec3(.316,.721,.664)*front*(.243+.231*line);
    wet+=.438*film;
   }
   if(d>6098.&&d<6344.){
    float interior=max(smoothstep(6098.,6118.,d)*(1.-smoothstep(6189.,6206.,d)),smoothstep(6207.,6224.,d)*(1.-smoothstep(6316.,6342.,d)));
    float s=d-(d<6207.?6113.:6216.);
    float window=.5+.5*cos((s-12.398+6.36*across)*.523599);
    float bright=pow(window,2.141)*smoothstep(-.751,.868,across);
    float lightwell=1.-smoothstep(.141,.523,length(vec2(fract((s-9.936)/24.+.471)-.5,.562*(across+.423)))*1.586);
    float thin=pow(.5+.5*cos((s-1.184)*.523599),7.)*v*v;
    float flicker=.916+.094*sin(d*.132+wetTime*1.482);
    float hue=interior*(.68+stroke*.61)*flicker;
    float windowpane=(.213+.789*bright+.743*lightwell);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.713,.896,1.064),interior);
    diffuseColor.rgb+=hue*(vec3(.196,.109,.035)*thin+vec3(.154,.171,.117)*windowpane);
    wet+=interior*.068;
   }
   if(d>6422.&&d<6901.&&survey.z>.001){
    float spring=d<6530.?6456.5:d<6733.?6616.:6849.5;
    float x0=d<6530.?4.67:d<6733.?5.24:-4.593;
    vec2 point=vec2(10.45*across-x0,(d-spring)*(d<6530.||d>6733.?.72:.393));
    float l=length(point)+1.174*flake+.281*dry;
    float lace=pow(.5+.5*cos(5.781*l-7.992*wetTime+stroke*.756),5.);
    float wave=.25+.27*cos(13.744*l-8.161*wetTime)+.34*sin(11.29*point.x+11.*stroke);
    float bed=smoothstep(.182,.831,survey.z+stroke*.36-.11);
    float flow=smoothstep(.227,.53,survey.z+.579*stroke-.144);
    float fresh=(1.-smoothstep(.476,5.839,l))*flow;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.323,.557,.661),bed);
    diffuseColor.rgb+=vec3(.057,.163,.191)*bed*(.76+wave*.413);
    diffuseColor.rgb+=vec3(.258,.491,.627)*fresh*(.711*lace+.231*wave+.197);
    wet+=.493*bed+.142*wave*flow;
   }
   ${id===0&&timber?breakingWater:''}
  #elif ${id}==1
   ${id===1?lampWash:''}
  #elif ${id}==2
   // Persistent windward drifts run across flagstone edges, with a finer,
   // more steeply angled comb where the sand has been swept by wheels.
   float wind=sin(d*.203+.92)+.53*sin(d*.478+1.62*across);
   float ridge=side+.053*wind+.146*across*sin(d*.038)+.079*paper;
   float loose=smoothstep(.819-.296*m,.919-.105*m,ridge-.049*dry);
   float grain=.5+.5*cos(9.1*d+across*43.+1.9*wind+.76*flake);
   vec3 tint=vec3(.923,.531,.217)*(.822+.322*stroke+.093*grain*overhead);
   diffuseColor.rgb=mix(diffuseColor.rgb,tint,loose*(.583+.338*m));
   diffuseColor.rgb*=1.+overhead*m*.048*(grain-.49);
   ${id===2?mica.replace('LYRE_WOOD',timber?'1':'0'):''}
  #elif ${id}==3
   ${id===3?oldWall:''}
   ${id===3&&shimmer?winterFilm+imprint:''}
   float spark=.82+.093*sin(wetTime*8.963+pRoad.x*.131)+.07*cos(wetTime*6.2+pRoad.z*.23);
   float flame=roadLight.y*spark*(.627+.516*paper+.233*dry);
   float wick=roadLight.x*(.61+.52*flake+.426*stroke);
   diffuseColor.rgb+=vec3(.202,.063,.014)*(wick*.97+flame*1.176)*(1.17-.379*powder);
   diffuseColor.rgb*=1.+vec3(.173,.044,.006)*(wick*.81+flame);
   diffuseColor.rgb+=vec3(.197,.092,.017)*wick*glare*.341;
   if(d>3250.&&d<3747.){
    float nth=d<3394.?1.:d<3549.?2.:3.;
    float dst=(nth<1.5?3387.:nth<2.5?3542.:3697.)-d;
    float op=smoothstep(33.,54.,dst)*(1.-smoothstep(103.,128.,dst));
    float ptr=abs(tongue.x-nth)<.4?tongue.y:0.;
    float after=abs(tongue.z-nth)<.4?exp(-abs(tongue.w-0.12)*3.74):0.;
    float warm=.5+.5*cos(dst*.353+across*.217);
    float glow=op*(.192+.267*warm+.431*ptr)*pow(v,2.4);
    float pool=exp(-abs(dst-5.)*.059);
    float flash=pool*(.14+.87*after)*(.21+max(0.,across*(nth==2.?1.:-1.)));
    diffuseColor.rgb+=vec3(.709,.173,.024)*(glow+flash)*spark*(.42+.833*stroke);
   }
  #elif ${id}==4
   float pool=smoothstep(.379,.737,stroke*.427+m*.573+.081*v-.036*dry);
   float rill=sin(pRoad.x*11.4+pRoad.z*13.+wetTime*3.31+dry*2.)*.5+.5;
   wet+=pool*(.331+.072*rill);
   diffuseColor.rgb*=1.-pool*.364;
   diffuseColor.rgb+=vec3(.027,.041,.045)*pool*rill*overhead;
  #elif ${id}==5
   float pigment=smoothstep(.741,.942,side+.063*sin(d*.173));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.369,.133,.039)*(.6+stroke),pigment*m*.67);
   float varnish=survey.z*(.33+.76*smoothstep(.161,.767,stroke+.143*paper));
   wet+=.462*varnish;
   diffuseColor.rgb*=1.-varnish*.516;
   diffuseColor.rgb+=varnish*vec3(.128,.171,.151)*dry*overhead;
  #elif ${id}==6 || ${id}==9
   #if ${id}==6
   if(m<0.){
    // Weathered bamboo tied over a plank bed. Suppress repeating
    // highlights once adjacent culms project to less than one pixel.
    float stave=3.197*d+.109*flake+.051*sin(across*7.9+.1*d);
    float ring=abs(fract(stave)-.5);
    float stripe=smoothstep(.299,.492,ring);
    float sideTie=abs(v-.718)+.006*paper;
    float fineFibre=1.-smoothstep(.079,.549,fwidth(stave));
    float knot=(1.-smoothstep(.002,.021,abs(fract(4.624*across+floor(stave)*.157)-.5)))*fineFibre;
    float bind=1.-smoothstep(.024,.047,sideTie);
    float bamboo=.713+.273*paper+.241*stroke+.08*cos(1.292*stave)*fineFibre+.106*flake;
    bamboo*=1.-(.516*stripe-.162*cos(ring*5.7))*fineFibre-.341*knot;
    vec3 cane=mix(vec3(.211,.133,.055),vec3(.351,.327,.151),.631*paper+.292*dry)*bamboo;
    cane*=1.-.137*v;
    cane=mix(cane,vec3(.102,.056,.027)*(.81+(.5+.417*cos(stave*11.137+14.*across))*fineFibre),bind);
    diffuseColor.rgb=mix(diffuseColor.rgb,cane,-m*.853);
   }
   if(d>9260.&&d<9595.){
    vec2 span=vec2(d-9351.,d-9519.);
    vec2 sideFall=vec2(1.+across,1.-across);
    vec2 a=abs(.0147*span+.076*sin(.16*d)+.044*(dry-.5));
    vec2 fall=1.-smoothstep(vec2(.113),vec2(1.),a);
    fall*=.271+.741*(1.-smoothstep(vec2(.091),vec2(1.718),sideFall));
    float sheen=.41*dry+.312*flake+.573*stroke;
    float ripple=pow(.5+.5*cos(d*1.819+.87*sin(d*1.223)+2.879*across+.516*dry),1.881);
    vec2 light=fall*(.257+.674*sheen+.221*ripple);
    vec2 spark=vec2(firstCarp,secondCarp);
    diffuseColor.rgb+=light.x*vec3(.387,.094,.017)*(.164+.83*spark.x);
    diffuseColor.rgb+=light.y*vec3(.024,.209,.211)*(.17+.88*spark.y);
   }
   if(d>8348.&&d<9351.){
    float open=smoothstep(8656.,8716.,d)*(1.-smoothstep(8815.,8898.,d));
    float lane=smoothstep(8376.,8457.,d)*(1.-smoothstep(9043.,9133.,d));
    float valley=lane*(1.-open*smoothstep(-.644,.315,across));
    // Project moving blades from the same brush used in the crown.
    // The broad shade stays put when a player stops beside the grove.
    vec2 wind=.013*vec2(sin(.131*d+wetTime*1.739),cos(.083*d+wetTime*1.19));
    vec2 a=vec2(.883-.973*across,d*.063-.469*across)+wind;
    vec2 b=vec2(.969+.804*across,d*.118+.137*across)+.39*wind.yx;
    float leaves=texture2D(groveShade,1.-abs(2.*fract(.5*a)-1.)).a;
    float tips=texture2D(groveShade,1.-abs(2.*fract(.5*b)-1.)).a;
    float gate=.37+.63*smoothstep(.237,.725,.469*paper+.373*dry+.218*flake);
    float brash=leaves*smoothstep(-.681,.864,across)+tips*smoothstep(-.531,.96,-across);
    float light=valley*(.677+.226*cos(.068*d+2.46*across)+.14*sin(.398*d-across));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.602,.832,.736),light);
    diffuseColor.rgb*=1.-valley*gate*brash*.682;
    diffuseColor.rgb+=vec3(.019,.062,.027)*side*side*light*(1.-brash*.8);
    wet+=.055*light;
   }
   float vapour=survey.z*(.44+1.22*smoothstep(.188,.661,stroke));
   wet+=.483*vapour;
   diffuseColor.rgb*=1.-.453*vapour;
   diffuseColor.rgb+=vec3(.094,.147,.16)*dry*vapour;
   float steps=smoothstep(1.,2.,m);
   m=clamp(m,0.,.889);
   if(steps>0.){
    // Hand-laid slabs. Half-width pairs for drainage alternate with
    // headers. Fine chamfers disappear below one pixel in the distance.
    float flow=d*.832+.023*(dry-.39)+.025*sin(d*1.49);
    float row=floor(flow);
    float count=4.+step(.5,fract(.62*row));
    float offset=fract(sin(row*52.619)*71.273);
    float width=vMapUv.x*count+.739*offset+.033*flake+.014*paper;
    float lintel=fract(sin(128.724*row+floor(width)*5.8)*814.);
    vec2 rimUV=(.5-abs(fract(vec2(width,flow))-.5))*vec2(2.141,1.17);
    float bevel=min(rimUV.x,rimUV.y);
    float filterWidth=max(.009,.51*(fwidth(width)+fwidth(flow)));
    float mortar=1.-smoothstep(.006,.033+filterWidth,bevel);
    float shine=smoothstep(.01,.045,bevel)*(1.-smoothstep(.056,.107+filterWidth,bevel));
    float grit=texture2D(roadMarks,vec2(width,flow)*.397+stroke*.081).r;
    float worn=smoothstep(.032,.165,abs(abs(across)-.199+.016*paper));
    vec3 grey=mix(vec3(.116,.149,.156),vec3(.287,.327,.316),lintel*.364+.526*grit+.189*flake);
    grey*=.833+.318*dry+.197*paper+.076*polished+.21*(1.-worn);
    grey*=1.+(.153*shine-.721*mortar)*(1.-smoothstep(.04,.264,filterWidth));
    grey=mix(grey,grey*vec3(.412,.731,.286),smoothstep(.415,.822,paper+grit*.441)*v*v);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(grey,diffuseColor.rgb*vec3(.722,.931,1.),.158),steps);
    wet+=.087*steps*(.306+.694*(1.-worn));
   }
   #endif
   diffuseColor.rgb*=mix(vec3(1.),vec3(.638,.795,.481),smoothstep(.694,1.039,side)*(m+.084));
   diffuseColor.rgb+=vec3(.127,.109,.055)*smoothstep(.56,.83,stroke)*(.166+rim);
  #elif ${id}==7
   ${id===7?graniteDust:""}
  #elif ${id}==8
   float caustic=smoothstep(-.1,6.,-pRoad.y);
   float curl=sin(d*.85+wetTime*.79+flake*3.18)+cos(across*17.+wetTime*.528+paper*2.66);
   diffuseColor.rgb+=vec3(.042,.162,.153)*caustic*pow(max(0.,.491*curl),3.);
   wet+=.276*survey.z;
  #elif ${id}==11
   ${id===11?springFilm:''}
  #elif ${id}==10
   ${id===10?firedClay:''}
  #endif
  diffuseColor.rgb=mix(diffuseColor.rgb,film,clamp(w*(.588+.76*paper+.64*glare)*wet,.0,.544));
  diffuseColor.rgb+=film*glare*w*w*ripple*.237;
  ${id===4&&shimmer?scaleLace:''}
  ${puddle?rainFilm:''}
  ${id===4&&shimmer?sheetInk+fishWater:''}
  ${shimmer?reflectDye:''}
  `)
  if(id===11)sh.fragmentShader=springHeader+sh.fragmentShader
  if(id===10)sh.fragmentShader='uniform vec4 ferryInk;\n'+sh.fragmentShader
  if(id===1)sh.fragmentShader='uniform float canalTime;\n'+sh.fragmentShader
  if(id===4&&shimmer)sh.fragmentShader=screenInputs+sh.fragmentShader
  if(id===3&&shimmer)sh.fragmentShader='uniform vec4 nock,tongue,footfall;uniform sampler2D snowChart;\n'+lakeCrackle+wetHeader+sh.fragmentShader
  if(id===0&&shimmer)sh.fragmentShader=wetHeader+sh.fragmentShader
  if(id===0&&timber)sh.fragmentShader='uniform float tideTime;\n'+sh.fragmentShader
  if(shimmer)sh.fragmentShader='uniform int inkCount;uniform vec4 inkPlace[6];uniform vec4 inkTone[6];\n'+sh.fragmentShader
  if(shade){
   sh.uniforms.groveShade={value:shade.map}
   sh.uniforms.firstCarp=shade.lamps[0]
   sh.uniforms.secondCarp=shade.lamps[1]
   sh.fragmentShader='uniform float firstCarp, secondCarp;uniform sampler2D groveShade;\n'+sh.fragmentShader
  }
  if(puddle){
   Object.assign(sh.uniforms,puddle.uniforms)
   sh.fragmentShader='uniform sampler2D rainWindow;uniform mat4 rainEye;uniform vec3 rainSource;uniform float rainVisible;\n'+sh.fragmentShader
  }
  if(id===3||id===1||id===10){
   sh.vertexShader='attribute vec2 ember;varying vec2 roadLight;\n'+sh.vertexShader.replace('survey=dye;','survey=dye;roadLight=ember;')
   sh.fragmentShader='varying vec2 roadLight;\n'+sh.fragmentShader
  }
 }
 mat.customProgramCacheKey=()=>('sheen'+id+(timber?'tree':'stone'))
 return wash
}
