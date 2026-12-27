import {watcher} from './monkeyStone.js'
import {graniteLintel} from './stonebeam.js'
import {TAU,PI,basic} from '../util.js'
import {rng,clamp,smooth,mix} from '../data.js'
import * as T from 'three'

// The granite domes are split along vertical joints. Several families
// share a local frame so a low granite shoulder can grow into a needle.
const shapes=[
 [1,.993,.964,.931,.882,.771,.74,.619,.466,.38,.254,.153,.052],
 [1,.854,.753,.655,.603,.429,.396,.33,.264,.239,.153,.086,.045],
 [1,.939,.874,.786,.701,.689,.654,.623,.587,.513,.484,.366,.246],
 [1,.839,.713,.641,.583,.689,.693,.642,.591,.544,.46,.33,.276],
 [.351,.409,.71,.896,.819,.836,.867,.761,.69,.537,.512,.387,.224]
]
const levels=[-.048,.037,.176,.306,.461,.498,.67,.781,.879,.923,.956,.989,1]
export function graniteShapes(make,p,id){
 if(id!==5)return
 graniteLintel(make)
 watcher(make)
 make('huangshi5',b=>{
  let R=rng(31916)
  for(let j=0;j<9;j++){
   let a=TAU*j/9,u=.62*R(),x=u*Math.cos(a),z=u*Math.sin(a)
   let r=.126+R()*.254,h=R()*.52+.236
   const P=(k,i)=>[x+Math.cos(k*TAU/7+i*.16)*r*(1-i*.19),[-1,h*.41,h*.813,h][i],z+Math.sin(k*TAU/7+i*.16)*r*(1.11-.226*i)]
   for(let k=0;k<7;k++){
    for(let i=1;i<4;i++)b.quad(P(k,i-1),P(k,i),P(k+1,i),P(k+1,i-1),i===3?'#a67651':'#524c49',.713+.397*R())
    b.quad(P(k,3),P(k+1,3),[x,h+.03,z],[x,h+.03,z],'#ac7643')
   }
  }
 })
 for(let tall of [false,true])for(let type=0;type<shapes.length-(tall?1:0);type++)make((tall?'huangshiCliff':'huangshi')+type,b=>{
  let R=rng(59813+type*717),n=36
  let wall=[],rows=[],tilt=type===1?.226:type===2?-.103:type===3?.159:type===4?.276:.071
  for(let j=0;j<n;j++){
   let a=j/n*TAU,ar=a+.08*(R()-.5)
   const chisel=.927+.063*Math.cos(a*7+.262)+.068*Math.sin(a*4.3)+.086*(R()-.5)
   const crack=j%9===4?.228:j%11===0?.138:R()*.031
   const angle=v=>Math.sign(v)*Math.pow(Math.abs(v),type===4?.63:type===1?.85:.774)
   wall.push({x:angle(Math.cos(ar)),z:angle(Math.sin(ar)),a,r:chisel-crack,crack,wobble:R()-.5})
  }
  let surface=['#5e5257','#665556','#96796b','#9f7966','#c4977b','#463633']
  for(let i=0;i<levels.length;i++){
   const v=levels[i],w=shapes[type][i],row=[]
   for(let j=0;j<n;j++){
    let {x,z,a,r,crack,wobble}=wall[j]
    let e=(r+.033*Math.sin(a*7+v*13)+R()*.042+.043*Math.sin(a*2+v*5))*w
    let u=x*e+tilt*(v-1)+.042*Math.sin(v*8.22)*(1-v)
    let y=v+(1-v)**.51*(.045*Math.cos(a*2-7*v)+.053*wobble+.026*(R()-.5))
    let bevel=.5+.396*Math.cos(a+type)+.29*Math.sin(a*4+type+2*v)+.62*wobble
    let fold=[.166,.232,.104,.161,.089][type]
    let erosion=fold*bevel*(1-Math.pow(v,4))
    y-=v**2*(.026+.036*wobble+.163*crack+erosion+.49*fold*bevel)
    if(tall){
     // On a tall massif only the last few storeys break into pinnacles.
     // Compress the upper profile so the shoulders do not form a needle.
     const cap=[1.517,1.294,1.637,1.53][type]
     y=1-Math.pow(Math.max(.001,1-y),cap)
    }
    row.push([u,y,z*e+.106*Math.sin(v*4.93)*(1-v)])
   }
   rows.push(row)
   if(i===0)continue
   for(let j=0;j<n;j++){
    let k=(j+1)%n,prev=rows[i-1],q=wall[j]
    let dir=Math.cos(q.a-.75),shine=.812+.143*q.wobble+.158*dir+.082*R()
    let tone=q.crack>.146?5:i>10?4:q.wobble<-.314?0:q.wobble>.341?3:2
    b.quad(prev[j],prev[k],row[k],row[j],surface[tone],shine)
   }
  }
  for(let j=0;j<n;j++){
   let row=rows.at(-1),p=[0,1,0],k=(j+1)%n
   b.quad(row[j],row[k],p,p,'#c89871',.72+R()*.32)
   const q=[-.11,-.061,.14]
   b.quad(rows[0][k],rows[0][j],q,q,'#443436')
  }
 })
}

