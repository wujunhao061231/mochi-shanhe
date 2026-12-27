import * as T from 'three'
import {rng,mix,smooth} from '../data.js'
import {basic} from '../util.js'
import {inscription} from './inscribed.js'
import {wellOfLight} from './sunbeams.js'
import {piece} from './fabrication.js'
import {local} from '../portals.js'

const both=[-1,1]
const rifts=[[115,128,-1],[161,176,1],[204,222,-1]]
function insideRift(d){
 return rifts.find(([l,h])=>d>l&&d<h)
}
function lightAt(d){
 let delta=Math.min(d-78,253-d)
 for(let [l,h] of rifts)delta=Math.min(delta,Math.max(l-d,d-h))
 return .23+.75*(1-smooth(delta,-1.01,16))
}
function grottoRock(rock,light){
 let m=basic('#fff',{map:rock.map,side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   vec3 w=siteXYZ;
   vec3 n=normalize(cross(dFdx(w),dFdy(w)));
   vec2 a=vec2(w.x-.81*w.z-.231*w.y,w.y*.841+w.z*.18);
   vec2 b=vec2(w.z+.62*w.x-.11*w.y,w.y-w.z*.031);
   float rough=texture2D(map,b*.046).r;
   float wet=texture2D(map,a*.039).r;
   float band=mix(rough,wet,.43+.4*dot(n.xz,vec2(.654,.735)));
   float stroke=texture2D(map,b*vec2(.196,.068)+wet*.041).r;
   float chip=texture2D(map,w.xz*.221+a*.23).g;
   float body=.61*band+.23*stroke+.16*chip;
   vec3 tint=mix(vec3(.211,.221,.276),vec3(1.586,1.281,1.022),smoothstep(.174,.734,body));
   tint*=.847+.49*wet;
   float gold=smoothstep(.788,.943,stroke+.168*chip);
   diffuseColor.rgb*=tint*(.77+.369*chip+.13*dot(n,vec3(.47,.62,-.25)));
   diffuseColor.rgb+=vec3(.084,.06,.027)*gold*(.77+.442*band);
  `)
 }
 m.customProgramCacheKey=()=>'aoyu-fissure'
 return light.receive(m)
}

// The inner and outer surfaces share the same ring indices. At a break
// in the crown the two edges join, so all the openings have thickness.
function vault(o,sample){
 const {rock,light}=o,R=rng(718953),rows=[]
 let first=78,last=253,segments=91
 for(let j=0;j<=segments;j++){
  let d=mix(first,last,j/segments),p=sample(d),light=lightAt(d)
  const lip=smooth(Math.min(d-first,last-d),0,13)
  const rim=.41*R()+.46*Math.sin(d*.632)+.52*Math.sin(d*.217)
  const h=13.721+.86*rim+1.11*Math.sin(d*.127)-1.37*lip
  let wall=p.width+1.659+.724*rim+1.113*(1-lip),tilt=.319*Math.sin(d*.76)
  let recess=1.044*Math.sin(d*.307)+1.183*Math.sin(d*.204+.6)
  let weight=2.44+R()*1.038+1.23*Math.sin(d*.141)
  const point=(x,y,along)=>{
   let q=local(p,x,y+x*p.bank,along)
   return [q.x,q.y,q.z]
  }
  let low=[],upper=[]
  for(let i=-11;i<=11;i++){
   let v=Math.abs(i),k=Math.sign(i)
   let s=[0,.196,.36,.529,.697,.841,.928,1,1.047,1.019,1.076,1.04][v]
   let y=[1,.948,.939,.818,.825,.723,.623,.49,.304,.148,-.137,-.781][v]
   let x=k*(s*(wall+.27*Math.sin(.182*d+.417*i))+.131*R())+tilt
   if(v>5)x=k*Math.max(p.width+1.081,x*k)
   let Y=h*y+.641*R()+Math.sin(d*.421+.401*i)*.423
   let shift=.372*R()+.327*Math.sin(i*3.13+d*.236)
   if(j===0||j===segments)shift*=2.376
   low.push(point(x,Y,shift))
   let slab=k<0?weight:weight*1.293
   let back=k*(s*(wall+slab)+.711*R())+tilt
   let cut=3.29*Math.sin(d*.071+.032*i)+1.51*Math.cos(d*.316+.043*i)+.923*Math.sin(d*.623)
   let mould=smooth(v,0,3)*(1-smooth(v,6,9))
   let top=Y+(v<=5?6.24:4.7)-.206*v+recess+R()*1.443+mould*Math.max(-1.07,cut*1.82)
   if(v>=9)top=Y-5.771
   upper.push(point(back,top,shift+(R()-.5)*1.431))
  }
  rows.push({d,low,upper,light})
 }
 let open=(j,i)=>{
  if(j<0||j>=segments)return true
  let p=insideRift((rows[j].d+rows[j+1].d)*.5)
  return p&&i>=8+p[2]&&i<14+p[2]
 }
 const m=grottoRock(rock,light)
 piece(o,'naturalWindow',b=>{
  for(let j=0;j<segments;j++){
   let a=rows[j],c=rows[j+1],l=a.low,u=a.upper,v=c.low,w=c.upper
   for(let i=0;i<22;i++){
    if(open(j,i))continue
    const k=i+1
    const cross=Math.abs(i-10.5)
    let hue=R()<.351?'#96765d':R()<.597?'#776260':'#715957'
    let shade=a.light*(.833+R()*.233)+.061
    if(cross>7)shade+=.146
    b.quad(l[i],l[k],v[k],v[i],hue,shade)
    b.quad(u[i],u[k],w[k],w[i],cross<3&&R()<.351?'#77743b':'#ac8873',.781+.384*R())
    if(open(j-1,i))b.quad(l[i],l[k],u[k],u[i],'#907565',.849+.137*R())
    if(open(j+1,i))b.quad(v[i],v[k],w[k],w[i],'#ac8469',.931)
    if(open(j,i-1))b.quad(l[i],v[i],w[i],u[i],'#ac8369',.912)
    if(open(j,i+1))b.quad(l[k],v[k],w[k],u[k],'#725c4f',.786)
   }
  }
 },m)
}

export function skyWindows(o){
 const {t,clear,at,lights,ridge}=o
 const f=t.forks[2],S=d=>f.s+d/f.scale,sample=(d,x=0,h=0)=>t.sample(S(d),x,h,{},3)
 vault(o,sample)
 for(let [a,b] of [[78,115],[128,161],[176,204],[222,253]]){
  let extent=(b-a)*.5/f.scale
  t.shelters.push({s:S((a+b)/2),route:3,back:extent,front:extent,h:10.47})
 }
 const R=rng(28351)
 let shafts=[]
 for(let [a,b,k] of rifts)shafts.push([sample((a+b)/2),k*.936,.16,15.31,5.32+R(),(b-a)*.716,-1.96,-3.843])
 wellOfLight(o,shafts,'#ffd198',.362)
 for(let [i,d] of [74,89,105,133,149,168,188,204,231,246,258].entries()){
  let k=i%2===0?1:-1
  for(let side of i===0||i===10?both:[k]){
   let q=sample(d,side*(sample(d).width+.692),.091)
   at('stoneLamp',q,-q.heading,.817)
   lights.push({...q,y:q.y+2.34})
  }
 }
 // Secondary granite joints descending from the escarpment. The gap
 // closing on the left is where the shortcut rejoins the open hillside.
 for(let [d,x,w,h,kind,pine] of [
  [78,13.7,6.37,21,2,1],[99,18,9.5,33,1],[142,25,13,29,0],[175,25,14,38,1,1.254],
  [200,16,8.23,23,2],[225,22,11.19,27,1],[250,14.7,7.1,23,2,1.337],
  [87,-11,4.1,16,3],[108,-16,7.96,26,2,1.035],[127,-21,11.6,32,1],
  [142,-18,8.2,24,0],[157,-15,6.8,23,2],[182,-13,5.2,19,3,.831],
  [231,-8.98,2.76,15,1],[280,21,9.121,23,0,1.33]
 ]){
  let q=sample(d,x)
  let top=ridge.stone(q,w,q.y+h,kind,-q.heading+R(),.916)
  if(top&&pine)at('tree_cloudPine',{...top,y:top.y-.47},-q.heading,Math.sign(x)*pine,pine,pine)
 }
 for(let d=78;d<=253;d+=3.41+R()*3.26){
  for(let k of both){
   const size=1.107+R()*1.42
   let p=sample(d,k*(sample(d).width+1.366*size+1.21))
   if(!clear.rim(p,size*1.332+.266))continue
   ridge.stone(p,size,p.y+6.742+R()*10.106,R()>.36?0:2,-p.heading+R()*.728,1.34)
  }
 }
 for(let [d,x,w,h,i] of [[83,-12,4.765,23,0],[115,-15,6.444,25,3],[171,-17.3,8.32,27.5,1],[183,-17,6.31,14.44,2],[195,-14,5.68,24,3],[209,-11,4.65,16,2],[229,-11,3.27,16,1],[244,-11,2.88,12,2]]){
  let p=sample(d,x)
  let top=ridge.stone(p,w,p.y+h,i,-p.heading,.972)
  if(top&&i!==1)at('tree_cloudPine',{...top,y:top.y-.91},-p.heading-.321,.916)
 }
 for(let [d,x,y,z] of [[192,-10.82,10,1.823],[233,-10.68,10.1,1.151],[244,-10,9.2,1.671],[179,-7.2,6,.82]]){
  let p=sample(d,x,y)
  at('rockRoots',p,-p.heading-1.493,z,z,z)
 }
 // Keep the hand-cut writing near the split on a broad, low boulder.
 inscription(o,sample(64,10.52,-.37),'鳌鱼洞',1,6.26,11.341,'#ffce77','山',.461,'#73514b')
 inscription(o,t.sample(4352,16.97,-.31),'莲峰',1,7.117,11.27,'#bd3922','墨',.649,'#c8ac8d')
 inscription(o,t.sample(5897,-15.341,-.31),'松海',-1,5.361,8.49,'#ffc867','山',.712,'#66453b')
}
