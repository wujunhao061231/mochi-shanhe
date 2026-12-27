import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,jewel} from './toolkit.js'

const ink='#261e20',iron='#272a2d',sandal='#48312a',apricot='#d79057',cream='#e2b77f'
const hues=[
 ['#454d4c','#81362a','#ccab70'],['#525056','#c5965b','#794130'],['#232a34','#486a65','#c5a773'],
 ['#904636','#dd8c4d','#ebc888'],['#514e42','#693421','#ac8c54'],['#384d4e','#bb9b68','#c06935']
]
function resident(b,i){
 const [lower,upper,trim]=hues[i]
 const fan=i===3||i===4,shade=i===2||i===5
 const hand=i===0||i===1
 for(let k of [-1,1]){
  b.prism(k*.109,0,k*.065,.142,.113,.257,ink)
  b.pole(k*.109,k*.019,.067,.452,.067,iron,.083,5)
 }
 b.pole(0,0,.186,.878,.352,lower,.19,9,skin.cloth)
 b.pole(0,0,.204,.051,.356,trim,.351,9)
 b.pole(0,0,.841,.591,.248,upper,.208,9,skin.cloth)
 b.pole(0,0,.925,.138,.265,trim,.243,9)
 b.pole(0,0,1.335,.198,.168,cream,.105,6)
 for(let k of [-1,1]){
  const right=k===1,x=right?.253:-.159,h=right&&hand?1.84:right&&fan?1.386:1.127
  const wrist=right&&shade?[.239,1.197,.302]:[x,h,.368]
  let elbow=[k*.348,h>1.5?1.38:1.046,.184]
  beam(b,[k*.142,1.342,0],elbow,.121,upper,.146,6)
  beam(b,elbow,wrist,.139,upper,.122,6)
  jewel(b,...wrist,.059,.088,.064,cream,6,3)
  beam(b,[k*.103,1.454,.119],[-k*.122,1.187,.196],.028,trim,.029,4)
  if(!hand)beam(b,elbow,[k*.315,.911,.238],.134,upper,.147,5)
 }
 jewel(b,0,1.604,.008,.134,.182,.147,'#b87e50',8,6)
 jewel(b,0,1.683,-.047,.158,.139,.172,ink,8,4)
 if(i===3||i===1){
  jewel(b,0,1.842,-.074,.086,.123,.099,ink,6,4)
  beam(b,[-.128,1.873,0],[.159,1.788,-.153],.017,cream,.013,3)
  jewel(b,-.139,1.879,.011,.043,.05,.041,'#b74528',5,4)
 }else if(i===0||i===2){
  b.pole(0,0,1.683,.186,.176,iron,.143,7)
  b.pole(0,0,1.846,.037,.161,iron,.002,7)
  for(let k of [-1,1])beam(b,[0,1.759,-.136],[k*.214,1.784,-.126],.044,iron,.029,4)
 }else{
  b.pole(0,0,1.744,.212,.422,'#9e7946',.019,10)
  b.pole(0,0,1.72,.041,.428,trim,.418,10)
 }
 if(fan){
  beam(b,[.228,1.341,.377],[.314,1.647,.362],.019,sandal,.022,4)
  for(let j=0;j<7;j++){
   const angle=j=>.613+j*.243
   const pt=k=>[.289+.299*Math.cos(angle(k)),1.418+.311*Math.sin(angle(k)),.354]
   b.quad([.271,1.412,.361],pt(j),pt(j+1),[.28,1.418,.361],cream,.84+.147*(j%2))
  }
 }
 if(shade){
  let c=i===2?'#c34a20':'#95734b'
  beam(b,[.219,.917,.309],[.39,2.658,.081],.022,sandal,.018,4)
  b.pole(.376,.101,2.103,.462,1.142,c,.154,12,skin.paper)
  b.pole(.376,.101,2.547,.113,.12,sandal,.041,7)
  for(let k=0;k<12;k++)beam(b,[.376,2.583,.101],[.376+1.151*Math.cos(TAU*k/12),2.097,.101+1.151*Math.sin(TAU*k/12)],.016,cream,.014,3)
 }
}
export function citizens(make,p,id){
 if(![1,4,5,6,7,8,9].includes(id))return
 for(let i=0;i<6;i++)make('resident'+i,b=>resident(b,i))
}
export function gesture(m,clock){
 const prev=m.onBeforeCompile
 m.onBeforeCompile=(s,r)=>{
  prev.call(m,s,r)
  s.uniforms.gesture=clock
  s.vertexShader='uniform float gesture;\n'+s.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   vec3 pos=instanceMatrix[3].xyz;
   float phase=gesture*2.74+.374*pos.x+.49*pos.z;
   float f=smoothstep(.648,1.83,position.y);
   transformed.x+=f*.074*sin(phase*.856);
   transformed.z-=f*.053*cos(phase);
   if(position.x>.21&&position.z>.23&&position.y>1.382&&position.y<1.972){
    float flap=smoothstep(1.382,1.817,position.y);
    transformed.x+=flap*.114*sin(phase*1.986);
   }
  `)
 }
 m.customProgramCacheKey=()=>'gestures'
 return m
}
