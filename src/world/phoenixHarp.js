// 凤首箜篌。以凤喙、额珠、弓形曲颈和腹部音箱为轮廓，双侧都做彩绘和嵌线。
// 这里只借用壁画中弓形琴的造型。在关隘两侧放大成两座乐台。
import * as T from 'three'
import {TAU,PI,basic} from '../util.js'
import {mix,mod,smooth,clamp} from '../data.js'
import {mineralMaterial} from './azurite.js'
import {buildPart,articulate,joints} from './movingPart.js'
import {chain,relief,beam,carved,ovalArc,jewel} from './toolkit.js'
import {windBell} from './starGate.js'
import {foil} from './goldFoil.js'
const {cos,sin,max,min,abs,exp}=Math
const dye='#ba3c1e',plum='#722629',red='#eb5f2b',dark='#59262a',wine='#993931',jade='#118e80',blue='#245661',sea='#92ddbe',deep='#0c4046',black='#28232a'
const sand='#f5b94a',brass='#98612d',gilt='#ffd471',ivory='#fff4be',ochre='#cb7434',sides=[-1,1]
const n=22
// 曲颈末梢连向凤冠，弦轴沿弓背依次排开。
function crown(f,z=0,delta=0){
 const a=f*1.801
 return [-8.18+10.013*(1-cos(a))+1.84*f+cos(a)*delta,1.318+14.084*sin(a)+.32*f-sin(a)*delta,z]
}
const key=f=>crown(.116+.843*f)
const nut=f=>[f*13.203-5.693,.757+1.006*f**2,0]
function bead(b,x,y,z,r,c){
 for(let k of sides){
  jewel(b,x,y,z*k,r,r,.162*r,brass,12,6)
  jewel(b,x,y,z*k+.11*r*k,.808*r,.808*r,.167*r,gilt,12,6)
  jewel(b,x,y,z*k+.216*r*k,.593*r,.593*r,.262*r,c,11,6)
  jewel(b,x+.11*r,y+.191*r,z*k+.44*r*k,.16*r,.16*r,.071*r,ivory,7,4)
 }
}
function body(b){
 const arch=Array.from({length:33},(_,i)=>[...crown(i/32),.847-.329*i/32])
 carved(b,arch,dark,.69,12,2)
 for(let k of sides){
  const skin=(u,v)=>{
   let [x,y,z]=crown(u,k*(.841-u*.303), (v-.5)*1.271)
   return [x,y,z+.146*k*sin(PI*v)]
  }
  relief(b,skin,44,6,(u,v)=>v<.182||v>.871?ochre:u>.307?blue:wine)
  for(let j of sides){
   chain(b,arch.map((p,i)=>skin(i/32,.5+j*.467)),gilt,.089,6)
   chain(b,arch.map((p,i)=>skin(i/32,.5+j*.286)),j<0?jade:sand,.054,5)
  }
 }
 for(let j=0;j<n;j++){
  const f=j/(n-1),[x,y]=key(f),[u,v]=nut(f)
  const r=1.243-.348*f
  beam(b,[x,y,-r],[x,y,r],.141,brass,.138,7)
  bead(b,x,y,r,.237,j%3?jade:dye)
  beam(b,[u,v-.674,-.31],[u,v+.014,.04],.106,dark)
  jewel(b,u,v,0,.119,.13,.173,gilt,6,4)
 }
 // 琴腹用一条连续的流线，朱漆外沿的音孔和忍冬纹保留夸张卷梢。
 const boat=[[-8.33,1.701,0,.746],[-8.1,.261,0,1.055],[-6.661,-.682,0,1.304],[-3.713,-.935,0,1.46],[.42,-.71,0,1.531],[4.221,-.38,0,1.47],[7.226,.356,0,1.131],[8.58,1.09,0,.741],[8.922,2.481,0,.359],[8.334,3.18,0,.233],[7.627,2.989,0,.017]]
 carved(b,boat,plum,1,17,4)
 carved(b,[[-7.862,1.371,0,.29],[-6.287,.545,0,.327],[.07,.718,0,.264],[4.367,1.101,0,.31],[7.611,1.652,0,.27],[8.701,2.1,0,.17]],gilt,.293,9)
 for(let k of sides){
  for(let h of [-1,0,1]){
   let a=boat.map(([x,y,z,r],i)=>[x,y+r*h*.43,k*(.873-.057*abs(h))*r+.117*k,.147*r])
   carved(b,a,h===0?jade:gilt,.151,7,3)
  }
  const holes=[-5.733,-3.935,-1.845,.245,2.32,4.202,6.188]
  for(let x of holes){
   const z=1.559-.0086*x*x,y=-.844+.0121*x*x+.047*x
   jewel(b,x,y,z*k,.437,.383,.109,deep,10,6)
   ovalArc(b,x,y,(z+.091)*k,.42,.361,gilt,.053,0,TAU,13)
   for(let i=0;i<5;i++){
    const a=i*1.2566,p=X=>[x+cos(a)*X,y+sin(a)*X,(z+.13)*k]
    beam(b,p(.059),p(.317),.067,i%2?ivory:sea,.024,5)
   }
  }
 }
 for(let i=0;i<3;i++)windBell(b,-6.746+i*6.326,-3.61+.17*(i-1)**2,.131,1.948,i===1?red:jade)
 phoenix(b)
}
function phoenix(b){
 carved(b,[[2.94,15.524,0,.58],[3.819,15.493,0,.811],[4.351,16.209,0,1.019],[4.973,17.128,0,1.421],[6.024,17.257,0,1.192],[6.68,16.919,0,.683]],dye,.96,13,4)
 // 上下喙的曲线在尖端分开，眼眶从金线里挑出。
 carved(b,[[6.316,17.357,0,.568],[7.32,17.041,0,.427],[8.77,16.524,0,.186],[9.163,16.055,0,.067],[9.12,15.743,0,.01]],gilt,.333,10,3)
 carved(b,[[6.241,16.656,0,.428],[7.032,16.582,0,.256],[8.279,16.255,0,.04]],ochre,.21,9)
 for(let k of sides){
  const side=(v,color,s)=>carved(b,v.map(([x,y,z,r])=>[x,y,k*z,r]),color,s,6,3)
  side([[2.743,15.69,.672,.027],[4.087,16.038,.893,.24],[5.247,16.656,1.281,.36],[6.716,16.63,.591,.027]],ivory,.193)
  side([[2.916,17.443,.544,.023],[4.48,17.217,1.265,.16],[5.41,17.763,1.171,.103],[6.52,17.61,.977,.041]],brass,.136)
  side([[3.773,16.283,1.026,.01],[4.283,16.249,1.112,.122],[5.247,16.807,1.421,.103],[6.299,16.834,1.084,.014]],deep,.132)
 }
 bead(b,5.793,17.302,1.203,.436,black)
 jewel(b,4.73,18.849,0,.341,.34,.344,gilt)
 for(let j=0;j<4;j++){
  let a=4.1-j*2.495,high=20.93-j*.528
  carved(b,[[5.102,18.119,0,.272],[4.496-.899*j,18.941,.094,.371],[a,high,.078,.186],[a-1.406,high-.147,.01,.019]],j%2?red:gilt,.212,7)
  bead(b,a,high,.179,.316,j%2?jade:dye)
 }
}

