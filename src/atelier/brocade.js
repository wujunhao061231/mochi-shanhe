import {PI,TAU} from '../util.js'
import {mix,clamp} from '../data.js'
import {inks} from '../washField.js'
import {curve,WEAVE,DRY,TRACE} from './quill.js'
import {seam,lights,signature,canopy,baseWash} from './bones.js'
import {BROCADE} from './life.js'

function brocade(b,point,across,deep,warp,weft,shake){
 // Each crossing is physically over/under by a thread's thickness.
 for(let k=0;k<2;k++){
  const n=k?across:deep,l=k?deep:across
  for(let i=0;i<n;i++){
   const f=(u,v)=>{
    let a=(i+.5+(v-.5)*.777)/n
    let h=.024*Math.sin(u*PI*l)*Math.cos(i*PI)*(k?1:-1)+.006*Math.sin(v*PI)
    return k?point(a,u,h):point(u,a,h)
   }
   const cols=k?weft:warp
   let o={life:BROCADE,phase:.67,range:shake}
   b.add(l*(b.lod?3:6),b.lod?2:5,f,cols[i%cols.length],{mode:WEAVE,...o})
   if(!b.lod&&i%2===0){
    let pts=Array.from({length:26},(_,j)=>f(j/25,.901))
    b.line(pts,'#eeb974',.005,{n:27,m:4,...o})
   }
  }
 }
}
export function textile(b){
 const [plum,rose,coral,peach,teal]=inks[16],ruby='#b12138',gold='#efbf69',turq='#156669',ivory='#fff2ba'
 baseWash(b,.641,.545,2.032)
 b.ridge([[-2.325,.137,.527,-.106,.115],[-2.122,.446,.691,-.199,.145],[-1.528,.602,.747,-.221,.101],[-.773,.578,.681,-.17,.073],[.439,.581,.632,-.275],[1.287,.618,.734,-.177],[2.097,.412,.652,-.204,-.063],[2.253,.258,.511,-.079]],rose,{mode:WEAVE,shade:ruby})
 canopy(b,[[-1.246,.202,.736,-.076,.146],[-.689,.439,.947,-.22,.149],[.06,.528,1.217,-.645,.146],[.619,.546,1.234,-.592,.048],[1.049,.493,1.051,-.219,-.121],[1.652,.271,.711,-.074,-.13]],{rail:turq,glaze:'#673349',fine:gold,arch:2.773})
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.135,.423,k*2.21],[.38,.632,k*2.099],[.596,.774,k*1.749],[.63,.832,k*1.319],[.621,.65,k*.764]],
    [[.106,.259,k*2.196],[.373,.24,k*2.036],[.544,.263,k*1.623],[.584,.24,k*1.153],[.596,.281,k*.748]],plum,{shade:rose,bulge:.012,mode:WEAVE})
   let arm=[[.304,.298,2.253,.058,-.503],[.726,.571,2.099,.207,-.079],[.801,.884,1.691,.273,.173],[.834,.905,1.289,.229,.321],[.719,.749,.931,.16,.616],[.581,.509,.437,.077,.768],[.382,.515,.144,.017,.857]].map(([x,y,z,w,a])=>[x,y,z*k,w,a*k])
   b.ribbon(arm,k>0?rose:ruby,{mode:WEAVE,shade:coral,bow:-k*.163})
   let sash=[[.197,.243,2.274*k,.013],[.647,.34,2.247*k,.133],[.958,.691,1.999*k,.087],[1.028,.875,1.684*k,.073],[1.067,.912,1.236*k,.077],[.786,.691,.657*k,.026],[.743,.549,.434*k,.006]]
   b.ribbon(sash,k<0?turq:plum,{mode:WEAVE,axis:'y',shade:k<0?teal:rose})
   seam(b,sash.map(([x,y,z,w])=>[x+.012,y+w*.848,z]),gold,.016)
   // The narrow gold shuttle curls over, under, and out of the main band.
   b.ribbon([[.636,.746,2.024*k,.009],[.808,.953,1.449*k,.041],[.658,.919,1.123*k,.045],[.42,.713,.912*k,.072],[.666,.563,.53*k,.094],[.884,.373,.503*k,.067],[.958,.271,.981*k,.012]],peach,{mode:WEAVE,shade:gold,axis:'x'})
  }
  b.ribbon([[.884,.394,-.908,.017],[.838,.242,-.549,.092],[.744,.224,.084,.071],[.821,.286,.672,.138],[.954,.389,.891,.017]],rose,{axis:'y',shade:plum})
  b.line([[.921,.389,-.819],[.915,.191,-.377],[.897,.218,.117],[.851,.246,.462],[.89,.412,.969]],gold,.018)
  brocade(b,(u,v,h)=>{
   let q=v-.5,d=u-.5
   return [.773+.099*Math.sin(PI*u)+h,.527+q*.458+.143*Math.sin(PI*(u+.432))+.44*d*d,1.476*d-.39*q]
  },8,5,[ruby,rose,coral,rose],[turq,peach,ruby,teal,rose],.333)
  b.ribbon([[.518,.716,.364,.009],[.633,.834,.891,.078],[.692,.933,1.386,.161],[.477,1.054,1.793,.107],[.291,1.111,1.669,.083],[.286,.816,1.588,.009]],ruby,{mode:WEAVE,shade:rose,life:BROCADE,range:.68})
  // The rear cloth folds back on itself like the knot of a woven sash.
  let knot=[[.111,.528,2.169,.014,0],[.462,.731,2.202,.123,.7],[.997,.934,2.103,.162,.64],[1.104,1.142,1.854,.111,.88],[.896,1.163,1.717,.124,.11],[.416,.832,2.004,.115,-.92],[.15,.731,2.233,.012,-.73]]
  b.ribbon(knot,teal,{mode:WEAVE,shade:turq,life:BROCADE,phase:1.76,range:.681,axis:'y'})
  seam(b,knot.map(([x,y,z,w])=>[x+.027,y+w*.959,z+.061]),gold,.017,{life:BROCADE,phase:1.76,range:.68})
  b.ribbon([[.087,.631,2.161,.011,.17],[.321,.424,2.122,.172,.14],[.68,.307,2.148,.137,.16],[.929,.533,2.323,.094,-.46],[1.039,.824,2.368,.027,-.177]],rose,{axis:'y',shade:ruby,mode:WEAVE,life:BROCADE,phase:.43,wind:.627})
  b.ribbon([[.107,.691,2.193,.022],[.461,.517,2.092,.145],[.85,.597,2.121,.071],[.982,.753,1.961,.019]],plum,{axis:'y',shade:turq})
 })
 brocade(b,(u,v,h)=>[(u-.5)*(.386+v*.419),.558+v*.227+.064*Math.sin(v*PI)+h,-2.299+.891*v],5,5,[teal,ruby,rose,ruby],[plum,ruby,peach,teal],.274)
 b.oval([0,.697,2.222],[.169,.135,.096],ruby,{mode:WEAVE})
 b.line([[0,.839,2.242],[.1,.71,2.323],[0,.572,2.252],[-.1,.71,2.323],[0,.839,2.242]],gold,.017)
 lights(b,[[.046,.469,-2.34],[.521,.485,-2.251],[.827,.599,-2.11],[1.03,.77,-1.926]],
 [[.076,.54,2.324],[.443,.479,2.277],[.898,.661,2.269],[1.09,.886,2.157]],ivory,'#ff4c46')
 signature(b,.329,2.328,.248)
 return {lamps:[.62,.57,2.277],exhausts:[[-.348,.249,2.17],[.348,.249,2.17]],shift:.035}
}
