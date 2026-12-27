import {scrollWorkshop} from './scrollLoft.js'
import {cloudCarving} from './celestial.js'
import {dawnModels} from './suncrest.js'
import * as T from 'three'
import {PI,TAU,basic,mesh,color,geom,canvas,texture,surface} from '../util.js'
import {mix,clamp,rng,smooth} from '../data.js'
import {piece} from './fabrication.js'
import {skin} from '../craft.js'
import {beam,jewel,chain,ovalArc} from './toolkit.js'

const both=[-1,1]
const dark='#3f2721',beamInk='#673b24',bronze='#b37936',jade='#1e4744',spar='#44312a',chainInk='#322322',red='#a32c17'
const anchor=[29,85,193,281,342,444,491]
const raised=[1.66,12.61,16.153,14.275,13.71,12.67,1.44]
export function bridgeSpindles(make,P,id){
 if(id!==5)return
 dawnModels(make,P,id)
 cloudCarving(make,P,id)
 scrollWorkshop(make,P,id)
 make('fairyTrestle',b=>{
  for(let k of both){
   let x=6.23*k
   for(let z of [-.646,.646]){
    b.pole(x,z,-2.251,14.944,.436,beamInk,.327,10,skin.wood)
    b.pole(x,z,-2.489,4.162,.556,dark,.478,8,skin.wood)
    for(let m of [-.33,1.613,4.774,8.058,10.93,12.344]){
     b.pole(x,z,m-.163,.316,m<2?.604:.436,m<4?dark:jade,m<2?.605:.436,8)
     b.pole(x,z,m+.087,.058,m<2?.618:.447,bronze,m<2?.626:.45,8)
    }
    beam(b,[x,7.671,z],[k*2.913,10.724,z],.171,beamInk,.19,6,skin.wood)
    beam(b,[x,8.541,z],[k*3.344,10.714,z],.119,red,.136,6,skin.wood)
    beam(b,[x,1.861,z],[x+k*1.261,-1.348,z],.201,dark,.233,6,skin.wood)
   }
   for(let h=0;h<10;h+=2.14)b.prism(x,h,0,.269,.123,1.64,dark)
   b.clad(skin.wood,x,11.921,0,1.761,.367,3.121,beamInk)
   b.roof(x,12.536,0,2.816,3.971,1.012,'#333239',bronze,true,.272)
   b.pole(x,0,13.381,.716,.117,bronze,.057,8)
   jewel(b,x,14.011,0,.144,.193,.14,bronze)
   b.lantern(k*4.963,8.932,1.214,'#e74821',1.37)
   b.prism(k*5.575,10.362,1.041,1.931,.197,.217,dark)
   b.clad(skin.wood,x,-1.631,0,3.567,.61,3.591,dark)
   for(let j of both)b.prism(k*6.451,-.968,j*1.037,2.52,.293,.237,red)
  }
  for(let k of both){
   b.clad(skin.wood,0,10.374,k*.621,15.311,.513,.457,dark)
   b.clad(skin.lintel,0,10.84,k*.583,12.376,.637,.367,jade,1.46)
   b.clad(skin.wood,0,11.443,k*.641,15.176,.218,.439,red)
   b.prism(0,11.724,k*.653,14.627,.167,.41,bronze,.739)
  }
  b.roof(0,11.762,0,14.52,2.392,.537,'#312629',dark,true,.94)
  b.clad(skin.wood,0,-2.033,0,16.911,.419,2.711,dark)
 })
 make('chainPier',b=>{
  b.clad(skin.brick,0,-1,0,4.431,.98,5.04,'#635348',.85,.567)
  for(let i=0;i<5;i++)b.clad(skin.wall,0,-.033-.192*i,0,2.98+i*.346,.013,3.523+i*.389,'#866755')
  b.clad(skin.wall,0,-.038,0,3.48,.038,4.132,'#796555')
 })
 make('knotAnchor',b=>{
  b.clad(skin.brick,0,-1.872,0,1.39,3.38,1.671,'#5c514c')
  b.clad(skin.wall,0,1.188,0,1.714,.389,1.91,'#9b8773')
  b.pole(0,0,1.56,.714,.369,chainInk,.331,9)
  b.pole(0,0,1.831,.127,.459,bronze,.427,9)
  jewel(b,0,2.286,0,.366,.311,.352,bronze)
 })
 make('wishLock',b=>{
  b.prism(0,-.241,0,.281,.179,.127,bronze)
  b.prism(0,-.252,0,.243,.176,.151,'#cb8c39')
  b.prism(0,-.196,.078,.117,.081,.01,'#9a341c')
  ovalArc(b,0,-.077,0,.087,.136,'#d39648',.022,0,PI,9)
 })
}

