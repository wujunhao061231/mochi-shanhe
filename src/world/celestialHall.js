import * as T from 'three'
import {sculpt} from './azurite.js'
import {threeHares} from './threeHares.js'
import {buildPart} from './movingPart.js'
import {piece} from './fabrication.js'
import {beam,jewel,carved,chain} from './toolkit.js'
import {basic,PI,TAU} from '../util.js'
import {mod,smooth,mix,clamp} from '../data.js'
import {skin} from '../craft.js'
import {filament} from './lanternStreet.js'
import {foil} from './goldFoil.js'
import {fabric} from './windSleeves.js'

const {sin,cos,pow,abs,max,min}=Math
const pair=[-1,1],jade='#31796b',azure='#215255',black='#442c2a',stone='#b85a33',brick='#853524',honey='#eac079',lemon='#ffe2a5',cream='#fce1a9',saffron='#ec9235',vermilion='#b63622',lapis='#203946',warm='#ed7236',pink='#eb9062',gold='#d09948',lime='#f1b864',purple='#773337',timber='#56251c',clay='#b4613e',sand='#cd8251'
export const S=9304,H=15.471,K=2.048,dip=.661
const ochre='#d4994a'

// Fluted copper-covered tree columns. The capital broadens in six steps
// with a separate tie above each arm. Strings fasten to the eave, clear
// of bonnet and eye height even on the inside of the tightening bend.
function templeShaft(b,short){
 const h=short?9.61:14.25
 b.pole(0,0,-9,9.26,2.79,stone,1.94,10,skin.rock)
 for(let [y,r,R,t,c] of [[.124,2.413,2.429,.351,brick],[.461,2.104,1.766,.631,sand],[1.085,1.952,1.948,.201,honey],[1.273,1.731,1.361,.422,jade],[1.692,1.457,1.431,.194,gold],[1.881,1.187,1.029,h-2.13,vermilion],[h-.264,1.016,1.319,.332,azure],[h,1.421,1.656,.319,gold]])b.pole(0,0,y,t,r,c,R,12,t>2?skin.wood:0)
 for(let i=0;i<12;i++){
  let a=i*TAU/12,c=cos(a),s=sin(a)
  beam(b,[1.128*c,1.971,1.128*s],[1.002*c,h-.041,1.002*s],.102,i%2?brick:stone,.087,6)
  let p=(r,y,t=0)=>[c*r+s*t,y,s*r-c*t]
  let root=p(1.25,1.816),tip=p(1.431,2.911)
  for(let k of pair)b.quad(root,p(1.538,2.151,.315*k),tip,p(1.605,2.327),k>0?gold:warm,.911)
 }
 for(let [y,v,r,c] of [[1.934,.103,1.29,black],[2.879,.113,1.239,honey],[3.202,.284,1.244,azure],[h-1.82,.137,1.197,azure],[h-1.314,.447,1.183,azure],[h-.893,.082,1.187,lemon],[h-.451,.117,1.19,honey]])b.pole(0,0,y,v,r,c,r,12)
 for(let i=0;i<3;i++){
  let w=1.221+i*.673,y=h+.284+i*.644
  for(let k of pair){
   b.clad(skin.lintel,0,y,k*w,2*w+1.661,.469,.594,i%2?brick:azure,.936)
   b.clad(skin.lintel,k*w,y+.076,0,.661,.467,2*w+1.787,i%2?jade:vermilion)
   for(let l of pair){
    b.prism(k*w,y+.329,l*w,.869,.441,.842,timber,1,1.25)
    b.prism(k*w,y+.671,l*w,1.104,.107,1.043,gold)
    if(i<2)beam(b,[k*w,y+.362,l*w],[k*(w+1.003),y+1.046,l*(w+1.003)],.221,brick,.363,5)
   }
  }
 }
}
function ceilingRib(b){
 let profile=(u,h=0,z=0)=>[u*13.57,18.564+h-8.03*(.364*u*u+.636*u**4),z]
 for(let k of pair){
  const section=(u,h,z)=>profile(k*u,h,z)
  for(let j=0;j<16;j++){
   let u=j/16,v=(j+1)/16
   for(let [h,q,c,d] of [[-.183,.096,azure,1.17],[.085,.227,gold,1.23],[.222,1.058,brick,1.183],[1.034,1.269,jade,1.237],[1.241,1.364,honey,1.321]]){
    for(let l of pair)b.quad(section(u,h,l*d),section(v,h,l*d),section(v,q,l*d),section(u,q,l*d),c,.938,q-h>.413?skin.lintel:0)
   }
   b.quad(section(u,-.154,-1.171),section(u,-.154,1.171),section(v,-.154,1.171),section(v,-.154,-1.171),azure,.734,skin.wood)
   b.quad(section(u,1.35,-1.316),section(u,1.35,1.316),section(v,1.35,1.316),section(v,1.35,-1.316),timber)
   if(j%2===0){
    let p=section(v,.609,1.227)
    jewel(b,...p,.174,.218,.124,honey,7,4)
   }
  }
  b.clad(skin.lintel,k*7.533,19.93,0,15.139,.991,2.631,clay)
  for(let i=0;i<4;i++){
   let u=.671+i*.081,v=section(u,1.14,0)
   beam(b,v,[v[0],20.29,0],.34,i%2?timber:brick,.493,5)
  }
 }
}
function lightTower(b){
 // A faceted, luminous pagoda in a deep niche.
 b.clad(skin.rock,0,-11,-1.81,9,16.1,6.35,clay,1,.786)
 b.clad(skin.wall,0,.612,.411,6.771,13.154,1.773,brick)
 b.clad(skin.wall,0,.844,1.346,5.426,12.138,.981,lapis)
 for(let i=0;i<4;i++){
  let y=1.617+2.714*i,w=4.814-i*.517
  b.prism(0,y,1.96,w*.611,.339,1.459,vermilion)
  b.pole(0,2.221,y+.335,1.677,w*.193,lemon,w*.174,8,skin.lamp)
  for(let k of pair){
   b.pole(k*w*.217,2.826,y+.347,1.664,.117,brick,.113,7)
   b.pole(k*w*.461,2.428,y+.84,.908,.052,gold,.076,5)
   jewel(b,k*w*.461,y+.823,2.428,.133,.201,.146,gold,6,4)
  }
  b.clad(skin.lintel,0,y+1.836,2.341,w*.816,.27,1.836,brick)
  b.roof(0,y+2.084,2.351,w,w*.497,.811,jade,lemon,true,.667)
 }
 b.pole(0,2.296,11.789,1.718,.18,gold,.037,7)
 b.roof(0,13.857,1.714,8.11,5.737,1.709,azure,timber,false,.757)

}
function carvedShaft(b,k){
 let x=10.494*k
 for(let i=0;i<6;i++){
  let a=i*TAU/6,l=(i+1)*TAU/6
  let p=(v,h,d)=>[x+d*cos(v),h,1.641+d*sin(v)]
  b.quad(p(a,.43,2.094),p(a,9.61,1.79),p(l,9.61,1.79),p(l,.43,2.094),clay,.781,skin.brick,[0,0,0,2.7,1,2.7,1,0])
 }
 b.clad(skin.lintel,x,9.232,1.67,4.73,.777,4.83,vermilion)
 b.prism(x,9.974,1.67,4.39,.142,4.26,lemon)
 b.clad(skin.wall,x,10.053,1.67,3.75,3.16,3.664,azure)
 b.clad(skin.rail,x,10.348,3.56,3.272,2.261,.143,honey)
 b.roof(x,13.153,1.634,7.308,6.871,1.727,azure,brick,true)
}
function threshold(b){
 for(let k of pair){
  const line=(h,z,c,r)=>carved(b,[[k*13.391,h+6.748,z,r*.898],[k*10.413,h+7.157,z,r],[k*7.328,h+8.354,z,r],[k*3.161,h+9.273,z,r],[0,h+9.661,z,r]],c,r,7,5)
  line(-.39,.23,lapis,.447);line(.06,.27,gold,.194)
  line(.67,.237,vermilion,.658);line(1.31,.286,honey,.137)
  for(let j=0;j<6;j++){
   const x=k*(1.846+1.577*j),y=10.973-3.014*(x/10.001)**2
   b.pole(x,.18,y-.35,4.273,.159,brick,.23,6)
  }
 }
 b.clad(skin.lintel,0,13.927,.21,24.833,.673,1.817,azure)
 b.roof(0,14.614,.246,26.928,8.79,3.867,azure,timber,false,1.185)
 for(let k of pair)carvedShaft(b,k)
}

