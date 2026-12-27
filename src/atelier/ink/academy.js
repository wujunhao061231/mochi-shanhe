import {wheelwork} from './studio.js'
import {box,rosette,brush,breath} from './braid.js'
import {TAU,PI} from '../../util.js'
const {sin,cos,pow,sqrt,abs,min,max}=Math

// A pair of folding fans. Measure the pleats from the two pins, not the
// centre of the wheel, so they open in different directions.
function fan(q,p){
 const {I,D,M,C,L,W,G,A}=box(p)
 q.bead(.414,.962,-.009,.021,D,1)
 q.bead(.153,.932,.011,.011,G,5)
 rosette(q,2,({start,i,front,line,leaf,dot,less})=>{
  const v=brush(q,start)
  const place=(u,r,z=0)=>{
   let a=(u-.5)*2.711
   return [.861*r*sin(a),.163+.721*r*cos(a),z+.022]
  }
  let n=front?10:12
  const hinge=[0,.203,.031]
  for(let j=0;j<n;j++){
   let u=j/n,t=(j+1)/n,high=j%2===1
   const edge=(a,h)=>[.331,.627,.812,1].map(r=>place(a,r,h?r*.071:0))
   v.outline(edge(u,high),edge(t,!high),high?M:L,high?W:M,.004,{mode:2,n:less?3:9})
   if(!high)v.ink([hinge,place(t,.392,.049),place(t,.977,.081)].map((x,k)=>[...x,.013]),D,{shade:G,n:less?4:12})
   v.ink([place(u,1,high?.076:0),place(t,1,high?0:.076)].map(x=>[...x,.018]),A,{shade:M,n:3})
   if(!less&&j!==0&&j<n-1)for(let k=0;k<2;k++)v.ink([.041,.42,.94].map(h=>[...place(u+h/n,.693+.147*k,.008+.071*(high?1-h:h)),.007]),k?G:A,{n:4,m:3})
  }
  for(let t of [0,1])v.ink([[0,.156,.042,.012],[...place(t,.335,.007),.033],[...place(t,.739,.011),.036],[...place(t,1,.007),.014]],D,{shade:A})
  v.dot(0,.216,.061,.073,A)
  v.dot(0,.216,.1,.041,G)
  v.ink([[.071,.201,.071,.002],[.269,.122,.054,.016],[.433,.002,.063,.021],[.616,-.043,.027,.027],[.763,-.022,.062,.003]],A,{shade:G})
 },q.front?.14:1.383)
}
const fold=breath([.636,.58,2.147,.907],2,[4,1.146,.68],
 [1,2,[[0,0,0,.002],[.364,.236,.499,.211],[.767,.256,.914,.283],[1.161,.13,1.544,.257],[1.389,.327,1.914,.132],[1.649,.609,2.427,.002]]],
 [3,4,[[.124,-.063,.084,.004],[.471,-.089,.691,.102],[.666,.091,1.189,.258],[1.041,.071,2.117,.161],[1.486,-.106,2.711,.116],[2.081,.361,3.829,.003]]],
 ...[-1,0,1].map(k=>[k===0?6:7,5,[[.033,.169,.096,.004],[.429,.21+k*.07,.584,.027],[.813,.178+k*.19,1.37,.07],[1.241,.01+k*.312,1.967,.063],[1.723,.167+k*.316,3.035,.001]],.716+k*.464]))
export const fanWheel=wheelwork('2d2037 423355 926f95 ab90af f4d1c5 fff8eb e8b66b b43f48',fan,fold,'brush',[.995,1.041,1.076,2.237])


