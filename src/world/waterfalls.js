import * as T from 'three'
import {basic,geom,mesh,texture,imgs,PI,TAU,canvas} from '../util.js'
import {clamp,mix,rng,smooth} from '../data.js'
import {fallsCliffs} from './mapleFalls.js'
import {relief} from './toolkit.js'

// Side view. Negative Z is deep inside the rock. The columns define the
// height and the edge of each pool, followed by a few metres of calmer water.
const ledges=[[43,-6.7],[28,-2.7],[11,4.4],[-1,11.1]]
const slate=['#325e5d','#376862','#57927c','#66a696','#7eaa77','#2c737c','#988662']
const others=[
 ['#3f543e','#6b7458','#776e51','#939d64','#798a4e','#515b4c','#aea365'],
 ['#433e54','#5a5169','#62546b','#91839d','#a4939e','#716777','#af9492']
]
const falls=[
 // distance, side offset, base relative to road, width, height, yaw, road
 [[3020,46,-4,1.24,1.235,.34,0],[3383,-38,-3,1.03,.861,-.687,0],[3440,-49,-4,.767,1.193,-.455,0],[3896,-49,-4,1.36,1.087,-.656,0]],
 null,null,null,[[2584,-35.67,-.718,.825,.963,-.814,0]],
 null,
 null,
 null,
 null,[[10359,45,-5,.87,.729,-.211,6]]]
