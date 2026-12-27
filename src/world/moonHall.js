import * as T from 'three'
import {PI,TAU,geom,mesh} from '../util.js'
import {mix,rng,mod} from '../data.js'
import {skin} from '../craft.js'
import {chain,carved,beam,jewel,ovalArc} from './toolkit.js'
import {crown} from './skyPavilion.js'
import {local} from '../portals.js'
import {piece} from './fabrication.js'

const {min,max,hypot,sin,cos,abs}=Math
const eastWest=[-1,1],rose='#932d22',amber='#ffad36',paper='#ffdfa1',gold='#d99c44',roof='#153951',edge='#386373',ink='#242432',pink='#d75a35',teal='#2a756d',stone='#777888',ivory='#eee2ca',wood='#523836',pale='#acb2b1',redwood='#773b31'
function pedestal(b,r){
 b.pole(0,0,-3.143,3.137,r*.817,stone,r*.919,12,skin.brick)
 b.pole(0,0,-.614,.613,r*.929,ivory,r,12,skin.brick)
 b.pole(0,0,-.012,.236,r,pale,r*.993,12)
 b.pole(0,0,.144,.177,r*.967,stone,r*.957,12)
 for(let j=0;j<24;j++){
  const a=j*TAU/24,d=a+TAU/24
  let x=cos(a)*r*.911,z=sin(a)*r*.911
  b.pole(x,z,.281,1.084,.138,pale,.11,5)
  jewel(b,x,1.461,z,.185,.222,.185,ivory,6,3)
  for(let h of [.65,1.169])beam(b,[x,h,z],[cos(d)*r*.911,h,sin(d)*r*.911],.09,h>1?ivory:pale,.081,4)
 }
}

function hall(b){
 pedestal(b,8.73)
 for(let i=0;i<3;i++){
  let h=[.33,7.81,13.86][i],H=[5.91,4.927,4.694][i],r=[6.627,5.133,3.846][i],t=h+H
  b.pole(0,0,h,H,r*.773,rose,r*.767,8,skin.wood)
  b.pole(0,0,h-.143,.304,r*1.194,teal,r*1.231,8,skin.lintel)
  if(i){
   b.pole(0,0,h+.223,.517,r*1.171,wood,r*1.143,8,skin.rail)
   b.pole(0,0,h+.724,.161,r*1.177,gold,r*1.191,8)
  }
  for(let j=0;j<8;j++){
   let a=j*PI/4,d=a+PI/4
   const p=(u,y,f)=>[mix(cos(a),cos(d),u)*r*f,y,mix(sin(a),sin(d),u)*r*f]
   let x=r*cos(a),z=r*sin(a)
   b.pole(x,z,h,H,r*.047,rose,r*.043,8,skin.wood)
   b.pole(x,z,h,.47,r*.073,stone,r*.064,8,skin.brick)
   for(let u of [.72,H-.99,H-.823])b.pole(x,z,h+u,.112,.31,gold,.31,8)
   let y=h+.981,top=t-1.468
   b.quad(p(.027,y,.778),p(.973,y,.778),p(.973,top,.778),p(.027,top,.778),paper,1.58,skin.screen)
   let m=i===2?3:5
   for(let k=0;k<=m;k++)beam(b,p(k/m,y-.222,.789),p(k/m,top+.163,.789),.067,wood,.071,4)
   for(let h0 of [y-.147,y+.35,top+.061,top+.148])beam(b,p(0,h0,.791),p(1,h0,.791),.069,gold,.068,4)
   let xx=x*1.183,zz=z*1.183
   b.lantern(xx,t-1.913,zz,i===1?pink:amber,i===2?.905:1.275)
   beam(b,[xx,t-1.187,zz],[xx,t-.131,zz],.043,wood)
   for(let l=0;l<3;l++){
    let y=t-.917+.314*l,s=.055*l
    beam(b,p(-.06-s,y,1.031),p(.06+s,y,1.031),.183,l===1?teal:redwood,.183,4,skin.lintel)
    beam(b,p(0,y,.968),p(0,y,1.146+s),.172,l===1?gold:rose,.172,4)
   }
   beam(b,p(0,t-.483,1),p(1,t-.483,1),.191,teal,.189,6,skin.lintel)
   beam(b,p(0,t-.724,1),p(1,t-.724,1),.072,gold,.072,5)
  }
  const e=r*1.469
  crown(b,t,e,i===2?6.877:3.772,8,i===1?'#133046':roof,gold)
  for(let j=0;j<8;j++){
   let a=(j+.5)*PI/4
   let x=cos(a)*e,z=sin(a)*e
   beam(b,[x,t+.72,z],[x,t-.126,z],.041,ink)
   b.pole(x,z,t-.424,.322,.199,amber,.089,7)
  }
 }
 b.pole(0,0,26.34,1.642,.117,teal,.052,6)
 jewel(b,0,27.916,0,.177,.221,.177,gold,8,5)
}

