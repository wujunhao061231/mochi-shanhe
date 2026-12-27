import * as T from 'three'
import {limb} from './cambium.js'
import {clamp,mix,rng,smooth} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {cloudPad} from './needlework.js'
import {spear} from './saplings.js'
import {chain,beam} from './toolkit.js'
const {min,max,abs,cos,sin,sqrt}=Math
const under='#284747',ridge='#597677',edge='#9caa94'
const lichen=['#173329','#21412e','#485e26','#678038','#9ea657']

// Coordinates describe a weathered face from root to tip. Every split
// follows the real slope. Small flecks of exposed stone are deliberately
// kept in the same family as the broad strokes.
function outcrop(b,R,x,y,z,w,h,d,angle,lean,fall,detail){
 const n=detail?25:15,layers=detail?13:8
 const seed=TAU*R(),c=cos(angle),s=sin(angle),rows=[]
 const orders=Array.from({length:n},(_,j)=>.418*R()+.691*sin(j*2.67+seed)+.4*cos(j*.851))
 for(let j=0;j<=layers;j++){
  let t=j/layers,v=j===0?-.853:1-(1-(j-1)/(layers-1))**1.413
  let row=[]
  for(let i=0;i<n;i++){
   let a=TAU*i/n,f=orders[i],u=cos(a),r=sin(a)
   let k=.961-.343*t*t-.351*smooth(t,.693,1)
   let fi=.104*sin(3*a+.374*v+seed)+.088*sin(6*a-.812*v+seed)+.061*f
   let y0=v+(.116*u+.171*r+f*.054)*sin(t*PI)+.041*R()
   let rad=k*(.93+fi+.051*cos(2.163*j+a)+.026*R())
   let dx=(u*rad+lean*(y0-.417))*w,dz=(r*rad+.085*sin(v*2.379))*d
   const p=[x+dx*c+dz*s,y+h*(y0+.417*fall*u*sin(t*PI*.9)),z+dz*c-dx*s]
   row.push(p)
  }
  if(j>0){
   const last=rows.at(-1)
   for(let i=0;i<n;i++){
    const q=(i+1)%n
    let light=.921+.146*orders[i]+.083*sin(i*TAU/n+.417)+.057*R()
    b.quad(last[i],last[q],row[q],row[i],j===1?under:j<layers-1?ridge:edge,light,35,[i/n,(j-1)/layers,(i+1)/n,(j-1)/layers,(i+1)/n,t,i/n,t])
   }
  }
  rows.push(row)
 }
 const top=[x+lean*w*c*.578,y+h*1.014,z-lean*w*s*.578]
 for(let j=0;j<n;j++)b.quad(rows.at(-1)[j],rows.at(-1)[(j+1)%n],top,top,edge,1,35,[.2,.99,.25,.99,.22,1,.22,1])
}
export function bankRock(make,id){
 if(id!==0)return
 for(let k=0;k<4;k++)make('qSlab'+k,b=>{
  const R=rng(3452+k*113),u=k%2===0?1:-1
  outcrop(b,R,0,-.117,0,.796,.656+.083*k,.773,.413*u,.39*u,.216*u,false)
  outcrop(b,R,.437*u,-.089,.437,.462,.457,.362,-.41*u,-.22,.271,false)
 })
 for(let k=0;k<5;k++)make('qStone'+k,b=>{
  const R=rng(735781+72*k),u=k%2?-1:1
  outcrop(b,R,0,-.098,0,.848,.931,.537,.163*u,.314*u,.41*u,true)
  outcrop(b,R,-.43*u,-.176,.219,.481,.643,.471,-.353,.276*u,.217,true)
  outcrop(b,R,.529*u,-.163,.084,.412,.418,.343,.441,-.283,-.29,false)
  for(let j=0;j<3;j++){
   let angle=j*2.21+.43*k
   outcrop(b,R,.626*cos(angle),-.069,.437*sin(angle),.267,.239+R()*.162,.252,angle,.233,.211,false)
  }
 })
}
// Historic pine: low drooping boughs, rising shoots, a thick hollow
// trunk and clusters of long needles. Its silhouette is kept open below
// the lowest bough, so the curve and the approaching road remain visible.
const leaf=['#322b21','#132d29','#245145','#447b5c','#9d9f65']
export function windPine(make,id){
 if(id!==0)return
 make('arborGuest',b=>{
  let R=rng(736642)
  const axis=[
   [.533,-1.36,.231,.797],[.047,.229,.26,.533],[-.227,1.31,.143,.459],
   [-.947,2.06,-.21,.414],[-1.141,2.679,-.31,.376],[-1.911,3.311,-.142,.361],
   [-2.331,4.56,.251,.314],[-3.144,4.718,.285,.286],[-3.271,5.14,.12,.213],
   [-2.944,6.29,.274,.172],[-3.191,7.133,.483,.144],[-3.716,7.562,.891,.113],
   [-3.698,8.096,1.164,.057],[-4.3,8.32,1.07,.022]
  ]
  limb(b,axis,16,5,true)
  for(let i=0;i<9;i++){
   let k=TAU*i/9
   let step=(r,h,dx,width)=>[cos(k+dx)*r,h,sin(k+dx)*r,width]
   chain(b,[[-.07,.926,.217,.281],step(.518,.566,.182,.223),step(1.262,-.047,-.169,.151),step(1.67,-.319,-.085,.08),step(1.891,-1.02,.163,.036)],leaf[0],.096,5)
  }
  for(let j=0;j<5;j++){
   let a=j*1.336
   let line=axis.slice(1,10).map(([x,y,z,w],i)=>[x+.98*w*cos(a+i*.079),y,z+.982*w*sin(a+i*.079),.012+.053*R()])
   chain(b,line,j%3?'#544333':'#282419',.037,4)
  }
  function brush(point,r,heading,rank){
   const [x,y,z]=point
   for(let j=0;j<7;j++){
    let a=j*2.392+heading,rad=j===0?0:r*(.39+.369*R())
    let q=[x+cos(a)*rad,y+.441*r*(R()-.41),z+sin(a)*rad*.807]
    let u=r*(j===0?.903:.367+.281*R())
    cloudPad(b,R,q,u,.436*u,a,leaf,rank,1,false)
    if(j>0)chain(b,[[x,y-.082,z,.051],[mix(q[0],x,.283),mix(q[1],y,.296)-.112,mix(q[2],z,.364),.034],[...q,.019]],leaf[1],.03,3)
    b.detail=true
    for(let i=0;i<9;i++){
     let a0=a+i*.634,x0=q[0]+.521*u*cos(a0),z0=q[2]+.52*u*sin(a0),rise=.191+.266*R()
     const start=[x0,q[1]+.12*u,z0]
     if(i%2===0){
      const v0=u*(.177+.196*R()),x1=x0+cos(a0)*u*.211,y1=q[1]+u*(.114+.286*R()),z1=z0+sin(a0)*u*.229
      cloudPad(b,R,[x1,y1,z1],v0,v0*(.472+.217*R()),a0,leaf,i%4===0?rank:1,0)
     }
     for(let v=0;v<4;v++)spear(b,...start,a0+v*.71-.94,u*(.327+.416*R()),u*rise*(.714+.511*R()),.142,leaf[clamp(v%3+rank+1,1,4)],.921+R()*.22)
    }
    b.detail=false
   }
  }
  const reach=[
   [4,2.16,3.647,.788,1.786],[5,-4.881,2.311,-.974,1.293],
   [6,-5.601,4.277,1.516,1.876],[6,-2.461,4.847,-3.218,1.612],
   [7,-7.562,5.576,-1.479,1.979],[8,-1.277,5.937,2.776,1.641],
   [9,1.211,6.74,-.977,1.388],[10,-5.773,6.793,1.221,1.326],
   [11,-2.64,7.972,-.893,1.386]
  ]
  for(let [i,x,y,z,r] of reach){
   const pivot=axis[i],point=(u,h,d,w)=>[mix(pivot[0],x,u)+d,mix(pivot[1],y,u)+h,mix(pivot[2],z,u),w]
   const fork=point(.36,-.32,-.11,.119)
   limb(b,[point(0,0,0,.174),fork,point(.588,-.43,.13,.091),point(.846,-.18,-.064,.056),[x,y,z,.021]],8,3)
   let n1=point(.617,-.46,.081,.062)
   let n2=point(.79,.037,.073,.039);n2[2]-=.863
   let n3=point(.873,.28,.271,.025);n3[2]-=1.386
   limb(b,[n1,n2,n3],5,2)
   let small=[n2[0]+.218,n2[1]+.197,n2[2]-.335,.014]
   chain(b,[n2,small,[small[0]+.32,small[1]+.271,small[2]-.084,.004]],leaf[0],.021,3)
   if(i%2===0)brush(n3,r*.257,.762*i,1)
   const v=point(.84,.278,.327,.026);v[2]+=1.171
   limb(b,[fork,point(.638,.024,.32,.072),v],6,3)
   brush([x,y,z],.726*r,i*1.463,0)
   brush(v,.441*r,i*2.384,1)
  }
  brush(axis.at(-1),1.634,.53,1)
 })
}

