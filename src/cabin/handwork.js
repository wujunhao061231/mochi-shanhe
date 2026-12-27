import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

const moss='#1e5d50',green='#62ac92',pale='#c8eacb',leaf='#295442',stem='#d5b55d'
function stalk(b,x,y,d,angle,len,r,parts){
 const loc=(t,p=0,z=0)=>[x+len*t*Math.cos(angle)-p*Math.sin(angle),y+len*t*Math.sin(angle)+p*Math.cos(angle),d+z]
 b.bezier([loc(0),loc(1)],moss,r,JADE)
 b.bezier([loc(0,r*.72,-.024),loc(1,r*.72,-.024)],green,r*.156,CERAMIC)
 for(let j=0;j<=parts;j++){
  let f=j/parts
  b.bezier([loc(f,-r,-.02),loc(f,r,-.02)],stem,.0048,GILDING)
  b.bezier([loc(f+.009,-r,-.024),loc(f+.009,r,-.024)],pale,.0039,CERAMIC)
 }
}
function frond(b,x,y,d,angle,size,c){
 let p=(t,v,w)=>[x+size*(Math.cos(angle)*t-Math.sin(angle)*v),y+size*(Math.sin(angle)*t+Math.cos(angle)*v),d-.043*t,w*size]
 b.brush([p(0,0,.009),p(.26,.043,.077),p(.527,.077,.065),p(.841,.042,.031),p(1,0,.002)],c,INK,{axis:[-Math.sin(angle),Math.cos(angle),0],shade:green,bow:.72})
 b.bezier([p(0,0,.011),p(.361,.068,.006),p(.885,.016,.001)],moss,.003,INK)
}
export const bamboo={
 draft:c=>({open:true,base:leaf,face:pale,deep:'#142d29',finish:CERAMIC,material:JADE,rim:'#c2d39d',lacing:'#4d917d',
  top:-.409,curve:-.019,edgeHeight:.091,flare:.043,dial:3,mirrorCurve:.565,needle:'#a0ffce',fuel:[.601,-.685,.538,.127]}),
 carve(b,o,s){
  s.pair(side=>{
   let slope=[[0,-.499,.993],[.418,-.466,.901],[.865,-.567,.814],[1.335,-.519,.733],[1.773,-.283,.609],[2.196,-.057,.53]]
   let foot=[[0,-1.134,.851],[.419,-.996,.754],[.897,-.831,.718],[1.359,-.804,.671],[1.802,-.675,.492],[2.196,-.526,.439]]
   s.strip([foot,slope],'#cedbc5',CERAMIC,{shade:pale,raise:.063})
   s.bezier(foot,moss,.01,JADE)
   s.bezier(slope,moss,.014,JADE)
   stalk(s,.762,-.793,.527,.257,1.137,.045,6)
   stalk(s,.848,-.817,.493,.113,.906,.026,5)
   for(let j=0;j<4;j++){
    const x=1.14+.163*j,y=-.717+.042*j
    frond(s,x,y,.478,.94-j*.063,.236+j*.064,j%2===0?leaf:moss)
    frond(s,x,y,.474,1.26+j*.304,.289-j*.013,green)
   }
   for(let j=0;j<4;j++){
    let x=.854+.112*j,y=-.632+.017*j
    s.arc(x,y,.592,.041,.052,.009,moss,JADE)
    s.bead(x,y,.593,.039,.048,'#102e2c',LACQUER)
   }
  })
  b.pair(()=>{
   b.arc(.041,-.645,.666,.334,.194,.034,moss,JADE,0,PI*.51,.7)
   for(let j=0;j<6;j++){
    let x=.121+.045*j
    b.bead(x,-.432-j*j*.005,.618,.008,.009,stem,GILDING)
   }
  })
 },
 steer(h){
  h.rim({rx:.416,ry:.439,top:.439,c:'#76ae78',mode:JADE,grip:moss,p:.72,wrap:10,bead:'#dec779',r:.042})
  h.pair(()=>{
   h.spoke([[0,-.027,.062],[.162,-.066,.048],[.31,-.058,.051],[.42,-.002,.047]],green,JADE,stem)
   for(let i=0;i<3;i++){
    h.ribbon([[.053,-.035,.062,.002],[.169,-.042-i*.025,.06,.014],[.261,-.014-i*.032,.067,.02],[.396,.022-i*.038,.064,.001]],i===1?pale:moss,{mode:INK,axis:'y'})
   }
   paddle(h,.319,.034,-.063,.223,.073,WOOD,stem)
  })
  h.medallion({r:.105,c:green,mode:JADE,trim:pale})
 }
}
export const pearl='#d6e1ef',orchid='#5d4382',grape='#28223d'
export function spiral(b,x,y,d,r,scale,c,angle=2){
 const pts=[]
 for(let i=0;i<=40;i++){
  let a=i*.264+angle,k=r*(1-.93*i/40)
  pts.push([x+Math.cos(a)*k,y+Math.sin(a)*k*scale,d-.024*i/40,.0073-i*.00013])
 }
 b.bezier(pts,c,.005,GILDING,{n:48})
}
export const silver={
 draft:c=>({center:-.046,material:LACQUER,base:orchid,deep:grape,face:'#ad94ba',finish:CLOTH,lacing:pearl,rim:pearl,needle:'#f9b1e7',top:-.404,edgeHeight:.076,window:.793,roof:.039,dial:0,fuel:[.591,-.729,.507,.129],mirrorCurve:.498}),
 carve(b,o,s){
  s.pair(side=>{
   // Two pairs of filigree wings and irregular silver granules.
   let a=[[.224,-.763,.74],[.661,-.47,.796],[1.163,-.299,.746],[1.467,-.274,.617],[1.666,-.376,.577],[1.4,-.542,.524],[.998,-.588,.548],[.495,-.735,.604]]
   let c=[[.224,-.762,.747],[.628,-.697,.716],[.907,-.625,.66],[1.392,-.601,.617],[1.544,-.693,.571],[1.276,-.889,.519],[.913,-.877,.545],[.454,-.773,.597]]
   for(let [j,ps] of [a,c].entries()){
    let axis=ps.map(([x,y,d])=>[.393+(x-.393)*.31,-.738+(y+.738)*.18,d+.031])
    s.strip([ps,axis],j===0?'#916490':'#5b508c',CLOTH,{shade:grape,raise:.039})
    s.bezier(ps,pearl,.012,GILDING)
   }
   spiral(s,1.228,-.435,.521,.225,.526,pearl,2.72)
   spiral(s,1.261,-.737,.478,.149,.726,'#daaccc',2.9)
   for(let j=0;j<13;j++)s.bead(.502+j*.076,-.51+.245*Math.sin(j*.161),.523,.011,.011,pearl,GILDING)
   // Thin veins towards the curled edges.
   for(let j=0;j<3;j++)s.bezier([[.608,-.55,.552,.001],[.799,-.521+.039*j,.546,.007],[1.11,-.449+.066*j,.511,.002]],pearl,.005,GILDING)
   s.bead(1.194,-.416,.487,.033,.057,'#8bc1e0',JADE)
  })
  b.arc(-.046,-.645,.689,.356,.216,.026,pearl,GILDING,0,PI)
 },
 steer(h){
  h.rim({rx:.453,ry:.456,r:.039,c:grape,mode:CLOTH,grip:'#3b3450',bead:pearl,spans:[[-.94,.83],[PI-.83,PI+.94]]})
  h.pair(()=>{
   h.spoke([[.045,-.069,.033],[.16,-.046,.059],[.321,-.031,.085],[.453,.012,.062]],orchid,CLOTH,pearl)
   h.line([[.106,-.061,.077],[.226,.014,.068],[.373,.072,.075],[.396,.032,.067],[.318,-.007,.078],[.23,-.011,.075],[.146,-.053,.089]],pearl,.008,{mode:GILDING})
   h.line([[.082,-.078,.068],[.16,-.096,.067],[.324,-.151,.068],[.356,-.117,.068],[.261,-.059,.084],[.168,-.066,.074]],pearl,.008,{mode:GILDING})
   for(let i=0;i<9;i++){
    let p=h.rail(i*.116-.263)
    h.oval([p[0],p[1],p[2]+.051],[.009,.012,.007],pearl,{mode:GILDING,n:9,m:6})
   }
  })
  h.medallion({c:orchid,r:.113,trim:pearl,mode:CLOTH,n:7})
 },
 move(id,dash,shell,o,paint){
  let b=new Cabinet(id)
  let x=.877
  b.bezier([[0,0,.499],[0,-.087,.499]],pearl,.0038,GILDING)
  b.bead(0,-.119,.499,.018,.04,'#f7c7ea',JADE)
  b.bead(0,-.172,.499,.01,.012,pearl,GILDING)
  let drop=b.place(dash,paint);drop.position.set(x*.499,.732*.499,0)
  let swing=0,v=0
  return (t,dt,a)=>{
   if(dt>0){
    v+=(clamp(-a.lat*.0031,-.21,.21)+.023*Math.cos(t*3.51)-swing)*33*dt
    v*=Math.exp(-dt*4.1);swing=clamp(swing+dt*v,-.35,.35)
   }
   drop.rotation.z=swing
  }
 }
}