const runout=[2.67,4.74,4.47]
const branches=[
 [[-1,4.31,.272],[-5.79,.936,.612],[3.51,.891,.396]],
 [[-4.04,3.64,.17],[1.22,4.26,.273],[5.428,1.613,.08],[7.127,.617,.061]],
 [[-6.51,1.734,.421],[-3.533,2.931,.268],[2.67,6.041,.273],[7.014,1.652,.153]]
]
export function fallsModels(make,p,id){
 if(id===5)return fallsCliffs(make,p,id)
 if(!falls[id])return
 const C=id===0?slate:others[id===7?1:0]
 make('spireFalls',b=>{
  let R=rng(34795)
  const face=(x,y,z,w,h,d,n,layer=0)=>{
   const rugged=w>2.97
   if(rugged)n+=16
   let rows=rugged?[-.28,-.076,.173,.191,.268,.339,.371,.44,.467,.517,.681,.714,.796,.845,.873,.908,.961,.987,1]:[-.29,.097,.476,.72,.823,.906,.976,1],cyl=[]
   let ring=Array.from({length:n},(_,i)=>.91+R()*.141+.045*Math.sin(2.38*i))
   let tilt=R()-.51
   for(let l=0;l<rows.length;l++){
    let v=rows[l],a=[]
    for(let j=0;j<n;j++){
     let k=TAU*j/n,r=(ring[j]+.144*R())*(l===7?.313:l===6?.668:l===5?.849:l===4?.988:1)
     if(rugged){
      let shoulder=.083*Math.cos(3*k+1.173*v)+.041*Math.sin(7*k-.641*v)
      let plate=.044*Math.sin(21.4*v)+.055*Math.cos(39.7*v+.731)
      r=(ring[j]+.12*R()+shoulder+plate)*(1-.11*v-.757*smooth(v,.71,1.061))
      k+=.073*Math.sin(9.37*v)
     }
     a.push([x+w*(r*Math.cos(k)+tilt*(v-.37)*.31),y+h*(v-(rugged?.019:.062)*R()),z+d*r*Math.sin(k)])
    }
    cyl.push(a)
   }
   for(let j=0;j<n;j++){
    let k=(j+1)%n
    for(let l=0;l<rows.length-1;l++){
     let r=cyl[l],s=cyl[l+1],tone=l===6?4:l===5&&j%2?5:(l+j)%6===2?6:l===3?1:2
     b.quad(r[j],r[k],s[k],s[j],C[tone],.847+.341*R()+.1*layer)
    }
    let top=cyl.at(-1)
    b.quad(top[j],top[k],[x,y+h,z],[x,y+h,z],C[4],1.143)
   }
  }
  for(let i=0;i<4;i++){
   let [y,z]=ledges[i],depth=z+14
   // Overlapping steps leave no pinholes below a ribbon of falling water.
   let bottom=i===3?-29:ledges[i+1][0]-3.6
   b.prism(0,bottom,z-depth*.5-1.127,26.5,y-bottom-.133,depth,C[1],.926)
   for(let j=0;j<9;j++){
    let x=(j-4)*3.05
    let base=bottom-R()*2
    face(x,base,z-1.178,1.792,y-base+.07,1.23+R()*.52,8,j%2)
   }
  }
  for(let side of [-1,1]){
   face(15.871*side,-11,-7.41,7.096,60+R()*8.1,9.612,14)
   face(13.748*side,-15,2.371,5.92,42+R()*13.42,6.318,13)
   face(14.791*side,-14,8.14,6.034,27+R()*6,5.401,11)
   face(10.43*side,-5,12.728,3.762,9+5.36*R(),3.215,10)
  }
  for(let j=0;j<6;j++){
   let x=R()*17-8.46
   let i=j%3,[y,z]=ledges[i+1]
   face(x,y-2.56,z+.35,.75+R()*.89,2.26+R()*1.36,1.216,8)
  }
  for(let k of [-1,1]){
   for(let j=0;j<10;j++){
    let x=k*(11.781+R()*5.214),z=6.914+R()*7.471
    let f=R(),d=1.047+R()*1.971
    face(x,-4.17,z,d,5.218+f*11.424,d*.86,9,j%3)
   }
  }
  face(-4,28,-13.69,8.11,21.14,4.524,11)
  face(5.2,28,-15.84,10.873,28.8,5.383,11)
 })
}
function curtain(){
 const v=[],ix=[],tex=[],tint=[]
 const R=rng(11478)
 for(let k=0;k<3;k++){
  let [y0,z0]=ledges[k],[y1,z1]=ledges[k+1]
  for(let [x,width,bend] of branches[k]){
   let n=27,m=14,shift=(R()-.5)*2.274
   for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
    let t=(j-2)/(n-3),u=i/m,s=clamp(t)
    let edge=1.086+Math.sin(s*PI*.8)*(-.259)+.221*s**4
    let X=x+shift*s+edge*(u-.5)*width
    let dy=t<0?0:clamp(t)**1.823
    let y=mix(y0,y1,dy)+(t>1?-.224:.263)+.074*Math.sin(.83*X)+u*.051
    let z=t<0?z0+15*t:t>1?z1+.54:z0+s*runout[k]
    z+=.118*Math.sin(u*13.78+.033*y)+.31*bend*Math.sin(s*PI)
    let a=v.length/3
    v.push(X,y,z)
    tex.push(u,s+(j===n?.092:0));tint.push(x*.8,bend,1/width)
    if(i<m&&j<n)ix.push(a,a+1,a+m+1,a+1,a+m+1,a+m+2)
   }
  }
 }
 return geom(v,ix,tex,tint)
}
function springMist(){
 let v=[],uv=[],ix=[],tint=[],R=rng(8145)
 for(let i=1;i<4;i++){
  let [y,z]=ledges[i]
  for(let j=0;j<19;j++){
   let x=(R()-.52)*19,dy=R()*3.42,dz=.26-R()*2.032,sz=2.3+R()*3.72
   const phase=R()*17.71
   let a=v.length/3
   for(let u of [-1,1])for(let w of [-1,1]){
    v.push(x+sz*u,y+dy+sz*w*.596,z+dz+.981*u)
    uv.push(u,w)
    tint.push(phase,R()*.615,.122+.128*R())
   }
   ix.push(a,a+1,a+2,a+1,a+2,a+3)
  }
 }
 return geom(v,ix,uv,tint)
}

