import * as T from 'three'
import {rng,mix,clamp} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {tablet} from './jianGate.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'
import {orient} from './shuVillage.js'
import {relief,carved,beam,chain,jewel} from './toolkit.js'
const wood='#572b22',warm='#a9592e',night='#251e20',pine='#24564e',slate='#343f3b',brass='#daae5c',stone='#7d7667',reed='#d7ad6b',oak='#6b3827',red='#a42819'
const {cos,sin,abs}=Math

function mule(b,n){
 const coat=n?'#a66136':'#5b4434',mane=n?'#39201e':'#282427',cloth=n?'#205c60':'#a53619',jaw=n?'#ce9461':'#d2b586'
 // Each section follows the backbone. The hip and the shoulder carry
 // the upper joints of the four legs, with the hocks set further aft.
 let back=[[-.926,1.326,.083,.126],[-.851,1.284,.184,.306],[-.663,1.221,.311,.448],[-.456,1.215,.364,.436],[-.166,1.175,.361,.426],[.133,1.216,.354,.422],[.368,1.268,.326,.389],[.527,1.321,.292,.417],[.666,1.35,.238,.346],[.821,1.476,.147,.169]]
 function contour(body,col,steps=12){
  relief(b,(u,v)=>{
   let [x,y,w,h]=body[Math.round(u*(body.length-1))]
   return [x,y+h*cos(v*TAU),w*sin(v*TAU)]
  },body.length-1,steps,col,0,(u,v)=>.865+.355*cos(v*TAU)+.068*sin(u*6.8))
 }
 contour(back,coat)
 contour([[.459,1.444,.232,.251],[.679,1.575,.222,.346],[.812,1.766,.194,.343],[.954,1.93,.168,.252],[1.094,2.048,.136,.164],[1.158,2.071,.113,.132]],coat,9)
 carved(b,[[.366,1.584,0,.092],[.719,2.013,0,.096],[.941,2.196,0,.054],[1.086,2.227,0,.034]],mane,.067,6,3)
 contour([[.939,2.073,.119,.128],[1.13,2.018,.176,.207],[1.267,1.921,.152,.179],[1.389,1.791,.121,.133],[1.487,1.712,.142,.112],[1.575,1.691,.08,.073]],u=>u>.79?jaw:coat,10)
 for(let k of [-1,1]){
  carved(b,[[1.091,2.15,k*.096,.061],[1.087,2.291,k*.152,.071],[1.16,2.477,k*.219,.009]],mane,.047,5,4)
  jewel(b,1.205,2.021,k*.153,.047,.045,.03,night,6,4)
  jewel(b,1.496,1.723,k*.101,.035,.023,.018,mane,6,4)
  chain(b,[[1.081,2.126,.155*k],[1.203,1.914,.172*k],[1.366,1.788,.146*k],[1.408,1.882,0]],cloth,.023)
  chain(b,[[1.371,1.785,k*.147],[1.18,1.502,k*.214],[.76,1.433,k*.256],[.193,1.785,k*.231]],wood,.014,3)
  for(let fore of [-1,1]){
   let front=fore===1,x=front?.487:-.638,z=k*(front?.204:.227)
   let foot=x+k*(front?.12:.143)+(front?.016:-.084)
   let knee=x+(front?.021:.119)+.041*k
   let hock=x+(front?-.022:-.134)+.108*k
   carved(b,[[x,1.287,z,front?.141:.173],[knee,.812,z,.101],[hock,.524,z,.074],[foot-.021,.173,z,.049],[foot,.082,z,.066]],coat,.11,6,3)
   b.pole(foot+.02,z,-.016,.126,.078,night,.068,7)
  }
  // Woven panniers are tapered so the lower load clears the legs.
  b.clad(skin.rail,-.071,1.117,k*.513,.811,.612,.472,reed,.94,1.138)
  b.prism(-.071,1.701,k*.513,.947,.078,.536,oak)
  for(let x of [-.331,.177]){
   chain(b,[[x,1.191,k*.727],[x,1.718,k*.797],[x,1.927,k*.174]],wood,.026)
   jewel(b,x,1.765,k*.536,.241,.154,.19,n?warm:reed,7,4)
  }
 }
 b.clad(skin.cloth,-.09,1.473,0,1.081,.251,.874,cloth)
 b.clad(skin.wood,-.12,1.677,0,.714,.238,.464,wood,1,.83)
 for(let k of [-1,1])beam(b,[-.424,1.926,k*.186],[.261,1.926,k*.186],.088,reed)
 carved(b,[[-.819,1.453,0,.052],[-.98,1.283,.05,.066],[-1.034,.859,.087,.086],[-1.083,.514,.159,.047],[-1.117,.37,.127,.01]],mane,.093,6,3)
}
export function muleBreath(m,clock){
 const prev=m.onBeforeCompile
 m.onBeforeCompile=(sh,r)=>{
  prev.call(m,sh,r)
  sh.uniforms.herd=clock
  sh.vertexShader='uniform float herd;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   float x=position.x,y=position.y;
   float phase=dot(instanceMatrix[3].xz,vec2(.539,.763))+herd*1.72;
   float nod=smoothstep(.57,1.04,x)*smoothstep(1.29,1.92,y);
   float stir=sin(phase*.543+sin(phase*1.84)*.133);
   transformed.z+=nod*.121*stir;
   vec2 anchor=vec2(.578,1.44);
   float a=-nod*(.146+.154*stir+.074*cos(phase*.61));
   transformed.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(transformed.xy-anchor)+anchor;
   float tail=1.-smoothstep(-1.04,-.868,x);
   transformed.z+=tail*(.318+.176*sin(phase))*(1.-smoothstep(.427,1.41,y))*cos(phase*1.837);
   transformed.y+=smoothstep(.57,1.58,y)*.013*cos(phase*2.);
  `)
 }
 m.customProgramCacheKey=()=>'shu_mules'
 return m
}

function shade(b){
 b.clad(skin.brick,0,-13.713,0,11.081,13.373,7.681,stone,.87,.947)
 b.clad(skin.wall,0,-.436,0,11.237,.492,7.912,'#b7a07e')
 for(let i=0;i<6;i++)b.clad(skin.brick,0,-6.257-i*.041,4.056+i*.416,5.774,6.218-i*.19,.552,stone)
 for(let k of [-1,1]){
  if(k<0)b.clad(skin.rail,0,.389,-3.004,9.32,.674,.114,wood)
  if(k<0)b.prism(0,.365,-2.806,9.274,.168,.834,warm)
  b.prism(k*4.813,.372,0,.623,.146,6.007,warm)
  for(let j=-1;j<=1;j++){
   let x=4.883*k,z=j*3.176
   b.pole(x,z,0,4.318,.238,wood,.152,7,skin.wood)
   b.pole(x,z,0,.402,.318,slate,.236,8)
   beam(b,[x,3.116,z],[x-k*.993,4.316,z],.163,oak,.149,6)
   b.prism(x,3.947,z,.217,.243,2.112,warm)
  }
  b.prism(k*4.883,4.237,0,.386,.367,9.361,wood)
  b.clad(skin.lintel,0,3.849,k*3.226,10.443,.497,.341,pine)
  b.prism(0,4.252,k*3.174,11.623,.374,.421,wood)
  b.lantern(k*4.182,3.137,3.261,'#ec6028',.951)
 }
 b.clad(skin.wood,0,3.101,3.452,5.321,1.511,.17,wood)
 b.prism(0,4.481,0,11.217,.26,7.917,slate)
 b.roof(0,4.643,0,13.478,9.674,2.427,slate,wood,false,.611)
 for(let k of [-1,1]){
  carved(b,[[k*3.37,7.166,0,.09],[k*4.326,7.266,0,.119],[k*4.819,7.73,0,.141],[k*4.717,8.17,0,.04]],slate,.12,6,3)
  b.prism(k*4.264,7.12,0,.241,.582,.262,brass)
 }
 b.clad(skin.wood,-.912,.713,.221,3.714,.19,1.436,warm)
 for(let k of [-1,1])b.prism(-.912+k*1.394,0,.221,.182,.83,1.311,wood)
 for(let j=0;j<5;j++)b.pole(-.44+j*.331,.531,.912,.34,.085,j===4?warm:'#a8cbb2',.143,7)
}
export function relayModels(make,id){
 if(id!==6&&id!==11)return
 for(let i=0;i<2;i++)make('packHorse'+i,b=>mule(b,i))
 if(id!==6)return
 make('relayHall',shade)
 make('relayRoad',b=>{
  b.clad(skin.brick,0,-9.778,0,13.788,9.671,4.966,stone,.89,.942)
  b.clad(skin.wall,0,-.18,0,13.373,.189,4.811,'#98856c')
  for(let k of [-1,1]){
   b.pole(k*6.236,-1.963,0,1.387,.117,oak,.105,7,skin.wood)
   b.pole(k*6.236,-1.963,1.281,.224,.168,stone,.116,7)
  }
  beam(b,[-6.33,1.11,-1.963],[6.33,1.11,-1.963],.097,wood,.096,6)
 })
}
export function restingPlace(o,s,x,f,word,m=1,tilt=0){
 let {at,t,pack,reserved,clear}=o,q=t.sample(s,x,0,{},f),k=Math.sign(x)
 if(!clear.rim(q,6.521*m))return
 q.y=t.sample(s,0,0,{},f).y+1.064
 let base=orient(q,tilt,k),yaw=-base.heading
 at('relayHall',base,yaw,m)
 reserved.push({...q,radius:6.988*m})
 const label=pack.asset(new T.PlaneGeometry(5.26,1.448),basic('#ffffff',{map:tablet(word)}))
 at(label,local(base,0,3.844*m,3.584*m),yaw,m)
 at('resident0',local(base,-2.447*m,.051*m,1.776*m),yaw+.37,m)
 at('resident4',local(base,.927*m,.051*m,-1.127*m),yaw-.871,m)
 at('balesShu',local(base,3.375*m,.075*m,.521*m),yaw+.44,.876*m)
}
export function train(o,s,x,f=0,m=1,d=1){
 let {at,t,reserved,clear}=o,q=t.sample(s,x,0,{},f),k=Math.sign(x)
 if(!clear.rim(q,3.737*m))return
 q.y=t.sample(s,0,0,{},f).y+.438
 let base=orient(q,0,k),yaw=-base.heading
 at('relayRoad',base,yaw,m)
 reserved.push({...q,radius:6.22*m})
 for(let j=0;j<3;j++){
  let p=local(base,(j-1)*3.61*m,.031,(j===1?.33:-.36)*m)
  at('packHorse'+((j+(s%2))%2===1?1:0),p,yaw+(d<0?PI:0)-.162*j,m*(j===1?.927:1.121))
 }
 at('resident1',local(base,d*5.639*m,.013,.658*m),yaw-.714*d,m)
 at('resident3',local(base,-1.693*m,.013,1.384*m),yaw+.836*d,m)
}
export function posts(o){
 restingPlace(o,1144,19.626,0,'护柏亭',1.144,.18)
 train(o,1197,15.616,0,1.112,-1)
 train(o,1353,-15.817,0,.986)
 restingPlace(o,1685,-19.363,0,'翠云驿',1.136,-.144)
 train(o,1735,-16.961,0,1.139)
 train(o,1777,12.874,2,1.031,-1)
 verge(o,1121,1222,1,0,[[1144,-.43,7.68],[1197,.423,8.16]])
 verge(o,1331,1372,-1,0,[[1353,.421,7.337]])
 verge(o,1658,1756,-1,0,[[1685,-.47,7.6],[1735,.42,8.26]])
 verge(o,1752,1803,1,2,[[1777,.422,7.22]])
}

function verge(o,a,b,k,f,aprons){
 const R=rng(36903+a),{t,at,terrain,reserved}=o
 piece(o,'oldPath'+a,B=>{
  function pt(s,extra,h){
   let p=t.sample(s,0,0,{},f),x=k*(edge(p,k)+extra)
   let y=p.y-.131+p.bank*x
   let slope=clamp(Math.min(s-a,b-s)/9)
   y-=3.397*(1-slope)
   for(let [u,dy,w] of aprons){
    let d=abs(s-u)*p.scale
    if(d>w+9.213)continue
    let pad=clamp((w+9.21-d)/9.21)
    y=mix(y,t.sample(u,0,0,{},f).y+dy-.091,pad)
   }
   return [p.x+p.right*x,y+h,p.z+p.sin*x]
  }
  let n=Math.ceil((b-a)/1.391)
  for(let i=0;i<n;i++){
   let u=mix(a,b,i/n),v=mix(a,b,(i+1)/n)
   for(let j=0;j<3;j++){
    let x=.614+j*1.557,d=x+1.557
    let col=j===0?'#91816b':j===1?'#89806b':'#756952'
    B.quad(pt(u,x,0),pt(v,x,0),pt(v,d,0),pt(u,d,0),col,.81+.254*R(),skin.wall)
    if(j!==1){
     let w=j===0?x:d
     B.quad(pt(u,w,0),pt(v,w,0),pt(v,w,-5.22),pt(u,w,-5.22),stone,.871,skin.brick)
    }
   }
   if(i%4===1){
    let [x,y,z]=pt(u,3.044,0)
    reserved.push({x,y,z,radius:1.574})
   }
   if(i%3===1){
    let [x,y,z]=pt(u,5.193,-4.363),p={x,y,z}
    if(reserved.some(q=>Math.hypot(q.x-x,q.z-z)<q.radius+1.34))continue
    let g=terrain.at(x,z),width=1.672+R()
    at('jianCliff4',{x,z,y:Math.min(g-2.74,y-1.241)},TAU*R(),width,Math.max(y+4.63-g+2.77,5.473),width)
    if(R()<.61)at('tree_bracken1',{x,z,y:y+4.278},R()*TAU,1.258)
   }
  }
 })
}
