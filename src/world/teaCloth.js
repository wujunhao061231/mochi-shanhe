import * as T from 'three'
import {PI,TAU,surface,basic} from '../util.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {skin} from '../craft.js'
import {leaf,pitch,cream,gilt,ruyi} from './inkmarks.js'
import {beam,chain,carved,jewel} from './toolkit.js'
import {local} from '../portals.js'
const {sin,cos,pow}=Math
export const moss='#2b6545',sprout='#bbd254',gold='#dfa550',bark='#583724',reed='#b58241',green='#194941'
export function tip(g,x,y,d,h,c,s=0){
 g.save();g.translate(x,y);g.rotate(s);g.scale(d,h)
 pen(g,[[0,3,.018],[-9,-32,21],[-5,-76,34],[2,-127,.082]],c,854,12,.987)
 pen(g,[[0,2,.09],[1,-57,23],[2,-119,.068]],'#ffffaf',343,6,.453)
 pen(g,[[.4,-2,.28],[-4,-49,2.56],[1,-115,.29]],pitch,713,3,.644)
 for(let i=1;i<=5;i++){
  pen(g,[[-3,-i*15,.25],[-14,-i*15-15,2.366],[-18,-i*15-25,.18]],cream,i*94,2,.585)
  pen(g,[[-3,-i*15,.18],[8,-i*15-12,1.866],[11,-i*15-23,.18]],green,i*92,1,.69)
 }
 g.restore()
}
export function tender(g,x,y,r,lean=0){
 g.save();g.translate(x,y);g.rotate(lean);g.scale(r,r)
 pen(g,[[-101,-107,.41],[-58,-77,57],[-3,-4,16],[48,-42,52],[97,-74,.21]],pitch,91,14,.67)
 pen(g,[[3,16,4],[1,-62,42],[15,-146,.12]],pitch,109,11,.69)
 tip(g,-1,-6,.929,1.063,sprout,-.792)
 tip(g,2,0,.86,.947,'#8ccc62',.961)
 tip(g,0,0,.93,1.174,'#e8df67',.08)
 pen(g,[[9,36,1],[1,5,11],[0,-24,1]],cream,131,4)
 g.restore()
}
export function hanging(word){
 return leaf((g,w,h)=>{
  let R=rng(76181),bg=g.createLinearGradient(0,0,w,0)
  for(let [k,c]of[[0,'#143d38'],[.62,'#346850'],[1,'#123e3c']])bg.addColorStop(k,c)
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  for(let i=0;i<320;i++){
   let x=R()*w,y=R()*h
   g.globalAlpha=.103+.113*R()
   pen(g,[[x+R(),y-82,.18],[x,y,R()*8],[x,y+112*R(),.07]],i%2?cream:pitch,i+1,1,.88,11)
  }
  g.globalAlpha=1
  for(let j of [11,21]){g.lineWidth=j===11?5:1.58;g.strokeStyle=gilt;g.strokeRect(j,j,w-2*j,h-2*j)}
  for(let k of [-1,1])ruyi(g,160+k*73,83,-k*.614,gilt,.11)
  g.font='224px Brush,serif';g.fillStyle=cream;g.textAlign='center';g.textBaseline='middle'
  for(let i=0;i<word.length;i++){
   g.save();g.translate(163-i*7,237+218*i);g.rotate(.037-.077*i)
   g.fillText(word[i],0,0,264)
   g.restore()
  }
  tender(g,w*.5,668,.813,-.161)
 },320,748)
}
export function bambooPin(b){
 b.pole(0,0,-2.763,10.748,.112,moss,.087,9,skin.wood)
 b.pole(0,0,-1.738,2.916,.372,pitch,.217,7,skin.brick)
 for(let j=1;j<11;j++){
  let y=.681*j+.407
  b.pole(0,0,y,.081,.137,j%2?green:reed,.119,9)
 }
 beam(b,[-.319,7.244,0],[2.776,7.244,0],.086,reed,.073,8,skin.wood)
 for(let i=0;i<4;i++)b.pole(0,0,6.998+.141*i,.087,.149,bark,.144,8)
 jewel(b,0,7.999,0,.149,.246,.149,reed,8,5)
 for(let x of [.271,.722,1.228,1.812,2.217])b.pole(x,0,6.887,.433,.035,gold)
 for(let [x,s] of [[-.278,.9],[2.761,1.231]]){
  beam(b,[x,7.247,0],[x,7.157-s,0],.019,bark,.014,5)
  jewel(b,x,7.09-s,0,.094,.149,.094,gold)
  b.pole(x,0,6.568-s,.459,.094,'#a74522',.044,7)
 }
}
export function teaFlag(o,pin,s,k,map,phase){
 const p=o.t.sample(s,k*(o.t.sample(s).width+.82),.018)
 o.at(pin,p,-p.heading+(k<0?0:PI),1)
 const mat=basic(0xffffff,{map,side:T.DoubleSide})
 const flag=surface(o.scene,mat,10,20,(u,v)=>[(u-.5)*2.143,(v-1)*4.769,.116*sin(10.02*u)])
 flag.position.copy(local(p,-k*1.264,6.943,.012))
 flag.rotation.y=-p.heading
 mat.onBeforeCompile=sh=>{
  sh.uniforms.clock=o.clock
  sh.uniforms.seed={value:phase}
  sh.vertexShader='uniform float clock;uniform float seed;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float d=1.-uv.y;
   float u=uv.x;
   float v=5.476*d-4.26*clock+seed;
   float a=d*(.386+.614*d);
   transformed.z-=a*(1.63+.59*sin(v+u*2.821)+.157*cos(8.603*u+v*2.31));
   transformed.y+=a*(.452+.267*cos(v+u*2.651)+.118*sin(11.377*u+v));
   transformed.x+=a*(.17*sin(v+u)+.048*cos(18.4*u-v));
  `)
 }
}
export function dew(g,w,h){
 let R=rng(8672)
 const bg=g.createRadialGradient(w*.5,w*.5,0,w*.5,w*.5,w*.5)
 bg.addColorStop(0,'#4d8c528e');bg.addColorStop(.539,'#55723571');bg.addColorStop(1,'#afdb6b00')
 g.save();g.scale(1,h/w);g.fillStyle=bg;g.fillRect(0,0,w,w);g.restore()
 for(let j=0;j<168;j++){
  let x=w*R(),y=100+(h-200)*R()
  g.globalAlpha=.21+.39*R()
  pen(g,[[x-3,y+77,.09],[x,y,1.39+R()*6],[x+5,y-71,.02]],j%3===0?green:cream,j+95,1,.71,8)
 }
 for(let k of [-1,1]){
  g.save();g.translate(w*.5,0);g.scale(k,1)
  for(let i=0;i<5;i++){
   let y=h*(.115+.201*i)
   g.globalAlpha=.741
   pen(g,[[177,y+102,.144],[211,y,8],[198,y-96,.451]],gilt,413+i)
   pen(g,[[218,y+88,.222],[233,y,3.466],[229,y-134,.051]],green,711+i)
   for(let j=0;j<10;j++)spot(g,209+34*R(),y-81+R()*134,5*R()+.67,cream,.45,.598)
  }
  g.restore()
 }
 g.globalAlpha=.988
 for(let j=0;j<4;j++){
  let y=h*(.176+j*.247)
  tender(g,w*.5+18*sin(j*8),y,1.283,j%2?.37:-.159)
  for(let k of [-1,1])ruyi(g,w*.5+158*k,y-137,.446*k,cream,k*.427)
 }
}
