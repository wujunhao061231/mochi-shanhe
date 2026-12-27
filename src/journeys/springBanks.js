// 三片河滩共享同一个标高。鱼嘴上空与回程的索桥均从下层河床取地形，
// 高架上不会再生出一堵截断江水的丘陵。
import {smooth,mix,clamp} from '../data.js'
import {riverbed} from './riverbanks.js'
const {floor,min,max,sin,cos,abs,sqrt,pow}=Math
const span=(s,a,b,w=108)=>smooth(s,a-w,a+w)*(1-smooth(s,b-w,b+w))
export function springSlope(x,z,s,f,k,side,y,mass,grain){
 const edge=smooth(k,1,16),reach=smooth(k,7,81),left=side<0
 const cloud=sin(x*.034-z*.021)+.52*cos(.052*x+.016*z)+.173*cos(.071*x-.113*z)
 const flap=1.73*grain+cloud
 const shoulder=y-1.82+.66*flap-.66
 // 低丘油菜田，沿田埂散开。朝水一侧坡脚让出缓湾。
 let plain=mix(shoulder,3.67+.83*cloud+.368*sin(.17*z-.06*x)+min(3.1,grain*2),smooth(k,3,63))
 plain+=reach*(4.316+.116*mass)*smooth(cloud,.55,1.671)
 const porch=span(s,14,433,98)+span(s,11708,12326,174)
 plain=mix(plain,mix(shoulder,4.47+flap,reach),clamp(porch))
 const shelf=span(s,979,1657,133)+span(s,10531,11582,139)
 const flat=mix(plain,shoulder+edge*.98*flap+reach*((.36+.3*grain)*mass-7.77+4.22*cloud),clamp(shelf))
 const fan=span(s,1664,5778,113)
 const east=span(s,3054,4115,232)
 let shoot=shoulder*.65+reach*((.278+.37*grain)*mass+.94*flap)-2.4
 if(east)shoot=mix(shoot,3.68+.365*y+.81*flap+reach*(.44*mass-6.88+flap),east)
 if(s>1870&&s<3145&&f?.id!==2)shoot+=reach*(left?12.081:8.765)
 if(f?.id===2)shoot=shoulder-6.61
 let deck=mix(flat,shoot,fan)
 const ridge=span(s,5827,8418,146)+span(s,9203,9994,173)
 if(ridge>0){
  // 盘山路保留朝向河谷的视野。山脊会在发卡弯中两度换边。
  let shade=sin(.00471*s-.3)+.24*sin(.011*s+2.49)
  const dome=s>9200?smooth(s,9295,9804):smooth(s,6074,6944)*(1-smooth(s,7651,8534))
  const uphill=clamp(.53+side*.98*shade)
  const mountain=shoulder-1.04+edge*.37*flap+reach*(uphill*(26+mass*.63+14.41*dome)-39*(1-uphill)+12*cloud)
  let foot=mix(mountain,shoulder-.33+.29*flap+reach*(8*cloud+2),span(s,6733,7475,81))
  if(f?.id===4||f?.id===6)foot=min(foot,y-14.88+reach*3.13*flap)
  deck=mix(deck,foot,clamp(ridge))
 }
 const bridge=span(s,8189,9264,102)
 if(bridge>0)deck=mix(deck,4.07+5.147*grain+reach*26.67*(.6*cloud+.17*flap)+max(0,310-x)*.028,bridge)
 if(s>9994&&s<10537)deck=mix(deck,shoulder+reach*(26.144*grain+10.95*cloud),span(s,10093,10411,92))
 return deck
}

