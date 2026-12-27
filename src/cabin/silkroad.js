import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

import {spiral,stitch} from './handwork.js'
const teal='#208681',wine='#842744',cinnabar='#ae3b33',gold='#ddad69',silk='#f6deb3'
function rhombus(b,x,y,d,r,col,thin=0){
 let shape=r=>[[x,y+r],[x+.931*r,y],[x,y-r],[x-.931*r,y]]
 b.fill(shape(r),d,col,CLOTH,thin?[shape(r-thin)]:[])
}
export const loom={
 draft:c=>({deep:'#3f1936',base:wine,face:teal,material:CLOTH,finish:CLOTH,rim:gold,lacing:silk,top:-.406,edgeHeight:.095,needle:'#85fbec',fuel:[.631,-.697,.542,.136],dial:11,mirrorCurve:.161,window:.684}),
 carve(b,o,s){
  s.pair(side=>{
   // Each segment crosses alternately over and under the other colour.
   for(let j=0;j<4;j++){
    let z=.689-.019*j
    let path=[]
    for(let k=0;k<9;k++){
     let x=.358+.192*k,y=-.461-.116*j+.033*Math.sin(k*1.239)+.031*k
     path.push([x,y,z-.021*k+.021*Math.cos((k+j)*PI),.072])
    }
    s.brush(path,[wine,teal,cinnabar,'#3a495e'][j],CLOTH,{bow:.468})
    s.bezier(path.map(([x,y,d])=>[x,y-.069,d-.039]),j%2?silk:gold,.005,CORD)
   }
   for(let j=0;j<8;j++){
    let x=.536+j*.156,y=-.604+.026*j
    let path=Array.from({length:5},(_,k)=>[x+.019*k,y-.232+.116*k,.692-.021*j-.040*Math.cos(PI*(j+k)),.046])
    s.brush(path,j%2===0?'#634166':'#8f3341',CLOTH,{axis:'x',bow:.138})
   }
   for(let j=0;j<5;j++){
    let x=.897+.152*j,y=-.609+.033*j
    rhombus(s,x,y,.51-j*.009,.108,j%2?gold:silk,.019)
    rhombus(s,x,y,.492-j*.009,.059,j%2?wine:teal)
    rhombus(s,x,y,.484-j*.009,.017,gold)
   }
   s.bezier([[.331,-.863,.612],[.82,-.896,.558],[1.25,-.797,.531],[1.702,-.612,.486],[1.926,-.367,.427]],gold,.015,CORD)
   s.bezier([[.315,-.857,.609],[.817,-.865,.548],[1.26,-.763,.525],[1.684,-.592,.48],[1.9,-.344,.427]],teal,.019,CLOTH)
   stitch(s,.389,-.459,.629,1.407,.17,34,gold)
  })
  b.pair(()=>{
   rhombus(b,.312,-.469,.607,.056,gold,.019)
   rhombus(b,.167,-.425,.607,.031,silk,.01)
  })
 },
 steer(h){
  h.rim({rx:.448,ry:.42,top:.423,p:.689,c:wine,mode:CLOTH,grip:'#351c31',bead:gold,wrap:14})
  h.pair(()=>{
   h.spoke([[.02,-.04,.086],[.172,-.044,.073],[.309,-.07,.048],[.452,.046,.09]],cinnabar,CLOTH,silk)
   for(let j=0;j<4;j++){
    h.ribbon([[.028,-.012-.025*j,.069,.001],[.201,-.059+.03*Math.sin(j*2.193),.074+.017*Math.cos(j*3.14),.022],[.317,-.023-.017*j,.068,.021],[.457,.073-.03*j,.061,.006]],j%2?teal:gold,{axis:'y',mode:CLOTH})
   }
  })
  h.medallion({r:.114,c:wine,trim:gold,mode:CLOTH,shape:.491})
 },
 move(id,dash,shell,o,paint){
  let b=new Cabinet(id)
  b.bezier([[-.14,0,.48,.001],[-.042,0,.479,.022],[.087,0,.479,.014],[.151,0,.48,.001]],gold,.014,GILDING)
  b.bezier([[-.088,0,.471,.002],[-.031,0,.47,.009],[.057,0,.47,.002]],teal,.008,CORD)
  let shuttle=b.place(shell,paint),u=0
  return (t,dt,a)=>{
   u=clamp(u+dt*7*(.17*a.steer+.247*a.drift*Math.sin(t*13)-u),-.316,.316)
   shuttle.position.set((1.154+u)*.48,(-.716+.21*u)*.48,0);shuttle.rotation.z=.197
  }
 }
}

