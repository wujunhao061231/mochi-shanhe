import {rng,clamp} from '../data.js'
import {TAU} from '../util.js'
import {spear} from './saplings.js'
import {beam} from './toolkit.js'
const {cos,sin}=Math

// A layered pine pad. The outer ring is thinner, with deep bites between
// its lobes. Dye radius follows the lobe, including the closed underside.
export function cloudPad(b,R,[x,y,z],r,h,a,C,rank=0,amount=0){
 let near=b.detail,n=amount?13:9
 const side=[],rim=[],end=[],k=clamp(rank+1,1,3)
 const anchor=(t,u,v)=>[x+cos(t)*r*u,y+v*h,z+sin(t)*r*u*.859]
 const centre=anchor(a,.146,.877),bot=[x,y-.32*h,z]
 for(let j=0;j<n;j++){
  const t=a+(j+R()*.211)*TAU/n
  let w=.831+.359*R()-.228*(j%2)
  let lift=.032+R()*.397
  const v=anchor(t,w,lift)
  let top=anchor(t+.046,w*(.641+.084*R()),.62+.241*R())
  side.push(v);rim.push(top)
  end.push([t,w,lift])
 }
 const start=b.v.length/3
 for(let j=0;j<n;j++){
  let i=(j+1)%n,s=.784+.266*R()
  let index=clamp(k+(j%3&&R()<.731?1:0),1,4)
  b.quad(rim[j],rim[i],centre,centre,C[index],s+.18,46,[.646,.66,.717,.672,0,.96,0,.96])
  b.quad(side[j],side[i],rim[i],rim[j],C[index],s,46,[1,.164,1,.21,.717,.684,.646,.66])
  b.quad(bot,side[i],side[j],bot,C[k],s*.921,46,[0,0,1,.21,1,.164,0,0])
 }
 if(!near){
  // Tops, outer vertices and trunk share the exact same coordinate buffer
  // at both distances and in the sun pass.
  b.padRings??=[]
  b.padRings.push([start,n])
 }
 for(let j=0;j<n;j++){
  let [t,w,v]=end[j],k0=clamp(k+(j%3===1?0:1),1,4)
  if(near||j%2===1)b.detail=true
  const from=anchor(t,w*.56,v*.751)
  if(j%3===0)beam(b,[x,y,z],from,r*.021,C[1],r*.009,3)
  for(let i=0;i<(near?1:4);i++){
   if(i>1)b.detail=true
   const a=t-.722+.52*i+R()*.217
   let u=from[0]+r*.184*cos(a),l=from[2]+r*.133*sin(a)
   let m=from[1]+h*.18,reach=(.218+.297*R())*r
   let col=C[clamp(k0+(i===2?1:i===3?-1:0),1,4)]
   spear(b,u,m,l,a,reach,(R()*.713+.051)*h,i===0?.097:.164,col,.859+.246*R(),42)
  }
  b.detail=near
 }
 b.detail=near
}

// Low, divided crowns of bankside camphor and umbrella pine. Secondary
// leaders split before the leaves start and bend towards the sunlight.
export function riverCrown(b,type){
 const R=rng(712736+type*812)
 const C=type===4?['#463828','#1d3d36','#34624b','#608449','#98a74f']:['#4a3427','#163b35','#2a5145','#387656','#628746']
 const size=type===4?.93:.826
 b.farTree=true
 let trunk=[[0,-.266,0,.061],[.021,.063,.032,.043],[-.053,.211,.063,.038],[-.061,.29,.031,.034],
    [.038,.498,.044,.024],[.066,.616,.067,.022],[.046,.711,.039,.014],[-.057,.852,.036,.009],[-.126,.911,-.058,.005]]
 const stick=(p,q,n=4)=>beam(b,p,q,p[3],C[0],q[3],n,45)
 for(let i=1;i<trunk.length;i++)stick(trunk[i-1],trunk[i],6)
 for(let j=0;j<10;j++){
  let idx=2+Math.floor(j*.621),a=j*2.397+type*.137
  let v=trunk[idx],w=.37+R()*.136-.024*j
  let node=(u,g,t,r)=>[v[0]+w*cos(a+g)*u,v[1]+t,v[2]+w*sin(a+g)*u,r]
  let elbow=node(.383,-.031,.117,.014),reach=node(.754,.057,.172+.071*R(),.007),end=node(.923,.148,.279+.049*R(),.004)
  stick([...v.slice(0,3),.018],elbow);stick(elbow,reach);stick(reach,end,3)
  let r=size*(.141+R()*.075)
  cloudPad(b,R,end,r,r*(type===4?.656:.447),a,C,j%2)
  for(let k of [-1,1]){
   let tip=node(.667+.241*R(),k*.479,.15+.137*R(),.004)
   stick(elbow,tip,3)
   cloudPad(b,R,tip,r*.617,r*.356,a+k*1.31,C,j%3===1?1:0)
  }
 }
 cloudPad(b,R,trunk.at(-1),.187,.108,.52,C,1)
}
