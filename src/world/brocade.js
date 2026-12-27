import * as T from 'three'
import {basic,canvas,texture,PI,TAU} from '../util.js'
import {rng} from '../data.js'
const {sin,cos}=Math

// Original half-drop repeat: two facing birds, pearl roundels, and a
// split palmette. Each pair is drafted only once, then woven in reverse.
function brocade(){
 const w=360,h=1064,g=canvas(3*w,h)
 const R=rng(63599)
 const swatches=[
  ['#234655','#be9955','#e4d1a3','#548585','#8e4830'],
  ['#942f24','#d6ac64','#efd297','#a45c38','#1a5451'],
  ['#cb9e62','#7d482d','#f4e3b7','#ae6d42','#1e5251']
 ]
 for(let i=0;i<3;i++){
  const [body,edge,pearl,line,ink]=swatches[i]
  g.save();g.translate(w*i,0)
  g.beginPath();g.rect(0,0,w,h);g.clip()
  g.fillStyle=body;g.fillRect(0,0,w,h)
  function ring(x,y,r,c,m=0){
   g.beginPath();g.arc(x,y,r,0,TAU)
   if(m){g.strokeStyle=c;g.lineWidth=m;g.stroke()}
   else {g.fillStyle=c;g.fill()}
  }
  function petal(x,y,m,c){
   g.save();g.translate(x,y);g.scale(m,m)
   for(let k=0;k<8;k++){
    g.rotate(PI/4)
    g.fillStyle=c
    g.beginPath();g.moveTo(2,-5);g.bezierCurveTo(9,-21,14,-27,0,-38)
    g.bezierCurveTo(-15,-27,-8,-21,0,-5);g.fill()
   }
   ring(0,0,9.8,body);ring(0,0,6.6,pearl)
   g.restore()
  }
  for(let j=-1;j<9;j++)for(let x of [-103,180,463]){
   let y=j*165+43+(x===180?0:81)
   for(let v of [-1,1]){
    g.save();g.translate(x,y);g.scale(v,1)
    g.lineWidth=3;g.strokeStyle=line
    g.beginPath();g.moveTo(0,-107);g.quadraticCurveTo(14,-51,91,-16)
    g.bezierCurveTo(218,50,107,119,88,68);g.bezierCurveTo(73,26,151,51,106,67);g.stroke()
    g.restore()
   }
  }
  for(let j=-1;j<=3;j++){
   let y=204+327*j
   g.save();g.translate(180,y)
   ring(0,0,120,body);ring(0,0,119,line,3);ring(0,0,103,edge,4);ring(0,0,95,line,3)
   for(let k=0;k<40;k++)ring(111*sin(k*TAU/40),111*cos(k*TAU/40),3.54,pearl)
   if(i===0||i===1&&j%2===0){
    for(let v of [-1,1]){
     g.save();g.scale(v,1)
     for(let k=0;k<3;k++){
      g.beginPath();g.moveTo(49,9);g.bezierCurveTo(93,28+k*9,34,69+k*12,4,38+19*k)
      g.bezierCurveTo(15,31+15*k,57,42+k*3,51,12)
      g.fillStyle=k===1?pearl:edge;g.fill()
     }
     g.fillStyle=pearl;g.beginPath();g.moveTo(3,-37);g.lineTo(20,-48)
     g.bezierCurveTo(30,-66,66,-34,46,-25)
     g.bezierCurveTo(33,-10,77,-6,64,26);g.bezierCurveTo(22,39,8,-1,28,-24)
     g.quadraticCurveTo(37,-38,3,-37);g.fill()
     ring(30,-44,3.7,body);ring(29,-45,1,pearl)
     for(let k=0;k<3;k++){
      g.save();g.translate(32+k*6,3+k*8);g.rotate(.24*k-.576)
      g.beginPath();g.moveTo(-8,1);g.bezierCurveTo(3,-28,31,7,54,-6)
      g.quadraticCurveTo(25,12,-8,1);g.fillStyle=k===0?ink:line;g.fill()
      g.restore()
     }
     g.restore()
    }
    petal(0,-75,.396,edge);petal(0,12,.3,edge)
   }else{
    for(let k=0;k<8;k++){g.rotate(PI/4);petal(0,-63,.717,edge)}
    ring(0,0,39,ink);petal(0,0,.94,pearl)
   }
   for(let v of [-1,1]){petal(v*109,157,.875,line);petal(v*111,157,.51,edge)}
   g.restore()
  }
  for(let k of [-1,1]){
   g.save();g.translate(180-k*180,0);g.scale(k,1)
   g.fillStyle=body;g.fillRect(0,0,35,h)
   for(let [x,d,c] of [[0,4,line],[7,2,pearl],[11,17,ink],[29,2,edge],[34,1.5,pearl]]){
    g.fillStyle=c;g.fillRect(x,0,d,h)
   }
   for(let j=0;j<98;j++){
    g.beginPath();g.moveTo(13,j*11);g.lineTo(19,j*11+5);g.lineTo(25,j*11);g.lineWidth=2.1;g.strokeStyle=edge;g.stroke()
   }
   g.restore()
  }
  for(let k=0;k<26;k++){
   g.fillStyle=[line,pearl,body,ink][k%4]
   g.fillRect(0,h-112+4*k,360,k%4===3?6:1.1)
  }
  for(let y=0;y<h;y+=2){g.fillStyle=R()<.51?'#fdf2c923':'#2e160c38';g.fillRect(0,y,w,1.1)}
  for(let x=0;x<w;x+=2){g.fillStyle=R()<.62?'#22171a21':'#f1d79532';g.fillRect(x,0,1,h)}
  g.restore()
 }
 return texture(g.canvas)
}
export function bolts(o){
 const mat=basic('#fff',{map:o.brocade??=brocade(),side:T.DoubleSide})
 mat.customProgramCacheKey=()=>'warp_and_weft'
 mat.onBeforeCompile=sh=>{
  sh.uniforms.timeLoom=o.raceClock
  sh.vertexShader='uniform float timeLoom; varying float sheen;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float w=position.x*.44,f=clamp(-position.y/7.,0.,1.);
   float phase=timeLoom*1.71+dot(instanceMatrix[3].xz, vec2(.143,.354));
   float wind=sin(phase-6.1*f+.67*w);
   float rib=cos(19.8*w+1.54*sin(phase*.64+f*2.84+w*2.));
   float surge=sin(phase*.692+1.76*w-3.6*f);
   float freeEnd=f*(2.-f);
   transformed.z+=freeEnd*(.158*rib+.36*wind+.739*f*(1.+surge));
   transformed.y+=f*f*(.086*wind+.141*surge+.174+.061*rib);
   transformed.x+=.27*f*wind-.158*freeEnd*w;
   sheen=.94-.19*sin(w*19.8+1.54*sin(phase*.64+f*2.84+w*2.))+.074*wind+.083*rib*freeEnd;
  `)
  sh.fragmentShader='varying float sheen;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=sheen;')
 }
 const lengths=[0,1,2].map(i=>{
  let g=new T.PlaneGeometry(2.36,7,22,22)
  g.translate(0,-3.5,0)
  let t=g.attributes.uv
  for(let j=0;j<t.count;j++)t.setX(j,(i+.002+.996*t.getX(j))/3)
  g.computeBoundingSphere();g.boundingSphere.radius+=1.82
  let m=o.pack.asset(g,mat)
  if(__DEV__)m.tag='dyedSilk'+i
  m.reach=254
  return m
 })
 return (i,p,yaw,s=1,h=s)=>o.at(lengths[i],p,yaw,s,h,s)
}
