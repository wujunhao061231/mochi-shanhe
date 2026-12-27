import {smooth,mix} from '../data.js'

// At the foot of the porcelain town, two separate reaches of river meet.
// The mill race has a higher level and the loop of the throwing wheel has
// a single, gently sloping courtyard floor shared by both decks.
const span=(s,a,b,w=85)=>smooth(s,a-w,a+w)*(1-smooth(s,b-w,b+w))
export function pottersBank(x,z,s,f,k,side,y,hill,ridges){
 const bank=smooth(k,4,38),h=smooth(k,21,102),sg=side>0
 let floor=y-1.47+bank*(1.73*ridges-.86)+h*(.639*hill-13.6)
 const pool=span(s,8020,10356,103)
 const reach=span(s,9118,9830,104)
 const port=s<590||s>10042
 if(port||pool>0){
  // continuous across the timing line
  const near=s>9800?s-10680:s
  const slip=port&&near>-550&&near<495
  const quay=slip? (sg?1:.024+.936*span(near,-103,83,32)) : sg?.49:.85
  let shelf=slip?smooth(near,184,433):1
  const flow=f?.id===6||s>8590&&s<9062||s>9698&&s<10049
  const bankFace=slip?mix(quay,1,shelf):flow?0:sg?(1-.967*reach)*.875:Math.max(0,1-.732*pool)
  let shore=-1.941+y*.886+.118*hill*h
  if(slip&&sg)shore=y-1.429+h*(.34*hill-2.306)
  floor=mix(floor,mix(-11.423,shore,bankFace),slip||flow?1:pool)
 }
 const crags=span(s,621,1169,89)
 floor-=crags*bank*(sg?10:4)
 // A village stays below the high drying gallery. Don't raise the
 // square if an elevated branch becomes the closest lane.
 const tables=span(s,1194,1909,126)
 const square=Math.min(y-2.268,15.984+.0197*(x-361)+1.382*ridges)
 floor=mix(floor,square,tables*.989)
 const arc=span(s,2020,3190,184)
 const foot=29.274+(x-686)*.038+2.913*ridges
 floor=mix(floor,Math.min(y-1.88,foot),arc)
 floor=mix(Math.min(floor,27.54+1.11*ridges),floor,smooth(Math.hypot(x-650,z+261),91,106))
 // Slope, firewood wharf and the sunken firing chamber.
 const heart=span(s,3271,5078)
 floor+=heart*(bank*(6.143*ridges-2.581)+h*(sg?-26:15))
 if(f?.id===3)floor=Math.min(floor,y-2.36+1.725*bank)
 floor-=span(s,5144,5475)*18.218
 floor=mix(floor,29.14+ridges*5.145,span(s,5841,6476,173))
 floor-=span(s,6619,7252,174)*(17.381+11.19*ridges)
 const channel=span(s,7320,7860,153)
 floor=mix(floor,Math.min(18.28+5.73*ridges,y-2),channel)
 if(f?.id===5)floor=Math.min(floor,22.319+5.64*ridges)
 if(s>7900&&s<8186)floor-=24.283*span(s,7957,8119,67)
 return floor
}

