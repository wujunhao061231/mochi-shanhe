import * as T from 'three'
import {PI,TAU,canvas,texture} from '../util.js'
import {rng,clamp} from '../data.js'
import {beam,chain} from './toolkit.js'
import {skin} from '../craft.js'

const {sin,cos}=Math
// Four ink washes for the surfaces of folded branch ends. The border
// is made of tiny five-pointed leaves, with a broken central vein.
// They live in branch coordinates and never pivot to face the camera.
let cached
function mapleDye(){
 if(cached)return cached
 const g=canvas(1024),R=rng(234983)
 for(let k=0;k<4;k++){
  g.save()
  g.translate(256+512*(k%2),256+512*(k>>1))
  g.beginPath();g.rect(-252,-252,504,504);g.clip()
  for(let layer=0;layer<3;layer++){
   const n=[156,197,112][layer]
   for(let j=0;j<n;j++){
    let a=j*2.397963+.13*R(),r=Math.sqrt(R()),v=a+.7*sin(j*2.513)
    let size=(1.23-.311*layer)*(.58+R()*.77),d=r*(179+13*sin(a*(k+4)+k)+19*sin(3*a+.22))
    let x=d*cos(a),y=d*sin(a)
    let shade=.24+.48*R()+layer*.106+.12*sin(v*2+k)
    if(R()<.119)shade*=.52
    const col=(c,s,t,w=1)=>'rgba('+[c,s,t].map(f=>Math.round(clamp(f)*255)).join(',')+','+w+')'
    g.save()
    g.translate(x,y);g.rotate(v-.63+.51*R());g.scale(size,size)
    const green=R(),t=.1+.83*R()
    g.fillStyle=col(shade,green,t)
    g.beginPath();g.moveTo(-3,0)
    for(let l=-2;l<=2;l++){
     const angle=l*.708,reach=[17,27,38,27,17][l+2]*(.66+.61*R())
     const pos=(a,h)=>g.lineTo(reach*h*cos(angle+a),reach*h*sin(angle+a))
     pos(-.36,.26);pos(-.21,.62);pos(-.12,.566);pos(0,1);pos(.107,.581);pos(.206,.667);pos(.262,.34)
    }
    g.closePath();g.fill()
    if(layer){
     g.lineWidth=R()*.9+.648;g.strokeStyle=col(shade*.41,green,t,.83)
     g.beginPath();g.moveTo(-8,0);g.lineTo(23,0);g.moveTo(3,0);g.lineTo(14,12);g.moveTo(2,0);g.lineTo(15,-11);g.stroke()
    }
    if(layer===2){
     g.fillStyle=col(R()*.177+.738,.81,.94,.83)
     g.beginPath();g.ellipse(12,-1.8,8,1.7,0,0,TAU);g.fill()
    }
    g.restore()
   }
  }
  g.restore()
 }
 cached=texture(g.canvas,false,2)
 cached.colorSpace=T.NoColorSpace
 return cached
}

