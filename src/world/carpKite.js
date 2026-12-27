import * as T from 'three'
import {PI,TAU,surface,basic,mesh,V} from '../util.js'
import {mod,mix,smooth,rng} from '../data.js'
import {leaf,ruyi,cream,pitch,gilt} from './inkmarks.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {cloudEye} from '../cloudReach.js'
const {abs,pow,sin,cos,sqrt}=Math
const paper='#f9edc7',shell='#efaa57',ink='#231e21',blue='#236d75',hot='#b82d1d',dark='#681321'
// 画一红一碧两尾鲤鱼。鳞片反向叠压，先染边缘，再点鱼目，最后拉出竹骨上的丝线。
function sheet(red){
 const base=red?hot:blue,body=red?'#ee6031':'#239da2',shade=red?dark:'#102947',flare=red?'#ffbc59':'#62d8bc'
 return leaf((g,w,h)=>{
  let R=rng(8572)
  g.translate(w*.5,0)
  const paint=(line,c,k=ink,d=4)=>{
   let p=new Path2D(line)
   if(c){g.fillStyle=c;g.fill(p)}
   if(k){g.strokeStyle=k;g.lineWidth=d;g.stroke(p)}
   return p
  }
  g.lineJoin='round'
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   let tail=paint('M0 629 Q37 751 187 769 Q283 776 340 921 Q256 853 185 895 Q139 929 184 1051 Q62 1018 0 885Z',base,paper,7)
   g.save();g.clip(tail)
   for(let j=0;j<18;j++){
    let t=j/18
    pen(g,[[12,668,2],[37+85*t,817+12*sin(PI*t),11],[136+182*t,1055-179*t,8]],j%3===0?gilt:j%2?body:shade,11+j,6,.913)
   }
   paint('M127 973 Q166 905 158 856 Q237 831 290 845 M145 956 Q141 888 147 842 Q212 823 280 826',null,cream,6)
   g.restore()
   let fin=paint('M112 292 Q216 177 365 235 Q306 250 279 353 Q254 457 173 510 Q226 448 141 452Z',shade,paper,7)
   g.save();g.clip(fin)
   paint('M157 319 Q261 201 350 241 Q289 258 274 339 Q238 439 162 457Z',body)
   for(let j=0;j<9;j++)paint('M153 373 Q'+(232+j*5)+' '+(385-j*19)+' '+(216+j*14)+' '+(436-j*27),null,j%2?cream:flare,5)
   paint('M17 348 Q269 204 338 249 Q262 299 212 372Z',base,gilt,5)
   g.restore()
   g.restore()
  }
  let bodyShape=paint('M0 111 C94 103 201 235 162 411 C147 541 60 681 68 769 Q0 790 -68 769 C-60 681 -147 541 -162 411 C-201 235 -94 103 0 111 Z',body,paper,9)
  g.save();g.clip(bodyShape)
  for(let j=9;j>=0;j--){
   let y=331+j*45
   for(let i=-3;i<=3;i++){
    g.save()
    g.translate((i-(j%2)*.5)*76,y+8*i*i)
    let c=abs(i)>=2?shade:abs(i)===1?base:body
    paint('M-43 -39 Q-49 28 0 57 Q49 28 43 -39 Z',c,shell,4.7)
    paint('M-29 -3 Q-27 23 0 34 Q27 19 29 -3 Q-4 24 -29 -3Z',flare,null)
    spot(g,5,15,5.7,cream,-.43,.793)
    g.restore()
   }
  }
  g.restore()
  for(let k of [-1,1]){
   g.save();g.scale(k,1)
   paint('M-3 76 C132 68 223 176 152 354 Q71 423 -3 341 Z',base,paper,6)
   paint('M3 235 C65 310 126 320 163 261 Q173 352 110 380 Q34 386 3 311Z',body,gilt,6)
   ruyi(g,96,339,.679,cream,-.361)
   paint('M7 197 Q37 109 134 125 Q169 133 153 216 Q125 294 65 273 Q24 262 7 197Z',shade,flare,6)
   for(let [r,c] of [[52,shell],[43,paper],[33,ink],[20,shade]])spot(g,93,198,r,c,0,1)
   spot(g,82,178,10,cream,0,1)
   pen(g,[[24,132,2],[26,72,23],[86,54,27],[154,113,.5]],cream,31,8,.93)
   pen(g,[[27,126,14],[108,62,14],[221,145,9],[283,117,11],[264,76,6],[222,112,1]],shade,74,7,.941)
   pen(g,[[32,126,3],[108,61,6],[220,140,6],[280,114,4],[264,83,1]],gilt,74,2,.963)
   pen(g,[[131,403,1],[118,491,6],[52,746,1]],paper,24,5,1)
   g.restore()
  }
  spot(g,0,116,54,shade,0,.664)
  spot(g,0,116,47,paper,0,.58)
  spot(g,0,116,36,ink,0,.46)
  pen(g,[[0,176,2],[2,287,4],[1,518,7],[0,767,.52]],gilt,774,6,.987)
  g.globalCompositeOperation='source-atop'
  for(let i=0;i<6310;i++){
   g.fillStyle=R()<.68?'#fff2cb2c':'#2c142121'
   g.fillRect(750*R()-375,1101*R(),1+2*R(),3+13*R())
  }
 },752,1104)
}
function weave(o,g,k){
 let mat=basic(0xffffff,{side:T.DoubleSide,map:sheet(k===1),alphaTest:.272})
 const points=(u,v)=>{
  let a=(u-.5)*2,t=1-v
  let w=7.347
  return [a*w*.5,(v-.5)*10.782,.638*(1-a*a)+.183*sin(PI*t)-a*a*(.639+1.143*t)]
 }
 let sprite=surface(g,mat,26,31,points)
 const strips=[]
 for(let u of [k]){
  let silk=basic(k>0?'#e5a74e':'#59a695',{side:T.DoubleSide})
  let mesh=surface(g,silk,3,32,(a,v)=>{
   let u=1-v
   return [k*(.904+3.971*u)+.211*(a-.5)*(1.163-.681*u),v*1.392-4.661,.391-u*7.311]
  })
  strips.push(mesh)
 }
 for(let [j,z] of [sprite,...strips].entries()){
  let cloth=z.material
  cloth.onBeforeCompile=sh=>{
   sh.uniforms.hour=o.clock
   sh.uniforms.fly={value:k}
   sh.uniforms.strip={value:j===0?0:1}
   sh.vertexShader='uniform float hour;uniform float fly;uniform float strip;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float t=mix(1.-uv.y,.803+.987*(1.-uv.y),strip);
    float d=min(1.,t*t);
    float f=t*7.969-hour*3.89+fly*1.88;
    transformed.z+=d*(.617*sin(f)-1.28);
    transformed.x+=d*(.64+strip*(1.-uv.y)*.432)*cos(f*.87-.63*fly);
    transformed.y+=d*(.18+strip*(1.-uv.y)*.68)*sin(f-.46*fly);
   `)
  }
 }
 return sprite
}
export function pairedFish(o,k){
 let frame=new T.Group()
 o.scene.add(frame)
 let cloth=weave(o,frame,k)
 let p=o.t.sample(cloudEye+(k>0?2.173:-3.261),k*12.713,10.133)
 let ground=o.t.sample(cloudEye-17,k*(o.t.sample(cloudEye-17).width+.314),.516)
 let cord=surface(o.scene,basic('#5a3722',{side:T.DoubleSide}),1,10,()=>[0,0,0])
 cord.frustumCulled=false
 let end=new T.Vector3()
 return (r,near,bloom)=>{
  frame.visible=cord.visible=near
  if(!near)return
  let t=r.t*1.823+k*.993,d=sin(t)
  frame.position.set(p.x,p.y+.588*d+bloom*1.477,p.z)
  frame.rotation.set(.233+.09*d,-p.heading-.194*k+.16*sin(t*.711),-.368*k+.097*cos(t*1.282)+k*.173*bloom,'YXZ')
  end.set(0,.003,.711).applyQuaternion(frame.quaternion).add(frame.position)
  const buf=cord.geometry.attributes.position
  for(let j=0;j<=10;j++){
   let v=j*.1,dx=mix(ground.x,end.x,v),dz=mix(ground.z,end.z,v)
   for(let q of [0,1])buf.setXYZ(2*j+q,dx+(q-.5)*.033*p.right,mix(ground.y,end.y,v)-.488*sin(PI*v),dz+(q-.5)*.033*p.sin)
  }
  buf.needsUpdate=true
  cloth.material.color.setRGB(1+.781*bloom,1+.574*bloom,1+.426*bloom)
 }
}