export function graniteInk(map){
 const mat=basic('#fff',{map,vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying float toCrest;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   toCrest=position.y;
  `)
  sh.fragmentShader='varying float toCrest;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 w=siteXYZ;
   vec3 n=normalize(cross(dFdx(w),dFdy(w)));
   float rise=clamp(toCrest,0.,1.);
   float face=dot(normalize(vec3(.72,.91,-.16)),n);
   float sunlit=.68*face+.19*rise+.13*n.y;
   vec2 line=vec2(w.x+.61*w.z+.011*w.y,w.y+.074*w.z);
   vec2 line2=vec2(w.z-.664*w.x+.027*w.y,w.y+.056*w.x);
   // Broad axe strokes at the same scale as the painted scroll. Only
   // the fine broken edges have a tight repeat. Keep the near face light.
   vec3 g=texture2D(map,line*vec2(.021,.0168)).rgb;
   float v=texture2D(map,line2*vec2(.018,.0125)).g;
   float vein=mix(g.r,v,smoothstep(.276,.869,abs(dot(n.xz,vec2(.839,.547)))));
   float flick=texture2D(map,line2*vec2(.122,.072)+.021*g.g).g;
   float soft=texture2D(map,line*vec2(.037,.028)+.026*flick).g;
   float point=texture2D(map,line*vec2(.308,.134)).g;
   float lightness=.67*vein+.194*soft+.136*flick+.059*point;
   float slope=.943+.293*rise+.137*sunlit;
   lightness*=slope;
   vec3 carbon=vec3(.024,.017,.026),gold=vec3(.947,.677,.435);
   vec3 deep=mix(carbon,vec3(.226,.148,.128),smoothstep(.032,.291,lightness));
   vec3 light=mix(vec3(.42,.275,.218),gold,smoothstep(.231,.723,lightness+.15*sunlit));
   vec3 outcrop=mix(deep,light,smoothstep(.183,.694,lightness+.061*point));
   float cut=smoothstep(.14,.35,vein+.079*flick+.053*point);
   float linework=1.-smoothstep(.056,.204,flick);
   outcrop*=.53+.574*cut+.43*point-.32*linework;
   outcrop=mix(outcrop,diffuseColor.rgb,.067);
   vec2 strokeCoord=vec2(line.x-.331*w.y,line2.x+.071*w.y);
   float fiber=texture2D(map,strokeCoord*vec2(.102,.028)+.063*flick).g;
   float brush=1.-smoothstep(.123,.263,.65*fiber+.35*flick);
   outcrop*=.952+.46*fiber-.286*brush;
   float moss=smoothstep(.57,.88,abs(n.y)+.13*flick)*smoothstep(.37,.61,vein*.56+soft*.44);
   float damp=smoothstep(.43,.84,.49*soft+.28*flick+.271*point)*smoothstep(.37,.86,abs(n.y)+.26*fiber);
   outcrop=mix(outcrop,outcrop*vec3(.377,.535,.231),.772*moss+.187*damp);
   diffuseColor.rgb=mix(outcrop,vec3(.663,.517,.437),.51*(1.-smoothstep(.092,.729,rise)));
  `)
 }
 mat.customProgramCacheKey=()=>'huangshanGranite'
 return mat
}

