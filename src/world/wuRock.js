import * as T from 'three'
import {rng,mix,smooth,clamp} from '../data.js'
import {TAU,basic} from '../util.js'
const {sin,cos,abs,min,max,pow}=Math
// A profile of jointed sandstone. Vertical flutes run down several
// beds before disappearing at a fault. Broken shoes widen at the foot.
// The supported point at the centre of the cap stays at (0,1,0).
export function wuRocks(make,id){
 if(id!==7)return
 for(let k=0;k<=6;k++)make('wuling'+k,b=>{
  const R=rng(74928+8391*k)
  const count=k<4?28:k<6?22:14
  const base=R()*1.131,dip=.026+.034*R()
  const rim=[]
  const shape=(p,n)=>Math.sign(p)*pow(abs(p),n)
  let splay=[.648,.599,.773,.541,.84,.703,.839][k]
  for(let i=0;i<count;i++){
   let a=base+TAU*(i+.327*(R()-.5))/count,c=cos(a),s=sin(a)
   let joint=R()<.275?-.211*R():.113*R()
   let ravine=pow(abs(sin(a*3.67+.37)),7)*.224
   let r=.947+.071*sin(3.371*a)+.094*cos(5*a+1.662)+joint-ravine
   let chip=R()**2
   rim.push({a,x:shape(c,splay)*r,z:shape(s,splay)*r,notch:ravine,wash:R(),chip})
  }
  const plots=[
   [1.05,1.023,.931,.842,.819,.782,.812,.798,.781,.759,.736,.657,.534,.467,.229],
   [1.086,.98,.916,.866,.897,.904,.815,.796,.837,.873,.83,.851,.767,.687,.421],
   [1.069,1.027,.96,.946,.86,.878,.87,.891,.851,.682,.682,.641,.587,.389,.274],
   [1.083,1.019,.974,1.051,1.019,.947,.955,.92,.955,.873,.938,.86,.852,.808,.711],
   [1.102,1.024,.881,.812,.766,.703,.711,.687,.638,.661,.585,.624,.568,.511,.387],
   [1.029,1.171,1.044,.991,.876,.891,.854,.831,.878,.818,.831,.789,.731,.628,.491],
   [1.113,1.094,.994,.989,.917,.946,.884,.831,.817,.787,.757,.685,.567,.486,.196]
  ][k]
  const layers=[-.069,.027,.276,.394,.411,.527,.551,.719,.744,.815,.858,.863,.94,.967,1]
  let last,first
  for(let [j,h] of layers.entries()){
   if(k===6&&j!==0&&j%2)continue
   let ring=[]
   for(let {a,x,z,notch,chip,wash} of rim){
    let L=sin(h*6.231+k*1.924),g=cos(h*11.042+k*5.36)
    let f=smooth(h,.32,.831)
    let leaning=.041*sin(a*4.816+g)+.016*sin(a*6.11+f)
    let r=plots[j]+leaning+.019*(R()-.5)+.054*L-((k%2&&j>5)?notch:0)
    let X=x*r+(1-h)*.095*cos(k*2.61)+.081*sin(h*5+1.731*k)
    let Z=z*r+.065*(1-h)*g+.078*L
    let Y=h+dip*(x+.533*z)*(1-.747*smooth(h,.648,.96))
    Y+=.027*(wash-.419)+.0051*(R()-.5)+.008*sin(h*13+.219)*x
    if(j>=12)Y=h-(chip*.063+notch*.123)*(1.06-.266*x)-.004
    ring.push([X,Y,Z])
   }
   if(last)for(let i=0;i<count;i++){
    let n=(i+1)%count,v=rim[i]
    let shade=.814+.196*v.wash+.082*R()
    let band=v.notch>.142||(j===4||j===8)&&R()>.24
    let c=band?'#504358':j>=13?'#789481':j===11?'#a1968a':'#a3939a'
    b.quad(last[i],last[n],ring[n],ring[i],c,shade)
   }
   if(j===0)first=ring
   last=ring
  }
  if(k===3){
   // 同一石柱的远景轮廓。保留全部横向切口与顶、底边，只并掉远处难分的窄层。
   const distant=b.farLedges=[],bands=[0,2,5,9,12,14]
   for(let j=1;j<bands.length;j++)for(let i=0;i<count;i++){
    let lower=(bands[j-1]*count+i)*4,upper=((bands[j]-1)*count+i)*4
    distant.push(lower,lower+1,upper+2,lower,upper+2,upper+3)
   }
   for(let i=0;i<count;i++){
    let base=b.v.length/3+i*8
    distant.push(base,base+1,base+2,base+4,base+5,base+6)
   }
  }
  for(let i=0;i<count;i++){
   let n=(i+1)%count
   b.quad(last[i],last[n],[0,1,0],[0,1,0],'#6e8c78')
   b.quad(first[n],first[i],[0,-.097,0],[0,-.097,0],'#3c354c')
  }
 })
}
export function wuInk(mat,mode=0){
 mat.onBeforeCompile=s=>{
  if(mode===1)s.vertexShader='varying float lip;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   lip=position.y;`)
  s.fragmentShader=(mode===1?'varying float lip;\n':'')+s.fragmentShader.replace('#include <map_fragment>',`
   vec3 place=siteXYZ;
   vec3 axis=normalize(cross(dFdx(place),dFdy(place)));
   float slope=abs(axis.y);
   vec2 horizontal=place.xz;
   float plane=dot(place,vec3(.096,1.,-.061));
   // Project two families of vein marks onto the joint faces. The
   // projections blend before thresholding to avoid a triplanar seam.
   vec2 west=vec2(place.x+.411*place.z,plane);
   vec2 east=vec2(place.z-.427*place.x,plane);
   float aspect=smoothstep(.192,.874,abs(axis.x*.923+.384*axis.z));
   vec2 coarse=texture2D(map,horizontal*.019).rg;
   float l=texture2D(map,west*vec2(.0273,.0074)+.043*coarse).r;
   float r=texture2D(map,east*vec2(.0245,.0068)-.013*coarse).r;
   float vein=mix(l,r,aspect);
   float cut=texture2D(map,west*vec2(.167,.027)+.019*coarse).g;
   float crack=texture2D(map,east*vec2(.199,.029)+.032*coarse).g;
   float pen=mix(cut,crack,aspect);
   float wash=texture2D(map,vec2(plane*.087,horizontal.x*.074+horizontal.y*.112)).g;
   float scatter=texture2D(map,vec2(plane*.293+.114*place.x,place.z*.411-place.x*.443)).r;
   float fleck=texture2D(map,horizontal*.085+.033*coarse).g;
   vec2 bed=vec2(plane*.229+.052*place.z,.131*place.x-.112*place.z);
   float blot=texture2D(map,bed).r;
   float stain=.349*vein+.298*pen+.157*wash+.107*scatter+.123*blot;
   float furrow=texture2D(map,vec2(place.x*.26+place.z*.207,.017*plane)+.107*stain).g;
   float terrace=.234*wash+.491*blot+.307*pen;
   float pale=smoothstep(.216,.494,terrace+sin(plane*1.6)*.046);
   float oil=smoothstep(.031,.46,furrow)*(.493+.507*pale);
   float seam=fract(plane*.191+.421*coarse.r+.271*pen+.118*scatter+.294*sin(.117*place.y));
   float dry=smoothstep(.206,.698,stain+.062*coarse.r+.063*sin(.147*plane));
   float faceLight=.52+.48*dot(axis,normalize(vec3(.939,.547,-.37)));
   float slit=(1.-smoothstep(.076,.287,.78*pen+.22*cut))*smoothstep(.073,.39,coarse.r);
   vec3 core=mix(vec3(.038,.033,.072),vec3(.335,.271,.324),dry);
   float rust=smoothstep(.413,.871,.452*stain+.13*vein+.22*coarse.g+.328*faceLight);
   vec3 shell=mix(core,vec3(.746,.538,.388)*(.831+.41*pen),rust*.816);
   shell*=.283+.719*faceLight+.366*scatter+.211*pen;
   float lightBrush=smoothstep(.267,.663,.488*furrow+.223*stain+.283*blot);
   shell*=.44+.683*lightBrush+.346*oil;
   shell+=vec3(.097,.06,.043)*pale*dry;
   float leaves=smoothstep(.296,.473,.322*wash+.317*scatter+.151*coarse.g+.192*blot)*smoothstep(.713,1.,seam);
   shell=mix(shell,vec3(.039,.077,.076),.656*leaves);
   shell*=1.-.561*slit-.271*(1.-smoothstep(.02,.124,seam));
   shell+=vec3(.12,.083,.051)*smoothstep(.908,.997,seam)*dry;
   float grove=.39*coarse.g+.29*fleck+.21*scatter+.133*wash;
   float carpet=smoothstep(.317,.972,slope+.11*(wash-.47)+.212*scatter);
   vec3 shrubs=mix(vec3(.024,.029,.061),vec3(.082,.153,.139),smoothstep(.134,.498,grove));
   shrubs=mix(shrubs,vec3(.224,.309,.176),smoothstep(.37,.71,grove));
   shrubs=mix(shrubs,vec3(.637,.333,.293),smoothstep(.531,.773,grove+.152*pen));
   float moss=clamp(.681*carpet+smoothstep(.287,.664,grove)*.479,0.,1.);
   ${mode===1?`
    moss=clamp(.772*moss+smoothstep(.846,.969,lip)*.631,.0,1.);
    shell*=.54+.51*smoothstep(.026,.834,lip);
   `:mode===0?`
    moss=.876*moss+.244*smoothstep(.51,.84,slope);
    float low=1.-smoothstep(37.,87.,place.y);
    shell*=vec3(.93,.93,1.)-.163*low;
   `:`
    moss*=.681;
   `}
   shrubs*=.753+.466*pale+.219*blot;
   vec3 pigment=mix(shell,shrubs*(.671+.616*faceLight+.168*scatter),clamp(moss,.0,.986));
   vec3 dusk=mix(vec3(.014,.019,.048),vec3(.096,.062,.121),smoothstep(.021,.463,stain));
   diffuseColor.rgb=mix(pigment,dusk,.141+.063*vein)*(.773+.342*vColor.rgb);
   ${mode===3?`
    float night=clamp(vColor.r,0.,1.);
    float arch=vColor.g;
    float lake=vColor.b;
    float tooth=.51*blot+.19*wash+.15*scatter+.15*stain;
    float ink=smoothstep(.163,.598,tooth);
    float washout=smoothstep(.31,.733,tooth+.064*cos(.517*plane-.073*place.z))*arch;
    float band=.22*pen+.52*vein+.26*scatter;
    vec3 first=mix(vec3(.012,.008,.026),vec3(.044,.044,.101),ink);
    vec3 second=mix(vec3(.004,.023,.051),vec3(.016,.138,.146),ink);
    vec3 vault=mix(first,second,lake);
    vault*=.55+.63*lightBrush+.296*wash+.182*scatter-.11*arch;
    vault+=(.476+.524*ink)*mix(vec3(.093,.068,.189),vec3(.008,.137,.169),lake)*washout;
    float stratum=smoothstep(.894,.994,seam)*smoothstep(.214,.499,band)*smoothstep(.56,.78,arch+tooth*.53);
    vault+=mix(vec3(.273,.153,.037),vec3(.043,.332,.318),lake)*stratum;
    vault+=vec3(.069,.034,.014)*smoothstep(.2,.77,oil)*(1.-smoothstep(.198,.493,arch));
    diffuseColor.rgb=mix(mix(pigment,dusk,.117),vault,night);
   `:""} 
  `).replace('#include <color_fragment>','')
 }
 mat.customProgramCacheKey=()=>'wuStone'+mode
 return mat
}
export function cliffInk(paper,mode=1){
 // 石柱的顶盖、底盖和岩壁按内向绕序闭合。清除背后的重复笔墨，洞顶仍双面绘制。
 return wuInk(basic('#fff',{map:paper,vertexColors:true,side:mode===1?T.BackSide:T.DoubleSide}),mode)
}

