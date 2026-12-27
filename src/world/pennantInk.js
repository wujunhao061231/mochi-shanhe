import * as T from 'three'
import {PI,TAU,basic,canvas,texture} from '../util.js'
import {rng} from '../data.js'

// The same piece of brocade is dyed again for each hull. A pair of
// long-tailed birds wheel inside a pearl roundel. Folds, back light,
// pigment fraying and the battens travel with the sail.
export function wovenSun(){
 const g=canvas(1024),R=rng(5839816)
 const paper='#ffedb6',copper='#d99040',gold='#ffda79',rind='#ef8248',wine='#7d352b',dark='#552824',lake='#0b6262',pale='#abdbb7'
 g.translate(512,512)
 g.lineCap='round';g.lineJoin='round'
 const disc=(x,y,r,c,w,edge)=>{
  g.beginPath();g.arc(x,y,r,0,TAU)
  if(c){g.fillStyle=c;g.fill()}
  if(w){g.strokeStyle=edge;g.lineWidth=w;g.stroke()}
 }
 const path=(d,c,k,w=3)=>{
  let p=new Path2D(d)
  if(c){g.fillStyle=c;g.fill(p)}
  if(k){g.strokeStyle=k;g.lineWidth=w;g.stroke(p)}
 }
 const all=(n,f,a=0)=>{
  g.save()
  g.rotate(a)
  for(let i=0;i<n;i++){g.save();f(i);g.restore();g.rotate(TAU/n)}
  g.restore()
 }
 // Woven borders and reviving cloud scrolls, cut on the bias.
 all(4,i=>{
  for(let [z,w,c] of [[492,25,copper],[505,6,wine],[482,11,gold],[470,3,paper],[433,4,gold],[409,1.85,gold]]){
   g.fillStyle=c;g.fillRect(-z-w*.5,-z-w*.5,2*z+w,w)
  }
  for(let j=-8;j<9;j++){
   let x=j*51.2
   g.save();g.translate(x,-452)
   path('M-23 0L0 -14L23 0L0 14Z',j%2?paper:gold)
   path('M-12 0Q0 16 12 0Q0 -16 -12 0',j%2?wine:lake)
   g.restore()
  }
  g.translate(0,-415)
  path('M-414 0L-224 0 Q-376 10 -391 123 Q-373 77 -341 66 Q-290 52 -286 26 C-287 -2 -348 31 -318 46 Q-302 49 -298 34 Q-291 49 -305 53 Q-371 63 -414 147Z',gold)
  path('M-381 116 C-367 45 -301 93 -358 135 Q-329 85 -381 116Z',paper)
  g.translate(16,9)
  path('M-253 30 Q-184 47 -154 21 Q-176 12 -192 25 Q-198 7 -138 8 Q-49 -3 -28 16 Q-174 0 -111 29 C-160 58 -207 61 -253 30Z',copper,gold)
  path('M-221 41 Q-213 47 -206 51 Q-334 51 -346 131 Q-341 38 -221 41Z',gold)
  for(let j=0;j<5;j++)disc(-54+j*10,-1+j*22,3+j,paper)
 })
 disc(0,0,337,null,2,gold)
 disc(0,0,289,lake,9,wine)
 disc(0,0,268,wine,4,gold)
 disc(0,0,251,rind,3,gold)
 disc(0,0,243,copper,4,dark)
 disc(0,0,234,wine,6,gold)
 all(80,i=>disc(0,-280,6,i%5===0?gold:paper))
 all(24,i=>{
  g.translate(0,-292)
  path('M-24 0 Q-13 -17 -14 -28 Q-7 -60 0 -63 Q17 -51 24 0 Q0 -6 -24 0',i%2?copper:lake,gold,2)
  path('M-9 -9Q-3 -36 -1 -47 Q15 -17 0 -7Z',i%3?gold:paper)
  disc(0,-59,4,paper)
 })
 // Twin phoenixes, each of the main feathers has its own return.
 all(2,()=>{
  path('M43 -72Q154 -93 97 -132 C91 -138 103 -144 116 -138 Q111 -153 145 -156 Q113 -149 118 -127 C127 -85 82 -64 43 -72',paper)
  path('M70 -100Q142 -75 196 -133 Q173 -78 100 -66 Q157 -53 202 -85 Q181 -48 99 -44 Q157 -26 206 -51 Q169 -1 103 -29 Q151 6 198 -5 Q159 26 91 -11 Q143 38 217 27 Q149 63 72 4Z',gold,wine,4)
  path('M135 -191C101 -187 47 -152 58 -101 L87 -137Q68 -89 66 -68 Q84 -68 95 -97 Q112 -31 58 -31 Q28 32 -77 94 C-117 124 -98 163 -65 162 Q-1 151 -19 119 Q-10 163 65 159 Q152 156 140 101 Q115 80 95 119 Q91 59 145 83 C210 144 48 247 -69 210 C-181 177 -123 86 -97 71 C-11 4 -83 -94 0 -127 Q-27 -89 6 -58 Q1 -160 135 -191Z',paper,gold,3)
  path('M-11 4 Q-7 -51 -36 -78 Q-71 -86 -88 -68 L-81 -85 Q-128 -85 -131 -112 Q-122 -103 -114 -104 Q-142 -126 -127 -139 Q-119 -109 -53 -128 Q-73 -139 -96 -135 Q-59 -166 -30 -121 C2 -79 34 -38 -11 4Z',gold)
  path('M-15 -9 Q47 -73 101 -68 Q68 -51 54 -3 Q93 98 -7 106 Q24 115 53 77 L46 106 Q30 134 -32 140L-74 135Q-2 112 -42 50Z',lake,gold,4)
  path('M-72 204Q-209 134 -35 22 Q-41 77 -80 92 C-151 120 -105 187 -72 204M44 -49Q-7 -129 114 -180 Q42 -136 44 -49Z',rind)
  path('M-63 -97Q-42 -133 -21 -77Q-40 -95 -63 -97',wine)
  disc(-42,-104,5,dark,1,paper)
  path('M-65 -102Q-106 -86 -109 -60Q-91 -81 -65 -86',rind)
  path('M-69 128Q-9 99 22 10M-32 118 Q8 91 29 45 M-73 117Q-57 111 -35 78',null,pale,6)
  path('M-116 -162Q-172 -115 -161 -75 Q-210 -115 -116 -162Z',lake,gold,3)
 })
 disc(0,0,34,lake,4,gold);disc(0,0,22,paper,4,rind)
 all(7,()=>disc(0,-15,4.7,copper))
 g.globalCompositeOperation='destination-out'
 for(let j=0;j<6889;j++){
  g.fillStyle='rgba(0,0,0,'+(.047+R()*.28)+')'
  g.fillRect(R()*1024-512,R()*1024-512,1+R()*2,1+R()*9)
 }
 return texture(g.canvas,false,4)
}