// The round garden window is a genuine aperture. A shallow gold reveal
// and a dark rear lip go in and out of alignment going round the bend.
function screen(b,shape){
 const radius=2.061,h=2.827,H=5.417,w=4.916
 b.clad(skin.brick,0,-4.237,0,w*2.023,4.368,2.68,stone,.938,1.085)
 b.prism(0,.076,0,w*2.19,.317,2.87,pale)
 b.clad(skin.brick,0,.36,0,w*2,.319,.827,stone,.828)
 for(let k of eastWest){
  const pt=(a,r,z)=>[r*cos(a),h+r*sin(a),z]
  function edge(a){return min(2.596/max(.0001,abs(sin(a))),w/max(.0001,abs(cos(a))))}
  let angles=[0,TAU]
  for(let i=1;i<48;i++)angles.push(TAU*i/48)
  for(let x of [-w,w])for(let y of [-2.596,2.596])angles.push((Math.atan2(y,x)+TAU)%TAU)
  angles.sort((a,z)=>a-z)
  for(let i=1;i<angles.length;i++){
   let a=angles[i-1],d=angles[i],z=k*.354
   const l=pt(a,radius,z),m=pt(d,radius,z),v=pt(a,edge(a),z),u=pt(d,edge(d),z)
   const uv=p=>[p[0]*.193,p[1]*.204]
   b.quad(l,m,u,v,ivory,.859+.126*k,skin.plaster,[...uv(l),...uv(m),...uv(u),...uv(v)])
   if(k===1)b.quad(l,m,pt(d,radius,-z),pt(a,radius,-z),wood,.855,skin.wood)
  }
  ovalArc(b,0,h,.364*k,2.133,2.133,wood,.146,0,TAU,44)
  ovalArc(b,0,h,.509*k,2.157,2.157,gold,.047,0,TAU,44)
  b.pole(4.813*k,0,.271,H,.247,redwood,.228,8,skin.wood)
  b.lantern(4.236*k,4.343,.891*k,shape?paper:amber,1.113)
  b.prism(3.598*k,2.223,.413,1.423,.959,.132,teal)
  b.clad(skin.lattice,3.598*k,2.288,.492,1.136,.823,.057,gold,1.1)
 }
 if(shape){
  ovalArc(b,0,h,0,1.187,1.187,teal,.053,0,TAU,32)
  for(let i=0;i<16;i++){
   let a=i*TAU/16
   beam(b,[2.058*cos(a),h+2.058*sin(a),0],[1.177*cos(a),h+1.177*sin(a),0],.044,wood,.05,5)
  }
 }
 b.clad(skin.lintel,0,H-.334,0,9.98,.433,.921,teal,1.12)
 b.roof(0,H,0,10.204,2.688,.842,roof,edge,false,.869)
}
export function moonHallModels(make,id){
 if(id!==7)return
 make('guiHall',hall)
 make('guiPeach',b=>bloom(b,true))
 make('guiJade',b=>bloom(b,false))
 make('guiWindow',b=>screen(b,false))
 make('guiFan',b=>screen(b,true))
}

