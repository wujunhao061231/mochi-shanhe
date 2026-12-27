import * as T from 'three'
import {PI,TAU,basic,color,texture,blobTexture} from '../util.js'
import {Quill} from '../atelier/quill.js'
import {rng,mix,clamp,smooth} from '../data.js'
import {nearCut} from '../crossings.js'
import {edge} from '../forks.js'
import {beam,chain} from './toolkit.js'
const sin=Math.sin,cos=Math.cos
const scarlet='#cd1809',amber='#ff8624',gold='#ffdf73',cream='#fff7b7',silver='#fff9df',ink='#3e201f'
function flat(q){
 const g=q.build(),c=g.attributes.color.array
 for(let i=0;i<c.length;i++)c[i]*=c[i]
 return g
}
// The lantern is built on hoops. Fins, split paper tail and tassels retain
// a little spring as the central bamboo spine swings on its suspension.
function carp(jade){
 const q=new Quill(4467,true)
 const red=jade?'#156870':scarlet,tone=jade?'#51d3ac':amber
 const point=(u,v,dr=0)=>{
  let a=TAU*v,r=(.08+Math.pow(sin(PI*u),.579)*(1.581-1.11*u))+dr
  let detail=1-.057*Math.abs(sin(u*PI*10))
  return [-2.412+u*4.279,.23-.713*u+cos(a)*r*detail,sin(a)*r*.694*detail]
 }
 q.add(40,18,(u,v)=>{
  let [x,y,z]=point(u,v)
  return [x,y,z,.84+.19*sin(v*PI)+.14*sin(u*PI)]
 },red,{shade:tone,grade:1.38})
 for(let n=1;n<10;n++){
  let u=n/10
  q.add(14,1,(v,w)=>point(u+.009*w,v,.008),n===3||n===7?cream:gold)
 }
 for(let k of [-1,1]){
  for(let n=0;n<3;n++){
   for(let i=0;i<6;i++){
    let u=.361+i*.088+(n%2)*.045
    q.add(5,1,(a,b)=>point(u+.047*sin(a*PI)+.008*b,(.182+n*.066+.071*a)*k,.044),gold)
   }
  }
  q.oval([-1.491,.36,k*.765],[.312,.311,.085],gold,{n:9,m:5})
  q.oval([-1.528,.352,k*.851],[.236,.241,.059],ink,{n:8,m:5})
  q.oval([-1.619,.433,k*.914],[.068,.071,.024],silver,{n:5,m:3})
  q.ribbon([[-.99,-.244,k*.646,.026],[-.55,-.36,k*1.189,.224],[.14,-.76,k*1.374,.308],[.711,-.62,k*1.898,.015]],red,{axis:'y',shade:gold,n:8,m:2})
  q.ribbon([[1.638,-.406,0,.061],[2.16,-.38+k*.427,.21,.281],[2.995,-.34+k*.881,-.031,.461],[3.772,-.28+k*1.427,.247,.006]],red,{axis:'y',shade:tone,n:9,m:3})
  for(let n=0;n<3;n++)q.line([[1.691,-.409,0],[2.45,-.511+k*(.428+n*.22),.126],[3.32,-.392+k*(.916+n*.17),.151],[3.73,-.28+k*1.42,.25]],gold,.018,{m:3,n:8})
  q.line([[-2.369,.07,.08*k,.053],[-2.421,-.351,.423*k,.052],[-1.971,-.727,.843*k,.031],[-1.187,-.787,1.196*k,.006]],gold,.03,{m:3})
 }
 q.ribbon([[-1.291,.971,0,.021],[-.812,1.371,.036,.17],[.232,1.277,.147,.221],[.954,.572,.269,.007]],gold,{axis:'y',shade:red})
 for(let k of [-.81,.293]){
  q.line([[k,.581,0],[k,2.257,0]],ink,.017,{m:3})
  q.line([[k,-.72,0],[k,-1.454,0]],gold,.051,{m:3})
  q.ribbon([[k,-1.38,0,.051],[k+.022,-1.851,.09,.134],[k-.06,-2.154,.157,.077]],scarlet,{axis:'x',shade:gold,n:5,m:1})
 }
 return flat(q)
}
function lantern(){
 const q=new Quill(938,true)
 for(let i=0;i<6;i++){
  let a=i*TAU/6,b=a+TAU/6
  const body=(u,t)=>{
   let v=mix(a,b,u),r=.428+.221*sin(PI*t)+.128*t
   return [r*cos(v),-.886+1.742*t,r*sin(v),.837+.112*cos(a)-.136*(u-.5)**2]
  }
  q.add(3,5,body,'#ffc157',{shade:'#ff440c',grade:-1})
  q.line([body(0,0).slice(0,3),body(0,.4).slice(0,3),body(0,1).slice(0,3)],'#ba431b',.024,{m:3,n:3})
 }
 q.oval([0,.843,0],[.573,.071,.573],'#e37329',{n:6,m:3})
 q.oval([0,-.829,0],[.462,.077,.462],cream,{n:6,m:3})
 return flat(q)
}
function floatingInk(geometry,clock,fish){
 const m=basic('#fff',{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.paperTime=clock
  sh.vertexShader='varying float heat;uniform float paperTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 pos=instanceMatrix[3].xyz;
   float a=dot(pos.xz,vec2(.19,.14));
   float roll=paperTime*1.241+a;
   heat=1.+.097*sin(roll*3.2)+.08*cos(roll*5.);
   ${fish?`
    float y=2.253-position.y;
    transformed.z+=y*.114*sin(roll);
    transformed.z+=smoothstep(1.26,3.734,position.x)*.356*sin(roll*1.41-position.x);
    transformed.y+=y*.018*cos(roll);
    transformed.x+=.146*sin(a+paperTime*1.131)*smoothstep(.471,2.12,-position.y);
   `:`
    transformed.y+=2.318*cos(roll*.516);
    transformed.x+=2.61*sin(roll*.433)+.126*position.y*cos(roll*.748);
    transformed.z+=2.41*cos(roll*.479);
    heat+=.368;`}
  `)
  sh.fragmentShader='varying float heat;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   diffuseColor.rgb*=heat;
   diffuseColor.rgb+=.057*heat*diffuseColor.rgb;
  `)
 }
 m.customProgramCacheKey=()=>'festoon'+fish
 return m
}