// Stepped shoulders end in aprons of talus, leaving space for the
// pillars. Particularly important below the top terrace: the lower
// flight looks back up a cliff more than a hundred metres high.
export function wuShelf(field,y,x,z,k,s,f,side,r){
 const zone=(a,b,c,d)=>smooth(s,a,b)*(1-smooth(s,c,d))
 const h=sin(.153*x+.086*z)+.612*cos(.183*z-.104*x)
 // Lower the bed of the hanging pool. The sandstone lip carries the
 // lower road, so the water can continue from one shoulder to the other.
 if(x>793&&x<959&&z>118&&z<233){
  const dx=x-876.382,dz=z-175.346
  const u=(-.189598*dx-.981862*dz)/25.59,v=(.981862*dx-.189598*dz)/61.9
  const basin=1-smooth(u*u+v*v,.54,1.47)
  field=mix(field,min(field,39.862+h*.712),basin)
 }
 if(!f){
  const zenith=zone(-1,0,878,955)+zone(11797,11887,12160,12161)
  if(zenith){
   let terrace=1-smooth(s,72,207)+smooth(s,11940,12166)
   let ease=side>0?1:terrace
   let base=y-1.673+.927*r
   let step=(r-.417)*9.243+1.72*h
   let reach=(side>0?17.341+7.153*terrace:6.321+13.92*terrace)+step
   let bank=(side>0?15.73:7.16)*smooth(k,4,21)*(1-smooth(k,16,51))*(1-terrace*.839)
   let dive=smooth(k,reach,reach+46.09+step)
   let wing=y-(side>0?211:171)-.196*y+24.213*r
   let surface=mix(base+bank+smooth(k,3,31)*step,wing,dive)
   field=mix(field,min(field+ease*101.6,surface),zenith)
  }
  if(side>0&&s<259){
   // Clear a level court under the water clock and sight dial.
   let court=max(zone(149,167,226,253),zone(94,102,140,153))
   field=mix(field,min(field,y-.821+.057*k+.1*r),court*(1-smooth(k,26,49)))
  }
  // 脊顶向外退成夹着松根的横断面，矮台承担近景，孤峰单独立在谷中。
  const brow=zone(9841,10183,11622,11885)
  if(brow){
   const heel=y-1.722+1.084*r+.344*h
   const bench=(4.21*r+1.65*h+1.251)*smooth(k,3,20.611)
   const brink=14.182+5.41*r+3.187*h
   const cliff=smooth(k,brink,67.8+9*r+5.814*h)
   const head=smooth(k,6,17)*(1-smooth(k,17,37))*max(.1,3*r+h)
   field=mix(field,min(field,heel+bench+head-cliff*(57.3+27.19*r)),brow)
  }
  const stairs=side>0?zone(8310,8400,8671,8726):0
  if(stairs){
   const foot=y-2.136+2.19*r+1.77*h
   const breakline=17.236+5.31*h+8.331*r
   const trees=(7.8*r+3.96*h)*smooth(k,4,17)
   const bank=foot+trees+smooth(k,breakline,55+7*h)*(17.2*r+8.2*h+13.241)
   field=mix(field,min(field,bank),stairs)
  }
  const top=zone(8150,8392,9072,9331)
  if(top&&side<0){
   let foot=y-1.74+.714*r+smooth(k,4,27)*(.344*h+7.73*r)
   field=mix(field,min(field,foot-smooth(k,14+6.12*h,86+10.123*r)*(137+44.713*r)),top)
  }
  if(y>86){
   let deep=smooth(k,24+9.77*h,107.41+14.761*r)
   let sink=y-16.73-164*deep+13*r+6.332*h
   field=mix(field,min(field,sink),.673*deep)
  }
 }
 return field
}
