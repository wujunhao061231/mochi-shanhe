import * as T from 'three'
import {PI,TAU} from '../util.js'
import {clamp,mix,smooth,rng} from '../data.js'
import {pen,spot,arcPen} from '../wash/nib.js'
import {leaf,wake,ruyi} from '../world/inkmarks.js'
import {carpet,floorInk} from './underglaze.js'
import {interval,remembered} from './echoBells.js'
const {cos,sin,min,max,abs}=Math
const soot='#102544',white='#fffbce',gold='#ffd06c',ochre='#bd7435',celadon='#76deca'
// 釉底留白，钟口露一条青线。金釉和晕开的底色分别受发声与车距影响。
function sketch(){
 return leaf((g,w,h)=>{
  let R=rng(8711)
  g.translate(w/2,0)
  let color=g.createLinearGradient(0,0,0,h)
  for(let [t,c] of [[0,'#172d5400'],[.179,'#122950a8'],[.364,'#132947dd'],[.731,'#16334b8d'],[1,'#18263a00']])color.addColorStop(t,c)
  g.fillStyle=color;g.fillRect(-w/2+38,0,w-76,h)
  for(let i=0;i<1589;i++){
   let x=(R()-.5)*(w-84),y=R()*h
   g.globalAlpha=R()*.174*min(1,y/311,(h-y)/211)
   g.fillStyle=i%3?white:celadon
   g.fillRect(x,y,1+R()**2*2.74,2+R()**2*69)
  }
  g.globalAlpha=1
  g.save()
  g.translate(0,426)
  for(let z of [-1,1]){
   g.save();g.scale(z,1)
   pen(g,[[0,-128,9],[31,-126,23],[32,-86,14],[14,-67,.73]],white,171,13)
   pen(g,[[0,-93,9],[58,-79,32],[64,8,40],[108,58,12],[99,67,3]],gold,218,12)
   pen(g,[[2,-67,2],[24,-42,17],[27,2,18],[47,31,.2]],white,391,7)
   pen(g,[[109,51,4],[59,39,14],[0,41,15]],white,139,9)
   pen(g,[[117,56,1],[93,83,19],[41,92,19],[-3,96,6]],white,109,9)
   for(let i of [0,1]){
    let x=122+i*23
    pen(g,[[x+2,-43,.3],[x+14,-11,11],[x+9,32,2]],i?gold:white,531+i,8)
   }
   arcPen(g,0,19,181,-1.214,.973,celadon,7,1.124)
   g.restore()
  }
  spot(g,0,98,17,gold,0,.937)
  pen(g,[[0,101,16],[-4,123,23],[2,161,.6]],white,31,9)
  g.restore()
  for(let k of [-1,1]){
   g.save()
   g.scale(k,1)
   pen(g,[[216,31,.1],[221,241,14],[191,466,17],[222,719,11],[215,1427,.2]],gold,197+2*k,22)
   pen(g,[[221,101,.1],[233,496,13],[226,751,9],[228,1430,.5]],white,665+2*k,21)
   for(let j=0;j<3;j++){
    let y=776+j*238
    pen(g,[[4,y-67,3],[22,y-21,38],[87,y+27,16],[162,y+1,1]],j===0?white:gold,481+j)
    ruyi(g,127,y+.061,.48,white,.21)
    pen(g,[[3,y-2,.2],[39,y+41,9],[139,y+61,2]],celadon,175+j,7)
   }
   g.restore()
  }
 },512,1536)
}
export function resonance(o){
 const map=sketch(),emit=wake(o,'#ffdb81',96),sheets=[]
 function place(row,i,high){
  const at=high?row.above:row.below
  let back=high?27:55,lead=high?6:7.17
  const uniforms={mark:{value:map},note:{value:-1},beat:o.clock,age:{value:0},fromHere:{value:lead/(lead+back)},answering:{value:high?0:1}}
  const m=floorInk(uniforms,`
   uniform sampler2D mark;
   uniform float beat,note,age,fromHere,answering;
   void main(){
    vec2 uv=p;
    float lane=clamp(floor(p.x*3.),0.,2.);
    uv.x=p.x*3.-lane;
    uv.y=1.-p.y;
    // 让铃印落在过线位置。纹路向来车方向延展。
    uv.y=uv.y<=fromHere?uv.y*.275/fromHere:.275+(uv.y-fromHere)*.725/(1.-fromHere);
    vec4 ink=texture2D(mark,vec2(uv.x,1.-uv.y));
    float q=length(vec2(uv.x-.5,(uv.y-.271)*2.73));
    float chosen=1.-step(.1,abs(note-lane));
    float base=note<-.5?1.:.22;
    float fade=mix(base,1.,chosen)*(1.-smoothstep(67.,157.,depth));
    float pulse=.5+.5*sin(uv.y*21.+beat*5.3);
    float strike=(1.-smoothstep(.013,.082,abs(.132+age*1.13-q)))*(1.-smoothstep(.0,.71,age))*chosen;
    float sun=1.-smoothstep(.249,.46,abs(uv.x-.5));
    vec3 hue=mix(vec3(.26,.716,.986),vec3(1.,.582,.141),chosen);
    vec3 color=ink.rgb*(1.24+.31*pulse);
    if(chosen<.5)color=mix(color,vec3(.211,.518,.651)*length(ink.rgb),.76);
    color+=hue*(.094+.146*pulse)*sun*chosen;
    float current=pow(max(0.,sin(21.*uv.y+5.3*beat)),8.)*chosen*answering;
    float cover=sin(3.14159*uv.y);
    color+=hue*(.391*current+.712*strike);
    float opacity=fade*(ink.a+sun*(strike+.221*current+.081)*cover);
    gl_FragColor=vec4(color,clamp(opacity,0.,1.));
    #include <colorspace_fragment>
   }`)
  const item=carpet(o.scene,o.t,m,at-back,at+lead,interval*3,()=>0,.038,14)
  item.visible=false
  sheets.push({at,i,high,item,uniforms})
 }
 function tick(r,s,k,prefs){
  let burst=9
  for(let {at,i,high,item,uniforms} of sheets){
   const d=at-s
   item.visible=d<184&&d> -86&&!r.me.route
   if(!item.visible)continue
   const age=k?r.t-k.stamp[i+(high?0:3)]:70
   let chosen=high?(k?.pitch[i]??-2):remembered(k,i)
   uniforms.note.value=chosen+1;uniforms.age.value=age
   if(age<.839&&age>=0)burst=min(burst,age)
  }
  emit(r,burst,prefs?.fx===false?0:.968)
 }
 return {place,tick}
}
