import {curve} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {mix,clamp,smooth} from '../data.js'
import {sculpt,corolla,jewel,plate} from './azurite.js'
const {sin,cos,sqrt,abs,atan2}=Math
const cream='#fff0b3',gold='#f9bc5b',bronze='#a36535',cinnabar='#ac3523',coral='#ea6440',skin='#f6c690',rose='#df8a5e',line='#773322'
const blue='#144f6a',lake='#1b8475',jade='#78bd9e',ink='#181b29',dark='#1f3140',hair='#251f27',glint='#4d3631'
export const dyes=[
 [cinnabar,coral,blue,jade],
 [blue,lake,cinnabar,cream],
 ['#1b7871','#60bd95','#a32c1d','#ffaf47'],
 ['#98312b','#e0803c','#146479','#81d6ca']
]
const r2=(x,y)=>Math.sqrt(Math.max(0,1-x*x-y*y))
const rail=(q,p,c,r,n=12,m=5)=>q.line(p,c,r,{n,m})
function countenance(q,kind){
 const turn=kind%2?.297:.168
 const nod=[-.123,-.38,-.227,-.152][kind]
 const centre=[1.713,1.177,.341]
 const point=(x=0,y=0,z=0)=>{
  let u=x*cos(turn)+z*sin(turn)
  return [centre[0]+u*cos(nod)-y*sin(nod),centre[1]+u*sin(nod)+y*cos(nod),centre[2]+z*cos(turn)-x*sin(turn)]
 }
 // Cheeks, jaw and neck are one continuous painted clay profile.
 const section=curve([[.064,-1.08,.12,.037],[.524,-.884,.619,.094],[.829,-.432,.833,.096],[.936,-.081,.974,.057],[.971,.362,.942,.039],[.835,.847,.841,.051],[.416,1.037,.475,0],[.013,1.121,.033,0]])
 q.add(27,28,(u,v)=>{
  let [w,y,d,z]=section(u),a=TAU*v
  let f=.979+.086*cos(a+.157)*sin(u*PI)
  return [...point(w*sin(a),y,z+d*cos(a)),f]
 },rose,{shade:skin,grade:2.721})
 const relief=(x,y,extra=.01)=>{
  let u=.5
  for(let i=0,k=.25;i<9;i++,k*=.5)u+=section(u)[1]>y?-k:k
  let [w,_,d,z]=section(u)
  return point(x,y,z+d*r2(clamp(x/w,-1,1),0)+extra)
 }
 function brow(p,c){
  q.line(p.map(([x,y,r])=>[...relief(x,y,.027),r]),c,.016,{n:17,m:4})
 }
 for(let k of [-1,1]){
  q.oval(point(k*.896,-.284,.082),[.153,.314,.148],rose,{shade:skin})
  const e=point(k*.921,-.608,.099)
  q.oval(e,[.149,.154,.142],gold,{shade:bronze})
  jewel(q,[e[0],e[1]-.249,e[2]],.348,.131,lake,cream)
  rail(q,[e,[e[0]-.031,e[1]-.459,e[2]],[e[0]-.141,e[1]-.688,e[2]]],gold,.029)
  q.oval([e[0]-.141,e[1]-.681,e[2]],[.093,.121,.084],cream,{shade:coral})
  brow([[.133*k,.029,.009],[.248*k,.167,.029],[.416*k,.229,.037],[.544*k,.241,.026],[.722*k,.19,.002]],hair)
  brow([[.157*k,-.148,.011],[.263*k,-.147,.021],[.398*k,-.172,.032],[.522*k,-.149,.031],[.714*k,-.026,.002]],ink)
  brow([[.248*k,-.064,.003],[.371*k,-.108,.012],[.564*k,-.081,.004]],line)
  brow([[.121*k,-.316,.004],[.131*k,-.375,.013],[.061*k,-.397,.003]],'#ac6544')
  for(let j=0;j<3;j++)q.oval(relief(k*(.531+.081*j),-.362+.05*j,.026),[.029,.016,.029],coral,{m:3,n:6})
  brow([[0,-.579,.033],[.069*k,-.558,.056],[.179*k,-.611,.037],[.227*k,-.565,.011]],cinnabar)
  brow([[0,-.656,.043],[.097*k,-.656,.042],[.182*k,-.606,.005]],coral)
 }
 q.add(11,8,(u,v)=>{
  let y=.116-.537*u,a=(v*2-1)
  let w=.06+.074*u
  return relief(w*a,y,.019+.162*(1-.924*a*a)*sin(PI*u*.841))
 },skin,{shade:'#ffdc9d'})
 q.oval(relief(0,.263,.027),[.047,.083,.053],cinnabar)
 for(let k of [-1,1])brow([[k*.032,.246,.011],[k*.092,.291,.036],[k*.1,.36,.006]],coral)
 // Piled knot, plait lines, a peony pin and long hanging threads.
 q.oval(point(-.163,.435,-.422),[1.081,1.097,1.047],hair,{shade:ink,n:25,m:16})
 const twist=kind%2?-1.41:-.893
 q.line([[...point(-.16,.928,-.224),.633],[...point(-.483,1.837,-.291),.418],[...point(twist,1.967,-.429),.523],[...point(twist*1.216,1.779,-.283),.051]],ink,.438,{shade:hair,n:24,m:12})
 for(let i=0;i<6;i++){
  let f=i*.092
  let path=[[-.02,.91-f*.049,.852],[-.883,.742-f*.858,.656],[-1.076,.38-f*.915,.137],[-1.138,.027-f*.791,-.121],[-1.721,-.296+f*.339,-.17],[-2.291,.114+f*.162,-.382]]
  q.line(path.map(([x,y,z],j)=>[...point(x,y,z+f*.317),j===5?.003:j===0?.145:.091]),i%3?hair:glint,.052,{n:22,m:5})
 }
 for(let k of [-1,1]){
  q.line([[...point(-.11,.811,1.006),.192],[...point(.522*k,.831,.813),.227],[...point(.821*k,.562,.417),.226],[...point(.924*k,.139,.206),.124],[...point(.943*k,-.287,.163),.021]],hair,.141,{n:21,m:6})
 }
 for(let j=0;j<12;j++){
  let a=(j/11-.5)*2.168
  let p=point(.874*sin(a),1.047-.317*sin(a)**2,cos(a)*.918)
  q.oval(p,[.109,.109,.109],j%2?gold:cream,{n:8,m:4,shade:bronze})
 }
 let p=point(-.21,1.274,.873)
 corolla(q,...p,.381,cinnabar,coral,cream)
 jewel(q,point(-.31,1.701,.931),.517,.152,lake,jade)
 rail(q,[point(.23,1.137,.54),point(-1.54,1.962,.463)],gold,.042)
}