// Stations are set in metres on the centreline. Narrow two-tone fans of
// adjoining slabs form the lotus, while short boulders mark the overlook.
export function massif({t,at,terrain,clear,plants}){
 const R=rng(751361)
 const point=(s,dx,f=0)=>t.sample(s,dx,0,{},f)
 function stone(q,w,high,type,yaw,depth=.89){
  // Anchor below the lower side of the bluff to avoid a visible base.
  let g=terrain.at(q.x,q.z),h0=g-w*.81-3.76
  let h=Math.min(high,h0+w*11.41)
  if(!clear.rim(q,w*1.383+.67)||h<g+.3)return
  at((type<4&&h-h0>w*3.921?'huangshiCliff':'huangshi')+type,{...q,y:h0},yaw,w,h-h0,w*depth)
  return {...q,y:h}
 }
 let last=0
 function crest(s,dx,w,h,type=0,lane=0,count=3,pine=0){
  let q=point(s,dx,lane),a=-q.heading+(dx<0?.516:-.612),height=q.y+h,k=Math.sign(dx)
  let peak=stone(q,w,height,type,a,.756+R()*.374)
  if(!peak)return
  if(pine&&type!==1){
   let sz=(.752+R()*.292)*pine
   at('tree_venerable'+(s%2?0:2),{...peak,y:peak.y-.53},-q.heading-k*.523,-k*sz,sz,sz)
  }
  for(let j=0;j<count;j++){
   let t0=-1+2*j/Math.max(1,count-1),t1=t0+.23*(R()-.5)
   let s1=s+w*t1*(1.19+R()*.333),dx1=dx+k*w*(R()-.896)
   let b=R(),g=w*(.281+.427*b)
   let l=peak.y-Math.min(61,(.363+R()*.719+.49*Math.abs(t1))*w)
   let p=point(s1,dx1,lane)
   let u=stone(p,g,l,j%3===0?2:j%3===1?1:0,a+.855*(R()-.5),.931)
   if(u&&R()<.62){
    let z=4.47+R()*8.78
    if(j%2&&z>7.364)at('tree_cloudPine',{...u,y:u.y-.323},-p.heading-k*(.4+R()*.77),k*z*.098,z*.097,z*.107)
    else at(plants[0],{...u,y:u.y-.69},-p.heading-k*(.4+R()*.77),z*k,z*.864,1)
   }
  }
  last++
  return peak
 }
 const places=[
 [716,-51,19,33,2],[799,-65,31,72],[967,-54,24,48,3],[1144,-79,31,45,0,0,4,1],
 // First crossing. A line of fins rises on the outside, a view down on the inside.
 [1223,62,24,23,1],[1291,-84,43,38,1],[1366,-48,24,19,2,0,3,1.31],
 [1468,91,46,5,0],[1492,-74,37,63,1,0,7],[1562,-112,49,87,0],[1637,-48,21,29,2,0,4,1.61],
 [1774,70,28,51],[1883,54,24,58,2],[2015,59,27,74],[2209,43,21,53,0,0,6],
 // Keep the sightline through the break open.
 [2050,-59,26,28,1,2],[2116,49,19,19,2,2,4,1.221],[2174,-42,21,3,3,2,2,.84],
 [2283,-69,31,42,0,2],[2337,-99,37,67,1,2,5],[2409,-43,18,24,1,2],[2444,63,24,22],
 [2591,-39,16,39,0],[2737,-72,37,79,2],[2804,-42,21,38,1],[3039,-52,25,62],
 [3092,-72,27,72],[3277,45,19,47,1],[3389,78,39,63],
 // Hundred-step ascent, ring of boulders around the stone beam.
 [3509,-63,30,2,0],[3660,-51,21,39,1],[3723,-78,42,61,2,0,4,1.1],
 [3789,-133,56,91,0,0,6],[3961,80,29,38,0],[4044,-41,17,29,2,0,1,1.46],
 [4121,67,28,47,1],[4180,114,42,27,0],[4273,-55,24,51,0],[4352,-89,37,83,2],
 [4501,-66,29,78,0],[4549,-81,33,89,1],[4587,-45,20,51,1],[4669,62,24,39,0],
 [4811,57,29,63,0],[4916,45,17,39,3],[4948,-59,27,31,2,0,3,1.31],[5058,73,34,71,1],
 [5281,-64,27,38,2,0,2,1.59],[5408,-89,33,67,0],[5491,-58,23,41,1],
 [5343,61,27,38,0,4],[5441,74,37,62,1,4],[5598,-102,48,52,2,4],
 [5787,-51,23,47,2],[5901,-71,28,63,0],[5994,-52,25,47,2,0,5,1.71],
 // Sea of pines. Some summits are lower than the wooden gallery.
 [6081,49,22,17,0],[6145,71,29,25,1],[6195,-114,56,53,0],[6296,-68,39,33,2,0,2,1.75],
 [6395,-101,48,55,1],[6476,-51,20,16,3,0,3,1.24],[6596,85,42,33,0],
 [6651,117,53,72,1],[6722,61,32,31,2,0,1,1.49],[6831,-76,38,51,0],
 [6957,46,21,24,2,5,3,1.777],[7016,-43,18,23,1,5],[7091,51,25,53,1,5],
 [7214,64,31,41,0,5],[7304,-79,34,81],[7335,-42,21,41,2],[7524,-49,23,46,1],
 [7606,-64,31,66],[7741,-87,32,56,2,0,3,1.52],[7916,62,23,41,0],[8072,62,31,52],
 [8182,95,41,84,1],[8275,51,22,29,2,0,2,1.12],
 // Low shoulders only under the rising sun.
 [8370,94,48,24,0],[8454,-63,26,23,1],[8611,89,38,36,1],
 [8633,-57,26,12,2,6,2,1.46],[8790,-113,46,18,0,6],[8926,-63,25,9,2,6],
 [8777,66,29,18,0],[9084,-92,46,74],[9133,-42,18,45,2],[9241,-71,34,51,0],
 [9430,79,32,54,1],[9553,58,24,47]
 ]
 for(let p of places)crest(...p)
 // The boulder rests on a square joint more slender than its head.
 for(let [s,x,w,h] of [[3998,-36,17,17]]){
  let q=point(s,x),p=stone(q,w,q.y+h,2,-q.heading+.64,.844)
  if(!p)continue
  let z=w*.487
  at('huangshi4',{...p,y:p.y-.477},-q.heading+.525,z,z*1.793,z*.668,-.138,.013)
  let k=Math.sign(x)
  at('tree_venerable1',{...p,x:p.x+k*.35*w*q.right,y:p.y-w*.12,z:p.z+k*.35*w*q.sin},-q.heading+.38,k*.987,1.034,.91)
  for(let j of [-1,1]){
   let side=point(s+j*w*.719,x+k*w*.113)
   let shoulder=stone(side,w*.55,q.y+h*(j===1?.21:.411),3,-q.heading+.174,.881)
   if(shoulder)at('tree_cloudPine',{...shoulder,y:shoulder.y-.631},-q.heading-j*.39,1.326)
  }
 }
 return {stone,crest}
}
