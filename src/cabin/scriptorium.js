import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

import {petal} from './legends.js'
const moss='#207466',leaf='#3f887b',pink='#e97b8e',rose='#da456d',shade='#f0a8af',ivory='#fff3da'
function lily(b,x,y,d,len,w,angle,c){
 const u=(f,v,r)=>[x+len*f*Math.cos(angle)-w*v*Math.sin(angle),y+len*f*Math.sin(angle)+w*v*Math.cos(angle),d-f*.051,r]
 b.brush([u(0,0,.004),u(.269,-.096,w*.61),u(.547,-.083,w),u(.812,.017,w*.679),u(1,.174,.001)],c,PAPER,{axis:[-Math.sin(angle),Math.cos(angle),0],shade:pink,bow:.61})
 for(let i=0;i<3;i++){
  let k=(i-1)*.394
  b.bezier([u(0,0,.001),u(.41,-.087+k,.002),u(.736,-.009+k*.569,.0019),u(.972,.161,.001)].map(([x,y,d,w],j)=>[x,y,d-(j===1||j===2?.023:.009),w]),rose,.0017,PAPER)
 }
}
export const lotus={
 draft:c=>({base:moss,deep:'#193936',face:'#83b795',material:JADE,finish:PAPER,lacing:ivory,rim:'#f0cc9d',dial:4,needle:'#ffb1c2',window:.775,top:-.414,
  curve:.023,edgeHeight:.143,flare:.05,fuel:[.609,-.656,.552,.133],mirrorCurve:.61}),
 carve(b,o,s){
  s.pair(()=>{
   let base=[[.127,-.747,.879],[.627,-.821,.817],[1.157,-.896,.679],[1.626,-.841,.569],[1.964,-.341,.527]]
   let tip=[[.219,-.447,.958],[.717,-.443,.927],[1.008,-.482,.824],[1.366,-.374,.74],[1.966,-.189,.641]]
   s.strip([base,tip],moss,INK,{shade:'#8fc59a',raise:.047})
   s.bezier(tip,'#adce97',.013,PAPER)
   for(let i=0;i<10;i++){
    let x=.413+i*.137
    s.bezier([[.981,-.883,.624,.003],[.511+x*.583,-.672,.604,.003],[x,-.502+.16*Math.pow(i/10,2),.653,.001]],'#bbd396',.002,INK)
   }
   for(let i=0;i<8;i++){
    let a=.218+i*.367
    lily(s,1.218,-.803,.578-i*.007,.497-.087*Math.cos(a*2),.091,a,i%2?shade:ivory)
   }
   for(let i=0;i<4;i++){
    let a=.421+i*.728
    lily(s,1.228,-.846,.49-i*.007,.301,.072,a,ivory)
   }
   s.bezier([[.436,-.832,.527],[.924,-.879,.516],[1.251,-.891,.432],[1.844,-.617,.414]],leaf,.028,JADE)
   for(let j=0;j<7;j++)s.bead(1.111+j*.039,-.803+.027*Math.sin(PI*j/6),.434,.014,.013,'#eec362',GILDING)
  })
  b.pair(()=>b.bezier([[0,-.456,.619,.003],[.225,-.458,.62,.012],[.336,-.547,.616,.021],[.411,-.672,.614,.002]],pink,.007,LACQUER))
 },
 steer(h){
  h.rim({rx:.453,ry:.434,p:.912,top:.437,r:.04,c:moss,grip:'#20413f',mode:JADE,bead:'#a3ba8d'})
  h.pair(()=>{
   h.spoke([[0,-.064,.093],[.21,-.067,.069],[.302,-.023,.049],[.442,.052,.067]],moss,JADE,ivory)
   for(let i=0;i<4;i++){
    h.ribbon([[.054,-.081,.067,.006],[.141,-.035-.022*i,.075,.031],[.27,.002-.032*i,.077,.032],[.315+.03*i,.08-.068*i,.049,.001]],ivory,{mode:PAPER,axis:'y',shade:i===3?rose:pink,bow:.61})
   }
  })
  h.medallion({r:.114,c:'#366b5a',trim:ivory,mode:JADE,n:6})
 },
 move(id,dash,shell,o,paint){
  let flowers=[]
  for(let i=0;i<3;i++){
   let b=new Cabinet(id)
   petal(b,0,0,.527,.027,pink,6,.857)
   let p=b.place(dash,paint);p.position.set((i-1)*.045,-.224+.002*(i%2),0)
   flowers.push(p)
  }
  return (t,dt,a,lit)=>flowers.forEach((p,i)=>{
   p.rotation.z=t*(i===1?.76:-.53)
   p.visible=a.skill>0?i<(a.focus?.petals||0):false
  })
 }
}

