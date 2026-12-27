import {detail,moon,swash,spark,peak} from './markTools.js'
const {sin,cos,PI}=Math
function bead(b,s,r,w,col,highlight){
 let c=b.c
 b.spot(s,r,w*1.126,w*1.12,c.ink,.04)
 b.spot(s,r,w,w,col,.044,4)
 b.spot(s-.281*w,r+.333*w,.341*w,.318*w,highlight,.048)
}
function stars(b,ps,x,y,k,tone,link=true){
 const c=b.c
 const {pen,line}=detail(b,x,y,k,0,.033)
 if(link)for(let j=1;j<ps.length;j++)line([ps[j-1],ps[j]],.017,tone,2,3)
 for(let i=0;i<ps.length;i++){
  const [a,l,d]=ps[i]
  const s=x+a*.1*k,r=y+l*.1*k
  if(i%3===0)spark(b,s,r,2.49*d,.115*i,tone)
  bead(b,s,r,.083*d*k,tone,c.paper)
 }
}
function poles(b){
 let c=b.c
 b.pair(k=>{
  const d=detail(b,0,.537,1.124,0,.03)
  for(let j=0;j<5;j++){
   const x=1.213+j*.856
   d.line([[x-.361,.241],[x-.006,-.039],[x+.174,.147],[x+.464,-.236]],.024,c.gold,0)
   d.dot(x-.006,-.039,.074,j%2?c.paper:c.jade,3)
   d.petal(x-.284,.204,.286,.523,.063,c.deep,2,.073,c.light)
  }
 })
}
function jade(b){
 const c=b.c
 b.pair(()=>{
  for(let j=0;j<5;j++){
   let s=.131+j*.089
   const {circle,pen}=detail(b,s,.54+.016*cos(j*1.75),.82,0,.03)
   circle(0,.009,.491,c.mid,1,.12,.125,4.126)
   pen([[-.317,-.291,0],[-.222,.103,.101],[.197,.316,.084],[.423,.019,0]],c.light,4,2)
  }
 })
 const {circle,dot}=detail(b,0,.556,1.213,0,.046)
 // 双璧半环各留一道气口，内圈直接透出前方的路面。
 for(let i=0;i<2;i++){
  const a=.34+PI*i
  circle(0,0,.414,c.deep,-3,.223,a,a+3.067)
  circle(0,0,.449,i?c.jade:c.mid,3,.151,a+.065,a+2.956)
  circle(0,0,.53,c.light,5,.033,a+.213,a+2.71)
  for(let j=0;j<5;j++){
   let t=a+.549+j*.489
   circle(.409*cos(t),.409*sin(t),.048,c.bone,9,.022,.2+t,t+5.316)
  }
  dot(.405*cos(a),.405*sin(a),.071,c.gold,9)
 }
}
function milkyWay(b){
 const c=b.c
 for(let j=0;j<4;j++){
  let {pen}=detail(b,0,.536,.987,0,.028)
  const p=Array.from({length:19},(_,i)=>[(i-9)*.667,.256*sin(.526*i+.711*j),(.011+.031*j)*sin(PI*i/18)])
  pen(p,j%2?c.deep:c.mid,j,1,{shade:c.light})
 }
 const R=b.r
 for(let i=0;i<96;i++){
  const x=R()*1.357-.678
  b.spot(x,.496+.115*R(),.001+.003*R(),.002+.003*R(),i%3?c.light:c.gold,.042)
 }
 stars(b,[[-2.447,.304,.17],[-1.624,.318,.129],[-1.172,-.014,.132],[-.481,-.173,.147],[.137,.317,.166],[1.215,.249,.121],[1.354,-.299,.187],[-.481,-.173,.077]],-.011,.54,1.366,c.light)
 moon(b,.364,.56,.914,'#ffd988',c.ink,true)
 spark(b,-.451,.558,.596,.102,c.gold)
}
function axis(b){
 const c=b.c
 b.pair(()=>{
  let {line,pen,dot}=detail(b,0,.546,1,0,.036)
  line([[.266,-.094],[2.241,-.117],[4.983,-.063]],.039,c.gold,0)
  for(let i=0;i<9;i++){
   let x=.912+i*.409
   line([[x,.108],[x,i%3===0?-.291:-.124]],.018,c.light,2)
   dot(x,.241,.08,i%2?c.gold:c.mid,5)
  }
 })
 let {circle,pen,dot}=detail(b,0,.554,.964,0,.041)
 circle(0,0,.591,c.ink,0,.134)
 circle(0,0,.612,c.light,3,.057)
 circle(0,0,1.096,c.gold,5,.058,0,2*PI,.257,4)
 for(let i of [-1,1]){
  const {circle}=detail(b,0,.554,1.092,i*.356,.05)
  circle(0,0,.901,i===1?c.mid:c.bone,2+i,.033,0,2*PI,.379)
 }
 dot(-.063,-.009,.139,c.light,16)
 dot(.811,.21,.103,c.gold,17)
}
function yin(b){
 let c=b.c
 b.pair(()=>{
  swash(b,.231,.518,1.712,0,c.ink,c.gold)
  swash(b,.393,.567,1.435,-.091,c.bone,c.dark)
 })
 let {dot,circle,pen}=detail(b,0,.551,1.021,0,.04)
 dot(0,0,.659,c.ink,0)
 circle(0,0,.631,c.gold,4,.048)
 for(let k of [-1,1]){
  let col=k===1?c.paper:c.ink
  for(let i=0;i<24;i++){
   let p=(i+.5)*PI/24
   pen([[.56*cos(p),0,.041],[.56*cos(p),.561*k*sin(p),.041]],col,6,3)
  }
 }
 dot(-.281,0,.283,c.paper,9);dot(.281,0,.284,c.ink,9)
 dot(-.281,0,.088,c.ink,12);dot(.281,0,.088,c.paper,12)
 const lines=[[[-1,-1,-1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],[[1,1,1],[-1,1,1],[1,-1,1],[1,1,-1]]]
 for(let j=0;j<2;j++)for(let [i,rows]of lines[j].entries()){
  const {line}=detail(b,(j?1:-1)*(.154+.098*i),.541,.691,0,.034)
  let shade=j?c.ink:c.bone
  for(let [n,k]of rows.entries()){
   let y=(n-1)*.267
   if(k===1)line([[-.511,y],[.51,y]],.078,shade)
   else for(let d of [-1,1])line([[.523*d,y],[.092*d,y]],.078,shade)
  }
 }
}
function scaleArm(b){
 let c=b.c
 const {line,circle,dot,pen,petal}=detail(b,0,.546,1.04,.033,.035)
 pen([[-4.883,-.154,.036],[-2.473,-.113,.094],[.034,-.023,.118],[2.334,.073,.094],[4.424,.158,.007]],c.dark,0,1,{shade:c.gold})
 for(let j=-11;j<=11;j++){
  let x=.389*j,y=x*.045
  dot(x,y,j%3?.036:.067,j%3?c.light:c.gold,5)
  if(j%3===0)line([[x,y+.127],[x,y+.213]],.021,c.bone,3)
 }
 line([[-.39,-.037],[0,.519],[.338,-.037]],.053,c.gold,5)
 circle(0,.47,.137,c.light,8,.031)
 line([[1.339,.027],[1.482,-.242]],.036,c.dark,9)
 pen([[1.274,-.401,.014],[1.459,-.278,.213],[1.643,-.369,.026]],c.gold,11)
 line([[-2.278,-.108],[-2.902,-.388],[-1.662,-.388],[-2.278,-.108]],.024,c.gold,5)
 pen([[-2.987,-.394,0],[-2.281,-.407,.108],[-1.611,-.384,0]],c.bone,8)
 stars(b,[[.084,.213,.107],[.714,.131,.083],[1.182,.284,.123],[1.764,.019,.11],[2.22,.012,.113]],.194,.56,.973,c.light)
}
function mend(b){
 let c=b.c
 b.pair(()=>{
  for(let j=0;j<3;j++)peak(b,.232+.17*j,.522+.019*sin(j),1.413-.171*j,c.bone,c.deep,c.gold)
  swash(b,.328,.549,1.233,.033,c.jade,c.mid)
 })
 const {line,dot,pen}=detail(b,0,.542,1,0,.046)
 for(let [i,shade]of ['#25679b','#2eb794','#f5bf43','#cb3528','#f5e0c3'].entries()){
  let x=(i-2)*.661,y=.22*sin(4.18*i)
  let p=[[x-.318,y-.04,.041],[x-.183,y+.018,.287],[x+.093,y+.048,.313],[x+.319,y-.019,.063]]
  pen(p,c.deep,0,1)
  pen(p.map(([x,y,w])=>[x,y,w*.8]),shade,5,1)
  dot(x-.064,y+.139,.061,c.paper,9)
  if(i<4)line([[x+.297,-.386],[x+.431,-.198],[x+.316,-.013],[x+.406,.252],[x+.276,.46]],.019,c.gold,6,4)
 }
}
function pointer(b){
 const c=b.c
 poles(b)
 const {pen,line,circle,dot}=detail(b,0,.542,1.139,0,.034)
 pen([[-.81,0,.496],[.013,.039,.521],[.771,.008,.472]],c.dark,0,1)
 line([[-.762,-.431],[-.782,.446],[.743,.45],[.761,-.433],[-.76,-.431]],.029,c.gold,4)
 circle(0,0,.434,c.mid,6,.05)
 for(let j=0;j<12;j++){
  let t=j*PI/6
  dot(.513*cos(t),.418*sin(t),.027,c.light,9)
 }
 pen([[-.469,-.09,.093],[-.176,-.055,.176],[.149,.004,.061],[.976,.194,.096]],c.gold,11,1)
 dot(-.318,-.068,.146,c.jade,15)
 dot(-.393,-.043,.052,c.paper,18)
 spark(b,.131,.577,.369,.135,c.gold)
}
function waterClock(b){
 const c=b.c
 for(let [i,x]of [-.312,-.069,.157,.351].entries()){
  let {pen,dot,line,petal}=detail(b,x,.552-.011*i,1.211,0,.036)
  let col=i%2?c.mid:c.gold
  pen([[-.452,.101,.096],[0,.034,.322],[.48,.083,.059]],col,0,1,{shade:c.deep})
  line([[-.516,.275],[.557,.271]],.051,c.bone,9)
  line([[-.441,.276],[-.312,-.197],[.284,-.197],[.453,.274]],.025,c.gold,12)
  line([[-.322,.143],[.327,.129]],.038,c.jade,11)
  line([[-.328,-.189],[.362,-.186]],.036,c.gold,14)
  line([[.266,.188],[.051,.515]],.03,c.gold,5)
  line([[.003,.524],[.137,.531]],.037,c.light,7)
  if(i<3){
   line([[.319,-.036],[.84,.125],[1.168,.16]],.031,c.gold,3)
   petal(1.178,.153,-1.554,.381,.081,c.jade,6)
   dot(1.173,-.342,.051,c.light,8)
  }else swash(b,.466,.526,1.211,.019,c.mid,c.light)
 }
}
function mirror(b){
 const c=b.c
 b.pair(()=>{
  const {dot,circle,petal}=detail(b,0,.548,.951,0,.034)
  for(let i=0;i<7;i++){
   const x=1.066+i*.677
   circle(x,.144*sin(i*2.881),.272,i%2?c.gold:c.bone,2,.059,-1.273,4.713,.212)
   petal(x,-.094,-.139,.552,.056,c.deep,7,0,c.mid)
   dot(x,.126*sin(i*2.881),.073,c.jade,7)
  }
 })
 let {dot,circle,petal}=detail(b,0,.551,1.1,.033,.045)
 dot(0,0,.601,c.deep,1)
 for(let i=0;i<8;i++){
  let a=i*PI/4
  dot(.431*cos(a),.431*sin(a),.223,c.gold,2)
  dot(.394*cos(a),.394*sin(a),.213,c.ink,4)
  petal(.272*cos(a),.272*sin(a),a,.31,.081,c.gold,7)
 }
 dot(0,0,.321,c.mid,6)
 circle(0,0,.294,c.bone,9,.024)
 dot(.018,.043,.134,c.light,13)
 spark(b,-.047,.59,.316,.107,c.paper)
}
function solarTime(b){
 let c=b.c
 const {pen,circle,line,dot}=detail(b,0,.532,1.244,0,.037)
 circle(0,0,1.478,c.deep,0,.146,0,2*PI,.412)
 circle(0,0,1.525,c.gold,3,.048,0,2*PI,.449)
 for(let j=0;j<24;j++){
  const a=j*PI/12
  line([[1.141*cos(a),.297*sin(a)],[1.462*cos(a),.386*sin(a)]],j%2?.012:.031,c.bone,5)
 }
 pen([[-1.186,-.167,0],[.041,0,.057],[.491,.671,0]],c.dark,8)
 line([[.046,.005],[.484,.676]],.044,c.light,11)
 dot(.031,.005,.086,c.gold,13)
 moon(b,.343,.553,.921,'#da582b',c.gold)
 moon(b,-.344,.552,.807,c.paper,c.mid,true)
 for(let x of [-.526,.539])swash(b,x,.526,.859,.081,c.dark,c.gold)
}
function riverPlan(b){
 const c=b.c
 b.pair(()=>{
  swash(b,.42,.537,1.453,.02,c.mid,c.light)
  peak(b,.553,.546,1.176,c.light,c.deep,c.gold)
 })
 const {pen,line,dot}=detail(b,0,.538,1.123,.015,.037)
 pen([[-2.726,0,0],[-1.728,.032,.43],[0,.002,.481],[1.83,.061,.39],[2.773,0,.003]],c.deep,0,1,{bow:.006})
 // 洛书按戴九履一、左三右七排布，奇偶以浅深两色分组。
 for(let [i,n]of [4,9,2,3,5,7,8,1,6].entries()){
  let x=((i%3)-1)*.941,y=(1-Math.floor(i/3))*.294+.024
  for(let j=0;j<n;j++){
   let t=j*2*PI/n
   let u=x+(n>1?.278:0)*sin(t),v=y+(n>1?.089:0)*cos(t)
   dot(u,v,.059,n%2?c.paper:c.gold,13)
   if(n%2===0)dot(u,v,.033,c.dark,17)
  }
 }
 for(let k of [-1,1])line([[1.314*k,.376],[1.921*k,.38],[1.957*k,.015],[1.562*k,.034],[1.577*k,-.235],[2.24*k,-.238]],.034,c.light,6)
}
export function sky(b){
 switch(b.id){
  case 14:return jade(b)
  case 15:return milkyWay(b)
  case 24:return axis(b)
  case 44:return yin(b)
  case 54:return scaleArm(b)
  case 58:return mend(b)
  case 59:return pointer(b)
  case 71:return waterClock(b)
  case 73:return mirror(b)
  case 78:return solarTime(b)
  case 79:return riverPlan(b)
 }
}
