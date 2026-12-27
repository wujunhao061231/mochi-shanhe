import * as T from 'three'
import {mod,clamp,smooth,mix} from '../data.js'
import {PI,TAU,basic} from '../util.js'
import {pathStart,pathEnd,paceLength} from '../guest.js'
import {foil} from './goldFoil.js'
import {filament} from './lanternStreet.js'
import {fabric} from './windSleeves.js'
import {stagParts} from './kingStag.js'

const {abs,sin,cos,min,max,atan2}=Math
// The only road mark is a row of small lotus rosettes between wheel
// paths. A paired gilded hoofprint and two forked strokes per pace.
function centreSeam(o){
 const pos=[],col=[],index=[],bloom=[]
 const tone=['#9d4729','#d77a32','#ffca56','#ffefae','#205c59'].map(c=>new T.Color(c))
 const p={}
 function point(s,x,j,g=1,offset=0){
  o.t.sample(s,x,.095+offset,p)
  pos.push(p.x,p.y,p.z)
  const a=tone[j]
  col.push(a.r*g,a.g*g,a.b*g)
  bloom.push(s,x)
 }
 function cut(s0,x0,ring,fill,offset){
  let i=pos.length/3
  point(s0,x0,fill,1.091,offset)
  for(let k=0;k<ring.length;k++){
   let [s,x,c,w]=ring[k]
   point(s+s0,x+x0,c,w,offset)
   if(k)index.push(i,i+k,i+k+1)
  }
  index.push(i,i+ring.length,i+1)
 }
 for(let s=pathStart-10;s<pathEnd;s+=11.31){
  for(let j=0;j<8;j++){
   let a=TAU*j/8,k=j%2
   let petal=[]
   for(let i=0;i<14;i++){
    let u=i/14,b=u*TAU
    let d=(.103+.741*(1-cos(b)))*(k?.79:1)
    let f=sin(b)*.306
    petal.push([(cos(a)*d-sin(a)*f)*1.127,sin(a)*d+cos(a)*f,k?1:0])
   }
   cut(s+.721*cos(a),.725*sin(a),petal.map(([y,x,c])=>[y-.721*cos(a),x-.725*sin(a),c]),k?2:3,0)
  }
  for(let k of [-1,1]){
   for(let j=0;j<2;j++){
    let path=[]
    for(let i=0;i<16;i++){
     let t=TAU*i/16
     path.push([cos(t)*.428,k*(.136*sin(t)*(1-.36*cos(t))-.044*cos(t)),4])
    }
    cut(s+3.597+j*3.986,.19*k+.382*(1-2*j),path,3,.011)
   }
   for(let j=0;j<30;j++){
    let v=pos.length/3,t=j/30
    for(let u of [t,(j+1)/30]){
     let w=k*(1.212-.716*sin(TAU*u)+.128*sin(2*TAU*u))
     const begin=s+u*11.31+1.533
     point(begin,w,1,.643,.002)
     point(begin,w+.073*k,3,1,.002)
    }
    index.push(v,v+1,v+2,v+3,v+1,v+2)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(col,3))
 g.setAttribute('mural',new T.Float32BufferAttribute(bloom,2));g.setIndex(index)
 const phase={value:new T.Vector4()}
 const material=basic('#fff',{side:T.DoubleSide,vertexColors:true,transparent:true,depthWrite:false,forceSinglePass:true,polygonOffset:true,polygonOffsetFactor:-1})
 material.onBeforeCompile=sh=>{
  sh.uniforms.moment=phase
  sh.vertexShader='attribute vec2 mural; varying vec2 blossom;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    blossom=mural;
  `)
  sh.fragmentShader='uniform vec4 moment; varying vec2 blossom;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float d=blossom.x-moment.x;
    float mask=smoothstep(-12.,-3.,d)*(1.-smoothstep(59.,127.,d));
    float steppe=.5+.5*cos(.316*blossom.x-4.721*moment.y);
    float q=moment.z*(1.-smoothstep(.0,31.,abs(d-4.)));
    float v=1.-smoothstep(1.,3.,abs(d-2.));
    vec3 glaze=mix(vec3(1.,.57,.127),vec3(.123,1.,.91),q);
    diffuseColor.rgb+=glaze*(.21*steppe+q*.441+.193*v);
    diffuseColor.a=mask*(.723+.192*steppe)*(1.-moment.w);
  `)
 }
 material.customProgramCacheKey=()=>'gildedHoof'
 let mesh=new T.Mesh(g,material);mesh.renderOrder=2;mesh.visible=false
 o.scene.add(mesh)
 return (s,t,v,fade)=>{
  mesh.visible=s>4084&&s<4482
  phase.value.set(s,t,v,fade)
 }
}
// An apparition from the lateral wall. Its position in the lane is
// tied to distance, while the bound, ears and cloth use an independent
// clock. It can never be hit, nor can it steer or restrain a car.
export function livingMural(o){
 if(o.t.id!==2)return
 const t=o.t
 const foilage=foil(o,608,['#fff8b1','#f59b3b','#ee6037','#37cab6','#fff6e4'])
 const glow=filament(o,67),seam=centreSeam(o)
 const root=new T.Object3D(),v=new T.Vector3()
 const limbs=stagParts(o,t.sample(4282,-19,7),root.matrix)
 const loom=fabric(o),veils=[
  loom.cut(29,.087,'#128878','#e9ad47',6),loom.cut(31,.063,'#be3322','#feb139',7)
 ]
 loom.build()
 const at=(x,y,z)=>v.set(x,y,z).applyMatrix4(root.matrix)
 let shown=false
 let q={},p={},shelf={}
 return (r,view,prefs)=>{
  if(!r)return
  const a=r.me,s=mod(a.s,t.L),time=r.t,lap=Math.floor(a.s/t.L)
  let run=a.guest?.lap===lap?a.guest:null
  let born=run&&run.kept?time-run.award:8
  let gleam=clamp((run?.progress||0)/paceLength)
  let fail=run?.failed?1:0
  seam(s,time,gleam,fail*.727)
  let on=s>4123&&s<4556&&!a.route
  if(on!==shown){
   limbs.show(on)
   if(!on){loom.refresh(false);foilage.flush();glow.end()}
   shown=on
  }
  if(!on)return
  let emerging=smooth(s,4184,4283),rise=smooth(s,4403,4522)
  let spring=sin(PI*emerging),peak=sin(rise*PI)
  let bend=1-smooth(s,4278,4317)
  let move=2.841*sin(.027*(s-4258)-1.119)
  
  let advance=smooth(s,4241,4310)
  let d=4282+smooth(s,4192,4238)*min(52,s-4192)*.118+Math.max(0,s-4238)*.56+max(0,s-4285)*.451+rise*32
  // The glide never gets close enough to cut the bonnet.
  d=max(s+16.27,d-6.1*advance)
  let flier=sin((s-4204)*.0231),scale=1.894+.148*flier
  const fade=smooth(s,4132,4198)*(1-smooth(s,4507,4556))
  let u=mod((s-4220)/38.611+time*.215,1),phase=u*TAU+.811
  let beat=.5-.5*cos(phase)
  let step=beat**1.79
  let leap=max(spring,peak)
  let x=mix(-19.052,-.61,emerging)+3.489*spring+advance*move+rise*16
  let y=mix(6.451,4.616,emerging)+spring*2.171+rise*18.731+.791*step+.316*sin(.214*time)+.371*advance
  if(s<4283)y-=.71*spring
  let b=t.sample(d,x,y,p)
  scale*=max(.0001,fade)
  let look=atan2(.577*spring+.628*bend+.627*rise+.12*advance*cos((s-4258)*.027-1.119),.84)
  let yaw=-b.heading-look-.616*bend-.347*sin(.041*(s-4271))*advance
  let roll=.062*sin(phase)*advance-.124*peak
  let tilt=-.153*spring+.273*rise+.146*sin(phase-.144)
  root.position.set(b.x,b.y,b.z);root.rotation.set(tilt,yaw,roll,'YXZ')
  root.scale.setScalar(scale);root.updateMatrix()
  let returnLook=.53*spring-.595*advance+.363*sin((s-4248)*.047)+.182*cos(.63*time)
  limbs.draw(phase,leap,returnLook,time,run?.side||-1)
  const low=prefs?.quality===0
  const foot=(f,k,extra=0)=>{
   let span=f*(k<0?5.734:6.371)
   let a=span*1.839-time*6.873+1.523*k
   let w=.77*sin(f*PI)+.146
   let x=k*(.184+.489*sin(f*PI)+f*.548)+f*(.491*sin(a*.694)+.227*sin(a*1.613))+extra
   return at(x,.534+span*.078+w*.34*sin(a)+.461*f*sin(a*.513),-.902+span)
  }
  for(let [j,band] of veils.entries()){
   let k=j?1:-1
   for(let i=0;i<=band.count;i++){
    let u=i/band.count
    band.section(i,foot(u,k),scale*(.411+.967*sin(u*PI)),.916+u*.819+.87*sin(.462*time+u*11.211))
   }
  }
  loom.refresh(fade>.051)
  if(fade>.052){
   for(let k of [-1,1]){
    for(let j=0;j<(low?1:3);j++){
     glow.brush(u=>foot(u,k,(j-1)*.063),b.right,b.sin,j===2?1:2,.082*scale,fade*(.686-.133*j),time+k,.764)
    }
   }
   // An arc of mineral light follows the antlers into the air.
   for(let j=0;j<3;j++){
    let span=j===0?1.24:j===1?1.129:1.033
    let phase=time*.831+j*2.094
    glow.brush(u=>{
     let a=u*2.17+phase,x=.777*span*sin(a),h=1.649+span*.769*cos(a)
     return at(x,h,-.912+.932*sin(a))
    },b.right,b.sin,2,.049,fade*.521,time,.217)
   }
   for(let j=0;j<(low?58:122);j++){
    const v=mod(time*.721+j*.69371,1),h=sin(PI*v),seed=j*67.271
    let z=v*(7.812+sin(seed))
    let a=seed+2.6*v,x=(.33+h*1.329)*sin(a)
    let y=.843-z*.391+h*cos(seed*1.343)
    let w=(.024+.014*cos(a))*h*fade
    foilage.leaf(b,x,y,z,w,w*(1.86+1.4*sin(seed)),.921+a,a+time*3.91,j%5,.92*h)
   }
  }
  // Hoofbeats light the empty centre in front of both camera heights.
  const from=max(pathStart-4,Math.floor((s-2)/8.317)*8.317)
  for(let seed=from;seed<min(s+87,pathEnd);seed+=8.317){
   const base=t.sample(seed,0,.163,shelf),age=time*1.536+seed*1.281
   for(let i=0;i<(low?4:8);i++){
    let turn=i*.781+age,w=.045+.03*cos(turn*1.927)
    let h=.324+.261*sin(age+turn)
    foilage.leaf(base,.893*cos(turn),h,.612*sin(turn),w,w*2.3,turn,turn*2,i%3===0?3:0,(1-fail*.82)*.724)
   }
  }
  let cabin=r.p.camera>1
  const car=t.sample(s,a.x,a.h,q)
  if(gleam>0&&!run.kept&&!fail){
   for(let k of [-1,1]){
    glow.brush(u=>t.sample(s+u*14-(cabin?-6:0),a.x+k*1.031*(1+u),.139+.207*sin(PI*u),shelf),
     car.right,car.sin,k===1?1:2,.091,gleam*.757,time,.267)
   }
  }
  if(born<1.426){
   let z=born/1.426,peak=sin(z*PI)**.784
   for(let k of [-1,1]){
    let m=cabin?4.981:0
    for(let j=0;j<9;j++){
     glow.brush(u=>{
      let f=clamp(1.24*z-.638*u),b=f*TAU-.917+j*.293
      let x=k*((cabin?1.843:1.161)+.122*j+1.313*sin(PI*f)+.628*sin(b))
      let y=.364+.121*j+1.221*sin(PI*f)-.623*cos(b*1.348)
      let dz=4.894*f-3.648+.26*j-m
      return v.set(car.x+x*car.right-dz*car.sin,car.y+y,car.z+x*car.sin+dz*car.right)
     },car.right,car.sin,[2,2,1,0,1,1,2,0,2][j],.086,peak*(cabin?.44:.526),j+z*2,.653)
    }
    for(let i=0;i<(low?58:124);i++){
     let j=i*1.137,f=clamp(z*1.842-.317-.267*sin(j))
     let w=(.033+.022*cos(j*4.19))*sin(f*PI)
     let x=k*(1.719+sin(j*3.341)+f*2.41)
     let y=.134+f*(2.81+sin(j*11.374))+.477*sin(f*3.81+j)+.381
     foilage.leaf(car,x,y,2.563*cos(j)-m-.657,w,w*2.096,j+f*4.17,2.348*j+4.82*f,[0,0,1,3,3,4,1,2][i%8],.962*peak)
    }
   }
  }
  glow.end();foilage.flush()
 }
}
