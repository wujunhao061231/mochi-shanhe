import {detail,moon,swash,spark,peak} from './markTools.js'
const {PI,sin,cos}=Math
function curl(b,s,r,k,a,tone,foam,spray,z=.029){
 const {pen,dot,petal,c}=detail(b,s,r,k,a,z)
 pen([[-1.577,-.241,0],[-.752,-.171,.157],[-.234,.21,.286],[.182,.321,.254],[.457,.053,.185],[.264,-.142,.073],[.147,-.046,0]],tone,-1,1,{shade:c.deep})
 pen([[-1.418,-.227,0],[-.753,-.117,.036],[-.227,.293,.097],[.042,.369,.124],[.282,.326,.061],[.468,.176,0]],foam,2,2)
 pen([[-.877,-.333,0],[-.321,-.231,.069],[-.054,-.078,.053],[.15,.059,.019],[.318,.021,0]],spray,4,3)
 pen([[.232,.391,0],[.427,.322,.043],[.499,.069,.028],[.327,-.173,.049],[.154,-.052,.028],[.289,.023,0]],foam,6)
 for(let j=0;j<6;j++){
  const x=.127+.119*j,y=.457-.013*j*j
  petal(x,y,.079-j*.196,.262,.043-j*.003,j%2?foam:c.light,7)
  dot(x+.182,y+.108,.024+.027*b.r(),foam,9)
 }
}
function koi(b,s,r,k,t,ink,paint,gold){
 const {pen,circle,dot,petal,c}=detail(b,s,r,k,t,.041)
 pen([[-1.177,.041,.044],[-1.021,.037,.261],[-.638,.064,.351],[-.159,.02,.281],[.273,-.158,.112],[.585,-.082,.091],[1.352,.35,0]],ink,-1,1,{shade:paint})
 pen([[-1.153,.096,.024],[-.78,.193,.161],[-.463,.176,.136],[-.009,.095,.056],[.524,-.103,.005]],paint,2,2,{shade:gold})
 for(let k of [-1,1]){
  petal(.541,-.064,.446*k+.16,.843,.151,paint,3,.04,gold)
  petal(-.548,.014,.656*k,.519,.089,ink,3,.013,paint)
 }
 for(let i=0;i<4;i++){
  let x=-.674+.163*i
  for(let j of [-1,1])circle(x+.063*j,j*.087,.111,gold,6,.018,-1.536,1.426,.121)
 }
 circle(-1.27,.218,.502,gold,5,.022,-1.142,.316,.562)
 dot(-.964,.105,.121,gold,8)
 dot(-.963,.105,.072,c.dark,10)
 dot(-.996,.144,.036,c.paper,12)
}
function junk(b,s,r,k,t,wood,cloth){
 let {pen,line,petal,c}=detail(b,s,r,k,t,.037)
 pen([[-1.133,-.166,0],[-.567,-.212,.09],[.283,-.149,.082],[.852,-.093,.079],[1.293,.213,0]],wood,4,1)
 pen([[-1.102,-.139,.001],[-.032,-.13,.024],[.823,-.062,.033],[1.243,.181,.002]],c.gold,6)
 for(let i=0;i<2;i++){
  let x=-.441+i*.691,h=.501+i*.144
  line([[x,-.18],[x-.037,h]],.023,wood,0)
  pen([[x-.431,.22,.036],[x-.363,.233,.222],[x-.161,.233,h*.478],[x+.098,.177,.11]],cloth,1,1,{shade:c.gold})
  for(let j=0;j<4;j++)line([[x-.456+j*.035,.041+j*.131],[x-.142,.057+j*.144],[x+.057,.066+j*.112]],.016,wood,6)
  petal(x,h-.035,-3.014,.477,.063,'#c84d32',8)
 }
}
function abalone(b){
 const c=b.c,colours=['#c0ebde','#67c6b2','#f2d590','#e0b1c6','#729db8']
 b.pair(()=>{
  for(let j=0;j<3;j++){
   const {pen,dot,petal}=detail(b,.061+.141*j,.536,1.269-j*.059,.023,.037-j*.003)
   for(let i=0;i<5;i++){
    let a=.685-i*.311
    petal(.03,-.125,a,1.021+.22*sin(i*.874),.171,c.dark,i,0,colours[4])
    petal(.058,-.131,a,.92+.227*sin(i*.885),.123,colours[(j*2+i)%5],i+6,.02,c.paper)
    petal(.036,-.109,a-.049,.855+.148*sin(i*.81),.017,c.gold,13+i)
   }
  }
  spark(b,.525,.567,.422,.041,c.paper)
 })
 moon(b,0,.562,.951,'#bef2eb',c.dark)
 const {dot}=detail(b,0,.563,.74,0,.057)
 dot(0,.023,.364,c.light,6)
 dot(-.051,.109,.157,c.paper,8)
}
function wheelhouse(b){
 let c=b.c
 for(let i=0;i<5;i++)swash(b,-.466+.222*i,.503,.92,.013,c.mid,c.light)
 b.pair(side=>{
  const {pen,circle,line,petal}=detail(b,0,.539,1,0,.033)
  pen([[.029,.117,.081],[.663,.394,.082],[1.612,.425,.081],[2.492,.154,.036],[3.391,.14,0]],c.dark,0,2)
  line([[.323,-.347],[1.148,.382],[1.391,-.299],[2.296,.278],[3.091,-.276]],.03,c.gold,1)
  line([[.641,.553],[1.256,.551],[2.156,.431],[3.038,.23],[4.117,.141]],.043,c.mid,3)
  for(let j=0;j<4;j++)petal(1.967+j*.142,.264,-1.037,.665,.065,j%2?c.light:c.mid,3)
 })
 let {dot,circle,line,pen}=detail(b,0,.548,1.093,0,.049)
 circle(0,.001,.589,c.dark,-5,.098)
 circle(0,0,.528,c.gold,-2,.048)
 for(let i=0;i<12;i++){
  let t=i*PI/6,x=cos(t),y=sin(t)
  line([[0,0],[x*.543,y*.543]],.022,c.light,1)
  line([[.537*x,.537*y],[.641*x-.141*y,.641*y+.141*x]],.053,c.deep,3)
  dot(x*.576,y*.576,.038,c.bone,5)
 }
 dot(0,0,.124,c.gold,7)
}
function eaves(b,s,r,k,n,col,roof){
 let {pen,line,petal,c,dot}=detail(b,s,r,k,0,.033)
 for(let j=0;j<n;j++){
  let y=-.278+.757*j/n,w=.771*(1-j*.713/n)
  pen([[-w*.501,y,.037],[-.19*w,y,.133],[w*.52,y,.068]],col,1+j,1)
  for(let x=-1;x<2;x++)line([[x*.233*w,y-.087],[x*.233*w,y+.081]],.018,c.gold,5+j)
  pen([[-w,y+.241,0],[-.617*w,y+.109,.061],[0,y+.21,.137],[.747*w,y+.134,.078],[w,y+.294,0]],roof,2+j,1)
 }
 dot(0,.551,.067,c.gold,10)
 petal(0,.484,1.576,.274,.029,c.gold,9)
}
function whale(b){
 const c=b.c
 const {pen,dot,petal}=detail(b,-.085,.544,1.283,-.012,.04)
 pen([[-1.182,.107,0],[-.782,.071,.332],[-.187,.037,.423],[.429,.067,.307],[1.172,-.091,.161],[1.927,-.001,.09],[2.252,.183,0]],c.ink,0,1,{shade:c.mid})
 pen([[-1.111,.127,.011],[-.782,.171,.198],[-.153,.192,.223],[.341,.187,.151],[.911,.074,.11],[1.713,-.011,.046],[2.113,.096,0]],c.mid,4,1,{shade:c.jade})
 for(let i=0;i<4;i++){
  const y=-.077*i
  pen([[-1.066,.063,0],[-.671,y-.023,.028],[-.23,y-.116,.031],[.298,y-.041,.019],[1.153,-.19,.001]],i%2?c.bone:c.light,8+i,3)
 }
 petal(1.821,-.067,.498,.943,.131,c.jade,3,.001,c.light)
 petal(1.813,-.028,-.431,.882,.128,c.mid,6,.005,c.light)
 petal(.063,.031,-.551,.75,.121,c.deep,13,.024,c.jade)
 dot(-.616,.127,.066,c.dark,10)
 dot(-.627,.143,.029,c.gold,13)
 for(let i=0;i<8;i++)dot(-.327+.187*i,.279-.019*i+.027*sin(i),.021+.011*b.r(),c.light,8)
 let {circle}=detail(b,.38,.537,.911)
 for(let i=0;i<6;i++)circle(i*.338,.334*cos(i),.084+.112*b.r(),c.gold,0,.02)
 curl(b,-.39,.513,1.418,.133,c.mid,c.light,c.jade)
}
function dragonBoat(b){
 const c=b.c
 let d=detail(b,0,.536,1.212,0,.036)
 const {pen,circle,petal,dot,line}=d
 pen([[-2.486,.276,0],[-2.183,-.168,.083],[-1.377,-.277,.132],[.417,-.218,.126],[1.196,-.176,.093],[1.927,.372,.002]],c.dark,1,1)
 pen([[-2.338,.14,0],[-1.882,-.12,.061],[-1.092,-.179,.035],[.659,-.122,.029],[1.46,.077,.056],[1.972,.394,0]],c.gold,5)
 pen([[-2.925,.147,.031],[-2.647,.173,.126],[-2.414,.283,.209],[-2.017,.127,.083],[-1.619,.185,0]],c.mid,3,1)
 petal(-2.422,.298,.493,.607,.068,c.gold,5)
 petal(-2.404,.307,.144,.754,.069,c.light,7)
 dot(-2.486,.252,.107,c.paper,11)
 dot(-2.516,.262,.068,c.dark,14)
 for(let j=0;j<6;j++){
  const x=j*.369-1.297
  dot(x,.144,.111,j%2?c.deep:c.ink,2)
  line([[x-.122,-.122],[x+.067,.163],[x+.413,-.29]],.048,c.mid,5)
  petal(x+.049,.043,-.675,.731,.064,j%2?c.gold:c.light,9)
 }
 circle(-1.597,.072,.181,'#d04026',8,.063,0,6.28,.204)
 line([[1.319,.033],[1.232,.656]],.026,c.ink,5)
 petal(1.211,.534,-.154,.618,.141,'#dc4b29',12,.016,c.gold)
 swash(b,.343,.544,1.113,-.096,c.mid,c.light)
}
function shells(b){
 let c=b.c
 b.pair(()=>{
  const {pen,dot,line}=detail(b,.254,.53,1,-.043,.039)
  for(let j=-3;j<=3;j++){
   const x=j*.262
   pen([[0,-.326,.03],[.661*x,.033,.117],[x,.437-.043*j*j,.072],[x,.546-.043*j*j,.007]],j%2?c.mid:c.bone,4+j,2,{shade:c.light})
   line([[.211*x,-.29],[x,.441-.043*j*j]],.019,c.gold,11+j)
  }
  dot(0,-.139,.183,c.paper,17)
  dot(.053,-.061,.051,c.jade,19)
  curl(b,.51,.505,1.052,.064,c.deep,c.jade,c.paper)
 })
 const {pen,dot}=detail(b,0,.548,1.208,.09,.052)
 dot(.051,.023,.45,c.deep,-9)
 pen(Array.from({length:39},(_,i)=>{
  let a=i*.353,r=.048+.014*i
  return [1.256*r*cos(a),r*sin(a),.019+.0011*i]
 }),c.gold,2,3)
 dot(.04,.043,.084,c.paper,6)
}
function bridge(b){
 const c=b.c
 let {pen,line,dot}=detail(b,0,.529,1.14,0,.027)
 pen([[-4.076,-.281,0],[-2.836,-.009,.153],[-1.321,.292,.128],[.02,.389,.12],[1.321,.292,.128],[2.836,-.009,.153],[4.076,-.281,0]],c.deep,0,1,{shade:c.mid})
 for(let k of [-1,1]){
  for(let i=0;i<=6;i++){
   const x=i*.55,y=.441-x*x*.054
   line([[k*x,y],[k*x,y+.166]],.028,c.dark,4)
   dot(k*x,y+.171,.048,c.gold,8)
  }
  for(let j=0;j<2;j++){
   const x=2.281+j*.757,w=.357,h=.473-.109*j
   pen([[k*(x-w),-.261,.073],[k*(x-.207),h-.383,.072],[k*x,h-.297,.073],[k*(x+.191),h-.373,.067],[k*(x+w),-.344,.047]],c.bone,5,1)
  }
  pen([[0,.287,.089],[k*.977,.223,.101],[k*1.572,.037,.108],[k*1.888,-.314,.117]],c.paper,5,1)
  pen([[0,.421,.024],[k*.977,.37,.024],[k*2.3,.168,.024],[k*3.98,-.229,.007]],c.gold,11)
  swash(b,k*.388,.513,1.041,.012,c.jade,c.deep)
 }
 let {circle}=detail(b,0,.517,.707,0,.037)
 for(let j=0;j<3;j++)circle(0,0,1.076+j*.279,c.mid,4,.027,-.271,2.811,.13+j*.08)
}
export function tideMark(b){
 const c=b.c
 switch(b.id){
  case 9:{
   b.pair(()=>{
    for(let i=0;i<3;i++)curl(b,.105+i*.19,.521+.029*sin(i*4.9),1.773-i*.207,.05+i*.021,c.mid,c.paper,c.jade,.031+i*.003)
   })
   moon(b,0,.56,.664,c.bone,c.deep)
   return
  }
  case 11:
   b.pair(side=>{
    koi(b,.176,.556,1.238,side*.047,c.dark,side===1?'#d5361f':'#eb7c2e',c.paper)
    curl(b,.435,.52,1.161,.032,c.deep,c.light,c.gold)
   })
   moon(b,0,.537,.373,c.gold,c.dark)
   return
  case 17:
   for(let i=-2;i<3;i++){
    const s=i*.191
    swash(b,s,.501,1.144,.013,c.jade,c.light)
    junk(b,s,.54-.015*sin(i*4.43),.857+.296*cos(i*3.24),.056,c.deep,i%2?c.paper:'#be5034')
   }
   return
  case 37:return abalone(b)
  case 45:return wheelhouse(b)
  case 60:
   for(let [s,k,n]of [[-.451,.799,1],[-.303,1.233,3],[-.162,.947,2],[.028,1.593,4],[.253,1.13,2],[.408,.854,1]]){
    eaves(b,s,.544,k,n,c.mid,c.gold)
    swash(b,s,.515,1.343,.04,c.deep,c.light)
   }
   return
  case 65:return whale(b)
  case 70:return dragonBoat(b)
  case 88:return shells(b)
  case 92:return bridge(b)
 }
}
