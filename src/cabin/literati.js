import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 榧木棋盘. The newly laid stone itself, not a generic progress ring,
// sits on the left or right intersection according to the last move.
const maple='#c69050',chalk='#f8eed4',crow='#121d27',cedar='#623e2c',moss='#335d50'
export const goBoard={
 draft:c=>({top:-.408,curve:.033,edgeHeight:.077,flare:.028,material:WOOD,base:cedar,deep:crow,face:maple,lacing:moss,rim:maple,finish:LACQUER,dial:2,roof:.043,window:.742,mirrorCurve:.147,hub:-.903,fuel:[-.665,-.651,.549,.12]}),
 carve(b,o,s){
  s.pair(k=>{
   rail(s,[[.018,-.476],[.45,-.49],[.891,-.512],[1.56,-.374],[1.842,-.31]],.599,moss,.036,WOOD,maple)
   let edge=[[.893,-.744],[1.55,-.718],[1.55,-.346],[.893,-.379]]
   facet(s,edge,.57,maple,WOOD,cedar,.017)
   for(let i=0;i<9;i++){
    let x=.957+.066*i,y=-.695+.066*i
    line(s,[[x,-.689],[x,-.424]],.556,cedar,.003,INK)
    if(i<5)line(s,[[.935,y],[1.503,y]],.554,cedar,.003,INK)
   }
   const game=k<0?[[0,1],[2,2],[1,3],[1,1],[3,2],[2,3],[3,3],[1,2]]:[[6,1],[5,1],[7,1],[6,2],[4,1],[5,2],[3,2],[6,3],[4,2]]
   game.forEach(([x,y],j)=>dot(s,.957+.066*x,-.695+y*.066,.526,.028,j%2?chalk:crow,JADE,1.08))
   for(let j=0;j<5;j++)dot(s,.412+j*.097,-.464,.549,.011,k<0?chalk:maple)
  })
  vent(s,.684,-.634,.551,.144,.063,maple,WOOD,.573,.036,4)
 },
 steer(h){
  h.rim({rx:.484,ry:.429,r:.037,p:.648,c:maple,grip:moss,bead:chalk,mode:WOOD})
  h.pair(k=>{
   h.spoke([[.03,.016,.072],[.234,-.039,.037],[.476,.015,.057]],cedar,WOOD,maple)
   for(let j=0;j<4;j++)h.oval([.154+.068*j,-.018,.057],[.022,.021,.013],(j+(k<0?1:0))%2?crow:chalk,{mode:JADE,n:9,m:5})
   hands(h,.329,.124,.164,maple)
  })
  h.medallion({r:.115,c:cedar,shape:.333,mode:WOOD,trim:maple})
 },
 move(id,dash,shell,o,paint){
  let stones=[0,1,2,3].map(j=>pivot(id,shell,paint,(j%2?1:-1)*(.957+[5,2,6,3][j]*.066),-.695+.066*(j<2?2:1),.509,(b,d)=>{
   dot(b,0,0,d,.031,j%2?chalk:crow,JADE,1.048)
   dot(b,-.009,.012,d-.017,.005,j%2?maple:chalk)
  }))
  return (t,dt,a)=>stones.forEach((p,i)=>{
   p.visible=!!a.skill&&a.focus?.count>i
   let lift=a.focus?.count===i+1?smooth(a.focus.glow,.457,.588):0
   p.position.y=.509*(-.695+.066*(i<2?2:1)+lift*.104)
  })
 }
}
// 九连环. The nine loops ride on a bar. Three groups drop and pivot
// independently as the car goes straight, bends, then straightens.
const iron='#25495f',copper='#cf8754',steel='#aacbd1',indigo='#162b37'
export const loops={
 draft:c=>({top:-.431,edgeHeight:.106,window:.765,roof:.022,material:PATINA,base:iron,deep:indigo,face:steel,finish:IRIS,rim:copper,lacing:steel,dial:3,mirrorCurve:.69,center:-.053,hub:-.894,fuel:[-.731,-.642,.543,.122]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.052,-.542],[.67,-.529],[1.311,-.546],[1.876,-.393]],.648,.138,iron,PATINA,indigo,steel)
   for(let j=0;j<2;j++)rail(s,[[.311,-.446-j*.266],[.885,-.462-j*.266],[1.428,-.473-j*.245],[1.722,-.337-j*.229]],.593,copper,.018,PATINA,steel)
   if(k===-1){
    for(let j=0;j<4;j++){
     let x=1.034+.127*j
     s.arc(x,-.583,.535,.099,.071,.012,j%2?copper:steel,PATINA)
     s.arc(x,-.583,.519,.099,.071,.013,j%2?copper:steel,PATINA,j%2?0:PI,j%2?PI:TAU)
    }
   }
  })
  for(let x of [.847,1.577])line(s,[[x,-.76],[x,-.459]],.564,indigo,.022,WOOD)
  line(s,[[.824,-.523],[1.612,-.523]],.525,steel,.013,GILDING)
 },
 steer(h){
  h.rim({rx:.469,ry:.441,r:.033,c:iron,grip:indigo,bead:copper,mode:PATINA,wrap:19})
  h.pair(()=>{
   h.spoke([[0,0,.043],[.254,-.003,.034],[.462,.064,.054]],iron,PATINA,copper)
   for(let j=0;j<3;j++)h.line(circle(.185+.084*j,-.018,.063,.034,18).map(([x,y])=>[x,y,.053+.006*j]),j%2?copper:steel,.009,{mode:GILDING,n:23})
   hands(h,.336,.147,.197,copper)
  })
  h.medallion({r:.114,c:indigo,trim:steel,n:9})
 },
 move(id,dash,shell,o,paint){
  const sets=[0,1,2].map(j=>pivot(id,shell,paint,.997+j*.219,-.514,.489,(b,d)=>{
   for(let i=-1;i<=1;i++){
    let x=.072*i
    b.arc(x,-.056,d+.01*i,.05,.083,.008,i===0?copper:steel,PATINA)
    line(b,[[x,-.138],[x,-.176]],d,steel,.008)
    dot(b,x,-.176,d-.011,.015,steel,JADE)
   }
  }))
  return (t,dt,a)=>sets.forEach((q,i)=>{
   let open=a.skill&&a.focus?.count>i
   q.scale.y=damp(q.scale.y,open?.349:1,9,dt)
   q.rotation.z=damp(q.rotation.z,(open?-.61:0)-.201*a.steer+.071*sin(2.625*t+i),10,dt)
  })
 }
}

