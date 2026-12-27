import {detail,moon,swash,spark,peak} from './markTools.js'
import {blossom} from './forest.js'
const {cos,sin,PI,abs}=Math
function weave(b){
 const c=b.c
 const {line,pen,dot}=detail(b,0,.537,1.152,.024,.033)
 pen([[-4.334,.037,.001],[-3.714,.031,.276],[-1.023,0,.369],[2.448,.023,.33],[4.177,-.007,.024]],'#9d361b',0,1,{shade:'#c83d1d',bow:.023})
 for(let k of [-1,1]){
  line([[-3.921,.256*k],[0,.354*k],[3.941,.269*k]],.036,c.gold,5)
  for(let j=0;j<8;j++){
   const x=(j-4)*.811
   line([[x,k*.263],[x+.397,k*.01],[x+.811,.278*k]],.049,k===1?c.bone:c.jade,7)
   dot(x,.012,.092,j%2?c.jade:c.gold,11,.084,.417)
  }
 }
 for(let i=0;i<23;i++){
  const x=(i-11)*.29
  pen([[x,-.317,0],[x+.054,.046,.018],[x+.072,.317,.019]],i%2?'#f5db8d':'#5fb4a8',i%2?4:14)
 }
 b.pair(()=>swash(b,.531,.541,1.143,.116,c.mid,c.light))
}
function canopy(b,parasol){
 const c=b.c
 let {pen,dot,line,petal}=detail(b,0,.547,1.075,.006,.036)
 const rad=parasol?1.686:1.251
 const endpoint=u=>[rad*sin(u*1.154),.528-.617*(1-cos(u*1.28))]
 let dark=parasol?'#452f51':c.deep,light=parasol?'#be90cb':c.paper
 const root=parasol?-.096:-.418
 for(let j=-8;j<=8;j++){
  const [x,y]=endpoint(j/8)
  pen([[0,root,.011],[x*.73,root+(y-root)*.73,.108],[x,y,.073]],j%2?light:c.bone,1,1,{shade:j%2?light:c.mid,bow:.013})
  line([[0,root],[x,y]],.014,j%3?dark:c.gold,7)
  dot(x,y,.031,c.gold,8)
 }
 pen(Array.from({length:29},(_,j)=>[...endpoint(j/14-1),.043]),dark,9,2)
 if(parasol){
  for(let j=-4;j<4;j++){
   let x=j*.379
   pen([[x,.016,.01],[x+.197,.063,.042],[x+.349,.03,.006]],dark,12)
  }
  pen([[0,.712,.022],[0,-.317,.037],[.145,-.438,.042],[.256,-.332,0]],c.gold,16)
  for(let i=0;i<42;i++){
   let s=(i%2?1:-1)*(.165+b.r()*.507)
   const {petal}=detail(b,s,.506+b.r()*.111,.218+b.r()*.367,.209,.041)
   petal(0,0,1.035,.627,.051,i%3?c.jade:c.bone,1)
  }
  blossom(b,-.308,.547,.836,.162,c.deep,light,c.gold,5)
 }else{
  for(let k of [-1,1]){
   peak(b,k*.213,.51,1.139,c.mid,c.deep,c.gold)
   swash(b,k*.424,.542,1.676,.07,c.mid,c.paper)
  }
  moon(b,-.248,.575,.559,'#c53f19',c.ink)
  dot(0,root,.104,'#9f2318',16)
  dot(-.03,root+.044,.039,c.bone,18)
 }
}
function endless(b){
 const c=b.c
 let {pen,line}=detail(b,0,.539,1.083,.081,.037)
 // 双线交叉，奇偶次序交替。绳结从弧面抬起，交叠处仍能读出上下。
 for(let k of [-1,1]){
  for(let j=0;j<5;j++){
   const x=(j-2)*.696
   const h=6+(j+(k+1)/2)%2*7
   const strand=[[-.561,-.148],[-.346,-.441],[.136,.15],[.371,.449],[.573,.184]].map(([u,y])=>[x+u,y*k,.081])
   pen(strand,c.ink,h-1,2)
   pen(strand.map(([x,y])=>[x,y,.061]),k===1?'#bd1728':'#f55c3c',h+1,2)
   pen(strand.map(([x,y])=>[x,y+.028,.013]),c.gold,h+3,3)
  }
 }
 b.pair(()=>{
  let {pen,line}=detail(b,.217,.546,1.411,.009,.03)
  pen([[-.428,-.274,.013],[.393,.217,.073],[1.33,.249,.101],[1.13,-.084,.057],[.481,.059,.049],[.78,.082,.014],[2.638,-.349,.001]],'#bd2231',1)
  for(let j=0;j<4;j++)line([[1.146,.019],[1.726,-.191+j*.077],[2.736,-.304+j*.149]],.038,j%2?c.gold:c.mid,5)
 })
}
function ball(b){
 let c=b.c
 b.pair(()=>{
  for(let j=0;j<3;j++){
   let {pen}=detail(b,.14+j*.107,.531,1.12,0,.03)
   const h=.174-.113*j
   pen([[-.914,.171,.002],[-.137,h,.093],[.891,h-.196,.121],[1.741,h+.148,.066],[2.821,.097,0]],['#c8242c','#319897',c.gold][j],0,2,{shade:c.light})
  }
  blossom(b,.295,.551,.536,.072,'#b92c1f',c.gold,c.bone,6)
 })
 let {dot,petal,circle}=detail(b,0,.548,1.175,.097,.039)
 dot(0,0,.589,c.deep,1)
 for(let i=0;i<12;i++){
  let t=PI*i/6
  petal(0,0,t,.577,.102,c.bone,6)
  petal(.028*cos(t),.028*sin(t),t,.522,.081,['#cc2426','#1f7595','#f9b938','#408673'][i%4],10)
 }
 circle(0,0,.529,c.gold,14,.028)
 dot(0,0,.154,c.gold,18)
 dot(-.024,.043,.084,c.light,19)
}
function rings(b){
 const c=b.c
 let {circle,line,pen,dot}=detail(b,0,.557,.911,.037,.04)
 for(let j of [-1,1]){
  line([[-4.361,j*.173],[.113,j*.128],[4.422,j*.194]],.024,c.bone,7)
  dot(j*4.422,.022,.116,c.gold,8)
 }
 const p=Array.from({length:9},(_,i)=>[.817*(i-4),.504+.109*sin(i*1.18)])
 for(let [i,[x,r]]of p.entries()){
  const d=detail(b,x*.0911,.554,r,i%2?.189:-.174,.04)
  for(let [start,end,z]of [[0,PI,1],[PI,2*PI,11]]){
   d.circle(0,0,1.066,c.dark,z,.177,start,end,.863)
   d.circle(0,0,1.062,i%2?c.gold:c.light,z+2,.107,start,end,.861,4)
   d.circle(0,0,1.013,i%2?c.paper:c.jade,z+4,.043,start,end,.839,4)
  }
  d.line([[0,-.836],[.16,-1.128],[.341,-1.156]],.054,c.gold,6)
 }
}
function abacus(b){
 const c=b.c
 let {pen,line,dot}=detail(b,0,.554,.956,0,.033)
 for(let k of [-1,1]){
  line([[k*3.954,-.607],[k*3.946,.556]],.091,c.mid,3)
  line([[-3.973,k*.534],[0,k*.597],[3.914,k*.559]],.074,c.dark,3)
 }
 line([[-4,.134],[4,.132]],.042,c.gold,5)
 for(let i=-6;i<=6;i++){
  let x=.57*i,n=[2,1,4,0,3,2,4,1,3,3,1,2,4][i+6]
  line([[x,-.569],[x,.57]],.025,c.deep,1)
  // 一颗上珠，四颗下珠。拨开的珠子向靠梁的一端排齐。
  for(let j=0;j<5;j++){
   const y=j===0?(i%2?.315:.427):.038-.14*(j-1)-(n>=j?0:.094)
   dot(x,y,.197,c.dark,6,j===0?.106:.065)
   dot(x,y+.009,.17,j===0?c.gold:'#ae3723',9,j===0?.076:.051)
   dot(x-.061,y+.023,.035,j===0?c.paper:c.bone,11,.013)
  }
 }
 b.pair(()=>swash(b,.496,.546,.713,.041,c.deep,c.light))
}
function enamel(b){
 let c=b.c
 b.pair(()=>{
  const {pen,circle,petal}=detail(b,0,.54,1,0,.033)
  for(let i=0;i<4;i++){
   let x=i*1.02+.638
   circle(x,0,.521,c.gold,1,.041,-.647,4.819,.337)
   circle(x-.221,.033,.252,c.jade,1,.037,-.947,4.639,.193)
   petal(x,.04,i%2?-.436:.511,.613,.114,c.gold,3)
   petal(x,.04,i%2?-.436:.511,.579,.073,'#129d9c',6)
  }
 })
 const {petal,dot}=detail(b,0,.558,1.104,.145,.05)
 for(let j=0;j<8;j++){
  let t=PI*j/4
  petal(0,0,t,.692,.169,c.gold,0)
  petal(0,0,t,.642,.124,j%2?'#239e97':'#014a7f',4,.062,c.light)
 }
 dot(0,0,.122,c.gold,10)
 dot(-.024,.051,.063,c.jade,14)
}
function pin(b){
 let c=b.c
 b.pair(()=>{
  for(let j=0;j<5;j++){
   let x=.11+.082*j,r=.548+.046*sin(j*1.32)
   const {pen,petal,line,dot}=detail(b,x,r,1.267-.071*j,.092,.045)
   petal(-.2,0,.541,.863,.08,c.gold,0,0,c.bone)
   let h=-.253-.179*sin(j*1.32)
   line([[-.108,0],[0,h]],.011,c.bone,3)
   dot(0,h,.113,c.deep,6)
   dot(0,h,.089,j%2?c.jade:c.gold,8)
   dot(-.023,h+.041,.028,c.paper,11)
  }
  const {pen,circle,dot}=detail(b,.059,.558,.875,0,.05)
  pen([[.011,-.131,.061],[.197,.226,.107],[.449,.434,.041],[.633,.151,.141],[.84,.033,.029]],c.gold,1)
  circle(0,.111,.329,c.bone,5,.051,.019,5.471,.336)
  dot(-.022,.164,.077,c.light,11)
 })
 blossom(b,0,.554,.827,.16,c.deep,c.gold,c.paper,6)
}
function fireworks(b){
 let c=b.c
 b.pair(()=>{
  for(let j=0;j<27;j++){
   let {pen,dot}=detail(b,0,.533,1,0,.024+j*.00072)
   let high=.17+.452*b.r(),end=1.2+5.116*b.r(),y=b.r()*.782-.366
   let col=j%3===1?'#ffd480':j%3?'#bf3212':'#ee9722'
   let width=.009+b.r()*.017
   pen([[.216,-.156,0],[.647,.062,width],[.446*end,high,width*.894],[.691*end,high*.9,width*.37],[end,y+.117,0]],col,0,2)
   dot(end,y+.13,.027+.019*b.r(),col,3)
   dot(end-.42,high,.016,c.bone,6)
  }
 })
 let {pen,dot}=detail(b,0,.541,1.274,0,.06)
 pen([[-1.72,-.331,.023],[-.542,-.046,.087],[-.174,.101,.106],[-.048,.178,.143]],'#71341f',1,1)
 pen([[1.481,-.297,.019],[.436,.031,.047],[.124,.107,.091]],c.gold,4)
 dot(0,.079,.131,'#ffae3d',9)
 spark(b,.039,.576,.456,.196,c.paper)
}
export function knot(b){
 switch(b.id){
  case 16:return weave(b)
  case 28:case 42:return canopy(b,b.id===42)
  case 31:return endless(b)
  case 43:return ball(b)
  case 49:return rings(b)
  case 52:return abacus(b)
  case 69:return enamel(b)
  case 93:return pin(b)
  case 95:return fireworks(b)
 }
}