const amber='#bf6236',dune='#ffdc9c',hide='#4d2c28',sea='#285649'
export function stitch(b,x,y,d,len,a,n,c=dune){
 const local=t=>[x+Math.cos(a)*t*len,y+Math.sin(a)*t*len,d]
 for(let i=0;i<n;i++)b.bezier([local(i/n),local((i+.613)/n)],c,.0043,PAPER,{n:2,m:4})
}
export const steed={
 draft:c=>({center:-.062,base:'#8e4728',deep:hide,face:sea,material:WOOD,finish:CERAMIC,lacing:dune,rim:'#bd874f',window:.754,curve:.043,edgeHeight:.128,dial:1,top:-.367,flare:.053,needle:'#ffcd6c',fuel:[.599,-.656,.576,.138],mirrorCurve:.187}),
 carve(b,o,s){
  s.pair(()=>{
   const ridge=[[.276,-.486,.84],[.563,-.477,.82],[.815,-.351,.769],[1.186,-.344,.711],[1.648,-.277,.616],[1.98,-.144,.523]]
   const under=ridge.map(([x,y,d],i)=>[x,y-.392-(i===3?.088:0),d-.081])
   s.strip([under,ridge],hide,WOOD,{shade:amber,raise:.033})
   s.bezier(ridge,dune,.014,CERAMIC)
   s.bezier(under,sea,.023,LACQUER)
   for(let j=0;j<5;j++){
    let x=.78+j*.17
    let strap=[[x,-.914+j*.037,.654-j*.021],[x+.057,-.47+j*.036,.672-j*.022]]
    s.brush(strap.map(p=>[...p,.056]),j%2?sea:'#9a4d28',CERAMIC,{axis:'x'})
    s.bead(x+.03,-.563+j*.022,.569-j*.012,.024,.026,o.rim,GILDING,.71)
   }
   s.bezier([[.723,-.678,.539],[1.036,-.636,.541],[1.416,-.525,.52],[1.691,-.316,.506]],hide,.042,WOOD)
   stitch(s,.702,-.659,.486,.789,.204,23)
   s.arc(1.173,-.641,.487,.126,.117,.019,'#e7bb65',GILDING)
   s.arc(1.173,-.641,.478,.089,.088,.013,dune,CERAMIC,2.21,7.137,.77)
   vent(s,1.581,-.762,.478,.114,.127,amber,WOOD,.895,.19,4)
  })
  b.arc(-.062,-.642,.66,.345,.179,.027,dune,CERAMIC,.053,PI-.053,.494)
 },
 steer(h){
  h.rim({rx:.459,ry:.418,p:.819,r:.047,c:hide,mode:WOOD,bead:'#e4ae72',grip:sea,wrap:9,top:.407})
  h.pair(()=>{
   h.spoke([[.024,-.008,.077],[.207,-.033,.065],[.332,.003,.046],[.461,.038,.059]],amber,CERAMIC,dune)
   h.line([[.079,-.015,.07],[.134,.01,.059],[.264,.022,.054],[.447,.059,.055]],'#f2daae',.014,{mode:WOOD})
   for(let i=0;i<4;i++){
    h.oval([.183+.068*i,-.029+i*.012,.077],[.016,.016,.011],dune,{mode:GILDING})
   }
   paddle(h,.321,.063,-.028,.192,.176,WOOD,hide)
  })
  h.medallion({c:'#60271c',trim:dune,r:.116,shape:.774,mode:WOOD})
 }
}

