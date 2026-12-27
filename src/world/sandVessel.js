import {Quill} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {smooth,rng} from '../data.js'
import {jewel} from './azurite.js'
const {cos,sin,abs}=Math

const blue='#105968',teal='#0d807a',dark='#182e37',gilt='#ffcd73',gold='#ffedaa',verm='#c43814',peach='#f58642',red='#842b1b',ink='#401d1d',pale='#bfe5c3'
const masts=[
 [[-2,1,0,1,0]],
 [[-6.9,.778,.24,1.22,1],[7.3,.461,-.081,.73,0]],
 [[-11.31,.652,-.182,1.057,1],[4.41,.961,.12,1.037,0],[15.47,.431,-.316,.784,1]],
 [[1.111,.82,-.07,.823,1]]
]
const fills=[
 [blue,teal,pale],[red,verm,peach],['#253f74','#14768b','#58ccbe'],['#922517','#d8601b','#ffd764']
]
const widths=[1.064,.935,1.318,.782],height=[1.046,.904,1.127,.82]
const rail=(pts,c,w,n=8,m=4)=>[pts,c,w,{n,m}]

function wing(q,k,main,edge,x,y,s){
 for(let i=0;i<9;i++){
  const u=i/8
  const X=x-.746*i*s,Y=y+1.54*u*s,Z=2.07+.51*u,L=s*(6.43+.941*cos(5.83*u)+1.26*u)
  const point=(t,v,h=0)=>{
   const w=s*(1.227-.512*u)*v*(1-.548*t)*sin(PI*t)**.627
   return [X+t*L*(-.246-u*.973+.374*t)+w,Y+s*(3.632-.723*u)*sin(.95*t)+.281*w+.921*h+1.021*L*t**3*(1.04-u),k*(Z+.601*L*t-.286*w+.282*sin(PI*v)+.131*h)]
  }
  q.add(11,4,(u,t)=>point(u,2*t-1),main,{shade:edge,toe:i%2?gilt:gold})
  q.add(9,2,(u,t)=>point(.162+u*.835,(2*t-1)*.163,.15),peach,{shade:gold})
  let ribs=Array.from({length:7},(_,j)=>point(j/6,-.942,.079))
  q.line(...rail(ribs,gilt,.061,9))
 }
}

function bird(q,kind){
 const s=widths[kind],h=height[kind],[C,M,L]=fills[kind]
 const X=21*s,Y=4.4*h
 const tr=(a,b,c=0,r=1)=>[X+a*h,Y+b*h,c*h,r*h]
 const seq=vs=>vs.map(v=>tr(...v))
 const neck=[[ -6,-3,0,2.57],[-1,.32,0,1.79],[.082,4.41,0,1.01],[1.732,6.416,0,1.261],[3.39,6.043,0,1.234],[4.37,5.5,0,.062]]
 q.line(seq(neck),C,1,{n:25,m:11,shade:M})
 q.line(seq([[2.49,6.027,0,.61],[4.041,5.64,0,.794],[5.088,5.136,0,.385],[5.41,4.61,0,.079]]),gold,1,{n:11,m:8,shade:peach})
 for(let j=0;j<4;j++){
  q.ribbon(seq([[1.56,6.38,.03,.62],[-.128-.37*j,6.2+j*.547,.087,.644],[-1.981-.523*j,6.61+.967*j,.041,.49],[-4.431-j*.94,6.137+j*1.247,.03,.021]]),j%2?M:gilt,{n:12,m:4,axis:'y',shade:j%2?L:gold})
 }
 for(let k of [-1,1]){
  const head=(a,b,c,r)=>tr(a,b,k*c,r)
  let eye=head(2.887,6.246,1.262)
  q.oval(eye,[.491,.374,.134],gold,{shade:peach})
  q.oval(head(3.012,6.298,1.391),[.242,.213,.089],dark)
  q.oval(head(3.09,6.387,1.471),[.077,.079,.046],gold)
  for(let i=0;i<4;i++){
   q.line([head(3.223,5.947-.18*i,1.176,.041),head(1.796,6.34-.278*i,1.29,.181),head(-.418,6.151-.469*i,1.083,.16),head(-2.519-i*.467,7.34-.756*i,.861,.026)],i%2?gold:M,.12,{n:13,m:4,shade:gilt})
  }
  q.line([head(1.31,5.323,1.167,.061),head(.054,3.956,1.143,.301),head(-.84,.018,1.902,.26),head(-3.791,-.677,2.467,.04)],gold,.29,{n:14,m:5,shade:peach})
  wing(q,k,C,kind%2?peach:teal,X-3.18*s,Y-1.531,kind===1?1.491:s)
 }
 const bell=tr(4.493,5.031)
 const [x,y]=bell
 q.line([[x,y,0],[x-.786,y-2.743,0],[x-1.21,y-3.641,0]],red,.069)
 q.oval([x-1.21,y-3.611,0],[.411,.462,.412],gilt,{shade:gold})
 q.add(6,12,(u,v)=>{
  let a=TAU*v,r=.296+u*u*.664
  return [x-1.21+r*cos(a),y-3.823-u*1.16+.138*sin(3*a)*u,r*sin(a)]
 },gold,{shade:peach})
 q.oval([x-1.21,y-5.061,0],[.234,.271,.234],pale)
}