function flowMaterial(clock,mist){
 let rock=texture(imgs.rockwash,true,2)
 rock.wrapS=rock.wrapT=T.MirroredRepeatWrapping
 const mat=basic('#fff',{map:rock,transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:true})
 mat.forceSinglePass=true
 mat.onBeforeCompile=sh=>{
  sh.uniforms.streamTime=clock
  sh.vertexShader='uniform float streamTime;varying vec3 tintCode;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   tintCode=color;
   ${mist?`
    float k=streamTime*.954+color.r;
    transformed.x+=1.147*sin(k*.816);
    transformed.y+=.751*cos(k);
    transformed.z+=.829*cos(k*.328);`:`
    transformed.z+=sin(position.x*3.23+position.y*.881+streamTime*6.41)*.094;
    transformed.x+=cos(position.z*1.69+position.y*.368+streamTime*3.56)*.056;`}
  `)
  sh.fragmentShader='uniform float streamTime;varying vec3 tintCode;\n'+sh.fragmentShader.replace('#include <color_fragment>','').replace('#include <map_fragment>',mist?`
    vec2 v=vMapUv;
    vec2 f=v*.18+vec2(streamTime*.047,tintCode.x);
    float a=texture2D(map,f).g;
    float k=1.-smoothstep(.04,1.012,dot(v,v)+.32*(a-.51));
    diffuseColor=vec4(.858,.974,.927,tintCode.z*k*(.691+.52*a));
   `:`
    vec2 v=vMapUv;
    float u=v.x,t=v.y;
    float seed=tintCode.r;
    float time=streamTime*(.691+tintCode.g*.35);
    vec2 q=vec2(u*.929+seed,t*.241-time*.245);
    float a=texture2D(map,q).r;
    float b=texture2D(map,q*vec2(4.61,2.44)+vec2(.013*a,-time*.268)).g;
    float surge=texture2D(map,vec2(u*6.31+.078*sin(time*.413-t*1.97)+seed,.29*t-.217*time)).r;
    float thread=texture2D(map,vec2(u*18.78+.047*sin(7.34*t+time)+seed,.427*t-.836*time)).r;
    float broken=.33*a+.246*b+.297*surge+.127*thread;
    float rim=min(u,1.-u);
    float speed=smoothstep(-.044,.31,t);
    float splash=smoothstep(.819,1.047,t+broken*.093);
    float alpha=smoothstep(-.131,.182,rim+.273*(broken-.59)-.038*sin(9.*u+time*1.372));
    alpha*=.654+.377*smoothstep(.132,.381,surge+.113*thread);
    vec3 pale=mix(vec3(.226,.644,.644),vec3(1.,.994,.88),clamp(.35+.56*speed+.278*splash+.331*broken-.224*sin(t*4.12),0.,1.));
    float streak=smoothstep(.086,.61,broken);
    diffuseColor.rgb=pale*(.552+.324*streak+.146*thread+.237*surge);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.849,.934,.848),.366*splash);
    diffuseColor.a=alpha*(.417+.547*streak+.077*speed);
   `)
 }
 mat.customProgramCacheKey=()=>'stream'+Number(mist)
 return mat
}
export function waterfalls({at,t,pack,clock,clear,plants}){
 const plans=falls[t.id]
 if(!plans)return
 const sheet=pack.asset(curtain(),flowMaterial(clock,false))
 const spray=pack.asset(springMist(),flowMaterial(clock,true))
 sheet.reach=328;spray.reach=251
 if(__DEV__){sheet.tag='spring';spray.tag='springSpray'}
 t.falls=[]
 for(let [s,dx,y,xw,yh,r,lane] of plans){
  let sign=Math.sign(dx)
  let p=t.sample(s,dx,y,{},lane)
  let yaw=-p.heading-sign*PI*.5+(t.id===0?r:sign*Math.max(.419,Math.abs(r)))
  if(t.id===0)p.y=-1.23
  if(!clear.rim(p,xw*25.5))continue
  for(let key of ['spireFalls',sheet,spray])at(key,p,yaw,xw,yh,xw)
  t.falls.push({x:p.x,y:p.y+11*yh,z:p.z,s,lane})
  for(let [x,h,z,w] of [[-13,45,-6,10.9],[13.3,46,-9,9.4],[-4,48,-14,9.1],[15,13,8,8.79],[-11,3,11,5.4]]){
   let pos={x:p.x+xw*(Math.cos(yaw)*x+Math.sin(yaw)*z),y:p.y+h*yh,z:p.z+xw*(Math.cos(yaw)*z-Math.sin(yaw)*x)}
   at(plants[t.id===5&&h<14?1:0],pos,yaw,w*Math.sign(x),w*.942,1)
  }
 }
}
