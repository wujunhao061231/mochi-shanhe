// 龙脊山寨晒秋。桥两边的挑台分别摆红椒、南瓜、玉米和稻谷。
// 竹匾用顺篾、斜篾和捆扎过的外箍围成，所有谷物都放在匾里。
import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {rng} from '../data.js'
import {beam,relief,chain} from './toolkit.js'
import {buildPart,articulate} from './movingPart.js'
const {sin,cos,sqrt,abs,pow,min,max}=Math
import {fan} from '../paths/riceFan.js'
const black='#372520',umber='#613823',burnt='#934425',reed='#ca8a40',straw='#efbd68',flour='#ffe3a0',green='#486734'
const vermilion='#c9280e',ox='#831d0c',indigo='#163544',cyan='#36887b'
const xy=(r,t,h=0)=>[r*cos(t),h,r*sin(t)]
function hoops(b){
 relief(b,(t,u)=>xy(t*2.04,u*TAU,-.133+.145*t*t),2,40,(t,u)=>((u*40)|0)%3?umber:burnt,skin.wood)
 for(let j=-12;j<=12;j++){
  const d=j*.151,l=2*sqrt(1-d*d*.25)
  for(let k of [0,1]){
   let slab=(x,j)=>{const y=d+(j-.5)*.129,h=-.117+.039*(x*x+y*y)+k*.023
    return k?[y,h,x]:[x,h,y]}
   b.quad(slab(-l,0),slab(-l,1),slab(l,1),slab(l,0),j%3===0?straw:reed,.763,skin.wood)
  }
 }
 for(let [r,h,c,w] of [[1.754,-.165,black,.093],[1.957,-.079,umber,.094],[2.037,.212,straw,.072],[1.932,.187,reed,.042],[2.052,.112,black,.029]]){
  const z=Array.from({length:41},(_,i)=>xy(r,i*TAU/40,h))
  chain(b,z,c,w,5)
 }
 relief(b,(t,u)=>xy(1.96+.09*t,u*TAU,-.106+.314*t),1,64,(t,u)=>(u*64|0)%2?reed:straw,skin.wood)
 for(let j=0;j<24;j++){
  const u=j*TAU/24
  const x=xy(1.927,u,-.114),p=xy(2.111,u,.163)
  beam(b,x,p,.034,black,.044,4)
  beam(b,p,xy(1.934,u,.27),.042,j%6?reed:cyan,.029,5)
 }
}
function hot(b,x,y,z,size,angle,c){
 let place=(dx,dy,dz,r)=>[x+size*(dx*cos(angle)-dz*sin(angle)),y+dy*size,z+size*(dx*sin(angle)+dz*cos(angle)),size*r]
 chain(b,[place(0,0,0,.091),place(.06,.04,.116,.099),place(.01,.07,.295,.077),place(-.136,.071,.469,.04),place(-.153,.091,.631,.006)],c,.06,5)
 beam(b,place(0,.016,.026,0),place(-.047,.059,-.11,0),.061,green,.015,5)
}
function fruit(b,i){
 hoops(b)
 const R=rng(9144+i*55)
 if(i===2){
  for(let j=0;j<11;j++){
   let [x,y,z]=j<3?xy(.472,TAU*j/3,.357):xy(1.298,TAU*j/8,.448)
   let r=.416+.079*R()
   const col=j%3?j%2?'#f17e14':'#eaaa28':'#ce5411'
   relief(b,(v,u)=>{
    const a=u*TAU,m=r*sin(v*PI)*(.948+.066*cos(9*a+.15*v))
    return [x+m*cos(a),y+r*.834*cos(v*PI),z+m*sin(a)]
   },6,27,col,0,(v,u)=>.72+.224*cos(v*PI)+.172*cos(9*u*TAU))
   beam(b,[x,y+r*.751,z],[x-.066,y+r*1.173,z+.038],.077,green,.038,6)
  }
 }else{
  let cols=i===1?[ox,'#b61e0e',vermilion,'#fc4721']:['#946119',reed,straw,'#ffcc47']
  relief(b,(v,u)=>xy(v*1.787,u*TAU,.123+.275*(1-v*v)+.026*sin(8*u*TAU)),4,24,(v,u)=>cols[~~(R()*3)],0,()=>.721+.21*R())
  const n=i?86:159
  for(let j=0;j<n;j++){
   const d=sqrt((j+.5)/n),t=2.39996*j+R()*.435
   let [x,y,z]=xy(d*1.635,t,.196+.284*(1-d*d)+R()*.043)
   if(i===1)hot(b,x,y,z,.67+R()*.432,PI/3+t+R()*PI,cols[1+~~(3*R())])
   else{
    let s=R()*TAU,dx=.119*cos(s),dz=.119*sin(s)
    const c=R()>.65?flour:cols[1+~~(3*R())]
    b.quad([x-dx,y,z-dz],[x+dz*.49,y+.063,z-dx*.49],[x+dx,y+.074,z+dz],[x-dz*.51,y+.054,z+dx*.51],c)
   }
  }
 }
}
function frame(b){
 for(let z of [-1.039,1.039]){
  b.clad(skin.wood,0,-.416,z,9.5,.342,.263,black)
  for(let k of [-1,1]){
   b.clad(skin.wood,k*2.186,-4.353,z,.371,4.22,.257,umber)
   beam(b,[2.227*k,-3.982,z],[-2.217*k,-.46,z],.105,black,.1,6)
   beam(b,[2.261*k,-2.402,z],[4.367*k,-.343,z],.132,umber,.134,7)
  }
 }
 for(let i=-8;i<=8;i++)b.clad(skin.wood,.381*i,-.113,0,.369,.173,3.594,i%3?umber:'#89442a')
 for(let k of [-1,1]){
  for(let j of [-1,1]){
   beam(b,[2.426*k,0,1.249*j],[2.267*k,2.439,0],.123,umber,.131,7)
   for(let h of [2.02,2.114,2.234])beam(b,[k*2.267,h,0],[k*2.267,h+.097,0],.264,h===2.114?red:reed,.264,9)
  }
  beam(b,[1.851*k,2.43,0],[2.743*k,2.43,0],.153,black,.154,9)
  beam(b,[2.502*k,2.43,0],[2.641*k,2.43,0],.227,reed,.227,9)
  for(let z of [-.634,.136,.865]){
   const cob=(x,y,h,r,col)=>{
    relief(b,(u,v)=>[x+r*cos(TAU*v)*sin(u*PI)**.49,y+.188-u*h,z+r*sin(TAU*v)*sin(u*PI)**.49],6,7,col,0,(u,v)=>.93+.216*cos(TAU*v*4))
    beam(b,[x,y+.197,z],[2.342*k,2.288,0],.025,reed,.019,4)
    for(let d of [-1,1])beam(b,[x,y+.257,z],[x+.182*d,y+.56,z-.147],.075,straw,.008,5)
   }
   cob(2.517*k,1.882,.873,.119,'#ffb421')
   cob(2.698*k,1.633,.767,.119,straw)
  }
 }
}
const red='#b83416'
const standAt=[
 [6823,-1,.974,2],[6843,-1,.918,1],[6860,1,1,0],
 [6881,-1,1.269,0],[6899,-1,1.133,1],[6916,-1,1.226,2],
 [6931,1,1.096,1],[6948,1,1.321,0],
 [6987,-1,1.178,0],[7008,-1,1.154,1],[7028,1,1.144,0],
 [7049,-1,1.008,2],[7064,-1,.92,1],[7081,-1,.876,0]]