// A spray is a pair of domed surfaces sharing a pleated, irregular
// contour. The high points and the folds keep the crown dimensional
// from the road, from above and as the car flies over a shortcut.
function spray(b,R,o,a,r,dy,col,dim,count=9){
 const [x,y,z]=o,slot=48+Math.floor(4*R())
 const u=cos(a),v=sin(a),wide=.741+.171*R()
 const mid=[x,y+.248*r,z],under=[x,y-.203*r,z]
 let outer=[],ridge=[]
 const drawPoint=(A,d,h)=>{
  let p=d*cos(A),q=d*sin(A)*wide
  return [x+r*(u*p-v*q),y+dy*p+r*h,z+r*(v*p+u*q)]
 }
 for(let j=0;j<count;j++){
  let A=TAU*j/count
  outer.push(drawPoint(A,.819+R()*.284,.118*sin(A*2+.73)+.183*R()-.117))
  ridge.push(drawPoint(A,.454+R()*.164,.144+R()*.148))
 }
 const uv=(j,h)=>[.5+h*cos(j*TAU/count),.5+h*sin(j*TAU/count)]
 for(let j=0;j<count;j++){
  const k=(j+1)%count,first=b.v.length/3
  let r0=uv(j,.265),r1=uv(k,.265),e0=uv(j,.499),e1=uv(k,.499)
  b.quad(outer[j],outer[k],ridge[k],ridge[j],col,dim,slot,[...e0,...e1,...r1,...r0])
  b.quad(ridge[j],ridge[k],mid,mid,col,dim*1.078,slot,[...r0,...r1,.5,.5,.5,.5])
  b.quad(under,outer[k],outer[j],under,col,dim*.633,slot,[.5,.5,...e1,...e0,.5,.5])
  if(!b.detail)b.canopy.push(first,first+1,first+6,first+8,first+1,first)
 }
}
// Independent, creased leaves on the thin ends of the side twigs.
// Each lobe has two facets. A lifted rib catches the rising mapleTone.
function leaflet(b,R,o,angle,r,rise,col){
 const [x,y,z]=o,origin=[x,y,z],roll=R()*1.286
 const local=(s,t,h)=>[x+r*(s*cos(angle)-t*sin(angle)),y+r*(rise*s+h+t*.384*sin(roll)),z+r*(s*sin(angle)+t*cos(angle))]
 let tip=local(.26,0,.13)
 for(let l=-2;l<=2;l++){
  let a=l*.639,d=(1-.147*Math.abs(l))*(.88+.212*R())
  let u=d*cos(a),v=d*sin(a)
  const edge=local(u,v,.064*R()-.028)
  let left=local(.56*u-.151*v,.61*v+.151*u,.005)
  let right=local(.59*u+.151*v,.59*v-.151*u,.017)
  b.quad(origin,left,edge,tip,col,.916,52,[.5,0,0,.49,.5,1,.5,.337])
  b.quad(origin,tip,edge,right,col,1.096,52,[.5,0,.5,.337,.5,1,1,.52])
 }
}
export function mapleTree(b,amber,seed,small=false){
 const R=rng(seed),wood=amber?'#573426':'#462329',palette=amber?
   ['#956323','#bc771d','#d69824','#e2ad34','#e6c356']:
   ['#842f23','#ab3928','#c44323','#d35924','#e57d2e']
 b.canopy=[]
 const branch=(points,n)=>{
  let start=b.ix.length
  chain(b,points,wood,.06,n,skin.wood)
  if(!b.detail)for(let j=start;j<b.ix.length;j++)b.canopy.push(b.ix[j])
 }
 const trunk=[[0,-2,0,.612],[.058,-.07,.108,.521],[.16,.91,.122,.391],[.437,1.896,.064,.334],
    [.318,3.29,-.212,.289],[-.082,4.549,-.117,.212],[.021,5.753,.088,.176],[.391,6.732,.03,.132],
    [.791,7.68,-.163,.086],[.862,8.448,.027,.046],[1.211,9.076,.111,.018]]
 branch(trunk,8)
 for(let j=0;j<6;j++){
  let a=j*TAU/6,v=sin(a),u=cos(a)
  branch([[.143,.857,.07,.226],[u*.69,.021,v*.69,.181],[u*(1.31+R()),-.387,v*1.831,.03]],5)
 }
 const count=small?11:17
 for(let j=0;j<count;j++){
  let t=j/(count-1),ia=j===count-1?9:Math.floor(2.7+6.82*t),base=trunk[ia]
  let a=j*2.40318+.618*R(),reach=(2.948+1.106*R())*(1.-.782*t*t)
  let lift=1.27+.871*R()
  function twig(u,swirl,h,r){
   return [base[0]+reach*u*cos(a+swirl),base[1]+h*lift,base[2]+reach*u*sin(a+swirl),r]
  }
  let fork=twig(.496,-.101,.381,.071),joint=twig(.764,.046,.508,.049)
  let end=twig(1,0,.81,.014),wing=twig(.873,.407+.158*R(),.734,.009)
  branch([[...base.slice(0,3),.123+.051*(1-t)],twig(.272,.072,.235,.101),fork,joint,end],5)
  branch([fork,twig(.642,.269,.512,.044),wing],4)
  let hue=clamp(Math.floor(t*1.912+R()*2.058),0,3),C=palette[hue]
  let r=1.25+.442*R()
  const tips=[end,wing,twig(.692,-.406,.674,.01)]
  if(small)tips.pop()
  else branch([joint,tips[2]],3)
  for(let i=0;i<tips.length;i++){
   let col=i===1?palette[hue+1]:C
   let d=a+[0,.741,-.853][i],sz=r*[1.152,.829,.741][i]
   let point=tips[i]
   spray(b,R,point,d,sz,(R()-.31)*.713,col,.961+.237*R(),i===0?10:8)
   b.detail=true
   for(let l=0;l<(small?1:2);l++){
    let g=d+(l?1.224:-.77)+.535*R(),s=sz*(.576+.231*R())
    let tip=[point[0]+s*cos(g),point[1]+sz*(.157+.34*R()),point[2]+s*sin(g),.006]
    branch([[...point.slice(0,3),.026],tip],3)
    spray(b,R,tip,g,sz*(.423+.242*R()),sz*(.37*R()-.195),palette[hue+1],.882+.216*R(),6)
    for(let lobe=0;lobe<2;lobe++){
     let q=g+lobe*.927-.617,y=tip[1]+sz*.091
     let bud=[tip[0]+sz*.32*cos(q),y,tip[2]+sz*.32*sin(q)]
     leaflet(b,R,bud,q,.208+.153*R(),.158-.532*R(),palette[hue+1])
    }
   }
   b.detail=false
  }
 }
 if(small)for(let j=0;j<b.v.length;j++)b.v[j]*=.096
}