// 篆刻. Vermilion and mottled stone have separate layers. The negative
// channels remain clear when the seal drops against the matching bed.
const ochre='#c14229',red='#831d23',russet='#531e22',stone='#baa488',cream='#f8daaa'
function meander(b,x,y,d,n=1){
 const f=(u,v)=>[x+.041*n*u,y+.041*n*v]
 for(let i of [-1,1]){
  line(b,[f(.43*i,-1.5*i),f(2*i,-1.5*i),f(2*i,1.57*i),f(.51*i,1.57*i),f(.51*i,.745*i),f(1.27*i,.748*i),f(1.27*i,-.64*i),f(.322*i,-.64*i)],d,cream,.007,CERAMIC,{n:21})
 }
}
export const engraving={
 draft:c=>({top:-.427,curve:.03,edgeHeight:.033,base:russet,deep:'#291720',material:INK,finish:JADE,rim:cream,face:stone,lacing:ochre,window:.706,roof:.041,mirrorCurve:.1,dial:2,center:.035,hub:-.902,fuel:[.742,-.658,.551,.123]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.133,-.458],[1.378,-.39],[1.721,-.283],[1.828,-.653],[.886,-.768],[.216,-.757]],.641,stone,JADE,russet,.017)
   for(let j=0;j<7;j++)line(s,[[.379+j*.196,-.458],[.418+j*.196,-.589],[.492+j*.187,-.738]],.603,j%2?russet:cream,.0032,INK)
   for(let x of [.961,1.271]){
    facet(s,[[x-.141,-.691],[x-.141,-.464],[x+.137,-.464],[x+.137,-.691]],.57,k<0?red:ochre,INK,cream,.008)
    if(k>0||x<1)meander(s,x,-.571,.541,1.253)
   }
   rail(s,[[.316,-.769],[.741,-.786],[1.24,-.737],[1.828,-.647]],.558,red,.018,LACQUER,cream)
  })
 },
 steer(h){
  h.rim({rx:.487,ry:.41,p:.459,c:russet,mode:WOOD,grip:red,r:.036,bead:cream})
  h.pair(()=>{
   h.spoke([[0,.016,.079],[.247,.018,.038],[.488,.025,.061]],ochre,INK,cream)
   h.line([[.121,.019,.058],[.175,-.034,.053],[.301,-.034,.061],[.301,.046,.058],[.416,.046,.064]],cream,.009,{mode:JADE})
   hands(h,.337,.132,.169,cream)
  })
  h.medallion({shape:.234,r:.136,c:russet,mode:JADE,trim:cream})
 },
 move(id,dash,shell,o,paint){
  let seal=pivot(id,shell,paint,-1.271,-.581,.516,(b,d)=>{
   facet(b,[[-.093,-.085],[-.093,.081],[.093,.081],[.093,-.085]],d,red,LACQUER,stone,.008)
   meander(b,0,0,d-.023,.923)
   blade(b,-.05,.08,d-.008,.058,.126,.021,cream,JADE,red)
  })
  return (t,dt,a)=>{
   let z=a.skill&&!a.focus?.count?.066+.051*a.brake:0
   seal.position.y=damp(seal.position.y,.516*(-.581+z+.131*smooth(a.air,0,.32)),19,dt)
  }
 }
}
// 活字. The four paper faces use the same offline brush face as the
// inscriptions. The four sorts are separate, raised wooden blocks.
const wood='#805534',resin='#353036',lake='#27584e',paper='#f2deb5'
export const types={
 draft:c=>({top:-.436,edgeHeight:.089,curve:.039,base:wood,deep:resin,face:lake,rim:maple,lacing:paper,material:WOOD,finish:PAPER,dial:5,window:.717,mirrorCurve:.161,hub:-.919,fuel:[-.68,-.627,.552,.126]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.051,-.61],[.725,-.607],[1.176,-.581],[1.756,-.498]],.68,.144,wood,WOOD,resin,paper)
   if(k<0)for(let n=0;n<3;n++)for(let j=0;j<7;j++){
    let x=.942+.086*j,y=-.714+.097*n
    facet(s,[[x,y],[x+.079,y],[x+.079,y+.092],[x,y+.092]],.572,n===1&&j%3?resin:lake,WOOD,maple,.004)
    let motif=(n*2+j*3)%4
    // The stored type blocks face into the case, so their mirrored
    // carved strokes brighten against dark ink in the surrounding cells.
    if((j+3*n)%9!==0)s.emblem(x+.039,y+.046,.549,.069,.078,[motif*.25,.5,.25,.5],paper)
    else line(s,[[x+.009,y+.061],[x+.066,y+.061]],.549,wood,.006,WOOD)
   }
   rail(s,[[.309,-.754],[.8,-.768],[1.392,-.737],[1.805,-.625]],.543,resin,.023,WOOD,maple)
  })
  facet(s,[[.462,-.724],[1.294,-.724],[1.294,-.412],[.462,-.412]],.58,resin,WOOD,maple,.016)
  line(s,[[.486,-.587],[1.262,-.587]],.566,wood,.023,WOOD)
 },
 steer(h){
  h.rim({rx:.483,ry:.42,p:.526,r:.037,c:wood,mode:WOOD,bead:maple,grip:resin,wrap:8})
  h.pair(()=>{
   h.spoke([[0,0,.074],[.185,-.012,.061],[.391,.019,.054],[.479,.023,.067]],lake,WOOD,maple)
   for(let j=0;j<4;j++)h.line([[.169+.068*j,-.052,.043],[.169+.068*j,.014,.053],[.22+.068*j,.014,.054]],paper,.008,{mode:WOOD})
   hands(h,.381,.143,.187,maple)
  })
  h.medallion({r:.109,c:lake,trim:paper,mode:WOOD,shape:.256})
 },
 move(id,dash,shell,o,paint){
  const g=[0,1,2,3].map(j=>pivot(id,shell,paint,.604+.183*j,-.59,.506,(b,d)=>{
   facet(b,[[-.085,-.089],[-.085,.089],[.083,.089],[.083,-.089]],d,j%2?lake:wood,WOOD,maple,.007)
   b.emblem(0,0,d-.019,.147,.147,[j*.25,.5,.25,.5],paper)
  }))
  return (t,dt,a)=>g.forEach((q,j)=>{
   let n=a.skill?a.focus?.count||0:-1
   q.position.y=damp(q.position.y,.506*(-.609+(n>j?.089:n===j?.031:0)),16,dt)
   q.rotation.z=n===j?.073*sin(5*t):0
  })
 }
}