const indigo='#203269',salt='#eddcbc',surf='#3f70a8'
export const tide={
 draft:c=>({base:indigo,deep:'#131b35',face:'#496d97',material:CLOTH,finish:CLOTH,lacing:salt,rim:'#dcd3b2',curve:.028,edgeHeight:.141,dial:4,top:-.411,needle:'#a8eff3',fuel:[.621,-.652,.564,.134],mirrorCurve:.639}),
 carve(b,o,s){
  s.pair(()=>{
   let bottom=[[.098,-.743,.864],[.521,-.865,.741],[1.021,-.731,.695],[1.469,-.813,.64],[2.023,-.412,.528]]
   let edge=[[.09,-.539,.983],[.573,-.547,.858],[1.014,-.404,.759],[1.426,-.417,.719],[1.92,-.19,.602]]
   s.strip([bottom,edge],'#101e46',CLOTH,{shade:indigo,raise:.061})
   s.bezier(edge,salt,.011,CLOTH)
   for(let j=0;j<5;j++){
    let z=.678-j*.02
    s.brush([[.277,-.683,z,.001],[.617,-.523-.06*j,z,.013],[.936,-.514-.039*j,z-.028,.015],[1.332,-.409-.043*j,z-.052,.046],[1.599,-.528-.046*j,z-.072,.019],[1.82,-.269-.039*j,z-.102,.002]],j%2?surf:salt,CLOTH,{shade:j%2?salt:surf})
   }
   spiral(s,1.272,-.463,.479,.187,.705,salt,3.08)
   s.emblem(1.125,-.705,.487,.608,.137,[0,.5,1,.5],indigo,.144)
   for(let k=0;k<6;k++)s.bead(1.003+k*.083,-.851+Math.sin(k)*.026,.489,.011,.008,salt,CERAMIC)
  })
  // Three brass discs ahead of the driver mark the successful beats.
  b.pair(()=>{
   b.brush([[0,-.432,.827,.021],[.179,-.459,.795,.037],[.348,-.504,.741,.037],[.467,-.647,.707,.004]],surf,CLOTH)
   b.bezier([[.024,-.448,.695],[.213,-.458,.659],[.376,-.536,.632]],salt,.008,CLOTH)
  })
 },
 steer(h){
  h.rim({rx:.47,ry:.446,p:.957,r:.04,c:indigo,mode:CLOTH,grip:surf,wrap:9,bead:salt})
  h.pair(()=>{
   h.spoke([[.024,-.046,.083],[.258,-.024,.066],[.351,-.056,.057],[.468,.021,.064]],surf,CLOTH,salt)
   for(let j=0;j<3;j++)h.line([[.086,-.039-j*.023,.071,.001],[.166,.008-j*.033,.069,.007],[.318,-.026-j*.031,.068,.008],[.459,.053-j*.033,.063,.001]],salt,.007,{mode:CLOTH})
   for(let j=0;j<6;j++){
    let p=h.rail(j*.14+.631,.043)
    h.oval(p.slice(0,3),[.013,.014,.011],salt,{mode:CERAMIC,n:9,m:7})
   }
  })
  h.medallion({c:indigo,r:.108,mode:CLOTH,trim:salt})
 },
 move(id,dash,shell,o,paint){
  const gems=[]
  for(let i=0;i<3;i++){
   let x=(i-1)*.073
   let mount=new Cabinet(id)
   mount.arc(x,-.428,.597,.024,.021,.004,salt,GILDING)
   mount.bead(x,-.428,.598,.023,.021,indigo,CLOTH)
   mount.place(dash,paint)
   let k=new Cabinet(id)
   k.bead(x,-.428,.579,.018,.016,'#ffc964',LIGHT)
   gems.push(k.place(dash,paint))
  }
  return (_,dt,a)=>gems.forEach((q,j)=>q.visible=a.skill>0&&j<(a.focus?.count||0))
 }
}

