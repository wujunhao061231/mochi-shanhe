// 纸马出灯。镂纸边缘和夹层朝侧面展开，肩胯紧贴马身，前后腿各解两段关节。
// 与长城的驿马共用蹄步算法。四蹄依次落地，鬃尾和鞍穗跟随身体而非镜头。
import * as T from 'three'
import {basic,TAU,PI} from '../util.js'
import {mod,rng,mix,smooth,clamp} from '../data.js'
import {legPose} from './postHorse.js'
import {articulate,buildPart,joints as point} from './movingPart.js'
import {beam,carved,jewel,ovalArc,chain,relief} from './toolkit.js'
import {fair} from '../paths/horseShadow.js'
const {cos,sin,abs,hypot,atan2,sqrt,max,min}=Math
const both=[-1,1]
const pigment='#852920',red='#dc3f15',ruby='#ae2711',orange='#ff7720',ochre='#d78a34',gold='#ffcf63',lemon='#fff5ae',ivory='#fffee3',tidal='#247c76',deep='#174849',jam='#651112'
const park=point(0,-3873,0)
function paper(b,bow,paint,z=0){
 // 纸页以八条折线形成肩、颈、下颚与鼻的转面。
 relief(b,(u,v)=>{
  let [x,y,r,h,d=0]=bow[Math.round(u*(bow.length-1))]
  const t=cos(TAU*v)
  return [x+t*d,y+h*t,z+sin(TAU*v)*r]
 },bow.length-1,8,paint,0,(u,v)=>.985+.193*cos(TAU*v)+.077*sin(u*TAU))
}
function plume(b,list,offset,light,shade){
 for(let j=1;j<list.length;j++){
  let pt=(q,side)=>{
   let [x,y,w,z=0]=q
   return [x,y+w*side,z+offset+.043*(1-abs(side))*(offset<0?-1:1)]
  }
  for(let i of both)b.quad(pt(list[j-1],0),pt(list[j],0),pt(list[j],i),pt(list[j-1],i),i>0?light:shade)
 }
}
function torso(b){
 const paint=(u,v)=>v<=.115||v>.872?gold:v>.33&&v<.72?pigment:u<.281?ruby:red
 paper(b,[[-.967,1.208,.045,.133],[-.837,1.209,.223,.315],[-.669,1.202,.309,.403],[-.471,1.176,.323,.397],[-.229,1.204,.306,.349],[-.045,1.195,.277,.336],[.194,1.172,.293,.404],[.458,1.211,.296,.395],[.624,1.279,.231,.321],[.786,1.403,.094,.127],[.807,1.402,.066,.048]],paint)
 paper(b,[[.232,1.363,.216,.203,-.039],[.437,1.487,.256,.304,-.061],[.626,1.682,.232,.351,-.122],[.828,1.862,.183,.326,-.124],[.976,1.943,.136,.213,-.086],[1.148,1.993,.12,.131]],(u,v)=>v<.223||v>.749?orange:v>.462&&v<.682?ruby:red)
 paper(b,[[.901,1.993,.069,.138],[1.084,1.971,.147,.175,-.036],[1.218,1.953,.204,.22,-.042],[1.363,1.877,.156,.19,-.03],[1.536,1.776,.107,.109,-.047],[1.678,1.691,.129,.124],[1.767,1.707,.081,.053]],(u,v)=>u>.745?pigment:v<.235||v>.809?gold:red)
 chain(b,[[.325,1.635,0,.047],[.532,1.896,0,.122],[.803,2.086,0,.13],[1.113,2.169,0,.073],[1.409,2.041,.026,.014]],ivory,.089,5)
 for(let k of both){
  const at=(x,y,z)=>[x,y,z*k]
  const line=(a,c,r=.016)=>chain(b,a.map(([x,y,z,w])=>[x,y,z*k,w??r]),c,r,4)
  const wafer=(a,b1=ivory,c=gold,z=.01)=>plume(b,a.map(([x,y,w,f])=>[x,y,w,(f||0)*k]),z*k,b1,c)
  // 分岔飞白鬃毛，笔尖沿风向翻起。
  for(let j=0;j<6;j++){
   let u=j/6,x=.54+.67*u,y=1.747+.373*sin(.26+1.538*u),v=sin(j*2.18)
   wafer([[x,y,.071],[x-.141,y+.139,.092,.064],[x-.374,y+.201+.081*v,.061,.089],[x-.631,y+.176+.131*v,.034,.027],[x-.824-.081*v,y+.269+.144*v,.001,-.023]],j%3?lemon:gold,j%2?ochre:orange,.075)
  }
  line([[1.037,2.091,.092,.055],[1.053,2.256,.128,.076],[1.142,2.441,.156,.006]],red)
  wafer([[1.011,2.201,.008],[1.051,2.239,.031],[1.11,2.387,.004]],lemon,orange,.186)
  jewel(b,...at(1.286,1.986,.177),.068,.046,.029,jam,7,4)
  jewel(b,...at(1.309,1.989,.204),.024,.021,.013,ivory,6,3)
  wafer([[1.125,2.042,.001],[1.241,2.046,.022],[1.362,2.017,.005]],lemon,ivory,.182)
  line([[1.02,2.17,.112],[1.152,1.938,.212],[1.183,1.754,.151],[.942,1.483,.248],[.569,1.333,.301],[.177,1.417,.341]],lemon,.017)
  line([[1.36,1.778,.123],[1.45,1.821,.159],[1.586,1.892,.093]],gold,.025)
  line([[1.671,1.673,.118],[1.693,1.697,.141],[1.718,1.692,.123]],jam,.017)
  // 额花、胸当和镂云鞍毯。
  for(let x of [.243,.315]){
   line([[x,1.684,.174],[x+.143,1.412,.304],[x+.224,1.251,.281],[x+.46,1.167,.092]],x>.3?gold:tidal,.04)
  }
  for(let j=0;j<5;j++){
   let a=TAU*j/5
   jewel(b,...at(.492+.06*cos(a),1.31+.061*sin(a),.319),.04,.04,.026,lemon,6,3)
  }
  jewel(b,...at(.492,1.31,.342),.038,.038,.023,tidal,6,4)
  const mat=[[-.625,1.416,.049],[-.44,1.354,.174],[-.101,1.32,.266],[.127,1.351,.194],[.318,1.442,.078]]
  wafer(mat,tidal,deep,.322)
  line(mat.map(([x,y,w])=>[x,y-w,.33]),lemon,.024)
  line(mat.map(([x,y,w])=>[x,y+w,.33]),gold,.031)
  ovalArc(b,-.114,1.32,k*.372,.144,.171,lemon,.014,0,TAU,16)
  ovalArc(b,-.114,1.32,k*.377,.074,.103,orange,.022,0,TAU,12)
  for(let j=0;j<4;j++){
   let x=-.443+j*.184,y=1.059+.066*abs(j-1.5)
   line([[x,y+.156,.333,.016],[x-.019,y+.013,.328,.019],[x-.088,y-.082,.327,.007]],gold)
   jewel(b,...at(x-.027,y,.336),.027,.037,.028,lemon,5,3)
  }
  wafer([[-.953,1.168,.003,.142],[-.704,1.3,.039,.291],[-.49,1.254,.025,.32],[-.391,1.072,.01,.327]],ivory,gold,.031)
  ovalArc(b,-.649,1.137,.346*k,.144,.134,gold,.018,-3.247,1.112,12)
  line([[-.71,1.104,.345],[-.654,1.086,.352],[-.581,1.122,.346],[-.678,1.186,.351],[-.813,1.146,.313]],lemon,.015)
  line([[.822,1.993,.161],[.599,1.709,.258],[.647,1.635,.248],[.717,1.691,.229],[.663,1.738,.249]],gold,.017)
 }
 jewel(b,-.117,1.554,0,.37,.083,.319,tidal,9,6)
 jewel(b,-.156,1.639,0,.311,.078,.233,gold,9,5)
 for(let i=0;i<5;i++){
  let z=.121*sin(i*1.624)
  plume(b,[[.06,1.695,.005],[-.223,1.738,.051],[-.511,1.728,.039],[-.717,1.773,.054],[-1.214,1.704+.024*i,.022],[-1.471,1.768+.052*i,.006]],z,i%2?gold:orange,i%2?red:ruby)
 }
}
function mane(b){
 for(let j=0;j<7;j++){
  let y=sin(j*2.781),h=cos(j*1.516)
  const path=[[0,.02,.081],[-.244,.104+.064*y,.131],[-.558,.091+.158*y,.078],[-.916,-.014+.173*y,.068],[-1.17-.081*h,.016+.218*y,.044],[-1.387-.203*h,.191+.231*y,.002]]
  plume(b,path,.083*h,[gold,lemon,orange,ivory,red,lemon,gold][j],j%2?orange:red)
 }
}
function feet(o,mat,front,side){
 const member=(label,fn)=>articulate(o,buildPart(o,'steed'+label,fn,mat,143),park)
 const upper=member('arm',b=>{
  beam(b,[-.068,0,0],[.967,0,0],.145,ruby,.061,7)
  jewel(b,.206,0,0,.351,.162,.138,red,8,4)
  jewel(b,1,0,0,.118,.086,.093,gold,7,4)
  for(let k of both)chain(b,[[-.019,.066,k*.103,.027],[.277,.097,k*.116,.023],[.71,.018,k*.091,.011],[.976,-.021,k*.053,.004]],lemon,.021,4)
 })
 const shin=member('shin',b=>{
  beam(b,[0,0,0],[.761,0,0],.067,ruby,.038,6)
  beam(b,[.646,0,0],[1,0,0],.038,lemon,.064,6)
  beam(b,[.216,0,0],[.316,0,0],.063,gold,.061,6)
  jewel(b,1,0,0,.121,.069,.049,red,7,4)
 })
 const hoof=member('hoof',b=>{
  beam(b,[-.08,.09,0],[0,.018,0],.045,red,.063,6)
  b.pole(.01,0,-.073,.119,.087,gold,.066,7)
  b.pole(.01,0,-.071,.026,.092,lemon,.087,7)
 })
 const pos=(fn,x,y,u,v,z,m)=>fn(point(x,y,z),0,[hypot(u-x,v-y),1,1],atan2(v-y,u-x),0,m)
 return (phase,bump,angle,m)=>{
  const p=legPose(phase,front,side,bump,angle,4.796)
  pos(upper,p.hipX,p.hipY,p.cx,p.cy,p.z,m)
  pos(shin,p.cx,p.cy,p.x,p.up,p.z,m)
  hoof(point(p.foot,p.y,p.z),0,1,p.tuck*.226,0,m)
 }
}
const frame=new T.Object3D()
export function sprint(o,mat){
 const body=articulate(o,buildPart(o,'steedBody',torso,mat,143),park)
 const tail=articulate(o,buildPart(o,'steedTail',mane,mat,142),park)
 const legs=[]
 for(let k of both)for(let front of [0,1])legs.push(feet(o,mat,front,k))
 let before=false
 return (r,a,view)=>{
  const b=a?.roadArt?.lamp,t=b?.ride?r.t-b.ride:-1
  const impact=b?.caught?r.t-b.caught:10
  const rise=impact<1?smooth(impact,0,.322):0
  const show=t>=0&&t<fair.ride&&(!b.caught||impact<.32)&&!a.scatter&&!a.done&&a.route===0&&abs(a.s-r.me.s)<108
  if(!show&&!before)return
  before=show
  a=a||r.me
  const s=a.s,hand=b?.side||1
  const jump=smooth(t,0,.431),p=mod(t*2.314,1),u=p*TAU
  const lead=1.976+2.622*jump+.716*sin(t*3.137+.861)+(view?4.733:0)
  let q=o.t.sample(s+lead)
  const span=4.584+.32*sin(t*2.623)
  const room=(hand<0?q.left:q.rightEdge)-a.x*hand
  const dx=min(span,room-1.094)
  const fade=smooth(room,2.555,4.832)
  const x=a.x+hand*max(2.13,dx)
  const k=a===r.me?(view?.942:1.069):.854
  const scale=k*smooth(t,0,.243)*(1-smooth(t,fair.ride-.736,fair.ride))*fade*(1-rise)
  let at=o.t.sample(s+lead,x,.197+1.519*rise+sin(jump*PI)*1.149+.173*sin(t*4.188)+max(0,a.h||0))
  frame.position.copy(show&&scale>.014?at:park)
  frame.rotation.set(0,PI*.5-at.heading+.396*hand+.138*cos(t*2.81),at.pitch+.115*(1-jump)+.162*rise,'YXZ')
  frame.scale.setScalar(show&&scale>.014?scale:1)
  frame.updateMatrix()
  const m=frame.matrix,angle=.042*sin(u+.107),bump=.086*cos(u+.987)+.039*cos(u*2+.822)
  const y=1.22+bump-1.22*cos(angle)
  body(point(1.22*sin(angle),y,0),0,1,angle,0,m)
  tail(point(-.828,1.373+bump-.816*sin(angle),.017),.088*sin(u),1,.126*sin(u+.816),0,m)
  for(let fn of legs)fn(p,bump,angle,m)
  if(show&&scale>.014)return {s:s+lead,x,page:scale,side:hand,at,age:t}
 }
}
