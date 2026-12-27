// 礼芳河窑柴扎排，下建溪、接昌江。剖面细节给近岸看，远处只留扇形柴垛、篾圈与斗笠。
import {rng,mix,smooth} from '../data.js'
import {PI,TAU} from '../util.js'
import {chain,beam,jewel} from '../world/toolkit.js'
import {articulate} from '../world/movingPart.js'
import {foamUnderKeel} from '../world/boats.js'
import {skin} from '../craft.js'
import {beside} from './yards.js'
import {ink,blue,ebony,gold,lacquer,vase,lampion,throwPot} from './ceramic.js'
const {abs,sin,cos}=Math
const sides=[-1,1]
const wood='#754734',umber='#502b21',reed='#ca9e5b',pitch='#382126',saw='#edbd79',sash='#cc5732',lace='#eddbaf',gunny='#a58054',russet='#a45434'
function circle(b,x,y,z,r,c,n,depth=0){
 const a=[x,y,z]
 for(let i=0;i<n;i++){
  const p=u=>[x,y+r*sin(TAU*u/n),z+r*cos(TAU*u/n)]
  b.quad(a,p(i),p(i+1),a,c,1+depth*cos(i))
 }
}
function billet(b,x,y,z,h,r,c,tip=.937,n=7){
 const l=x-h*.5,a=x+h*.5
 beam(b,[l,y,z],[a,y,z],r,c,r*tip,n,skin.wood)
 circle(b,l,y,z,r,saw,n,.117);circle(b,a,y,z,r*tip,reed,n,.167)
 b.detail=true
 for(let [u,v] of [[l-.008,r],[a+.008,r*tip]]){
  circle(b,u,y,z,v*.651,gunny,n,.071)
  circle(b,u+(u<x?-.006:.006),y,z,v*.367,saw,n,.031)
 }
 b.detail=false
}
function sheaf(b,R,x,y,z,h,r,n){
 let m=0
 for(let j=0;j<n;j++){
  let count=n-j
  for(let i=0;i<count;i++){
   let az=z+(i-(count-1)*.5)*r*1.931
   billet(b,x+(R()-.5)*.673,y+j*1.687*r+r,az,h+(R()-.411)*.873,r*(.904+.125*R()),[wood,umber,gunny,russet][m%4],.839+.199*R(),6)
   m++
  }
 }
 for(let k of sides){
  const p=x+k*h*.278,top=y+((n-1)*1.687+2)*r
  const outline=[[n*r*.984,r*.75],[n*r*.932,r*1.54],[r*.759,top-y-r*.251],[0,top-y+.011],[-r*.714,top-y-r*.169],[-n*r*.93,r*1.649],[-n*r,r*.72],[-n*r*.854,.028],[n*r*.89,.038],[n*r*.984,r*.75]]
  for(let i=0;i<2;i++)chain(b,outline.map(([u,v])=>[p+i*.114,y+v,z+u]),i?reed:lace,.057,5)
 }
}
// 斗笠的压篾、衣领和撑篙手。劳作姿态固定在排头，手握住竹篙的两端。
function poleMan(b,x,y,z,k=1){
 const q=(a,v,c)=>[x+a*k,y+v*k,z+c*k],coat='#275177',cuff='#13345b',flesh='#d99965'
 const arm=(a,d,r,c,h=r)=>beam(b,q(...a),q(...d),r*k,c,h*k,7,skin.cloth)
 const oval=(a,v,c,i,j,w,t)=>jewel(b,...q(a,v,c),i*k,j*k,w*k,t,9,5)
 for(let dir of sides){
  let ankle=[dir*.266,.114,dir*.168],knee=[dir*.190,.441,dir*.106+.184]
  oval(dir*.261,.051,dir*.168+.073,.107,.072,.193,ebony)
  arm(ankle,knee,.067,cuff,.089)
  arm(knee,[dir*.116,.893,.0],.139,ink,.181)
  arm([dir*.248,.203,dir*.144+.053],[dir*.227,.266,dir*.125+.08],.098,gunny)
 }
 arm([.033,.522,.068],[0,.97,-.029],.354,coat,.209)
 arm([0,.893,0],[-.091,1.472,.127],.216,coat,.314)
 arm([.01,.906,.0],[-.014,1.026,.017],.253,sash,.251)
 arm([.151,1.563,.289],[-.181,1.168,.314],.028,lace)
 arm([-.304,1.528,.276],[.104,1.129,.261],.033,cuff)
 const pole=(t)=>[.487-.866*t,1.775-1.922*t,.552+1.716*t]
 for(let dir of sides){
  const sh=[dir*.289-.054,1.394,.112],hand=pole(dir===1?.082:.429),elbow=[dir*.41-.084,dir>0?1.094:1.075,dir>0?.448:.601]
  arm(sh,elbow,.161,coat,.123);arm(elbow,hand,.131,coat,.082)
  oval(...sh,.144,.161,.145,coat)
  oval(...elbow,.132,.144,.132,coat)
  arm(elbow.map((v,i)=>mix(v,hand[i],.768)),hand,.119,cuff,.091)
  oval(...hand,.068,.081,.077,flesh)
 }
 arm(pole(-.429),pole(1.925),.037,reed,.057)
 for(let j=0;j<7;j++)arm(pole(j*.254),pole(j*.254+.023),.05,umber)
 oval(-.125,1.716,.217,.169,.198,.154,flesh)
 oval(-.142,1.737,.118,.182,.19,.143,ink)
 oval(-.119,1.677,.37,.021,.045,.024,flesh)
 for(let i of sides)arm([-.124+i*.044,1.712,.369],[-.124+i*.105,1.722,.335],.012,ebony)
 let [a,v,c]=q(-.167,1.758,.243)
 throwPot(b,a,v,c,.491*k,.361*k,[[.147,.02,ebony],[1,-.159,wood],[1,-.049,reed],[.614,.31,gunny],[.296,.611,gunny],[.136,.716,reed],[0,.729]],17)
 b.detail=true
 for(let i=0;i<12;i++)arm([-.167,2.026,.243],[-.167+.489*sin(i*PI/6),1.741,.243+.489*cos(i*PI/6)],.009,umber)
 b.detail=false
}
function timberRaft(b,id){
 const R=rng(4572+id*518)
 for(let i=0;i<10;i++){
  const z=(i-4.5)*.427,r=.213+.019*R()
  billet(b,0,.013,z,13.371+R(),r,[wood,russet,umber,wood][i%4],.985,8)
 }
 for(let i of [-5.553,-1.851,2.614,5.777]){
  b.clad(skin.wood,i,.203,0,.453,.174,4.311,wood)
  for(let dir of sides){
   for(let n=0;n<4;n++){
    const p=i+(n-1.5)*.111
    chain(b,[[p,-.132,dir*2.108],[p,.208,dir*2.211],[p,.386,dir*1.898],[p,.389,dir*1.756],[p,.127,dir*1.537],[p,.712,dir*1.801]],n%2?gunny:reed,.051,5)
   }
   b.pole(i,dir*1.797,.11,.894,.074,umber,.057,7,skin.wood)
   b.pole(i,dir*1.797,.825,.134,.08,saw,.081,7)
  }
 }
 for(let q of [-1.266,-.584,.015,.661,1.309])b.clad(skin.wood,-.164,.316,q,11.959,.121,.57,q>0?wood:umber)
 if(id!==0){
  sheaf(b,R,-2.679,.431,-.023,5.82,.233,id===1?6:5)
  if(id===1)sheaf(b,R,2.408,.439,.878,3.684,.164,4)
  else{
   sheaf(b,R,1.733,.426,-.302,2.13,.237,4)
   poleMan(b,4.211,.438,.683,1.187)
  }
 }else{
  for(let i=-2;i<=2;i++)for(let j of sides){
   const x=i*1.657-.41,z=.773*j
   b.pole(x,z,.441,.966,.563,gunny,.614,12,skin.sail)
   for(let h of [.532,.674,1.211,1.364])b.pole(x,z,h,.062,.631,reed,.624,12)
   vase(b,x,1.257,z,.579,1.457+(i%2)*.191,(j+2+i+3)%3,12)
   for(let dir of sides)chain(b,[[x+dir*.483,.472,z+.287],[x+dir*.543,1.511,z+.286],[x+dir*.361,2.116,z+.293]],lace,.033,4)
  }
  poleMan(b,4.777,.436,.638,1.21)
 }
 const x=-5.448,z=-1.689
 b.pole(x,z,.213,4.573,.08,wood,.051,7,skin.wood)
 b.clad(skin.wood,x,4.336,z+.41,.123,.147,1.877,umber)
 lampion(b,x,3.756,z+1.096,.911)
 flag(b,x,4.5,z,1.281,id===2)
}
function flag(b,x,y,z,k,other){
 const p=(u,v)=>[x-k*(.09+v*(1.469-.246*u)),y+(.164-u)*k*.863+k*(.121*sin(4.37*v)+.153*v),z+k*(.376*v+.219*sin(6.417*v))]
 for(let i=0;i<9;i++)for(let j=0;j<8;j++){
  const a=i/9,d=(i+1)/9,e=j/8,f=(j+1)/8
  const c=i===0||i===8?gold:other?blue:lacquer
  b.quad(p(a,e),p(d,e),p(d,f),p(a,f),c,1,29,[a,e,d,e,d,f,a,f])
 }
}