// 珠算. Seven rods in each frame, two beads above the divider and
// five below. The middle rods answer successive decimal carries.
const box='#642e27',bean='#ad5740',rim='#e9b266',jade='#7dd2a8',lacquer='#291d26'
export const abacus={
 draft:c=>({top:-.414,curve:.033,edgeHeight:.073,material:WOOD,finish:LACQUER,rim,lacing:jade,face:bean,base:box,deep:lacquer,window:.71,roof:.039,mirrorCurve:.136,dial:5,hub:-.9,fuel:[-.716,-.637,.547,.116]}),
 carve(b,o,s){
  s.pair(k=>{
   rail(s,[[.163,-.46],[.632,-.434],[1.298,-.402],[1.805,-.239]],.589,bean,.026,WOOD,rim)
   facet(s,[[.893,-.766],[1.536,-.766],[1.536,-.365],[.893,-.365]],.628,lacquer,INK,rim,.012)
   for(let j=0;j<7;j++){
    let x=.967+.082*j
    line(s,[[x,-.76],[x,-.372]],.612,rim,.005,WOOD)
    for(let n=0;n<2;n++)dot(s,x,-.402-.043*n-.027*(j%3===1),.569,.019,n?bean:jade,JADE,1.79)
    for(let n=0;n<5;n++){
     if(n===4&&j%2===1&&k===1)continue
     let y=-.737+.039*n+(j%2===0&&n>2?.032:0)
     dot(s,x,y,.571,.0187,n===3?maple:bean,WOOD,1.826)
    }
   }
   rail(s,[[.903,-.506],[1.518,-.506]],.537,box,.014,WOOD,rim)
   for(let j=0;j<5;j++)dot(s,.398+.092*j,-.511,.544,.012,j%2?rim:jade,JADE)
  })
 },
 steer(h){
  h.rim({rx:.483,ry:.404,r:.041,p:.65,c:box,mode:WOOD,grip:lacquer,bead:rim})
  h.pair(()=>{
   h.spoke([[.054,.011,.061],[.233,-.008,.062],[.484,.012,.063]],lacquer,WOOD,bean)
   h.line([[.086,0,.031],[.439,0,.041]],rim,.006,{mode:GILDING})
   for(let j=0;j<5;j++)h.oval([.166+.054*j,-.004,.051],[.023,.039,.02],j===2?jade:bean,{mode:j===2?JADE:WOOD,m:6,n:12})
   hands(h,.37,.096,.141,rim)
  })
  h.medallion({r:.109,shape:.468,c:box,mode:WOOD,trim:jade})
 },
 move(id,dash,shell,o,paint){
  let links=[0,1,2].map(j=>pivot(id,shell,paint,1.049+j*.164,-.581,.517,(b,d)=>dot(b,0,0,d,.019,jade,JADE,1.81)))
  return (t,dt,a)=>links.forEach((q,i)=>{
   let n=a.skill?a.focus?.count||0:0
   q.position.y=damp(q.position.y,.517*(-.583+.044*max(n>i?1:n===i&&a.skill?a.focus?.charge||0:0,smooth(a.posted?.[i]||0,0,.206))),29,dt)
   q.scale.setScalar(1+smooth(a.posted?.[i]||0,.201,.318)*.063)
  })
 }
}
// 湖笔. The ferrule, bamboo shaft and loaded hairs all move about
// the rest. The stroke length on the tray follows the held bend.
const wash='#364055',wax='#944235',pulp='#ede8d5'
export const hair={
 draft:c=>({top:-.413,edgeHeight:.145,flare:.023,curve:.053,base:wash,face:pulp,deep:crow,rim:maple,window:.738,material:INK,finish:PAPER,dial:1,mirrorCurve:.622,center:-.063,hub:-.899,fuel:[-.71,-.654,.529,.124]}),
 carve(b,o,s){
  s.pair(k=>{
   band(s,[[.237,-.617],[.77,-.548],[1.26,-.535],[1.856,-.434]],.668,.127,pulp,PAPER,'#aea694',maple)
   for(let j=0;j<11;j++){
    let y=-.537-s.r()*.106
    let p=[[.426,y,.002],[.883,y+.069,.019],[1.346,y+.061*sin(j),.006],[1.78,y+.214,.001]]
    line(s,p,.593,j%3?wash:crow,.005,INK)
   }
   for(let j=0;j<14;j++)dot(s,.724+s.r()*.941,-.462-s.r()*.188,.573,.003+s.r()**2*.016,j%4?crow:wax,INK,.713)
   rail(s,[[.356,-.767],[.983,-.758],[1.501,-.664],[1.877,-.498]],.554,crow,.027,WOOD,wax)
  })
  for(let x of [.912,1.334])line(s,[[x-.094,-.55],[x,-.677],[x+.092,-.5]],.558,wax,.017,WOOD)
 },
 steer(h){
  h.rim({rx:.485,ry:.433,r:.036,c:pulp,mode:PAPER,grip:crow,bead:wax,wrap:15})
  h.pair(()=>{
   h.spoke([[0,-.03,.041],[.229,.019,.073],[.463,.026,.035]],wash,INK,pulp)
   for(let j=0;j<5;j++)h.line([[.143,.032,.058],[.283,-.056+.021*j,.057],[.417,.021,.043]],j===1?wax:pulp,.004,{mode:INK})
   hands(h,.374,.102,.174,maple)
  })
  h.medallion({c:crow,r:.107,trim:wax,n:6})
 },
 move(id,dash,shell,o,paint){
  const quill=pivot(id,shell,paint,1.194,-.583,.493,(b,d)=>{
   rail(b,[[-.147,0],[.316,0]],d,maple,.021,WOOD,wax)
   line(b,[[-.218,0],[-.137,0]],d-.011,crow,.031,LACQUER)
   for(let j=0;j<10;j++){
    let y=(j-5)*.0044
    line(b,[[-.208,y,.004],[-.284,y*1.72,.008],[-.329,y,.007],[-.417,-.023,.001]],d-.023-j*.0009,j%2?crow:wash,.007,INK)
   }
   dot(b,.329,0,d-.019,.021,wax)
   thread(b,-.201,0,d-.047,.027,.002,.017,3,maple)
  })
  return (t,dt,a)=>{
   quill.rotation.z=damp(quill.rotation.z,.127-.539*a.steer,11,dt)
   quill.position.x=.493*(1.176-.19*(a.focus?.charge||0))
  }
 }
}