function wishTails(o,ends){
 const {scene,t,clock}=o
 const R=rng(583649),xyz=[],uv=[],ix=[],traces=[],tones=[]
 const palette=['#b51a0e','#cd2f10','#ca441b','#f2ae36','#a51410'].map(h=>color(h))
 for(let [site,k,s] of ends){
  let a=t.sample(s,0,0,{},4)
  let hue=palette[Math.floor(R()*5)],w=.043+.047*R(),length=.407+R()*1.833
  let phase=R()*TAU
  for(let j=0;j<=11;j++){
   const u=j/11,base=xyz.length/3
   for(let v of both){
    xyz.push(...site)
    uv.push(w*v*(1-u*.293),u)
    traces.push(a.right,a.sin,s,length)
    const gain=.84+.27*R()
    tones.push(hue.r*gain,hue.g*gain,hue.b*gain,phase)
   }
   if(j<11)ix.push(base,base+1,base+2,base+1,base+3,base+2)
  }
 }
 const g=geom(xyz,ix,uv)
 g.setAttribute('laneFrame',new T.Float32BufferAttribute(traces,4))
 g.setAttribute('silk',new T.Float32BufferAttribute(tones,4))
 const cloth=basic('#fff',{side:T.DoubleSide})
 cloth.onBeforeCompile=sh=>{
  sh.uniforms.age=clock
  sh.vertexShader='varying vec4 facingSilk; attribute vec4 silk,laneFrame; uniform float age;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float phase=silk.a,s=laneFrame.z,u=uv.y;
    float w=smoothstep(5209.,5287.,s)*(1.-smoothstep(5561.,5644.,s));
    float wind=w*(.487+.29*cos(.0164*s+age*1.46)+.161*sin(.041*s-age*2.03));
    float creases=cos(u*7.189-age*6.34+phase);
    float ripple=sin(u*13.74-age*8.31+phase);
    float along=(.274+.086*sin(phase)+.24*wind)*u;
    float B=wind*.961+creases*.112+ripple*.058;
    float sideCurve=B*u;
    float y=-u*sqrt(max(.053,1.-B*B-.24*wind));
    vec2 xz=vec2(laneFrame.x,laneFrame.y)*sideCurve+vec2(-laneFrame.y,laneFrame.x)*along;
    transformed+=vec3(xz.x,y,xz.y)*laneFrame.w;
    transformed+=vec3(laneFrame.x*cos(phase+u),sin(phase+creases),laneFrame.y*cos(phase+u))*uv.x;
    facingSilk=vec4(silk.rgb*(.81+.26*creases+.123*ripple),u);
  `)
  sh.fragmentShader='varying vec4 facingSilk;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    diffuseColor.rgb=mix(facingSilk.rgb,vec3(.83,.492,.12),.53*(1.-smoothstep(.03,.06,abs(facingSilk.a-.808))));
  `)
 }
 cloth.customProgramCacheKey=()=>'huangshan-bridge-silk'
 let obj=mesh(scene,g,cloth)
 obj.name='山风'
 g.computeBoundingSphere();g.boundingSphere.radius+=3.46
}

