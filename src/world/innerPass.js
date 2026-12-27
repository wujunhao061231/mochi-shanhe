import * as T from 'three'
import {mesh,geom} from '../util.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {wellOfLight} from './sunbeams.js'
import {clangs,sluices} from '../passRhythm.js'
import {rng,mix} from '../data.js'
const {sin,cos,PI,abs}=Math
const oak='#62341e',red='#893321',gold='#dfaa53',lacquer='#292324',brass='#a86a26',reed='#b77939',eave='#40524c'
// Distances on a branch are physical metres. The columns stay vertical
// while all crossheads, roof tiles and rails run with the climbing deck.
export function shanZhan(o){
 const {t,at,lights}=o
 const f=t.forks.find(z=>z.name==='悬壁栈')
 const R=rng(41322)
 const xy=(d,x=0,y=0)=>t.sample(f.s+d/f.scale,x,y,{},f.id)
 const A=(d,x,y)=>{
  let p=xy(d,x)
  return [p.x,p.y+y,p.z]
 }
 function cast(b,d,k,pitch){
  const a=(x,y,s=0)=>A(d+s,k*x,y)
  const polar=(u,v)=>{
   const [r,h]=[[.19,7.738],[.284,7.692],[.43,7.551],[.56,7.343],[.592,7.278],[.602,6.967],[.721,6.861],[.741,6.797],[.661,6.804],[.533,7.119],[.127,7.594]][Math.round(10*u)]
   const ang=v*2*PI
   return a(4.077+cos(ang)*r,h+pitch+.053*cos(4*ang)*Math.sin(PI*u),r*sin(ang))
  }
  beam(b,a(4.077,8.378),a(4.077,7.598+pitch),.059,gold,.064,6)
  relief(b,polar,10,19,v=>(v>.59&&v<.71||v>.22&&v<.42)?gold:v>.8?lacquer:brass,0,(u,v)=>.824+.31*sin(PI*2*v+.21)+.114*cos(8*PI*v))
  beam(b,a(4.077,7.211),a(4.077,6.269+pitch),.037,oak,.043,5)
  jewel(b,...a(4.077,6.586+pitch),.131,.257,.131,gold)
  for(let i=0;i<5;i++){
   let w=(i-2)*.037
   chain(b,[a(4.077+w,6.354+pitch),a(4.091+w,6.181+pitch,.042),a(4.23+w*2,5.584+pitch,.179),a(4.268+w*2.37,5.473+pitch,.26)],i%2?red:'#df5728',.034,4)
  }
 }
 for(let [section,d,e] of [[0,37,91],[1,131,194]]){
  const n=7
  const u=i=>mix(d,e,i/n)
  piece(o,'shanZhan'+section,b=>{
   for(let j=0;j<=n;j++){
    const m=u(j)
    const q=xy(m),r=q.width+.856
    for(let k of [-1,1]){
     const pole=(x,y,z=0)=>A(m+z,k*x,y)
     beam(b,pole(r,-5.83),pole(r,8.87),.318,red,.241,9,skin.wood)
     beam(b,pole(r,1.277),pole(r,1.598),.364,brass,.351,8)
     beam(b,pole(r,6.437),pole(r,7.44),.307,oak,.393,8)
     for(let i=0;i<3;i++){
      const h=7.376+i*.334
      const w=.661+.482*i
      beam(b,pole(r-w,h),pole(r+w*.688,h),.237,i%2?gold:eave,.216,4,skin.wood)
      beam(b,pole(r,h,-w*.914),pole(r,h,w*.914),.191,i%2?red:oak,.184,4,skin.wood)
     }
     beam(b,pole(r,5.774),pole(r-2.14,8.452),.18,reed,.129,6,skin.wood)
     beam(b,pole(r,-3.143),pole(.41,-.683),.267,oak,.206,5,skin.wood)
     if(j===n)continue
     const g=u(j+1)
     for(let h of [7.24,8.38])beam(b,pole(r,h),A(g,k*(xy(g).width+.856),h),.206,oak,.187,4,skin.wood)
     for(let i=0;i<4;i++){
      let t=i/4,st=mix(m,g,t),mid=mix(m,g,t+.25)
      const tile=(v,a,h=0)=>A(v,k*a*7.322,h+8.463+1.924*(1-a)**2+.421*a**6+.31*cos(PI*(v-d)/(e-d))**8)
      for(let w=0;w<6;w++){
       const y=w/6,z=y+1/6
       b.quad(tile(st,y),tile(st,z),tile(mid,z),tile(mid,y),eave,.82+.312*R(),skin.tile)
       beam(b,tile(st,y,-.099),tile(st,z,-.099),.083,oak,.092,5,skin.wood)
      }
      const lip=(at,h)=>tile(at,1,h)
      b.quad(lip(st,0),lip(st,-.331),lip(mid,-.331),lip(mid,0),red,1,skin.lintel)
      beam(b,lip(st,.1),lip(mid,.1),.116,brass,.118,6)
      if(k===1)beam(b,tile(st,0,.193),tile(mid,0,.193),.232,lacquer,.233,7,skin.tile)
     }
    }
    beam(b,A(m,-6.772,8.379),A(m,6.772,8.379),.281,oak,.266,5,skin.wood)
    beam(b,A(m,0,8.407),A(m,0,10.451),.198,red,.198,7,skin.wood)
   }
   for(let j=0;j<4;j++)if(clangs[j]>d&&clangs[j]<e)cast(b,clangs[j],j%2?1:-1,j%2?.212:0)
  }).reach=244
  t.shelters.push({s:f.s+(d+e)*.5/f.scale,route:f.id,back:(e-d)*.5/f.scale,front:(e-d)*.5/f.scale,h:8.73})
 }
 wellOfLight(o,[47,74,143,171].map((d,i)=>[xy(d),i%2?-3.341:3.4,.017,9.9,4.64,4.7,i%2?4.161:-3.74,-3.61]),'#ffdf98',.143)
}

