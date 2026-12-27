// 丹凤与青鸾。以身体为原点，负 Z 指向喙尖；羽管、覆羽与长尾各自有可弯曲的骨节。
// 左右共用几何函数，笔触的种子、尾羽弧、头冠和外翼末端各有变化。
import * as T from 'three'
import {Quill,curve} from '../atelier/quill.js'
import {PI,TAU,basic} from '../util.js'
import {clamp,smooth,mix,mod} from '../data.js'
const {sin,cos,abs,max,min,hypot,pow}=Math
const gold='#ffc365',ochre='#c27941',white='#fff9c4',night='#141429'
const brush=[
 {shard:'#fee38d',shade:'#7c1b33',ink:'#632035',coat:'#cb3016',tip:'#ff7428',gleam:'#fff1cc',eye:'#293e5c',second:'#d8621a'},
 {shard:'#94f5dc',shade:'#193472',ink:'#103557',coat:'#057a97',tip:'#32ceb5',gleam:'#eef9fc',eye:'#232642',second:'#65c3d5'}
]
function crown(b,j,c){
 // 仰首、钩喙、额珠、颈羽和两束飘须
 const {ink,shade,gleam,coat,tip,shard}=c
 b.oval([0,-.031,.028],[.347,.356,.991],shade,{shade:coat,n:21,m:11})
 b.oval([0,-.132,-.107],[.29,.319,.826],tip,{shade:gleam,n:19,m:10})
 const throat=[[0,.036,-.376,.343],[0,.168,-.694,.267],[0,.416,-.893,.193],[0,.628,-.98,.164],[0,.73,-1.156,.151]]
 b.line(throat,coat,.142,{shade:tip,n:19,m:16})
 b.line([[0,-.245,-.429,.099],[0,-.082,-.749,.143],[0,.122,-.973,.117],[0,.45,-1.024,.11],[0,.647,-1.176,.098]],shard,.098,{shade:gleam,n:13,m:9})
 b.oval([0,.747,-1.204],[.202,.216,.263],ink,{shade:coat,n:19,m:12})
 b.oval([0,.678,-1.253],[.189,.115,.213],tip,{shade:gold,n:15,m:8})
 b.line([[0,.702,-1.347,.097],[0,.725,-1.541,.083],[0,.694,-1.709,.042],[0,.572,-1.758,.005]],gold,.055,{shade:white,n:11,m:9})
 b.line([[0,.648,-1.372,.065],[0,.631,-1.54,.043],[0,.616,-1.707,.001]],ochre,.11,{n:8,m:5})
 b.oval([0,.928,-1.308],[.061,.071,.079],white,{n:8,m:6})
 b.pair(()=>{
  b.oval([.175,.781,-1.293],[.031,.051,.083],gold,{n:10,m:6})
  b.oval([.198,.782,-1.299],[.021,.039,.043],night,{n:9,m:5})
  b.oval([.219,.787,-1.308],[.008,.011,.014],white,{n:6,m:4})
  b.ribbon([[.153,.795,-1.361,.021],[.196,.856,-1.197,.044],[.182,.861,-1.043,.051],[.294,.998,-.719,.027],[.262,1.054,-.506,.002]],gleam,{axis:'y',n:13,m:3,shade:gold})
  for(let i=0;i<6;i++){
   let f=i/5,x=.133+.121*f,z=-1.089+.211*f,y=.755-f*.571
   b.ribbon([[x,y,z,.033],[x+.046,y+.017,z+.161,.098],[x+.091,y-.116,z+.372,.064],[x+.157,y+.027,z+.697,.002]],i%2?tip:gold,{axis:'y',shade:ink,toe:i%2?gold:shard,n:9,m:4})
  }
  b.line([[.154,.675,-1.122,.019],[.227,.577,-.993,.031],[.374,.33,-.732,.019],[.47,.224,-.273,.015],[.503,.447,.024,.001]],shard,.017,{n:12,m:4})
 })
 for(let i=-2;i<=2;i++){
  let x=i*.126,f=1-abs(i/3),y=j?1.217:1.293
  let z=.144+f*.467
  const path=[[x*.29,.907,-1.217,.044],[x*.417,1.123,-1.003,.067],[x*.898,y+.133*f,-.788,.071],[x*1.274,y+.028*f,-.328,.046],[x*2,y+.491*f-.081,z-.374,.005]]
  b.ribbon(path,i%2?gold:tip,{n:15,m:5,shade:coat,toe:shard})
  b.line(path.map(([x,y,z,r])=>[x,y+.023,z,r*.197]),white,.013,{n:13,m:4})
 }
}
function span(b,j,c){
 const {shade,ink,tip,shard,coat,gleam,second}=c
 // 足够长的弦向切分让飞羽从翼根到羽尖始终沿同一肘部抬落。
 const wing=(u,v,h=0)=>{
  let front=-.571-.627*sin(PI*u*.942)+1.141*u*u
  let chord=.832+.522*sin(PI*u)-.672*pow(u,4)
  return [.084+2.771*u,.037+.421*sin(PI*u)-.106*cos(PI*v)-.214*v*v+h,front+chord*v]
 }
 b.add(21,9,(u,v)=>wing(u,v),shade,{life:1,shade:coat,toe:second})
 for(let i=0;i<14;i++){
  let u=.017+.932*i/13,d=i/13,w=.183+.091*sin(PI*d)
  const z=.828+.233*sin(PI*d)+d*.294+(.3+j*.147)*d**6
  const X=.08+.421*d+(.573+j*.178)*d**3
  let p=wing(u,.614,.001),t=wing(u,.977,-.076)
  let end=t[2]+z
  const sp=[[...p,w*.341,.072],[...t,w,.131],[t[0]+X*.49,t[1]-.129,t[2]+.549*z,w*.738,.243],[t[0]+X*.851,t[1]-.051+.271*d,end-.081,w*.178,.291],[t[0]+X,t[1]+.021+.534*d,end+.113,.001,.413]]
  const f=curve(sp)
  const at=(a,v,y=0)=>{
   let [x,h,z,w,tw]=f(a),g=v*2-1,p=w*g
   return [x+p,h+y+.249*(1-g*g)*w+tw*p,z-p*X*.533,1-.28*abs(g)]
  }
  b.add(15,6,(u,v)=>at(u,v),i%2?coat:second,{shade:i%3?ink:shade,toe:i%3?tip:gold,life:1})
  b.add(12,3,(u,v)=>at(.239+u*.757,.458+(v-.5)*(.159+.091*u),.017),gold,{life:1,shade:gleam})
  for(let k of [-1,1]){
   b.add(7,2,(u,v)=>at(.516+.286*u,.492+k*(.343-.351*u*u)+v*.081,.019),i%2?gold:shard,{life:1})
  }
 }
 // 两排肩羽与勾金的弯线，背面另压一条浅色羽脉。
 for(let n of [1,0]){
  let m=n?15:12
  for(let i=0;i<m;i++){
   let p=.058+i*.858/m,axis=.166+.284*n
   const plume=(u,v,dy=0)=>{
    let off=(v-.5)*(.033+.072*sin(PI*pow(u,.74)))*(1-u**5)
    return wing(p+.051*u+off,axis+u*(.627+.099*p),.069+.052*(1-n)+.032*sin(PI*v)-.017*u+dy)
   }
   b.add(9,5,(u,v)=>plume(u,v),n?shade:ink,{life:1,shade:i%2?coat:second,toe:i%3?tip:shard})
   b.add(8,2,(u,v)=>plume(.219+.721*u,.441+.131*v,.009),gold,{life:1,shade:gleam})
  }
 }
 for(let k=0;k<4;k++)b.add(21,3,(u,v)=>wing(.029+.961*u,.093+.207*k+.11*sin(u*PI*2.2)+(v-.5)*sin(PI*u)*.128,k===0?.18:-.113),k%2?second:shard,{life:1,shade:k%2?shard:gold})
 b.line(Array.from({length:18},(_,i)=>[...wing(i/17,0,.036),.027+.061*sin(PI*i/17)]),gold,.056,{n:21,m:5,life:1,shade:gleam})
}
function train(b,j,c){
 const {ink,coat,tip,shard,gleam,eye,second}=c
 for(let i=-4;i<=4;i++){
  const n=abs(i),u=n/4,x=i*.452,z=6.193-u*2.657+(n%2?.49:0)+j*.241,y=.147+(n%2?.548:-.367)+u*.684
  let w=.278-u*.073
  const f=curve([[x*.051,.191,.258,.087,0],[x*.337,.176,1.418,w,-.063*i],[x*.661,-.558+.32*u,z*.593,w*.56,-.159*i],[x*.924,.07+y*.126,z*.78,w*1.18,-.111*i],[x+.076*i,y,z*.907,w*.731,-.032*i],[x*1.119,y+.467,z,w*.009,.044*i]])
  const tail=(a,v,h=0)=>{
   let [x,y,z,w,t]=f(a),s=2*v-1
   return [x+w*s*cos(t),h+y+w*(s*sin(t)+.213*(1-s*s)),z-(x/z)*.141*w*s]
  }
  const opt={life:2,phase:i*.871,range:1-u*.251}
  b.add(24,7,(u,v)=>tail(u,v),n%2?second:coat,{shade:n%2?tip:ink,toe:tip,...opt})
  for(let k of [-1,1])b.add(22,2,(a,v)=>tail(a,.482+k*.421+v*.068,.018),n%2?gold:shard,opt)
  b.add(18,2,(a,v)=>tail(a*.737,.465+v*.066,.02),white,opt)
  for(let l=0;l<3;l++){
   let r=1-l*.294
   b.add(13,5,(a,v)=>tail(.762+r*.101*(2*a-1),.5+(v-.5)*sin(PI*a)*r*.799,.031+.009*l),[gold,eye,gleam][l],opt)
  }
 }
}
export function pheasant(j){
 let b=new Quill(8012+j)
 crown(b,j,brush[j]);b.pair(()=>span(b,j,brush[j]));train(b,j,brush[j])
 const g=b.build()
 let v=g.attributes.color
 for(let i=0;i<v.array.length;i++)v.array[i]=v.array[i]**2*1.212
 return g
}
