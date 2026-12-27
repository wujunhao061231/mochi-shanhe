import * as T from 'three'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {mix,smooth,clamp,mod} from '../data.js'
import {local} from '../portals.js'
import {standards,fletch,iceMark} from '../iceHunt.js'
import {flagRun} from './glideTeam.js'
import {huntDisplay} from './whistlingFlight.js'
import {fabric} from './windSleeves.js'
import {articulate,buildPart,coord} from './movingPart.js'
import {beam,chain,jewel,relief,ovalArc,carved} from './toolkit.js'

const pale='#fff3ce',gold='#e3a445',shine='#ffd875',brocade='#c47729',rim='#702e21'
const red='#bf211e',silk='#ff3f1e',wine='#692039',pine='#1c7476',cyan='#45ecd7',blue='#12395a',slate='#2c414f'
const ink='#23171a',snow='#edfafc',both=[-1,1],dark='#432c2f'
const {sin,cos,abs}=Math
const hide={x:0,y:-3000,z:0}
function vane(b,x,y,z,k,top){
 const a=(u,v,d=0)=>[x+k*u,y+v,z+d]
 // Pair of recumbent cloud scrolls, with the lip turned in.
 for(const [u,v,scale] of [[.864,0,1],[.416,.547,.658],[1.423,.342,.739]]){
  const p=[]
  for(let i=0;i<=27;i++){
   let t=i/27,w=1.7*PI*t+.374,r=(.552-.46*t)*scale
   p.push(a(u+r*sin(w),v+r*cos(w),.114))
  }
  chain(b,p,top?gold:pine,.157*scale,5)
  chain(b,p.map(([x,y,z])=>[x,y+.013,z+.118*scale]),shine,.055*scale,5)
 }
 carved(b,[a(0,-1.129),a(.572,-.25),a(1.255,.185),a(1.89,.651),a(2.265,1.039)],gold,.103,7)
}
function post(b,x,k,n){
 b.clad(skin.wall,x,.153,0,2.567,.777,2.58,slate)
 b.clad(skin.brick,x,.682,0,2.071,.569,2.071,blue,1,.861)
 b.prism(x,1.001,0,2.041,.096,2.052,snow)
 b.pole(x,0,.914,12.97,.511,red,.319,16,skin.wood)
 for(const [y,r,h,c] of [[1.08,.764,.239,rim],[1.321,.716,.09,gold],[1.392,.648,.609,pine],[1.953,.625,.175,gold],[2.176,.53,.075,gold],[7.386,.445,.088,gold],[7.588,.452,.077,gold],[10.311,.636,.44,rim],[10.752,.651,.18,gold],[11.132,.512,.36,pine],[12.8,.555,.126,gold],[13.389,.414,.078,gold],[13.825,.426,.136,gold]]){
  b.pole(x,0,y,h,r,c,r,12)
 }
 for(let i=0;i<3;i++){
  let path=[]
  for(let j=0;j<=32;j++){
   let a=TAU*i/3+j*.217,r=.496-.0021*j
   path.push([x+r*sin(a),3.771+.104*j,r*cos(a)])
  }
  chain(b,path,i?gold:pale,.033,4)
 }
 for(let sign of both){
  const p=[x+k*.316,10.396,sign*.14],e=[x+k*2.663,-.37,sign*3.416]
  beam(b,p,e,.088,dark,.1,6,skin.wood)
  for(let h of [.36,.51,.624])jewel(b,...p.map((l,i)=>mix(l,e[i],h)),.147,.196,.14,gold,7,4)
 }
 b.pole(x,0,13.932,1.81,.081,gold,.058,7)
 for(let j=0;j<10;j++){
  const a=TAU*j/10
  carved(b,[[x,14.527,0],[x+.29*sin(a),14.188,.29*cos(a)],[x+.54*sin(a),13.804,.54*cos(a)],[x+.352*sin(a),13.079+.28*cos(a*3),.352*cos(a)]],j%3===0?silk:red,.138,6,2)
 }
 jewel(b,x,14.49,0,.323,.406,.323,shine,11,7)
 b.pole(x,0,14.765,1.468,.237,shine,.006,8)
 for(let sign of both)vane(b,x,10.474,.351,sign,sign===k)
 beam(b,[x,9.921,0],[x+k*1.683,9.683,0],.134,gold,.092,7)
 b.lantern(x+k*1.561,8.788,0,'#ff6423',1.836)
}
function cord(ax,x){
 return 9.69+1.571*(x/ax)**2
}
function cords(b,g,w){
 for(let sign of both){
  post(b,w*sign,sign,g.i)
  const p=[w*sign,10.7,.162],a=[w*sign,9.871,.162],z=[w*sign,12.714,.162]
  for(let off of [0,1]){
   const v=1.443+1.221*off
   const y=cord(w,w-v)
   beam(b,[sign*(w-v),y,0],off?z:a,.083,gold,.076,7)
  }
 }
 for(let i=0;i<41;i++){
  const x=(i/41*2-1)*w,d=((i+1)/41*2-1)*w
  for(let [h,z,c,r] of [[0,0,rim,.113],[.031,.091,gold,.061],[.292,0,dark,.058]]){
   beam(b,[x,cord(w,x)+h,z],[d,cord(w,d)+h,z],r,c,r,6)
  }
 }
 for(let i=-7;i<=7;i++){
  const x=w*i/8,h=cord(w,x),delta=abs(x-g.sky*g.k)
  if(delta<1.968)continue
  let high=x*g.k>0
  let color=high?red:pine
  let tip=.816+.244*sin(i*1.866)
  let w0=.5+.207*cos(3.21*i)
  if(i===0){jewel(b,0,h-.056,0,.295,.396,.254,shine);continue}
  let A=[x-w0,h,.128],B=[x+w0,h,.128],C=[x+.249,h-tip,-.2]
  b.quad(A,B,C,C,color,.97)
  beam(b,A,C,.043,gold,.034,5);beam(b,B,C,.043,gold,.034,5)
 }
 let topX=g.k*g.sky,topY=cord(w,topX)
 b.pole(topX,0,topY-.355,.49,.238,shine,.19,9)
}
// Silk panels meet at two poles. The rosette is embroidered on the
// moving sphere itself, so its orientation follows the swinging shot.
function tassel(b,high){
 const c=high?[red,silk,'#e63329',gold]:['#0b736b',cyan,'#1cbeb5',pale]
 const point=(t,u,f=0)=>{
  let a=t*PI,r=(1.237+f+.043*cos(10*u))*sin(a)
  return [r*cos(u),(1.219+f)*cos(a),r*sin(u)]
 }
 for(let j=0;j<10;j++){
  let u=j*TAU/10,v=u+TAU/10
  relief(b,(t,a)=>point(t,mix(u,v,a)),14,4,(t)=>c[j%2?2:0],0,(t,a)=>.843+.493*cos(t*PI)+.187*sin(a*PI))
  const edge=[]
  for(let i=0;i<=15;i++)edge.push(point(i/15,u,.012))
  chain(b,edge,c[3],.036,4)
 }
 for(let h of [0,1]){
  let x=h?1:-1
  b.pole(0,0,x*1.164-.052,.148,.263,shine,.221,12)
  jewel(b,0,x*1.278,0,.125,.179,.124,gold,10,6)
 }
 for(let sign of both){
  for(let j=0;j<8;j++){
   let a=j*PI/4
   const p=(x,y,h)=>[x*sin(a)+y*cos(a),x*cos(a)-y*sin(a),sign*h]
   let tip=p(1.016,0,.784),mid=p(.664,0,1.123),A=p(.543,.173,1.136),B=p(.543,-.173,1.136)
   const root=p(.267,0,1.264)
   b.quad(A,tip,mid,root,high?pale:shine,1.134)
   b.quad(B,tip,mid,root,high?gold:pale,1.215)
   beam(b,root,mid,.042,c[0],.044,5)
   jewel(b,...p(.841,.296,.879),.068,.073,.062,gold,7,4)
  }
  jewel(b,0,0,1.247*sign,.348,.348,.12,high?shine:pale,13,7,skin.lamp)
  jewel(b,0,0,1.354*sign,.164,.164,.065,high?red:pine,10,5)
 }
 if(high)for(let x of both){
  b.pole(x*.109,0,-1.714,.402,.026,gold,.026,5)
  b.pole(x*.109,0,-2.163,.528,.107,silk,.061,7)
 }
}
export function windGate(o){
 const fly=fabric(o),posts=[],movers=[]
 for(const g of standards){
  const f=o.t.sample(g.s),w=f.width+1.99
  const top=iceMark(o.t,g,true),base=iceMark(o.t,g,false)
  const h0=cord(w,top.x)
  const part=buildPart(o,'silkStandard'+g.i,b=>{
   cords(b,g,w)
  })
  const table=buildPart(o,'jadeStand',b=>{
   const x=0
   b.pole(x,0,-.415,.698,1.583,blue,1.231,12,skin.wall)
   b.pole(x,0,.232,.136,1.198,gold,1.196,12)
   b.pole(x,0,.331,.223,1.187,pine,.767,12)
   b.pole(x,0,.53,.106,.836,pale,.866,12)
   b.pole(x,0,.62,.302,.653,blue,.653,12)
   b.pole(x,0,.894,.083,.706,gold,.731,12)
  })
  const tea=o.t.sample(base.s,base.x)
  o.at(table,tea,-tea.heading)
  o.at(part,f,-f.heading)
  for(let k of both){
   const q=local(f,k*w,13.717,0)
   const data={k,x:k*w,q,f,h:g.k===k}
   data.strips=[0,1,2].map(j=>fly.cut(23,j===0?.674:.206,data.h?red:pine,j===2?gold:data.h?silk:cyan,6,true))
   posts.push(data)
   o.lights.push(local(f,k*(w+1.561),8.788,0))
  }
  for(const high of [true,false]){
   const {x,h,s}=high?top:base
   const root=o.t.sample(s),origin=local(root,x,h,0)
   const ball=buildPart(o,'brocadeBall'+(+high),b=>tassel(b,high))
   const move=articulate(o,ball,origin,-f.heading)
   const l=h0-h
   const swing=high?articulate(o,buildPart(o,'vermilionCord',b=>{
    b.pole(0,0,-1,1,.063,red,.063,7)
   }),local(f,x,h0,0),-f.heading,1):null
   movers.push({g,x,h,l,high,move,f:root,swing})
  }
 }
 fly.build()
 const flight=huntDisplay(o),glide=flagRun(o)
 return r=>{
  flight(r)
  glide(r)
  let s=mod(r.me.s,o.t.L),on=s>4360&&s<5680
  if(on){
   let tau=r.t
   for(let {k,x,f,h,strips} of posts){
    for(let [j,flap] of strips.entries()){
     for(let i=0;i<=flap.count;i++){
      let u=i/flap.count,t=tau*4+f.x*.15+1.06*j,u1=sin(7.367*u-t),u2=sin(10.437*u-t*.693)
      let p=local(f,x+k*(5.471*u+.44*u1*u),13.651-j*.516+(.695*sin(t*.381+3*u)+.423*u1-1.094)*u,(-4.17-j*.903+.916*u2)*u)
      flap.section(i,p,.924-.159*u,k*(.081*u+.694*u1*u))
     }
    }
   }
   for(let {g,x,h,l,high,move,f,swing} of movers){
    let u=0,ang=0
    for(let q of r.plumes||[]){
     if(q.g!==g||q.high!==high||q.drop>tau)continue
     let age=tau-q.drop
     let j=sin(10.34*age)*Math.exp(-age*3.7)
     ang+=j*.661;u+=Math.sin(PI*clamp(age/.781))*(q.slot?.37:1)
    }
    const phase=f.x*.176+tau*2.317
    const a=.093*sin(phase)+clamp(ang,-.76,.76)
    const p=high?local(f,x,h+l*(1-cos(a)),-l*sin(a)):local(f,x,h+.984*clamp(u),0)
    move(p,-f.heading+.318*sin(phase*.337)+.469*ang,1,.171*sin(phase*.62)+.37*ang,a)
    if(swing)swing(undefined,-f.heading,[1,l,1],0,a)
   }
  }
  fly.refresh(on)
 }
}
