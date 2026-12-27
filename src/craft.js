import * as T from 'three'
import {rng} from './data.js'
import {imgs,canvas,texture,PI,TAU} from './util.js'

// One hand-drawn sheet feeds every batch of architecture. The tile numbers
// are kept in a vertex attribute, so changing trim does not split a mesh.
export const skin={tile:1,brick:2,wood:3,lattice:4,lintel:5,plaster:6,sail:7,lamp:8,cloth:9,wall:10,rail:11,paper:12,screen:13,seal:14,drum:15,rock:16}
let atlas
export function craftAtlas(){
 if(atlas)return atlas
 if(imgs.craft){
  atlas=texture(imgs.craft,false,4);atlas.colorSpace=T.NoColorSpace;atlas.userData.persist=true;return atlas
 }
 const R=rng(27102437),g=canvas(2048)
 const block=(id,base,fn)=>{
  let i=id-1
  g.save();g.translate(i%4*512,Math.floor(i/4)*512)
  g.beginPath();g.rect(0,0,512,512);g.clip()
  g.fillStyle=base;g.fillRect(0,0,512,512)
  fn()
  // Rubbed paper, interrupted ridges and isolated mineral specks.
  for(let i=0;i<3785;i++){
   g.fillStyle=R()>.51?'#fff7e21c':'#17140a1a'
   let x=512*R(),y=512*R()
   g.fillRect(x,y,(1+R()**4*7),R()*1.89)
  }
  g.restore()
 }
 const line=(pts,color,width=2)=>{
  g.beginPath();g.strokeStyle=color;g.lineWidth=width
  for(let i=0;i<pts.length;i+=2)if(!i)g.moveTo(pts[i],pts[i+1]);else g.lineTo(pts[i],pts[i+1])
  g.stroke()
 }
 const rect=(x,y,w,h,color,th=1)=>{
  g.lineWidth=th;g.strokeStyle=color;g.strokeRect(x,y,w,h)
 }
 const circle=(x,y,r,fill,stroke,w=2)=>{
  g.beginPath();g.arc(x,y,r,0,TAU)
  if(fill){g.fillStyle=fill;g.fill()}
  if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}
 }
 const arch=(cx,cy,w,h,c,s,from=0,to=PI)=>{
  g.beginPath();g.ellipse(cx,cy,w,h,0,from,to)
  g.strokeStyle=c;g.lineWidth=s;g.stroke()
 }
 const sheen=(x,y,w,h,stops,vert=false)=>{
  let gr=g.createLinearGradient(x,y,x+(vert?0:w),y+(vert?h:0))
  for(let [u,c] of stops)gr.addColorStop(u,c)
  g.fillStyle=gr;g.fillRect(x,y,w,h)
 }
 block(1,'#828587',()=>{
  for(let i=0;i<12;i++){
   let W=512/12,x=i*W
   sheen(x,0,W+1,512,[[0,'#484a4d'],[.31,'#8c9094'],[.61,'#aeaca5'],[.69,'#383a3c'],[.75,'#7d8484'],[.81,'#deddcc'],[.895,'#8c8e8c'],[1,'#4a4d50']])
   for(let j=-1;j<12;j++){
    let y=j*W
    arch(x+W*.345,y,W*.34,6,'#22242acf',4)
    arch(x+W*.345,y-2.5,W*.34,6,'#ffffecc2',1.8)
    arch(x+W*.84,y+15,W*.15,6,'#22242ad9',3)
    arch(x+W*.845,y+14,W*.14,6,'#fff7dbcb',1.8)
    g.fillStyle=R()>.4?'#22333117':'#ffffbb18'
    g.fillRect(x+1,y+7,W*.615,W-7)
   }
  }
 })
 block(2,'#3b3935',()=>{
  for(let j=0;j<12;j++){
   let h=512/12,y=j*h
   for(let i=-1;i<=5;i++){
    let x=(i+(j%2)*.5)*102.4,c=112+R()*38|0
    g.fillStyle='rgb('+c+','+(c+3)+','+(c+2)+')'
    g.fillRect(x+1,y+1,100.5,h-2)
    line([x+2,y+h-4,x+2,y+1,x+98,y+1],'#f3eee793',2)
    line([x+3,y+h-3,x+99,y+h-3,x+99,y+1],'#3231399a',2)
    for(let k=0;k<28;k++){
     g.fillStyle=R()>.5?'#1917141c':'#ffe6b920';g.fillRect(x+R()*81,y+R()*37,18*R(),R()*4)
    }
   }
  }
 })
 block(3,'#89847d',()=>{
  for(let k=0;k<603;k++){
   let x=R()*534-10,y=R()*500-140
   g.lineWidth=.33+R()**2*5
   g.strokeStyle=R()<.65?'#281a1233':'#ffe5ac3a'
   g.beginPath();g.moveTo(x,y)
   g.bezierCurveTo(x+R()*12,y+R()*160,x-6.5,y+170,x,y+R()*436)
   g.stroke()
  }
  for(let i=0;i<4;i++)line([128*i,0,128*i,512],'#1e1c1e5c',2.6)
 })
 function windowPane(kind){
  let bright=kind===4
  let color=bright?'#3a221e':'#2c281e'
  let inner=bright?'#fbd084':'#d5d1ad'
  sheen(0,0,512,512,[[0,'#744430'],[.23,inner],[.54,bright?'#ffe9bc':'#e9dfbf'],[.83,inner],[1,'#795035']],true)
  for(let i=0;i<2;i++){
   let x=256*i
   rect(x+9,10,238,492,color,19)
   rect(x+26,28,204,456,color,7)
   rect(x+14,13,229,484,'#c49351',2)
   for(let y=0;y<3;y++){
    let Y=104+y*152
    line([x+26,Y-76,x+230,Y-76],color,8)
    for(let u=0;u<2;u++){
     g.save();g.translate(x+128,Y);g.scale(u?-1:1,1)
     line([51,-76,51,-37,15,-37,15,-52,32,-52,32,-76],color,7)
     line([51,76,51,37,15,37,15,52,32,52,32,76],color,7)
     line([104,-36,76,-36,76,36,104,36],color,7)
     line([104,-12,94,-12,94,12,104,12],color,6)
     if(bright){
      line([15,-37,15,-17,53,-17,53,17,15,17,15,37],color,7)
      line([76,0,53,0],color,6)
     }else{
      line([76,0,0,57,-76,0,0,-57,76,0],color,5)
      line([0,-76,0,76],color,4.3)
     }
     g.restore()
    }
    if(bright)circle(x+128,Y,19,'#5e3326','#855d39',4)
   }
  }
 }
 block(4,'#d7a265',()=>windowPane(4))
 const gold='#d9b66a',copper='#98653d',green='#275354',dark='#192b31',red='#993822'
 const cloud=(x,y,s=1,k=1)=>{
  g.save();g.translate(x,y);g.scale(s*k,s)
  for(let j=0;j<2;j++){
   g.lineWidth=j?2.8:12;g.strokeStyle=j?gold:'#6a9383'
   g.stroke(new Path2D('M-94 17H-8C11 17 16 6 11 -3 C-1 -17 -19 4 -4 6 C-21 6 -24 -14 -10 -24 C8 -36 30 -20 31 -7 C41 -18 67 -13 67 3 C67 15 60 16 55 15 C47 13 47 7 56 4 M17 18 H84'))
  }
  g.restore()
 }
 const lotus=(x,y,n,r)=>{
  g.save();g.translate(x,y)
  circle(0,0,r*1.05,dark,copper,8);circle(0,0,r*.96,red,gold,4)
  for(let k=0;k<n;k++){
   g.rotate(TAU/n)
   g.beginPath();g.moveTo(0,-r*.13)
   g.quadraticCurveTo(-r*.43,-r*.55,0,-r*.93)
   g.quadraticCurveTo(r*.43,-r*.55,0,-r*.13)
   g.fillStyle=k%2?'#e6bb76':'#639287';g.fill()
   g.strokeStyle=dark;g.lineWidth=3;g.stroke()
   line([0,-r*.3,0,-r*.74],dark,2)
  }
  circle(0,0,r*.24,red,gold,6);circle(0,0,r*.076,gold)
  g.restore()
 }
 block(5,green,()=>{
  for(let i=0;i<2;i++){
   let y=i*256
   g.fillStyle=dark;g.fillRect(0,y,512,38);g.fillRect(0,y+218,512,38)
   rect(2,y+37,508,182,gold,5)
   rect(25,y+53,462,150,'#588171',11)
   for(let x=0;x<512;x+=64){
    for(let p of [y+3,y+220])line([x,p+29,x,p+2,x+48,p+2,x+48,p+23,x+17,p+23,x+17,p+12,x+34,p+12],gold,4)
   }
   for(let k of [-1,1]){
    cloud(256+151*k,y+108,.728,k);cloud(256+145*k,y+164,.59,-k)
    circle(256+k*226,y+71,11,red,gold,3)
    circle(256+k*226,y+183,11,red,gold,3)
   }
   lotus(256,y+128,12,79)
  }
 })
 block(6,'#868581',()=>{
  sheen(0,0,512,512,[[0,'#565751'],[.21,'#868483'],[.77,'#868788'],[.919,'#787977'],[1,'#565850']],true)
  for(let i=0;i<1100;i++){
   let x=512*R(),y=512*(1-R()**4)
   g.fillStyle=R()<.68?'#121e1c0d':'#fff1c60f';g.fillRect(x,y,21*R(),59*R())
  }
 })
 block(7,'#85847f',()=>{
  for(let j=0;j<8;j++){
   let y=64*j
   sheen(0,y,512,64,[[0,'#342821'],[.065,'#5c5046'],[.3,'#817975'],[.96,'#b9b3a5'],[1,'#3e3831']],true)
   for(let i=0;i<6;i++)line([i*86,y,i*86-6,y+63],'#38352b66',1.5)
  }
 })
 block(8,'#895c48',()=>{
  sheen(0,0,512,512,[[0,'#6c2923'],[.2,'#b06a4d'],[.58,'#fbc76f'],[.78,'#c37046'],[1,'#782a12']],true)
  for(let k=0;k<18;k++)line([28.44*k,0,28.44*k,512],'#422c218f',3.25)
  for(let j of [14,462]){line([0,j,512,j],gold,15);line([0,j+26,512,j+26],gold,5)}
 })
 block(9,'#8e8381',()=>{
  for(let j=-1;j<5;j++)for(let k=-1;k<5;k++){
   let x=j*128+(k%2)*64,y=k*128
   for(let a=0;a<6;a++)arch(x,y,128-a*17,93-a*12,'#c6bca7',3,-PI,0)
  }
  rect(6,8,500,496,'#ded1a8',9)
 })
 block(10,'#59544f',()=>{
  for(let i=0;i<4;i++)for(let j=-1;j<3;j++){
   let x=256*j+(i%2)*128,y=128*i
   g.fillStyle=['#87847d','#817e75','#88837d','#79776d','#93928d'][Math.floor(R()*5)]
   g.beginPath();g.roundRect(x+1,y+2,253,124,6);g.fill()
   line([x+1,y+120,x+3,y+5,x+247,y+4],'#aeaca1',4)
   for(let k=0;k<21;k++){
    let u=x+R()*175,v=y+R()*88
    line([u,v,u+R()*26,v+9,u+71,v+R()*41],'#4d4f491a',R()*6+.8)
   }
  }
 })
 block(11,'#52261f',()=>{
  for(let y=0;y<512;y+=128){
   rect(7,y+9,497,109,copper,6)
   rect(15,y+17,481,93,gold,3)
   for(let a=0;a<4;a++){
    let x=128*a
    line([x+17,y+64,x+38,y+64,x+38,y+28,x+92,y+28,x+92,y+97,x+56,y+97,x+56,y+50,x+75,y+50,x+75,y+79],gold,7)
    line([x+111,y+28,x+111,y+64,x+151,y+64],gold,7)
   }
  }
 })
 block(12,'#87827a',()=>{
  for(let j=0;j<130;j++){line([j*4,0,j*4,512],'#55453022');line([0,j*4,512,j*4],'#ebdfcb22')}
 })
 block(13,'#c2b18e',()=>windowPane(13))
 block(14,'#91351f',()=>{
  lotus(256,256,16,219)
  for(let x of [47,465])for(let y of [47,465])lotus(x,y,8,43)
  rect(6,6,500,500,copper,9)
 })
 block(15,'#7e2a1c',()=>{
  sheen(0,0,512,512,[[0,'#36211d'],[.26,'#983825'],[.57,'#c55435'],[.93,'#632113'],[1,'#3a2118']],true)
  for(let j of [0,1]){
   let y=j?407:0
   g.fillStyle=dark;g.fillRect(0,y,512,105)
   for(let i=0;i<8;i++)circle(32+i*64,51+y,14,gold,copper,6)
  }
  for(let k=0;k<4;k++)cloud(128+k%2*256,196+119*Math.floor(k/2),1.12,k%2?1:-1)
 })
 block(16,'#7f7a73',()=>{
  for(let j=0;j<228;j++){
   let x=512*R(),y=520*R()
   g.fillStyle=R()>.6?'#fff6db17':'#0c18141f'
   g.beginPath();g.moveTo(x,y);g.lineTo(x+R()*136,y+18)
   g.lineTo(x+R()*55,y+31+22*R());g.closePath();g.fill()
  }
 })
 atlas=texture(g.canvas,false,4)
 atlas.colorSpace=T.NoColorSpace
 atlas.userData.persist=true
 return atlas
}
export function layered(m,grain,s){
 const art=craftAtlas()
 m.onBeforeCompile=sh=>{
  sh.uniforms.details={value:art}
  sh.vertexShader='attribute vec3 tileCode; varying vec3 vTile;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vTile=tileCode;')
  sh.fragmentShader='uniform sampler2D details; varying vec3 vTile;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec3 tones=texture2D(map,vMapUv).rgb;
    float slot=floor(vTile.z+.5);
    vec2 loc=vec2(mod(slot-1.,4.),3.-floor((slot-1.)*.25));
    vec2 tile=(loc+.017+.966*fract(vTile.xy))*.25;
    vec2 edgeU=dFdx(vTile.xy)*.2415,edgeV=dFdy(vTile.xy)*.2415;
    if(slot>.5){
     vec3 swatch=textureGrad(details,tile,edgeU,edgeV).rgb;
     if(slot==4.||slot==5.||slot==11.||slot==13.||slot==14.||slot==15.){
       diffuseColor.rgb=pow(swatch,vec3(2.14))*mix(vec3(1.),diffuseColor.rgb,.326);
       if(slot==4.)diffuseColor.rgb*=1.66;
     }else diffuseColor.rgb*=mix(vec3(1.),swatch*2.05,slot==6.?.763:.91);
    }
    diffuseColor.rgb*=mix(vec3(1.),.45+tones*1.04,${s.toFixed(2)});
   `)
 }
 m.customProgramCacheKey=()=>s+' painted'
 return m
}