export function moonHall(o){
 const {t,terrain,at,clear}=o
 const spark=festoon(o)
 o.model.guiHall.reach=315
 o.model.guiWindow.reach=o.model.guiFan.reach=161
 const bases=[
  [8081,32,14,-4,'guiHall',1.429,4,.687],
  [7975,28,10,-6,'wuPavilion',1.168,4,1.072],
  [8134,29,10,-4,'tree_gui1',1.224,4,PI+.29],
  [7946,41,16,-5,'guiHall',1.383,0,-1.21],
  [8073,55,21,35,'guiHall',1.207,0,-1.14],
  [8154,32,12,18,'wuPavilion',1.441,0,-1.219],
  [8217,44,14,31,'guiHall',1.119,0,-1.14],
  [8359,31,11,-3,'tree_gui1',1.35,0,PI]
 ]
 for(let data of bases)o.cassiaRock(...data)
 let R=rng(186721)
 for(let [s,x,w,h,n,r] of [
  [7917,24,7,.7,0,1.332],[7940,24,8,4,2,1.242],[7973,23,7,1,1,1.03],
  [7989,36,14,5,3,1.384],[8012,21,6,-1,0,1.299],[8038,28,9,1,2,1.552],
  [8066,27,10,8,1,1.34],[8079,19,5,1,0,.937],[8108,-25,8,1,2,1.37],
  [8131,22,7,8,1,1.033],[8144,-22,6,2,1,.847],[8171,26,8,12,0,1.322],
  [8183,22,6,7,1,1.081],[8196,-23,7,-1,2,.947],[8226,21,6,6,2,1.211],
  [8253,29,9,15,0,1.617],[8278,23,7,9,1,1.433],[8291,37,13,17,3,1.413],
  [8313,19,5,4,0,1.086],[8325,42,15,11,2,1.663],[8342,23,7,8,1,1.083]
 ])o.cassiaRock(s,x,w,h,n===3?'tree_wu1':'tree_gui'+n,r,0,(x>0?PI:0)+(R()-.5)*.734)
 // A broken line of white walls follows the contour, letting the driver
 // see pillars, branches and sky through successive round windows.
 for(let [s0,n,d,scale] of [[8022,4,17.78,1.188],[8103,2,17.19,.954],[8243,3,16.78,1.166]]){
  for(let i=0;i<n;i++){
   let s=s0+i*9.442*scale
   const base=t.sample(s),p=t.sample(s,d)
   p.y=base.y+.31+base.bank*(base.rightEdge+.31)
   if(!clear.rim(p,3.31))continue
   if(terrain.at(p.x,p.z)<p.y-3.211){
    const cap=o.summit(p,3.612,p.y-1.974,3,-p.heading,.91)
    if(!cap)continue
   }
   at(i%3===0?'guiFan':'guiWindow',p,-p.heading-PI*.5,scale,scale,scale,-base.pitch)
  }
 }
 return spark
}