// 彩翎在振弦时从弓背后展出。两列羽片一长一短，铜骨和羽芯各走一条曲线。
function plume(b){
 for(let j=0;j<6;j++){
  const l=8.144-j*.536,g=.248*j
  const sweep=(v,u)=>{
   const h=sin(PI*v)**.753,w=(u-.5)*h*(1.089+.081*j)
   let x=l*v,y=-.863*sin(v*PI*1.627)+w
   return [-x*cos(g)-y*sin(g),x*sin(g)-y*cos(g),.426*h*cos(u*PI)+.31*j]
  }
  relief(b,sweep,18,6,(u,v)=>v<.194||v>.931?gilt:j%2?jade:plum)
  chain(b,Array.from({length:18},(_,i)=>sweep(i/17,.48)),ivory,.063,4)
  const [x,y,z]=sweep(.782,.5)
  jewel(b,x,y,z,.368,.411,.245,brass)
  jewel(b,x,y,z+.097,.261,.337,.204,j%2?red:sea)
 }
}
// 飞跃对岸从正面可见，莲心贴着主梁，两侧彩翎从路缘以外向上托起。
// 由琴弦振动展开，估算最高、最低两种姿态均不能触及甲板的可驾驶部分。
function rosette(b){
 for(const [y,h,w,c] of [[-2.415,.717,12.87,deep],[-1.896,.22,13.417,gilt],[-1.638,.637,12.752,wine],[-1.114,.351,13.196,jade],[-.874,.169,13.372,gilt],[-.752,.478,12.967,dark],[-.34,.211,12.54,gilt]])
  b.prism(0,y,0,w,h,3.131,c)
 for(let k of sides){
  beam(b,[0,-7.486,1.809],[k*6.21,-1.342,1.276],.718,blue,.571,7)
  beam(b,[0,-7.74,2.559],[k*6.639,-1.448,1.6],.148,gilt,.121,6)
  for(let j=0;j<7;j++){
   let x=k*(1.38+.742*j)
   jewel(b,x,-1.38,1.586,.184,.133,.116,j%2?jade:sand)
   jewel(b,x,-.548,1.587,.312,.077,.067,j%2?ivory:gilt)
  }
  windBell(b,k*5.416,-3.839,.87,1.74,jade)
 }
 const cy=-4.422
 for(const [r,z,c] of [[2.87,2.506,deep],[2.69,2.617,sand],[2.452,2.804,plum],[2.283,2.934,blue]]){
  beam(b,[0,cy,1.486],[0,cy,z],r,c,r,36)
 }
 for(let j=0;j<12;j++){
  const a=j*TAU/12
  relief(b,(u,v)=>{
   const f=cos(TAU*v)*sin(PI*u)**.76*.412
   const l=.288+u*1.975
   return [l*cos(a)+f*sin(a),cy+l*sin(a)-f*cos(a),3.088+.221*sin(TAU*v)*sin(PI*u)]
  },7,6,(u,v)=>v>.68?gilt:j%2?jade:dye)
  beam(b,[.432*cos(a),cy+.432*sin(a),3.114],[2.122*cos(a),cy+2.122*sin(a),3.121],.071,gilt,.021,5)
 }
 jewel(b,0,cy,3.195,.719,.719,.352,gilt,15,8)
 jewel(b,0,cy,3.399,.463,.464,.23,red,12,6)
}
function wing(b){
 // 受风的长翎以同一根为轴，只有翎尖靠外。留细金线在逆光处强调轮廓。
 for(let j=0;j<7;j++){
  const x0=6.229+.4*j,y0=6.816-j*1.4,rise=6.134-j*.384
  const point=(u,v)=>{
   const f=sin(PI*u),k=(v-.5)*f**.723*(1.372+.051*j)
   const x=x0*u+1.063*sin(PI*u)+k*(.374+.318*u)
   const y=y0*u-rise*f*.39-k
   return [x,y,.197*j+.141*cos(u*PI)+sin(PI*v)*.364*f]
  }
  relief(b,point,21,6,(u,v)=>v<.247||v>.976?gilt:j%2?red:blue)
  chain(b,Array.from({length:19},(_,h)=>point(h/18,.515)),j%2?ivory:sea,.076,5)
  const p=point(.746,.43)
  jewel(b,...p,.363,.287,.113,gilt,8,6)
  jewel(b,p[0],p[1],p[2]+.081,.241,.19,.086,j%2?jade:plum)
 }
 bead(b,.966,-.136,1.421,.491,gilt)
}
function pinions(o,cast){
 const w=o.t.spans.find(g=>g.route===1),q=o.t.sample(w.e+1.639,0,0,{},1)
 const plinth=cast('Front',rosette),piece=cast('Wing',wing)
 o.at(plinth,q,-q.heading)
 const arms=sides.map(k=>{
  const p=o.t.sample(w.e+2.189,6.197*k,-.931,{},1)
  const flap=articulate(o,piece,p)
  const scale=[k,1,1]
  const rise=(amount,time)=>flap(p,-p.heading+.058*k,scale,k*(.02*sin(time*2.8+k*.414)-.102+amount*.296))
  // 包围盒与第一帧一致，建场时左侧彩翎即向外摆放。
  rise(0,0)
  return rise
 })
 return (age,time)=>{for(const open of arms)open(age<2?sin(PI*smooth(age,0,1.714))**.393:0,time)}
}
function pedestal(b){
 // 沿着风化石台拾级抬升。琴槛分两层，上面只在两端承托琴腹。
 for(const [y,w,h,c] of [[-.24,3.734,.473,deep],[.122,4.441,.156,gilt],[.287,5.127,.531,wine],[.632,5.419,.163,gilt],[1,6.727,.561,blue],[1.398,7.026,.186,sand]]){
  b.prism(0,y-4.927,0,2*w,h,w*.77,c)
 }
 for(let k of sides){
  for(let j of sides){
   beam(b,[k*3.241,-4.422,j*.83],[k*8.15,-3.597,j*.701],.207,red,.34,7)
   jewel(b,k*8.031,-3.61,j*.723,.249,.327,.248,gilt)
  }
  b.prism(k*3.92,-3.724,0,2.01,2.296+.327*k,2.271,dark,1,1.367)
  b.prism(k*3.92,-3.421,0,2.914,.411,2.821,wine)
  b.prism(k*3.92,-3.127,0,2.572,.259,2.746,gilt)
  for(let z of sides)beam(b,[k*2.204,-3.921,z*1.459],[k*5.624,-1.196+.211*k,z*1.293],.152,jade,.197,7)
  b.prism(k*3.92,-2.783+.141*k,0,2.646,1.112,2.687,blue)
  b.prism(k*3.92,-2.213+.141*k,0,2.75,.176,2.752,gilt)
  ovalArc(b,k*3.92,-2.319+.141*k,1.379,.438,.428,ochre,.081)
 }
}
function pillars(b){
 // 高度单位化，最下一段埋到沙面之下。
 b.pole(0,0,-1,1,2.37,wine,1.688,10)
 b.pole(0,0,-.971,.172,2.613,deep,2.392,10)
 for(let k of [0,.25,.7,.951]){
  b.pole(0,0,-1+k,.044,2.725-.347*k,blue,2.664-.316*k,10)
  b.pole(0,0,-.982+k,.009,2.81-.344*k,gilt,2.81-.344*k,10)
 }
 for(let j=0;j<10;j++){
  const a=TAU*j*.1
  b.pole(cos(a)*1.734,sin(a)*1.734,-.91,.894,.22,ochre,.138,7)
 }
}
function harp(o,hand,s,x,h,sz,az,shape,arm,rise,stand){
 const p=o.t.sample(s,x,0,{},1),yaw=-p.heading+az
 p.y+=h-p.bank*x
 let foot=o.terrain.at(p.x,p.z)
 const k=-hand
 const local=new T.Object3D(),pt=new T.Vector3()
 local.position.copy(p)
 local.rotation.y=yaw
 local.scale.set(sz*k,sz,sz);local.updateMatrix()
 const cast=(x,y,z)=>pt.set(x,y,z).applyMatrix4(local.matrix)
 // 琴的正面朝向驶近的车。镜像的局部法线由双面矿物材质处理。
 o.at(shape,p,yaw,k*sz,sz,sz)
 o.at(stand,p,yaw,sz,sz,sz)
 const y=p.y-5.135*sz
 o.at(rise,{x:p.x,y,z:p.z},yaw,sz,max(2.924,y-foot+5.107),sz)
 const move=articulate(o,arm,p)
 const knot=joints(4.152,17.837,-.376)
 const ends=[]
 for(let j=0;j<n;j++){
  const f=j/(n-1)
  const a=cast(...nut(f)).clone(),b=cast(...key(f)).clone()
  ends.push({a,b,f})
 }
 move(knot,0,1,-.116,0,local.matrix)
 return {ends,hand,move:angle=>move(knot,0,1,angle,0,local.matrix),right:cos(yaw),sin:-sin(yaw),s,x}
}
function cords(o,groups){
 // 同一批次绘制所有独立振动的琴弦。每根弦沿长度有首尾不动的两阶谐波。
 const segments=20,index=[],size=(segments+1)*4*n*groups.length
 const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(3*size),3).setUsage(T.DynamicDrawUsage)
 const tint=new T.BufferAttribute(new Float32Array(3*size),3).setUsage(T.DynamicDrawUsage)
 for(let j=0;j<n*groups.length;j++)for(let i=0;i<segments;i++){
  const k=4*(j*(segments+1)+i)
  for(let m=0;m<4;m++){
   let a=k+m,b=k+(m+1)%4
   index.push(a,b,a+4,a+4,b,b+4)
  }
 }
 g.setAttribute('position',p);g.setAttribute('color',tint);g.setIndex(index)
 const z=new T.Mesh(g,basic('#fff',{vertexColors:true,side:T.DoubleSide}))
 o.scene.add(z);z.frustumCulled=false;z.visible=false
 const particles=foil(o,221,['#ffc949','#fffac9','#f95633','#41bdab'])
 const tmp={x:0,y:0,z:0,right:0,sin:0}
 return (visible,time,stroke,side,answer,fx)=>{
  if(!visible){z.visible=false;particles.flush();return}
  z.visible=true
  let base=0
  for(let [j,v] of groups.entries()){
   const age=stroke-(side===v.hand?.092:0)
   const excite=u=>u>=0&&u<1.71?sin(1.86*u)*exp(-1.214*u):0
   const beat=max(excite(age),excite(answer)*.83)
   v.move(-.116+.044*sin(time*2.53+j)+beat*.845)
   tmp.right=v.right;tmp.sin=v.sin
   for(let [i,{a,b,f}] of v.ends.entries()){
    const t=age-(side<0?1-f:f)*.291
    const d=answer-(1-f)*.217
    const u=d>=0&&d<1.352?d:t
    const damp=u>=0&&u<2.134?exp(-2.687*u):0
    const ring=damp*sin((23.1+f*9.413)*u)
    const yoyo=.021*sin(time*3.87+f*7.31)
    for(let j=0;j<=segments;j++){
     const t=j/segments,g=sin(PI*t)
     const glow=.285+1.211*damp
     const r=.053+(i%4===0?.024:.001)+.048*g*damp
     const left=g*(.237*ring+yoyo)
     const out=g*.817*ring+.294*ring*sin(TAU*t)
     const x=mix(a.x,b.x,t)+v.right*left-v.sin*out
     const y=mix(a.y,b.y,t)+.064*left
     const h=mix(a.z,b.z,t)+v.sin*left+v.right*out
     for(let k=0;k<4;k++){
      const dx=(k===1?1:k===3?-1:0)*r,dz=(k===2?1:k===0?-1:0)*r
      p.setXYZ(base,x+dx,y,h+dz)
      let c=(k===1||k===2?.647:1.137)*glow
      tint.setXYZ(base++,1.634*c,(i%4?.711:1.463)*c,(i%4?.239:1.17)*c)
     }
    }
    if(fx&&u>0&&u<1.337){
     for(let h=0;h<5;h++){
      const t=u*.737,cycle=.206*TAU*h+i*3.813+u*3.178,w=sin(t*PI)
      const span=h*.159+.112
      tmp.x=mix(a.x,b.x,span);tmp.y=mix(a.y,b.y,span);tmp.z=mix(a.z,b.z,span)
      const x=-v.hand*(4.63+h*.761)*t+1.962*w*cos(cycle)
      const r=.052+w*.081
      particles.leaf(tmp,x,(1.45+.71*h)*w-t*t*5,1.41*t+.719*sin(cycle),r,r*2.034,cycle,t*6.1+i,h%4,w)
     }
    }
   }
  }
  particles.flush();p.needsUpdate=tint.needsUpdate=true
 }
}
export function phoenixHarp(o){
 const mat=mineralMaterial(o)
 const cast=(n,draw)=>buildPart(o,'konghou'+n,draw,mat,396)
 const shapes=[cast('Box',body),cast('Fan',plume),cast('Shaft',pillars),cast('Seat',pedestal)]
 const groups=[harp(o,1,484,24.13,-1.84,1.351,.233,...shapes),harp(o,-1,555,-22.65,-2.32,1.422,-.211,...shapes)]
 const play=cords(o,groups),wings=pinions(o,cast)
 return (r,eye,prefs)=>{
  if(!r)return
  const s=mod(r.me.s,o.t.L),show=s>66&&s<833
  let start=12,side=1,end=12
  const fx=prefs?.fx!==false
  if(show&&fx)for(let car of r.actors){
   const f=car.konghou
   if(!f||f.lap!==Math.floor(car.s/o.t.L)||car.scatter)continue
   const age=r.t-f.t
   if(age>=0&&age<start){start=age;side=f.side}
   if(f.answer>=0&&r.t>=f.answer)end=min(end,r.t-f.answer)
  }
  play(show,r.t,start,side,end,fx)
  if(show)wings(start,r.t)
 }
}