function luminousHall(o){
 const {t,at}=o,W=13.746
 const panel=buildPart(o,'reedWindow',sacredWindow)
 const blossom=sculpt(o,'stoneBloom',lotusRelief,162)
 const droplet=buildPart(o,'knotGem',tear)
 const main=buildPart(o,'lotusPillar',b=>templeShaft(b,false))
 const short=buildPart(o,'lotusAisle',b=>templeShaft(b,true))
 const rib=buildPart(o,'caissonBeam',ceilingRib)
 const tower=buildPart(o,'dawnPagoda',lightTower)
 const entrance=buildPart(o,'shrineGate',threshold)
 // 出殿还在左弯。柱础和扶壁跟着路缘退让，拱梁跨距与屋脊中心一同调整。
 function flare(s,p){
  return s<S+49?0:max(0,p.left-p.width)*1.042
 }
 const pass=(s,n,x=0,h=0,u=1,v=u,z=v,k=0)=>{
  if(s>S+49){
   const w=flare(s,t.sample(s))
   if(n===rib||n===entrance){
    x-=.5*w
    u+=w/(n===rib?27.14:20.988)
   }else if(x<0)x-=w
  }
  let q=t.sample(s,x,h)
  q.y-=q.bank*x
  at(n,q,-q.heading+k,u,v,z)
 }
 const bays=[S-22,S,S+20,S+43,S+66,S+89,S+112,S+135]
 for(let [i,s] of bays.entries()){
  let height=i<3?1.134:i===3?1.05:.894
  for(let k of pair){
   pass(s,main,W*k,0,1,height,1)
   if(i===2||i===3||i===5||i===6){
    const mid=s-(i===2?10:11.5),yaw=-k*PI*.5
    let sz=1-.052*k
    pass(mid,panel,k*16.327,-.231,sz,.966,1,yaw)
    pass(mid,blossom,k*15.649,7.413,sz,.947,1,yaw)
   }
   for(let j=1;j<6;j++){
    let d=s-j*3.563
    pass(d,droplet,k*12.011,15.281*height,.761,1.526-.851*cos(.865*j),1)
   }
   for(let x of [1,2]){
    let m=s-6.217*x-2
    if(i===0||i===1||i===4||i===7)pass(m,tower,k*(W+4.491),-.771,.748,.927,.951,-k*PI*.5)
   }
   if(i===0){
    pass(s-17,short,k*19,-2,1,1.083,1)
    pass(s-38,tower,k*18.721,2.343,1.154,1.079,1.056,-k*PI*.398)
   }
  }
  if(i>=2)pass(s,rib,0,-.471,1,height,1)
 }
 pass(S+148,entrance,0,0,1.532,1.08,1.617)
 // The gallery follows the curve in narrow voussoirs. Gaps between
 // pilasters reveal daylight, and three areas are entirely open above.
 piece(o,'shrineArcade',b=>{
  function loc(s,x,h){
   let p=t.sample(s)
   x-=flare(s,p)*clamp(-x/12.1)
   return [p.x+x*p.right,p.y+h,p.z+x*p.sin]
  }
  for(let k of pair){
   let height=(s)=>16.146*(1.134-.24*smooth(s,S+18,S+61))
   for(let j=0;j<94;j++){
    let s=S-31+j*1.85,u=s+1.851,d=height(s),D=height(u)
    const row=(x,lo,X,hi,c,layer=0,ink=1)=>{
     b.quad(loc(s,k*x,d+lo),loc(s,k*X,d+hi),loc(u,k*X,D+hi),loc(u,k*x,D+lo),c,ink,layer,[j*.41,0,j*.41,1,(j+1)*.41,1,(j+1)*.41,0])
    }
    row(12.47,-.611,12.47,.313,azure,skin.lintel)
    row(12.311,.318,12.311,.634,gold)
    row(12.316,.598,12.827,1.334,brick,skin.rail)
    row(12.84,1.319,16.366,1.287,black,skin.wood)
    row(16.366,1.301,16.37,-.613,timber,skin.wood)
    row(16.35,-.617,12.47,-.617,lapis,skin.wood)
    row(12.563,1.262,13.496,6.171,vermilion,skin.wood,.874)
    row(13.496,6.162,17.933,6.54,black)
    row(13.459,5.451,12.581,5.543,gold)
    row(12.397,5.536,12.411,6.491,azure,skin.lintel)
    row(12.28,6.44,12.286,6.784,honey)
    row(12.13,6.727,18.663,7.472,jade,skin.tile)
    row(14.757,7.23,25.44,3.673,azure,skin.tile)
    row(17.684,3,18.362,-27,brick,skin.rock)
    row(16.121,1.174,17.116,2.1,gold,skin.rail)
    if(s>S+22&&s<S+128&&(j%13<9)){
     row(-.012,6.47,6.921,5.71,lapis,skin.lintel)
     row(6.817,5.76,12.679,3.613,jade,skin.rail)
    }
    if(j%3===0&&s<S+139){
     beam(b,loc(s,k*13.809,d+3.841),loc(s,k*10.419,d+6.723),.224,brick,.19,6)
     jewel(b,...loc(s,k*10.398,d+6.731),.393,.579,.372,gold,7,5)
    }
    // Stone plinth rests well outside the racing envelope.
    if(s>S-29&&s<S+143){
     for(let [d,y,h,c,m] of [[15.486,.519,1.117,brick,skin.brick],[15.392,1.087,1.324,azure,skin.wood],[15.44,1.261,2.481,jade,skin.rail],[15.412,2.352,2.811,clay,skin.lintel],[15.277,2.711,2.876,lemon,skin.wood]]){
      b.quad(loc(s,k*d,y),loc(s,k*d,h),loc(u,k*d,h),loc(u,k*d,y),c,.941,m)
     }
     b.quad(loc(s,k*15.279,2.874),loc(s,k*19.22,2.876),loc(u,k*19.22,2.876),loc(u,k*15.279,2.874),stone)
    }
    b.quad(loc(s,k*12.442,-7),loc(s,k*12.442,.706),loc(u,k*12.442,.706),loc(u,k*12.442,-7),clay,.823,skin.brick,[0,0,0,2.17,.47,2.17,.47,0])
    b.quad(loc(s,k*12.442,.706),loc(s,k*18.427,.723),loc(u,k*18.427,.723),loc(u,k*12.442,.706),stone,.946,skin.wall)
   }
  }
  // The two bronze pins hold the coffer at the sides, four smaller
  // tension rods suspend the outer rim from the gallery above.
  for(let k of pair){
   beam(b,loc(S,k*11.611,H),loc(S,k*14.174,H),.721,brick,.998,9)
   for(let angle of [PI*.251,PI*.42,-PI*.336]){
    let a=t.sample(S),d=K*5.854*Math.sin(angle),r=K*5.854*Math.cos(angle)
    let p=[a.x+a.right*r*k-a.sin*d*sin(dip),a.y+H+d*cos(dip),a.z+a.sin*r*k+a.right*d*sin(dip)]
    let h=angle<0?10.424:25.14
    beam(b,p,loc(S-d*sin(dip),k*13.542,h),.169,ochre,.312,8)
    jewel(b,...p,.529,.693,.51,gold,8,5)
   }
  }
 })
 o.t.shelters.push({s:S+72,route:0,back:92,front:72,h:11.3})

}
export function celestialHall(o){
 if(o.t.id!==2)return
 const twist=threeHares(o,S,H,K,dip)
 luminousHall(o)
 const silk=sleeves(o),print=dappled(o)
 let extra=0,speed=0,last=0
 return (r,camera,prefs)=>{
  let s=mod(r.me.s,o.t.L)
  let active=s>8927&&s<9580
  let gust=0
  if(active)for(let b of r.actors){
   if(!b.boost||b.out||b.scatter)continue
   let d=mod(b.s,o.t.L)
   if(d>9180&&d<9502)gust=max(gust,smooth(d,9180,9277)*(1-smooth(d,9431,9502)))
  }
  const b=r.me.roadArt?.chase
  if(active&&b?.count===3&&prefs?.fx!==false){
   gust=max(gust,smooth(r.t-b.t,.11,.62)*(1-smooth(r.t-b.t,1.881,2.827)))
  }
  let dt=clamp(r.t-last,0,.1)
  last=r.t
  speed+=(gust-speed)*(1-Math.exp(-dt*(gust>speed?6.42:2.431)))
  extra+=speed*dt*1.471
  twist(r.t,extra,active?1:0,speed)
  print(r.t,active,speed);silk(r.t,active,speed,s)
 }
}