// 在世界坐标中将卧坡、溪谷和瓶口两侧的崖壁拼起来。
function ridges({w,h,X,Z,step,ys,limit}){
 const hills=[
 // 灌口背后的丘陵、鱼背台地
 [-119,-349,124,99,32,-.37,.23],[194,-396,147,128,34,.18,.19],[439,-308,69,71,23,-.12,.31],
 [-59,-1167,114,168,61,.52,.32],[274,-1109,106,137,47,.14,.13],[322,-1204,70,127,81,.28,.21],
 [48,-1457,159,69,61,.45,.24],[-115,-1384,123,101,47,-.43,.45],[319,-1476,171,108,72,.41,.35],
 [784,-1237,68,122,62,.14,.35],[718,-998,104,116,59,-.63,.13],[903,-923,68,74,57,.69,.32],
 // 玉垒山两侧，刻意不对称。桥下只留碎石洲。
 [859,-1464,96,139,89,-.319,.27],[1198,-1330,164,214,117,-.32,.25],[1341,-1212,112,141,142,.16,.37],
 [1184,-1100,92,155,108,-.52,.14],[1201,-866,156,126,76,.37,.28],[1027,-729,123,146,134,-.224,.43],
 [934,-824,74,58,74,.13,.39],[739,-578,95,159,112,-.54,.22],[763,-379,95,105,113,.18,.173],
 [852,-104,146,113,149,.24,.28],[950,-197,77,93,127,-.38,.45],[1108,-437,98,102,124,.37,.21],
 [595,-676,91,71,76,.27,.292],[570,-823,73,98,62,.67,.14],
 // 离堆、伏龙观与西岸林场
 [-137,-924,121,84,63,.16,.48],[-394,-1096,96,175,87,-.244,.23],[-561,-902,64,98,51,-.74,.4],
 [-394,-799,82,51,65,-.55,.43],[-584,-664,61,87,51,.7,.39],[-507,-554,86,62,58,.4,.49],
 [-333,-797,82,74,51,-.27,.21],[-232,-602,103,66,46,.741,.48],[-438,-390,84,78,43,.82,.31],
 [-304,-365,83,53,33,.46,.42],[-604,-179,84,126,37,.22,.19],[-337,32,90,101,37,.55,.41]
 ]
 for(let [cx,cz,rx,rz,peak,lean,brow] of hills){
  const a=max(0,floor((cx-rx*1.69-X)/step)),b=min(w,floor((cx+rx*1.69-X)/step))
  const c=max(0,floor((cz-rz*1.31-Z)/step)),d=min(h,floor((cz+rz*1.31-Z)/step))
  for(let j=c;j<d;j++)for(let i=a;i<b;i++){
   const k=i+w*j,x=X+i*step,z=Z+j*step
   const v=(z-cz)/rz,u=(x-cx)/rx+v*lean,r=sqrt(v*v+u*u)
   if(r>1.23)continue
   const stratum=.078*sin(.122*x+.031*z)+.039*cos(.231*z-.071*x)+.017*cos(.427*x+.062*z)
   const wrinkle=sin(.072*z-.029*x)+.53*cos(.123*x-.076*z)
   const r0=r+stratum+.043*wrinkle
   const height=mix(peak*(1+.031*wrinkle),1.465,pow(smooth(r0,brow,1.083),.739))
   ys[k]=max(ys[k],min(limit[k]-.441,height+stratum*9.33))
  }
 }
}
export function riverPlain(t,F){
 ridges(F)
 // 河口处水从两侧通过。内江收窄至半幅，外江绕过鱼嘴。
 riverbed(t,F,[
  [1663,1920,25,.393,-6.82],[1919,2452,54,.434,-8.4,0,148],
  [2147,2437,74,.486,-8.92,0,168],[2433,2736,15,.709,-5.53,2,93],
  [2529,2904,24.2,.419,-9.2,0,112],[2897,2970,31,.488,-7.36],
  [3451,3611,18,.407,-6.39],[3611,4103,29.6,.535,-6.841],[4112,4556,39.6,.377,-8.31],
  [4562,4726,29,.448,-7.69],[4137,4766,19.79,.434,-7.977,3,104],
  [4877,5432,36.731,.568,-9.634],[5436,5663,56.772,.426,-10.5],
  [8527,9059,41,.42,-8.87],[9226,9331,13.34,.941,-4.427],
  [9578,9992,17,.715,-7.63],[10019,10376,12.451,.517,-6.316],
  [10111,10362,13.7,.893,-5.36,7,83]
 ])
}

export function springWash(mat){
 const prior=mat.onBeforeCompile
 mat.onBeforeCompile=sh=>{
  prior(sh)
  sh.fragmentShader=sh.fragmentShader.replace('diffuseColor.rgb*=.308+wash*.968+fibre*.397;',`
    float high=siteXYZ.y;
    float sunken=smoothstep(-.6,1.2,high);
    float line=p.y*.611+.388*p.x-.153*p.z;
    float vein=.5+.5*cos(line*18.71+6.43*fibre.r+2.4*wash.g+.52*sin(p.z*6.42));
    float ridged=smoothstep(.16,.84,1.-face.y);
    float ridge=pow(vein,4.)*(.3+.67*ridged);
    vec3 blueStone=mix(vec3(.053,.115,.122),vec3(.195,.264,.226),wash.b*.91+.08);
    vec3 loam=diffuseColor.rgb*vec3(.87,.967,.782)*(.336+.839*wash+.412*fibre);
    vec3 slope=mix(loam,blueStone*(.551+1.065*wash.r+.347*fibre.b+.38*ridge),ridged);
    float moss=smoothstep(.45,.726,fibre.g+.135*wash.g)*smoothstep(.264,.936,face.y);
    slope=mix(slope,slope*vec3(1.12,1.15,.71),moss*.78);
    vec3 gravel=mix(vec3(.163,.195,.158),vec3(.44,.386,.282),.73*wash.r+.26*ridge);
    float wet=(1.-smoothstep(-2.34,.94,high))*smoothstep(.15,.55,face.y);
    slope=mix(slope,gravel,wet);
    slope=mix(slope,slope*vec3(.52,.82,.861),.81*(1.-sunken));
    diffuseColor.rgb=slope;
   `)
 }
 mat.customProgramCacheKey=()=>'min-kou-shore'
}
