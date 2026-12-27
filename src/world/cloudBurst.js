import * as T from 'three'
import {PI,TAU,surface,basic} from '../util.js'
import {rng,mod,smooth,mix} from '../data.js'
import {cloudEye,cloudX,landingX} from '../cloudReach.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {leaf,ruyi,pitch,cream,gilt,path,wake,groundInk} from './inkmarks.js'
import {pairedFish} from './carpKite.js'
const {sin,cos,min,max,pow,abs}=Math
const dawn='#eb9c6c',jade='#94e6e3',plum='#80253a',tide='#107884',lake='#154d65'
function cloud(g,w,h){
 let R=rng(4557)
 g.translate(w*.5,0)
 let tint=g.createLinearGradient(-w*.5,0,w*.5,0)
 for(let [t,c] of [[0,'#ad6e3000'],[.277,'#96491e58'],[.527,'#efbf7344'],[.694,'#bf843864'],[1,'#c78d4b00']])tint.addColorStop(t,c)
 g.fillStyle=tint;g.fillRect(-w*.5,0,w,h)
 for(let k of [-1,1]){
  g.save();g.scale(k,1)
  let curve=[]
  for(let j=-1;j<=28;j++){
   let t=j/27,y=h*t
   curve.push([174+11*sin(TAU*t*4)+8*cos(TAU*t*8),y,7+3*cos(5*TAU*t)])
   let x=25+R()*182
   pen(g,[[x-15,y+74,.37],[x,y,9.57*R()],[x-7,y-135,.19]],j%3?gilt:cream,7+j,2,.472,7)
  }
  pen(g,curve.map(([x,y,d])=>[x+6,y,d*1.4]),plum,177,5,.713,4)
  pen(g,curve,gilt,623,9,.961,4)
  pen(g,curve.map(([x,y,d])=>[x-6,y,d*.471]),cream,437,6,.9,4)
  for(let j=0;j<6;j++){
   let y=h*(j+.5)/6
   ruyi(g,132,y,1.179,cream,-.167)
   pen(g,[[14,y-67,.74],[59,y-31,11],[101,y-11,.643]],gilt,214+j)
   pen(g,[[15,y+25,.643],[53,y+43,5],[84,y+53,.381]],cream,246+j)
  }
  g.restore()
 }
 g.globalCompositeOperation='destination-in'
 tint=g.createLinearGradient(0,0,0,h)
 for(let [t,c] of [[0,'#0000'],[.063,'#ffff'],[.94,'#ffff'],[1,'#0000']])tint.addColorStop(t,c)
 g.fillStyle=tint;g.fillRect(-w*.5,0,w,h)
}
function gas(g,w,h){
 let R=rng(12792)
 for(let j=0;j<106;j++){
  let x=12+R()*(w-24),y=113+R()*(h-212)
  let L=49+R()*117
  pen(g,[[x-6,y+L,1],[x,y,8+R()*16],[x+9,y-L,.2]],j%3===0?cream:jade,j,3,.49)
 }
 for(let i=0;i<7;i++){
  let y=R()*.651*h+.15*h
  ruyi(g,17+R()*(w-41),y,.882,cream,.084)
 }
}
function windowOfWind(o){
 const veil=leaf(gas,256,768)
 const head=o.t.sample(cloudEye,cloudX,.08)
 let planes=[]
 for(let k of [-1,1])for(let j of [0,1]){
  let mat=groundInk(veil,.587)
  mat.forceSinglePass=true
  let strip=surface(o.scene,mat,9,27,(u,v)=>{
   let t=v-.5
   let a=k*(1.218+u*2.296+v*2.617+j*.411)
   let p=o.t.sample(cloudEye+1.197+4.884*j+7.2*t+2.24*cos(PI*v),cloudX+a,.111+v*6.162)
   return [p.x,p.y,p.z]
  })
  mat.onBeforeCompile=gl=>{
   gl.uniforms.hour=o.clock
   gl.uniforms.signX={value:k}
   gl.uniforms.wave={value:j}
   gl.vertexShader='uniform float hour;uniform float signX;uniform float wave;\n'+gl.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float b=uv.y;
    transformed.y+=.741*b*sin(7.391*b-3.99*hour+signX*2.171+wave);
    transformed.x+=.438*b*cos(uv.x*2.617+4.477*b-hour*3.361+wave*1.963);
   `)
   gl.fragmentShader='uniform float hour;uniform float signX;uniform float wave;\n'+gl.fragmentShader.replace('#include <map_fragment>',`
    vec2 p=vMapUv;
    float v=p.y*.725-.711*hour+.349*wave;
    float h=smoothstep(.0,.21,p.x)*(1.-smoothstep(.756,1.,p.x));
    float a=texture2D(map,vec2(p.x,fract(v))).a;
    float b=texture2D(map,vec2(p.x,fract(v*1.274+.41))).a;
    float mixA=.471*(a+b)*h*(1.-smoothstep(.45,1.,p.y));
    vec3 tint=signX>0.?vec3(.283,.831,.78):vec3(.964,.518,.284);
    diffuseColor*=vec4(mix(tint,vec3(1.,.978,.763),b),mixA);
   `)
  }
  planes.push(strip)
 }
 return (r,visible,bloom)=>{
  for(let [i,v] of planes.entries()){
   v.visible=visible
   if(visible)v.material.opacity=.627+.084*cos(r.t*5.672+i)+.264*bloom
  }
 }
}
function crest(g,w,h){
 g.translate(w*.5,h*.5)
 for(let k of [-1,1]){
  g.save();g.scale(k,k)
  let c=k<0?jade:gilt
  for(let i=0;i<3;i++){
   let a=-.082+i*.824
   arcPen(g,0,0,164,a,a+1.19,lake,47.6)
   arcPen(g,0,0,168,a-.028,a+1.042,c,29.64)
   arcPen(g,0,0,153,a+.256,a+1.03,cream,7.2)
   arcPen(g,0,0,196,a-.09,a+.872,c,4.7)
  }
  pen(g,[[3,-22,.23],[28,-93,16],[133,-130,13],[183,-136,.1]],lake)
  ruyi(g,73,-57,1.563,c,-.34)
  ruyi(g,68,-59,1.382,cream,-.34)
  g.restore()
 }
}
export function skyPocket(o){
 let halo=path(o,leaf(crest),cloudEye,cloudX,10.624,28.631,.048)
 const flute=windowOfWind(o)
 const paper=[pairedFish(o,-1),pairedFish(o,1)]
 let ribbon=path(o,leaf(cloud,512,1784),5378.44,landingX,9.94,222.1,.056)
 let mist=wake(o,'#bcf8ed',83),pale=wake(o,'#ffdb8c',56)
 return r=>{
  let a=r.me,t=mod(a.s,o.t.L),near=t>4761&&t<5620
  let age=r.t-(a.roadArt?.stack?.t??-27)
  let bloom=age>=0&&age<1.533?sin(PI*age/1.533):0
  halo.visible=ribbon.visible=near
  flute(r,near,bloom)
  for(let update of paper)update(r,near,bloom)
  let mark=a.roadArt?.signal,d=mark?.key==='draft'?r.t-mark.t:16
  mist(r,mark?.stage==='leap'?d:17,.91)
  pale(r,d,.79)
 }
}
