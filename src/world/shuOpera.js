import * as T from 'three'
import {PI,TAU,canvas,basic,texture,geom} from '../util.js'
import {rng,mix,smooth,mod} from '../data.js'
import {local} from '../portals.js'
import {skin} from '../craft.js'
import {beam,carved,relief,chain,ovalArc,jewel} from './toolkit.js'
import {residence} from './shuVillage.js'
const both=[-1,1],{sin,cos,abs,exp,max,min}=Math
const stone='#817359',earth='#655a45',ink='#1a2422',teal='#19423d',tile='#314238',black='#241817'
const silk='#9e3621',rouge='#b63724',dark='#641d19',red='#8b2a1a',amber='#eeaa57',gold='#be8a49',blue='#254659',wood='#653520',lime='#ead4a1'

// A pavilion with a deep proscenium, two side boxes and a short apron.
// The crest traces a pair of windblown pheasant feathers.
function playhouse(b){
 b.clad(skin.brick,0,-18,0,24.76,19.852,12.77,earth,.91,.952)
 b.clad(skin.wall,0,1.536,0,24.583,.48,13.442,stone)
 b.clad(skin.wood,0,1.972,0,24.212,.153,13.36,wood)
 for(let i=-4;i<=4;i++){
  b.clad(skin.lintel,i*2.649,.641,6.319,2.61,.761,.327,red)
  b.clad(skin.wood,i*2.649,.572,6.508,2.684,.123,.221,gold)
 }
 b.clad(skin.wood,0,2.096,-4.977,21.577,10.944,.615,black)
 b.clad(skin.screen,0,2.106,-4.571,12.32,10.331,.381,teal)
 for(let k of both){
  for(let i of [0,1]){
   let z=i===0?4.633:-4.603
   for(let x of [6.892,11.171]){
    b.pole(k*x,z,2.062,10.236,.314,red,.279,9)
    for(let [y,h,m,c] of [[2.124,.436,.395,stone],[2.546,.24,.371,black],[2.732,.092,.353,gold],[11.163,.19,.342,gold],[11.447,.714,.383,teal]]){
     b.pole(k*x,z,y,h,m,c,m,9)
    }
    for(let h=0;h<3;h++){
     let w=1.091+.583*h
     b.clad(skin.wood,k*x,11.61+h*.252,z,w,.243,w*.353,h===0?dark:h===1?teal:gold)
     b.clad(skin.wood,k*x,11.749+h*.238,z,w*.41,.138,w,red)
    }
   }
  }
  for(let j=0;j<=3;j++){
   b.clad(skin.lattice,k*(6.168+j*1.269),2.097,-3.963,1.146,9.964,.163,wood)
   b.pole(k*(6.759+j*1.269),-3.942,2.139,9.921,.093,red)
  }
  b.clad(skin.screen,k*11.137,2.123,0,.174,9.624,8.87,dark)
  b.clad(skin.rail,k*9.117,2.127,4.911,4.22,1.343,.216,dark)
  b.clad(skin.wood,k*9.117,3.411,4.911,4.316,.178,.301,gold)
  for(let i=0;i<4;i++){
   b.lantern(k*(i%2?10.167:8.228),8.227-(i>1?2.331:0)+(i%2)*.662,4.331,rouge,1.863)
   if(i<2)b.pole(k*(i%2?10.167:8.228),4.331,5.961,5.776,.039,black)
  }
  // Pleated draperies. A knotted band gathers each fold at shoulder height.
  const fabric=(u,v)=>{
   let h=2.178+v*9.988,x=7.891-(2.45+4.861*v*v-.933*sin(PI*v))*u
   let z=3.993+sin(u*43.88)*.136+.294*v+.267*sin(v*5.276)
   return [x*k,h+.271*cos(u*TAU)-1.481*v**7*sin(u*PI),z]
  }
  relief(b,fabric,43,9,(u,v)=>u>.959?gold:u<.052?dark:v>.89?red:silk,skin.cloth,(u,v)=>.764+.281*cos(u*43.88))
  b.clad(skin.wood,k*6.838,5.678,4.139,2.741,.397,.67,gold)
  jewel(b,k*6.802,5.921,4.64,.427,.511,.246,rouge,9,5)
  carved(b,[[k*6.731,5.996,4.697,.124],[k*6.041,5.328,4.817],[k*6.17,4.722,4.82],[k*5.619,3.837,4.71,.038]],gold,.072)
  for(let j=0;j<=6;j++){
   const x=k*(j*.916+.223)
   beam(b,[x-.356,11.112,4.805],[x,10.693+.198*cos(j*1.028),4.952],.157,silk,.107)
   beam(b,[x+.412,11.172,4.822],[x,10.691+.198*cos(j*1.028),4.952],.186,dark,.107)
   b.pole(x,4.957,10.441+.198*cos(j*1.028),.36,.084,gold,.036,6)
  }
 }
 for(let k of both){
  b.clad(skin.lintel,0,11.178,k*4.686,22.543,.851,.688,teal)
  b.clad(skin.wood,0,12.003,k*4.686,22.627,.276,.81,wood)
  b.clad(skin.wood,0,11.024,k*4.742,22.71,.134,.767,gold)
 }
 b.clad(skin.wood,0,12.236,0,23.997,.473,11.665,red)
 b.roof(0,12.704,0,27.312,15.041,3.307,tile,gold,true,.71)
 b.clad(skin.lattice,0,14.841,0,15.763,2.332,5.63,dark)
 b.clad(skin.lintel,0,16.807,0,16.66,.497,6.296,teal)
 b.roof(0,17.278,0,20.331,9.092,2.824,ink,gold,true,.616)
 for(let k of both){
  let horns=[[4.37,20.141,0,.316],[6.624,20.421,0,.38],[7.352,21.411,0,.234],[7.897,21.934,0,.083]]
  carved(b,horns.map(([x,...r])=>[k*x,...r]),gold,.24,8,3)
  for(let i of [0,1])b.lantern(k*(9.417-i*1.612),16.387-i*.36,3.169,rouge,1.25)
 }
 jewel(b,0,20.451,0,.737,.977,.412,amber,12,6)
 // A sunburst on the back cloth holds the mask clear of the side curtains.
 for(let i=0;i<44;i++){
  let a=i*TAU/44,r=i%2?4.598:5.271
  const pt=(a,r)=>[r*1.174*sin(a),7.481+.858*r*cos(a),-2.556]
  b.quad(pt(a,3.11),pt(a+.05,r-.66),pt(a+.17,r),pt(a+.145,3.32),i%2?gold:dark)
 }
 for(let [r,c] of [[4.561,dark],[4.437,gold],[4.327,lime]])ovalArc(b,0,7.49,-2.117,r*1.107,r*.954,c,.077,0,TAU,51)
}

