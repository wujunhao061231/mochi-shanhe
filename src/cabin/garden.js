import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

import {origami} from './folklore.js'
import {spiral} from './handwork.js'
const mud='#823f2b',reed='#daaf7e',clay='#a7593e',soot='#432225',pine='#35564a',bud='#acc790'
function sprig(s,x,y,d,k){
 const a=(u,v,r)=>[x+k*u,y+k*v,d,r]
 s.bezier([a(0,0,.016),a(-.17,.029,.009),a(-.346,.097,.006),a(-.49,.18,.001)],reed,.009,WOOD)
 for(let i=0;i<3;i++){
  let p=a(-.115-i*.09,.018+i*.036)
  s.band(p[0]-.05,p[1]+.045,d-.039,.104,.028,2.492,reed,bud,INK)
  s.band(p[0]-.076,p[1]-.021,d-.027,.108,.026,3.277,reed,pine,INK)
 }
}
export const tea={
 draft:c=>({material:INK,finish:INK,deep:soot,base:mud,face:clay,rim:reed,lacing:pine,
  curve:.005,top:-.403,edgeHeight:.067,flare:.013,dial:6,needle:'#cdf5cb',window:.692,roof:-.035,
  center:-.058,fuel:[.719,-.647,.531,.139],mirrorCurve:.611}),
 carve(b,o,s){
  s.pair(side=>{
   s.bead(1.081,-.673,.869,.716,.267,mud,INK,.574)
   s.bezier([[.411,-.511,.643],[.928,-.432,.703],[1.391,-.47,.569],[1.76,-.613,.534]],reed,.007,INK)
   s.bezier([[.501,-.846,.633,.011],[1.091,-.896,.594,.015],[1.431,-.806,.559,.028],[1.641,-.669,.508,.056],[1.727,-.472,.492,.031],[1.558,-.448,.512,.041],[1.42,-.516,.559,.027]],clay,.047,INK)
   s.arc(1.379,-.614,.557,.084,.093,.016,soot,INK)
   for(let j=0;j<7;j++){
    let a=TAU*j/6
    let x=1.379+.054*(j?Math.cos(a):0),y=-.614+.054*(j?Math.sin(a):0)
    s.bead(x,y,.545,.021,.021,'#211a1d',LACQUER)
   }
   sprig(s,1.287,-.804,.557,.944)
  })
  b.arc(-.058,-.641,.731,.365,.237,.049,mud,INK,.051,PI-.051)
  b.bead(-.058,-.426,.732,.199,.044,clay,INK)
  b.bead(-.058,-.365,.722,.049,.039,reed,WOOD)
  for(let j=0;j<3;j++)b.arc(1.023,-.54,.565,.048+j*.021,.023+j*.019,.0047,reed,GILDING,.35,2.8)
 },
 steer(h){
  h.rim({rx:.417,ry:.414,r:.032,c:mud,grip:soot,mode:INK,wrap:5,bead:reed,spans:[[-1.23,1.18],[1.961,4.37]]})
  h.pair(()=>{
   h.line([[.014,-.049,.01,.064],[.201,-.03,.026,.04],[.376,.031,.044,.039],[.494,.078,.027,.063],[.582,-.03,.006,.052],[.52,-.216,.033,.056],[.411,-.283,.039,.043],[.286,-.208,.036,.021],[.136,-.13,.028,.063]],clay,.051,{mode:INK,n:66})
   h.line([[.062,-.038,.051,.008],[.297,.004,.076,.014],[.479,.121,.094,.001]],reed,.012,{mode:GILDING})
   h.line([[.063,-.088,.031,.02],[.165,-.124,.023,.038],[.342,-.118,.021,.011],[.417,-.062,.036,.028]],pine,.019,{mode:JADE})
  })
  h.medallion({r:.117,c:'#673529',trim:reed,mode:INK})
 },
 move(id,dash,shell,o,paint){
  const steam=[]
  for(let i=0;i<3;i++){
   let b=new Cabinet(id)
   b.bezier([[0,-.08,.49,.001],[.027,-.041,.491,.006],[-.008,.027,.491,.004],[.021,.077,.49,.001]],i%2?bud:reed,.005,INK)
   steam.push(b.place(shell,paint))
  }
  return (t,dt,a)=>steam.forEach((o,j)=>{
   let p=a.skill>0&&!a.focus?.fired?a.focus?.charge||0:0
   o.visible=p>j*.327
   o.position.set(.489*(.967+j*.067+.011*Math.sin(t*7+j)),.49*(-.519-.018*Math.sin(3*t+j)-p*.082),0)
   o.scale.y=.5+.71*p
  })
 }
}