export function lacquerMaple(clock,paper){
 const m=new T.MeshBasicMaterial({map:paper,side:T.DoubleSide,vertexColors:true})
 const dye=mapleDye()
 m.addEventListener('dispose',()=>dye.dispose())
 m.onBeforeCompile=sh=>{
  sh.uniforms.mapleClock=clock
  sh.uniforms.palms={value:dye}
  sh.vertexShader='uniform float mapleClock;attribute vec3 tileCode;varying vec3 code; varying vec3 woodPos; varying float mapleTone;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   code=tileCode;
   float t=dot(instanceMatrix[3].xz,vec2(.167,.238));
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   float k=max(.59,length(instanceMatrix[1].xyz));
   float height=smoothstep(.7,6.,position.y*(k>4.?10.:1.));
   float curl=height*.063/k;
   float wave=mapleClock*1.87+.31*p.z+.283*p.x+t;
   if(code.z>51.5)curl+=.046*code.y/max(1.,k);
   transformed.x+=curl*(sin(wave)+.32*cos(wave*1.71));
   transformed.z+=curl*cos(wave*.81);
   mapleTone=.934+.203*sin(1.31*t)+.093*height+.132*cos(t+.531*position.x+.921*position.y);
   woodPos=p;
  `)
  sh.fragmentShader='uniform sampler2D palms;varying vec3 code;varying vec3 woodPos;varying float mapleTone;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec2 q=woodPos.xy+vec2(.471,.64)*woodPos.z;
   if(code.z>47.5&&code.z<51.5){
    float k=floor(code.z-47.5);
    vec4 sprig=texture2D(palms,vec2(mod(k,2.),floor(k*.5))*.5+code.xy*.496+.002);
    if(sprig.a<.341)discard;
    vec3 ink=texture2D(map,.367*q).rgb;
    float vein=sprig.r+ink.r*.255;
    float value=.296+1.137*vein+.286*ink.g;
    vec3 leaves=diffuseColor.rgb*(mapleTone*value);
    leaves*=mix(vec3(.926,.658,.697),vec3(1.093,1.396,1.1),sprig.g);
    leaves+=vec3(.041,.023,.006)*smoothstep(.671,.907,sprig.b)*vein;
    diffuseColor.rgb=leaves;
   }else if(code.z>51.5){
    float veining=1.-smoothstep(0.,.061,abs(code.x-.5));
    diffuseColor.rgb*=mapleTone*(.83+code.y*.387-.229*veining);
   }else{
    vec3 ink=texture2D(map,q*vec2(2.721,.411)).rgb;
    diffuseColor.rgb*=.411+ink.r*.79+ink.g*.911;
   }
  `)
 }
 m.customProgramCacheKey=()=>'maplePaint'
 return m
}