function arc(q,x,y,z,r,w,colour,edge){
 q.add(64,4,(u,v)=>{
  const d=(v-.5)*w,a=TAU*u
  return [x+(r+d)*cos(a),y+(r+d)*sin(a),z+w*.531*sin(PI*v)]
 },colour,{shade:edge,grade:-1})
}
function nimbus(q,j,C){
 const x=1.438,y=1.241,z=-1.139
 plate(q,x,y,z,2.451,2.451,C[2],C[0],.177,68)
 arc(q,x,y,z+.062,2.441,.165,gold,bronze)
 arc(q,x,y,z+.093,2.111,.067,cream,gold)
 arc(q,x,y,z+.192,1.902,.021,gold,cream)
 for(let i=0;i<36;i++){
  let a=TAU*i/36
  let at=(d,b=0)=>[x+d*sin(a+b),y+d*cos(a+b),z+.149]
  if(i%2===j%2)q.leaf([at(2.474),at(2.676,-.073),at(2.859)],[at(2.474),at(2.694,.073),at(2.859)],gold,{shade:cream,n:5,m:2})
  q.oval(at(2.261),[.083,.093,.058],i%3?gold:cream,{n:6,m:4,shade:bronze})
 }
}
function mantle(q,j,C){
 const [body,light,cape,hem]=C
 // Fold long pleats around the body's centreline. The normal to the
 // line in the picture plane always points to the upper seam.
 let path=curve([[1.22,-.426,.097,.538,.541],[.724,-1.028,.172,.991,.857],[-.281,-1.829,.336,.844,.742],[-1.464,-2.113,.18,.826,.74],[-2.778,-1.791,.107,1.151,.847],[-4.624,-1.11,.06,1.349,1.016],[-6.151,.078,-.437,1.479,1.237],[-7.749,1.776,-.981,1.739,1.417],[-10.466,2.159+j*.481,-2.245,2.461,2.261]])
 function p(u,v,off=0){
  let [x,y,z,w,h]=path(u)
  let a=path(u-.005),b=path(u+.005)
  let th=atan2(a[1]-b[1],a[0]-b[0]),angle=TAU*v+.387*sin(u*6.68)
  let pleat=.079*sin(angle*12+u*2.741)*smooth(u,.416,.941)
  let bias=.142*cos(7*angle)*smooth(u,.828,.997)
  let g=(w*(1+pleat)+off)*sin(angle)
  return [x-g*sin(th)-bias,y+g*cos(th)+bias*.416,z+(h*(1+pleat)+off)*cos(angle)]
 }
 q.add(18,26,(u,v)=>p(.339*u,v),cape,{shade:light})
 q.add(38,48,(u,v)=>p(.28+.72*u,v),body,{shade:light,toe:cape})
 for(let i=0;i<13;i++){
  let v=i/13
  let w=i%2?.043:.013
  q.add(24,3,(u,b)=>p(.344+u*.554,v+(b-.5)*w,.046),i%2?body:cape,{shade:i%2?light:hem})
  if(i%3===0)q.line(Array.from({length:21},(_,n)=>p(.353+.543*n/20,v+.024,.067)),gold,.031,{n:28})
 }
 for(let [u,d,c] of [[.192,.014,cream],[.28,.053,cape],[.296,.009,gold],[.335,.014,bronze],[.343,.007,cream],[.917,.063,cape],[.921,.018,hem],[.953,.012,cream],[.98,.009,gold],[.997,.006,bronze]]){
  q.add(4,52,(s,v)=>p(u+(s-.5)*d,v,.106),c,{shade:c===gold?cream:c})
 }
 let [x,y,z]=path(.292)
 corolla(q,x,y,z+.872,.441,gold,body,cream)
 for(let k of [-1,1]){
  let pins=curve([[1.61,-.563,.798],[1.013,-1.168,1.013],[k*.443,-1.869,1.118],[-.764,-2.179,1.014]])
  q.line([pins(0),pins(.25),pins(.6),pins(1)],gold,.064)
  for(let n=0;n<9;n++)q.oval(pins(n/8),[.118,.119,.107],n%3?cream:jade,{n:7,m:4,shade:gold})
 }
 q.line([[1.671,.571,.213,.491],[1.377,-.138,.131,.578],[.811,-.85,.171,.691]],skin,.471,{n:10,m:10,shade:rose})
 q.line([[1.984,-.177,.751,.161],[1.496,-.772,.912,.263],[.916,-.912,1.136,.191],[.129,-.837,1.091,.094]],cape,.038,{n:17,m:7,shade:hem})
 // Tunic and the separate floating hem return behind the shoulder.
 for(let k of [-1,1]){
  let y=1.862+j*.591
  let a=[[-1.171,-2.135,.891,.191],[-3.162,-2.246,1.34,.271],[-6.04,-.473,.714,.426],[-8.989,y*.636,1.183,.326],[-12.934,y+.198,1.918,.127],[-15.261,y+2.612,2.221,.007]]
  q.ribbon(a.map(([x,h,z,w],i)=>[x,h+k*i*.248,k*z,w]),k===1?hem:gold,{n:35,axis:'y',bow:.21,shade:k===1?gold:body})
 }
}
export const reach=[[5.714,-1.106,1.643],[5.331,-2.731,1.693],[5.847,.513,1.294],[5.361,-1.661,1.878]]
const backs=[[-2.781,1.686,1.444],[-4.531,.129,1.998],[-2.056,-3.547,2.231],[-2.69,2.839,1.111]]
export const ends=[[-11.368,3.277,-1.179],[-11.168,2.61,-1.827],[-11.497,4.714,-.683],[-11.003,4.469,-1.865]]