// Each sluice crosses once. Water falls outside the parapet and the
// open centre gives a clear line of sight even with the bonnet camera.
export function bambooFalls(o,mat){
 const {t,at,scene,clock,clear,terrain}=o
 const f=t.forks[8],units=[]
 const R=rng(18714)
 const v=(d,x=0,y=0)=>t.sample(f.s+d/f.scale,x,y,{},f.id)
 const pt=(d,x=0,y=0)=>{
  const a=v(d,x,y);return [a.x,a.y,a.z]
 }
 const green='#6a6c2c',dark='#423a1b',cork='#d0b268',silk='#19475a'
 piece(o,'longJiCanal',b=>{
  for(let k of [-1,1]){
   const at=(s,x,y)=>pt(s,k*x,y)
   let a=k>0?23:62,z=k>0?193:148
   for(let d=a;d<z;d+=4){
    const e=d+4
    for(let j of [5.47,7.498]){
     b.quad(at(d,j,-.41),at(d,j,-2.53),at(e,j,-2.53),at(e,j,-.41),oak,.85,skin.wood)
     beam(b,at(d,j,-.47),at(e,j,-.47),.174,d%3?green:cork,.156,7,skin.wood)
     beam(b,at(d,j,-.476),at(d+.176,j,-.476),.194,cork,.189,7)
    }
    beam(b,at(d,4,-1.887),at(d,7.814,-1.886),.271,oak,.215,5,skin.wood)
    beam(b,at(d,4.46,-4.337),at(d,6.974,-1.947),.211,dark,.187,5)
   }
  }
  for(let [j,d] of sluices.entries()){
   const k=j===1?-1:1
   const q=(x,y,s=0)=>pt(d+s,k*x,y)
   for(let a of [-1,1]){
    const x=6.348*a
    for(let u of [-.867,.876]){
     beam(b,q(x,-3.792,u),q(x,8.33,u),.207,green,.151,9,skin.wood)
     for(let m=0;m<8;m++){
      let y=7.019-m*1.116
      beam(b,q(x,y-.103,u),q(x,y,u),.221,cork,.211,8)
      if(m===1||m===3)beam(b,q(x,y,u),q(x,y+.152,u),.245,dark,.263,8)
     }
     beam(b,q(x,4.83,u),q(x*.612,7.67,u),.147,green,.117,7)
    }
    for(let y of [1.616,4,6.31,7.565]){
     beam(b,q(x,y,-1.464),q(x,y,1.494),.127,cork,.163,6)
    }
    const u=.994
    b.quad(q(x,7.4,-u),q(x*1.169,7.299,-u),q(x*1.263,4.511,-u),q(x*1.089,4.113,-u),silk,1,skin.cloth)
    for(let y of [7.17,4.68,4.927]){
     let p=x*(1+.086*(7-y)/3)
     b.quad(q(p,y,-u-.05),q(p+x*.167,y-.138,-u-.05),q(p+x*.167,y-.209,-u-.05),q(p,y-.071,-u-.05),cork)
    }
   }
   for(let m=0;m<4;m++){
    let z=(m-1.5)*.377
    for(let i=0;i<6;i++){
     let x=-10.744+2.89*i
     let h=u=>7.946-.038*u
     beam(b,q(x,h(x),z),q(x+2.899,h(x+2.899),z),.201,m===0?reed:green,.218,9,skin.wood)
     beam(b,q(x,h(x),z),q(x+.144,h(x),z),.247,cork,.243,8)
    }
   }
   // Polished bamboo ends and the open lip of the upper race.
   for(let m of [-.989,.989]){
    beam(b,q(-10.856,8.723,m),q(6.713,8.043,m),.221,green,.257,9)
    for(let i=0;i<12;i++){
     const x=-10.741+i*1.536
     beam(b,q(x,8.321-.039*x,m),q(x+.117,8.31-.039*x,m),.265,cork,.271,8)
    }
   }
   const loc=v(d+6,k*11.86),scale=j===1?.757:1.066
   if(clear.rim(loc,scale*6.47)){
    const yaw=-loc.heading-k*1.172
    loc.y+=1.156
    at('waterWheel',loc,yaw,scale)
    at('wheelBed',loc,yaw,scale)
    units.push([loc,yaw,scale])
    const p=v(d+6,k*11.86,-6.288)
    const low=Math.min(terrain.at(p.x,p.z)-3,p.y-7.894)
    b.pole(p.x,p.z,low,p.y-low,2.477,oak,2.641,10,skin.wood)
   }
  }
 }).reach=221
 piece(o,'fullDitch',b=>{
  for(let k of [-1,1])for(let d=k>0?23:62;d<(k>0?193:148);d+=1)
   b.quad(pt(d,k*5.51,-.618),pt(d,k*7.44,-.62),pt(d+1,k*7.44,-.62),pt(d+1,k*5.51,-.618),'#68b2aa',.776+.213*R())
 },mat).reach=177
 let vs=[],uv=[],ix=[]
 for(let [j,d] of sluices.entries()){
  let side=j===1?-1:1
  for(let strip=0;strip<7;strip++){
   let a=.18+R()*.36
   for(let row=0;row<=15;row++){
    let h=row/15,u=vs.length/3
    const width=.217+R()*.094
    for(let s of [0,1]){
     const z=(strip-3.5+s)*width+.034*sin(21*h+4*strip)
     const x=6.424+.371*h+.367*sin(h*PI)+a*.611
     vs.push(...pt(d+z,side*x,7.793-8.628*h**1.594))
     uv.push((strip+s)/7,h)
    }
    if(row<15)ix.push(u,u+1,u+3,u,u+3,u+2)
   }
  }
 }
 const m=new T.ShaderMaterial({
  uniforms:{time:clock},transparent:true,side:T.DoubleSide,depthWrite:false,
  vertexShader:`varying vec2 ribbon;void main(){
   ribbon=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:`uniform float time;varying vec2 ribbon;void main(){
   vec2 p=ribbon;
   float u=p.x+.016*cos(56.*p.y-19.*time+8.71*p.x);
   float v=p.y-.59*time;
   float a=.46+.151*cos(71.*u+16.*v)+.186*sin(137.*u+32.7*v);
   float spray=smoothstep(.91,1.,p.y)+.183*smoothstep(.0,.13,.13-p.y);
   float w=smoothstep(0.,.08,p.x)*(1.-smoothstep(.87,1.,p.x));
   gl_FragColor=vec4(mix(vec3(.339,.718,.701),vec3(.966,.956,.876),.416+.45*sin(152.*u+12.73*v)+spray),w*(.24+a*.633+spray*.267));
  }`
 })
 mesh(scene,geom(vs,ix,uv),m)
 return units
}
