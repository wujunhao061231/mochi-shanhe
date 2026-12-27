import * as T from 'three'
import {TAU,PI,basic,texture,imgs} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
const {sin,cos,max,min,abs,pow}=Math
const tilt=[.125,-.26,-.188,.092,.06,.413,-.474,.156]
const north=[0,0,0,0,.021,.021,.021,.021]
// A ridge is a group of differently folded descending shoulders. Its
// summit remains the anchor of the original pine or mountain temple.
export function hill(b,type){
 const R=rng(12177+type*1019)
 const low=type===3,high=type===1||type===5,crest=tilt[type],zc=north[type]
 b.anchors=[]
 const seed=TAU*R()
 let fold=0
 function range(X,Z,Y,w,d,rise,turn,lean,bend,n,tiers,main){
  const spin=seed+fold*2.166,fibre=R(),small=w<.33
  const x0=X+lean,y0=Z+bend
  const picks=[]
  const surfaces=[]
  for(let i=0;i<n;i++){
   const a=i*TAU/n+spin
   const u=.623*sin(2*a+seed)+.36*sin(a*5)+.192*sin(9*a+.7)+.132*sin(a*15)+.088*R()
   const recess=i%7===2?.19:0
   picks.push([u,.517*R()-.247,.895+u*.091-recess])
  }
  for(let j=0;j<tiers.length;j++){
   const v=tiers[j],f=clamp(v)
   let base=main?.911-.349*f-.226*f*f:.963-.268*f-.183*f*f
   if(main){
    if(low)base+=.286*pow(1-f,1.331)
    if(type===0)base-=.181*sin(f*PI)
    if(type===1)base-=.328*smooth(f,.051,.691)
    if(type===2)base+=.092*smooth(f,.276,.67)
    if(type===3)base-=.139*sin(f*2.77)
    if(type===4)base-=.251*sin(f*PI)
    if(type===5)base-=.19*f
    if(type===6)base-=.176*sin(f*2.78)
    if(type===7)base-=.12*f
   }
   const shoulder=smooth(f,.751,.979)
   base=max(base,main?.153:.137)*(1-shoulder*.522)
   if(f>.984)base*=1-.6*smooth(f,.984,1)
   let row=[]
   for(let i=0;i<n;i++){
    const [u,q,taper]=picks[i],t=i/n,a=TAU*t,phase=spin+a
    const angle=a+.198*sin(f*3+spin)*sin(PI*f)+turn
    const strata=.52*sin(phase*3+f*8.7)+.307*cos(phase*6+f*26)+.134*sin(phase*5+f*48)
    const flank=.093*sin(f*PI*4.56+spin)+.081*cos(f*PI*6.71+.51*spin)
    let r=base*(taper+.157*strata+.142*q+flank*sin(PI*f)+.041*(R()-.5))
    if(j===0)r*=1.089
    const lip=sin(f*PI)**.708
    const y=v+lip*(.048*u+.027*q+.024*cos(phase*3+2.45*f)+.009*(R()-.5))
    const sx=(lean*f+.087*sin(f*5.139)*sin(f*PI)*w)
    const sz=(bend*f+.131*sin(f*3.511+spin)*sin(f*PI)*d)
    row.push([X+sx+w*r*cos(angle),Y+rise*y,Z+sz+d*r*sin(angle)])
   }
   surfaces.push(row)
  }
  // Plant on outcrops and ridge crests, not in the vertical grooves.
  if(main){
   for(let j=0;j<8;j++){
    let i=(j*3+type)%n,l=surfaces.length-(j%3===0?3:j%3===1?5:8)
    b.anchors.push(surfaces[l][i])
   }
  }else{
   const j=Math.round((TAU+Math.atan2(Z,X)-turn)*n/TAU)%n
   b.anchors.push(surfaces[tiers.length-2][j],surfaces[tiers.length-4][(j+1)%n],surfaces[tiers.length-1][0])
  }
  let uv0=(spin*.257)%1,repeat=main?2:1
  for(let i=0;i<n;i++){
   let k=(i+1)%n,u=uv0+repeat*i/n,s=uv0+repeat*(i+1)/n
   let tone=.931+picks[i][0]*.143+picks[i][1]*.213
   for(let j=1;j<tiers.length;j++){
    const a=surfaces[j-1],z=surfaces[j]
    let v=tiers[j-1],h=tiers[j]
    let ink=.881+.119*sin(4*h+spin)+.134*picks[i][0]+(i%7===2?-.162:0)
    let tint=.894+.087*R()+.153*smooth(h,.084,.82)
    b.quad(a[i],a[k],z[k],z[i],'#fbfdfe',tone*ink*tint,32+fibre,[u,v,s,v,s,h,u,h])
   }
   const top=surfaces.at(-1),pole=[x0,Y+rise,y0]
   b.quad(top[i],top[k],pole,pole,'#76682e',.928,33,[u,.97,s,.97,s,1,u,1])
  }
  fold++
 }
 const levels=low?[-.1,.04,.188,.272,.416,.539,.739,.808,.911,.954,.983,1]:
 [-.112,.026,.092,.178,.24,.341,.477,.551,.583,.66,.751,.782,.852,.917,.946,.979,1]
 range(0,0,0,1,1,1,.116*type,crest,zc,low?22:34,levels,true)
 let n=low?5:high?6:7
 for(let j=0;j<n;j++){
  const angle=TAU*(j+R()*.584)/n+seed
  let r=j%3===0?.433:.612+R()*.144
  let h=j%3===0?.622+.231*R():j%3===1?.329+.222*R():.147+.137*R()
  let x=r*cos(angle)+.161*crest,z=r*sin(angle),w=.218+R()*.191
  let tilt=-x*(.106+R()*.446)+crest*.314
  let bend=-z*(.146+R()*.29)
  range(x,z,-.061,w,w*(.716+R()*.47),h+.061,angle,tilt,bend,low?8:12,
    [-.114,.17,.388,.531,.668,.814,.913,.981,1],false)
 }
}
export function blueHills(rock){
 const paper=texture(imgs.hillside,true,4)
 const m=basic('#fff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.rice={value:rock}
  sh.vertexShader='attribute vec3 tileCode;varying vec3 foldUV;varying vec2 relief;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=dot(instanceMatrix[3].xz,vec2(.209,.223));
    foldUV=tileCode;
    foldUV.x+=.743*sin(phase);
    float size=length(instanceMatrix[1].xyz);
    relief.x=size;
    relief.y=position.y;
  `)
  sh.fragmentShader='varying vec3 foldUV;varying vec2 relief;uniform sampler2D rice;\n'+sh.fragmentShader
   .replace('#include <map_fragment>','')
   .replace('#include <color_fragment>',`
    vec3 p=siteXYZ;
    vec3 n=normalize(cross(dFdx(p),dFdy(p)));
    vec3 eye=normalize(cameraPosition-p);
    float d=distance(cameraPosition,p);
    float steep=1.-abs(n.y);
    float pen=dot(n,vec3(-.359,.47,.545));
    vec2 planar=vec2(p.x+.631*p.z-.23*p.y,p.y+.122*p.z);
    float gain=texture2D(rice,p.xz*.091+vec2(.013,.065)*p.y).r;
    float coarse=texture2D(rice,planar*vec2(.063,.019)).r;
    float scratch=texture2D(rice,planar*vec2(.243,.061)+.061*coarse).r;
    float fibres=texture2D(rice,p.zy*vec2(.767,.196)+vec2(.23,.08)*scratch).r;
    float leaf=clamp(foldUV.z-32.,0.,1.);
    float v=.864*foldUV.y+.106*relief.y;
    v*=mix(.778,1.016,smoothstep(4.,30.,relief.x));
    float h=clamp(v+.034*gain+.051*(coarse-.534)+.056*sin(foldUV.x*7.262+leaf),.022,.986);
    vec2 uv=vec2(foldUV.x+.011*sin(h*13.7+leaf)+.016*(coarse-.531),h);
    vec3 stone=texture2D(map,uv).rgb;
    vec3 vein=texture2D(map,vec2(.17*planar.x+.673*leaf+.028*scratch,clamp(h+.036*gain,.021,.983))).rgb;
    float fold=clamp(coarse*.747+scratch*.461,0.,1.);
    float split=(1.-smoothstep(.031,.273,coarse+.085*fibres))*(.621+.339*steep);
    vec3 base=mix(stone,vein,.251);
    base*=.861+fold*.297+.117*pen;
    base*=.834+.214*scratch+.119*fibres;
    float river=1.-smoothstep(.042,.259,h);
    float crown=smoothstep(.744,.971,h);
    float shrubs=smoothstep(.578,.938,abs(n.y)+.14*gain-.048);
    base=mix(base,vec3(.071,.162,.122),(.317+.472*gain)*shrubs*(.954-river*.69));
    base=mix(base,vec3(.216,.259,.122),.177*(1.-smoothstep(.381,.53,h))*gain);
    float rim=1.-smoothstep(.038,.344,abs(dot(n,eye)));
    float crack=1.-smoothstep(.126,.38,scratch+.118*fibres);
    float w=.676-.283*smoothstep(27.,96.,d);
    vec3 silk=vec3(.017,.068,.084);
    base=mix(base,silk,.436*split+.218*crack+.313*rim*rim);
    base+=vec3(.127,.101,.066)*smoothstep(.681,.844,gain)*scratch;
    base*=.42+.58*vColor;
    base*=vec3(.922,.981,1.031);
    base=mix(base,vec3(.083,.281,.196),.173*(1.-crown)*fold);
    float mist=.101*river+.142*smoothstep(35.,181.,d);
    base=mix(base,vec3(.618,.712,.599),mist);
    diffuseColor.rgb=base;
   `)
 }
 m.customProgramCacheKey=()=>'qianceng'
 return m
}