export function drying(o){
 const base=buildPart(o,'trayStand',frame,o.wood,211)
 const discs=[0,1,2].map(i=>buildPart(o,'trayFruit'+i,b=>fruit(b,i),o.wood,204))
 const trays=[]
 const {t}=o
 for(let [s,k,size,id] of standAt){
  let p=t.sample(s)
  const x=k*((k>0?p.rightEdge:p.left)+4.647*size)
  let b=t.sample(s,x,-.342)
  // 支架下方连接桥体，竹匾沿横梁转动，不与车道重合。
  let q=t.sample(s,x,-.342+2.43*size)
  if(!o.clear.rim(q,size*3.173,0))continue
  o.at(base,b,-p.heading,size,size,size,p.bank,p.pitch)
  trays.push({s,k,id,q,head:-p.heading,sz:size,pose:articulate(o,discs[id],q,-p.heading,size)})
 }
 return (a,time,waves,fx)=>{
  for(let v of trays){
   const {s,q,k,id,sz,head}=v
   let force=0
   if(fx&&waves)for(let w of waves){
    const d=time-w.t-(s-w.s)/fan.speed
    if(s>w.s-26&&d>0&&d<1.217)force=max(force,sin(min(1,d/.63)*PI)*.855+.41*sin(d*6.98)*sin(d*PI/1.217))
   }
   let angle=(id?.261:.476)+.084*cos(.38*s)+(fx?.032*sin(s+time*2.43):0)
   if(id===0&&fx)angle+=.317*force
   v.pose(q,head,sz,0,angle)
  }
 }
}