// Three pigments, three eyebrow and cheek designs. Each half is drafted
// from the bridge of the nose outwards. The boundaries of the pupils are
// intentionally offset so the gaze is directed down towards the turn.
function faces(){
 const g=canvas(1536,576),R=rng(620455)
 const shape=(d,c,w=0)=>{
  const p=new Path2D(d)
  if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke(p)}
  else{g.fillStyle=c;g.fill(p)}
 }
 const spot=(x,y,r,h,c)=>{
  g.beginPath();g.ellipse(x,y,r,h,0,0,TAU);g.fillStyle=c;g.fill()
 }
 const white='#f7e7ba',dark='#181614',verm='#af2b19',pearl='#fcf1c8',sand='#edbd62'
 for(let j=0;j<3;j++){
  const c=['#b53020','#13616a','#e69729'][j]
  g.save();g.translate(j*512+256,0)
  g.beginPath();g.rect(-256,0,512,576);g.clip()
  g.fillStyle=c;g.fillRect(-256,0,512,576)
  for(let k of both){
   g.save();g.scale(k,1)
   shape('M0 0L267 0L267 260Q224 232 202 152Q168 70 63 58L0 49Z',dark)
   shape('M0 0L238 0L261 99Q204 54 138 51L0 37Z',sand)
   shape('M27 61Q162 64 200 158Q155 88 71 96L7 79Z',white)
   if(j===0){
    shape('M36 175Q124 101 228 173Q187 153 169 165Q231 184 238 274L207 239Q241 314 225 391C219 427 176 449 118 457Q171 430 180 393C184 308 113 311 90 329L39 352Q0 321 32 263Q26 230 81 174Z',white)
    shape('M28 177L96 148Q47 203 85 205C128 210 169 133 205 199Q181 173 160 198Q115 248 49 216Z',dark)
    shape('M13 195L3 128L90 89L45 141L114 106Q95 141 26 167Z',sand)
   }else if(j===1){
    shape('M7 142Q47 84 161 112Q229 130 231 237Q192 143 156 156Q109 165 160 190Q98 193 74 152Q49 141 0 201Z',white)
    shape('M32 227Q44 154 77 172Q174 244 195 154Q236 222 214 325Q210 269 188 264Q188 308 159 321L86 328Q120 430 222 389Q155 454 107 412Q54 376 20 341Z',dark)
    shape('M133 344Q228 333 232 279Q254 387 180 389Q105 393 99 334Z',white)
    shape('M50 226Q93 198 149 219Q92 207 75 251Z',sand)
   }else{
    shape('M3 125Q87 67 144 113L65 119Q152 141 179 110Q186 147 109 168Q62 161 33 198Z',dark)
    shape('M68 201Q147 252 208 114Q250 234 230 330L215 289Q201 383 95 392L21 325Z',white)
    shape('M65 186Q109 228 204 145Q180 228 111 227Q81 231 53 251Z',verm)
    shape('M175 258Q221 293 189 330Q167 361 148 340Q168 350 178 322Q195 291 157 272Z',dark)
   }
   shape('M20 343Q5 254 75 235Q166 221 187 196Q195 272 149 301Q111 315 79 291Q46 284 39 336Z',dark)
   shape('M49 272Q94 244 165 239C131 288 116 310 49 272Z',pearl)
   spot(99,266,24,21,dark);spot(90,258,6.5,5,white)
   shape('M46 289C98 306 91 321 154 312Q89 346 46 289Z',sand)
   shape('M23 301Q24 355 55 350Q81 341 74 328C124 359 70 401 0 378L-1 361Q67 374 54 357Q17 367 11 337Z',dark)
   shape('M81 382Q175 345 181 388C183 415 138 427 138 398C142 380 169 396 153 403Q169 410 171 389Q152 352 81 382Z',j===1?sand:dark)
   shape('M0 443Q98 364 207 442Q129 416 86 438Q188 444 233 488Q114 456 61 474L0 488Z',dark)
   shape('M2 514Q144 514 202 485Q177 533 82 544L0 579Z',dark)
   shape('M0 429Q17 438 38 427L101 443L53 468L0 484Z',white)
   shape('M0 446L27 442L65 449L0 470Z',verm)
   shape('M0 452L45 448L0 461Z',dark)
   shape('M0 475Q85 478 130 465L80 500Z',j===0?sand:white)
   g.restore()
  }
  if(j!==2){
   shape('M0 93Q68 131 0 207Q-68 131 0 93Z',j===0?dark:sand)
   spot(0,147,19,27,j===0?sand:verm);spot(0,149,10,13,white)
  }else{
   shape('M0 200Q-53 174 -44 123Q-27 149 -14 137Q3 120 -3 75Q20 91 18 152L44 124Q57 170 0 200Z',verm)
  }
  shape('M0 178L13 244L0 336L-13 244Z',j===0?white:sand)
  for(let i=0;i<1478;i++){
   g.fillStyle=R()<.73?'#f6df9c14':'#25161d22'
   g.fillRect(R()*512-256,R()*576,R()*3,R()**4*22+.361)
  }
  g.restore()
 }
 return texture(g.canvas,false,4)
}