// A ground stone is never a perfect circle. Each half of this ink pool
// has an eye embedded in its stone and a dark return against the tide.
function pond(q,p){
 const {I,D,M,C,L,W,G,A}=box(p)
 q.bead(.118,.958,.011,.029,D,1)
 q.bead(.141,.946,.033,.014,M,17)
 q.bead(.36,.707,-.033,.019,A,5)
 rosette(q,2,({line,leaf,dot,start,unit,front,i,less})=>{
  const under=[[-.087,.709,.001,.008],[.021,.792,.027,.124],[.133,.703,.018,.238],[.231,.71,.016,.174],[.333,.639,.03,.166],[.494,.697,.02,.218],[.713,.809,.018,.101],[.934,.789,.002,.013]]
  leaf(under,D,M,{edge:L,mode:1,depth:.056})
  leaf([[.08,.679,-.021,.004],[.144,.509,.012,.073],[.307,.471,.016,.122],[.482,.493,.027,.22],[.617,.438,.051,.157],[.724,.509,.069,.028],[.897,.64,.04,.004]],I,D,{edge:C,depth:.043,mode:12})
  line([[.354,.528,.072,.001],[.471,.377,.091,.024],[.598,.363,.089,.018],[.691,.434,.064,.004],[.713,.519,.051,.001]],A,{shade:L})
  let tint=brush(q,start+.528*unit,.57,.098,.179)
  tint.dot(0,0,-.181,1,C)
  tint.dot(.028,.011,.021,.831,A)
  tint.dot(.017,.013,.11,.658,M)
  tint.dot(.097,.049,.176,.463,I)
  tint.dot(.38,.219,.243,.131,W)
  dot(.146,.677,.081,.027,A)
  dot(.167,.747,.093,.016,W)
  if(!less)for(let k=0;k<4;k++){
   let h=k*.041
   line([[.028,.88-h,.049,.001],[.19,.839-h,.071,.008],[.26,.729-h,.079,.016],[.316,.674-h,.086,.011],[.427,.717-h,.091,.002]],k%2?C:A,{shade:D,n:21})
  }
 },q.front?.637:2.041)
}
const splash=breath([.736,.438,2.111,.86],5,[2,1.081,.583],
 [0,1,[[0,0,0,.014],[.298,.03,.376,.138],[.51,.138,1.155,.216],[.986,.266,1.673,.249],[1.536,.016,2.519,.184],[1.847,.221,3.816,.002]]],
 [1,2,[[.083,.149,.042,.006],[.504,.293,.622,.154],[.819,.12,1.316,.171],[1.226,-.049,1.8,.116],[1.461,-.119,2.433,.069],[1.79,.01,3.076,.001]]],
 [7,5,[[.091,-.031,.096,.002],[.449,-.111,.812,.03],[.864,-.103,1.229,.096],[1.291,.209,1.962,.073],[1.497,.347,2.193,.079],[1.366,.448,2.395,.002]]],
 [3,4,[[.443,.007,.374,.003],[.713,.326,.914,.041],[.896,.477,1.539,.076],[1.27,.461,2.13,.041],[1.632,.174,3.082,.001]]])
export const stoneWheel=wheelwork('191627 2a2b41 505477 90869b d6d6db f9f7f9 c2b0ab 7bbaba',pond,splash,'brush',[1.015,1.042,1.071,2.267])