function hull(q,kind){
 const R=rng(1419+63*kind),l=widths[kind],h=height[kind]
 const [C,M,L]=fills[kind]
 const bed=[[-5.27,.031,'#ffbd67'],[-4.53,.439,'#a4462a'],[-4.11,.557,'#e4834c'],[-3.78,.594,'#7c3829'],[-3.08,.634,'#b8582c'],[-2.71,.847,'#e48c52'],[-2.44,.831,'#974634'],[-1.91,.768,'#974131'],[-1.37,.818,'#e48a42'],[-1.19,.913,'#ffc36f'],[-.913,.89,ink],[-.274,.947,C],[-.086,.96,gilt],[.36,1,M],[.647,1.07,red],[.783,1.071,gold],[.937,1.03,C],[2.113,1.03,C],[2.344,1.084,gilt],[2.637,1.068,red],[2.826,1.039,gold]]
 const point=(k,u,j,off=0)=>{
  const [y,w]=bed[j],x=2*u-1,a=abs(x),end=x<0?3.53:4.35
  const wet=1-smooth(j,7,11),bald=(j<11?sin(PI*u)**.57:sin(PI*u)**.68)*(1-.242*x)
  const rock=(.17*cos(39*u+kind)+.184*sin(j*.747+21*u)+.123*cos(7*j+u*21))*wet
  return [l*x*(20.018+(.271+rock*.24)*y+.33*cos(j*.977)*wet)-wet*2.06,h*(y+end*a**3+.453*x*x+rock),k*(h*bald*(4.923*w+rock)+off)]
 }
 for(let k of [-1,1]){
  for(let j=0;j<bed.length-1;j++){
   q.add(51,1,(u,v)=>{
    let p=point(k,u,j+v)
    let light=j<11?.946+.042*cos(21*u)+R()*.041:.982+.063*v
    return [...p,light]
   },bed[j][2],{shade:j>13?bed[j][2]:bed[j+1][2],grade:-1,mode:j>10?1:4})
  }
  for(let j of [0,10,12,15,20]){
   const pts=Array.from({length:25},(_,i)=>point(k,i/24,j))
   q.line(...rail(pts,j===12?peach:j===0?gilt:gold,j<10?.14:.131,32,5))
  }
  for(let i=0;i<28;i++){
   const a=i*.02861+.113,b=a+.0223,c=(a+b)*.5
   const p=(u,j)=>point(k,u,j,.057)
   q.leaf([p(a,17),p(c,18),p(b,17)],[p(a,17),p(c,16),p(b,17)],i%2?gilt:L,{n:4,m:2})
   if(i%2===0){
    let [x,y,z]=p(a,14)
    q.line([[x,y,z],[x-.28*h,y-1.047,z+k*.167],[x-.513*h,y-1.752,z]],peach,.037)
    q.oval([x-.513*h,y-1.762,z],[.126,.246,.116],gilt,{n:8,m:4})
   }
  }
  for(let i=0;i<7;i++){
   let u=.065+.053*i
   let [x,y,z]=point(k,u,10)
   q.ribbon([[x+4.4,y,z,.222],[x,y+.662,z+k*.817,1.213],[x-4.623,y+1.131,z+k*2.163,.963],[x-9.73-i*.7,y+4.368+i*.383,z+k*3.811,.011]],i%2?C:M,{axis:'y',shade:i%2?peach:gilt,n:16,wind:.38})
  }
 }
 for(let j of [0,20]){
  q.add(41,7,(u,v)=>{
   let p=point(1,u,j)
   return [p[0],p[1]+.327*sin(v*PI),p[2]*(2*v-1)]
  },j?red:gilt,{shade:j?ink:peach})
 }
}

