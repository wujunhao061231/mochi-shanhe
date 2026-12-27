import * as T from 'three'
import {clamp,mix,smooth,rng} from '../data.js'
import {TAU,basic} from '../util.js'

// A dip slope has a high broken edge on one side and bedding planes
// falling away on the other. The same dip cuts across neighbouring blocks.
// A top ring is centred on zero for joining distant groups at a saddle.
const sinCrag=(a,k,u)=>smooth(u,.01,.87)*Math.sin(a*6.04+k*.319+u*11.779)
export function shuRocks(make,id){
 if(id!==6)return
 for(let kind=0;kind<5;kind++)make('jianCliff'+kind,b=>{
  const R=rng(17221+kind*331),n=kind===4?12:30
  const beds=[-.053,.109,.278,.383,.53,.563,.622,.759,.803,.817,.905,.94,.976,1]
  const sizes=[
   [1.05,.95,.921,.891,.83,.809,.79,.745,.74,.705,.682,.628,.489,.239],
   [1.1,.97,.945,.948,.823,.805,.845,.761,.694,.643,.631,.514,.438,.214],
   [1.04,.933,.924,.843,.675,.613,.609,.627,.605,.532,.49,.483,.356,.182],
   [1.05,1.001,.997,.989,.95,.922,.957,.951,.885,.864,.851,.85,.792,.622],
   [1.03,.893,.873,.867,.85,.767,.692,.685,.63,.698,.692,.586,.37,.11]
  ][kind]
  const tilt=[.212,.39,.136,.073,.036][kind],grade=[.273,.352,.152,.082,.126][kind]
  let rim=Array.from({length:n},(_,i)=>{
   let a=TAU*(i+.31*(R()-.5))/n
   const round=q=>Math.sign(q)*Math.pow(Math.abs(q),kind===3?.623:.755)
   let cut=(i%7===1?.148:i%4===2?.073:.021)*(.49+.741*R())
   let k=.935+R()*.141+.046*Math.sin(5*a)-cut
   return [round(Math.cos(a))*k,round(Math.sin(a))*k,R()-.5,cut,a]
  })
  let top,first
  for(let i=0;i<beds.length;i++){
   let cy=beds[i],w=sizes[i],row=[]
   for(let j=0;j<n;j++){
    let [u,v,rough,cut,a]=rim[j],nose=(.75-.726*u)
    let lift=kind===4?0:.062*sinCrag(a,kind,cy)
    let x=u*w*(.997+R()*.051+lift)+tilt*(cy-1)
    let z=v*w*(.988+.051*R()+lift)+Math.sin(cy*6.3+kind)*.049*(1-cy)
    let y=cy-grade*nose*Math.min(.976,cy+.018)*(.41+.73*cy)+rough*.031-cut*.165
    // Interrupt the long top seam with smaller teeth. Preserve the
    // outwards dip without allowing adjacent bands to fold over.
    y+=.014*Math.cos(6.1*a+.27+cy)*cy+.015*Math.sin(cy*11+a*2)
    if(kind!==4){
     const end=smooth(cy,.647,1)
     y+=end*(grade*nose*.726-.036+.059*Math.sin(a*3.08+kind)*(.79+.988*rough))
     y=Math.min(.996,y)
    }
    if(i===beds.length-1)y=kind===4?.995-(.003+.036*rough+cut*.47)*nose-grade*.66*nose:
      .997-(.006+.015*rough+cut*.176)*nose-grade*.091*nose
    row.push([x,y,z])
   }
   if(top){
    for(let j=0;j<n;j++){
     let k=(j+1)%n,[u,v,r,cut]=rim[j]
     let tone=i===13?'#869e64':cut>.136?'#344b42':i===9||i===5?'#5c5947':i>10?'#987958':'#6e6758'
     let light=.912+u*.143+v*.126+r*.241
     b.quad(top[j],top[k],row[k],row[j],tone,light)
    }
   }else first=row
   top=row
  }
  for(let j=0;j<n;j++){
   let k=(j+1)%n,p=[0,1,0],lo=[0,-.14,0]
   b.quad(top[j],top[k],p,p,'#65834a',.78+.46*R())
   b.quad(first[k],first[j],lo,lo,'#373434')
  }
 })
}