// The hole is the actual negative space inside a rounded earthen panel,
// with a turned-in wall. Each line of sound leaves from one of its edges.
function clay(q,p){
 const {I,D,M,C,L,W,G,A}=box(p),{b}=q
 q.bead(.063,.944,.021,.038,D,1)
 q.bead(.716,.897,-.013,.012,C,5)
 q.bead(.52,.447,-.022,.024,A,1)
 rosette(q,5,({leaf,line,dot,start,unit,less,i})=>{
  let v=brush(q,start)
  const point=(t,u,h=0)=>{
   const a=t*TAU,x=sin(a),y=cos(a),hole=.131+.014*(i%3)
   let k=.306+.021*x*x
   return v.point(x*(hole+(k-hole)*u),.591+y*(hole+(k+.012*y-hole)*u)-.064*x*x*u,.077+h+.024*sin(u*PI)-.069*u*u)
  }
  const n=less?15:31
  b.add(n,less?4:9,(u,t)=>point(u,t),M,{shade:i%2?C:D,mode:1})
  b.add(n,2,(u,t)=>point(u,0,-.109*t),D,{shade:I,mode:1})
  b.add(n,3,(u,t)=>point(u,t*.116,.002+.006*sin(t*PI)),L,{shade:C,mode:6})
  b.add(n,2,(u,t)=>point(u,1,-.043*t),M,{shade:I,mode:1})
  if(!less)b.add(n,4,(u,t)=>point(u,t,-.109+.071*t),D,{shade:I,mode:1})
  leaf([[.224,.796,.016,.001],[.314,.746,.031,.043],[.429,.681,.047,.066],[.482,.594,.037,.063],[.461,.554,.018,.003]],A,C,{edge:L,mode:1,depth:.029})
  line([[-.218,.863,.039,.003],[-.029,.892,.06,.014],[.096,.854,.056,.018],[.183,.831,.043,.002]],G,{n:13})
  for(let j=0;j<(less?1:3);j++){
   const a=.188+j*.046
   v.ink([[-a-.049,.662,.066,.003],[-a-.011,.513,.091,.017],[-a*.422,.611-a,.081,.017],[.071,.599-a,.099,.021],[a,.509,.09,.014],[a+.071,.637,.04,.001]],j===2?G:j?D:A,{n:less?10:21,shade:j===0?A:C})
  }
  line([[-.192,.827,.071,.002],[-.069,.841,.079,.017],[.001,.824,.091,.014],[.201,.814,.082,.018],[.382,.714,.071,.004]],A,{shade:L,n:16})
  dot(.47,.508,.028,.016,L)
 },q.front?.157:2.492)
}
const echo=breath([.571,.583,2.16,.929],5,[5,1.263,.628],
 [1,2,[[0,0,0,.008],[.279,.112,.463,.164],[.549,.268,1.251,.263],[1.208,.282,1.84,.214],[1.634,.013,2.818,.091],[1.941,.147,3.746,.002]]],
 ...[0,.58,1.16].map((z,j)=>[j===1?6:7,j===0?4:5,[[.141+z,.141,.069+z,.002],[.363+z,.304,.319+z,.053],[.696+z,.104,.864+z,.099],[.621+z,-.112,1.154+z,.079],[.347+z,-.146,1.228+z,.002]],1.124]))
export const xunWheel=wheelwork('3a1e22 742e22 9f4326 d3764e f3c98b ffedc8 e79c52 6caa97',clay,echo,'vessel',[1.008,1.021,1.052,1.978])


// Continuous over-under knot. A pair of counter-laid cords double back
// on each corner. A finer gilt thread follows the outside of each bend.
function endless(q,p){
 const {I,D,M,C,L,W,G,A}=box(p)
 q.bead(.136,.962,0,.024,D,1)
 q.bead(.416,.933,.028,.01,G,5)
 rosette(q,4,({i,line,dot,start,front,less})=>{
  const route=[[0,.741,-.037],[.216,.598,.074],[.428,.368,.041],[.586,.32,-.011],[.712,.417,-.063],[.642,.586,-.069],[.497,.726,-.049],[.463,.847,.022],[.552,.901,.038],[.721,.889,.061],[.885,.801,.037],[1,.741,-.037]]
  line(route.map(([u,r,h])=>[u,r,h,.055]),M,{shade:C,n:less?27:61,m:less?4:7,mode:21})
  line(route.map(([u,r,h])=>[u+.025,r+.031,h+.023,.013]),G,{shade:L,n:less?23:53,m:less?3:4})
  if(!less)line(route.map(([u,r,h])=>[u-.019,r-.029,h+.023,.014]),D,{shade:A,n:59,m:4})
  line([[.056,.512,-.014,.008],[.166,.399,.021,.041],[.225,.304,.042,.037],[.161,.234,.06,.029],[.014,.287,.094,.026],[-.133,.451,.038,.019],[-.263,.551,.021,.002]],D,{shade:C,n:29,mode:21})
  dot(.104,.361,.056,.023,i%2?L:G)
  dot(.641,.512,.062,.017,A)
 },q.front?.447:1.182)
}
const twine=breath([.646,.502,2.203,.917],1,[4,1.162,.647],
 ...[0,1,2].map(j=>[j?[0,7,3][j]:1,[3,6,4][j],Array.from({length:21},(_,i)=>{
   const t=i/20,a=3.783*PI*t+TAU*j/3,d=pow(max(0,sin(PI*t)),.78)
   return [.131+1.867*t+.243*d*sin(a),.172+.216*d*cos(a),t*4.263+.121*sin(a)*d,(j===1?.057:j===0?.191:.121)*d+.002]
  }),j*.619]))
export const knotWheel=wheelwork('38142c 781236 b31438 e63639 ffd091 fff4d3 f1af35 942634',endless,twine,'silk',[.994,1.044,1.045,1.768])

