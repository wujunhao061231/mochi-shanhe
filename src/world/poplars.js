import {rng,mix} from '../data.js'
import {TAU,PI} from '../util.js'
import {beam,chain} from './toolkit.js'
import {cloudPad} from './needlework.js'
import {spear} from './saplings.js'
const {cos,sin}=Math
// A battered poplar has several leaders. A pale, dry limb remains
// visible against its younger yellow shoots. Both grow from a long
// buried root so that it can be planted on the heel of a moving dune.
export function goldenPoplar(b,large=false){
 const R=rng(large?4892:1611)
 const wood='#55311c',bark='#835133',bleach='#b88a55'
 const C=large?[wood,'#564722','#977129','#d89d31','#f9ca54']:[wood,'#565729','#81913c','#bd9f2d','#f5bd46']
 const sticks=large?[
  [[.009,-.341,0,.106],[.034,.046,0,.064],[.016,.13,.023,.056],[.084,.309,.013,.046],[.073,.446,.061,.041],[.118,.623,.074,.03],[.241,.699,.091,.018],[.294,.83,.067,.011],[.365,.941,.08,.002]],
  [[.021,.109,.024,.058],[-.112,.214,.016,.038],[-.107,.273,-.042,.031],[-.263,.373,-.124,.023],[-.308,.517,-.143,.015],[-.273,.628,-.211,.006],[-.301,.757,-.25,.001]],
  [[.076,.411,.045,.027],[.013,.549,.043,.024],[.041,.63,-.063,.017],[-.063,.756,-.131,.013],[-.079,.829,-.148,.009],[-.03,.993,-.183,.002]]
 ]:[
  [[.01,-.42,.025,.083],[-.053,.11,.017,.053],[-.012,.287,.015,.052],[-.061,.38,.086,.039],[-.031,.521,.073,.027],[.023,.663,.133,.014],[-.006,.856,.09,.006],[.061,.981,.11,.001]],
  [[-.017,.247,.038,.046],[.125,.339,.031,.029],[.161,.441,-.027,.027],[.266,.526,-.077,.021],[.277,.634,-.161,.009],[.396,.696,-.126,.003]],
  [[-.053,.369,.075,.034],[-.127,.434,-.024,.023],[-.17,.43,-.139,.021],[-.261,.537,-.124,.014],[-.295,.696,-.207,.005],[-.358,.794,-.157,.001]]
 ]
 b.farTree=true
 function branch(nodes,col=wood,n=5){
  chain(b,nodes,col,.019,n,45)
 }
 for(let i=0;i<7;i++){
  const a=TAU*i/7
  branch([[.023,.142,.009,.038],[cos(a)*.085,.011,sin(a)*.097,.029],[cos(a)*.154,-.031,sin(a)*.17,.017],[cos(a)*.254,-.096,sin(a)*.263,.008]],i%2?bark:wood)
 }
 for(let [i,path] of sticks.entries()){
  branch(path,wood,7)
  for(let t of [1.056,3.621]){
   branch(path.map(([x,y,z,w],j)=>[x+w*.921*cos(t+.67*sin(j)),y,z+w*.84*sin(t+.67*sin(j)),w*.139]),t<2?bark:bleach,3)
  }
  for(let j=i?2:3;j<path.length;j++){
   let v=path[j],a=i*1.51+j*2.314
   const node=(d,h,w,da)=>[v[0]+cos(a+da)*d,v[1]+h,v[2]+sin(a+da)*d,w]
   let leng=.094+.167*R(),dry=(i===1&&j===3||i===2&&j===4&&!large)
   const s=Math.min(v[3]*.83,.013)
   let A=node(.414*leng,.047,s*.793,.031),H=node(.59*leng,.063,s*.641,-.162)
   let tip=node(.877*leng,.091+R()*.08,s*.321,-.094),P=node(leng,.207,.001,-.18)
   branch([[v[0],v[1],v[2],s],A,H,tip,P],dry?bleach:bark,4)
   if(!dry){
    let rad=.126+R()*.051
    cloudPad(b,R,tip,rad,rad*(.562+.431*R()),a,C,j>4?1:0)
   }
   for(let k of [-1,1]){
    let node1=node(.647*leng,.068+R()*.046,s*.421,k*.487),node2=node(.789*leng,.124+R()*.086,.001,k*.721)
    branch([A,node1,node2],dry?bleach:wood,3)
    if(dry||k===-1&&R()<.536)continue
    let rad=.076+.031*R()
    cloudPad(b,R,node2,rad,rad*.844,a+.754*k,C,j===3?0:1)
    b.detail=true
    for(let f=0;f<12;f++){
     let th=f*2.399+a,sx=node2[0]+cos(th)*rad*.682,sz=node2[2]+sin(th)*rad*.608
     spear(b,sx,node2[1]+R()*.054,sz,th,rad*(.2+R()*.416),rad*R()*.42,.29,C[f%3+2],.914+.219*R(),42)
    }
    b.detail=false
   }
  }
 }
 if(large)for(let i=0;i<b.v.length;i++)b.v[i]*=i%3===1?10.371:8.54
}
export function desertRose(b){
 const R=rng(88274)
 const C=['#59291e','#504225','#80582d','#ad6441','#d99971']
 b.farTree=true
 for(let j=0;j<8;j++){
  let a=j*2.399-.412,n=.24+.183*R(),h=.338+R()*.298
  let k=sin(a),q=cos(a)
  const node=(t,s,dy,r)=>[t*q*n+k*s+dy*.069,dy*h,-s*q+k*t*n,r]
  let head=node(.751,-.041,.811,.007),tip=node(.846,-.073,1,.003)
  chain(b,[node(.057,0,-.447,.023),node(.18,-.022,.354,.014),node(.527,.024,.632,.011),head,tip],C[0],.01,4,45)
  cloudPad(b,R,head,.135,.112,a,C,j%2)
  for(let i=0;i<7;i++){
   let side=Math.sign(i-3.61),s=(i%4)*.053
   let b0=node(.392+R()*.263,.021,.641,.006)
   let b1=node(.711,side*s*.773,.857+.086*R(),.003)
   let b2=node(1.061,side*s*.819,.926+.187*R(),.001)
   b.detail=i%2!==0
   chain(b,[b0,b1,b2],C[1],.003,3,45)
   for(let k of [0,1,2]){
    let d=(k+.761)/3
    let color=k===2?['#d48068','#ed9880','#f4c1a0'][i%3]:C[1+k]
    spear(b,mix(b0[0],b2[0],d),mix(b0[1],b2[1],d),mix(b0[2],b2[2],d),a+.713*side,.102-.017*k,.059+.091*R(),k===2?.083:.19,color,.842+.282*R(),42)
   }
   b.detail=false
  }
 }
}