// Fill and cut the sail from one surface so the lacquered bamboo,
// gold hems and silk develop the same belly on the wind.
function sail(q,kind,n){
 const [x,s,yaw,ratio,i]=masts[kind][n]
 let g=i?(kind===2?3:1):kind
 let [C,M,L]=fills[g]
 const w=ratio*s*10.57,h=23.754*s,z=sin(yaw),xx=cos(yaw)
 const y0=height[kind]*2.93+abs(x)**2*.008
 function pos(u,v,b=0){
  let a=(u-.5)*2
  let d=s*(1.31*v-1.533*sin(v*PI))+w*a*(.87+.226*sin(v*PI)-.321*v)+v*v*a*a*1.41*s
  let y=y0+h*(.104+v*.841+.141*v*a+.113*a*a*(1-v)+.023*sin(PI*u))
  let f=2.481*s*(.283+.891*sin(v*PI))*sin(u*PI)+.47*s*(1-cos(TAU*8*v))*(.53+.473*sin(PI*u))+b
  return [x+xx*d-z*f,y,d*z+xx*f,1,.261*sin(8*PI*v)**2+.232*sin(PI*u)]
 }
 const top=y0+h*1.071
 q.line([[x,y0-1,0,.369*s],[x,top,0,.211*s]],ink,.175,{shade:gold,m:7})
 for(let f of [-.862,1.19]){
  q.line([[x,top-.921,0],[x+w*.547*f,y0+h*.47,-2.211],[x+w*f,y0-.198,-1.951]],gilt,.047,{shade:red})
 }
 q.add(23,64,(u,v)=>pos(u,v),C,{shade:M,toe:C,grade:1.437,mode:2,wind:s})
 for(let j=0;j<=8;j++){
  const v=j/8,d=Array.from({length:15},(_,i)=>pos(i/14,v,.071*s).slice(0,3))
  q.line(d,j===0||j===8?gold:gilt,(j===0||j===8?.158:.068)*s,{n:21,m:4,shade:j===0||j===8?gilt:peach})
 }
 for(let j of [0,1]){
  const rim=Array.from({length:33},(_,i)=>pos(j,i/32,.012).slice(0,3))
  q.line(rim,gilt,.099*s,{m:4})
  q.line([[x,top-.721,0],pos(j,1).slice(0,3)],gold,.053*s)
  let [X,Y,Z]=pos(j,.126)
  q.line([[X,Y,Z],[X+.291,Y-.66*h*.117,Z+.431],[X+1.492,Y-3.721,Z+.511]],red,.05*s)
  jewel(q,[X+1.492,Y-3.72,Z+.51],1.327*s,.41*s,M,gilt)
 }
 // Finial, streamer and loose twin tails.
 jewel(q,[x,top,0],1.94*s,.617*s,peach,gold)
 for(let j=0;j<3;j++){
  q.add(31,3,(u,v)=>{
   let d=u*(j===1?19.2:15.4)*s,a=u*8.5+kind-j*.11
   let width=s*(j===0?1.21:.627)*(1-u*.694)
   return [x-d+.42*v*s,top-1.236*s-j*.83*s+1.097*s*sin(a)-1.379*u+width*(v-.5),u*(1.18+j)*s+cos(a)*u*2.471,1,smooth(u,0,.57)]
  },j===0?verm:j===1?gold:L,{shade:j===0?peach:gilt,mode:3,wind:1.42*s})
 }
}

function tower(q,x,y,w,h,C){
 for(let k of [-1,1]){
  q.add(7,1,(u,v)=>[x+w*(u*2-1),y+h*v,k*w*.611],red,{shade:verm})
  for(let j=0;j<=6;j++){
   let X=x+w*(j/3-1)
   q.line([[X,y-.11,k*w*.612],[X,y+h,k*w*.612]],gilt,.121)
   if(j>0)q.add(1,1,(u,v)=>[X-w*(.267*u+.032),y+h*(.19+.621*v),k*w*.619],dark,{shade:C,grade:-1})
  }
  q.add(2,1,(u,v)=>[x+k*w,y+h*v,w*(.62-1.24*u)],red,{shade:peach})
  const tile=(u,v)=>{
   let a=2*u-1
   return [x+1.371*w*a*(1-.371*v),y+h*(1+.711*v*v+.326*abs(a)**3*(1-v)),k*.947*w*(1-v)]
  }
  q.add(18,5,tile,C,{shade:dark,grade:-1})
  for(let j=0;j<=18;j++){
   let legs=Array.from({length:6},(_,i)=>tile(j/18,i/5))
   q.line(legs,j%18===0?gold:teal,.076,{n:6,m:3})
  }
  q.line(Array.from({length:17},(_,j)=>tile(j/16,0)),gold,.162,{n:18})
 }
 q.line([[-1.04,.3],[-.81,0],[.81,0],[1.04,.3]].map(([a,b])=>[x+w*a,y+h*(1.71+b),0]),peach,.216)
}
export function shipModel(o,v,mat){
 const kind=v.key
 const q=new Quill(731+kind,true)
 hull(q,kind);bird(q,kind)
 if(kind===2||kind===1)tower(q,kind===2?-2.72:1.67,2.61*height[kind],kind===2?3.423:2.172,kind===2?3.716:1.971,fills[kind][0])
 for(let i=0;i<masts[kind].length;i++)sail(q,kind,i)
 const geo=q.build(),c=geo.attributes.color.array
 for(let i=0;i<c.length;i++)c[i]*=c[i]
 geo.deleteAttribute('soul')
 const part=o.pack.asset(geo,mat)
 if(__DEV__)part.tag='skyVessel'+kind
 part.reach=335;part.covered=true
 return part
}