function sleeves(o){
 const {t}=o
 const bands=[],loom=fabric(o),beads=foil(o,236,['#fff5ab','#ffbc42','#f56831','#78dac8'])
 const darkSea='#185c5e',brightSea='#28a581'
 const labels=[[brick,warm],[darkSea,brightSea],[honey,pink],[vermilion,gold]]
 for(let k of pair){
  for(let j=0;j<6;j++){
   let start=S-26+j*22+Math.max(0,j-1)*1.231
   let length=j<1?22:21.664
   let n=j===0?42:28,w=[.735,.541,.323,.704,.467,.526][j],c=labels[(j+(k>0?1:0))%4]
   let ribbon=loom.cut(n,w,...c,length,false,0)
   bands.push({ribbon,j,k,n,w,length,start})
  }
  let ribbon=loom.cut(38,.461,k<0?brightSea:vermilion,k<0?lapis:gold,21,true)
  bands.push({ribbon,j:-1,k,n:38,w:.619,length:21,start:S-42})
 }
 loom.build()
 let scratch={},prior=false
 return (time,on,wind,s)=>{
  if(!on){
   if(prior){loom.refresh(false);beads.flush()}
   prior=false
   return
  }
  prior=on
  for(let {ribbon,j,k,n,length,start} of bands){
   let ceiling=14.271-3.379*smooth(start,S,S+86)
   for(let i=0;i<=n;i++){
    let u=i/n,fall=sin(PI*u),clock=time*1.88+j*3.216+k+u*10.126
    let flap=k*(.681+.756*wind)*(.473*sin(clock)+.346*cos(clock*1.341))
    let x=k*(12.596-(j===0?1.16:2.176)*fall)+flap*fall
    let y=ceiling-fall*(4.748+.621*sin(clock-.472)+.172*k+.427*cos(j*4.311))
    let d=start+u*length
    let b=.851+.641*fall,theta=1.147+.389*sin(clock-.726)+j*.733
    if(j<0){
     y=10.481-6.12*u+(2.42*sin(clock)+.73*cos(clock*2.714))*u
     x=k*(16.01-2.61*sin(u*PI))+flap
     d=S-36-24.41*u;b=.921+.571*fall;theta=1.093+u+cos(clock)
    }
    const q=t.sample(d,x,y,scratch)
    q.y-=q.bank*x
    ribbon.section(i,q,b,theta)
   }
  }
  loom.refresh(true)
  for(let i=0;i<208;i++){
   let station=S-6+mod(i*7.1271+time*(4.333+(i%6)+wind*4.228),150)
   if(station<s-10||station>s+138)continue
   let f=i*67.221+time*.921
   let t0=mod(i*.37649+.248*time,1)
   let spread=sin(PI*t0)
   let w=(.031+.028*sin(f*1.66))*spread,side=i%2?-1:1
   let off=(2.147+8.27*abs(sin(1.713*i+.531*time)))*side
   let q=t.sample(station,off,13.27-12.312*t0+sin(f)*.816,scratch)
   beads.leaf(q,0,0,0,w,w*2.458,f,time*6.117+f,i%4,.916*spread)
  }
  beads.flush()
 }
}
function dappled(o){
 // Paired pools fall away under each lattice, even when the moving
 // shadow atlas selects the silhouette of the foremost pair of ribs.
 const {t}=o,p={},pos=[],uv=[],ix=[],col=[]
 let cursor=0
 const points=[9289,9323,9367,9413,9448]
 for(let [j,s] of points.entries()){
  let n=36,m=42,radius=j===1?8.971:7.816
  let length=j===1?11.781:9.445
  let hue=new T.Color(j===1?'#fdcf6e':j%2?'#7eddd2':'#ffc462')
  let start=cursor
  for(let i=0;i<=n;i++)for(let k=0;k<=m;k++){
   let u=i/n*2-1,v=k/m*2-1
   let station=s+v*length
   t.sample(station,u*radius,.123,p)
   pos.push(p.x,p.y,p.z)
   col.push(hue.r,hue.g,hue.b)
   uv.push(u,v,j)
   if(i<n&&k<m)ix.push(cursor,cursor+1,cursor+m+2,cursor,cursor+m+2,cursor+m+1)
   cursor++
  }
 }
 const g=new T.BufferGeometry(),clock={value:new T.Vector2()}
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix)
 g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('petal',new T.Float32BufferAttribute(uv,3))
 const m=basic('#fff',{vertexColors:true,transparent:true,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false,forceSinglePass:true})
 m.onBeforeCompile=sh=>{
  sh.uniforms.sunHare=clock
  sh.vertexShader='attribute vec3 petal; varying vec3 aperture;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   aperture=petal;
  `)
  sh.fragmentShader='uniform vec2 sunHare; varying vec3 aperture;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float r=length(aperture.xy);
   float fade=1.-smoothstep(.929,1.,r);
   float a=atan(aperture.y,aperture.x+.000001)-sunHare.x*.36+1.921*aperture.z;
   float q=abs(sin(a*4.));
   float edge=abs(r-.327-.372*pow(q,.661));
   float blur=.012+min(.1,fwidth(r)*1.31);
   float scallop=1.-smoothstep(0.,blur+.057,edge);
   float brush=1.-smoothstep(0.,blur*.92,edge);
   float lip=abs(r-.806-.022*cos(a*24.));
   float dots=(1.-smoothstep(.009,.046+blur,lip))*smoothstep(.031,.62,sin(37.*a));
   float frame=1.-smoothstep(.0,.017+blur,abs(r-.892));
   float ray=.216+.27*q+.216*brush+.324*scallop+.292*dots+.471*frame;
   if(abs(aperture.z-1.)<.1)ray*=.8*smoothstep(.39,.81,r)+.067;
   diffuseColor.a=fade*(.016+.129*ray+.13*ray*sunHare.y);
  `)
 }
 m.customProgramCacheKey=()=>'petalPattern'
 let r=new T.Mesh(g,m)
 r.visible=false;r.renderOrder=2;o.scene.add(r)
 return (time,on,wind)=>{
  r.visible=on
  if(on)clock.value.set(time,wind)
 }
}