export function spanBridge(o){
 let {t,at,terrain}=o
 const f=t.forks[3],R=rng(461284),knots=[]
 const station=d=>f.s+d/f.scale
 const sample=(d,x=0,h=0)=>t.sample(station(d),x,h,{},4)
 const width=d=>sample(d).width+1.441
 function spot(d,k,h,offset=0){
  const a=sample(d)
  let p=sample(d,k*(a.width+1.441+offset),h)
  return [p.x,p.y,p.z]
 }
 for(let i=0;i<anchor.length;i++){
  let d=anchor[i],p=sample(d),m=width(d)/6.23
  if(!i||i===anchor.length-1){
   for(let k of both){
    if(k>0&&i)continue
    let a=sample(d,k*width(d))
    at('knotAnchor',a,-a.heading,.933)
   }
   continue
  }
  at('fairyTrestle',p,-p.heading,m,raised[i]/12.62,1,p.bank)
  for(let k of both){
   let z=sample(d,k*width(d),-2.01)
   if(k>0&&d>380)continue
   let h=z.y-Math.min(z.y-5,terrain.at(z.x,z.z)-2.97)
   at('chainPier',z,-p.heading,1,h,1)
  }
 }
 for(let j=1;j<anchor.length;j++){
  let a=anchor[j-1],z=anchor[j],n=Math.ceil((z-a)/3.727)
  function place(b){
   for(let k of both){
    if(k>0&&j===anchor.length-1)continue
    let last,low,deck
    for(let m=0;m<=n;m++){
     let u=m/n,d=mix(a,z,u),h=mix(raised[j-1],raised[j],u)
     let bend=(j===1||j===anchor.length-1?2.72:Math.min(raised[j-1],raised[j])-3.751)*Math.sin(u*PI)**1.137
     let H=h-bend
     let pt=spot(d,k,H),under=spot(d,k,H-.37,.22)
     let foot=spot(d,k,-.967,-.131)
     const inner=spot(d,k,-1.04,-.85)
     if(last){
      beam(b,last,pt,.141,chainInk,.141,7,skin.wood)
      beam(b,low,under,.086,bronze,.081,5,skin.wood)
      beam(b,deck,foot,.167,beamInk,.171,5,skin.wood)
      if(m<n)beam(b,deck,under,.041,spar,.037,4)
     }
     if(m>0&&m<n){
      beam(b,pt,foot,.073,dark,.064,6,skin.wood)
      beam(b,under,inner,.05,bronze,.046,5)
      beam(b,pt,under,.076,bronze,.047,5)
      let knot=spot(d,k,H-.241)
      jewel(b,...knot,.148,.143,.149,red,6,4)
      if(m%2===0){
       let p=sample(d,k*(width(d)-.217),1.494)
       at('wishLock',p,-p.heading-k*PI*.5,.892+R()*.412)
       knots.push([[p.x,p.y,p.z],k,station(d)])
      }
      if(m%4===0||R()<.24)knots.push([under,k,station(d)])
     }
     last=pt;low=under;deck=foot
    }
   }
   let L=Math.floor((z-a)/3.86)
   for(let m=0;m<=L;m++){
    let d=mix(a,z,m/L)
    let left=spot(d,-1,-1.201,.164),right=spot(d,1,-1.201,.164)
    beam(b,left,right,.28,beamInk,.275,5,skin.wood)
    let spanStart=spot(d,-1,-2.157,-2.61),spanEnd=spot(d,1,-2.157,-2.61)
    beam(b,spanStart,spanEnd,.174,spar,.168,4,skin.wood)
    beam(b,left,spanStart,.137,dark,.152,5)
    beam(b,right,spanEnd,.137,dark,.152,5)
    if(m>0){
     let t=mix(a,z,(m-1)/L)
     for(let k of both)beam(b,spot(t,k,-2.157,-2.61),spot(d,k,-2.157,-2.61),.217,dark,.211,5,skin.wood)
    }
   }
  }
  piece(o,'fairyCables'+j,place)
 }
 paintedRims(o)
 wishTails(o,knots)
}

// Intervals tighten as the ropes reach the steepest downhill turn.
// Each crest is outlined in cinnabar and ends in a pale dry-brush line.
function paintedRims({scene,light,t}){
 const f=t.forks[3],R=rng(125684),g=canvas(256,1536)
 let gradient=g.createLinearGradient(0,1536,0,0)
 gradient.addColorStop(0,'#a91e0d00')
 gradient.addColorStop(.16,'#a91e0db9')
 gradient.addColorStop(.81,'#cd3010d5')
 gradient.addColorStop(1,'#b23b1300')
 g.fillStyle=gradient;g.fillRect(0,0,245,1536)
 for(let i=0;i<5;i++){
  let y=1356-342*i+18*i*i
  g.fillStyle='#f7ce71'
  g.beginPath();g.moveTo(0,y-46);g.bezierCurveTo(67,y-23,95,y-4,227,y+4)
  g.bezierCurveTo(131,y+51,66,y+61,16,y+128)
  g.bezierCurveTo(34,y+63,122,y+38,157,y+19)
  g.quadraticCurveTo(42,y+3,0,y-46);g.fill()
  g.fillStyle='#fff4df'
  g.beginPath();g.moveTo(28,y+4);g.quadraticCurveTo(52,y+10,102,y+19)
  g.lineTo(46,y+37);g.lineTo(67,y+21);g.closePath();g.fill()
 }
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<380;j++){
  g.fillStyle='rgba(0,0,0,'+(.16+.38*R())+')'
  g.fillRect(256*R(),1600*R()-77,.425+R()*2,R()*68)
 }
 for(let j=0;j<19;j++){
  g.fillStyle='rgba(0,0,0,'+(.023+.19*R())+')'
  g.fillRect(206+R()*51,0,16+R()*9,1536)
 }
 const ink=light.receive(basic('#fff',{map:texture(g.canvas),side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'street')
 ink.forceSinglePass=true
 for(let k of both)surface(scene,ink,2,42,(u,v)=>{
  let s=f.s+(324+52*v)/f.scale,w=t.sample(s,0,0,{},4).width
  let a=t.sample(s,k*(w-.131-u*.926),.042,{},4)
  return [a.x,a.y,a.z]
 })
}