const cords=[[8118.3,1,10.187],[8157,-1,9.231],[8194.1,1,10.32],[8218.61,-1,11.2]]
// A silk flower with eight folded petals. The pointed tip turns
// outwards, and the inner paper shell stays the colour of a candle.
function bloom(b,peach){
 const base=peach?'#ac3830':'#206764',mid=peach?'#ff9466':'#80dbcf'
 b.pole(0,0,-.437,1.019,.451,paper,.369,10,skin.lamp)
 b.pole(0,0,.581,.104,.387,redwood,.291,10)
 for(let j=0;j<8;j++){
  let a=j*PI/4
  const p=(u,f)=>{
   let t=a+f*.48*(sin(PI*u)**.737+.011)
   let h=-.61+1.253*u
   let r=.141+.709*u+.297*sin(PI*u)-.117*f*f
   return [cos(t)*r,h,sin(t)*r]
  }
  for(let k=0;k<7;k++){
   const v=k/7,u=(k+1)/7
   for(let f of [-1,0]){
    const c=k<2?base:k<6?mid:paper
    b.quad(p(v,f),p(v,f+1),p(u,f+1),p(u,f),c,.939+.443*u,skin.lamp)
   }
   beam(b,p(v,0),p(u,0),.027,gold,.029,4)
  }
 }
 b.pole(0,0,-.679,.23,.227,gold,.218,10)
 b.pole(0,0,-1.459,.812,.127,base,.044,6)
 b.pole(0,0,-1.338,.082,.132,gold,.131,6)
}
function festoon(o){
 let R=rng(1456163),lamps=[]
 const {t,at}=o
 for(let [i,[s,k,h]] of cords.entries()){
  let mid=t.sample(s)
  const point=(u,h0=0)=>local(mid,u*16.847,h+3.428*u*u+u*.413+h0,k*3.737*u)
  const xyz=(p)=>[p.x,p.y,p.z]
  const knots=[]
  piece(o,'guiCord'+i,b=>{
   for(let sign of eastWest){
    const p=point(sign),base=o.terrain.at(p.x,p.z)
    const top=p.y
    let foot=min(base-2.171,mid.y-5.63)
    if(foot<mid.y-12){
     o.summit(p,2.834,mid.y-.61,3,-mid.heading,1.107)
     foot=mid.y-9
    }
    b.pole(p.x,p.z,foot,mid.y-foot+2,1.128,stone,.873,8,skin.brick)
    b.pole(p.x,p.z,mid.y-.827,top-mid.y+1.47,.488,rose,.359,10,skin.wood)
    for(let [y,r,f,c] of [[mid.y+1.917,1,.293,pale],[top-.348,.616,.344,teal],[top-.102,.682,.242,gold],[top+.429,.629,.438,teal]])b.pole(p.x,p.z,y,f,r,c,r*.964,8)
    jewel(b,p.x,top+1.17,p.z,.495,.58,.495,gold,8,6)
    let arm=point(sign*.817,-.227)
    beam(b,[p.x,top-.844,p.z],xyz(arm),.151,teal,.197,6)
    beam(b,[p.x,top-4.364,p.z],xyz(arm),.251,redwood,.157,6,skin.wood)
   }
   for(let j=-8;j<=8;j++){
    const u=j/8,p=point(u)
    if(j<8){
     let next=point(u+.125)
     beam(b,xyz(p),xyz(next),.08,wood,.078,5)
     beam(b,xyz(point(u,.111)),xyz(point(u+.125,.111)),.047,gold,.047,5)
    }
    if(abs(j)===8)continue
    let drop=j%2?.727+.247*R():j===0?1.193:1.663
    let size=(j%2?.621:.834)*(i===1?1.057:.856)
    let q=point(u,-drop)
    beam(b,xyz(p),xyz(q),.038,redwood,.031,4)
    knots.push([q,size,j])
   }
  })
  for(let [q,size,j] of knots){
   let jade=(abs(j)+i)%3===0
   at(jade?'guiJade':'guiPeach',q,-mid.heading+R()*TAU,size)
   lamps.push([q,size,j,i,k,jade])
  }
 }
 return festivalLight(o,lamps)
}

