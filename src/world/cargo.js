// 压舱小景。成捆货绳、陶罐、藤箱和木石碇都压在舷内托木上。
// 吊绳沿肋骨下落，固定在横木一侧。舱门前后预留净空。
import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {carved,chain,beam,relief,jewel,ovalArc} from './toolkit.js'
import {buildPart} from './movingPart.js'
import {wellOfLight} from './sunbeams.js'
const {cos,sin,max}=Math
const walnut='#603c2c',wood='#b56931',dark='#292324',bronze='#a9753b',rope='#c0954a',fibre='#f7ca75',cord='#69503a',jade='#77c4b8',seal='#b7422a',clay='#b06c45',rim='#dbe7bc',storm='#174f50'
const sides=[-1,1]
function rack(b){
 b.clad(skin.wood,0,-.381,0,5.815,.395,1.915,walnut)
 for(let x of [-2.74,-1.428,1.658,2.74]){
  b.clad(skin.wood,x,-2.04,-.77,.237,5.29,.224,wood)
  beam(b,[x,-.315,.74],[x,-1.754,-.669],.147,wood,.153,5,skin.wood)
  b.prism(x,-.386,.959,.191,.428,.046,bronze)
 }
 for(let y of [.146,.374]){
  b.clad(skin.wood,0,y,.882,5.873,.133,.13,wood)
  b.prism(0,y+.112,.954,5.88,.027,.022,fibre)
 }
}
function cask(b,x,y,z,r,h,c,lid){
 const a=[[0,.6],[.052,.632],[.119,.58],[.249,.711],[.52,.938],[.688,1],[.766,.968],[.847,.848],[.918,.571],[.944,.429],[.98,.45],[1,.487],[1.02,.474],[1.029,.313],[.913,.317]]
 const v=(j,u,f=1)=>[x+cos(TAU*u)*a[j][1]*r*f,y+a[j][0]*h,z+sin(TAU*u)*a[j][1]*r*f]
 relief(b,(t,u)=>v(Math.round(t*(a.length-1)),u),a.length-1,16,t=>t<.111?cord:t<.701?c:t<.836?storm:rim,0,(t,u)=>.647+sin(t*PI)*.293+.234*sin(TAU*u+.381))
 for(let t of [.294,.715,.786]){
  const j=Math.round(t*(a.length-1))
  chain(b,Array.from({length:17},(_,i)=>v(j,i/16,1.006)),t>.77?rim:bronze,.016,3)
 }
 if(!lid)b.pole(x,z,y+.911*h,.02,.324*r,dark,0,14)
 else {
  b.pole(x,z,y+1.02*h,.093,.482*r,cord,.55*r,13)
  b.pole(x,z,y+1.043*h,.016,.532*r,fibre,.512*r,13)
 }
 for(let k of sides)carved(b,[v(8,k>0?0:.5),[x+k*r*.929,y+h*.958,z],[x+k*r*1.068,y+h*.863,z],v(6,k>0?0:.5)],bronze,.033,5,3)
}
function crates(b){
 rack(b)
 for(let [x,y,w,h,c] of [[-1.66,0,1.911,1.37,wood],[-1.52,1.379,1.452,.837,walnut],[.241,0,1.663,.933,wood]]){
  b.clad(skin.wood,x,y,0,w,h,1.57,c)
  for(let u of sides){
   for(let x0 of [x+u*w*.38,x+u*w*.38-.058])
    chain(b,[[x0,y+.126,.81],[x0,y+h,.81],[x0,y+h,-.79],[x0,y,-.81]],x0===x+u*w*.38?cord:rope,.049,5)
   b.clad(skin.wood,x,y+h*(.5+u*.431),.782,w+.006,.125,.053,bronze)
  }
  const m=.26*h
  b.quad([x-m,y+.46*h,.797],[x,y+.77*h,.797],[x+m,y+.46*h,.797],[x,y+.19*h,.797],seal,1)
  ovalArc(b,x,y+h*.473,.803,m*.571,m*.55,fibre,.022,0,TAU,10)
 }
 cask(b,.16,.941,-.077,.457,.846,clay,false)
 cask(b,1.96,.031,-.043,.789,1.778,jade,true)
}
function jars(b){
 rack(b)
 for(let [i,r] of [.532,.704,.493,.643].entries())cask(b,(i-1.5)*1.321,.03,-.066,r,r*(i%2?2.486:2.206),[jade,rim,storm,clay][i],i%2)
 let R=rng(63612)
 // 一圈柔绳拢住几只货罐。每段都随高度向两端抽紧。
 for(let i=0;i<3;i++){
  let z=.768+.078*R(),h=.826+i*.258
  chain(b,[[-2.764,h+.381,-.712],[-2.674,h+.188,.533],[-2.186,h,z],[-.421,h-.124,z+.081],[1.818,h+.012,z],[2.743,h+.212,.322],[2.767,h+.237,-.733]],i%2?cord:fibre,.034,4)
 }
}
function wicker(b){
 rack(b)
 for(let x of [-1.984,0,1.948]){
  const h=x===0?1.209:1.782
  let at=(u,v,k=1)=>{
   let d=.751*(.89+.195*sin(v*PI))*k
   return [x+d*cos(u*TAU),v*h,d*sin(u*TAU)]
  }
  relief(b,(v,u)=>at(u,v),8,14,(v,u)=>v===1?bronze:wood,skin.cloth,(v,u)=>.73+.31*cos(u*TAU)+.151*v)
  for(let i=0;i<12;i++)chain(b,Array.from({length:8},(_,l)=>at(i/12,l/7,1.014)),i%3?cord:rope,.024,3)
  for(let j of [.127,.33,.464,.772,.941])chain(b,Array.from({length:15},(_,l)=>at(l/14,j,1.023)),j>.894?fibre:rope,.023,3)
  b.pole(x,0,h-.099,.189,.754,rope,.672,14)
  b.pole(x,0,h-.063,.077,.773,cord,.765,14)
  b.pole(x,0,h+.073,.063,.591,fibre,.371,14)
 }
}
function anchor(b){
 const points=[[0,0,0,.211],[0,-1.784,.153,.243],[0,-4.63,.331,.167],[0,-5.43,.381,.28]]
 carved(b,points,walnut,.24,9,4,skin.wood)
 ovalArc(b,0,.22,0,.42,.578,rope,.123,0,TAU,21)
 for(let k of sides){
  const tip=[k*1.943,-3.961,.362]
  carved(b,[[0,-5.21,.36,.364],[k*.864,-5.084,.282,.24],[k*1.529,-4.674,.34,.184],[...tip,.028]],wood,.238,8,4,skin.wood)
  beam(b,[k*1.499,-4.656,.323],tip,.241,bronze,.019,7)
  chain(b,[[k*.927,-1.329,.122],[k*.731,-.78,.218],[k*.112,-.21,.277]],rope,.062)
 }
 b.prism(0,-1.593,.194,3.588,.532,.699,'#676350',.791,1,skin.rock)
 for(let x of [-1.41,-.56,.56,1.41])
  b.prism(x,-1.607,.194,.119,.567,.745,bronze)
 for(let i=0;i<19;i++){
  let y=-.349-i*.084-(i<6?0:i<12?.619:3.015)
  b.pole(0,.123-.041*y,y,.081,i>11?.319:.277,i%3?cord:fibre,.272,9)
 }
}
export function cargo(o,stations){
 const t=o.t,R=rng(30483)
 const freight=[crates,jars,wicker].map((draw,i)=>buildPart(o,'keelGoods'+i,draw,o.wood,102))
 const hook=buildPart(o,'keelDing',anchor,o.wood,152)
 const place=(i,k,f,x=1.52,h=-.277)=>{
  const s=mix(stations[i],stations[i+1],f),p=t.sample(s)
  return t.sample(s,k*(max(p.left,p.rightEdge)+x),h)
 }
 let shafts=[]
 for(let i=0;i<13;i++){
  for(let k of sides){
   const c=(i+(k>0?7:0))%5
   for(let f of c===3?[.187,.387,.604]:c===4?[.354]:c===1?[.236,.412,.643,.815]:[]){
    let p=place(i,k,f)
    const shape=(Math.round(f*43)+i+(k>0?1:0))%3
    o.at(freight[shape],p,-p.heading-k*PI/2,.812+R()*.124,1.051+.887*R(),.881)
   }
   if((i+(k>0?1:4))%4===0){
    const p=place(i,k,.503,2.971,8.563)
    o.at(hook,p,-p.heading-k*1.51,1.104,1.052,1.06,.076*k)
    // 吊索转过舷板后绑在中柱。
    let joint=o.model.hullHanger||buildPart(o,'hullHanger',b=>{
     const a=[[.005,.72,0],[.031,2.646,.084],[.093,2.951,-.18],[-.067,2.79,-.558],[-.188,1.33,-.701]]
     carved(b,a,rope,.088,5,4)
     for(let y of [1.12,1.33,2.679])jewel(b,0,y,.04,.119,.113,.156,bronze,6,4)
    },o.wood,151)
    o.at(joint,p,-p.heading-k*1.51,1.104,1.052,1.06,.076*k)
   }
   if((i+(k>0?1:0))%2===0){
    for(let [f,tag,r] of [[.811,i%3?'fanred':'fanwhite',1.619],[.737,'kelp',.912],[.118,i%3===1?'fanred':'fanblue',1.27]]){
     const p=place(i,k,f,1.855,-.594)
     o.at(tag,p,-p.heading-k*1.165,r*.697,r*1.062,r*.545)
    }
   }
  }
  if(i===0||i===2||i===6||i===8||i===11||i===12){
   const k=i%4===0?1:-1
   shafts.push([t.sample(stations[i]+10),k*4,0,16.621,3.142+3*R(),3.451,-k*(3.83+R()*3.12),-2.137])
  }
 }
 wellOfLight(o,shafts,'#fff2c1',.119)
}
