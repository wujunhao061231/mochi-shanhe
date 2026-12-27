import {wheelwork} from './studio.js'
import {box,rosette,brush,breath} from './braid.js'
import {TAU,PI} from '../../util.js'
const {sin,cos,pow,sqrt,abs,min,max}=Math

// One stone of each colour. The edge of each brushstroke starts on
// the rim and swings in to leave a free breath around the opposite stone.
function territory(q,p){
 const {I,D,M,C,L,W,G,A}=box(p)
 q.bead(.336,.962,-.003,.028,D,18)
 q.bead(.241,.943,.009,.012,L,5)
 rosette(q,2,({i,less,leaf,line,dot,start})=>{
  const ink=i?I:'#d2b07e',to=i?'#466572':W
  leaf([[-.45,.908,-.03,.001],[-.067,.886,.023,.059],[.214,.915,.047,.03],[.45,.927,.021,.001]],i?M:I,i?D:A,{mode:18,depth:.019,edge:G,twist:.006})
  const v=brush(q,start)
  const a=[[-.65,-.498,-.015],[-.694,-.142,.023],[-.556,.195,.041],[-.366,.413,.022],[-.136,.542,.019],[.074,.621,.018],[.236,.589,.046],[.32,.399,.038],[.246,.204,.012],[.066,.147,-.021]]
  const b=[[-.65,-.498,-.015],[-.813,-.136,.026],[-.782,.238,.047],[-.582,.581,.039],[-.216,.795,.013],[.074,.808,.024],[.308,.678,.026],[.398,.391,.013],[.284,.202,.021],[.066,.147,-.021]]
  v.outline(a,b,ink,to,.034,{mode:1})
  v.ink(b.map((s,j)=>[...s,.003+.007*sin(PI*j/9)]),i?L:G,{shade:ink})
  v.ink([[-.608,-.509,-.007,.003],[-.54,-.168,.017,.019],[-.401,.106,.046,.033],[-.234,.231,.072,.037],[-.119,.213,.067,.017],[.041,.164,.054,.002]],i?M:L,{shade:i?L:C})
  v.dot(.05,.395,.061,.152,i?W:I,{mode:6,n:less?10:28,m:less?6:14})
  if(!less)v.ink([[-.744,.131,.066,.001],[-.594,.427,.081,.009],[-.378,.612,.077,.013],[-.133,.702,.057,.005],[.079,.712,.055,.001]],i?G:W)
 },q.front?.177:.604)
}
const liberty=breath([.635,.476,2.129,.933],14,[5,1.036,.681],
 [1,2,[[0,0,0,.002],[.33,.21,.397,.174],[.683,.04,1.032,.244],[1.087,.251,1.631,.21],[1.389,.133,2.654,.119],[1.968,.238,3.996,.002]]],
 [7,3,[[.072,.016,.168,.002],[.424,.142,.981,.137],[.816,-.153,1.647,.223],[1.064,-.014,2.223,.156],[1.83,.178,3.101,.002]]],
 [0,5,[[.144,.024,.034,.011],[.327,.27,.457,.091],[.61,.346,.836,.072],[.915,.137,1.445,.11],[1.27,.009,1.823,.053],[1.52,.143,2.478,.001]]])
export const goWheel=wheelwork('141c2a 5b392c 9c6234 c58b4d eabc79 fdf6db f0c575 224a4d',territory,liberty,'wood',[1.023,1.042,1.053,1.562])