const dark='#362323',maple='#975f35',honey='#cb9352',flax='#f3cd87',red='#b23d26'
export const book={
 draft:c=>({base:maple,deep:dark,face:honey,material:WOOD,finish:SLIP,lacing:flax,rim:'#cbab6b',top:-.391,curve:-.013,edgeHeight:.06,
  window:.724,roof:.017,dial:8,needle:'#f5cc83',fuel:[.584,-.673,.531,.132],mirrorCurve:.16}),
 carve(b,o,s){
  // The poem reads in two horizontal halves, including when mirrored
  // geometry is being built on the other side of the vehicle.
  s.pair(side=>{
   for(let j=0;j<7;j++){
    let x=.858+.126*j,y=-.639+.013*j+.018*Math.cos(j*2),d=.642-j*.016
    s.brush([[x-.014,y-.24,d,.055],[x,y-.04,d+.021,.063],[x+.012,y+.219,d,.058]],j%2?flax:honey,SLIP,{axis:'x',shade:j%2?honey:flax,bow:.331})
    for(let v of [-.161,.136])s.bezier([[x-.062,y+v,d-.044],[x,y+v,d-.049],[x+.068,y+v,d-.038]],dark,.008,CORD)
    s.bezier([[x-.061,y-.207,d-.01],[x-.055,y,d-.003],[x-.039,y+.212,d+.006]],dark,.003,WOOD)
    s.bead(x-.037,y+.129,d-.059,.011,.011,dark,LACQUER)
   }
   for(let i=0;i<3;i++){
    let x=.272+i*.137
    s.bezier([[x,-.515,.67],[x+.096,-.439,.701],[x+.16,-.391,.741]],red,.014,CORD)
   }
  })
  for(let k of [-1,1])for(let i=0;i<7;i++){
   let j=k>0?i:6-i,x=(.858+.126*j)*k,y=-.639+.013*j+.018*Math.cos(j*2)
   s.emblem(x,y-.033,.589-.017*j,.124,.123,[i/7,k>0?.5:.75,1/7,.25],dark)
  }
  b.arc(0,-.676,.68,.382,.205,.018,'#4e2c27',WOOD,.263,2.88,.437)
 },
 steer(h){
  h.rim({rx:.437,ry:.414,r:.042,top:.414,p:.683,grip:dark,bead:honey,wrap:11,c:maple,mode:WOOD})
  h.pair(()=>{
   h.spoke([[.054,-.06,.117],[.197,-.071,.076],[.331,-.039,.064],[.427,-.03,.071]],maple,WOOD,dark)
   for(let j=0;j<5;j++){
    let x=.164+.051*j
    h.ribbon([[x,-.121,.044,.02],[x+.01,-.047,.067,.023],[x+.018,.027,.048,.02]],j%2?honey:flax,{axis:'x',mode:SLIP,bow:.741})
   }
   for(let y of [-.091,.003])h.line([[.13,y,.079],[.411,y,.076]],dark,.005,{mode:CORD})
   h.line([[.075,-.046,.072],[.111,-.106,.068],[.165,-.13,.071]],red,.012,{mode:CORD})
  })
  h.medallion({r:.112,c:dark,trim:flax,mode:WOOD,shape:.388})
 },
 move(id,dash,shell,o,paint){
  let marks=[]
  for(let j=0;j<3;j++){
   let b=new Cabinet(id),x=(j-1)*.089
   b.bezier([[x-.041,-.461,.592,.001],[x-.02,-.446,.591,.021],[x+.037,-.417,.588,.001]],red,.012,INK)
   marks.push(b.place(dash,paint))
  }
  return (t,dt,a)=>marks.forEach((q,j)=>q.visible=a.skill>0&&j<(a.focus?.count||0))
 }
}
