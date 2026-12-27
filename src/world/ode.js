import * as T from 'three'
import {canvas,texture,basic,PI,TAU,geom} from '../util.js'
import {local} from '../portals.js'
import {smooth,rng,mix,mod} from '../data.js'
import {piece} from './fabrication.js'
import {stamp} from '../seals.js'
import {beam,chain} from './toolkit.js'

// Two columns on a broken bed of sandstone. Use an inset dark impression,
// a pale upper edge, and dry marks burned through to the surface beneath.
function calligraphy(columns){
 const R=rng(319335),w=952,h=1632,g=canvas(w,h)
 g.textBaseline='middle';g.textAlign='center'
 for(let row=0;row<2;row++){
  let line=columns[row],chars=Array.from(line)
  let size=row?272:311
  for(let j=0;j<chars.length;j++){
   let x=w*(row?.299:.69)+22*(R()-.473)+22*sin1(j)
   let y=(row?.151:.113)*h+j*size*.984
   g.save();g.translate(x,y);g.rotate(.116*(R()-.49)+.046*sin1(j+1))
   g.scale((row?1.21:1.09)*(.964+R()*.091),1)
   g.font=Math.round(size*(1.012+.113*R()))+'px Brush,serif'
   let char=chars[j]
   g.lineWidth=7.31;g.strokeStyle='#301e1d';g.strokeText(char,1,4)
   g.lineWidth=4.62;g.strokeStyle='#ac8150';g.strokeText(char,-2.4,-2.8)
   g.fillStyle='#402211';g.fillText(char,1.7,2.41)
   g.fillStyle='#edd5a1';g.fillText(char,0,0)
   g.restore()
  }
 }
 stamp(g,506,1441,119,'蜀')
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<11944;i++){
  g.globalAlpha=.132+.758*R()
  g.fillRect(R()*w,R()*h,R()**3*12+1.7,.6+R()*4)
 }
 for(let i=0;i<31;i++){
  g.globalAlpha=.56
  g.beginPath()
  let y=R()*h
  for(let j=0;j<12;j++)g.lineTo(j*97,y-.26*j*97+.47*R()*56)
  g.lineWidth=R()*2.7+.812;g.stroke()
 }
 return texture(g.canvas,false,8)
 function sin1(j){return Math.sin(j*5.3+.681)}
}
function washMaterial(columns,progress){
 let m=basic('#fff',{map:calligraphy(columns),side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1.1,polygonOffsetUnits:-2})
 m.forceSinglePass=true
 m.onBeforeCompile=sh=>{
  sh.uniforms.verse=progress
  sh.fragmentShader='uniform float verse;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 q=vMapUv;
   float i=step(.512,q.x);
   float within=fract(.067+(1.-q.y)*(i<.5?5.2:4.7));
   float mark=(1.-q.y)*.921+.067*(.5-fract(q.x*2.))+.061*within+.882*(1.-i);
   float grain=fract(sin(dot(floor(q*vec2(476.,816.)),vec2(62.316,24.766)))*4638.3);
   float head=verse-mark-grain*.046;
   float light=smoothstep(-.051,.056,head);
   float fleck=exp(-abs(6.6*head))*(.761+.394*grain);
   float dry=diffuseColor.r;
   vec3 burnt=mix(vec3(.043,.02,.014),vec3(.196,.114,.041),dry);
   diffuseColor.rgb=mix(burnt,diffuseColor.rgb*(.976+.236*grain),light)+vec3(1.314,.494,.124)*fleck*dry;
   diffuseColor.a*=.926;
  `)
 }
 m.customProgramCacheKey=()=>'jian_poem'
 return m
}
export function ode(o){
 const {t,at,terrain,ridge}=o,s=3556,k=-1,x=-28.413
 const p=t.sample(s,x),yaw=-p.heading+1.047
 const base={...p,y:t.sample(s).y+.381,heading:-yaw,right:Math.cos(yaw),sin:-Math.sin(yaw)}
 const R=rng(413231),H=33.728,W=20.416
 const point=(x,y,z)=>{
  let p=local(base,x,y,z)
  return [p.x,p.y,p.z]
 }
 let q=local(base,0,0,-14)
 let floor=Math.max(-7.3,terrain.at(q.x,q.z)-15.213)
 const f=(u,v)=>{
  let h=v*H,w=(u-.5)*W
  let r=.134*Math.cos(h*.95+u*.936)+.098*Math.sin(w*2.7+v*3.43)
  return point(w,h,-h*.096-.008*w*w+r)
 }
 let ni=20,nj=10
 const vs=[],uv=[],ix=[]
 piece(o,'odeWall',b=>{
  let previous
  for(let i=0;i<=ni;i++){
   let v=i/ni,row=[]
   for(let j=0;j<=nj;j++){
    let u=j/nj,n=vs.length/3
    let p=f(u,v),a=[p[0]+.077*Math.sin(yaw),p[1],p[2]+.077*Math.cos(yaw)]
    vs.push(...a);uv.push(u,v);row.push(p)
    if(i&&j){
     ix.push(n-nj-2,n-nj-1,n,n-nj-2,n,n-1)
     b.quad(previous[j-1],previous[j],p,row[j-1],i%5===1?'#6b4c35':'#937151',.74+.371*R())
    }
   }
   previous=row
  }
  const frame=[...Array.from({length:nj},(_,i)=>f(i/nj,0)),...Array.from({length:ni},(_,i)=>f(1,i/ni)),
    ...Array.from({length:nj},(_,i)=>f(1-i/nj,1)),...Array.from({length:ni},(_,i)=>f(0,1-i/ni))]
  let layer=frame
  let len=frame.length
  for(let n=0;n<4;n++){
   let rim=[]
   for(let j=0;j<len;j++){
    let [x,y,z]=frame[j]
    let d=(x-base.x)*base.right+(z-base.z)*base.sin
    let a=Math.sin(j*.336),height=y-base.y,low=height<.1,hi=height>H-.1
    let U=(R()-.5)*.74+.311*a
    let w=d*(1.073+.164*n)+1.92*U
    let h=height+U+(low?(n>0?floor-base.y:-2.6):0)+(hi?2.186+2.778*n+2.141*a:0)
    let r=[-.81,-3.118,-14.73,-23.16][n]-height*.096+U
    rim.push(point(w,h,r))
   }
   for(let j=0;j<len;j++){
    let h=(j+1)%len
    b.quad(layer[j],rim[j],rim[h],layer[h],n===3?'#a88c61':'#695546',.881+R()*.284)
   }
   layer=rim
  }
  let center=point(0,4.1,-26.11)
  for(let j=0;j<len;j++)b.quad(layer[j],center,center,layer[(j+1)%len],'#736048')
 },o.walls)
 const progress={value:2.214}
 const poem=o.pack.asset(geom(vs,ix,uv),washMaterial(['蜀道之难','难于上青天'],progress))
 if(__DEV__)poem.tag='odeBrush'
 poem.reach=221
 at(poem,{x:0,y:0,z:0})
 at('tree_cloudPine',local(base,-4.43,36,-13.39),yaw,2.03,1.77,1.991)
 at('tree_juniper',local(base,8.1,32.1,-16.37),yaw,.941,1.27,1.036)
 for(let [s0,x0,w,h,kind] of [[3506,-47,22,25,1],[3544,-77,34,78,2],[3576,-64,26,63,1],[3598,-35,14,43,0],[3612,-67,26,49,1]]){
  ridge.ridge(s0,x0,w,h,kind,0,2,1.751)
 }
 return r=>{
  let v=r?mod(r.me.s,t.L):s
  progress.value=2.267*smooth(v,s-174,s-53)
 }
}