// Draw a few wide, tilted strata, then break the edges with dry strokes.
// Hills and freestanding rocks share world-space markings and pigments.
export function scarpInk(m,rock=false){
 m.onBeforeCompile=sh=>{
  if(rock)sh.vertexShader='varying float capHeight;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   capHeight=${rock>=2?'smoothstep(.163,.792,color.r)':'position.y'};`)
  sh.fragmentShader=(rock?'varying float capHeight;\n':'')+sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 w=siteXYZ;
   vec3 n=normalize(cross(dFdx(w),dFdy(w)));
   float horizontal=abs(n.y);
   float dip=w.y-.228*w.x+.166*w.z;
   vec2 sideA=vec2(w.x+w.z*.515,dip);
   vec2 sideB=vec2(w.z-w.x*.58,dip);
   float crossfade=smoothstep(.297,.776,abs(dot(n.xz,vec2(.865,.5))));
   vec3 tint=texture2D(map,w.xz*.0147).rgb;
   float grove=texture2D(map,.129*w.xz+.017*tint.g).r;
   float vein=texture2D(map,sideA*vec2(.016,.037)).r;
   float vein2=texture2D(map,sideB*vec2(.021,.032)).g;
   float vein3=texture2D(map,sideB*vec2(.067,.058)+.013*vein).g;
   float vein4=texture2D(map,sideA*vec2(.103,.068)-.023*vein2).g;
   float chalk=mix(vein,vein2,crossfade);
   float scratch=mix(vein4,vein3,crossfade);
   float leaf=texture2D(map,sideB*vec2(.259,.313)+w.xz*.053+.086*vein).g;
   float dust=texture2D(map,sideA*vec2(.197,.522)+.043*vein3).r;
   float sun=.419+.223*dot(n,vec3(.38,.57,-.76));
   float pit=.216*dust+.19*leaf+.308*scratch+.29*chalk;
   float stone=.386*pit+.472*chalk+.18*scratch;
   vec3 loam=mix(vec3(.024,.034,.027),vec3(.613,.538,.314),smoothstep(.093,.816,stone+.117*sun));
   vec3 buff=mix(vec3(.097,.083,.056),vec3(.827,.65,.428),smoothstep(.171,.818,.68*pit+.333*scratch));
   float lamina=dip*.319+tint.r*.48+.219*vein4+.093*scratch+.046*leaf+sin(w.z*.1+w.x*.021)*.137;
   float chip=fract(lamina);
   float joint=(1.-smoothstep(.009,.158,chip))*smoothstep(.206,.474,pit);
   float edge=smoothstep(.81,.989,chip)*smoothstep(.226,.604,stone);
   float mineral=.16+.257*sin(.48*lamina)+.33*smoothstep(.22,.55,tint.r+.16*grove);
   vec3 slab=mix(loam,buff,clamp(mineral,.02,.756));
   float fault=.44*scratch+.277*vein+.283*vein4;
   float shelf=smoothstep(.287,.706,fault*1.08+.039*sin(lamina*.944)+sun*.17);
   slab*=.748+.417*pit-.532*joint+.221*edge+.169*scratch;
   slab*=.687+.634*shelf+.086*sun;
   float black=1.-smoothstep(.064,.238,.371*leaf+.217*scratch+.412*vein3);
   slab*=1.-.393*black;
   float tree=.48*tint.r+.237*grove+.181*vein4+.138*leaf;
   vec3 brush=mix(vec3(.014,.04,.036),vec3(.186,.312,.109),smoothstep(.112,.707,tree));
   brush=mix(brush,vec3(.422,.459,.15),.772*smoothstep(.565,.83,.62*tree+.43*grove+.073*sun));
   brush*=.764+.51*leaf+.23*sun;
   float cloak=smoothstep(.43,.92,horizontal+.224*(vein4-.3)+.272*(leaf-.391));
   float lichen=smoothstep(.272,.786,.44*tint.r+.424*grove+.139*scratch+.17*leaf);
   ${rock?`float c=smoothstep(.726,1.,capHeight);
   cloak=clamp(.81*cloak+.248*c+.58*c*lichen+.22*lichen,0.,1.);
   float canyon=.55+.45*smoothstep(-.067,.714,capHeight);
   float furrow=smoothstep(.326,.931,fault+.157*sun-.121*joint);
   slab*=canyon*(.792+.394*furrow+.108*sun);
   slab=mix(slab,vec3(.58,.479,.293)*(.647+.573*stone),.31*edge*furrow);
   cloak=clamp(cloak-.081+.614*smoothstep(.46,.762,lichen*.687+.364*brush.g+.408*grove)*c,0.,1.);`:`cloak=max(cloak,.771*lichen);
   slab*=.832+.114*sun;`}
   vec3 paint=mix(slab,brush,cloak);
   ${rock===3?`
   float wick=vColor.b;
   vec3 light=mix(vec3(.078,.103,.142),vec3(1.18,1.08,.968),vColor.g);
   diffuseColor.rgb=paint*light+vec3(.371,.143,.029)*wick*(.169+.971*pit+.097*edge-.119*joint);
   `:`diffuseColor.rgb=mix(paint,paint*(diffuseColor.rgb*1.532+.53),.23);`}
  `)
  if(rock===3)sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','')
 }
 m.customProgramCacheKey=()=>rock===3?'jian_grotto':rock===2?'jian_wall':rock?'jian_dip':'jian_earth'
 return m
}
export const jianPigment=paper=>scarpInk(basic('#ffffff',{map:paper,vertexColors:true,side:T.DoubleSide}),true)
export function shuHeights(field,y,k,s,f,side,ridges){
 // Boardwalks attach to the shoulder of the cliff. The cypress avenue
 // and the final switchbacks have broader shelves on which to build.
 const across=(a,b,c,d)=>smooth(s,a,b)*(1-smooth(s,c,d))
 let open=smooth(k,3,21),fall=smooth(k,17,64)
 if(!f){
  let low=1-smooth(s,81,203)+smooth(s,10421,10618)
  if(low>0)field=mix(field,y-1.399+.83*ridges+open*(5.17*ridges+side*7.6)+fall*(side>0?18.4:-42.7),low)
  let post=across(1034,1152,1948,2110)
  if(post)field=mix(field,y-1.422+.94*ridges+open*(4.431*ridges-side*5.7)+fall*(side>0?-70:37.4),post)
  if(side<0){
   // Room for the drying courts. Behind the lower footway the bank
   // rises again into the open, sunlit lofts built into the hillside.
   let loom=across(6915,6963,7495,7578)
   if(loom>0)field=mix(field,y-1.384+.587*ridges+smooth(k,9,23)*4.872+smooth(k,24,51)*22.73,loom*(1-smooth(k,25,56)))
   // Level the natural benches under the cypress post and its picket line.
   let bench=across(1324,1342,1369,1388)+across(1646,1667,1752,1776)
   if(bench)field=mix(field,y-1.568+.361*ridges+smooth(k,12,25)*8.17,bench*(1-smooth(k,15,24)))
  }
  if(side>0){
   let rinse=across(7322,7377,7434,7486)
   if(rinse>0)field=mix(field,y-1.568+.592*ridges+.072*k*smooth(k,16,36),rinse*(1-smooth(k,19,45)))
  }
  let grove=across(8394,8451,9097,9165)
  if(grove){
   let lip=smooth(k,2,12)*(.804+ridges*2.743)
   let d=side<0?-9.117:9.284
   let soil=y-1.573+.655*ridges+lip+d*smooth(k,13,36)
   field=mix(field,soil,grove*(1-smooth(k,17,49)))
   if(side>0){
    // A spring pool fed from the rock face, set back behind the bend.
    let r=Math.hypot((s-poolSpring.s)/poolSpring.length,(k-poolSpring.offset)/poolSpring.width)
    let height=poolSpring.y-4.681+6.141*smooth(r,.712,1.093)+.576*ridges
    // Keep a low, irregular margin between the spring and its cliffs.
    // The silhouettes of the clumps rise from this unbroken rim.
    let ledge=height+.834*ridges+6.732*smooth(r,1.076,1.531)+18.721*smooth(r,1.5,2.043)
    let upper=mix(ledge,field,smooth(r,1.481,2.44))
    field=mix(height,upper,smooth(r,1.036,1.113))
   }
  }
  if(side>0){
   const terrace=across(9421,9478,9587,9659)*(1-smooth(k,34,62))
   field=mix(field,Math.min(field,y-1.794+.817*ridges+2.446*smooth(k,6,34)),terrace)
  }
  let gap=across(3108,3185,3324,3462)
  if(gap)field=mix(field,y-1.038+.62*ridges+open*(6.7*ridges+1.21*side)+fall*19.4,gap)
 }
 if(f?.id===2)field=y-1.326+.843*ridges+open*(6.64*ridges-side*4.2)+fall*(side>0?-31.4:17.1)
 if(f?.id===4)field=Math.min(y-1.401+.92*ridges+open*(5.41*ridges-side*.482)+fall*6,field)
 if(f?.id===5&&side<0){
  let yard=across(7285,7334,7443,7514)
  if(yard)field=mix(field,Math.min(field,y-1.491+.372*ridges+smooth(k,4,21)*1.561),yard)
 }
 if(f?.id===6)field=y-1.113+.806*ridges+open*(2.94*ridges-side*1.53)+fall*(side>0?-18:16.6)
 return field
}

// Cut the reservoir once, before erosion, so the water level on both
// sides of the axle is the same. The broken span sits east of this bowl.
export const poolSpring={s:8751.73,length:86.389,width:22.41,offset:22.24,y:62.763}
export const pondLevel=137.443
export function wheelPond(x,z,height){
 if(x<369||x>450||z<-191||z>-58)return height
 const r=Math.hypot((x-409)/26.72,(z+126)/43.12)
 if(r>1.374)return height
 const y=pondLevel-7.442+9.38*smooth(r,.81,1.12)+.721*Math.sin(z*.46+x*.261)
 return mix(y,height,smooth(r,1.073,1.374))
}

// Ground contact is an attenuated ink pool, computed once when the
// grove is planted. It stays attached to the hillside on both sides
// of a crest and cannot paint over the road or the wheels.
export function forestFloor(mat,field){
 const {X,Z,w,h,step}=field
 const sx=.748,W=Math.ceil(w*step*sx),H=Math.ceil(h*step*sx)
 const data=new Uint8Array(W*H)
 const map=new T.DataTexture(data,W,H,T.RedFormat)
 map.minFilter=map.magFilter=T.LinearFilter
 mat.userData.understory={value:map}
 const stamp=(x,z,size,value)=>{
  let u=(x-X)*sx,v=(z-Z)*sx,r=Math.max(1.21,size*sx)
  let loX=Math.max(0,Math.floor(u-r)),hiX=Math.min(Math.ceil(u+r),W-1)
  let loZ=Math.max(0,Math.floor(v-r)),hiZ=Math.min(Math.ceil(v+r),H-1)
  for(let j=loZ;j<=hiZ;j++)for(let i=loX;i<=hiX;i++){
   let d=((u-i)**2+(v-j)**2)/(r*r)
   if(d>=1)continue
   let k=j*W+i,a=value*(1-d)**2
   data[k]=Math.min(255,Math.round(data[k]+(255-data[k])*a))
  }
 }
 const before=mat.onBeforeCompile
 mat.onBeforeCompile=sh=>{
  before(sh)
  sh.uniforms.shuFerns=mat.userData.understory
  sh.fragmentShader='uniform sampler2D shuFerns;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 floorUV=(siteXYZ.xz-vec2(${X.toFixed(4)},${Z.toFixed(4)}))*${sx.toFixed(4)}+.5;
   float crown=texture2D(shuFerns,floorUV/vec2(${W}.,${H}.)).r;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.349,.365,.374),crown);
  `)
 }
 return {attach(model){
  for(let [name,set] of Object.entries(model)){
   if(!/^(tree_|bambooInk|shuGateway|shuHouse|shuInn|shuGate|jianCliff)/.test(name))continue
   for(let {mat} of set.data){
    let e=mat.elements,x=e[12],z=e[14],g=field.at(x,z)
    if(e[13]>g+4.05)continue
    let k=Math.hypot(e[0],e[2])
    if(name.startsWith('jianCliff'))stamp(x,z,k*1.372,.837)
    else{
     stamp(x,z,4.187*k,.671)
     stamp(x+1.46*k,z+2.33*k,9.823*k,.319)
    }
   }
  }
  map.needsUpdate=true
 },dispose(){map.dispose()}}
}