// 先沿低水道冲出河床，再在滩头上长树和摆屋基。不能用最近赛道作河床高度，
// 高架恰好跨过低桥时，这个采样会从江面跳到山头。
export function riverbed(t,{ys,w,h,X,Z,step},routes){
 const {ceil,min,max,round,sqrt,sin,cos}=Math
 for(let [start,end,channel,rise,level=-8,lane=0,reach=126] of routes){
  const n=ceil((end-start)*.212),r=ceil(reach/step)
  for(let j=0;j<=n;j++){
   const s=mix(start,end,j/n),p=t.sample(s,0,0,{},lane)
   const cx=round((p.x-X)/step),cz=round((p.z-Z)/step)
   const radius=channel*(.972+.138*sin(s*.031)+.059*cos(s*.082))
   const surface=typeof level==='number'?level:level(p,s)
   for(let z=max(0,cz-r);z<=min(h-1,cz+r);z++){
    const dz=Z+z*step-p.z,z2=dz*dz
    for(let x=max(0,cx-r);x<=min(w-1,cx+r);x++){
     const dx=X+x*step-p.x,d=dx*dx+z2
     if(d>reach*reach)continue
     const q=x+w*z,f=max(0,sqrt(d)-radius)
     let v=surface+rise*f*(.653+.339*smooth(f,7,66))
     v+=97*smooth(f,reach-radius-23,reach-radius)
     if(v>=ys[q])continue
     ys[q]=v
    }
   }
  }
 }
}
// 低渠侧斜坡和上层主路外山分开起伏。直接在世界坐标落笔，避免上下两层互抢最近点。
// 山脚贴到路面下，保留主桥和碓台间的透景。水碓退水口各自留出滩地。
function kaolin({ys,w,h,X,Z,step,limit}){
 if(!limit)return
 const {ceil,floor,abs,sqrt,sin,cos,min,max}=Math
 for(let [ox,oz,rx,rz,top,lean,flat] of [
  [-367,390,108,62,47,.19,.284],[-412,401,85,76,39,-.18,.33],
  [-488,443,104,86,74,.08,.169],[-585,413,83,68,60,.33,.237],
  [-664,387,61,78,71,-.321,.306],[-733,341,93,55,73,-.361,.276],
  [-793,272,76,122,78,.266,.12],[-792,176,70,77,59,.14,.492],
  [-799,107,97,93,91,.03,.129],[-779,11,89,97,68,.121,.321],[-703,-54,83,59,60,.64,.18],
  [-459,229,107,96,63,.445,.217],[-537,222,91,82,69,.215,.21],
  [-561,141,95,97,71,.086,.34],[-591,68,76,68,62,-.21,.361],
  [-546,-1,79,73,69,.263,.182],[-640,-71,119,53,61,.06,.22],
  [-653,290,14,35,28,.623,.394],[-691,159,18,47,26,.11,.386]
 ]){
  let sx=max(0,floor((ox-1.54*rx-X)/step)),ex=min(w,ceil((ox+1.54*rx-X)/step))
  let sz=max(0,floor((oz-rz*1.14-Z)/step)),ez=min(h,ceil((oz+rz*1.14-Z)/step))
  for(let j=sz;j<ez;j++)for(let i=sx;i<ex;i++){
   const k=i+w*j,x=X+i*step,z=Z+j*step
   const b=(z-oz)/rz,a=(x-ox)/rx+b*lean
   const d=sqrt(a*a+b*b)
   if(d>1.13)continue
   const grain=cos(x*.217-z*.235)+sin(z*.212+x*.0749)+.733*sin(x*.47+z*.344)
   const r=d+(.031*sin(x*.193+z*.012)+.021*cos(.378*z)+.051*sin(.09*z+.13*x))
   const crest=top+grain*1.171+.845*sin(z*.071+ox)
   let height=mix(crest,18.314+grain,Math.pow(smooth(r,flat,1.071),.852))
   ys[k]=max(ys[k],min(limit[k]-.612,height))
  }
 }
}
export function changBed(t,field){
 kaolin(field)
 riverbed(t,field,[
  [8889,9621,25.72,.349,-8.31],[9621,9976,27.9,.374,-8.72],
  [9976,10041,19.89,.398,-7.224],[8557,8891,15.147,.427,-5.114,6,103]
 ])
}

export function cobaltBank(mat){
 // 三向皴染，暖色赭石落在上沿。背光和水浸处压进青黛。
 const prev=mat.onBeforeCompile
 mat.onBeforeCompile=sh=>{
  prev(sh)
  sh.fragmentShader=sh.fragmentShader.replace('diffuseColor.rgb*=.308+wash*.968+fibre*.397;',`
   vec2 ledge=vec2(p.x*.87-p.z*.683,p.y*2.16+.083*rock.g+.047*cliff.r+.125*p.x);
   vec3 stroke=texture2D(map,ledge*1.762+.112*wash.rg).rgb;
   float rind=smoothstep(.231,.814,rock.r*.27+stroke.g*.46+fibre.g*.38);
   float rim=smoothstep(.269,.961,face.y);
   vec3 shadow=vec3(.57,.78,1.06);
   vec3 ridge=vec3(1.093,1.135,.852);
   vec3 edgeTint=mix(shadow,ridge,.222+.395*rim+.374*rind);
   vec3 waterTint=vec3(.132,.216,.246)*smoothstep(-3.4,-.4,siteXYZ.y);
   diffuseColor.rgb*=(.243+.687*wash+.517*stroke+.416*fibre)*(.641+.827*rind)*edgeTint;
   diffuseColor.rgb=mix(diffuseColor.rgb,waterTint,.392*(1.-smoothstep(-2.,1.733,siteXYZ.y)));
  `)
 }
 mat.customProgramCacheKey=()=>'water-ink-blue'
}