// In the first left sweep the eye looks across six bends of the bank.
// Leave a deliberate interval of open ground between the tilted slate
// and the one pine above it.
export const valley=(s,x)=>x<0&&s>=1158&&s<=1283
export function leftTurn({t,at,terrain,clear}){
 const set=(name,s,d,w,h,z,angle,lift)=>{
  let p=t.sample(s,-d)
  if(!clear.rim(p,w*1.24))return
  p.y=terrain.at(p.x,p.z)+lift
  at(name,p,-p.heading+angle,w,h,z)
 }
 set('qStone1',1188.1,20.795,4.616,4.561,5.772,-1.187,-.724)
 set('qStone4',1195.16,19.816,3.729,2.56,3.421,-1.186,-.214)
 set('qStone3',1182.74,20.147,2.11,1.441,2.71,-.736,-.314)
 set('qStone1',1222.3,26.9,6.841,7.231,6.117,-.416,-.558)
 set('qStone2',1219.744,21.52,4.596,3.384,5.315,-.181,-.309)
 set('arborGuest',1190.066,20.161,1.221,1.214,1.293,.232,1.731)
 set('arborFern2',1182.5,16.7,1.624,1.918,1.36,.27,-.216)
 set('arborFern0',1195.8,16.9,1.897,1.642,1.772,-.213,-.087)
 set('arborFern1',1208.41,16.3,2.187,1.391,1.526,.839,-.091)
 set('arborFern1',1206.6,16.621,1.434,1.264,1.43,-.511,-.21)
}
export function inkStone(paper){
 let m=basic('#ffffff',{map:paper,vertexColors:true,side:T.DoubleSide})
 m.onBeforeCompile=sh=>{
  sh.vertexShader='attribute vec3 tileCode;varying vec2 place;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   place=tileCode.xy;
  `)
  sh.fragmentShader='varying vec2 place;\n'+sh.fragmentShader.replace('#include <map_fragment>','').replace('#include <color_fragment>',`
   vec3 p=siteXYZ,n=normalize(cross(dFdx(p),dFdy(p)));
   vec3 eye=normalize(cameraPosition-p);
   vec2 uv=vec2(p.x-.681*p.z-.522*p.y,.588*p.y+.133*p.z);
   float wash=texture2D(map,p.xz*.127+.05*p.y).r;
   float pat=texture2D(map,vec2(uv.x*.106,uv.y*.068)+wash*.017).r;
   float grain=texture2D(map,vec2(uv.x*.234,uv.y*.163)+pat*.017).r;
   float fleck=texture2D(map,vec2(p.x-p.z*.176,p.y+.273*p.z)*1.273).r;
   vec3 cliff=mix(vec3(.029,.063,.069),vec3(.216,.321,.312),smoothstep(.027,.864,pat*.481+grain*.331+wash*.244));
   vec3 sand=mix(vec3(.167,.116,.061),vec3(.721,.613,.369),clamp(.79*pat+.34*grain,0.,1.));
   float warm=smoothstep(.607,.969,pat+.124*wash+.106*n.x);
   float top=smoothstep(.41,.873,n.y+.124*grain);
   vec3 ink=vec3(.012,.034,.033);
   vec3 col=mix(cliff,sand,.624*warm);
   col=mix(col,mix(vec3(.063,.129,.071),vec3(.273,.367,.128),wash),top*smoothstep(.15,.72,grain+.214*pat));
   float dry=texture2D(map,vec2(.736*uv.x,.214*uv.y)+.034*pat).r;
   float seam=smoothstep(.093,.211,dry*.76+.31*grain);
   col=mix(ink,col,.561+.439*seam);
   col*=.791+.197*dry+.261*fleck+.139*wash;
   col+=vec3(.236,.212,.137)*max(0.,fleck-.516)*warm;
   float depthAtRim=smoothstep(.034,.362,abs(dot(eye,n)));
   col=mix(ink,col,.173+.827*depthAtRim);
   diffuseColor.rgb=col*(.94+.61*vColor);
  `)
 }
 m.customProgramCacheKey=()=>'bankRock'
 return m
}