function sacredWindow(b){
 let arch=(u,h,z=0)=>{
  let a=PI*u,r=7.314+h
  return [-cos(a)*r,5.278+r*.819*sin(a)+1.481*sin(a)**13,z]
 }
 b.clad(skin.brick,0,-4.746,-.69,15.119,9.486,2.134,brick)
 b.clad(skin.lintel,0,2.316,.263,15.784,.954,1.471,jade)
 for(let i=0;i<30;i++){
  let u=i/30,v=(i+1)/30
  let lower=t=>[arch(t,-.641)[0],3.141,-.246]
  b.quad(arch(u,-.641,-.246),arch(v,-.641,-.246),lower(v),lower(u),lapis,.868,skin.wall)
  for(let [y,r,z,c] of [[-1.19,-.663,.134,azure],[-.675,-.391,.233,gold],[-.421,.163,.13,stone],[.15,.432,.097,vermilion],[.401,.756,.217,azure]]){
   b.quad(arch(u,y,z),arch(v,y,z),arch(v,r,z),arch(u,r,z),c,1)
  }
  let line=(h,z,c,r)=>beam(b,arch(u,h,z),arch(v,h,z),r,c,r,5)
  line(-1.113,.159,honey,.097)
  line(.058,.216,lime,.088)
  line(.681,.198,gold,.091)
  if(i%2)jewel(b,...arch(u,-.147,.318),.192,.191,.114,lemon,6,4)
 }
 for(let k of pair){
  b.pole(6.859*k,.81,2.481,3.269,.553,vermilion,.334,8)
  for(let y of [3.01,3.522,4.864,5.437])b.pole(k*6.859,.814,y,.179,.599,gold,.582,8)
  b.clad(skin.rail,4.941*k,.961,.491,5.631,1.226,.526,lapis)
  for(let i=0;i<3;i++){
   let x=k*(3.673+.851*i)
   b.pole(x,.611,3.231,3.076-.171*i,.162,lime,.124,6)
   b.pole(x,.611,6.21-.171*i,.597,.29,vermilion,.042,6)
  }
 }
 b.clad(skin.lintel,0,3.174,.69,15.886,.494,1.624,vermilion)
 b.prism(0,3.651,.611,15.457,.091,1.984,honey)
 // Wavy leaves in the spandrels.
 for(let k of pair)for(let j=0;j<4;j++){
  let pts=Array.from({length:13},(_,i)=>{
   let f=i/12,a=i*.326,r=1-.511*f,w=.071+.086*sin(PI*f)
   return [k*(3.51+.891*j+cos(a)*r),6.158+sin(a)*r+.491*cos(j*.97),.361,w]
  })
  chain(b,pts,j%2?gold:jade,.122,4)
 }
}
function lotusRelief(q){
 for(let ring=0;ring<3;ring++){
  let n=ring===2?8:12
  for(let i=0;i<n;i++){
   let a=TAU*(i+.481*ring)/n
   let edge=(u,v,d=0)=>{
    let r=(.17+u*.837)*[3.72,3.146,1.931][ring]
    let w=(v-.5)*r*(ring===2?1.17:1.036)*sin(u*PI)**.574
    return [cos(a)*r-sin(a)*w,sin(a)*r+cos(a)*w,ring*.241+.337*u*u+.137*sin(v*PI)*sin(u*PI)+d]
   }
   q.add(11,4,(u,v)=>edge(u,v),ring===1?pink:jade,{shade:ring===2?lime:ring===1?vermilion:'#88baa0'})
   for(let k of [0,1]){
    q.line(Array.from({length:13},(_,j)=>edge(j/12,k,.03)),ring===1?honey:gold,.037,{m:4,n:16})
   }
   q.line([edge(.24,.5,.021),edge(.527,.5,.044),edge(.83,.5,.017)],cream,.044,{n:7})
   if(!ring)q.oval(edge(.841,.5,.123),[.189,.212,.11],gold,{n:8,m:4,shade:lemon})
  }
 }
 q.oval([0,0,.72],[.739,.739,.291],vermilion,{n:19,m:8,shade:warm})
 q.oval([0,0,.958],[.46,.46,.237],gold,{n:16,m:8,shade:lemon})
}
function tear(b){
 b.pole(0,0,.008,.421,.063,gold,.061,6)
 for(let [y,d,R,r,c] of [[-.257,.272,.194,.077,jade],[-.367,.117,.206,.277,honey],[-.854,.506,.448,.243,vermilion],[-1.216,.37,.084,.46,honey],[-1.376,.191,.031,.163,redgem()]]){
  b.pole(0,0,y,d,R,c,r,9)
 }
 function redgem(){return '#dd6327'}
}

