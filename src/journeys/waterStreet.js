// 码头不止有商铺。靠水一层是能避雨的短廊、磴道和小栈，铺前有人摆碗、挂盏、撑伞。
// 弧形驳岸逐桩对齐路肩，临街建筑仍按真实宽度独立放置。
import {beam,chain,jewel} from '../world/toolkit.js'
import {piece} from '../world/fabrication.js'
import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {rng} from '../data.js'
import {beside} from './yards.js'
import {vase,bowl,throwPot,lampion,pattern,blue,ink,ash,gold,ebony} from './ceramic.js'
const {sin,cos,min,max,abs}=Math
const red='#a3452d',maple='#bc6435',reed='#c5a36a',gilt='#e7ab53',dark='#233852',wood='#784330',tile='#3b4a62',jade='#4c998a',rice='#f4d8ab',white='#deece4'
const sides=[-1,1]
function parasol(b,id){
 const c=[red,blue,rice][id],r=[2.73,2.11,2.556][id],h=[3.618,3.273,3.734][id]
 b.pole(0,0,-.13,h+.44,.088,wood,.046,8,skin.wood)
 b.pole(0,0,h+.055,.211,.093,gilt,.047,8)
 b.clad(skin.rock,0,-.23,0,.834,.613,.832,tile,1,.66)
 const q=(i,u,p=0,a=0)=>{
  const t=(i+p)*TAU/21
  const scallop=u*u*.071*sin(PI*p)
  return [r*u*sin(t),h+a-.608*u*u-.472*u-scallop,r*u*cos(t)]
 }
 for(let i=0;i<21;i++){
  for(let [u,v,col] of [[.001,.388,c],[.388,.792,i%3?c:id===2?white:maple],[.792,.825,gilt],[.825,.95,c],[.95,1,rice]]){
   for(let [l,h] of [[0,.5],[.5,1]])b.quad(q(i,u,l),q(i,v,l),q(i,v,h),q(i,u,h),col,.864+.214*cos(i*.371)+(i%2)*.1,skin.cloth)
  }
  chain(b,[q(i,0,0,-.036),q(i,.38,0,-.034),q(i,.8,0,-.031),q(i,1,0,-.004)],reed,.024,4)
  if(i%3===0){
   const t=q(i,.641)
   beam(b,[0,h-1.326,0],t,.021,wood,.021,4)
   let a=q(i,1,0,-.233)
   beam(b,q(i,1),a,.025,reed,.025,5)
   jewel(b,...a,.057,.19,.061,red,7,4)
  }
 }
 const hue=id===0?jade:id===1?red:blue
 b.clad(skin.wood,0,.639,.501,3.652,.226,1.398,wood)
 for(let d of sides){
  b.clad(skin.wood,1.494*d,0,.527,.191,.642,.943,ebony)
  b.clad(skin.wood,0,.742,.5+d*.667,3.681,.169,.093,reed)
 }
 for(let i=-2;i<=2;i++){
  if(id===0&&i!==0){
   for(let j=0;j<4-(i%2?2:0);j++)bowl(b,i*.701,.882+j*.142,.677,.339,.244,i%2?1:0,10)
  }else if(id===1){
   b.pole(i*.683,.616,.839,.421,.261,reed,.29,9,skin.wood)
   for(let j=0;j<4;j++)jewel(b,i*.682+.167*sin(j*1.721),1.224+(j===3?.17:0),.622+.123*cos(j*1.721),.13,.141,.143,j%2?maple:gilt,7,4)
  }else vase(b,i*.679,.882,.571,.286,1.112-.192*abs(i)+(i%2)*.091,(i+3)%3,11)
 }
 b.clad(skin.cloth,0,.178,1.206,2.87,.58,.023,hue)
 b.quad([-1.216,.273,1.226],[1.216,.273,1.226],[1.216,.68,1.226],[-1.216,.68,1.226],white,1,pattern,[0,0,.963,0,.963,1,0,1])
}
function shopfront(b,n){
 // 旧布幔遮住一部分暖窗，开口有高有低。棚下的竹帘用分段的篾条收口。
 const cloth=n===1?jade:n===0?red:blue
 const rise=n===2?.336:.011
 for(let k of sides){
  b.clad(skin.wood,k*4.319,0,6.289,.149,3.611+rise,.144,wood)
  beam(b,[k*4.319,2.693,6.262],[k*4.319,4.223,5.486],.078,ebony,.074,6)
  b.pole(k*4.318,6.289,3.463+rise,.383,.101,gold,.074,7)
  for(let d of [0,.231])b.pole(k*4.32,6.294,1.86+d,.121,.083,gold,.092,6)
 }
 b.clad(skin.wood,0,3.394+rise,6.311,9.463,.163,.184,wood)
 for(let i=0;i<7;i++){
  let x=-4.753+i*1.357
  let c=i%2?(n===2?'#395787':n===0?'#b95234':'#6d9682'):cloth
  const p=(u,v)=>[x+u*1.357,4.566+.039*sin(u*PI)-v*(1.043-rise)-.134*sin(PI*v),4.146+2.381*v]
  for(let j=0;j<3;j++)b.quad(p(0,j/3),p(1,j/3),p(1,(j+1)/3),p(0,(j+1)/3),c,.921+.127*j,skin.cloth,[0,.04,1,.04,1,.92,0,.92])
  const lip=(u,v)=>[x+1.356*u,3.527+rise-v*(.452+.136*sin(PI*u)),6.524+.067*v+.027*sin(PI*u)]
  for(let j=0;j<4;j++)for(let z of [0,.819]){
   let v=z||0,h=z?1:.82
   b.quad(lip(j/4,v),lip(j/4,h),lip((j+1)/4,h),lip((j+1)/4,v),z?reed:c,1.018,29,[j/4,v,j/4,h,(j+1)/4,h,(j+1)/4,v])
  }
 }
 if(n===2)for(let j=0;j<7;j++){
  const x=(j-3)*1.589,y=8.774,depth=2.86-.423*(j%3)
  for(let i=0;i<15;i++)b.clad(skin.wood,x,y-i*depth/15,4.676,1.469,depth/16,.051,i%2?reed:'#ae8b60')
  b.clad(skin.wood,x,y-depth,4.677,1.619,.161,.104,ebony)
  for(let d of sides)b.clad(skin.wood,x+.476*d,y-depth,4.725,.041,depth,.052,wood)
 }
}
function treePot(b){
 throwPot(b,0,0,0,1.569,1.267,[[.716,-.331,ink],[.781,.091,ash],[.718,.183,white,pattern],[.917,.867,white],[1,.89,blue],[.993,1,white],[.83,1,ink],[.79,.918,ebony],[0,.922]],16)
}
export function standModels(make){
 for(let i=0;i<3;i++){
  make('ci_parasol'+i,b=>parasol(b,i))
  make('ci_len'+i,b=>shopfront(b,i))
 }
 make('ci_treeBasin',treePot)
}
// 古渡内侧的石岸。平台比木梁略低，拱背连续进入铺下，踏步在前后两端收回街面。
function highBank(o,start,end,settled){
 const {t}=o,R=rng(171*start)
 const pos=(s,u,h)=>{
  const p=t.sample(s,0,0,{},0),d=p.rightEdge+u
  return [p.x+d*p.right,p.y+p.bank*p.rightEdge+h,p.z+d*p.sin]
 }
 const name='ci_oldLanding'+start
 piece(o,name,b=>{
  const span=end-start,n=Math.round(span/11.96),pitch=span/n
  for(let j=0;j<n;j++){
   const low=j*pitch+start,s=low+pitch*.5
   const point=(x,y,z=0)=>pos(s+x,y,z)
   const deep=Math.min(15,Math.max(8.413,point(0,0)[1]+4.226))
   const floor=-.199
   for(let i=0;i<4;i++){
    let a=(i/4-.5)*pitch,e=((i+1)/4-.5)*pitch
    // 连续石板错缝，步行道从车道外沿起。一排栏柱与路基、拱碹共用侧线。
    for(let m=0;m<5;m++){
     let u=.32+m*2.39,v=u+2.391
     b.quad(point(a,u,floor),point(e,u,floor),point(e,v,floor),point(a,v,floor),m===0?ash:'#8c8885',.704+.149*R(),skin.rock,[0,0,.75,0,.75,.6,0,.6])
    }
    b.quad(point(a,1.127,-deep),point(e,1.127,-deep),point(e,1.127,floor-.722),point(a,1.127,floor-.722),'#273745',.834,skin.brick,[a*.267,0,e*.267,0,e*.267,deep*.232,a*.267,deep*.232])
    b.quad(point(a,.332,floor-.956),point(e,.332,floor-.956),point(e,.332,floor),point(a,.332,floor),tile,.91+R()*.156,skin.brick)
    b.quad(point(a,12.252,-deep),point(e,12.252,-deep),point(e,12.252,floor),point(a,12.252,floor),dark,.91,skin.brick)
    for(let u of [.342,11.946])beam(b,point(a,u,-.478),point(e,u,-.478),.172,ash,.173,5)
   }
   if(!j||j===n-1){
    let x=(j===0?-.5:.5)*pitch
    b.quad(point(x,.33,-deep),point(x,12.253,-deep),point(x,12.253,floor),point(x,.33,floor),tile,.942,skin.brick,[0,0,3,0,3,4,0,4])
   }
   const rad=pitch*.411,center=-5.209
   const cut=(u,v=0,z=.811)=>point((rad+v)*cos(PI*u),z,center+(3.58+v)*sin(PI*u))
   for(let i=0;i<15;i++){
    let a=i/15,e=(i+1)/15
    b.quad(cut(a,.37),cut(e,.37),point((rad+.37)*cos(PI*e),.811,-1.021),point((rad+.37)*cos(PI*a),.811,-1.021),'#637082',.876+R()*.152,skin.brick)
    b.quad(cut(a,0,.728),cut(a,.431,.724),cut(e,.431,.724),cut(e,0,.728),i%2?'#8994a3':ash,.841+.381*R(),skin.rock)
    b.quad(cut(a,0,.728),cut(e,0,.728),cut(e,0,1.237),cut(a,0,1.237),dark,.711,skin.brick)
   }
   for(let k of sides){
    let x1=k*pitch*.5,x=k*(rad+.008)
    b.quad(point(x1,.692,-deep),point(x,.692,-deep),point(x,.692,-.981),point(x1,.692,-.981),tile,1,skin.brick,[0,0,.58,0,.58,deep*.227,0,deep*.227])
    const p=point(x,.725,center)
    b.pole(p[0],p[2],p[1]-deep,deep,.217,'#7b8491',.162,6,skin.rock)
   }
   if(j%3===1){
    const lamp=point(0,.61,-3.195)
    lampion(b,...lamp,1.472)
    beam(b,point(0,.619,-1.722),lamp,.046,ebony,.044,5)
   }
  }
 },o.model.ci_shop0.mat)
 // 树和货摊只进铺前的开间。路边以不等距留白，几处透过树冠再见江岸。
 for(let [s,u,style,scale] of settled){
  const v=o.pos(s,1,u,-.217)
  if(style<0){
   if(!o.clear.rim(v,3.755))continue
   o.at('ci_treeBasin',v,v.theta,scale)
   let root=beside(v,v.theta,0,1.08*scale,0)
   const tree=style===-1?'lotusWillow':style===-2?'juniper':'plum'
   o.at('tree_'+tree,root,TAU*R(),scale*.916,scale*1.046,scale*.9)
  }else if(o.clear.rim(v,3.134)){
   o.at('ci_parasol'+style,v,v.theta+(R()-.5)*.833,scale)
  }
 }
}
export function berth(o){
 highBank(o,8827,9077,[
  [8835,6.668,-1,1.146],[8849,6.341,0,1.192],[8855,5.814,2,.858],
  [8871,6.119,-3,1.32],[8878,5.741,-3,.821],[8896,5.412,1,1.118],
  [8901,4.764,2,.932],[8916,5.533,-2,.812],[8939,7.252,-1,1.279],
  [8951,5.887,0,1.096],[8969,6.41,1,.991],[8981,6.281,-3,1.407],
  [9008,5.747,2,1.238],[9017,4.713,1,1.084],[9026,5.769,0,.913],
  [9039,5.541,-2,.857],[9056,6.61,-1,1.124],[9069,5.665,-3,.981]
 ])
}
export function shopDrape(o,p,yaw,k,s,style){
 const m=Math.floor(4.104*s)%13
 if(m>7||style===2)return
 let kind=style===3?m%2:m%3
 o.at('ci_len'+kind,p,yaw,k)
}