const oak='#88452c',sandal='#be7543',bronze='#ce9f5d',boat='#142739',rope='#dab579'
function plank(s,j){
 let base=-.44-j*.099
 const seam=[[.08,base,.887],[.392,base-.041,.865],[.957,base-.047,.771],[1.355,base+.042,.679],[1.842,base+.267,.569]]
 const lower=seam.map(([x,y,z])=>[x,y-.104,z-.053])
 let depth=j*.019
 s.strip([lower.map(([x,y,z])=>[x,y,z-depth]),seam.map(([x,y,z])=>[x,y,z-depth])],j%2?'#4c2a25':'#683628',WOOD,{shade:j%2?sandal:oak,raise:.047})
 s.bezier(lower.map(([x,y,z])=>[x,y,z-depth]),boat,.01,INK)
}
export const ship={
 draft:c=>({base:'#5d3327',deep:boat,material:WOOD,finish:WOOD,face:sandal,rim:bronze,lacing:rope,top:-.418,curve:.048,
 edgeHeight:.037,window:.825,roof:-.064,mirrorCurve:.204,dial:0,fuel:[.631,-.663,.539,.138],center:-.041,needle:'#ffcd88'}),
 carve(b,o,s){
  s.pair(()=>{
   for(let i=0;i<5;i++)plank(s,i)
   s.bezier([[0,-.371,.96],[.314,-.431,.894],[.883,-.446,.795],[1.381,-.381,.641],[1.84,-.197,.491]],rope,.026,CORD)
   for(let j=0;j<3;j++){
    let x=1.425+.087*j
    s.bezier([[x,-.691,.539,.008],[x+.067,-.167,.528,.009],[1.824+j*.077,.546,.438,.006],[1.988,1.172,.412,.009]],j===1?rope:boat,.011,CORD)
   }
   s.bezier([[1.32,-.879,.567,.036],[1.769,-.216,.546,.053],[1.897,.211,.564,.062]],oak,.035,WOOD)
   for(let j=0;j<5;j++)s.bead(.723+j*.138,-.824+.041*j,.562,.018,.018,bronze,GILDING)
   vent(s,1.551,-.62,.473,.094,.108,bronze,WOOD,.98,.161,5)
  })
  // An ivory compass card linked to the car's heading.
  b.arc(1.039,-.634,.557,.18,.18,.027,bronze,GILDING)
  b.bead(1.039,-.634,.564,.182,.182,boat,LACQUER,.271)
  for(let j=0;j<16;j++){
    let t=j*PI*.125,x=Math.cos(t),y=Math.sin(t)
    b.bezier([[1.039+x*.145,-.634+y*.145,.508],[1.039+x*.171,-.634+y*.171,.508]],j%4?rope:'#fbefe3',.0049,GILDING)
  }
  b.arc(1.039,-.634,.51,.134,.134,.005,rope,INK)
  b.bead(1.039,-.634,.496,.023,.023,bronze,GILDING)
  b.fill([[1.039,-.396],[1.055,-.421],[1.024,-.421]],.529,'#f69d61',PAPER)
  b.emblem(-1.082,-.583,.572,.628,.168,[0,.5,1,.5],sandal)
  b.bezier([[-1.429,-.721,.579],[-1.097,-.789,.599],[-.71,-.741,.551]],bronze,.006,GILDING)
 },
 steer(h){
  h.rim({rx:.429,ry:.432,r:.033,c:oak,mode:WOOD,grip:false,bead:bronze,top:.439})
  for(let j=0;j<8;j++){
   let t=j*PI*.25,co=Math.cos(t),si=Math.sin(t)
   let p=h.rail(t)
   let r=(v,z)=>[p[0]+co*v,p[1]+si*v,p[2]+.006,z]
   h.line([r(-.043,.017),r(.016,.035),r(.065,.021),r(.09,.036),r(.147,.026),r(.16,.013)],oak,.027,{mode:WOOD})
   h.oval(r(.037,1).slice(0,3),[.03,.029,.029],bronze,{mode:GILDING})
   if(j>=3&&j<=4||j===0||j===1)continue
   if(j>4)h.line([[0,0,0],r(-.298,.021),r(-.084,.031),r(-.032,.026)],sandal,.014,{mode:WOOD})
  }
  h.pair(()=>{
   h.line([[.064,-.013,.018,.051],[.197,-.044,.039,.028],[.348,-.047,.034,.037],[.429,.016,.014,.023]],sandal,.041,{mode:WOOD})
   h.line([[.089,-.021,.061],[.199,-.066,.061],[.409,-.013,.062]],bronze,.007,{mode:GILDING})
  })
  h.medallion({r:.107,c:boat,mode:WOOD,trim:bronze})
 },
 move(id,dash,shell,o,paint){
  const b=new Cabinet(id)
  b.fill([[0,.136],[.032,.029],[-.032,.029]],.498,'#ca3328',GILDING)
  b.fill([[0,-.121],[.029,-.027],[-.029,-.027]],.498,'#f3e1ad',GILDING)
  let needle=b.place(dash,paint)
  needle.position.set(1.039*.498,-.634*.498,0)
  return (t,dt,a,lit,heading)=>{
   // Keep the north reference fixed while the spokes rotate around it.
   let angle=heading+a.yaw-needle.rotation.z
   needle.rotation.z+=Math.atan2(Math.sin(angle),Math.cos(angle))*Math.min(1,9*dt)
  }
 }
}