function paintedFace(o,q,yaw){
 const mesh=[],ix=[],uv=[],dye=[],w=36,h=36,paint=faces()
 const profile=(x,y,sx,sy)=>exp(-x*x/sx/sx-y*y/sy/sy)
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  let u=i/w,v=j/h,x=2*u-1,y=v*2-1,a=1.31*x
  let f=max(.269,1-y*y)**.37*(1+.117*y)
  let ridge=profile(x,y+.086,.118,.31)*.461+profile(x,y+.179,.179,.127)*.521
  let  brow=profile(abs(x)-.42,y-.244,.294,.099)*.293
  let socket=profile(abs(x)-.36,y-.071,.162,.114)*.27
  let mouth=profile(x,y+.536,.259,.1)
  let z=1.81*cos(a)*f+ridge+brow-socket+.274*mouth
  mesh.push(3.268*f*sin(a),y*3.959,z)
  uv.push(.006+.988*u,.003+.994*v)
  let l=.891+.154*cos(a)+.471*ridge-.368*socket-.122*x
  dye.push(l,l,l*.976)
  let n=mesh.length/3-1
  if(i&&j)ix.push(n-w-2,n-w-1,n,n-w-2,n,n-1)
 }
 paint.repeat.x=1/3
 const mask=o.pack.asset(geom(mesh,ix,uv,dye),o.light.receive(basic('#fff',{map:paint,vertexColors:true,side:T.DoubleSide})))
 mask.reach=226;mask.animated=true
 if(__DEV__)mask.tag='operaFace'
 const p=local(q,0,7.013,1.936)
 o.at(mask,p,yaw)
 const node=new T.Object3D(),m=mask.data[0].mat
 return (s,time)=>{
  const flip=x=>smooth(s,x-9.61,x+9.61)
  let first=flip(10366),second=flip(10412)
  const sin1=sin(PI*first),sin2=sin(PI*second)
  const bow=sin1+sin2
  paint.offset.x=((first>.5?1:0)+(second>.5?1:0))/3
  node.position.copy(p)
  node.position.y-=.43*bow
  node.rotation.set(.094+.061*sin(time*2.64)+.168*bow,yaw+.077*sin(time*2.8)+.973*(sin1-sin2),.182*(sin1-sin2),'YXZ')
  node.updateMatrix()
  m.copy(node.matrix)
 }
}
export function stageModels(make,id){
 if(id!==6)return
 make('riverOpera',playhouse)
 make('bambooTea',teaTable)
 make('operaFoyer',foyer)
 for(let k of both)make(k>0?'waterSleeveBlue':'waterSleeveRed',b=>dan(b,k))
}

