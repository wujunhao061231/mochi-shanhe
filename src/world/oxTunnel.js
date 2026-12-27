import * as T from 'three'
import {PI,TAU,basic,mesh,geom} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'
import {skin} from '../craft.js'
import {local} from '../portals.js'
import {beam,chain,carved,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'
import {wellOfLight} from './sunbeams.js'
import {scarpInk} from './shuStone.js'
const {sin,cos,abs,min,max,exp}=Math
const xyz=p=>[p.x,p.y,p.z],both=[-1,1]
const chambers=[[107.52,151.71,13.02,22.68],[161.11,202.24,16.61,31.74],[216.1,258.17,13.66,18.52]]
const flames=[115.63,134.44,172.06,190.87,228.49,247.3]
const bank=(p,d)=>p.width+2.579+.361*sin(.112*d)
const depth=(p,x,terrain)=>{
 const q=local(p,x,0,0)
 return min(-7.31,terrain.at(q.x,q.z)-p.y-5.37)
}

// The descending road passes through three separate teeth of rock.
// At the crown both halves share a seam, with the bedding rising on
// one side. No plane spans the two cracks between the teeth.
function galleries(o,at){
 const {t,terrain}=o,f=t.forks[5],R=rng(687581)
 const material=o.light.receive(scarpInk(basic('#fff',{map:o.walls.map,side:T.DoubleSide,vertexColors:true}),3))
 for(let [start,end,vault,height] of chambers){
  const steps=Math.ceil((end-start)/1.973),half=(end-start)*.5/f.scale
  t.shelters.push({s:f.s+(start+end)*.5/f.scale,front:half,back:half,route:6,h:vault-1.492})
  piece(o,'oxCave'+start,b=>{
   // Store daylight, cast and the reflected light of the braziers in
   // the vertices so the lamps on adjacent roads cannot light the rock.
   function layer(a,h,c,d,r,g,l){
    b.quad(a,h,c,d,'#fff')
    let k=b.c.length-12
    for(let j=0;j<4;j++){b.c[k++]=r;b.c[k++]=g;b.c[k++]=l}
   }
   for(let k of both){
    let prev
    for(let j=0;j<=steps;j++){
     let d=mix(start,end,j/steps),p=at(d)
     let across=sin(.183*d+2.358*k),v=cos(.425*d),weather=R()-.53
     let w=bank(p,d)+.286*across+.211*weather
     let apex=vault+sin(d*.133)*1.226+.517*v
     let run=sin(PI*j/steps),peak=apex+height*(.423+.713*run)+1.318*cos(d*.554)
     let shoulder=w+10.54+1.256*across+2.14*run+.92*v+.452*weather
     const pos=(x,h,z=0)=>xyz(local(p,k*x,h,z))
     const scratch=(x,y,s=1)=>pos(x+.243*s*(R()-.5),y+.186*s*weather+.259*across,.414*s*(R()-.5))
     const lip=(x,h)=>scratch(w+x,h+k*p.bank*w)
     let root=depth(p,k*w,terrain)
     let inner=[
      pos(w,root),lip(.123,-2.1),lip(.334,.84),lip(.45,1.176),lip(.27,1.427),lip(.486,3.285),
      lip(.09,3.82),lip(.466,4.17),lip(.296,6.244),lip(.752,6.417),lip(.541,7.51),
      scratch(.988*w,.53*apex+1.21),scratch(.826*w,.766*apex+.146*v),scratch(.713*w,.792*apex),
      scratch(.626*w,.903*apex+.271*weather),scratch(.391*w,.964*apex),scratch(.226*w,.959*apex),
      pos(0,apex)]
     let mid=peak+.763*across+1.97*weather
     let foot=depth(p,k*shoulder,terrain)
     let outer=[
      pos(shoulder,foot),scratch(shoulder,-3),scratch(shoulder+1.47,1.147),scratch(shoulder+.771,2.43),
      scratch(shoulder+1.14,6.37),scratch(shoulder,6.73),scratch(shoulder+.341,11.239),
      scratch(shoulder-.849,12.347),scratch(shoulder-.527,14.124),scratch(shoulder-1.394,.76*mid),
      scratch(shoulder-2.73,.814*mid),scratch(shoulder-2.185,.896*mid),scratch(shoulder-4.614,.975*mid),
      scratch(shoulder-7.051,.988*mid),scratch(shoulder-7.766,mid+1.43),scratch(.927*w,mid+.971),
      scratch(.438*w,peak+.512+1.736*v),pos(0,peak)]
     if(prev){
      let z=d-(end-start)/steps*.5
      let edge=min(z-start,end-z),sun=.843*(1-smooth(edge,-3.71,11.781))
      let flare=0
      for(let r of flames)flare+=exp(-((r-z)**2)/15.756)
      for(let i=1;i<inner.length;i++){
       let n=.84+.226*R(),heat=flare*exp(-((inner[i][1]-p.y-2.4)**2)/16)
       layer(inner[i-1],inner[i],prev.inner[i],prev.inner[i-1],.062,(.088+sun)*n,heat)
       layer(outer[i-1],outer[i],prev.outer[i],prev.outer[i-1],i>11?.936:.334,n*.863,.011)
      }
     }
     if(!j||j===steps){
      for(let i=1;i<inner.length;i++){
       let h=i>11?.466:.286
       layer(inner[i-1],outer[i-1],outer[i],inner[i],h,.731+.16*R(),0)
      }
     }
     prev={inner,outer}
    }
   }
  },material)
 }
 let wells=[]
 for(let d of [156.34,209.11]){
  let p=at(d)
  wells.push([p,-4.41,1.127,29.22,5.146,5.618,7.267,.254],[p,-.213,.983,23.74,2.63,3.867,5.18,2.62])
 }
 wellOfLight(o,wells,'#ffebbd',.133)
}

export function oxTunnel(o){
 const f=o.t.forks[5],at=d=>o.t.sample(f.s+d/f.scale,0,0,{},6)
 galleries(o,at)
 jaws(o,at(107.52))
 cressets(o,at)
}

const charcoal='#39372e',coal='#22221b',ochre='#67503c',sage='#534d39',chert='#86795d',bone='#a7926e'
const dark='#433420',metal='#70502c',green='#416055',leaf='#bf934d',filigree='#d5ae5e',ore='#a37542',jade='#537456'
// Corbelled entrance. Individual blocks advance at the head, resting
// on the shoulders. A pair of horns frames the sun on the keystone.
function jaws(o,p){
 let yaw=-p.heading
 o.at('niuJaws',p,yaw)
 for(let k of both){
  for(let [x,z,r,h,w,tree] of [[10.932,1.14,3.391,14,1,0],[13,3.87,4.399,11.45,1.006,1.165],[17,2.47,5.884,23.64,1.09,1.49],[22,-7.82,7.786,31.35,.833,1.061],[26,-15.48,8.62,18.433,.874,0],[29,-24.11,9.852,38.58,.981,1.086]]){
   let q=local(p,k*x,0,z-(k<0?3.917:0))
   o.buttress(q,r,q.y+h*(k<0?1.271:.874),h>18?1:2,yaw-.627*k,w,tree)
  }
 }
}

export function oxRelics(make,id){
 if(id!==6)return
 make('niuFire',b=>{
  // Folded bronze bowl carried on a stepped rock bracket.
  b.clad(skin.rock,0,.19,-1.086,1.072,1.668,1.812,charcoal,1,1.43)
  b.clad(skin.rock,0,1.744,-.743,1.458,.236,2.541,sage)
  b.clad(skin.rock,0,1.943,-.702,1.63,.152,2.729,ochre)
  b.clad(skin.lintel,0,2.04,-1.983,1.72,1.669,1.384,green)
  for(let [y,w,h,r,c] of [[2.112,.441,.114,.359,metal],[2.223,.26,.272,.193,dark],
   [2.446,.227,.103,.26,leaf],[2.523,.379,.282,.684,green],[2.761,.694,.114,.718,ore],
   [2.826,.713,.065,.74,leaf],[2.882,.701,.127,0,'#d55317']])b.pole(0,0,y,h,w,c,r,9)
  for(let k of both){
   chain(b,[[k*.541,2.681,0],[k*.871,2.772,0],[k*.982,3.207,0],[k*.626,3.136,0],[k*.596,2.835,0]],metal,.073,5)
   beam(b,[.471*k,1.164,-.943],[.471*k,1.866,.29],.126,dark)
  }
 })
 make('niuJaws',b=>{
  const R=rng(614638)
  for(let k of both){
   const block=(start,end,y,h,z,dep,c,s=1)=>b.clad(skin.rock,k*(start+end)/2,y,z,end-start,h,dep,c,s)
   block(5.824,8.975,-6.153,6.818,-.962,4.282,sage)
   for(let [i,y] of [.623,1.285,1.921,2.602,3.272,3.956,4.63,5.271,5.938,6.572].entries()){
    let w=i>7?5.699:5.944
    block(w,9.177,y,.653,-1.413,4.612+.188*R(),i%2===0?chert:sage,.813+.23*R())
    block(w+.173,w+.56,y,.654,1.071,.273,i%2===0?bone:chert)
    block(w+.572,w+2.882,y,.661,1.06,.164,charcoal)
   }
   block(5.54,9.343,.781,.451,-.77,4.527,chert)
   block(5.491,9.526,6.31,.193,-.77,4.475,bone)
   for(let j=0;j<6;j++){
    let x=5.732-.611*j
    block(x,9.2-j*.337,6.587+j*.734,.742,-.61,4.539,j%2?chert:sage)
    block(x-.163,9.353-j*.339,6.572+j*.734,.165,-.47,4.661,j%2?bone:chert)
   }
   for(let [x,y,z,w,h,c] of [[7.576,1.293,1.319,2.347,4.72,green],[7.576,1.707,1.492,2.097,3.874,charcoal],[7.576,2.127,1.726,1.448,3.06,ore],[7.576,2.42,1.812,1.189,2.527,coal]]){
    b.clad(skin.rock,k*x,y,z,w,h,.29,c)
   }
   let cx=k*7.576
   for(let v of [-1,1]){
    chain(b,[[cx-.51,3.66,1.986],[cx-.51,3.66+v*1.116,1.986],[cx+.51,3.66+v*1.116,1.986],[cx+.51,3.66+v*.264,1.986],[cx-.06,3.66+v*.264,1.986],[cx-.06,3.66+v*.619,1.986],[cx+.164,3.66+v*.619,1.986]],leaf,.087,4)
   }
  }
  for(let j=0;j<5;j++){
   let w=3.121+j*.486,y=10.933+j*.561
   b.clad(skin.rock,0,y,-.437,w*2,.572,4.547,j%2?sage:chert)
   b.clad(skin.rock,0,y,1.633,w*2+.693,.127,.714,bone)
  }
  b.clad(skin.rock,0,11.61,1.78,8.738,1.491,.698,green)
  b.clad(skin.rock,0,11.755,2.065,8.533,1.261,.24,dark)
  for(let k of both){
   const horn=[[.79,11.69,.391],[1.93,11.97,.357],[2.627,12.539,.327],[2.768,13.34,.261],[3.092,13.811,.154],[4.873,14.177,.016]]
   carved(b,horn.map(([x,y,r])=>[k*x,y,2.49,r]),leaf,.26,8)
   carved(b,horn.map(([x,y,r])=>[k*x,y+.557*r,2.49+.836*r,r*.136]),filigree,.141,4)
  }
  jewel(b,0,12.359,2.19,1.234,1.224,.29,metal,14,6)
  jewel(b,0,12.36,2.3,1.072,1.072,.288,leaf,17,9)
  jewel(b,0,12.36,2.37,.862,.862,.247,dark,17,9)
  jewel(b,0,12.36,2.481,.631,.631,.298,filigree,17,9)
 })
}

// Small tongues of fire, each with its own time offset. Their projection
// faces either direction, including when looking back out of a turn.
function cressets(o,at){
 const vs=[],uv=[],ix=[],phase=[],R=rng(6842)
 for(let d of flames)for(let k of both){
  let p=at(d),x=k*(p.width+1.514)
  let q=local(p,x,x*p.bank,0)
  o.at('niuFire',q,-p.heading-k*PI*.5)
  let a=vs.length/3,seed=R()*30
  for(let v=0;v<2;v++)for(let u=0;u<2;u++){
   vs.push(q.x,q.y+2.935,q.z)
   uv.push(2*u-1,2*v-1)
   phase.push(seed)
  }
  ix.push(a,a+1,a+2,a+2,a+1,a+3)
 }
 let g=geom(vs,ix,uv)
 g.setAttribute('offset',new T.Float32BufferAttribute(phase,1))
 let mat=basic('#fff',{transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 mat.onBeforeCompile=s=>{
  s.uniforms.gust=o.clock
  s.vertexShader='attribute float offset;varying vec2 seat;varying float phi;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   phi=offset;seat=uv;
   mvPosition.xy+=uv*2.37+vec2(0.,.63);
   gl_Position=projectionMatrix*mvPosition;
  `)
  s.fragmentShader='varying vec2 seat;varying float phi;uniform float gust;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   float t=gust*6.+phi;
   float x=seat.x,y=seat.y+.267;
   float wave=sin(13.*y-t)+.47*cos(21.*y+t*1.48);
   float width=.232+(wave*.029+.012*sin(t*2.81));
   float wobble=.057*y*sin(6.7*y-t*.71)+.013*wave;
   float a=abs(x+wobble+y*y*.224);
   float high=.726+.081*sin(t*.633)+.067*wave;
   float side=1.-smoothstep(.47,1.,a/width+.91*y/high);
   float flame=side*smoothstep(-.043,.037,y);
   float light=(1.-smoothstep(.081,.198,a+y*.253))*smoothstep(-.038,.029,y);
   float haze=max(0.,1.-length(seat*vec2(1.,1.07)));
   float fleck=fract(y*2.1-t*.23+phi);
   float ember=(1.-smoothstep(.004,.015,length(vec2(x-.078*sin(61.*y+1.27*t+phi),fleck-.719))))*smoothstep(.37,.54,y)*(1.-smoothstep(.719,.982,y));
   outgoingLight=vec3(1.,.293,.045)*(haze*haze*haze*(.49+.062*sin(t))+flame*1.314+ember);
   outgoingLight+=vec3(1.,.859,.38)*light;
   diffuseColor.a=smoothstep(1.4,4.,1./gl_FragCoord.w)*(1.-smoothstep(97.,163.,1./gl_FragCoord.w));
   #include <opaque_fragment>
  `)
 }
 mat.customProgramCacheKey=()=>'niuFire'
 mesh(o.scene,g,mat).renderOrder=2
}