// Nine mirrored links. Each loop rises in one neighbouring opening and
// returns below the next one, including the last link back to the first.
function chain(q,p){
 const {I,D,M,C,L,W,G,A}=box(p),{b}=q
 q.bead(.126,.95,.011,.028,D,1)
 q.bead(.689,.935,.014,.011,L,5)
 q.bead(.191,.369,-.033,.014,M,18)
 rosette(q,9,({i,start,dot,line,leaf,less,front})=>{
  const v=brush(q,start,.659)
  let size=.266+(front?1:-1)*.016*cos(3*start+.05)
  const point=(u,h)=>{
   let t=u*TAU,k=h*TAU,r=size+.043*sin(k)
   let x=sin(t)*r,y=cos(t)*r
   let w=.074*sin(t*2)+.016*cos(k)
   return v.point(x,y,w)
  }
  const n=less?21:43
  b.add(n,less?3:7,point,i%3===1?A:M,{shade:i%3===1?G:L,mode:17})
  if(!less){
   b.line(Array.from({length:29},(_,k)=>[...point(k/28,.81),.003]),i%3?D:G,.003,{mode:5,n:36,m:3})
   b.line(Array.from({length:29},(_,k)=>[...point(k/28,.045),.003]),i%3?L:W,.003,{mode:5,n:36,m:3})
  }
  dot(.569,.864,.041,.016,G)
  leaf([[.14,.479,-.037,.004],[.454,.483,-.017,.044],[.607,.457,.024,.041],[.733,.346,.023,.003]],I,C,{depth:.016,n:9,edge:A,mode:16})
 },q.front?.047:.39)
}
const game=breath([.634,.513,2.119,.944],5,[5,1.478,.68],
 [1,3,[[0,0,0,.009],[.368,.116,.516,.189],[.734,.241,.913,.261],[1.091,.189,1.886,.218],[1.537,.097,2.637,.106],[1.92,.293,3.851,.002]]],
 ...[0,1,2].map(j=>[j===1?7:2,j===2?5:4,Array.from({length:11},(_,i)=>{
  let a=i*TAU/10
  return [.467+.411*j+.317*cos(a+.821*j),.184+.206*sin(a),.871+.594*j+.474*cos(a)+.09*sin(a*2),.004+sin(i*PI/10)*.093]
 }),j*.779]))
export const linkWheel=wheelwork('172632 143a4b 426b7b 84b3c6 cde0e1 f7f6ed e1a065 995232',chain,game,'jewel',[1.017,1.041,1.049,1.538])


// One square of raised cinnabar facing out from a carved stone bridge.
// Keep the face flat. Its white cut shares the original stone's stamp.
function seal(q,p){
 const {I,D,M,C,L,W,G,A}=box(p),{b,less}=q
 q.bead(.387,.945,0,.042,D,16)
 q.bead(0,.891,.047,.013,L,5)
 rosette(q,2,({start,i,dot,line,leaf})=>{
  const v=brush(q,start)
  const corner=(t,r,z)=>{
   let points=[[-.236,.334],[-.236,.743],[-.211,.787],[.227,.787],[.246,.756],[.246,.347],[.211,.304],[-.204,.293],[-.236,.334]]
   let [x,y]=points[Math.round(8*t)]
   return v.point(x*r,(y-.536)*r+.536,z)
  }
  b.add(8,4,(t,u)=>corner(t,1,-.056+.119*u),D,{mode:16,shade:M})
  b.add(8,3,(t,u)=>corner(t,1-u*.136,.063+u*.021),M,{shade:L,mode:1})
  b.add(8,3,(t,u)=>corner(t,.864*u,.084),M,{mode:16,shade:C})
  b.add(5,5,(u,t)=>v.point((u-.5)*q.side*-.411,.342+.391*t,.087),M,{mode:25})
  for(let k of [-1,1]){
   const path=h=>h.map(([x,y])=>[k*x,y,.03])
   v.outline(path([[.193,.826],[.488,.719],[.727,.538],[.869,.283],[.842,-.133]]),
    path([[.177,.366],[.316,.296],[.449,.334],[.539,.091],[.712,-.137]]),I,D,.026,{mode:16})
   const cut=[[.248,.733,.064,.01],[.579,.584,.063,.033],[.68,.391,.066,.041],[.616,.226,.063,.022],[.51,.391,.071,.018],[.43,.417,.059,.002]]
   v.ink(cut.map(([x,...a])=>[k*x,...a]),L,{shade:C,mode:1})
   if(!less)v.ink(cut.slice(0,4).map(([x,y,z])=>[k*(x+.066),y+.041,z,.012]),A)
  }
  dot(.243,.688,.076,.018,G)
 },q.front?.211:1.392)
}
const stone=breath([.671,.51,2.127,.886],1,[5,.826,.653],
 [1,3,[[0,0,0,.002],[.373,.164,.573,.231],[.784,.116,.864,.234],[1.238,.247,1.848,.23],[1.54,.06,2.388,.106],[1.773,.383,3.683,.001]]],
 [2,4,[[.022,.101,.046,.002],[.403,-.04,.531,.117],[.63,-.16,1.065,.162],[1.134,-.066,1.746,.143],[1.419,.146,2.142,.041],[1.558,.306,2.793,.002]]],
 [7,6,[[.087,.076,.172,.003],[.279,.268,.729,.082],[.558,.127,1.211,.139],[1.027,.083,1.72,.043],[1.346,.281,2.518,.001]],.174])
