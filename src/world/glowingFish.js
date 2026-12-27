import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {clamp,mix,smooth,rng} from '../data.js'

const {sin,cos,abs,hypot,pow,min,max}=Math
const orange='#d7280b',scarlet='#941924',warm='#ffb454',honey='#ffc857',ivory='#fff3ba',lapis='#086378',leaf='#21dba5',ink='#222538'
const gold='#ffe47a',white='#fffdd7'
function fishShape(blue){
 const q=new Quill(4623,true)
 const c=blue?lapis:orange,core=blue?leaf:warm,shade=blue?'#063f4c':scarlet
 // Paper panels bulge between the bamboo hoops. The continuous spine
 // curves in small increments and carries the scales, fins and fringe.
 const panel=(u,v,d=0)=>{
  const a=v*TAU,swim=sin(PI*u)
  const rx=(.117+.858*pow(max(0,swim),.612)*(1.382-1.138*u))*(1+.026*abs(sin(11*PI*u)))
  const rise=.33*sin(PI*u)-.291*u
  return [sin(a)*(rx*.899+d),rise+cos(a)*(rx*1.174+d),-2.133+3.826*u,1.154-.143*cos(a)+.117*abs(sin(u*11*PI))]
 }
 q.add(44,24,(u,v)=>panel(u,v),c,{shade:core,grade:1.589,toe:c})
 for(let j=1;j<=10;j++){
  const u=j/11
  q.add(2,26,(r,v)=>panel(u-.0044+.0094*r,v,.012),j===3||j===9?ivory:shade,{shade:honey})
 }
 for(let j=0;j<8;j++){
  q.add(21,1,(u,v)=>panel(.047+u*.829,j/8+v*.0039,.016),c,{shade:ivory})
 }
 q.pair(()=>{
  for(let j=0;j<5;j++){
   for(let i=0;i<7;i++){
    let a=.278+.081*i+.034*(j%2),w=.113+j*.056
    q.add(7,1,(u,v)=>panel(a+.05*sin(PI*u)+.008*v,w+u*.057,.024),gold,{shade:ivory})
   }
  }
  // A glassy dot on a bright two-ring eye survives the bloom at distance.
  q.oval([.514,.319,-1.446],[.244,.344,.321],honey,{n:12,m:6})
  q.oval([.684,.331,-1.491],[.123,.273,.268],shade,{n:12,m:6})
  q.oval([.736,.333,-1.505],[.101,.237,.219],white,{n:9,m:6})
  q.oval([.781,.342,-1.551],[.094,.197,.173],ink,{n:12,m:6})
  q.oval([.851,.439,-1.632],[.042,.063,.052],white,{n:7,m:4})
  q.line([[.341,.571,-1.816,.029],[.526,.711,-1.446,.066],[.611,.714,-1.087,.053],[.558,.862,-.718,.017]],gold,.054,{n:15,m:4})
  q.line([[.063,.051,-2.193,.043],[.381,-.151,-2.223,.05],[.793,-.31,-1.941,.058],[1.026,-.297,-1.414,.029],[1.033,-.081,-1.211,.012]],ivory,.047,{n:14,m:4})
  q.ribbon([[.576,-.216,-1.077,.079],[.89,-.29,-.703,.331],[1.226,-.185,.081,.293],[1.423,-.291,.401,.037]],c,{n:13,m:5,axis:'y',shade:honey})
  for(let i=0;i<4;i++){
   q.line([[.668,-.232,-1.053],[.926,-.491+i*.127,-.594],[1.241,-.412+i*.133,.032],[1.414,-.321,.381]],i?c:ivory,.017,{n:10,m:3})
  }
 })
 q.oval([0,.019,-2.127],[.221,.125,.138],c)
 q.oval([0,.023,-2.199],[.191,.084,.086],shade)
 const dorsal=(u,v)=>[-.146*sin(u*PI)*v,.976+(.484*sin(PI*u)+.079*sin(5*PI*u))*v-.809*pow(u,3)+.164*sin(PI*u),-.94+u*2.027+v*.156]
 q.add(21,4,dorsal,shade,{shade:honey,grade:-1})
 for(let j=1;j<11;j++)q.add(1,4,(u,v)=>dorsal(.091*j+.013*u,v),gold)
 for(let k of [-1,1]){
  // The outer two silk lobes bend in opposite directions, tied at the
  // same waist. Contrasting strokes make the tail visible from behind.
  let point=(u,v,d=0)=>{
   let flare=(.064+.386*sin(PI*u)*.963)*(2*v-1)
   let sep=u*(.869+.061*cos(v*PI))
   return [.253*u*sin(1.341*PI*u)+k*u*.331+.222*flare+d,-.266+k*(sep+flare)+.237*sin(PI*u),1.586+1.746*u+.174*flare]
  }
  q.add(18,6,(u,v)=>point(u,v),core,{shade:c})
  for(let j=0;j<=5;j++){
   let v=j/5.124
   q.add(15,1,(u,d)=>point(u,v+d*.021,.016),j%3===0?ivory:honey)
  }
  q.ribbon([[.056*k,-.307,1.574,.019],[.223*k,-.547,1.958,.086],[.436*k,-1.062,2.829,.089],[.619*k,-1.174,3.677,.041],[.611*k,-.901,4.066,.012]],gold,{n:16,m:2,wind:1})
 }
 const g=q.build(),C=g.attributes.color.array
 for(let i=0;i<C.length;i++)C[i]=C[i]*C[i]*1.111
 return g
}
export function fishSchool(o,blue,capacity=39){
 const clock={value:0},g=fishShape(blue)
 const fins=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('fins',fins)
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.pondTime=clock
  sh.vertexShader='attribute vec4 fins;attribute vec3 mark;uniform float pondTime;varying vec2 flame;varying vec2 linen;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float back=smoothstep(-1.3,3.77,position.z);
   float wave=fins.x+pondTime*fins.y-position.z*1.361;
   float swish=.329*back+.287*back*back;
   transformed.x+=swish*sin(wave);
   transformed.y+=.084*back*cos(1.231*wave)+mark.z*.19*sin(wave*1.058);
   transformed.z-=back*.227*cos(2.1*wave+.41);
   transformed.y+=.166*smoothstep(.795,1.371,abs(position.x))*sin(1.711*wave);
   vec3 gap=instanceMatrix[3].xyz-cameraPosition;
   transformed*=smoothstep(1.93,6.4,dot(gap,gap));
   flame=vec2(fins.z,fins.w);
   linen=position.yz;
  `)
  sh.fragmentShader='varying vec2 flame;varying vec2 linen;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float rib=.886+.121*abs(sin((linen.y+2.133)*9.032));
   vec2 thread=sin(linen*178.)*(1.-smoothstep(vec2(.001),vec2(.038),fwidth(linen)));
   diffuseColor.rgb*=rib*(1.+.068*thread.x+.05*thread.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.21,.484,.054),flame.y*.491);
   diffuseColor.rgb*=flame.x;
   diffuseColor.rgb+=max(.0,flame.x-.844)*vec3(.34,.107,.019)*smoothstep(.075,.773,diffuseColor.g);
  `)
 }
 m.customProgramCacheKey=()=>'lamp_tails'
 const shoal=new T.InstancedMesh(g,m,capacity),dummy=new T.Object3D()
 shoal.count=0;shoal.frustumCulled=false;shoal.instanceMatrix.setUsage(T.DynamicDrawUsage)
 o.scene.add(shoal)
 function send(p,angle,scale,index,heat=1,glint=0,pitch=0,bank=0,rate=4.364){
  if(scale<.014||shoal.count>=capacity)return
  const j=shoal.count++
  dummy.position.copy(p);dummy.scale.setScalar(scale)
  dummy.rotation.set(pitch,angle,bank,'YXZ')
  dummy.updateMatrix();shoal.setMatrixAt(j,dummy.matrix)
  fins.setXYZW(j,index*7.647,rate,heat,glint)
 }
 function start(t){shoal.count=0;clock.value=t}
 function end(){shoal.visible=shoal.count>0;fins.needsUpdate=shoal.instanceMatrix.needsUpdate=shoal.visible}
 return {start,send,end}
}

