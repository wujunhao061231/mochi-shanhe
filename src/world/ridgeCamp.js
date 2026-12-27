import {PI,TAU} from '../util.js'
import {rng} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {orient} from './shuVillage.js'
import {beam,carved,chain,jewel,relief} from './toolkit.js'
import {piece} from './fabrication.js'

const {sin,cos}=Math
const straw='#dcb374',ink='#241f1c',red='#ac351e',lake='#254749',silk='#f9d39a',green='#274638',bronze='#aa6b35'
const tile='#3a4134',stone='#73705d',cherry='#752a19',wood='#542f19',burnt='#87431c',cane='#ae6d32',dark='#352921',pearl='#ffe2a0'
const scale=[-1,1]
function lookout(b){
 b.clad(skin.brick,0,-26.4,0,9.329,27.153,8.914,stone,.83,.87)
 b.clad(skin.wall,0,.631,0,8.474,.463,8.473,'#9c8a69')
 for(let k of scale){
  for(let j of scale){
   let foot=[k*3.228,.772,j*3.228],mid=[k*2.731,10.828,j*2.731]
   beam(b,foot,mid,.366,wood,.294,8,skin.wood)
   beam(b,[k*2.75,10.361,j*2.75],[k*2.748,15.871,j*2.748],.243,red,.234,8,skin.wood)
   beam(b,[k*3.115,1.94,j*3.103],[k*2.839,10.6,-j*2.777],.137,burnt,.141,5)
   beam(b,[k*3.194,1.94,j*3.024],[-k*2.666,10.6,j*2.657],.123,cane,.132,5)
   for(let h of [4.718,9.727]){
    let x=k*(3.281-.051*h),z=j*(3.281-.051*h)
    beam(b,[x,h,z],[x+k*1.461,h+1.872,z],.187,burnt,.176)
    beam(b,[x,h,z],[x,h+1.872,z+j*1.461],.171,wood,.157)
   }
   b.pole(3.815*k,3.815*j,11.142,1.958,.13,cherry,.14,6)
   b.pole(3.815*k,3.815*j,12.989,.292,.191,bronze,.117,8)
   b.lantern(k*3.203,14.637,j*3.203,'#ed6421',1.18)
  }
  b.clad(skin.rail,0,11.751,k*3.834,7.579,1.097,.185,bronze)
  b.clad(skin.rail,3.834*k,11.751,0,.185,1.097,7.579,red)
  b.prism(0,12.851,k*3.877,7.899,.135,.274,wood)
  b.prism(3.877*k,12.851,0,.274,.135,7.899,wood)
  for(let h of [5.757,10.382]){
   b.prism(k*3.294,h,0,.386,.294,8.563,wood)
   b.prism(0,h+.281,k*3.138,8.539,.294,.376,cherry)
  }
 }
 b.clad(skin.wood,0,6.313,0,8.922,.376,8.922,wood)
 b.clad(skin.wood,0,10.973,0,8.95,.524,8.95,wood)
 for(let k of scale)beam(b,[-1.9*k,1,3.654],[-1.9*k,6.33,2.193],.119,wood,.087)
 for(let j=0;j<12;j++)b.prism(0,1.151+j*.463,3.631-j*.129,3.913,.094,.224,cane)
 b.prism(0,15.193,0,6.364,.644,6.364,cherry)
 b.roof(0,15.771,0,11.725,11.725,3.741,tile,bronze,true,.045)
 b.pole(0,0,19.383,2.721,.133,burnt,.127,7)
 for(let j=0;j<3;j++)jewel(b,0,19.821+.371*j,0,.588-j*.117,.277,.588-j*.117,bronze,7,4)
 b.pole(0,0,21.1,1.437,.116,ink,.009,6)
}
function shelter(b,n){
 // A low octagonal fly. A second curved skin stretches between the
 // centre mast and the outer ring and forms the coloured scallops.
 const fabric=['#c5a170','#456557','#b75331','#9c7b53'][n],edge=['#822919','#bd8750','#5e3020','#324b43'][n]
 function position(i,y,r){
  let a=(i-.5)*TAU/8
  return [sin(a)*r,y,cos(a)*r]
 }
 b.pole(0,0,-18.61,18.532,7.479,'#626255',6.86,12,skin.brick)
 for(let j=0;j<12;j++){
  let point=(u,h,r)=>[r*sin(TAU*u/12),h,r*cos(TAU*u/12)]
  for(let h of [-1.714,-.557]){
   b.quad(point(j,h,6.953),point(j+1,h,6.953),point(j+1,h+.21,6.953),point(j,h+.21,6.953),wood,.804,skin.wood)
  }
  let p=point(j,-8.2,7.207)
  beam(b,p,point(j,.139,6.941),.206,nut,.169,6)
  beam(b,point(j,-2.49,6.912),point(j+.672,-.365,6.957),.117,burnt,.137)
  beam(b,point(j,-2.49,6.912),point(j-.672,-.365,6.957),.117,burnt,.137)
  b.quad(point(j,-.274,6.986),point(j+1,-.274,6.986),point(j+1,-.031,6.986),point(j,-.031,6.986),cane)
 }
 b.pole(0,0,-.177,.187,6.944,'#988162',6.91,10,skin.wall)
 b.pole(0,0,-.012,.026,6.91,stone,.112,10,skin.wall)
 b.pole(0,0,.131,9.168,.146,burnt,.117,8)
 b.pole(0,0,7.686,.811,.34,bronze,.15,9)
 b.pole(0,0,8.369,1.275,.164,ink,.019,7)
 b.pole(0,0,.02,.069,4.28,dark,.1,8)
 let levels=[[3.775,5.488],[4.393,4.232],[5.274,2.702],[6.227,1.504],[7.841,.099]]
 for(let i=0;i<8;i++){
  let a=position(i,3.817,4.674),z=position(i+1,3.817,4.674)
  if(i!==0){
   b.quad(position(i,.081,4.473),position(i+1,.081,4.473),z,a,fabric,.75+.179*cos(i),skin.cloth)
   for(let h of [.231,2.711]){
    b.quad(position(i,h,4.542+h*.047),position(i+1,h,4.542+h*.047),position(i+1,h+.316,4.555+h*.047),position(i,h+.316,4.555+h*.047),edge)
   }
  }
  beam(b,position(i,.01,4.507),a,.14,wood,.104,5)
  beam(b,position(i,0,6.218),position(i,3.756,5.404),.04,nut,.042,4)
  beam(b,position(i,.019,6.251),position(i,.629,6.367),.106,wood,.072)
  let e=position(i,3.799,5.421)
  beam(b,a,e,.094,wood,.089)
  beam(b,e,position(i,7.677,.062),.084,oak,.061)
  for(let j=0;j<4;j++){
   let v=levels[j],u=levels[j+1]
   b.quad(position(i,...v),position(i+1,...v),position(i+1,...u),position(i,...u),j===3?edge:fabric,1.055+.096*sin(i),skin.cloth)
  }
  beam(b,position(i,3.791,5.49),position(i+1,3.791,5.49),.096,bronze)
  let c=position(i,3.794,5.52),d=position(i+1,3.794,5.52)
  const point=(u,h)=>[c[0]+(d[0]-c[0])*u,h,c[2]+(d[2]-c[2])*u]
  for(let z=0;z<6;z++){
   let v=z/6,w=v+1/6,hem=u=>point(u,3.582-.338*sin(PI*u))
   b.quad(point(v,3.841),point(w,3.841),hem(w),hem(v),edge,.829+.149*cos(v*PI),skin.cloth)
   beam(b,hem(v),hem(w),.033,straw,.033,4)
  }
  chain(b,[position(i,3.866,5.521),position(i,4.504,4.321),position(i,5.379,2.741),position(i,6.361,1.512),position(i,7.914,.063)],edge,.07,4)
 }
 for(let k of scale){
  b.quad([k*1.704,.056,4.158],[k*1.187,.091,4.405],[k*.047,3.683,4.574],[k*1.841,3.736,4.334],edge,.941,skin.cloth)
  b.lantern(1.873*k,2.635,4.749,'#e1461b',.779)
 }
}
const nut='#5c3626',oak='#53281a'
function shield(b,m){
 for(let k of scale){
  b.prism(.134*k,.004,.066,.204,.118,.384,ink)
  b.pole(.138*k,0,.094,.494,.096,dark,.116,6)
 }
 b.pole(0,0,.377,.656,.37,lake,.239,8,skin.rail)
 b.pole(0,0,.761,.684,.24,'#463531',.319,8,skin.lattice)
 b.pole(0,0,.821,.137,.293,red,.268,8)
 b.prism(0,.821,.277,.19,.134,.039,bronze)
 b.pole(0,0,1.432,.339,.138,'#cb9265',.141,8)
 b.pole(0,0,1.749,.248,.183,ink,.098,8)
 b.pole(0,0,1.749,.056,.195,bronze,.186,8)
 carved(b,[[0,1.98,0,.06],[0,2.148,-.064,.076],[0,2.093,-.241,.095],[0,1.857,-.382,.011]],m?red:jade,.056,5,2)
 for(let k of scale){
  let a=[.336*k,1.376,0],j=[.433*k,.981,.148]
  jewel(b,...a,.17,.11,.16,bronze,7,3)
  beam(b,a,j,.114,dark,.113,5)
  beam(b,j,[k*.355,1.123,.357],.109,dark,.071,6)
 }
 // A staff with a horsehair tassel and a wood-faced round shield.
 b.pole(-.357,.366,-.003,3.274,.035,wood,.037,5)
 b.pole(-.357,.366,2.857,.251,.068,red,.039,5)
 b.pole(-.357,.366,3.102,.311,.061,bronze,.004,6)
 let cx=.32,h=1.016
 let center=[cx,h,.563]
 for(let j=0;j<14;j++){
  let p=(u,r,d)=>[cx+r*cos(TAU*u/14),h+r*sin(TAU*u/14),d]
  b.quad(p(j,.541,.409),p(j+1,.541,.409),center,center,m?cherry:jade,1,skin.wood)
  beam(b,p(j,.531,.416),p(j+1,.531,.416),.045,bronze,.045,4)
  if(j%2===0)beam(b,p(j,.49,.417),p(j,.163,.539),.021,bronze,.024,3)
 }
 jewel(b,...center,.139,.119,.07,bronze,7,4)
}
const jade='#194338'
function screen(b){
 b.clad(skin.brick,0,-21.37,0,15.775,21.167,9.753,stone,.881,.904)
 b.clad(skin.wall,0,-.274,0,14.613,.269,9.38,'#938469')
 b.clad(skin.wood,0,-.724,4.571,14.581,.453,.274,wood)
 for(let i=-2;i<=2;i++){
  b.clad(skin.wood,i*3.352,-6.821,4.619,.298,6.592,.336,cherry)
  b.prism(i*3.352,-.848,4.686,.494,.368,.374,bronze)
 }
 for(let k of scale){
  b.pole(k*6.344,3.924,-.072,1.577,.128,wood,.119,7)
  b.pole(k*6.344,3.924,1.327,.471,.146,bronze,.147,6)
 }
 for(let j=0;j<7;j++){
  let x=(j-3)*2.043
  let r=1.338+.89*cos(j*.906)
  beam(b,[x,.011,-3.536],[x-.531,r,-3.236],.094,wood,.073)
  beam(b,[x-.939,.014,-3.419],[x+.263,r,-3.236],.097,wood,.074)
 }
}
export function campModels(make,id){
 if(id!==6)return
 make('watchShu',lookout)
 make('paradeShu',screen)
 for(let i=0;i<4;i++)make('shuTent'+i,b=>shelter(b,i))
 for(let i=0;i<2;i++)make('shuGuard'+i,b=>shield(b,i))
}