function play(q,j,C,back=false){
 const [body,light,cape,hem]=C
 const [x,y,z]=back?backs[j]:reach[j]
 const dir=back?-1:1
 const wrist=[x-.513*dir,y+.084,z-.18]
 const root=back?[.047,-.622,.561]:[1.299,-1.129,.161]
 let elbow=back?[x*.461-.937,y*.531-1.049,1.176]:[2.934,y*.78-1.323,1.104]
 let tube=curve([[...root,.568],[...elbow,.478],[...wrist,.236]])
 q.line([[...root,.692],[...elbow,.581],[...wrist,.339]],back?body:cape,.452,{n:23,m:13,shade:back?hem:light})
 q.ribbon([tube(.071),tube(.573),tube(.901),[...wrist,.118]],gold,{axis:'z',n:16})
 let cloth=[
  tube(.103),
  [...elbow,.837],
  [elbow[0]-.726,elbow[1]-.993,1.024,.964],
  [elbow[0]-2.626,elbow[1]-1.52,.24,.671],
  [elbow[0]-4,elbow[1]-.974,-.214,.194]
 ]
 q.ribbon(cloth,back?cape:body,{axis:'y',n:24,m:6,shade:back?light:hem})
 q.ribbon(cloth.map(([a,b,c,w],i)=>[a,b-w*.86,c+.093,w*.091]),gold,{axis:'y',n:24})
 for(let f of [.474,.707,.842]){
  let u=tube(f)[3]+.149
  let a=tube(f-.015).slice(0,3),b=tube(f+.033).slice(0,3)
  q.line([a,b],f===.707?hem:gold,u,{shade:bronze,n:3,m:11})
 }
 q.line([tube(.051),tube(.285),tube(.583),tube(.859)].map(([x,y,z,w])=>[x,y+.19,z+w+.041]),gold,.029,{n:15,m:4})
 q.line([tube(.951),tube(1)].map(v=>v.slice(0,3)),gold,.371,{shade:bronze,n:6,m:10})
 q.line([[...wrist,.238],[x-.19*dir,y,z,.217],[x,y,z,.18]],rose,.07,{shade:skin,m:9,n:8})
 // Open, tapered hand with four separately posed fingertips and thumb.
 let down=back?1:j%2?-.671:.421
 for(let k=0;k<4;k++){
  let len=[.654,.683,.612,.492][k]
  q.line([[x-.123*dir,y+.094*(k-1.5),z,.091],[x+dir*len*.46,y+.106*(k-1.5),z+.012,.079],[x+dir*len*.86,y+.121*(k-1.5)+down*.112,z+.081,.058],[x+dir*len,y+.143*(k-1.5)+down*.211,z+.117,.017]],skin,.067,{n:8,m:4,shade:rose})
 }
 q.line([[x-.219*dir,y+.027,z+.041,.118],[x,y+.217,z+.221,.115],[x+.223*dir,y+.329,z+.265,.043]],skin,.093,{shade:rose})
 if(back){
  for(let i=0;i<7;i++){
   let a=PI*2*i/7
   q.oval([x+.4*cos(a),y+.176+.319*sin(a),z+.033],[.26,.266,.227],i%2?coral:gold,{shade:cream,n:8,m:4})
  }
  corolla(q,x,y+.21,z+.319,.596,body,coral,gold,7)
 }
}
export function dancer(o,j){
 const C=dyes[j]
 return sculpt(o,'skyNymph'+j,q=>{
  nimbus(q,j,C);mantle(q,j,C);countenance(q,j)
  play(q,j,C);play(q,j,C,true)
 },289)
}