export function touringStage(o){
 const {t,at}=o,s0=10451.43
 let p=t.sample(s0,29.148)
 p.y=t.sample(s0).y+1.324
 const yaw=-p.heading-.902,q={...p,heading:-yaw,right:cos(yaw),sin:-sin(yaw)}
 at('riverOpera',q,yaw)
 at('operaFoyer',q,yaw)
 for(let [s,x,i,m,dy,a] of [[10314,-22,2,.984,5.57,.041],[10334,-23,1,1.153,5.875,.294],[10366,-23.55,0,.914,6.108,-.217],
  [10483,23,3,1.113,2.31,.218],[10505,21.847,1,.972,1.547,.113],[10530,22.474,2,1.241,2.83,.064]]){
  residence(o,s,x,i,m,dy,a,0,x>0,x>0)
 }
 for(let [s,d,side] of [[10425,3.084,1],[10428,6.226,1],[10432,2.931,-1],[10437,3.268,-1],[10462,3.528,1],[10465,6.741,-1],[10469,3.731,-1]]){
  let u=t.sample(s),v=t.sample(s,u.rightEdge+d)
  v.y=u.y+u.bank*u.rightEdge+.178+.061*d
  let a=-v.heading+PI-.162*side
  at('bambooTea',v,a)
  let z={...v,heading:-a,right:cos(a),sin:-sin(a)}
  for(let k of both){
   let x=local(z,k*1.443,0,-.257)
   at('resident'+((s+k)%6),x,a-k*.396,1.041)
  }
  o.reserved.push({...v,radius:3.126})
 }
 for(let [s,x,r,h,c,i] of [[10369,-44,19,55,1,1.32],[10427,-53,21,35,0,1.672],[10476,-33,12,38,2,.89],[10407,58,16,54,2,1.448],[10444,67,25,44,1,1.076],[10522,55,21,33,2,1.166]]){
  let p=t.sample(s,x)
  o.buttress(p,r,p.y+h,c,-p.heading+.326,.913,i)
 }
 o.reserved.push({...q,radius:14.81})
 const face=paintedFace(o,q,yaw),sweep=actors(o,q,yaw)
 for(let k of both){
  for(let i=0;i<2;i++){
   let seat=local(q,k*(7.543+1.839*i),2.136,2.331+.089*i)
   at('resident'+(k===1?1-i:i+3),seat,yaw-k*.51,1.173)
  }
 }
 return r=>{
  if(!r)return
  let s=mod(r.me.s,t.L)
  if(s>10171&&s<10765){face(s,r.t);sweep(s,r.t)}
 }
}

