import {Quill,curve} from '../quill.js'
import {PI,TAU} from '../../util.js'
import {mix,clamp} from '../../data.js'
import {DRAG,SEA,JEWEL,INK,VEIN,TIDE,WING,FLAKE,RAIN,deep,ink,lake,blue,turquoise,night,silk,wash,frost,cream,aqua,ochre,gold,leaf,chalk} from './brush.js'

const {cos,sin,pow,min,abs}=Math
export const waterwheel={
 halfWidth:.951,
 front:.461,
 rear:.491,
 build:whirlpool
}
// No axle or hub. The pressure point is a narrow bead of water. The
// outer edge of the stroke touches the surface at one true rolling
// radius, while the scalloped inner lip changes width around that edge.
function whirlpool(lod,side,R,front){
 const b=new Quill(0,lod),L=lod
 const k=front?.911:1.023
 const zero=front?.65:2.036
 const from=(a,r,h)=>[side*k*h,R*cos(a)*r,R*sin(a)*r]
 const A=front?1:-1
 function trace(a,t,res,width,paint,type,shade=paint,q=0){
  const base=L?26:47
  b.add(Math.max(8,Math.ceil(base*abs(t)/PI)),L?3:6,(u,v)=>{
   const p=a+t*u
   const [rad,height]=res(u,p)
   const alpha=TAU*v
   const d=typeof width==='function'?width(u,p):width
   return from(p,rad+d*cos(alpha),height+d*R*sin(alpha))
  },paint,{mode:type,shade,life:7,phase:q})
 }
 // In section the rim has a fine inner return and two different
 // menisci. Its width breathes, instead of describing a tyre sidewall.
 const profile=[[0,.0021],[.062,.077],[.084,.168],[.11,.362],[.098,.584],[.07,.829],[.026,1],[-.034,.832],[-.107,.641],[-.138,.439],[-.107,.187],[-.062,.064],[0,.0021]]
 const pressure=a=>.183+.078*sin(2*a+.723)+.05*cos(3*a-.218)+.017*sin(6*a)
 // A slim unbroken line bears the load. The broader strokes taper
 // separately, leaving real daylight between successive pressure marks.
 trace(.117,TAU,()=>[.9934,0],.0066,blue,INK,chalk)
 const ringStop=b.vertex.length/3
 for(let j=0;j<3;j++){
  const start=zero+TAU*j/3+.033*j
  const length=[1.911,2.151,1.732][j]
  b.add(L?21:39,profile.length-1,(u,v,i,n)=>{
   let angle=length*u,a=start+A*angle
   let [dx,ch]=profile[n]
   let theta=(a-zero)*A
   let taper=pow(sin(PI*u),.631)*(.812+.181*sin(4*theta))
   let z=ch*pressure(theta)*taper
   let turn=.057*sin(2*angle+.43*j)+.038*sin(9.41*angle)
   let rad=1.-z-.012*(1-taper)
   let y=.553*sin(theta*3)+.517*sin(4*theta)
   return from(a+ch*turn,rad,dx*R*(.29+.82*taper)+.034*y*ch)
  },j===0?cream:ink,{grade:-1,mode:RAIN,shade:j===2?wash:aqua,life:7})
  trace(start+.101*A,A*(length+.072),(u,p)=>[.958-.017*sin(7.14*p),-.064*(.63+.371*sin(7.*u))],u=>.021*pow(sin(PI*u),.74)+.001,chalk,INK,blue)
  trace(start-.27*A,A*length,(u,p)=>[.97-.011*cos(3*p),.024+.031*sin(TAU*u)],u=>.016*sin(PI*u)+.003,blue,TIDE,leaf)
  if(!L)for(let m=0;m<6;m++){
   const t=start-(.346-.061*m)*A,r=.823+.12*b.r(),x=(b.r()-.51)*.124,d=.019-m*.00231
   b.oval(from(t,r,x),[d*.613,d,d*.861],m%3===0?leaf:frost,{mode:JEWEL,life:7,n:7,m:4})
  }
 }
 for(let j=0;j<2;j++){
  const phase=zero+A*PI*j
  // The two crests are unequal. The smaller one breaks into pinpricks
  // of spray. Edges on the reverse are independent of the face strokes.
  const wide=j===0?.936:.796
  const led=j===0?1:0
  const section=(u,v)=>{
   const t=phase+A*(3.163*u-.384)
   const pressure=sin(PI*u)
   const y=.017+.062*pressure+.018*sin(5.31*u+.21*j)
   const outer=.971-.071*sin(2.181*u)+.03*sin(7.12*u)
   const inner=outer-(.241+.086*led)*pow(pressure,.71)*(.912+.187*sin(9.131*u))
   const a=t+.39*v*sin(u*PI+.241)
   return from(a,mix(outer,inner,v),y+.039*sin(v*PI)*pressure-.012*v)
  }
  b.add(L?27:57,L?4:8,section,j?blue:lake,{mode:TIDE,shade:j?frost:turquoise,life:7})
  for(let z=0;z<(L?1:3);z++){
   const margin=z===0?.066:z===1?.897:.221
   const len=z===0?.97:z===1?.89:.716,base=z===2?.176:.003
   b.add(L?24:44,2,(u,v)=>{
    let s=base+(len-base)*u
    let m=sin(u*PI)**.657
    let p=section(s,margin+.023*sin(17.106*u)+(v-.5)*(z===0?.141:.081)*m)
    p[0]+=side*.0043
    return p
   },z===1?leaf:chalk,{mode:VEIN,shade:z===0?frost:z===1?gold:aqua,life:7})
  }
  const curl=curve([
   [.271,.896,.044,.011],[.986,.824,.086,.046],
   [1.682,.711,.089,.093],[2.162,.671,.082,.114],[2.623,.61,.068,.117],
   [2.871,.484,.059,.082],[2.893,.331,.057,.059],[2.56,.224,.053,.054],
   [2.077,.253,.042,.038],[1.991,.378,.049,.029],[2.203,.45,.057,.018],
   [2.394,.414,.063,.002]
  ])
  function crest(u,v){
   const [turn,r,h,w]=curl(u)
   const t=phase+A*(turn+(v-.5)*.084*cos(5.36*u)+.05*j*sin(u*PI))
   const f=sin(v*PI)
   let q=1-mix(1-r,.768*(1-r),j)
   return from(t,q+w*(v*2-1)*wide,h+.131*f*w)
  }
  b.add(L?45:86,L?4:8,crest,chalk,{mode:SEA,grade:-1,shade:wash,life:7})
  b.add(L?42:82,L?3:6,(u,v)=>{
   let p=crest(u,v),w=sin(v*PI)*sin(u*PI)
   p[0]-=side*w*.096
   return p
  },ink,{grade:-1,mode:SEA,shade:j?blue:frost,life:7})
  for(let y=0;y<(L?1:3);y++)b.add(L?36:68,2,(u,v)=>{
   let m=sin(u*PI)
   let t=[.19,.453,.927][y]+.094*m*cos(u*13.2)
   let p=crest(u*(y===1?.741:1),t+(v-.5)*m*[.14,.041,.109][y])
   p[0]+=side*.0037
   return p
  },y===2?leaf:ink,{shade:y===2?gold:blue,mode:VEIN,life:7})
  trace(phase+A*.423,2.842*A,(u,p)=>[.944+.036*sin(u*PI*2),.071+.017*cos(u*13.)],u=>.0171*sin(PI*u)**.773+.0001,leaf,VEIN,gold)
  // Foam between the two ends of the wave. Each drop has its own
  // profile so the low sun can strike it through the hollow wheel.
  const pearls=[[1.852,.477,.09,.018],[1.766,.358,.08,.008],[1.658,.413,.077,.006],[2.397,.353,.059,.014],[2.321,.385,.049,.005],[3.114,.618,.066,.01],[3.178,.53,.067,.005]]
  for(let i=0;i<(L?2:pearls.length);i++){
   let [a,r,h,sz]=pearls[i]
   const c=from(phase+A*a,mix(r,.232+.768*r,j),h)
   b.oval(c,[sz*.81,sz,sz],i%3===0?leaf:chalk,{mode:JEWEL,n:L?6:10,m:L?4:7,life:7})
  }
  for(let n=0;n<(L?1:4);n++){
   let t=phase+A*(2.36+.086*n)
   trace(t,A*(1.87-.163*n),(u,p)=>[.917-.128*n/4-.049*sin(2*PI*u)+.011*cos(6.13*u),-.066-.019*sin(TAU*u)],u=>(.019-.002*n)*sin(PI*u)**.61+.0001,n===0?frost:blue,DRAG,n%2?lake:chalk)
  }
 }
 // The transparent current can turn within the contact bead. The
 // wheel transform itself remains locked to the travelled distance.
 for(let i=0;i<b.soul.length;i+=3){
  b.soul[i]=7
  b.soul[i+1]=front?1:0
  b.soul[i+2]=i<ringStop*3?0:1
 }
 return b.build()
}