export const sealWheel=wheelwork('371321 6c181f ac2626 d94526 eeb08d ffe8c0 e5a350 9b847b',seal,stone,'vessel',[1.021,1.043,1.066,1.953])
sealWheel.lettering=true


// Seven type blocks per wheel, seven more on the other axle. The text
// is mirrored on the positive matrix; the wheel on the far side has the
// opposite handedness. Each bevel is drawn above a deep wooden socket.
function type(q,p){
 const {I,D,M,C,L,W,G,A}=box(p),{b,less}=q
 q.bead(.697,.959,.001,.023,I,18)
 q.bead(.328,.881,-.026,.039,D,18)
 q.bead(.311,.924,.039,.011,L,1)
 q.bead(.521,.411,-.023,.018,A,1)
 rosette(q,7,({start,i,line,dot,leaf})=>{
  const v=brush(q,start,.612,0,.212)
  const lift=.049+.027*cos(4.41*i+(q.front?1.331:.26))
  const corners=[[-.901,-1],[.866,-1],[1,-.847],[1,.841],[.863,1],[-.823,1],[-1,.816],[-1,-.833],[-.901,-1]]
  const block=(j,r,h)=>{
   const [x,y]=corners[j]
   return v.point(.919*x*r,y*r,h)
  }
  b.add(8,4,(u,t,j)=>block(j,1,(-.046+(.046+lift)*t)/.212),D,{mode:18,grade:-1,shade:i%2?M:A})
  b.add(8,2,(u,t,j)=>block(j,1-.106*t,(lift+.009*t)/.212),C,{mode:1,shade:G})
  b.add(8,2,(u,t,j)=>block(j,.897*t,(lift+.009)/.212),L,{mode:1})
  b.add(5,4,(u,t)=>v.point((u-.5)*1.559*q.side,(t-.5)*1.731,(lift+.011)/.212),L,{mode:24,seed:i+(q.front?0:7)})
  line([[-.382,.714,.034,.033],[-.482,.693,.028,.046],[-.436,.519,.014,.033],[-.331,.442,.014,.006]],A,{shade:M,n:11})
  leaf([[-.039,.41,-.017,.003],[.143,.359,.006,.059],[.383,.342,.024,.056],[.502,.383,.027,.003]],I,D,{edge:G,mode:18,depth:.016,n:11})
  dot(.494,.689,.051,.014,G)
 },q.front?.018:.456)
}
const press=breath([.623,.539,2.15,.905],14,[5,1.151,.636],
 [0,2,[[0,0,0,.006],[.39,.117,.431,.211],[.741,.016,.976,.213],[1.071,.372,1.789,.264],[1.547,.192,2.749,.173],[2.134,.536,3.66,.002]]],
 [7,5,[[.027,-.081,.053,.002],[.446,.058,.668,.147],[.731,.287,1.241,.181],[1.169,.132,1.873,.112],[1.51,.07,2.638,.084],[1.82,.377,3.507,.003]]],
 [2,4,[[.279,.116,.038,.003],[.323,-.091,.654,.037],[.746,.066,.914,.094],[1.016,-.092,1.773,.041],[1.436,.136,2.233,.046],[1.613,.047,2.91,.002]]])
export const typeWheel=wheelwork('171722 513935 956538 c69056 f3dfb1 fffdef d3a664 267c6f',type,press,'wood',[1.031,1.039,1.053,1.718])
typeWheel.lettering=true