export function cordModels(make,p,id){
 if(id!==1)return
 make('cord',b=>{
  for(let k of [-1,1]){
   b.pole(10.5*k,0,-3.1,14.926,.146,'#76291c',.089,7)
   b.pole(10.5*k,0,11.64,.75,.171,p.rim,.01,6)
   for(let h of [.27,1.193,8.216,11.296])b.pole(10.5*k,0,h,.177,.217,'#cb9053',.213,7)
   beam(b,[10.5*k,11.167,0],[7.663*k,10.414,0],.037,ink,.034,4)
   beam(b,[7.663*k,10.414,0],[6.228*k,10.107,0],.036,ink,.036,4)
   b.lantern(8.105*k,9.824,0,'#f43913',.927)
  }
  beam(b,[-6.228,10.107,0],[6.228,10.107,0],.042,ink,.039,5)
 })
}
export function lightParade({t,at,pack,clock,lights,stations,clear}){
 if(t.id!==1)return
 const R=rng(713922)
 const asset=(g,fish=false)=>{
  let q=pack.asset(g,floatingInk(g,clock,fish))
  q.tag=fish?'carp':'skyLamp';q.reach=fish?175:256
  return q
 }
 let fish=[asset(carp(false),true),asset(carp(true),true)]
 let lanterns=asset(lantern())
 for(let [lane,a,z] of [[2,2568,2912],[4,6152,6238]]){
  let f=t.forks[lane-1],j=0
  for(let s=a;s<=z;s+=(lane===2?38.734:53.68)/(f?.scale||1)){
   let p=t.sample(s,0,0,{},lane)
   if(!lane&&stations.some(k=>Math.abs(s-k)<21)||p.width+2<Math.max(p.left,p.rightEdge))continue
   if(lane===4||!clear.rim(p,p.width+1.795,lane))continue
   let sign=j%2?1:-1
   at('cord',p,-p.heading,(p.width+.923)/10.5,1,1)
   let pair=lane===0&&j%3!==2
   for(let k of pair?[-1,1]:[1]){
    let size=pair?.947:lane?.96:1.16,h=10.107-2.25*size,x=pair?3.186*k:sign*.44
    let q={x:p.x+x*p.right,y:p.y+h,z:p.z+x*p.sin}
    at(fish[+(pair?k===1:j%4===3)],q,-p.heading,sign*k*size,size,size)
    lights.push(q)
   }
   j++
  }
 }
 // The bridge appears below a moving cluster of lanterns. There are no
 // ribbons across the track at these points, leaving the sky open.
 for(let [lane,start,end,n] of [[0,124,277,9],[5,2512,3042,154],[0,3746,4024,22],[0,5221,5641,33],[4,6176,6361,22]]){
  for(let j=0;j<n;j++){
   let s=mix(start,end,R()),sign=R()<.5?1:-1,x=sign*(7+R()**1.24*57),y=8.7+R()**1.46*33
   let q=t.sample(s,x,y,{},lane)
   if(lane===5){q.y=Math.max(18.1,q.y-y-5.12+R()**1.35*25)}
   if(!clear.rim(q,3.84,lane))continue
   if(lane===5&&Math.abs(x)<12.91){R();continue}
   let h=R()*.634+(lane===5?.876:.573)
   at(lanterns,q,R()*TAU,h)
  }
 }
}
