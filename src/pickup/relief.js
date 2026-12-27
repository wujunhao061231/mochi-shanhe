import * as T from 'three'
import {Quill} from '../atelier/quill.js'
import {PI,TAU} from '../util.js'
import {mix,clamp} from '../data.js'
import {DRAGON,GROVE} from './catalog.js'
const ivory='#ffefc7',gold='#e5b966',cinnabar='#ba2717',ash='#13242c',mint='#c7f3dd'
const sin=Math.sin,cos=Math.cos
const arc=(b,r,z,h,k,tint,w,o={},angle=0,n=29)=>{
 let m=o.slant||0,d=o.depth||1
 b.add(n,2,(u,v)=>{
  const q=angle+k*u,a=r+w*(v-.5)*Math.pow(Math.max(0,sin(u*PI)),.61)
  return [sin(q)*a,h+sin(q)*m,z+cos(q)*a*d]
 },tint,o)
}
export function rosette(){
 const b=new Quill(92,true)
 // The narrow metalwork is broken into planes to show an actual back and rim.
 b.add(80,4,(u,v)=>{
  let th=u*TAU,r=.867+.056*cos(th*8)+.033*sin(v*PI)
  return [r*cos(th),r*sin(th),.109*(2*v-1),.773+.23*v]
 },'#aa6e26',{shade:ivory,grade:-1})
 b.pair(()=>{
  b.ribbon([[.013,.896,.008,.019],[.139,1.051,0,.035],[.052,1.152,0,.024],[0,1.083,0,.022],[.182,.932,0,.027],[.381,.885,0,.001]],cinnabar,{axis:'z',bow:.81})
  b.line([[0,.892,.036],[.109,1.058,.050],[0,1.146,0]],gold,.012)
  for(let j=0;j<2;j++){
   b.ribbon([[.063,-.777,0,.012],[.168,-.927,-.022,.039],[.129,-1.014,-.014,.033],[.103,-1.184,-.024,.056],[.188+j*.049,-1.324-j*.027,-.088,.004]],j?'#ffdc93':cinnabar,{wind:.863,shade:j?gold:'#d13c22',bow:.58})
  }
  b.oval([.13,-.953,.037],[.068,.076,.065],gold,{shade:'#9a5e21',grade:-1})
  b.oval([.13,-1.051,.032],[.056,.045,.055],'#297b63',{shade:mint,grade:-1})
  b.line([[.706,-.583,.041],[.978,-.155,.031],[1.05,.168,.032],[.89,.48,.035],[.75,.74,.016],[.775,.845,0,.002]],gold,.012,{shade:'#fff1ad'})
  b.ribbon([[.958,.248,.08,.004],[1.09,.52,.025,.034],[1.012,.695,.001,.028],[1.058,.823,0,.002]],ivory,{axis:'z',bow:1,wind:.21})
 })
 return b.build()
}
function wyrm(b){
 // A coiling body. Keep the head rigid. The vertex brush bends successive
 // sections in real time instead of sliding a flat drawing up the road.
 const path=t=>[.32*sin(8*t)*t,.092*sin(t*12),-.13+t*6.52]
 b.add(48,13,(u,v)=>{
  let [x,y,z]=path(u),r=.459*(1-u)**.797+.012,w=v*TAU
  return [x+r*cos(w),y+r*sin(w),z,.68+.33*(.5+.5*sin(w)),u]
 },'#365778',{shade:'#142636',wind:1})
 // Overlap each row of scales on the actual coil. Each curved plate
 // tapers off the spine with two short gold tips catching the light.
 for(let j=0;j<17;j++)for(let k=0;k<10;k++){
  let u=.038+.05*j,theta=TAU*(k/10+(j%2?.05:0))
  const scale=(a,v,trim)=>{
   let w=Math.max(0,1-Math.abs(2*a-1))**.534
   let t=u+(a-.342)*.073,angle=theta+v*w*.361
   let [x,y,z]=path(t),m=.459*(1-t)**.797+.018+(.012+.006*trim)*w
   return [x+m*cos(angle),y+m*sin(angle),z]
  }
  const col=(k+j)%4===0?'#467e97':k>5?'#92b3b6':'#224254'
  b.add(6,3,(a,v)=>scale(a,2*v-1,0),col,{shade:'#163347',wind:1})
  if(k%3!==1)b.add(6,1,(a,v)=>scale(a,.88+v*.117,1),k%2?'#ebcf8c':'#92e7e2',{shade:'#628b91',wind:1})
 }
 for(let j=0;j<6;j++){
  const d=(j%2?-1:1),x=.231*d
  b.ribbon([[x,.32,.031,.012],[x+.103*d,.5,.294,.071],[x+.247*d,.381,.68,.074],[x+.216*d,.244,.864,.059],[x+.417*d,.284+.104*j,1.263+j*.193,.002]],j%2?'#204359':'#a8e4dc',{wind:1,axis:'x',shade:'#233850',n:23})
 }
 b.pair(()=>{
  // Head, cheek fins, eyes, eyebrows and forked antlers.
  b.oval([.196,.057,-.161],[.365,.434,.692],ash,{shade:'#46708e',grade:-1})
  b.oval([.128,-.064,-.721],[.316,.271,.394],'#1b3d55',{shade:'#438597',grade:-1})
  b.ribbon([[.117,.201,-.887,.005],[.33,.346,-.324,.135],[.644,.325,.003,.168],[.783,.024,.427,.114],[.824,.315,.95,.004]],'#0b2733',{axis:'y',shade:'#62acc4'})
  b.oval([.494,.073,-.419],[.069,.112,.171],'#fff3bd',{shade:'#df6230',grade:-1})
  b.oval([.522,.077,-.532],[.026,.077,.089],'#0c151e',{n:10,m:8})
  b.oval([.524,.106,-.592],[.023,.025,.041],ivory,{n:7,m:5})
  b.line([[.211,-.071,-1.049,.028],[.347,-.116,-.954,.032],[.448,-.147,-.728,.021],[.417,-.258,-.524,.004]],gold,.016,{n:14,m:5})
  for(let i=0;i<5;i++){
   let q=.174+i*.069
   b.ribbon([[q,.144,-.823,.006],[q+.18,.318,-.478,.087],[q+.271,.174,-.091,.111],[q+.354,.292,.329,.068],[q+.412,.413+.108*i,.861-.089*i,.008]],
    i===0?gold:i%2?'#123041':'#5cacb3',{wind:.418,axis:'y',shade:i===1?ivory:mint,m:4,n:26})
  }
  for(let j=0;j<3;j++){
   let x=.382+j*.117,h=.429+.19*j,z=.083+j*.237
   b.line([[x-.03,h-.019,z,.056],[x+.148,h+.116,z+.112,.039],[x+.184,h+.273,z+.183,.014],[x+.284,h+.337,z+.19,.003]],ivory,.038,{n:18,m:7,shade:gold})
  }
  b.line([[.244,.202,-.803,.005],[.499,.19,-.405,.074],[.564,.283,-.197,.057],[.755,.538,.168,.006]],'#ffd478',.05,{shade:'#be763a'})
  b.line([[.242,.316,-.14,.088],[.39,.586,.159,.061],[.379,.638,.491,.052],[.565,.839,.912,.004]],gold,.088,{shade:ivory})
  b.line([[.385,.601,.182,.041],[.537,.802,.296,.023],[.51,.944,.517,.001]],ivory,.053)
  b.line([[.318,-.064,-.883,.034],[.556,-.12,-.746,.026],[.896,-.263,-.496,.025],[1.049,-.213,.213,.021],[.878,-.34,.787,.017],[.961,-.113,1.327,.001]],ivory,.017,{wind:.6})
  for(let j=0;j<8;j++){
   let u=j/10,x=.36*(1-u)
   b.ribbon([[x,.09,u*6,.006],[x+.196,.213,u*6+.188,.089],[x+.238,.112,u*6+.515,.075],[x+.143,-.025,u*6+.781,.002]],j%2?'#a8deda':'#315973',{axis:'y',wind:.85,shade:'#203750'})
   b.ribbon([[x,.019,.01,.033],[x+.341,.12,1.61,.11],[x+.288,-.223,3.03,.066],[x+.137,j*.1-.45,4.189+j*.53,.003]],j%3?'#193749':'#ade3e1',{axis:'y',wind:1,shade:j%2?ash:'#236782'})
  }
 })
 for(let j=0;j<13;j++){
  let u=j/14,z=u*6,y=.47*(1-u)
  b.ribbon([[0,y,z-.22,.018],[0,y+.198,z,.156],[.014,y+.166,z+.23,.14],[.045,y+.307,z+.59,.002]],j%3?'#6aacbb':ivory,{axis:'x',shade:'#244a6d',wind:1})
 }
}
function grove(b){
 // Hollow, cut sections with culm nodes and paired lanceolate leaves.
 const stalks=[[-1.34,.784,-.162,-.38],[-.831,1.307,.035,-.16],[-.45,.725,.5,.04],[0,1.053,-.45,.16],[.433,.833,.348,.12],[.733,1.351,.065,.314],[1.374,.827,-.235,.31]]
 for(let [x,h,z,d] of stalks){
  let X=u=>x+d*u
  let col=d<0?'#347349':'#335e36'
  b.add(7,9,(u,v)=>{
   let q=v*TAU,a=.109+.012*sin(PI*u*3)
   return [X(u)+a*cos(q),h*u+.03+.075*cos(q)*u,z+a*sin(q),.86+.126*sin(q)]
  },'#152c27',{shade:'#72a143',wind:.183})
  b.add(1,10,(u,v)=>[X(1)+(.064+.052*u)*cos(v*TAU),h+.035+.075*cos(v*TAU),z+(.064+.052*u)*sin(v*TAU)],'#263e28',{shade:'#faefb8'})
  for(let j=0;j<3;j++){
   let u=.156+j*.317
   b.add(1,9,(i,v)=>[X(u)+.129*cos(v*TAU),h*u+.022+i*.048,z+.128*sin(v*TAU)],'#497338',{shade:gold})
   if(!j)continue
   let m=j===1?-1:1
   b.line([[X(u),h*u+.06,z],[X(u)+m*.24,h*u+.31,z+.047],[X(u)+m*.414,h*u+.34,z+.094,.003]],col,.018)
   for(let k=0;k<4;k++){
    let a=X(u)+m*(.211+k*.058),y=h*u+.275,z1=z+.083
    b.ribbon([[a,y,z1,.004],[a+m*.167,y+.176-k*.062,z1+.038*k,.064],[a+m*.298,y+.229-k*.12,z1+.056*k,.077],[a+m*(.414+k*.046),y+.275-k*.182,z1+.091*k,.002]],col,{axis:'y',wind:.894,shade:k%2?'#95bb54':'#183932',bow:.44,n:8})
   }
  }
 }
 for(let j=0;j<3;j++)arc(b,1.49+.138*j,0,.085+.029*j,5.794,j===1?ivory:'#406125',.147,{depth:.636},j*2.066)
}
export function sigil(k){
 const b=new Quill(166+k,true)
 if(k===DRAGON)wyrm(b)
 if(k===GROVE)grove(b)
 return b.build()
}
