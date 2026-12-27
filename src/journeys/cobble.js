// 岷江岸石。扁平断面、两道厚薄不同的水痕和细碎的云母层一起转动。
// 竹笼外侧单独有立体竹篾，下层用河滩捡的小圆石填满。
import {PI,TAU} from '../util.js'
import {rng,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from '../world/toolkit.js'
const {sin,cos,abs,pow,max,min}=Math
export const pebble=18,cane=19,weave=20,writing=21,fly=22,thatch=23,grain=24
export const coal='#252f2f',tea='#644528',ochre='#b48b4e',reed='#d8b675',leaf='#527646',moss='#7b9654',jade='#22766e',aqua='#5aac99',rice='#f5e9bd',saffron='#f8bc48',red='#c4452b'
export const pair=[-1,1],stone=['#758177','#7d8383','#766951','#909887','#9b9679','#a49e83','#758575','#52696b']
export function riverInk(m,clock){
 const prior=m.onBeforeCompile
 m.onBeforeCompile=(sh,renderer)=>{
  prior.call(m,sh,renderer)
  sh.uniforms.riverClock=clock
  sh.vertexShader='uniform float riverClock;varying vec3 riverSite;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;riverSite=position;
   #ifdef USE_INSTANCING
    if(tileCode.z>25.5&&tileCode.z<29.5){
      vec3 origin=instanceMatrix[3].xyz;
      float root=clamp(position.y*.098,.0,1.);
      float wind=riverClock*1.47+origin.x*.063-origin.z*.148+.191*position.y;
      float bend=.15*sin(wind)+.068*cos(2.1*wind+.14*origin.x);
      float travel=tileCode.z>26.5?clamp(position.y,.0,1.)*.641:root*root;
      transformed.x+=travel*bend;
      transformed.z+=travel*.084*cos(wind*1.147);
    }
    if(tileCode.z>29.5&&tileCode.z<31.5){
     float crown=smoothstep(.038,13.127,position.y);
     vec3 o=instanceMatrix[3].xyz;
     float gust=.043*o.x-.026*o.z+position.x*.36+position.y*.194+riverClock*1.38;
     transformed.x+=crown*(.422*sin(gust)+.077*sin(gust*2.417));
     transformed.z+=crown*.214*cos(gust-.273*position.z);
     transformed.y-=.127*crown*sin(gust+.264*position.z);
    }
    if(abs(tileCode.z-22.)<.48){
     float edge=smoothstep(0.,1.,tileCode.y);
     float rhythm=riverClock*2.854+dot(instanceMatrix[3].xz,vec2(.173,.047));
     float flutter=sin(tileCode.y*5.712-rhythm)+.31*sin(tileCode.y*14.314-1.311*rhythm);
     transformed.x+=edge*(.38*flutter+.241*sin(rhythm-.83));
     transformed.y+=edge*.095*sin(.62*rhythm+tileCode.x*9.);
     transformed.z+=edge*.25*cos(tileCode.x+rhythm*.85);
    }
   #endif
  `)
  sh.fragmentShader='varying vec3 riverSite;uniform float riverClock;\n'+sh.fragmentShader.replace('if(slot>.5){',`
    if(slot==18.){
      vec3 p=siteXYZ;
      vec3 g=riverSite;
      vec3 dir=normalize(cross(dFdx(p),dFdy(p)));
      vec2 h=vec2(p.x+.421*p.z-.15*p.y,.904*p.y+.197*p.x-.207*p.z);
      vec2 vt=vec2(p.z-.71*p.x+p.y*.281,p.y-.107*p.z+.17*p.x);
      vec3 wash=texture2D(map,h*vec2(.173,.523)).rgb;
      vec3 pen=texture2D(map,vt*vec2(.542,1.146)+wash.r*.271).rgb;
      float a=(vt.y*12.835+wash.r*5.+pen.g*1.746);
      float pale=pow(.5+.5*cos(a),12.)*(1.-smoothstep(.05,.517,length(fwidth(vt))));
      float top=smoothstep(.36,.952,abs(dir.y));
      float light=smoothstep(-2.02,-.626,siteXYZ.y+.487*(pen.r-.5));
      diffuseColor.rgb*=.573+wash*.603+pen*.385+.14*top;
      diffuseColor.rgb+=vec3(.203,.191,.158)*pale*(.18+.72*pen.r);
      float crust=smoothstep(.574,.836,top*(.31+.65*pen.r)+.33*wash.b);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.75,.98,.457)+vec3(.045,.08,.011),crust);
      diffuseColor.rgb*=mix(vec3(.359,.594,.647),vec3(1.),light);
    }else if(slot==19.){
      float rib=.5+.5*sin(vTile.x*50.266+1.56*tones.g);
      float knot=abs(fract(vTile.y*4.721+.014*tones.g)-.491);
      float close=1.-smoothstep(31.,71.,length(cameraPosition-siteXYZ));
      diffuseColor.rgb*=.837+.315*tones.r+close*(.12*(rib-.412)-.29*(1.-smoothstep(.01,.023,knot))+.234*(1.-smoothstep(.017,.055,abs(knot-.046))));
    }else if(slot==20.){
      vec2 cut=vec2(vTile.x*1.63,vTile.y);
      vec2 cell=fract(cut),n=floor(cut);
      float pick=fract(.5*(n.x+n.y));
      vec2 edge=abs(cell-.5);
      float lip=mix(edge.y,edge.x,pick*2.);
      float lit=mix(cell.y,cell.x,pick*2.);
      float height=(.62+.617*lit-.12*lit*lit)*(1.-.857*smoothstep(.421,.495,lip));
      diffuseColor.rgb*=mix(.946,height,1.-smoothstep(.21,.567,max(fwidth(cut.x),fwidth(cut.y))));
    }else if(slot==21.||slot==22.){
      diffuseColor.rgb*=.847+.261*tones.b+.074*cos(28.31*vTile.x);
    }else if(slot==23.){
      vec2 str=riverSite.xz*vec2(.038,.117);
      float stalk=texture2D(map,str*vec2(27.3,1.)).r;
      diffuseColor.rgb*=.68+.369*stalk+.273*tones.g;
    }else if(slot==24.){
      float brush=texture2D(map,vec2(siteXYZ.x-.461*siteXYZ.z,.271*siteXYZ.y+.051*siteXYZ.z)*.133).g;
      diffuseColor.rgb*=.766+.672*brush;
    }else if(slot==25.){
      vec3 p=siteXYZ;
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));
      float y=p.y+.16*p.z-.257*p.x;
      vec2 stone=vec2((p.x-.613*p.z+.173*p.y)*.077,y*.102);
      vec2 water=vec2((p.z+.831*p.x)*.14+.275*tones.r,p.y*.047);
      vec3 umber=texture2D(map,stone*vec2(.436,1.28)+.164*tones.r).rgb;
      vec3 fleck=texture2D(map,water*vec2(.921,.498)+.044*umber.r).rgb;
      float layer=.5+.5*cos(.95*y+2.1*umber.r+.59*fleck.g);
      float top=smoothstep(.26,.918,abs(n.y));
      float moss=smoothstep(.51,.914,.369*top+.429*umber.r+.34*fleck.r);
      float pale=pow(.5+.5*cos(13.31*y+7.74*fleck.r+2.611*umber.b),5.)*(1.-smoothstep(.289,1.203,fwidth(y)));
      float edge=1.-smoothstep(.019,.22,abs(fract(vTile.y+.014*tones.g+.05*fleck.r)-.037));
      vec3 tint=diffuseColor.rgb*(.491+.753*umber+.374*fleck+.214*layer);
      tint+=vec3(.136,.13,.104)*pale+.012*edge*top;
      vec3 lichen=tint*vec3(.943,1.069,.681)+vec3(.037,.061,.011);
      vec2 vein=vec2(.544*p.x-.277*p.z+.017*p.y,p.y*.361+.081*p.x-.093*p.z);
      float inkStrip=texture2D(map,vein*vec2(.475,1.)+vec2(.737,.152)*umber.r).b;
      float dark=smoothstep(.527,.793,.478*inkStrip+.37*umber.g+.22*tones.g);
      float pen=.5+.5*cos(4.173*vein.x-.378*p.y+.976*fleck.y+1.331*inkStrip);
      float bristle=pow(pen,8.)*smoothstep(.351,.779,inkStrip)*(1.-smoothstep(79.,161.,length(siteXYZ-cameraPosition)));
      vec3 scratch=vec3(.016,.021,.014)*smoothstep(.439,.553,layer)+vec3(.131,.12,.113)*bristle;
      tint*=.86+.314*inkStrip-.31*dark;
      lichen*=.94+.207*inkStrip-.209*dark;
      diffuseColor.rgb=(mix(tint,lichen,moss)+scratch)*(.816+.157*top+.21*tones.g);
    }else if(slot==26.||slot==27.||slot==28.||slot==29.){
      float fleck=texture2D(map,vec2(siteXYZ.x-.461*siteXYZ.z,.391*siteXYZ.y+.361*siteXYZ.z)*.181).r;
      diffuseColor.rgb*=.712+.224*tones.g+.533*fleck;
      if(slot==28.)diffuseColor.rgb+=vec3(.221,.156,.024)*fleck;
      if(slot==29.)diffuseColor.rgb+=vec3(.03,.018,.011)*smoothstep(.8,.985,vTile.y);
    }else if(slot==30.){
      float wash=.51+.494*cos(vTile.x*3.14159+tones.g*1.241);
      diffuseColor.rgb*=.718+.51*wash+.276*tones.g;
    }else if(slot==31.){
      float spine=1.-smoothstep(.009,.073,abs(vTile.x-.489));
      float thin=1.-smoothstep(.033,.218,fwidth(vTile.x));
      diffuseColor.rgb*=.718+.36*tones.g+.242*vTile.y+.23*spine*thin;
      diffuseColor.rgb+=vec3(.037,.045,.012)*vTile.y;
    }else if(slot>.5){`)
 }
 m.customProgramCacheKey=()=>'mending-dykes'
 return m
}
// 同一块岸石的不同剖面共享棱线，近水的一面更暗。顶面用一圈小三角形封口。
export function boulder(b,R,colour,hue=1,base=[0,0,0],size=[1,1,1],n=12,rough=false,layer=pebble){
 const [x,y,z]=base,[W,H,D]=size
 const twist=R()*.48-.24,fall=R()*.21-.105
 const shape=Array.from({length:n},(_,i)=>[i*TAU/n+(R()-.5)*.13,1+(R()-.5)*(rough?.36:.212),R(),R()])
 let prev=null
 const strata=rough?[[-.13,.71],[.071,.881],[.27,1],[.573,.912],[.699,.891],[.749,.827],[.883,.81],[.97,.416],[1,0]]:[[-.13,.646],[.134,.876],[.495,1],[.798,.852],[.971,.589],[1,0]]
 for(let k=0;k<strata.length;k++){
  let [v,m]=strata[k]
  const strip=shape.map(([a,r,w,u],j)=>{
   const width=m*r*(1+.061*sin(a*2+v*1.374)),angle=a+twist*v
   const d=cos(angle)*width,e=sin(angle)*width
   let hei=v+(v>.04?m*((w-.5)*(rough?.14:.088)+d*fall):0)
   return [x+(d+twist*v*.69)*W,y+H*hei,z+(e+v*.073)*D]
  })
  if(prev)for(let j=0;j<n;j++){
   const i=(j+1)%n
   const tint=hue*(.711+v*.28+.064*shape[j][3]+.054*cos(shape[i][0]*2+v*.8))
   b.quad(prev[j],strip[j],strip[i],prev[i],colour,tint,layer)
  }
  prev=strip
 }
}

// 平卧的装石长竹笼。三道箍穿过经篾，翼侧可以直视笼内石料。
export function wicker(b,n=17){
 const R=rng(n+301)
 const tan='#93734a',husk='#d7ad69',light='#f1ce84'
 const p=(v,a,r=.79)=>{
  let s=r*(.941+.066*cos(v*PI)+.024*sin(3*a-.42))
  return [v*2.854,.775+s*cos(a),s*sin(a)]
 }
 for(let k=0;k<11;k++){
  let c=stone[(R()*stone.length)|0]
  jewel(b,(k/10-.5)*4.984,.748+(R()-.5)*.072,(R()-.5)*.041,.521,.688,.713,c,8,5,pebble)
 }
 for(let i=0;i<14;i++)for(let j=0;j<6;j++){
  let a=TAU*i/14
  let x=j/3-1,y=x+1/3
  b.quad(p(x,a-.036),p(y,a-.038),p(y,a+.034),p(x,a+.036),i%3?tan:husk,1.03,cane)
 }
 for(let [v,w] of [[-.989,.034],[-.682,.018],[-.331,.027],[0,.024],[.331,.032],[.682,.022],[.989,.038]]){
  for(let i=0;i<18;i++){
   const A=TAU*i/18,B=TAU*(i+1)/18
   b.quad(p(v-w,A,.825),p(v-w,B,.825),p(v+w,B,.825),p(v+w,A,.825),husk,.912+.113*cos(A),cane)
   b.detail=true
   b.quad(p(v-.02,A,.831),p(v-.02,B,.831),p(v-.012,B,.831),p(v-.012,A,.831),tea,.974)
   b.detail=false
  }
 }
 b.detail=true
 for(let k of pair){
  for(let i=0;i<11;i++){
   const a0=i*TAU/11+.07*k
   for(let j=0;j<18;j++){
    const q=(e,v)=>p(e/9-1,a0+k*e*.267+v,.801+.013*sin(e*5))
    b.quad(q(j,0),q(j+1,0),q(j+1,.049),q(j,.049),k>0?light:husk,.782+.194*cos(a0+k*j*.267))
   }
  }
  for(let i=1;i<7;i++){
   let d=i*PI/7
   beam(b,p(k,d,.728),p(k,-d,.728),.031,ochre,.034,5)
   beam(b,p(k*1.002,d+PI*.5,.703),p(k*1.002,-d+PI*.5,.703),.03,husk,.036,5)
  }
 }
 b.detail=false
}
export function leveeModels(make){
 make('mj_pad',b=>{
  b.clad(skin.wall,0,-1,0,1,.94,1,'#7d7a69',.876)
  b.clad(skin.rock,0,-.061,0,1.016,.061,1.021,'#8f8e79')
 })
 for(let i=0;i<7;i++)make('mj_scree'+i,b=>{
  const R=rng(i*103+621)
  boulder(b,R,stone[i],.948+R()*.17,[0,-.04,0],[1,1,.91+R()*.193],i>2?14:11,i>2)
 })
 make('mj_net',b=>wicker(b))
 make('mj_bar',b=>{
  const R=rng(9187)
  for(let j=0;j<37;j++){
   let t=TAU*j*.381966,q=Math.sqrt(j/37)
   let r=.193+R()*.394
   let x=q*4.571*cos(t),z=q*1.957*sin(t)
   let h=.44*(1-q*q)
   let c=stone[(R()*stone.length)|0]
   if(j>20)b.detail=true
   boulder(b,R,c,.931+R()*.126,[x,.34*h-.104,z],[1.26*r,.78*r,r],7)
  }
  b.detail=false
 })
}

