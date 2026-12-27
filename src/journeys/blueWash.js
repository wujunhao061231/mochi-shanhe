// The first firing leaves a hairline crack in some tiles. Keep the glaze
// on the selvage. The middle of the road has the quieter, rough face of
// old kiln bricks and an occasional shard fired into the surface.
import {workshop,chisels,plank,tooth} from '../world/stonecut.js'
import {texture,TAU} from '../util.js'

const ink='#142944',sky='#a8ccda',navy='#1a4276',light='#e8f1df',gold='#d8ac68'
export function lotusOnClay(z,x,y,sz,colour,deep,core,n=8,side=1){
 const {g,path,dot}=z
 g.save();g.translate(x,y);g.scale(sz/112,sz/112);g.rotate(side*.193)
 for(let j=0;j<n;j++){
  g.rotate(TAU/n)
  path('M0 -12C-4 -30 -23 -24 0 -54C-2 -43 33 -29 0 -12Z',colour)
  path('M-1 -14Q-8 -29 0 -39Q4 -29 -1 -14Z',deep)
  path('M-6 -33Q-12 -26 -3 -22',deep,1.36)
  dot(16,-42,2,3,colour,.43)
  dot(13,-33,1.43,1.96,colour)
 }
 dot(0,0,14,14,deep)
 dot(0,0,11,11,colour)
 for(let i=0;i<7;i++){g.rotate(TAU/7);dot(0,-7,1.8,1.8,deep)}
 dot(0,0,4,4,core)
 g.restore()
}
function border(z,wood){
 const {g,h,w,r,dot,path,line,rect,sides,strip}=z
 const col=wood?'#c99058':sky,tint=wood?'#322333':navy
 sides(side=>{
  // Cobalt on a pale ground at alternating fragments, as on the rim of a bowl.
  const cx=wood?84:147,k=wood?.73:1,span=wood?12:16
  g.save();g.translate(cx,0);g.scale(k,1)
  strip(-74,0,148,h,[[0,ink],[.034,col],[.06,ink],[.094,light],[.118,tint],[.64,navy],[.89,tint],[.933,light],[.968,ink],[.979,col],[1,ink]],true)
  let dy=h/span
  for(let i=0;i<span;i++){
   let inv=(i+(side>0?2:3))%5===0
   let d=inv?navy:light,b=inv?'#a9c9d5':navy
   const y=i*dy
   g.save();g.translate(0,y);g.scale(i%2?-1:1,dy/216)
   if(inv)rect(-54,0,108,216,b)
   g.globalAlpha=.794+.177*r()
   path('M-2 -3C-135 32 60 102 24 30C4 -8 -51 52 -10 52C-14 45 4 42 -8 32C29 17 17 69 -14 58C-41 51 -53 14 2 2Z',d)
   path('M-1 219C-115 198 31 125 24 186C16 223 -46 182 -9 171Q-18 190 5 190Q25 171 1 167C-35 163 -55 204 1 214Z',d)
   for(let s of [-1,1]){
    g.save();g.translate(0,108);g.scale(s,s)
    path('M33 -29C6 -76 47 -56 32 -97Q60 -69 33 -29Z',d)
    path('M40 -26Q33 -49 49 -51L40 -26',d)
    path('M-31 -24Q-35 -52 -19 -38L-31 -24',d)
    g.restore()
   }
   lotusOnClay(z,0,108,100,d,b,gold,7,side)
   for(let j=0;j<56;j++)dot((r()-.5)*106,r()*215,r()*2.36+.26,.6+r()*2.6,j%2?ink+'52':sky+'50',r())
   for(let j=0;j<2;j++){
    let x0=(r()<.5?-1:1)*59,y0=21+r()*166
    for(let b=0;b<7;b++){
     let a=x0-Math.sign(x0)*13+r()*8,c=y0+r()*22-11
     line(x0,y0,a,c,ink+'70',1.15);line(x0+.9,y0,a+.9,c,light+'64',.84)
     x0=a;y0=c
    }
   }
   line(-62,0,62,0,ink+'c4',2.6);line(-62,2.4,62,2.4,light+'9a',1.83)
   g.restore()
  }
  line(82,0,82,h,ink+'c3',6);line(82,0,82,h,gold,2)
  line(94,0,94,h,col+'cc',2)
  g.restore()
  strip(0,0,cx-44,h,[[0,'#0b152baa'],[1,'#0b152b00']],true)
  strip(cx+k*63,0,k*135,h,[[0,ink+'64'],[1,ink+'00']],true)
 })
}
function tile(z,x,y,w,h,tint){
 const {g,r,rect,line,strip,dot}=z
 g.save()
 g.beginPath();g.rect(x+.24,y+.17,w-.46,h-.27);g.clip()
 rect(x,y,w,h,tint)
 strip(x,y,w,h,[[0,'#d0e6f27e'],[.017,'#a5d6e72a'],[.43,'#daeacb00'],[.88,ink+'0b'],[.96,ink+'1a'],[1,ink+'68']])
 for(let k=0;k<47;k++){
  let dx=x+w*r(),dy=y+h*r(),aa=(r()-.51)*1.46,nn=6+r()**2*132
  const c=r()>.492?'#3329430c':'#b5cedf0e'
  dot(dx,dy,nn,r()*9+.19,c,aa)
  line(dx,dy,dx+nn*Math.cos(aa),dy+nn*Math.sin(aa),sky+'29',.7)
 }
 for(let j=0;j<263;j++){
  let px=x+w*r(),py=y+h*r()
  dot(px,py,.25+2.13*r()**3,.38+1.32*r(),r()<.371?light+'49':ink+'38',(r()-.5)*1.12)
 }
 if(r()<.122){
  const n=1+Math.floor(r()*4)
  for(let k=0;k<n;k++){
   let dx=x+w*.78+(r()-.45)*52,dy=y+h*.6+(r()-.5)*27
   g.save();g.translate(dx,dy);g.rotate(TAU*r());g.scale(.45+r(),.674+r()*.35)
   z.path('M-1 -6L17 4L9 11L-11 12Z',light+'7c')
   z.path('M-4 -2Q2 7 15 3L11 8Q6 10 -6 0Z',navy+'b2')
   g.restore()
  }
 }
 chisels(z,x,y,w,h,ink,light)
 g.restore()
}