// 以绞盘、斜木、滑车构成临水的转运架。主路从高处望见满载的吊篮，筏道从下方看篾绳。
function axle(b,x,y,z,r,length,c){
 const h=length/2
 beam(b,[x-h,y,z],[x+h,y,z],r,c,r,14,skin.wood)
 for(let k of sides){
  const u=x+k*h
  circle(b,u,y,z,r,c,14,.157)
  circle(b,u+k*.011,y,z,.763*r,ebony,14)
  circle(b,u+k*.021,y,z,.297*r,gold,12)
 }
}
const cradle=(b,wooden)=>{
 if(wooden){
  sheaf(b,rng(22623),0,.074,0,5.482,.284,4)
  for(let k of sides)b.clad(skin.wood,k*1.536,-.162,0,.353,.224,2.68,umber)
 }else{
  for(let i=0;i<6;i++)b.clad(skin.wood,0,-.193,(i-2.5)*.47,4.78,.218,.452,wood)
  for(let k of sides){
   b.clad(skin.wood,k*2.301,-.36,0,.188,1.763,2.788,gunny)
   b.clad(skin.wood,0,-.182,k*1.313,4.631,1.223,.118,gunny)
   for(let h of [.002,.92,1.147])b.clad(skin.wood,0,h,k*1.319,4.842,.107,.164,reed)
   for(let x of [-1.47,0,1.47]){
    vase(b,x,0,.663*k,.618,2.312+(x===0?.461:0),k<0?0:1,15)
   }
   for(let i=-4;i<=4;i++){
    b.clad(skin.wood,i*.554,.068,k*1.41,.092,1.137,.083,lace)
   }
  }
 }
 for(let d of sides){
  let y=wooden?1.641:2.194
  b.clad(skin.wood,d*y,0,0,.14,.123,2.953,pitch)
  for(let k of sides){
   const p=[d*y,-.042,k*1.478],q=[d*y,1.369,k*1.469]
   beam(b,p,q,.061,lace,.063,6)
   beam(b,q,[d*.49,3.663,k*.133],.064,reed,.071,6)
   jewel(b,...q,.114,.158,.124,gunny,6,4)
  }
 }
 axle(b,0,3.622,.0,.224,1.734,wood)
}
function frame(b){
 const draw=(a,q,r,c=wood,h=r)=>beam(b,a,q,r,c,h,8,skin.wood)
 // 支撑木下到水线以下，前排横梁和后排交叉撑在两层平台之间。
 for(let x of [-6.19,-2.034,2.034,6.19]){
  for(let z of [-3.327,.271,3.221]){
   b.pole(x,z,-1.923,5.389,.439,umber,.333,9,skin.wood)
   b.pole(x,z,.193,.326,.474,ebony,.433,9)
   for(let h of [2.827,3.057,3.278])b.pole(x,z,h,.113,.391,reed,.397,9)
  }
  b.clad(skin.wood,x,3.321,0,.64,.436,8.681,wood)
 }
 for(let k of [-1,0,1])for(let d of sides){
  draw([4.135*k+d*2.071,.336,3.647],[4.135*k-d*2.071,3.378,3.647],.123,wood)
  draw([4.135*k+d*2.071,.326,-3.648],[4.135*k-d*2.071,3.377,-3.648],.117,wood)
 }
 for(let j=0;j<16;j++)b.clad(skin.wood,0,3.72,(j-7.5)*.547,13.987,.206,.532,j%2?wood:gunny)
 for(let k of sides){
  b.clad(skin.wood,0,3.422,k*4.107,14.421,.323,.403,umber)
  b.clad(skin.wood,0,3.724,k*4.119,14.258,.093,.416,reed)
  for(let i=0;i<5;i++){
   let z=(i-2)*1.916,x=k*6.597
   b.pole(x,z,3.283,1.931,.12,wood,.106,8,skin.wood)
   b.pole(x,z,5.141,.143,.159,gold,.121,8)
   if(i<4)for(let h of [4.372,4.926])draw([x,h,z],[x,h,z+1.935],.086,h>4.5?reed:wood)
  }
  lampion(b,k*6.596,5.858,3.829,1.278)
  for(let z of [-1.896,.779]){
   const foot=[k*2.684,3.729,z]
   draw(foot,[k*.935,18.041,-.447],.359,wood,.202)
   draw([k*4.983,3.961,z*1.613],[k*1.931,10.312,z*.424],.247,pitch,.183)
  }
  draw([k*1.763,4.342,-1.516],[k*.644,14.79,8.775],.324,russet,.226)
  draw([k*1.591,9.839,.423],[k*1.071,11.983,5.827],.199,umber,.157)
  draw([k*2.117,4.499,3.792],[k*1.101,11.423,5.441],.199,wood,.211)
  for(let n=0;n<2;n++)beam(b,[k*.871+n*.078,17.684,-.529],[k*.686+n*.078,14.723,8.544],.057,reed,.049,5)
  beam(b,[k*5.966,4.252,-3.608],[k*1.044,17.496,-.441],.061,lace,.053,5)
  // 顶部风旗和两侧吊灯，下面的索端留给独立的滚轮。
  b.clad(skin.wood,k*1.547,15.673,-.126,.172,.156,2.353,wood)
  draw([k*1.547,15.673,.935],[k*1.547,14.641,.935],.036,ebony)
  lampion(b,k*1.547,13.793,.935,1.714)
 }
 for(let n=0;n<4;n++){
  const y=6.42+n*3.331
  const w=4.913-.242*(y-4.119)
  const z=.633-(y-4.119)*.079
  b.clad(skin.wood,0,y,z,w+.838,.344,.577,wood)
  b.clad(skin.wood,0,y+.36,z,w+.964,.132,.582,reed)
  if(n<3)for(let dir of sides)draw([dir*w*.5,y,z],[-dir*(w-.72)*.5,y+3.32,z-.276],.127,dir>0?pitch:gunny)
 }
 for(let h of [17.173,17.42,17.671,17.913])b.clad(skin.wood,0,h,-.454,2.343,.133,.749,h<17.6?reed:lace)
 b.clad(skin.wood,0,18.043,-.451,3.769,.394,1.045,wood)
 b.clad(skin.wood,0,18.385,-.441,3.95,.128,1.171,reed)
 b.pole(0,-.445,18.426,4.363,.102,wood,.068,7,skin.wood)
 flag(b,0,22.014,-.446,2.014,true)
 axle(b,0,14.491,8.324,.447,2.589,wood)
 for(let i of sides){
  axle(b,i*.437,14.491,8.324,.611,.147,gunny)
  beam(b,[i*.369,14.822,8.471],[i*.464,17.719,-.432],.041,reed,.047,6)
  beam(b,[i*.464,17.719,-.432],[i*.447,5.13,-2.473],.054,lace,.057,6)
  b.clad(skin.wood,i*1.581,4,-2.661,.362,2.03,.693,wood)
 }
 axle(b,0,5.171,-2.677,.543,4.441,gunny)
 for(let x of [-1.441,-1.146,.394,.682,1.193,1.405])axle(b,x,5.171,-2.677,.628,.074,pitch)
 const r=rng(7417)
 for(let k of sides){
  sheaf(b,r,k*4.61,3.951,-.417,2.663,.226,4)
  if(k>0)for(let x of [4.073,5.371])vase(b,x,3.916,2.448,.624,1.973,1,14)
  else poleMan(b,-4.914,3.966,2.392,1.129)
 }
}
export function dockModels(make){
 make('ci_hoist',frame)
 make('ci_tackle',b=>b.pole(0,0,0,1,.066,lace,.066,6))
 for(let j=0;j<2;j++)make('ci_lift'+j,b=>cradle(b,j))
 for(let j=0;j<3;j++)make('ci_driftwood'+j,b=>timberRaft(b,j))
}

