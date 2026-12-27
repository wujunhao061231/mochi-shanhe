// 两枚八角风铎用同一套莲瓣和回纹。上铎悬在跳台的悬臂下，
// 下铎从第六座券门中央垂下。只在赛车经过时摆动，车前方留空。
import {PI,TAU} from '../util.js'
import {bellInk} from './chimeInk.js'
import {beam,carved,jewel,chain,ovalArc} from './toolkit.js'
import {skin} from '../craft.js'
import {colours} from './sluiceTower.js'
import {hanging} from '../paths/echoPass.js'
import {buildPart,articulate} from './movingPart.js'
import {local} from '../portals.js'
import {icicle} from './hoarfrost.js'
const {dark,stone,tile,ice,gold,glint,red,hot,bronze,teal,ebony,wood}=colours
const {cos,sin,exp,max}=Math,pair=[-1,1]
function windBell(b){
 const ring=(amp,h,u)=>[cos(u)*amp,h,sin(u)*amp]
 let y=-.41,r=.046
 for(let [k,w,c] of [[-.491,.251,gold],[-.656,.32,bronze],[-.669,.627,teal],[-.788,.718,gold],
  [-.926,.721,dark],[-.991,.794,gold],[-1.262,.866,bronze],[-1.323,.876,glint],
  [-1.39,.846,teal],[-2.112,.995,teal],[-2.151,1.012,gold],[-2.244,1.173,bronze],
  [-2.299,1.183,glint],[-2.427,1.397,gold],[-2.522,1.381,bronze],[-2.499,1.27,dark],
  [-2.212,1.012,wood],[-1.955,.89,ebony],[-1.144,.685,bronze],[-.834,.018,dark]]){
  b.pole(0,0,y,k-y,r,c,w,16);y=k;r=w
 }
 ovalArc(b,0,-.279,0,.216,.316,gold,.058,0,TAU,18)
 for(let i=0;i<8;i++){
  const a=TAU*i/8
  for(let k of pair){
   let p=[[-2.098,.994,0,.013],[-1.936,.969,.156,.049],[-1.733,.942,.264,.044],[-1.582,.928,.222,.054],[-1.489,.912,.111,.043],[-1.412,.894,0,.013]]
   chain(b,p.map(([y,l,d,w])=>ring(l,y,a+k*d).concat(w)),gold,.038,4)
  }
  jewel(b,...ring(.933,-1.718,a),.073,.144,.076,glint,7,5)
  jewel(b,...ring(.846,-1.133,a),.098,.099,.082,bronze,7,4)
  for(let k=0;k<4;k++)jewel(b,...ring(1.162,-2.242,a+k*PI/16),.051,.06,.058,dark,5,4)
 }
 b.pole(0,0,-2.841,1.932,.034,dark,.064,9)
 jewel(b,0,-2.615,0,.241,.229,.241,bronze,11,7)
 b.pole(0,0,-3.126,.334,.031,red,.072,7)
 for(let k of pair){
  const p=[[-.69,-3.61,.071],[-.46,-3.33,.132],[0,-3.139,.162],[.46,-3.33,.132],[.69,-3.61,.071]]
  for(let i=0;i<4;i++){
   const m=v=>[v[0],v[1],k*v[2]],low=v=>[v[0]*.736,v[1]-.317,k*v[2]*.561]
   b.quad(m(p[i]),m(p[i+1]),low(p[i+1]),low(p[i]),i===1?hot:red)
   beam(b,m(p[i]),m(p[i+1]),.022,gold,.023,4)
  }
 }
 b.pole(0,0,-3.75,.592,.127,gold,.056,8)
 jewel(b,0,-3.756,0,.162,.141,.166,teal,9,5)
 b.pole(0,0,-4.231,.362,.099,hot,.026,7)
}
function boom(b){
 const x=-10.926
 for(let z of pair){
  b.clad(skin.wall,x,-3.34,z*1.294,2.382,5.021,2.201,stone,.91,.797)
  b.prism(x,1.428,z*1.294,1.877,.251,1.857,ice)
  b.pole(x,z*1.294,1.51,9.628,.617,red,.417,12,skin.wood)
  for(let y of [1.522,2.011,8.322,10.164,10.987]){
   b.pole(x,z*1.294,y,.116,.64,gold,.648,12)
   b.pole(x,z*1.294,y+.111,.191,.64,teal,.631,12)
  }
  beam(b,[x,7.336,z*1.294],[-6.08,10.792,0],.324,wood,.357,8,skin.wood)
  beam(b,[x,7.274,z*1.294],[-11.676,10.976,z*.112],.254,wood,.192,8,skin.wood)
  b.clad(skin.wood,x,10.337,z*1.1,1.513,.461,3.416,teal)
 }
 b.roof(x,11.397,0,4.751,5.641,1.519,ice,gold,true,.247)
 b.clad(skin.wood,-8.181,10.693,0,9.712,.714,1.186,wood)
 b.clad(skin.lintel,-8.198,11.141,0,9.722,.341,1.352,teal)
 b.prism(-8.156,11.48,0,9.85,.144,1.441,ice)
 for(let i=0;i<7;i++){
  const v=-7.526+i*.606
  icicle(b,v,11.523,.723,.046+.033*cos(i),.142+.454*(.53+.43*sin(5*i)),.02,.024,true,true)
 }
 carved(b,[[-4.527,11.277,0,.314],[-3.427,11.293,0,.264],[-3.171,11.717,0,.167],[-3.558,11.987,0,.062]],gold,.137,6,3)
 b.pole(-5.16,0,10.254,.487,.135,bronze,.183,10)
}
function cleat(b){
 // 只在桥底高处悬挂，不让铁索落进车道。
 b.pole(0,0,-.186,1.681,.117,bronze,.121,8)
 for(let f of pair){
  beam(b,[0,.41,0],[f*3.133,7.421,0],.088,dark,.111,7)
  for(let z of pair)beam(b,[0,.44,0],[f*2.113,7.834,z*2.5],.066,bronze,.086,6)
 }
 for(let j=0;j<6;j++){
  let h=1.121+1.085*j
  ovalArc(b,0,h+.454,0,.336,.663,j%2?gold:bronze,.083,0,TAU,12)
  jewel(b,0,h-.071,0,.21,.221,.21,teal,7,5)
 }
 b.pole(0,0,7.227,2.307,.173,bronze,.473,12)
 b.pole(0,0,8.837,.826,1.473,tile,1.68,12)
}
export function pairedEaves(o,release){
 const top=o.t.sample(hanging.bell),lower=o.t.sample(hanging.answer,0,0,{},7)
 const rack=buildPart(o,'duoBo',boom),link=buildPart(o,'duoZhui',cleat)
 const bronzeBell=buildPart(o,'yinDuo',windBell)
 const high=local(top,-5.16,10.32,0),low=local(lower,0,15.106,1.546)
 o.at(rack,top,-top.heading,1)
 o.at(link,low,-lower.heading,1)
 const paint=bellInk(o,high,low,release)
 const first=articulate(o,bronzeBell,high,-top.heading),last=articulate(o,bronzeBell,low,-lower.heading,1.491)
 return (r,s,soft)=>{
  if(s<6840||s>7800&&s<10526||s>11423){paint(r,s,true,9,9);return}
  let one=99,two=99
  for(let a of r.actors){
   const h=a.roadArt
   if(h?.highBell)one=Math.min(one,r.t-h.highBell.t)
   if(h?.lowBell)two=Math.min(two,r.t-h.lowBell.t)
  }
  paint(r,s,soft,one,two)
  for(let i of [0,1]){
   const d=i?two:one,age=max(0,d)
   const shake=soft?0:sin(age*10.83)*.408*exp(-age*1.186)
   const tilt=soft?.037:sin(r.t*1.836+i)*.082+shake
   if(i)last(low,-lower.heading,1.491,tilt,tilt*.531)
   else first(high,-top.heading,1,tilt,tilt*.429)
  }
 }
}