export function kilnTiles(){
 const z=workshop(1473,2048,3456),{w,h,g,r,rect,line}=z
 const tones=['#62768d','#617388','#65788c','#606f83','#697987','#6a7988','#687380','#5e7385','#66717c','#61748e','#6c7785']
 const tint=()=>tones[Math.floor(tones.length*r())]
 rect(0,0,w,h,'#354563')
 for(let j=0;j<32;j++){
  let y=j*108,x=-(66+196*r())*(j%2?1:.39)
  while(x<w){
   let width=167+r()*143
   tile(z,x,y,width,108,tint())
   x+=width
  }
 }
 for(let side of [-1,1]){
  g.save();if(side<0){g.translate(w,0);g.scale(-1,1)}
  for(let j=0;j<14;j++){
   let a=h/14
   tile(z,0,a*j,106,a,'#465b73')
   tile(z,166,a*j,174,a,tint())
   line(340,a*j,340,a*(j+1),ink+'72',3)
  }
  g.restore()
 }
 border(z,false)
 tooth(z,17)
 return texture(g.canvas,true,8)
}
export function kilnBoard(){
 const z=workshop(984,1792,2592),{g,w,h,line,r,rect}=z
 const stock=['#795a49','#251c26','#e0b987','#533632','#a18568','#212639']
 const step=h/48
 rect(0,0,w,h,'#322b31')
 for(let j=0;j<48;j++){
  let x=-r()*315,y=j*step
  while(x<w){
   let width=384+r()*221
   plank(z,x,y,width,step,stock)
   x+=width
  }
 }
 z.sides(()=>{
  g.save();g.translate(204,0);g.rotate(Math.PI*.5)
  for(let j=0;j<5;j++)plank(z,j*h/5,0,h/5,67,['#574139',...stock.slice(1)])
  g.restore()
  for(let j=0;j<12;j++){
   let y=(j+.5)*h/12
   line(169,y-6,169,y+8,ink,16)
   z.dot(169,y,8,8,gold)
   z.dot(169,y,5,5,'#62372d')
   line(170,y-4,170,y+4,light+'b7',1)
  }
 })
 border(z,true)
 tooth(z,12.3)
 return texture(g.canvas,true,8)
}