// Long pheasant plumes and embroidered capes. One arm stays low to
// frame the costume. The cuff of the inside arm leads the white silk.
function dan(b,k){
 let c=k<0?rouge:blue,edge=k<0?gold:lime
 for(let u of both){
  b.prism(.173*u,0,.047,.231,.153,.439,ink)
  b.pole(.173*u,-.014,.128,.616,.118,black,.103,7)
  carved(b,[[.19*u,2.699,0,.044],[.821*u,3.967,-.237,.037],[1.562*u,3.636,-.607,.051],[1.826*u,2.927,-.583,.015]],ink,.046,5)
  for(let i=0;i<=9;i++){
   let a=i*PI*.066,x=.817+.989*sin(a),y=2.997+.957*cos(a)
   beam(b,[x*u,y,-.428-.17*sin(a)],[u*(x+.123),y+.161-.174*sin(a),-.509-.144*sin(a)],.064,i%2?gold:teal,.024,4)
  }
 }
 b.pole(0,-.037,.157,1.476,.781,c,.28,14,skin.cloth)
 for(let u of both)for(let x of [1,2]){
  let a=u*(x===1?.38:.772)
  beam(b,[.747*sin(a),.22,.742*cos(a)],[.261*sin(a),1.734,.266*cos(a)],.029,edge,.014,4)
 }
 for(let [y,r,h,d,t]of[[.192,.771,.08,.738,edge],[1.056,.503,.148,.456,black],[1.08,.519,.077,.512,gold],[1.224,.439,.707,.483,c],[1.781,.516,.181,.452,gold],[1.961,.372,.131,.305,red]]){
  b.pole(0,0,y,h,r,t,d,12,skin.cloth)
 }
 beam(b,[-.28,1.94,.312],[.249,1.225,.391],.061,edge,.028,6)
 jewel(b,0,2.274,0,.286,.361,.287,lime,9,6)
 jewel(b,0,2.486,-.092,.328,.366,.29,black,10,5)
 for(let j=-3;j<=3;j++){
  let a=j*.419
  jewel(b,.371*sin(a),2.66+.137*cos(a),.274*cos(a),.116,.123,.126,j%2?rouge:gold,7,4)
 }
 for(let u of both){
  beam(b,[.066*u,2.332,.283],[.197*u,2.395,.222],.019,black,.039,4)
  b.pole(.317*u,.159,1.928,.713,.067,rouge,.043,5)
 }
 jewel(b,0,2.114,.25,.066,.049,.041,rouge,7,3)
 beam(b,[.318*k,1.831,0],[.874*k,1.278,.26],.21,c,.318,8,skin.cloth)
 beam(b,[.874*k,1.278,.26],[.572*k,.424,.616],.291,edge,.376,8,skin.cloth)
 beam(b,[-.261*k,1.816,.052],[-.963*k,2.103,.652],.227,c,.331,9,skin.cloth)
 beam(b,[-.918*k,2.089,.646],[-1.004*k,2.113,.698],.331,gold,.353,8)
}

