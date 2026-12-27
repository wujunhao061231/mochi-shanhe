// 竹里抄堤。四类成丛细竹由节、侧枝、立叶组成，枝与叶尖用同一个风场。
// 向路心俯身的高竹在九米以上跨过栏杆；低竹和茶树只长在外侧斜坡上。
import {rng,mix,smooth,clamp} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,jewel,relief} from '../world/toolkit.js'
import {beside} from './yards.js'
import {passages} from './passage.js'
import {grass,petal,dart} from './uprise.js'
import {tuft} from './revet.js'
import {grain,cane,pair,ochre,tea,pebble,reed,jade,rice,red} from './cobble.js'
const {sin,cos,abs,min,max,hypot,sqrt,floor,ceil}=Math
const bole=30,blade=31
const shades=[
 ['#193b30','#275039','#426943','#748643','#a2ae5b'],
 ['#193c3a','#214c3b','#407358','#65905e','#89a956'],
 ['#203b26','#35502f','#5c703d','#7c9649','#a5ad55'],
 ['#132f30','#144138','#2a6451','#4b7743','#8c944f']
]
export function leaf(b,p,a,r,w,angle,fall,c,light,fine=false){
 let [x,y,z]=p
 const u=cos(a),v=sin(a),h=sin(angle),e=cos(angle)
 const at=(f,j)=>[x+r*(u*f-v*w*e*j),y+r*(.317*f-f*f*fall+w*h*j),z+r*(v*f+u*w*e*j)]
 if(fine){
  b.quad(at(0,0),at(.31,.903),at(.716,.561),at(.617,-.102),c,.819*light,blade,[.5,0,1,.347,.776,.716,.462,.6])
  b.quad(at(0,0),at(.617,-.102),at(.716,.561),at(.427,-1),c,light,blade,[.5,0,.462,.61,.766,.746,0,.425])
  b.quad(at(.427,-1),at(.716,.561),at(1,0),at(.816,-.376),c,1.143*light,blade,[0,.425,.77,.716,.5,1,.311,.804])
 }else b.quad(at(0,0),at(.371,1),at(1,0),at(.501,-.944),c,light,blade,[.5,0,1,.371,.5,1,0,.501])
}
function twig(b,R,base,a,r,hue,vigour,fine=false){
 const u=cos(a),v=sin(a)
 const [x,y,z]=base
 const h0=.51+.447*R(),bend=.367+.257*R()
 const p=f=>[x+u*r*f,y+r*f*(h0-bend*f),z+v*r*f]
 const wood=hue[1]
 chain(b,[base,p(.517),[...p(1),.008]],wood,.023,3,bole)
 for(let j=0;j<8;j++){
  const side=(j%2)*2-1
  let theta=a+side*(.116+1.082*R())
  let reach=(.343+.514*R())*r
  let at=p(.284+.087*j)
  let tint=hue[min(4,1+floor((.3*vigour+.7*R())*4))]
  const lift=.813+R()*.31
  leaf(b,at,theta,reach,.138+R()*.047,side*(.332+.637*R()),.289+R()*.627,tint,lift,fine&&j<2)
  if(!b.detail&&j%2===0){
   const save=b.detail
   b.detail=true
   for(let l of [-1,1]){
    const c=hue[min(4,1+floor(R()*4))]
    leaf(b,at,theta+.478*l,reach*(.72+.492*R()),.086+R()*.052,side*.791,.546+.319*R(),c,lift,j===0)
   }
   b.detail=save
  }
 }
}
function stand(b,id){
 const R=rng(4812+id*751),color=shades[id],arch=id===1
 const n=arch?4:id===2?5:4
 for(let j=0;j<n;j++){
  const a=j*TAU/n+.534*R(),x=1.376*cos(a),z=sin(a)*1.12
  const rise=arch?15.1+2.51*R():id===2?6.84+2.217*R():9.136+5.889*R()
  let sway=arch?8.842+3.476*R():-.261+R()*1.447
  const tilt=(R()-.5)*3.731
  const p=t=>[x*(1+t*.317)+t*t*tilt+t*.18,rise*(t-(arch?.32:0)*max(0,t-.57)**2),z*(1+t*.391)+sway*max(0,t)**(arch?3:2)]
  const width=(.082+.041*R())*(arch?1.377:1)
  let count=arch?12:9
  for(let m=-3;m<count;m++){
   const u=m/count,v=u+1/count
   const r=width*(1-.667*u*u)
   let h0=p(u),h1=p(v)
   beam(b,h0,h1,r,color[2],r*.972,5,bole)
   if(m<1)continue
   b.detail=true
   beam(b,p(u-.002),p(u+.0041),r*1.161,color[0],r*1.178,6,bole)
   beam(b,p(u+.0041),p(u+.0067),r*1.181,color[4],r*1.161,6,bole)
   b.detail=false
   const thin=arch?4:2
   if(m>=thin||m===1&&j===1){
    const theta=m*2.399+a
    const sz=(arch?1.761:id===2?1.091:1.541)*(.681+.594*R())
    twig(b,R,h0,theta,sz,color,v)
    if(m%3===1)twig(b,R,h0,theta-2.841,sz*.813,color,v,true)
    b.detail=true
    if(m%2===0)twig(b,R,h0,theta+1.545,sz*.673,color,v)
    b.detail=false
   }
  }
  // 曲节尽头再垂两枝，不让拱顶留下齐刷刷的一排折线。
  const cap=p(1)
  twig(b,R,cap,PI*.337+a,.937,color,1)
  if(arch){
   let l=1.121+R()*2.071,v=R()*.917,off=(R()-.5)*1.163
   const tip=u=>[cap[0]+u*l*off,cap[1]+l*u*(.52-u*v),cap[2]+u*l]
   chain(b,[cap,tip(.6),[...tip(1),.014]],color[2],.033,4,bole)
   for(let k=0;k<6;k++){
    const side=k%2===0?1:-1
    const u=.241+.143*k
    let s=.43+R()*.496
    leaf(b,tip(u),PI*.497+side*.91,s,.131,side*.857,.766,color[k%3+1],.964)
   }
  }
  // 远景保留同一根竹子的弯曲轨迹。三角截面和宽枝替代多道细节。
  if(!b.farLedges)b.farLedges=[]
  const start=b.ix.length
  let last=p(-.267)
  for(let t of [.152,.412,.621,.823,1]){
   const h=p(t)
   beam(b,last,h,width*(1-.46*t*t),color[1],width*(1-.617*t*t),3,bole)
   last=h
  }
  for(let i=0;i<12;i++){
   let t=.326+.0597*i,angle=a+i*2.397,length=(arch?2.83:id===2?1.547:2.194)*(.713+.281*sin(i*1.211))
   const c=color[1+(i+j)%3]
   const base=p(t)
   leaf(b,base,angle,length,.234,i%2?1.13:-.87,.136,c,.884)
   if(i>4)leaf(b,base,angle+1.217,length*.917,.164,.546,.368,c,1.027)
  }
  b.farLedges.push(...b.ix.splice(start))
 }
}
export function culmKit(make){
 for(let j=0;j<4;j++)make('mj_cane'+j,b=>stand(b,j))
}
export function groveLine(o,F,R,d,k,id,dist,scale=1,angle=0){
 const yawPart=angle+(R()-.5)*.171
 const s=F?F.s(d):d,lane=F?F.lane:0
 const p=o.pos(s,k,dist,0,lane),h=o.depth(p)
 const yaw=p.theta+yawPart
 const [low,high]=o.sampleLot(p,yaw,3.292*scale,2.536*scale)
 const above=id===1
 if(h<.12||abs(p.y-h)>(above?3.571:13.41)||high-low>(above?3.251:5.53)||!o.free(p,1.492*scale))return
 const use=id===2?5.191:above?5.627:6.823
 if(!o.clear.rim(p,use*scale+.721))return
 if(above&&p.y>low+4.133)return
 p.y=min(h-.142*scale,low+.671*scale)
 o.at('mj_cane'+id,p,yaw,scale,scale*(.971+.183*R()),scale)
 o.free(p,1.23*scale,true)
 for(let i=0;i<(above?3:1);i++){
  let q=beside(p,yaw,(R()-.5)*6.821,0,.51+R()*3.438)
  const height=o.depth(q)
  let v=.477+.541*R()
  if(height<.01||!o.clear.rim(q,2.271*v+1))continue
  q.y=height-.117
  o.at(R()<.43?'mj_tuft1':'mj_ripple',q,TAU*R(),v,v*(1+R()*.744),v)
 }
 return p
}
export function bambooGlen(o){
 o.model.mj_tuft0.reach=o.model.mj_tuft1.reach=o.model.mj_tuft2.reach=77
 o.model.mj_ripple.reach=89
 const F=passages(o,8),W=passages(o,1),R=rng(57428)
 for(let e of ['mj_cane0','mj_cane1','mj_cane2','mj_cane3']){
  o.model[e].reach=o.model[e+'_distant'].reach=e==='mj_cane1'?214:166
  o.model[e+'_sprigs'].reach=39
 }
 for(let d=23;d<F.len-17;d+=3.331+R()*2.954){
  for(let k of pair){
   const tunnel=d>=67&&d<133||d>=197&&d<241
   if(k>0&&d>251&&d<318)continue
   let size=.871+.174*R()
   const id=tunnel?1:R()<.321?3:0
   if(!tunnel&&R()<.223)continue
   groveLine(o,F,R,d,k,id,(id===1?7.17:9.313)+R()*1.461,size)
   if(R()<.584){
    const dd=d+(R()-.5)*5.611
    groveLine(o,F,R,dd,k,2,4.962+R()*.477,.536+.231*R(),.561*R())
   }
   if(R()<.633)groveLine(o,F,R,d+R()*3,k,R()<.53?0:3,15.113+9.771*R(),1.146+.192*R(),R()*TAU)
  }
 }
 for(let k of pair){
  for(let d=42;d<266;d+=6.833+R()*7.226){
   if(k===1&&abs(d-148)<17||k===-1&&(abs(d-75)<16||abs(d-226)<19))continue
   groveLine(o,W,R,d,k,R()<.476?2:3,8.669+4.738*R(),.84+.279*R())
  }
 }
 for(let [a,z,k,m] of [[348,565,1,1],[870,977,-1,.8],[1578,1724,1,1],[2775,2925,-1,1],[3304,3427,-1,.914],[5623,5811,1,1],
  [6666,6887,1,1.129],[7386,7532,1,1],[9877,10048,1,1],[10329,10490,-1,1],[11234,11318,1,1],[11361,11531,-1,1],[11609,11857,-1,1.1],[11931,12124,1,1.174]]){
  for(let s=a;s<z;s+=4.939+R()*9.876){
   for(let q=0;q<1+R()*2.31;q++){
    const kind=q===0?2:R()<.561?3:0
    let scale=m*(.743+.412*R())
    let d=kind===2?7.481*scale+R()*4.141:10.363*scale+R()*12.363
    groveLine(o,null,R,s+8.32*(R()-.5),k,kind,d,scale,R()*.417)
   }
  }
 }
}
