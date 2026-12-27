import {inks} from '../washField.js'
import {PI,TAU} from '../util.js'
import {mix} from '../data.js'
import {JADE,WASH,DRY,STOP,LIGHT,TRACE} from './quill.js'
import {baseWash,canopy,lights,signature,seam} from './bones.js'
import {JADEHALF} from './gestures.js'
import {BELL} from './life.js'
// A polished, bevelled annular sector. The small carved grains sit on
// concentric tracks and move together with their piece of jade.
export function annulus(b,at,start,end,ri,ro,c,tint,edge,o={},grains=0){
 const point=(u,v,h=0)=>at(mix(start,end,u),mix(ri,ro,v),h)
 const rim=[[-1,0],[-1,.93],[-.6,1],[.73,1],[1,.88],[1,.055],[.68,0],[-1,0]]
 let n=Math.ceil((end-start)*(b.lod?6:13))
 for(let i=0;i<rim.length-1;i++){
  let [h,d]=rim[i],[h2,d2]=rim[i+1]
  b.add(n,i===4?6:1,(u,v)=>point(u,mix(d,d2,v),.037*mix(h,h2,v)),i>=3&&i<=5?tint:c,{mode:JADE,shade:i===4?c:tint,...o})
 }
 if(end-start<TAU-.006)for(let t of [0,1]){
  // Fill the end faces so that the split ring reads as solid jade.
  b.add(rim.length-1,1,(u,v,i)=>{
   let [h,q]=rim[i]
   return point(t,.5+v*(q-.5),.037*v*h)
  },c,{mode:JADE,shade:tint,...o})
 }
 for(let v of [.088,.853]){
  let curve=Array.from({length:n+1},(_,j)=>point(j/n,v,.042))
  b.line(curve,edge,.0068,{n,m:4,...o})
 }
 if(!b.lod){
  for(let j=0;j<grains;j++){
   const p=point((j+.5)/grains,.503,.049)
   b.oval(p,[.03,.033,.026],edge,{mode:JADE,n:7,m:4,...o})
  }
 }
}
export function jade(b){
 const [ink,dark,jade,pale,gold]=inks[14],celadon='#96dbad',white='#d7f4d7',moss='#487655'
 baseWash(b,.664,.632,2.134)
 b.ridge([[-2.251,.237,.456,-.07,.146],[-2.081,.563,.683,-.224,.157],[-1.39,.663,.741,-.257,.088],[-.027,.72,.681,-.269],[1.382,.66,.762,-.218],[1.959,.579,.702,-.167,-.062],[2.195,.186,.449,-.131]],dark,{shade:jade,mode:JADE})
 canopy(b,[[-1.147,.28,.709,-.094,.152],[-.61,.536,1.047,-.361,.116],[-.116,.629,1.293,-.666,.034],[.432,.623,1.324,-.651,.057],[1.011,.567,1.104,-.419,-.141],[1.488,.307,.72,-.113,-.021]],{glaze:'#4d7972',rail:jade,fine:gold,arch:2.945})
 b.ridge([[-.389,.153,1.186,-.021,.145],[.031,.367,1.324,-.163,.008],[.467,.373,1.361,-.222,.001],[.702,.22,1.287,-.037,.067],[.865,.06,1.207,-.008]],jade,{shade:celadon,mode:JADE})
 b.pair(()=>{
  for(let k of [-1,1]){
   b.leaf([[.071,.472,k*2.086],[.422,.611,k*1.982],[.655,.767,k*1.713],[.718,.79,k*1.313],[.673,.674,k*.912]],
    [[.073,.263,k*2.122],[.308,.216,k*1.953],[.549,.249,k*1.617],[.624,.297,k*1.227],[.616,.376,k*.782]],ink,{shade:dark,bulge:.024})
   let form=(a,r,h)=>[.392+r*Math.sin(a),.659+.334*Math.sin(a)**2+h,k*(1.366+r*1.319*Math.cos(a))]
   annulus(b,form,.036,PI-.197,.358,.718,dark,celadon,pale,{life:BELL,range:.51,phase:.627*k},b.lod?0:9)
   b.ribbon([[.081,.389,2.237*k,.008],[.647,.436,2.172*k,.146],[.897,.681,1.987*k,.133],[1.068,.909,1.627*k,.052],[1.061,.938,1.269*k,.002]],ink,{shade:jade,mode:JADE,axis:'y'})
   seam(b,[[.221,.259,2.209*k],[.667,.223,2.146*k],[.877,.403,2.108*k],[1.049,.639,1.911*k]],gold,.023)
   b.line([[1.037,.503,2.031*k],[1.058,.81,1.805*k],[1.091,.971,1.384*k],[1.002,.852,.95*k],[.844,.436,.727*k]],dark,.074,{mode:JADE})
  }
  b.line([[.716,.564,-1.041],[.851,.286,-.746],[.921,.211,.021],[.825,.303,.716],[.713,.676,1.088]],ink,.089,{mode:JADE})
  b.line([[.574,.775,-1.053],[.74,.678,-.424],[.733,.693,.382],[.632,.831,1.147]],pale,.044,{mode:JADE})
  const side=(a,r,h)=>[.794+h+.037*Math.cos(2*a),.547+r*.823*Math.sin(a),r*1.583*Math.cos(a)]
  annulus(b,side,.132,TAU-.046,.276,.431,dark,jade,gold,{life:BELL,phase:.251},17)
  b.line([[.805,.553,-.219],[.886,.677,.019],[.904,.514,.196],[.888,.389,.096],[.901,.449,-.026]],gold,.015,{life:BELL,phase:.251})
  b.ribbon([[.053,.368,2.193,.007],[.503,.434,2.163,.144],[.893,.399,2.098,.157],[1.091,.826,1.749,.017]],ink,{shade:dark,mode:DRY,axis:'y'})
 })
 // Cut on the diameter so both halves can converge without a hinge.
 for(let s of [-1,1]){
  let move={life:BELL,phase:.53*s}
  const rear=(a,r,h)=>[s*(.015+Math.sin(a)*r),1.322+.949*Math.cos(a)*r,2.028-.246*Math.cos(a)*r+h]
  b.adorn("jade half "+s,()=>{
   const set={life:JADEHALF,phase:s}
   annulus(b,rear,.028,PI-.027,.241,.48,dark,celadon,gold,set,0)
   // Raised, curled grain marks follow the annulus rather than sitting
   // on a decal. Leave a small uninterrupted border inside the bevel.
   if(!b.lod)for(let j=0;j<10;j++){
    let alpha=PI*(j+.5)/10
    let strokes=Array.from({length:17},(_,i)=>{
     let t=i/16,a=t*TAU*1.08-.86,r=.039*(1.-.84*t)
     return [...rear(alpha+Math.cos(a)*r/.365,.352+Math.sin(a)*r,.042),.003+.006*t]
    })
    b.line(strokes,gold,.006,{...set,shade:pale,n:17,m:4})
   }
  })
  const front=(a,r,h)=>[s*(.012+Math.sin(a)*r),.706+.298*Math.cos(a)*r+h,-1.775+Math.cos(a)*r]
  annulus(b,front,.062,PI-.04,.194,.419,jade,pale,gold,{...move,range:.445},9)
 }
 b.adorn("jade pearl",()=>{
  b.oval([0,1.322,2.033],[.118,.118,.112],pale,{mode:JADE,shade:celadon,life:28})
  b.oval([0,1.322,2.13],[.058,.058,.025],gold,{mode:WASH,shade:white,life:28})
  b.add(40,3,(u,v)=>{
   let a=u*TAU,q=.164+.012*v
   return [q*Math.sin(a),1.322+q*Math.cos(a),2.052+.047*Math.sin(a)]
  },jade,{mode:JADE,shade:gold,life:6,phase:1.322,range:-.55})
 })
 lights(b,[[.044,.397,-2.268],[.498,.453,-2.31],[.896,.617,-2.146],[1.004,.849,-1.842]],
 [[.272,.495,2.318],[.629,.469,2.225],[.949,.548,2.11],[1.08,.733,1.973]],white,'#ff4d29')
 signature(b,.317,2.341,.253)
 return {lamps:[.751,.504,2.218],exhausts:[[-.758,.272,2.174],[.758,.272,2.174]],radius:.387}
}