// Windows, embers and the cool sky are reflected in different streaks.
// roadLight is baked from the physical lamps, so nothing sweeps below a
// passing vehicle on an overcrossing. Water on the log ferry uses the same
// surveyed transition that controls adhesion and resistance.
export const firedClay=`
 vec2 runUV=vec2(.831*across+.004*(paper-.38),d*.021+across*.193);
 float wash=texture2D(roadMarks,runUV).g;
 float crack=texture2D(roadMarks,vec2(across*8.366,d*.049)).g;
 float slick=smoothstep(.422,.693,.51*wash+.426*dry+.24*paper);
 float thread=smoothstep(.283,.691,crack+.119*flake);
 float lightThrough=sin(pRoad.x*1.13+wetTime*2.1)+sin(pRoad.z*.491-wetTime*2.6);
 float fire=roadLight.y*(.817+.062*lightThrough);
 float small=roadLight.x;
 float luster=(.293+.381*thread+.317*paper+.56*slick)*(.719+.39*w);
 diffuseColor.rgb*=vec3(.871,.912,1.024)+vec3(.023,.041,.053)*wash;
 diffuseColor.rgb+=vec3(.038,.049,.077)*w*slick;
 diffuseColor.rgb*=vec3(1.)+vec3(.781,.129,-.159)*fire;
 diffuseColor.rgb+=vec3(.268,.083,.018)*fire*luster;
 diffuseColor.rgb+=vec3(.256,.093,.018)*small*luster*(.794+.224*thread+.071*lightThrough);
 wet*=.615+.391*slick;
 if(m< -5.5&&survey.z>0.001){
  float belt=smoothstep(.098,.366,v)*smoothstep(98.,127.,d)*(1.-smoothstep(183.,215.,d));
  float roll=belt*(across<0.?ferryInk.x:ferryInk.y);
  float glide=belt*(across<0.?ferryInk.z:ferryInk.w);
  float e=d-roll;
  float l=(.5+.5*across)*19.;
  float joint=min(fract(l),1.-fract(l));
  float gap=1.-smoothstep(.011,.114,joint);
  float roundness=sin(3.14159265*fract(l));
  vec2 uv=vec2(l*.256,e*.029);
  float grain=texture2D(roadMarks,uv*vec2(2.37,1.43)).g;
  float logTone=.5+.5*sin(floor(l)*7.15+2.78);
  float knot=fract(e*.1023+.041*logTone);
  float bind=min(knot,1.-knot);
  float twine=1.-smoothstep(.0121,.0168,bind);
  float bound=1.-smoothstep(.015,.031,bind);
  float plait=.5+.5*cos(l*42.+e*22.);
  float jointLight=fract(l-.15);
  vec3 bark=mix(vec3(.141,.067,.045),vec3(.49,.271,.117),.12+.45*grain+.276*logTone)*(.437+.557*roundness+.238*flake);
  bark*=1.-.73*gap-.347*bound;
  bark+=vec3(.074,.054,.031)*pow(jointLight,4.);
  bark=mix(bark,vec3(.497,.34,.159)*(.436+.512*plait+.221*roundness),twine);
  bark+=vec3(.21,.09,.027)*smoothstep(.882,1.,v);
  // 沿木纹流淌的石绿飞白。岸绳固定，排上缠绳跟木料移动。
  float glintPhase=fract(e*.117+logTone*.744);
  float threads=pow(.5+.5*sin(119.62*l+grain*4.7),6.);
  float running=glide*.123*smoothstep(.32,.77,glintPhase)*(1.-smoothstep(.784,1.,glintPhase));
  bark+=vec3(.073,.679,.468)*running*(.067+.73*threads+.572*twine);
  diffuseColor.rgb=mix(diffuseColor.rgb,bark,smoothstep(.195,.881,survey.z));
 }
 if(survey.z>0.001){
  float w0=.5+.5*cos(3.39*d-3.27*wetTime+11.43*paper+.61*across);
  float w1=.5+.5*sin(8.84*d+2.89*wetTime+8.717*dry+7.7*across);
  float foam=pow(w0*w1,2.)*smoothstep(.53,.96,v);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.046,.109,.176)+vec3(.168,.211,.275)*crack,.337*survey.z);
  diffuseColor.rgb+=survey.z*(foam*vec3(.194,.277,.315)+w0*vec3(.017,.022,.052));
  wet+=.213*survey.z;
 }
`

// The checker rhythm survives in the two rows of stamped porcelain keys.
export function kilnFinish(z){
 const {g,rect,line,dot,path,strip,r}=z
 const pearl='#ccdeda',deep='#1e406a'
 rect(0,0,1536,192,deep)
 for(let k=0;k<2;k++){
  g.save();if(k){g.translate(0,192);g.scale(1,-1)}
  strip(0,0,1536,33,[[0,ink],[.19,pearl],[.32,navy],[.66,navy],[.7,gold],[1,ink]])
  for(let i=0;i<48;i++){
   let x=i*32
   g.save();g.translate(x,7)
   path('M-1 0H29V9H7V4H19M1 1V13H34',pearl,2.14)
   g.restore()
  }
  for(let i=0;i<12;i++){
   let x=i*128+(k===0?0:64)
   g.save();g.translate(x+32,65);g.rotate(Math.PI*.25)
   rect(-18.43,-18.43,36.86,36.86,pearl)
   g.restore()
   path('M'+x+' 45l30 11 25 -11 10 -11 28 22 35 -19 -32 30 -35 -20 -2 5 -23 14 -35 -16Z',pearl+'41')
  }
  line(0,34,1536,34,pearl,2);line(0,92,1536,92,ink,3)
  g.restore()
 }
 for(let i=0;i<=12;i++){
  let x=i*128
  if(i===6||i===0||i===12)continue
  const y=i%2?108:85
  dot(x,y,38,38,deep)
  lotusOnClay(z,x,y,72,pearl,deep,gold,6)
 }
 for(let k of [-1,1]){
  g.save();g.translate(768,96);g.scale(k,1)
  path('M0 -64H68Q94 -64 102 -24Q131 0 113 31Q92 57 57 56H0Z',deep)
  path('M80 0Q140 48 165 16Q189 -36 244 2M121 45Q153 71 206 40Q263 0 295 23',gold,2)
  g.restore()
 }
 for(let j=0;j<1940;j++){
  dot(1536*r(),192*r(),.6+r()*4,.47+r()*2,j%2?ink+'5c':light+'33')
 }
}