// 杆秤. The notches live on the beam. The pan hangs vertically under
// its own suspension and the weight moves along the tilting arm.
const metal='#b77b3d',sun='#e9b854',rosewood='#593521'
function salver(b,d){
 b.arc(0,-.111,d,.076,.021,.006,sun,PATINA)
 for(let j of [-1,1])line(b,[[0,0],[j*.061,-.108]],d,metal,.004,CORD)
 b.arc(0,-.108,d,.074,.047,.011,metal,PATINA,PI,TAU)
}
export const beam={
 draft:c=>({top:-.419,edgeHeight:.122,curve:.074,material:WOOD,finish:JADE,base:rosewood,deep:'#251f28',face:maple,lacing:cream,rim:metal,window:.719,dial:1,mirrorCurve:.288,center:-.064,hub:-.924,fuel:[-.732,-.673,.532,.121]}),
 carve(b,o,s){
  s.pair(()=>{
   let c=[[.096,-.501],[.51,-.483],[.868,-.485],[1.351,-.409],[1.73,-.317]]
   rail(s,c,.627,rosewood,.047,WOOD,sun)
   rail(s,[[.34,-.749],[.826,-.735],[1.437,-.729],[1.821,-.591]],.552,rosewood,.033,WOOD,sun)
   for(let i=0;i<28;i++){
    let x=.411+.042*i,y=-.493+.155*(x-.624)**2
    dot(s,x,y,.581,i%5?.006:.012,i%5?sun:cream)
   }
  })
  for(let j=0;j<3;j++)lozenge(s,-.976-j*.165,-.626+j*.029,.532,.064,.069,j%2?metal:rosewood,WOOD,sun)
  facet(s,[[.843,-.711],[.967,-.47],[1.104,-.711]],.546,rosewood,WOOD,metal)
  dot(s,.966,-.485,.509,.047,sun,PATINA)
 },
 steer(h){
  h.rim({rx:.474,ry:.433,r:.041,c:rosewood,mode:WOOD,grip:lacquer,bead:metal,wrap:13})
  h.pair(()=>{
   h.spoke([[.016,-.023,.042],[.203,.008,.024],[.47,.023,.039]],maple,WOOD,sun)
   for(let i=0;i<5;i++)h.oval([.14+i*.06,.011,.046],[.011,.011,.009],cream,{mode:GILDING,n:6,m:5})
   h.line([[.046,-.066,.042],[.251,-.041,.042],[.487,-.051,.051]],metal,.01,{mode:WOOD})
   hands(h,.347,.104,.193,metal)
  })
  h.medallion({r:.117,c:metal,mode:WOOD,trim:cream})
 },
 move(id,dash,shell,o,paint){
  let d=.487,x=.964,y=-.493,lever=pivot(id,shell,paint,x,y,d,(b,d)=>{
   rail(b,[[-.239,0],[.481,0]],d,metal,.017,PATINA,cream)
   for(let j=0;j<19;j++)dot(b,.012+.021*j,0,d-.019,.006,j%5?cream:rosewood)
  })
  let pan=pivot(id,shell,paint,x,y,d,(b,d)=>salver(b,d-.021))
  let weight=pivot(id,shell,paint,x,y,d,(b,d)=>{
   line(b,[[0,.02],[0,-.088]],d-.014,sun,.005,CORD)
   facet(b,[[-.052,-.145],[.052,-.145],[.026,-.061],[-.022,-.061]],d-.016,metal,PATINA,sun)
  })
  return (t,dt,a)=>{
   let q=a.skill?a.focus?.heave||0:a.steer*.625
   let angle=lever.rotation.z=damp(lever.rotation.z,q*.191,11,dt)
   const lift=(obj,len)=>{
    obj.position.x=d*(x+len*cos(angle));obj.position.y=d*(y+len*sin(angle))
   }
   lift(pan,-.205);lift(weight,.273-q*.168)
  }
 }
}
// 太湖石. Pierced limestone with three cut-throughs per stone. The
// red branch threads the largest opening, and lifts on the return.
const limestone='#83988b',cave='#223839',patina='#536e65',mapleRed='#ad3f2c'
function rock(b){
 const loop=(x,y,u,v,phase)=>Array.from({length:21},(_,j)=>{
  let a=TAU*j/21,s=1+.179*sin(4*a+phase)
  return [x+u*s*cos(a),y+v*s*sin(a)]
 })
 let outline=[[.84,-.729],[.879,-.591],[.946,-.51],[.907,-.446],[1.01,-.348],[1.102,-.414],[1.14,-.561],[1.253,-.495],[1.296,-.38],[1.372,-.324],[1.472,-.456],[1.398,-.572],[1.512,-.649],[1.463,-.709]]
 let holes=[loop(1.012,-.459,.038,.046,.74),loop(1.068,-.62,.073,.051,.081),loop(1.341,-.491,.046,.074,3.218)]
 b.fill(outline,.584,limestone,INK,holes)
 for(let h of [outline,...holes]){
  line(b,[...h,h[0]],.573,cave,.015,INK,{n:34})
  line(b,h.map(([x,y])=>[x+.007,y+.005]),.562,paper,.0041,INK,{n:35})
 }
 for(let j=0;j<7;j++)line(b,[[.935+j*.074,-.692],[.973+j*.074,-.651],[.921+j*.074,-.582]],.543,patina,.0067,INK)
}
export const gardenStone={
 draft:c=>({top:-.44,curve:.034,edgeHeight:.114,window:.804,base:patina,material:INK,finish:INK,face:limestone,deep:cave,lacing:paper,rim:limestone,mirrorCurve:.73,dial:3,hub:-.905,fuel:[.686,-.632,.538,.115]}),
 carve(b,o,s){
  s.pair(()=>{
   band(s,[[.066,-.572],[.687,-.531],[1.176,-.554],[1.727,-.44]],.686,.167,cave,INK,'#15292e',limestone)
   rock(s)
   rail(s,[[.389,-.759],[.941,-.774],[1.398,-.746],[1.833,-.584]],.53,patina,.027,WOOD,mapleRed)
  })
 },
 steer(h){
  h.rim({rx:.479,ry:.439,r:.039,c:limestone,grip:cave,mode:INK,bead:mapleRed,wrap:14})
  h.pair(()=>{
   h.spoke([[.042,.006,.082],[.205,-.036,.041],[.349,-.021,.057],[.474,.042,.049]],patina,INK,paper)
   h.line([[.108,.011,.037],[.219,.026,.055],[.324,-.008,.047],[.427,.039,.048]],mapleRed,.008,{mode:WOOD})
   knuckle(h,.764,.016,mapleRed,1.5)
   hands(h,.349,.12,.169,limestone)
  })
  h.medallion({r:.131,c:cave,trim:limestone,n:5,mode:INK})
 },
 move(id,dash,shell,o,paint){
  let branch=pivot(id,shell,paint,-1.114,-.643,.512,(b,d)=>{
   line(b,[[0,0],[-.07,.122],[-.17,.136],[-.27,.23]],d,cave,.011,WOOD)
   for(let j=0;j<7;j++){
    let x=-.068-.035*j,y=.106+.014*j
    for(let i=0;i<3;i++)blade(b,x,y,d-.004*j,2.38+(i-1)*.64+.532*j,.078,.013,i===1?sun:mapleRed,INK,'')
   }
  })
  return (t,dt,a)=>branch.rotation.z=damp(branch.rotation.z,.143*sin(2.41*t)-.411*(a.focus?.charge||0)+.081*a.steer,6,dt)
 }
}