function actors(o,q,yaw){
 const gestures=[],n=27,rows=7
 for(let k of both){
  let p=local(q,k*3.583,2.131,4.872)
  o.at(k>0?'waterSleeveBlue':'waterSleeveRed',p,yaw)
  let vs=[],ix=[],rgb=[]
  for(let j=0;j<=n;j++)for(let u=0;u<=rows;u++){
   let i=vs.length/3
   vs.push(0,0,0)
   let z=.832+.135*cos(12.96*u/rows+.827*j)
   rgb.push(z,z*.844,z*.634)
   if(j&&u)ix.push(i-rows-2,i-rows-1,i,i-rows-2,i,i-1)
  }
  let g=geom(vs,ix,null,rgb),pts=g.attributes.position
  pts.setUsage(T.DynamicDrawUsage)
  g.boundingSphere=new T.Sphere(new T.Vector3(0,3,0),9.4)
  let scarf=o.pack.asset(g,o.light.receive(basic('#fff',{vertexColors:true,side:T.DoubleSide})))
  scarf.reach=155
  if(__DEV__)scarf.tag='scarfStage'
  o.at(scarf,p,yaw)
  gestures.push((s,t)=>{
   let d=s-(k<0?10366:10412),rise=exp(-((d+2)**2)/264)
   for(let i=0;i<=n;i++){
    let v=i/n,a=.899*t-v*4.637
    let kick=exp(-((d+7-12*v)**2)/169)
    let x=1.002+v*(1.93+.661*cos(a)+2.967*rise)
    let y=2.117+v*(.837*sin(2.632*a)-.096+kick*3.147)+sin(v*PI)*(.567+rise*2.579)
    let z=.711+v*(1.96+.336*sin(a))
    for(let j=0;j<=rows;j++){
     let u=j/rows-.5
     let r=u*(.655+.586*v+.652*rise)
     let curl=.619*sin(.66*a)+.161*cos(u*17.3+4.441*v)
     pts.setXYZ(i*(rows+1)+j,-k*(x+.17*r*cos(a)),y+r*cos(curl),z+r*sin(curl)+.11*sin(u*15+v*6.19))
    }
   }
   pts.needsUpdate=true
  })
 }
 return (s,t)=>gestures.forEach(fn=>fn(s,t))
}

function foyer(b){
 for(let j=0;j<6;j++){
  b.clad(skin.rock,.973,-18.33,8.961-j*.434,8.731-.2*j,18.967+.286*j,.457,j%2?stone:earth)
 }
 for(let k of both){
  b.pole(.967+k*4.516,7.471,-18,20.46,.244,wood,.216,8)
  b.lantern(.967+k*4.516,2.881,7.471,rouge,1.217)
  jewel(b,.967+k*4.516,3.371,7.472,.321,.103,.321,gold,7,4)
 }
}
function teaTable(b){
 for(let k of both)for(let j of both){
  b.pole(.814*j,.453*k,-.163,1.101,.064,wood,.059,5)
 }
 for(let k of both)b.prism(0,.652,.431*k,1.983,.153,.12,red)
 b.prism(0,.91,0,2.127,.108,1.263,wood)
 for(let k of both){
  let x=k*.627,z=.191
  b.pole(x,z,1.015,.041,.198,teal,.216,8)
  b.pole(x,z,1.058,.133,.083,lime,.157,9)
  b.pole(x,z,1.192,.087,.168,lime,.029,9)
  b.pole(x,z,1.264,.039,.033,teal,.031,8)
  b.prism(x,.41,-.862,.642,.061,.532,ink)
  for(let u of both)for(let w of both)b.pole(x+.226*u,-.863+w*.18,-.143,.61,.053,wood,.051,5)
 }
 jewel(b,.024,1.157,.113,.216,.189,.194,earth,9,4)
 chain(b,[[.111,1.144,.183],[.282,1.163,.139],[.311,1.293,.117]],earth,.046,5)
}
