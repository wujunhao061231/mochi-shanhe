import * as T from 'three'
import {basic,PI,TAU} from '../util.js'
import {smooth,mix,clamp} from '../data.js'
import {curve} from '../atelier/quill.js'
import {sculpt,plate,corolla} from './azurite.js'
import {articulate} from './movingPart.js'
const {sin,cos,abs}=Math
const ground='#123f48',stone='#234f60',river='#0f6263',aqua='#1c9586',oasis='#68bfa3',pale='#bbe2be',cream='#ffeec3',bone='#ffffdd',gilt='#ffd071',ochre='#d1994a',flame='#e16d32',red='#bd412b',brick='#941c19',chestnut='#743926',umber='#5b3220',ink='#341f22',pink='#f5a982'
const radial=(a,x,y,z)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z]
const seq=(n,path)=>Array.from({length:n+1},(_,i)=>path(i/n))
// A relief assembled from swept, convex and concave ribbons. Exactly
// three ears form the sides of a triangle. The tip of each ear touches
// the crown of the next hare. No pasted repeat of a six-eared animal.
function runningHares(q){
 for(let j=0;j<3;j++){
  let a=j*TAU/3
  let pt=(x,y,z,r)=>[...radial(a,x,y,z),r]
  let path=p=>p.map(v=>pt(...v))
  function stroke(p,c,r,z=.44,n=19){
   q.line(path(p.map(([x,y,v])=>[x,y,z,v??r])),c,r,{n,m:5})
  }
  function relief(A,B,c,edge,z,bulge,band=.021){
   let left=curve(A),right=curve(B)
   function hide(u,v,dh=0){
    let [x,y]=left(u),[X,Y]=right(u)
    return pt(mix(x,X,v),mix(y,Y,v),z+dh+bulge*(4*v*(1-v))**.61*sin(PI*u)**.39)
   }
   q.add(26,9,(u,v)=>hide(u,v),c,{shade:edge})
   for(let k of [0,1]){
    q.line(seq(32,u=>hide(u,k,.006)),umber,band,{n:32,m:5})
    q.line(seq(28,u=>hide(u,k?.914:.081,.011)),k?gilt:bone,band*.409,{n:28})
   }
  }
  // In the foremost pose the rabbit faces left. The nose points along
  // the tangent of the inner wheel. Its hind foot sweeps the next brow.
  relief([[1.93,.76],[2.291,.681],[2.741,.263],[2.691,-.12],[2.338,-.517],[2.542,-.917],[2.436,-1.313]],
    [[1.93,.76],[2.14,.518],[2.422,.169],[2.368,-.081],[2.157,-.448],[2.324,-.913],[2.436,-1.313]],ochre,cream,.156,.124)
  relief([[.604,1.743],[.377,2.102],[-.124,2.294],[-.561,2.469],[-1.089,2.376],[-1.246,2.536]],
    [[.604,1.743],[.29,1.963],[-.166,2.101],[-.54,2.323],[-1.104,2.226],[-1.246,2.536]],'#e7ad77',gilt,.133,.136)
  const tail=pt(2.691,.019,.211)
  q.oval(tail,[.246,.198,.151],cream,{shade:ochre,n:15,m:9})
  let A=[[.004,1.84],[.227,2.081],[.491,2.414],[1.038,2.596],[1.623,2.396],[2.217,1.961],[2.689,1.316],[2.817,.711],[2.663,.24],[2.37,.176]]
  let B=[[.004,1.84],[.297,1.449],[.571,1.446],[.972,1.437],[1.496,1.546],[1.774,1.294],[1.829,.871],[1.931,.486],[2.122,.241],[2.37,.176]]
  relief(A,B,j===1?cream:bone,j===0?'#f6ca85':j===1?'#d88e54':'#f5ddaa',.192,.327,.027)
  // Curled haunch and forepaw over the breast, outlined like mineral ink.
  relief([[.977,1.936],[.72,1.812],[.286,1.971],[-.083,2.134],[-.475,2.037],[-.842,1.942],[-1.251,1.911],[-1.417,1.768]],
    [[.977,1.936],[.788,1.536],[.324,1.561],[-.041,1.794],[-.511,1.878],[-.823,1.819],[-1.259,1.712],[-1.417,1.768]],cream,bone,.521,.114,.019)
  relief([[2.427,1.658],[2.147,1.52],[1.846,1.134],[1.923,.698],[2.151,.466],[2.376,.036],[2.016,-.646],[1.989,-1.203]],
    [[2.427,1.658],[2.613,1.28],[2.613,.84],[2.477,.673],[2.386,.333],[2.523,.057],[2.181,-.7],[1.989,-1.203]],bone,cream,.397,.213,.018)
  stroke([[.546,2.233,.005],[.914,2.428,.048],[1.467,2.327,.04],[1.904,2.083,.034],[2.231,1.739,.002]],ochre,.03,.489)
  stroke([[1.578,2.134,.005],[1.381,2.109,.037],[1.149,1.909,.029],[1.316,1.726,.029],[1.424,1.818,.011]],aqua,.018,.529)
  stroke([[2.201,1.261,.003],[2.093,1.038,.034],[2.222,.884,.023],[2.323,.981,.004]],flame,.021,.623)
  // Shared ear. The end points lie on adjacent vertices at radius 1.371.
  let A0=radial(0,0,1.37,0),A1=radial(TAU/3,0,1.37,0)
  let p=(u,k)=>{
   let w=.198*k*sin(PI*u)**.811
   return [mix(A0[0],A1[0],u)+.8660254*w,mix(A0[1],A1[1],u)-.5*w]
  }
  relief(seq(6,u=>p(u,1)),seq(6,u=>p(u,-1)),cream,bone,.539,.097,.029)
  relief(seq(7,u=>p(.066+.856*u,.534)),seq(7,u=>p(.066+.856*u,-.543)),pink,red,.614,.043,.012)
  relief([[-.613,1.574],[-.373,1.947],[-.061,2.092],[.23,2.067],[.364,1.911],[.412,1.723],[.18,1.359],[-.001,1.309]],
    [[-.613,1.574],[-.571,1.414],[-.438,1.387],[-.361,1.29],[-.197,1.261],[-.118,1.321],[-.047,1.314],[-.001,1.309]],
    bone,cream,.559,.231,.019)
  let nose=pt(-.581,1.568,.651)
  q.oval(nose,[.053,.054,.037],brick)
  let [x,y,z]=pt(-.237,1.77,.801)
  q.oval([x,y,z],[.078,.078,.034],ink)
  q.oval([x-.026,y+.017,z+.041],[.022,.024,.011],bone)
  stroke([[-.427,1.78,.003],[-.275,1.899,.029],[-.129,1.91,.018],[-.019,1.928,.003]],umber,.016,.793)
  stroke([[-.558,1.49,.003],[-.418,1.461,.019],[-.317,1.536,.002]],brick,.013,.749)
  stroke([[.371,1.488,.014],[.486,1.813,.037],[.326,2.148,.023]],j===1?river:red,.024,.594)
  q.oval(pt(.428,1.68,.619),[.073,.067,.096],gilt)
 }
}
function border(q,r,w,c,z=.034,n=76){
 const p=seq(n,u=>[r*cos(u*TAU),r*sin(u*TAU),z])
 q.line(p,c,w,{m:7,n})
}
function lotus(q){
 // The high-relief petals describe a hollow dome. Secondary leaves
 // stay behind the main eight, exposing slivers of sky as it turns.
 for(let ring of [1,0])for(let j=0;j<8;j++){
  let a=TAU*(j+ring*.5)/8
  const len=ring?2.214:2.629,base=ring?3.031:3.087
  let h=(u,v,offset=0)=>{
   let r=base+len*u+.12*sin(4*PI*v)*sin(u*PI)
   let w=1.777*(ring?.717:1)*(2*v-1)*sin(PI*u**1.311)**.674
   let lift=(ring?-.547:-.281)+.61*sin((.231+u)*PI)-.487*cos(PI*(v-.5))*sin(u*PI)
   lift+=.527*u**5+offset
   return radial(a,w,r,lift)
  }
  let tip=ring?river:j%2?red:brick
  q.add(21,11,(u,v)=>h(u,v),ring?oasis:j%2?pink:ochre,{shade:tip})
  for(let k of [0,1]){
   q.line(seq(23,u=>h(u,k,.041)),gilt,ring?.032:.056,{n:29,m:6})
   q.line(seq(23,u=>h(u,k?.886:.114,.031)),ring?ground:chestnut,.037,{n:28,m:5})
  }
  q.add(19,5,(u,v)=>h(.094+.871*u,.5+(v-.5)*.96*sin(PI*u)**.928,.04),
    ring?river:golden(j),{shade:ring?aqua:flame,toe:ring?oasis:pink})
  if(!ring){
   for(let k of [-1,1]){
    let p=seq(14,u=>h(.136+.684*u,.5+k*.324*sin(PI*u*1.044),.095))
    q.line(p,cream,.041,{n:19})
    let bud=h(.576,.5+k*.166,.113)
    q.oval(bud,[.122,.137,.108],river,{shade:oasis})
   }
   q.line(seq(14,u=>h(.144+.626*u,.5,.159)),pale,.037,{n:21})
  }
 }
 function golden(j){return j%2?gilt:cream}
}
function wheel(q){
 plate(q,0,0,.004,3.367,3.367,ground,river,-.11,64)
 plate(q,0,0,-.108,3.438,3.438,river,ground,-.091,64)
 for(let [r,w,c,z] of [[3.019,.044,gilt,.102],[3.117,.059,brick,.148],[3.257,.16,stone,.105],[3.476,.049,gilt,.113],[3.509,.049,brick,.02],[3.546,.038,gilt,-.027]]){
  border(q,r,w,c,z)
 }
 for(let j=0;j<48;j++){
  let a=(j+.5)*TAU/48
  let p=(x,y,z)=>radial(a,x,y,z)
  let u=p(0,3.281,.301)
  let A=[p(0,3.119,.24),p(.19,3.281,.273),p(0,3.424,.191)],B=[A[0],p(-.19,3.281,.273),A[2]]
  q.leaf(A,B,j%2?red:river,{n:4,m:2,shade:j%2?pink:aqua})
  q.oval(u,[.064,.068,.047],gilt,{n:6,m:4})
 }
 border(q,5.625,.146,ground,-.242,88)
 border(q,5.831,.084,ochre,-.181,92)
 border(q,5.969,.061,ground,-.223,94)
 for(let j=0;j<32;j++){
  let th=TAU*j/32
  let p=(x,y,z)=>radial(th,x,y,z)
  q.line([p(-.561,5.769,-.18),p(-.271,5.552,-.177),p(0,5.273,-.136),p(.271,5.552,-.177),p(.561,5.769,-.18)],gilt,.04,{n:14})
  if(j%4===2){
   let v=p(0,5.494,-.097)
   corolla(q,...v,.346,chestnut,flame,cream,6)
  }
 }
}
export function threeHares(o,s,y,size,pitch){
 let rabbits=sculpt(o,'chaseRound',runningHares,312)
 let petals=sculpt(o,'chaseEight',lotus,351)
 let disc=sculpt(o,'chaseCore',wheel,358)
 let tr=o.t.sample(s,0,y)
 let yaw=-tr.heading
 let parent=new T.Object3D()
 parent.position.set(tr.x,tr.y,tr.z)
 parent.rotation.set(pitch,yaw,0,'YXZ')
 parent.updateMatrix()
 let spin=articulate(o,rabbits,tr,yaw,size)
 let pulse=articulate(o,petals,tr,yaw,size)
 o.at(disc,tr,yaw,size,size,size,0,pitch)
 const root={x:0,y:0,z:0},project=transmitted(o,rabbits.geo,s+19,.247)
 return (time,extra,light,wind)=>{
  const a=time*.514+extra
  project(a,light,wind)
  spin(root,0,size,a,0,parent.matrix)
  pulse(root,0,size,.047*sin(time*.881),0,parent.matrix)
 }
}