const yellow='#f4c868',verm='#e24423',blue='#154e64',mint='#67b8b4'
export const kite={
 draft:c=>({open:true,material:WOOD,finish:PAPER,base:blue,deep:'#172438',face:'#5cb1a2',lacing:yellow,rim:'#ebc78b',dial:7,
  curve:.016,edgeHeight:.019,top:-.438,flare:.017,needle:mint,mirrorCurve:.17,fuel:[.588,-.682,.567,.139]}),
 carve(b,o,s){
  s.pair(side=>{
   let h=[[.261,-.583,.818],[.647,-.461,.793],[1.523,-.214,.743],[1.271,-.519,.581],[1.894,-.441,.566],[1.589,-.688,.56],[.881,-.832,.63]]
   for(let [i,j,k,c,l] of [[0,1,6,blue,mint],[1,2,3,yellow,verm],[1,3,6,blue,mint],[2,3,4,blue,mint],[3,4,5,'#bb301f',yellow],[3,5,6,blue,blue]])origami(s,[h[i],h[j],h[k]],yellow,c,l)
   s.bezier([[.341,-.657,.679],[.803,-.438,.632],[1.47,-.227,.569]],yellow,.012,WOOD)
   s.bezier([[.616,-.459,.641],[1.026,-.446,.588],[1.463,-.599,.53],[1.912,-.471,.494]],yellow,.01,WOOD)
   s.bezier([[.517,-.799,.51],[.96,-.751,.53],[1.147,-.556,.491],[1.653,-.364,.5]],'#eee9bb',.003,CORD)
   s.bead(1.123,-.502,.478,.086,.069,'#f5e3a7',PAPER)
   s.bead(1.123,-.5,.456,.056,.046,'#1a242a',INK)
   s.bead(1.146,-.487,.426,.016,.013,'#fffce1',LIGHT)
   for(let j=0;j<5;j++){
    let t=.802+j*.089
    s.brush([[t,-.674,.553,.003],[t+.129,-.655-.019*j,.517,.013],[t+.257,-.723-.023*j,.491,.033],[t+.421,-.842-.03*j,.449,.002]],j%2?yellow:verm,PAPER)
   }
  })
  b.fill([[0,-.423],[.106,-.493],[-.116,-.493]],.68,verm,PAPER)
 },
 steer(h){
  h.rim({rx:.46,ry:.387,p:.72,c:yellow,r:.046,mode:WOOD,grip:blue,bead:mint,spans:[[-.753,.611],[PI-.611,PI+.753]]})
  h.pair(()=>{
   h.spoke([[.016,-.021,.086],[.195,-.051,.061],[.369,.066,.066],[.452,.081,.055]],blue,PAPER,yellow)
   h.cut([[.027,-.042],[.148,-.014],[.403,.118],[.327,-.027],[.48,-.109],[.211,-.097]],[],(x,y)=>[x,y,.079-.071*x],mint,{mode:PAPER})
   h.cut([[.067,-.045],[.403,.118],[.303,.011]],[],(x,y)=>[x,y,.087-.068*x],verm,{mode:PAPER})
   h.line([[.061,-.061,.063],[.181,-.107,.079],[.448,-.123,.057]],yellow,.016,{mode:WOOD})
   h.line([[.064,-.032,.037],[.391,-.27,.043]],yellow,.004,{mode:CORD})
  })
  h.medallion({c:blue,r:.106,trim:yellow,mode:LACQUER,shape:.61})
 },
 move(id,dash,shell,o,paint){
  const bows=[]
  for(let i=0;i<2;i++){
   const b=new Cabinet(id)
   b.bezier([[-.106,0,.523],[.057,0,.525],[.137,.018,.522]],yellow,.004,CORD)
   b.fill([[-.087,.036],[0,0],[-.087,-.036]],.512,verm,PAPER)
   b.fill([[.096,.04],[0,0],[.115,-.041]],.511,yellow,PAPER)
   let obj=b.place(shell,paint)
   obj.position.set((i?1:-1)*.421,-.222,0)
   bows.push(obj)
  }
  return (t,dt,a)=>bows.forEach((b,i)=>{b.rotation.z=(i?1:-1)*(.27+.176*Math.sin(5*t)+.45*clamp(a.air/.67))-.361*a.steer})
 }
}

