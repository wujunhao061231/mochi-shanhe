import {cloudPad} from './needlework.js'
import {chain,carved,beam} from './toolkit.js'
import {rng} from '../data.js'
import {TAU} from '../util.js'
const {sin,cos,pow}=Math
const cedar=['#3c2d2a','#173431','#28544a','#537959','#8b9851']
const pine=['#402d26','#0d353a','#215657','#467761','#869558']
// 悬崖横松、江岸竖柏。先定枝骨，随后沿枝分出参差的鳞片，
// 主叶团、叶梢、投影共用同一批顶点，远景剔除细枝后仍有轮廓。
export function riverPine(b,sharp,id){
 const R=rng(63912+id*437+(sharp?781:0)),C=sharp?cedar:pine
 const wood=C[0]
 b.farTree=true
 const spine=sharp?
 [[.02,-2.877,-.241,.608],[-.047,-.147,.184,.508],[.267,1.867,.141,.41],[.117,4.413,-.325,.354],[-.35,5.48,-.419,.309],[-.401,7.23,-.22,.272],[-.751,9.941,.463,.216],[-.58,11.48,.278,.128],[-.441,12.796,.211,.101],[-.219,13.762,.164,.066],[-.5,14.824,.177,.015]]:
 [[.23,-2.118,-.426,.768],[.046,-.124,.117,.54],[.542,1.575,-.381,.448],[.651,2.193,-.329,.409],[-.579,3.725,-.43,.377],[-.86,4.637,.148,.316],[-.466,5.569,.371,.246],[-.66,6.471,.284,.184],[-1.752,7.933,.056,.132],[-1.83,8.34,-.393,.094],[-2.511,8.811,-.448,.011]]
 carved(b,spine,wood,.16,8,3,45)
 for(let i=0;i<7;i++){
  let v=i*TAU/7,extent=.919+1.463*R()
  let root=(f,h,r,k)=>[cos(v+k)*extent*f,h,sin(v+k)*extent*f,r]
  chain(b,[root(.157,.691,.334,0),root(.338,.064,.197,.271),root(.819,-.259,.115,.155),root(1.098,-.716,.031,.037)],wood,.121,5,45)
 }
 const count=sharp?18:11,tilt=R()*1.535
 for(let i=0;i<count;i++){
  const f=i/count,j=3+Math.floor(7*f),a=i*2.4074+tilt+R()*.587
  let axis=spine[j]
  const length=sharp?(1.698+R()*.99)*(1-.728*f):(3.079+R()*1.724)*(1-.577*f)
  const height=sharp?.811+1.325*R():.417+.814*R()
  const p=(u,v,h,r)=>[axis[0]+length*(u*cos(a)-v*sin(a)),axis[1]+height*h,axis[2]+length*(u*sin(a)+v*cos(a)),r]
  const nod=sharp?.127:.411*R()-.341
  const A=p(0,0,0,Math.min(axis[3],.152)),B=p(.271,-.091,nod,.109),D=p(.634,.031,.453+nod,.069)
  const E=p(.841,.046,.587+nod,.043),F=p(1,.039,1,.011)
  chain(b,[A,B,D,E,F],wood,.121,5,45)
  const w=(sharp?1.211:1.883)*(.829+.317*R())*(1-.377*f)
  let shade=f>.512?1:0
  cloudPad(b,R,F,w,w*(sharp?.525:.277),a,C,shade,1)
  for(let k of [-1,1]){
   const bend=k*.245+k*R()*.235
   const base=k===1?B:D,u=k===1?.441:.694,v=k===1?.671:.934
   const nim=p(u,bend*.741,.472,.031)
   const tip=p(v,bend,.761+R()*.592,.011)
   chain(b,[[...base.slice(0,3),.052],nim,tip],wood,.062,4,45)
   const r=w*(.482+.266*R())
   cloudPad(b,R,tip,r,r*(sharp?.674:.39),a+k*1.2,C,k===1?0:1)
   if(i%2===0)continue
   b.detail=true
   let head=p(u+.046,bend+.07,.837,.015)
   beam(b,nim,head,.027,wood,.013,3,45)
   cloudPad(b,R,head,r*.482,r*.276,a+k*1.6,C,2)
   b.detail=false
  }
 }
 let tip=spine.at(-1),r=sharp?1.136:1.744
 cloudPad(b,R,tip,r,r*(sharp?.792:.324),tilt,C,1,1)
 for(let j=0;j<6;j++){
  let a=tilt+j*2.39,k=j/6
  const end=[tip[0]+r*.59*cos(a),tip[1]+(sharp?1.24:.63)*k,tip[2]+r*.61*sin(a)]
  beam(b,tip,end,.048,wood,.011,4,45)
  cloudPad(b,R,end,r*(.741-.41*k),r*(sharp?.429:.294),a,C,j%2+1)
 }
}