const mounts=[
 // s, lateral, nominal size, upper surface relative to centreline, turn
 [4199,20.171,1.193,-.114,.321],
 [4332,18.327,1.053,.279,-.341],
 [4439,-24.531,1.225,4.27,.227],
 [4527,22.295,1.619,.9,.181],
 [4664,-20.468,1.283,3.253,.473],
 [4781,18.169,.994,-.37,.143],
 [5013,-19.457,1.141,4.781,-.043]
]
const tents=[
 [4225,21.193,1.011,-.08,.338],[4243,20.724,1.106,.947,.27],[4259,20.434,1.101,1.103,.195],
 [4277,20.358,1.19,.391,.152],[4311,22.477,1.314,.062,.066],
 [4372,-36.723,1.156,5.547,-.044],[4407,-28.634,1.181,5.42,-.077],[4427,22.663,1.072,-1.76,.175],
 [4498,-20.231,1.211,6.295,.194],[4519,-21.794,1.182,6.374,.122],
 [4537,-19.215,1.144,4.427,.359],[4556,-22.384,1.264,4.841,-.024],
 [4519,-41.481,1.577,22.181,.096],[4543,-40.386,1.48,23.536,.118],
 [4587,-38.989,1.689,20.521,.238],[4643,-21.794,1.191,8.024,.159],
 [4699,18.696,1.053,.386,.083],[4715,21.077,1.169,.239,-.207],[4736,19.522,1.027,-.823,-.095],
 [4898,-21.437,1.061,6.513,.124],[4912,-20.481,1.095,5.497,.145],
 [4941,-22.748,1.363,8.742,.268],[5008,21.555,1.319,.368,-.261]
]
function pick(o,s,x,m,g,a){
 let k=Math.sign(x),q=o.t.sample(s,x)
 let base=orient(q,a*k,k)
 base.y=o.t.sample(s).y+g
 o.reserved.push({...q,radius:8.09*m})
 return {p:(x,h,z)=>local(base,x*m,h*m,z*m),q:base,yaw:-base.heading,k,m,s}
}
function review(o,s,x,m,g,a,t,intense=false){
 let {q,p,yaw,k}=pick(o,s,x,m,g,a)
 const {at}=o
 at('paradeShu',q,yaw,m)
 if(intense)o.flag({...p(k*5.961,0,-2.03),heading:q.heading},k,m*.977,s)
 for(let i=0;i<(intense?2:1);i++){
  for(let j=0;j<6-i;j++){
   let side=(j-2.489+i*.5)*1.862
   let seat=p(side,.002,3-i*2.142)
   at('shuGuard'+(i+t)%2,seat,yaw-.109*k+(i+j)%3*.049,m*(1.183+.071*cos(j*4.917)))
  }
 }
}
function breastwork(o,a,z,k,h){
 let {t,terrain,reserved}=o
 const R=rng(2034+z)
 piece(o,'stakes'+a,b=>{
  const post=(s,h,r=2.476)=>{
   let p=t.sample(s,k*(t.sample(s).width+r));return [p.x,p.y+h,p.z]
  }
  let n=Math.round((z-a)/1.642)
  for(let i=0;i<=n;i++){
   let s=a+(z-a)*i/n,m=h*(.895+R()*.207),[x,y,d]=post(s,0),g=terrain.at(x,d)
   let low=Math.min(g-1.35,y-.455)
   if(i%3===0)reserved.push({x,y,z:d,radius:2.794})
   b.pole(x,d,low,y+m-low,.304,burnt,.243,6,skin.wood)
   b.pole(x,d,y+m,.516,.246,silk,.013,6)
   b.pole(x,d,y+m-.426,.13,.282,dark,.282,6)
   if(i===n)continue
   let v=a+(z-a)*(i+1)/n
   for(let h0 of [.291,h*.72]){
    beam(b,post(s,h0,2.304),post(v,h0,2.304),.138,wood,.133,5,skin.wood)
   }
   b.quad(post(s,h*.661),post(v,h*.661),post(v,-.711),post(s,-.711),i%2?nut:wood,.881,skin.rail)
  }
 })
}
export function camp(o){
 const {at,t}=o
 for(let c of mounts){
  let {q,yaw,p,m,k,s}=pick(o,...c)
  at('watchShu',q,yaw,m)
  at('shuGuard0',p(-1.734,11.493,1.759),yaw+.671,m*1.34)
  at('shuGuard1',p(1.699,11.493,1.783),yaw-.512,m*1.38)
  if(s===4199||s===4664||s===5013)o.flag({...p(-2.81,11.422,3.476),heading:q.heading},k,.73*m,s)
  at('resident2',p(.184,6.722,2.177),yaw-.072,m)
 }
 for(let i=0;i<tents.length;i++){
  let {q,p,yaw,m,s,k}=pick(o,...tents[i])
  at('shuTent'+([1,3,0,0,2,0,1,2,3,0,1,2,0,3,0,2,2,0,3,0,1,2,1][i]),q,yaw,m)
  if(Math.abs(tents[i][1])>30)continue
  if(i%3===0)at('balesShu',p(3.217,.031,3.996),yaw+.318,m*.91)
  if(i%3===1)at('shuGuard1',p(2.34,.037,4.238),yaw+.283,m)
  at('resident'+(i%5),p(-1.07,.043,4.675),yaw-.654,m*1.056)
 }
 for(let c of [[4294,19.595,1.172,1.097,.083,0],[4351,18.612,1.07,1.346,.043,1],[4463,-19.651,1.183,3.761,-.173,0],
 [4479,18.271,1.027,.972,.072,1],[4561,18.931,1.071,.164,.111,1,true],[4597,-19.037,1.219,3.736,-.118,1],
 [4627,19.286,1.161,1.013,.014,0,true],[4679,-21.883,1.333,6.131,-.08,0],
 [4802,-18.943,1.166,3.145,-.124,1],[4819,-19.712,1.179,3.52,.043,0],[4836,-19.553,1.176,4.714,.106,1],
 [4851,-19.221,1.047,3.314,.241,0,true],[4976,-19.673,1.294,2.924,.28,1]])review(o,...c)
 for(let c of [[4218,4283,1,1.771],[4282,4326,-1,1.18],[4405,4451,1,1.65],[4491,4616,-1,1.681],[4645,4689,1,1.517],[4701,4751,-1,1.974],[4792,4876,-1,1.461],[4893,4947,-1,2.54],[4975,5007,1,1.343]])breastwork(o,...c)
 for(let [s,k,m] of [[4214,1,1.045],[4264,1,.986],[4367,1,1.397],[4401,-1,1.071],[4443,1,1.073],[4487,1,1.333],[4487,-1,1.329],[4685,1,.986],[4752,-1,1.078],[4891,-1,1.114],[5001,-1,1.072]]){
  let p=t.sample(s,k*(s===4401?20.61:13.68))
  p.y=o.terrain.at(p.x,p.z)+.132
  o.flag(p,k,m,s)
  o.reserved.push({...p,radius:1.731*m})
 }
}