// 一前一后两架木吊，绕开桥墩。临江的缆绳和篓子共用吊点，放绳时不会和柴垛脱节。
function gin(o,s,away,dir,k,style,yaw){
 const p=o.pos(s,dir,away,0,6),a=p.theta+yaw
 p.y=-2.056
 const point=(x,y,z)=>beside(p,a,x*k,y*k,z*k)
 if(o.occupied(p,a,15.351*k,9.984*k,1.112)||!o.free(p,9.439*k))return null
 const at=point(0,0,8.684)
 if(!o.clear.rim(at,k*5.411))return null
 o.free(p,9.439*k,true)
 o.free(at,6.416*k,true)
 o.at('ci_hoist',p,a,k)
 for(let dir of sides){
  o.lightAt(p,a,dir*6.596*k,5.858*k,3.829*k)
  o.lightAt(p,a,dir*1.547*k,13.793*k,.935*k)
 }
 const loop=articulate(o,o.model['ci_lift'+style],point(0,4,8.324),a,k)
 const arms=sides.map(d=>[point(d*.44,0,8.709),articulate(o,o.model.ci_tackle,point(d*.44,7.622,8.709),a,k),[k,6.813*k,k]])
 const swivel=point(0,4,8.709)
 return (r,b)=>{
  const up=b.wings[dir+1],echo=1-smooth(r.t-up.at,.179,2.795)
  const h=.5+.5*sin(r.t*(style?.833:.651)+s*.017)
  const y=1.032+8.18*smooth(h,.061,.937)+.473*echo
  swivel.y=p.y+k*y
  loop(swivel,a,k)
  for(let [q,hit,sz] of arms){
   q.y=swivel.y+3.622*k
   sz[1]=(14.491-3.622-y)*k
   hit(q,a,sz)
  }
 }
}
export function pineHarbour(o){
 const hooks=[],log=[],foam=foamUnderKeel(o.pack,o.clock,true)
 for(let row of [[8725,17.711,1,.873,1,-.136],[8796,32.5,1,1.266,0,.336],[8891,19.027,1,.944,1,-.569]]) {
  const swing=gin(o,...row)
  if(swing)hooks.push(swing)
 }
 function raft(s,k,d,scale,style,yaw){
  const p=o.pos(s,k,d,0,6),a=p.theta+yaw
  p.y=-1.979
  if(o.occupied(p,a,17.471*scale,9.416*scale,2.033)||!o.free(p,8.932*scale))return
  o.free(p,8.932*scale,true)
  const sway=articulate(o,o.model['ci_driftwood'+style],p,a,scale)
  const q={...p}
  o.at(foam,{...p,y:-1.984},a,7.903*scale,1,2.659*scale)
  const phase=p.x*.113+p.z*.418
  log.push((r,b)=>{
   const t=r.t,near=1-smooth(abs(s-(r.me.s%o.t.L)),2,55)
   const pulse=r.me.route===6?near*.31:0
   const lift=smooth(r.t-b.wings[k+1].at,0,.31)*(1-smooth(r.t-b.wings[k+1].at,.61,2.35))
   q.y=p.y+(.094+.164*lift+pulse*.219)*sin(1.405*t+phase)
   q.x=p.x+.327*sin(.741*t+phase)
   q.z=p.z+.244*cos(.682*t+phase)
   const tilt=.0169+.0371*lift+.017*pulse
   sway(q,a+.058*sin(t*.668+phase),scale,tilt*sin(1.89*t+phase),.0417*cos(t*2.081+phase))
  })
 }
 for(let entry of [[8697,-1,21.87,1.143,1,-.657],[8734,-1,11.729,1.167,2,.341],[8767,-1,22.33,1.457,1,.071],[8769,-1,9.89,.987,2,.198],[8816,1,11.331,1.286,0,-.391],[8851,-1,12.64,1.16,2,-.148],[8879,-1,26.118,1.314,1,-.193],[8903,-1,10.18,1.163,0,.387],[8834,1,33.16,1.246,1,.292],[8947,-1,15.692,1.667,2,-.327]])raft(...entry)
 return (r,s)=>{
  if(s<8242||s>9327)return
  const b=r.works.raft
  if(!b)return
  for(let run of hooks)run(r,b)
  for(let move of log)move(r,b)
 }
}
