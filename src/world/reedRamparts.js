import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,smooth,mix,clamp} from '../data.js'
import {piece} from './fabrication.js'
import {beam} from './toolkit.js'
import {skin} from '../craft.js'
import {buildPart} from './movingPart.js'
const {cos,sin,pow,abs,floor,min,max}=Math
const fade='#eab96f',light='#f3ce83',gold='#eda351',clay='#d78d56',rust='#b3663d',dark='#8d4c34',wine='#701f18',coal='#56311e',straw='#ffc968'
const hues=[clay,'#dc9657','#db914f','#cf8048','#e8a467','#d48a51','#cf8050','#e8a369','#e29b68']
const pale=[fade,gold,light,'#edb46d','#fabf6d']
const shrub=(x,p)=>Math.sign(x)*pow(abs(x),p)
function dustInk(o){
 const mat=basic('#fff',{side:T.DoubleSide,vertexColors:true,map:o.paper})
 mat.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 F=siteXYZ;
   vec3 N=normalize(cross(dFdx(F),dFdy(F)));
   float high=abs(N.y);
   float across=F.x*.853+F.z+high*(F.z*.38-F.x*.2);
   vec2 hat=vec2(across*.0613,F.y*.19+F.x*.005);
   float pulp=texture2D(map,hat*.561).r;
   float tones=texture2D(map,hat*vec2(2.741,1.247)+pulp*.063).g;
   float flecks=texture2D(map,hat*vec2(7.36,4.268)).b;
   float grain=texture2D(map,hat*vec2(14.11,34.6)+.241*pulp).r;
   float dryField=.4*pulp+.32*tones+.172*flecks+.108*grain;
   float crack=(1.-smoothstep(.03,.283,tones+.143*pulp))*(1.-high);
   float stratum=F.y+.283*pulp+.122*flecks+.162*sin(.417*across);
   float silt=texture2D(map,vec2(.058*across,stratum*1.721)).r;
   float asperity=sin(stratum*9.731-.871);
   float course=1.-smoothstep(.18,.47,abs(asperity+.16*(flecks-.5)));
   float toneLand=.392+.761*dryField+.341*silt+.182*grain;
   diffuseColor.rgb*=vec3(.97,.93,.918)*toneLand*(1.-.413*crack-.222*course*(1.-smoothstep(.13,.62,fwidth(stratum))));
   diffuseColor.rgb+=vec3(.263,.193,.127)*high*(.367+.48*tones);
  `)
 }
 mat.customProgramCacheKey=()=>'cobCourse'
 return o.light.receive(mat)
}
function bank(o,s,k,z){
 let p=o.t.sample(s,k*z)
 p.y=o.terrain.at(p.x,p.z)
 return p
}
function mound(o,mat,s0,len,dist0,dist1,index,H){
 let R=rng(1316+218*index)
 let n=Math.ceil(len/1.37),m=16+index%5
 const rows=[]
 const warp=q=>.318*sin(q*.221+index)+.424*cos(q*.611)
 const root=(s,d)=>{
  let p=o.t.sample(s,-d)
  p.y=o.terrain.at(p.x,p.z)
  return p
 }
 for(let i=0;i<=n;i++){
  const u=i/n,s=s0+u*len
  const f=smooth(u,0,.13)*(1-smooth(u,.829,1))
  const grade=H*(.932+.18*sin(.217*s+index)+.131*cos(.391*s))*(.337+.663*f)
  const top=1.178*R()+grade*(1-.463*smooth(sin(.263*s+.533*index),.541,.982))
  const d=mix(dist0,dist1,u)+warp(s)*.727
  const a=root(s,d),cut=pow(R(),7)*.473
  let sides=[]
  for(let k of [-1,1]){
   const strip=[]
   for(let j=0;j<=m;j++){
    let v=j/m
    let w=mix(4.431,2.332,v)-1.136*smooth(v,.842,1)+.376*cos(7.923*u+index)+.211*sin(.82*j+s)+.178*R()
    w-=cut*smooth(v,.53,1)
    let offset=v*v*warp(s*.46)*1.31
    let height=mix(-5.7,top,v)+.124*sin(v*18+s*.206)+.111*R()
    strip.push([a.x+(w*k+offset)*a.right+.186*R(),a.y+height,a.z+(w*k+offset)*a.sin+.172*R()])
   }
   sides.push(strip)
  }
  rows.push(sides)
 }
 const q=piece(o,'westStoneCourse'+index,b=>{
  for(let i=0;i<n;i++){
   let f=rows[i],g=rows[i+1]
   let wash=.951+.108*R()+.083*cos(i*.619)
   for(let k of [0,1]){
    for(let j=0;j<m;j++){
     let tone=wash*(.912+.122*k+.087*R())
     b.quad(f[k][j],g[k][j],g[k][j+1],f[k][j+1],hues[(j+index)%9],tone)
     if(j<5||k===0||R()>.27)continue
     // Split ends of reeds poking from between gravel lifts.
     for(let h=0;h<3;h++){
      let w=R(),x=f[k][j].map((v,n)=>mix(v,g[k][j][n],w))
      let phi=R()*TAU
      beam(b,[x[0]-.173,x[1],x[2]],[x[0]+.543*cos(phi),x[1]+.149+.163*R(),x[2]+.619*sin(phi)],.043,pale[(R()*5)|0],.024,3)
     }
    }
   }
   b.quad(f[0][m],f[1][m],g[1][m],g[0][m],fade,wash)
  }
  for(let i of [0,n]){
   let f=rows[i]
   for(let j=0;j<m;j++)b.quad(f[0][j],f[1][j],f[1][j+1],f[0][j+1],clay,.737+.179*R())
  }
 },mat)
 q.reach=268
}

function torch(o,mat,s,k,dist,h,w,i){
 const R=rng(7318+336*i),p=bank(o,s,k,dist)
 const n=68,m=Math.ceil(h/.621),angles=[]
 for(let a=0;a<n;a++){
  let th=TAU*(a+.31*R())/n
  let x=shrub(cos(th),.416),z=shrub(sin(th),.463)
  angles.push({th,x,z,cut:.163*R()**3+.013*cos(th*9)+.026*sin(17*th+.512),y:.63*R()+.371*cos(th*7.16)+.47*sin(th*3.5)})
 }
 let rows=[]
 for(let j=0;j<=m;j++){
  let v=j/m
  let a=smooth(v,.83,.982)
  rows.push(angles.map(({th,x,z,cut,y})=>{
   let r=1.217-.433*v-.031*sin(7.51*v)-.061*a+.163*(1-smooth(v,.18,.431))
   r+=.021*sin(v*21.26+th)-cut*(.133+.891*a)+.022*R()
   let dy=y*(.361+.764*a)+.1*R()-.76*x*v
   return [w*x*r+.218*sin(6*v+th),mix(-8.5,h,v)+dy,w*z*r+.161*cos(9*v+th)]
  }))
 }
 const post=buildPart(o,'reedWatch'+i,b=>{
  for(let j=0;j<m;j++){
   for(let l=0;l<n;l++){
    let r0=rows[j],r1=rows[j+1],u=(l+1)%n
    let occlusion=.741+.217*(j/m)+.186*R()-.312*angles[l].cut
    b.quad(r0[l],r1[l],r1[u],r0[u],hues[(j+i)%9],occlusion)
    if(j<6||j%3!==1)continue
    let b0=r0[l],b1=r0[u]
    const reed=(x,h,z)=>[x*1.012,h+.042,z*1.012]
    beam(b,reed(...b0),reed(...b1),.056,j%2?gold:fade,.047,3)
    if(R()>.848){
     let t=R()
     let end=b1.map((v,n)=>mix(v,b0[n],t))
     beam(b,end,[end[0]*1.134,end[1]+R()*.269,end[2]*1.129],.041,straw,.022,3)
    }
   }
  }
  let rim=rows.at(-1)
  for(let l=0;l<n;l++)b.quad(rim[l],rim[(l+1)%n],[0,h-.262,0],[0,h-.262,0],fade,.89+.11*R())
  for(let k of [-1,1]){
   for(let j=-2;j<=2;j++){
    let x=j*w*.227
    const r=.814*w
    for(let dy of [-5.13,-3.02]){
     let y=h+dy
     b.prism(x,y,k*r,.273,.298,.21*w+1.543,coal)
     b.prism(k*r,y,x,.21*w+1.541,.382,.301,coal)
    }
    if(R()>.45)b.clad(skin.wall,x,h-1.256,k*.53*w,1.316,1.639+1.3*R(),1.195,clay,.921,.683)
    if(R()>.44)b.clad(skin.wall,k*.53*w,h-1.349,x,1.341,1.735+1.449*R(),1.183,rust,.962,.672)
   }
  }
  for(let j=0;j<4;j++){
   let dir=j*PI*.5-.371,dx=cos(dir),dz=sin(dir),s=.618*w
   b.clad(skin.wall,dx*s,h-3.072,dz*s,1.41+R(),3.316+R(),1.612+R(),clay,.927,.747)
  }
  b.clad(skin.wall,0,h-.713,0,w*.721,1.47,w*.691,dark,.981,.846)
  for(let j=0;j<15;j++){
   let a=j*2.41+R()*.33,x=cos(a),z=sin(a)
   beam(b,[1.991*x,h+.577,1.991*z],[.601*x,h+1.568+1.567*R(),.623*z],.278,j%2?coal:rust,.178,7)
  }
 },mat,327)
 o.at(post,p,-p.heading+.13)
 return {...p,y:p.y+h+2.178}
}

export function reedPass(o){
 const mat=dustInk(o)
 for(let [i,a] of [[621,91,48,36,7.06],[719,81,34,31,9.79],[803,57,31,34,6.31],[861,29,35,36,4.11],[903,74,-43,-45,6.97],[980,79,-43,-47,4.23],[1062,41,-47,-49,5.41]].entries()){
  mound(o,mat,a[0],a[1],a[2],a[3],i,a[4])
 }
 return [[714,-1,35.221,17.371,7.643,1.196],[925,1,44.61,16.33,7.348,.947],[1068,1,45.829,9.271,6.72,.814]].map(([s,k,d,h,w,scale],i)=>({...torch(o,mat,s,k,d,h,w,i),s,scale}))
}
