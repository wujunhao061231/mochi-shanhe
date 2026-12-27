import * as T from 'three'
import {basic} from '../util.js'
import {rng,smooth,mix,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {buildPart} from './movingPart.js'
const {sin,cos,sqrt,min,max,abs,pow}=Math
const canyon=['#74433e','#b5603c','#bd704d','#d08a5a','#e6aa6e','#d38659','#884340','#9e5140','#8c4838','#c5764f','#f1b36d','#eca569','#af6251','#854040','#ac614a','#cd794c','#e9a86a','#a45943','#743c3a','#d98f55','#f5c77d','#ffd884']
const shelf=[0,.034,.059,.108,.175,.256,.286,.301,.326,.387,.417,.457,.553,.574,.593,.656,.683,.743,.762,.833,.887,.943,1]
const E=[-.38,.128,.263,.339,.743,.286,.17,-.181,.073,.44,.783,.84,.538,.18,.141,.45,.698,.371,-.079,.176,.426,.37,-.34]
const sp=(u,p)=>Math.sign(u)*pow(abs(u),p)

// Exposed strata are built across and through the gap. Follow each
// fold around the leeward return, leaving an eroded underside.
function crown(b,id){
 let R=rng(67311+329*id)
 const n=111,m=shelf.length-1
 let bed=[]
 for(let i=0;i<=n;i++){
  let x=36*(i/n*2-1),u=x/36
  const cap=2.17*cos(.231*x-id)+1.351*sin(.382*x+id)+.373*R()
  const z=2.64*sin(x*.176+id*2.147)+.121*x
  const edge=1+.071*sin(.468*x)+.101*cos(.796*x+.446)+.024*(R()-.5)
  const low=id?16.938-.413*x+.311*sin(.29*x)-.497*R():21.367-4.669*smooth(abs(x),0,16)-.426*sin(.418*x)-.54*R()
  const h=low-8.67*smooth(abs(x),11.14,27.48)
  const wind=id?-.39:.067
  const H=26.916+id*1.8+6.17*abs(u)+cap+wind*x
  let cuts=[]
  for(let j=0;j<=m;j++){
   const ly=shelf[j],M=E[j]
   const cl=smooth(abs(u),.64,1)
   let rung=mix(h,H,ly)+.263*sin(x*.421+ly*2.19)+.14*(R()-.5)
   let lip=(7.42+2.842*cl+M*1.633)*edge
   let dx=x+.39*sin(ly*5.94+u)+.215*sin(x*.693)
   const points=[]
   for(let k of [-1,1]){
    let Z=z+k*(lip+.28*cos(x*.674+ly*7+1.117*k)+.581*R())
    points.push([dx+.24*R(),rung+.193*k+.291*R(),Z])
   }
   cuts.push(points)
  }
  bed.push(cuts)
 }
 for(let i=0;i<n;i++){
  const S=bed[i],U=bed[i+1],seam=.89+.12*R()-.154*(R()<.16)
  for(let j=0;j<m;j++)for(let k=0;k<2;k++){
   let shade=(.813+.14*k+.07*R())*seam*(1+.243*(E[j]-E[j+1]))
   b.quad(S[j][k],U[j][k],U[j+1][k],S[j+1][k],canyon[j],shade)
  }
  for(let j of [0,m]){
   const c=j===0?'#733736':'#ffcd7e'
   b.quad(S[j][0],S[j][1],U[j][1],U[j][0],c,seam)
  }
 }
 for(let row of [bed[0],bed[n]])for(let j=0;j<m;j++)b.quad(row[j][0],row[j][1],row[j+1][1],row[j+1][0],canyon[j],.809)
}
// Multiple, slightly offset plates form the base and taper into a
// steep windward wall. Narrow cuts keep their angle from foot to cap.
function pier(b,x0,z0,w,h,d,seed,lean,cap=false){
 const R=rng(14667+seed),M=cap?31:51
 let u0=R()*5
 const points=[]
 for(let i=0;i<M;i++){
  let a=TAU*(i+.338*R())/M,l=.062*R()+.068*cos(a*3.0+u0)+.041*sin(a*7+.281)
  const r=1+l-.061*sin(a*3+u0)*sin(a*8.0+u0)
  points.push([sp(cos(a),.81)*r,sp(sin(a),.76)*r*(1-.198*cos(a)),.014*R()+.036*sin(4*a+u0)+.014*sin(11*a),.13*sin(a*5+u0)])
 }
 let rows=shelf.map((v,j)=>points.map(([x,z,a,edge],i)=>{
  let r=.955-.286*v+.096*sin(v*6.43+u0)+.069*E[j]+.037*sin(i+v*19.41)
  r*=1-.341*smooth(v,.822,1)
  let X=x*(r+edge*.45)*w+w*lean*v
  let y=(v+.043*x*v+.018*cos(u0+v*11.47)+a-.047)*h-.194*z
  let Z=z*d*(r+edge)+.123*sin(4.173*v)
  return [x0+X,y-4.25,z0+Z]
 }))
 for(let i=0;i<M;i++){
  let n=(i+1)%M,light=.91+.071*sin(u0+i*.67)+R()*.081
  for(let j=0;j<rows.length-1;j++){
   let r=rows[j],t=rows[j+1]
   let shade=light*(.94+.082*R()-.225*(E[j+1]-E[j]))
   b.quad(r[i],t[i],t[n],r[n],canyon[j],shade)
  }
  let top=[x0+w*lean,h-1.942,z0]
  b.quad(rows.at(-1)[i],rows.at(-1)[n],top,top,'#f5c881',light)
 }
}
export function ochreSpan(o,g){
 let id=g.index,p=o.t.sample(g.s)
 const arch=buildPart(o,'geologicSpan'+id,b=>{
  crown(b,id)
  for(let k of [-1,1]){
   const reverse=id===0?k<0:k>0
   pier(b,k*24.741,-2.4*k,8.76,id?k<0?61:22:reverse?43.77:38.921,16.416,111*id+k,-k*.211)
   pier(b,k*31.491,9,10.38,id?k<0?43.871:21.391:32.041,9.381,62*id+k+852,-k*.61)
   pier(b,k*21.628,11.163,6.232,id?k<0?37:13.369:k===1?23.71:14.169,8.983,497+438*id+k,.056)
   pier(b,k*19.131,-12.613,4.621,27.13,8.63,94+17*id+k,k*.261,true)
   if(!id||k<0)pier(b,k*21.91,19.561,6.379,id?29.7:k<0?20.71:11.976,6.371,747+546*id+k,.34*k,true)
   let R=rng(71342+id*1231+k)
   for(let j=0;j<13;j++){
    let z=-23.38+j*4.738+1.439*R()
    let x=13.47+R()*3.171+.03*abs(z)
    let w=min(x-11.881,1.32+2*R())
    if(z>28)x+=.11*(z-28)
    let high=R()*(1-smooth(z,12,31))+R()*.37
    pier(b,k*x,z,w,5.441+high*8.71,3.64+R()*2.837,8314+id*973+j*28+k,.17*k,true)
   }
  }
  // Blend sediment beds continuously into the cut face. Strong bands
  // belong only to thin resistant ledges.
  for(let i=0;i<b.c.length;i+=3){
   let y=b.v[i+1],x=b.v[i],z=b.v[i+2]
   // 石窟外口沿右肩收窄，藏起后排柱脚和车道之间的交叠。
   if(id===1&&x>0)b.v[i]+=.957*smooth(x,5.4,10.5)*(1-smooth(y,3.6,15.5))
   // 柱脚沿真实弯心铺开。上方砂岩保持整块横梁，洞内不露出侵入车道的棱角。
   const lane=o.t.sample(g.s-z,x),dx=lane.x-p.x,dz=lane.z-p.z
   const w=1-smooth(y,5,18)
   b.v[i]+=(dx*p.right+dz*p.sin-x)*w
   b.v[i+2]+=(-dx*p.sin+dz*p.right-z)*w
   let fog=smooth(y,-2,32),glow=.973+.172*sin(x*.241+y*.456-z*.09)+.093*cos(y*.842+.071*z+.092*x)
   let warm=sin(y*.177+.341*x-.169*z)*.096
   let dark=(.961+.116*fog)*(1-.223*smooth(-abs(x),-22,-9))
   b.c[i]=(.16*b.c[i]+(.627+.061*id+warm)*glow)*dark
   b.c[i+1]=(.118*b.c[i+1]+(.264-.036*id+warm*.641+.058*fog)*glow)*dark
   b.c[i+2]=(.152*b.c[i+2]+(.132+.012*id+warm*.38+.033*fog)*glow)*dark
  }
 },o.canyonInk,294)
 o.at(arch,p,-p.heading)
}

export function ironLayers(o){
 const m=basic('#fff',{map:o.paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 vRock=siteXYZ;
   vec3 plane=normalize(cross(dFdx(vRock),dFdy(vRock)));
   float top=abs(plane.y);
   vec2 chip=vec2(vRock.x+vRock.z*.697,vRock.y+top*.381*(vRock.x-vRock.z));
   float dx=chip.x+.125*sin(vRock.y*.432);
   vec3 glaze=texture2D(map,vRock.xz*.0134+vec2(.0171,.0237)*vRock.y).rgb;
   vec3 grout=texture2D(map,chip*vec2(.136,.0317)+glaze.rg*.311).rgb;
   float fold=vRock.y+.07*vRock.z+.266*sin(dx*.216)+glaze.g*1.316+grout.r*.33;
   vec3 hueSand=texture2D(map,vec2(.0241*dx,fold*.426)).rgb;
   float ash=texture2D(map,vec2(dx*.94,.53*fold)+grout.rg*.127).r;
   float iron=(.67+.33*sin(fold*2.16+1.591*grout.r))*(.49+.511*cos(fold*.618));
   float fissure=1.-smoothstep(.16,.443,grout.g-.116*glaze.r+.066*ash);
   float etched=pow(1.-smoothstep(.04,.49,abs(sin(3.9*fold))),3.)*(1.-smoothstep(.112,.584,fwidth(fold)));
   vec3 vivid=diffuseColor.rgb*(.52+.413*glaze+.369*grout+.317*hueSand+.264*ash);
   vivid*=mix(vec3(.821,.691,.831),vec3(1.12,1.21,1.09),iron);
   vivid*=1.-.476*fissure*(1.-top*.761)-etched*.192;
   vivid+=vec3(.044,.029,.034)*(1.-iron)+vec3(.34,.216,.085)*pow(hueSand.r,3.11)*(.391+grout.g);
   diffuseColor.rgb=vivid*(.93+.138*top);
  `)
 }
 m.customProgramCacheKey=()=>'rose-cut-hand'
 return o.light.receive(m)
}