export function vesselPaint(o,cloth,phase){
 const m=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.uniforms.swing=phase
  sh.uniforms.sizing={value:o.paper}
  sh.uniforms.woven={value:cloth}
  sh.vertexShader='varying vec3 dyed,litPos,broidery;attribute vec3 mark;uniform vec2 swing;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   dyed=position;
   broidery=vec3(uv,mark.x);
   float gust=swing.x-1.053*position.x-.372*position.y;
   float ripple=.738*sin(gust*.481)+.217*sin(gust*1.144)+.145*cos(.921*gust-.516*position.x);
   transformed.z+=mark.z*ripple;
   transformed.y+=mark.z*.293*cos(gust*.539+1.71);
   litPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `)
  sh.fragmentShader='uniform sampler2D sizing,woven;uniform vec2 swing;varying vec3 dyed,litPos,broidery;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float temp=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   if(swing.y<temp)discard;
   vec3 normShip=normalize(cross(dFdx(litPos),dFdy(litPos)));
   vec2 nap=dyed.xy+.346*dyed.z*vec2(.879,-.54);
   vec3 pore=texture2D(sizing,nap*.1072).rgb;
   float slub=texture2D(sizing,nap*.699+pore.rg*.172).r;
   float fibre=.413*slub+.587*pore.g;
   float streak=texture2D(sizing,vec2(.0567*nap.x,.843*dyed.y+fibre*.73)).g;
   float tiltLight=dot(normShip,normalize(vec3(.46,.76,.129)));
   float silhouette=1.-abs(dot(normShip,normalize(cameraPosition-litPos)));
   if(broidery.z>1.6){
    if(broidery.z<2.5){
     vec4 pattern=texture2D(woven,broidery.xy);
     diffuseColor.rgb=mix(diffuseColor.rgb,pattern.rgb*(.931+.518*fibre),pattern.a);
     float fold=smoothstep(.8,1.,sin(50.265*broidery.y-1.571));
     diffuseColor.rgb*=.842+.48*fibre-fold*.16;
     diffuseColor.rgb+=.117*vec3(1.,.469,.174)*(.43+fibre);
    }
    if(broidery.z>3.5) diffuseColor.rgb*=.831+.393*streak+.19*fibre;
    diffuseColor.rgb*=.993+.271*tiltLight;
   }else{
    diffuseColor.rgb*=.648+.477*fibre+.238*tiltLight+.226*streak;
   }
   diffuseColor.rgb+=vec3(.182,.078,.014)*pow(max(0.,silhouette),2.)*(.421+fibre);
   diffuseColor.rgb=mix(vec3(.968,.552,.238),diffuseColor.rgb,smoothstep(.0,.984,swing.y));
  `)
 }
 m.customProgramCacheKey=()=>'westFleet'
 return m
}
