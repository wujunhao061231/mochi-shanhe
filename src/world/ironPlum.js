import {rng,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {beam,chain,carved,jewel} from './toolkit.js'
const {sin,cos}=Math
const ink='#201d26',bark='#392632',cinnabar='#762323',moss='#506251',silver='#a6bdcb',snow='#dae7ec'
const flower=['#9b1d27','#b52031','#f85958','#fa9281','#fdb99b','#ffe7cd','#ffce63']
function bloom(b,o,size,angle,pitch,c,n){
 const left=cos(angle),back=sin(angle),tilt=cos(pitch),side=sin(pitch)
 const point=(x,y,h)=>{
  const f=h*tilt-y*side
  return [o[0]+(x*left+f*back)*size,o[1]+(y*tilt+h*side)*size,o[2]+(f*left-x*back)*size]
 }
 const turn=.11*angle
 let base=point(0,0,-.062)
 for(let i=0;i<5;i++){
  let a=TAU*i/5+turn
  const petal=(x,y,z)=>point(x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),z)
  let high=.318+.13*sin(a+pitch)
  const l=petal(.516,-.354,high*.43),r=petal(.496,.341,high*.48)
  let e=petal(.777,.284,high),w=petal(.877,-.271,high)
  b.quad(base,l,w,r,flower[c],.81+.109*cos(a),47)
  b.quad(w,petal(1.022,0,high),e,r,flower[c+(i%2)],1.12+.114*sin(a),47)
  if(n){
   b.detail=true
   const st=petal(.41,.02,.33),p=petal(.479,.01,.555)
   b.quad(base,petal(.02,.053,.046),st,st,flower[4],1.2,47)
   b.quad(petal(.282,.056,.271),petal(.274,-.072,.252),p,petal(.497,.094,.496),flower[6],1,47)
   b.detail=false
  }
 }
 b.quad(point(-.201,-.13,.033),point(.231,-.124,.036),point(.156,.181,.043),point(-.176,.206,.061),flower[6],.117+1.08,47)
}
// As in a plum album, the long stem is drawn before the short twigs.
// Secondary flowering shoots originate from the old wood, alternating
// between open blossoms and bunches of much smaller, dark buds.
export function ironPlum(b,spring=0){
 const R=rng(731184+spring*521)
 const trunk=[[-.22,-2.16,.241,.689],[.196,-.1,.032,.589],[-.291,1.089,-.139,.438],[-.361,1.42,.061,.461],[.056,2.191,.267,.341],[-.101,2.719,.167,.286],[.481,3.637,-.134,.207],[.962,3.714,-.271,.154],[1.311,4.42,-.432,.113],[1.142,5.127,-.244,.074],[1.39,5.641,.093,.031]]
 carved(b,trunk,bark,.39,9,3,skin.wood)
 const get=q=>q.slice(0,3)
 for(let j=0;j<7;j++){
  let u=TAU*j/7
  let p=(v,h,r)=>[.12+v*cos(u),h,v*sin(u),r]
  carved(b,[p(.19,.527,.28),p(.79,.119,.26),p(1.611,-.239,.079),p(2.143,-.851,.021)],ink,.18,5,1)
 }
 for(let j=0;j<6;j++){
  let u=TAU*j/6
  let list=trunk.slice(1,7).map(([x,y,z,r],i)=>[x+.947*r*cos(u+i*.13),y,z+.947*r*sin(u+.21*i),.024+.034*R()])
  chain(b,list,j===2?moss:ink,.033,4)
 }
 function drift(x,y,z,u,r,h){
  const p=(v,t,b)=>[x+v*cos(u)*r-b*sin(u),y+t*h,z+v*sin(u)*r+b*cos(u)]
  let w=.114+.081*R()
  for(let j=0;j<5;j++){
   let a=j/5,d=(j+1)/5
   let q=(f,k)=>p(f,f+.187*sin(f*3.13),k*w*(.063+.937*sin(PI*f)))
   b.quad(q(a,-1),q(d,-1),q(d,1),q(a,1),snow,.986+.126*R(),47)
   b.quad(q(a,1),q(d,1),p(d,d-.168,0),p(a,a-.168,0),silver,.991,47)
  }
 }
 const major=[[2,3.41,4.96,3.49],[4,.526,3.989,2.227],[5,1.638,3.682,3.56],[4,-1.694,3.149,2.96],[6,2.654,3.171,3.83],[8,.236,2.456,2.964],[9,4.11,2.348,3.796],[10,1.727,2.869,1.974]]
 for(let [k,theta,rise,h] of major){
  const [x,y,z]=trunk[k]
  const off=R()-.5
  const pt=(v,a,st,w)=>[x+rise*v*cos(theta+a),y+h*st,z+rise*v*sin(theta+a),w]
  let strong=k<=6
  let path=[pt(0,0,0,strong?.252:.083),pt(.249,-.17,.228,.148),pt(.48,.076,.291,.108),pt(.578,.142,.412,.093),pt(.651,.121,.732,.072),pt(.874,.017,.814,.049),pt(1,off*.127,1,.019)]
  if(!strong)for(let q of path)q[3]*=.68
  carved(b,path,bark,.193,6,2,skin.wood)
  if(!spring)for(let i=0;i<6;i+=2){
   let [u,v,w,q]=path[i+1],a=path[i]
   drift(a[0],a[1]+a[3],a[2],Math.atan2(w-a[2],u-a[0]),Math.hypot(w-a[2],u-a[0]),v-a[1]+q-a[3])
  }
  function shoots(q,u,N,d){
   let [x,y,z]=q
   let l=d*(.767+.423*R()),blooming=R()
   const branch=(v,w=0,t=0)=>[x+l*v*cos(u+w),y+d*(t+v*(.176+.71*blooming)),z+l*v*sin(u+w)]
   let a=get(q),m=branch(.447,-.068,.077),n=branch(.821,.103,.127),e=branch(1,.13,.279)
   beam(b,a,m,.037,bark,.024,4)
   beam(b,m,n,.026,ink,.017,4)
   beam(b,n,e,.017,cinnabar,.009,3)
   for(let j=0;j<N;j++){
    const left=j%2?1:-1
    const o=j<2?a:j<4?m:n,end=j<2?m:j<4?n:e
    let side=.196+.237*(j%2)+.237*R()
    const st=o.map((v,k)=>mix(v,end[k],side)),len=.077+.212*R(),A=u+left*1.286+.472*R()
    const p=[st[0]+cos(A)*len,st[1]+.064+.239*R(),st[2]+sin(A)*len]
    b.detail=true;beam(b,st,p,.016,bark,.011,3);b.detail=false
    const hue=spring?(R()<.171?4:R()<.423?3:R()<.739?2:1):R()<.093?4:R()<.39?2:1
    let size=spring?.104+R()*.123:.111+R()*.159
    const angle=.3*R()+1.573-A
    bloom(b,p,size,angle,.27+R()*.74,hue,true)
    if(j%2===0){
     b.detail=true
     jewel(b,st[0],st[1]+.042,st[2],.073,.127,.083,flower[hue],5,3,47)
     b.detail=false
    }
   }
   bloom(b,e,.092+R()*.126,u+.741,.31+R()*.63,R()<.671?1:3,false)
  }
  for(let j=1;j<=6;j++){
   const side=j%2?-1:1
   shoots(path[j],theta+side*(.524+R()*.883),6,.973+R()*1.227)
   if(j>2)shoots(path[j],theta-side*(.213+R()*1.231),4,.58+R()*1.164)
  }
 }
}