function transmitted(o,shape,s,power){
 // The optical print is the actual chased geometry, projected onto
 // the incline. Evaluate grade, bank and change of grade along it.
 const p=o.t.sample(s),a=o.t.sample(s-11),b=o.t.sample(s+11)
 const m=basic('#ffffff',{transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:true,forceSinglePass:true,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1.2})
 const data={value:new T.Vector4(0,1,power,.637)}
 m.onBeforeCompile=sh=>{
  sh.uniforms.angle=data
  sh.vertexShader='uniform vec4 angle; varying float innerRay;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec2 d=vec2(position.x*angle.y-position.y*angle.x,position.x*angle.x+position.y*angle.y);
   d*=vec2(2.214,2.646);
   float curve=d.y*d.y;
   float groundY=d.x*${p.bank.toFixed(6)}+d.y*${((b.y-a.y)/22).toFixed(6)}+curve*${((b.y+a.y-2*p.y)/242).toFixed(7)}+d.x*d.y*${((b.bank-a.bank)/22).toFixed(7)};
   transformed=vec3(d.x,groundY+.132+position.z*.012,-d.y);
   innerRay=angle.z*(.617+.217*angle.w)*(.376+.621*position.z);
  `)
  sh.fragmentShader='varying float innerRay;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   diffuseColor.rgb=vec3(.959,.728,.296)*(.611+.539*diffuseColor.g);
   diffuseColor.a=innerRay;
  `)
 }
 m.customProgramCacheKey=()=>'chasePrint'+s
 const g=new T.Mesh(shape,m)
 g.frustumCulled=false;g.visible=false;g.renderOrder=2
 g.rotation.y=-p.heading
 g.position.set(p.x,p.y,p.z)
 o.scene.add(g)
 return (angle,light,alpha)=>{
  g.visible=light>0
  if(g.visible)data.value.set(sin(angle),cos(angle),power*light,alpha)
 }
}