// Four travelling pools share the actual camber and spacing of the
// roadway, including its diagonals. Each colour comes from a light
// above the same piece of stone.
function festivalLight(o,lamps){
 const {t,scene}=o,vertices=[],uv=[],indices=[],marks=[],dye=[]
 const warm=new T.Color('#ff9746'),jade=new T.Color('#65edc3')
 function vert(p,u,v,r,bay,h,pearl){
  vertices.push(p.x,p.y,p.z);uv.push(u,v);marks.push(r,bay,h)
  let c=pearl?jade:warm
  dye.push(c.r,c.g,c.b)
 }
 function quad(a,b,c,d){indices.push(a,b,c,c,b,d)}
 for(let [p,w,j,i,k,green] of lamps){
  let n=vertices.length/3
  for(let l=0;l<4;l++)vert(p,2*(l%2)-1,l<2?-1:1,w*4.13,i,k*j,green)
  quad(n,n+1,n+2,n+3)
 }
 for(let [bay,[s,k]] of cords.entries()){
  let n=Math.ceil(18/t.step)
  for(let i=-n;i<=n;i++){
   let row=t.rows[Math.round(s/t.step)+i]
   for(let j=0;j<=16;j++){
    let x=mix(-row.left,row.rightEdge,j/16)
    let q=local({...row,right:cos(row.heading),sin:sin(row.heading)},x,row.bank*x+.012,0)
    let lateral=x/2.106,m=vertices.length/3
    vert(q,lateral,i*t.step-.466*k*lateral,0,bay,k*lateral,(abs(Math.round(lateral))+bay)%3===0)
    if(i<n&&j<16)quad(m,m+1,m+17,m+18)
   }
  }
 }
 const g=geom(vertices,indices,uv,dye)
 g.setAttribute('bay',new T.Float32BufferAttribute(marks,3))
 g.computeBoundingSphere()
 const power=new T.Vector4(-100,-100,-100,-100)
 const m=new T.ShaderMaterial({
  uniforms:{gather:{value:power},minute:o.clock,paper:{value:o.rock.map}},
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,side:T.DoubleSide,forceSinglePass:true,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:`
   uniform vec4 gather;
   uniform float minute;
   attribute vec3 bay;
   varying vec4 light;
   varying vec3 spot;
   void main(){
    float wave=gather[int(bay.y)]-bay.z*3.347;
    float breath=1.+.093*sin(minute*4.146+bay.y*2.312+bay.z*.81);
    float glow=exp(-.00483*wave*wave)+.217*exp(-.00068*wave*wave);
    vec4 eye=viewMatrix*vec4(position,1.);
    spot=vec3(uv,bay.x);
    if(bay.x>.001){
     eye.z+=.57;
     eye.xy+=uv*bay.x;
    }
    light=vec4(color,breath*(.197+.47*glow)*(1.-smoothstep(64.,158.,-eye.z)));
    gl_Position=projectionMatrix*eye;
   }`,
  fragmentShader:`
   uniform sampler2D paper;
   varying vec4 light;
   varying vec3 spot;
   void main(){
    vec2 p=spot.xy;
    vec3 c=light.rgb;
    float a;
    if(spot.z>.001){
     float r=dot(p,p);
     a=.74*exp(-6.7*r)+.261*exp(-41.*r);
    }else{
     float fleck=texture2D(paper,p*vec2(.197,.363)).g;
     float d=p.y+.533*(fleck-.5);
     float pool=exp(-.083*d*d);
     float speck=exp(-8.101*pow(abs(fract(p.x+.5)-.5),2.));
     a=pool*(.127+.337*fleck)*(.378+.491*speck);
    }
    gl_FragColor=vec4(c,light.a*a);
    #include <colorspace_fragment>
   }`
 })
 const glow=mesh(scene,g,m)
 glow.renderOrder=1;glow.name='桂灯映石'
 return r=>{
  if(!r?.me){glow.visible=false;return}
  let s=mod(r.me.s,t.L)
  glow.visible=s>7668&&s<8596
  if(!glow.visible)return
  let run=r.p.fx!==false
  for(let i=0;i<4;i++){
   let delta=-147
   if(run)for(let a of r.actors){
    if(a.route||a.out)continue
    const d=mod(a.s,t.L)+44.41-cords[i][0]
    if(abs(d)<abs(delta))delta=d
   }
   power.setComponent(i,delta)
  }
 }
}
