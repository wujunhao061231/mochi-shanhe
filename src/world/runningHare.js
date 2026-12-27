// 以窟顶白兔的侧影起稿。胸廓、长耳、前后肢分开设骨点，脚底高度取本帧的最低点。
// 造型局部坐标沿 +X 伸展，Y 向上。耳朵与胯侧的卷草用青绿和金线双勾。
import * as T from 'three'
import {PI,TAU} from '../util.js'
import {mix,smooth,clamp} from '../data.js'
import {articulate,buildPart,joints as pt} from './movingPart.js'
import {jewel,relief,carved,chain} from './toolkit.js'
import {mineralMaterial} from './azurite.js'
const {min,max,cos,sin,abs}=Math
const ivory='#fff7d8',flour='#ffffed',ochre='#c68b49',umber='#462025',coal='#1c2027',red='#aa2f22',peach='#f68c66'
const teal='#0f5558',aqua='#3bb3a0',gilt='#ffce58',sun='#fff7aa',blue='#255a66'
const sides=[-1,1],away=pt(0,-3927,0)
const dyes=[[ochre,'#ffb12d'],[teal,'#32c7a7'],[red,'#ff5737']]
function body(b,i){
 const [dark,glaze]=dyes[i]
 // 长轴分段插值，腰侧内收。颌下留出一小段反曲。
 const hull=[
 [-1,.078,.006,.008],[-.94,.069,.171,.165],[-.82,.058,.278,.222],[-.617,.052,.331,.269],[-.376,.061,.322,.26],
 [-.137,.073,.274,.212],[.046,.047,.244,.201],[.259,.01,.265,.215],[.48,-.008,.272,.233],
 [.611,.018,.237,.197],[.706,.117,.173,.159],[.79,.211,.167,.181],[.867,.267,.217,.214],
 [1.005,.291,.248,.226],[1.114,.296,.229,.206],[1.228,.271,.183,.179],[1.324,.249,.131,.134],[1.398,.258,.061,.07],[1.416,.265,.014,.019]]
 const axial=(u,v,d=0)=>{
  const n=u*(hull.length-1),j=min(n|0,hull.length-2),f=n-j
  const sample=h=>{
   const a=hull[max(0,j-1)][h],p=hull[j][h],q=hull[j+1][h],b=hull[min(hull.length-1,j+2)][h]
   return mix(p,q,f*f*(3-2*f))+.5*f*(1-f)*((1-f)*(q-a)-f*(b-p))
  }
  const c=cos(TAU*v)
  return [sample(0),sample(1)+(sample(2)+d)*c,(sample(3)+d)*sin(TAU*v)]
 }
 relief(b,(u,v)=>axial(u,v),36,17,(u,v)=>cos(v*TAU)<-.66?ivory:flour,0,(u,v)=>.989+.124*cos(v*TAU))
 jewel(b,-1.011,.141,0,.184,.141,.132,ivory,11,7)
 jewel(b,-1.081,.21,0,.117,.086,.096,flour)
 jewel(b,1.404,.268,0,.032,.034,.059,red)
 // 贴着颈部压出绦带，两道窄金边在背后交汇。
 for(let j=0;j<3;j++){
  const start=[.512,.557,.571][j]
  relief(b,(u,v)=>axial(start+u*(j?.014:.045),v,.018),3,19,[glaze,dark,gilt][j])
 }
 for(let k of sides){
  jewel(b,1.146,.335,k*.195,.078,.042,.022,umber,10,6)
  jewel(b,1.14,.335,k*.203,.057,.051,.026,coal,11,7)
  jewel(b,1.159,.354,k*.228,.019,.018,.011,flour,7,4)
  carved(b,[[1.247,.403,.151*k,.004],[1.163,.431,.173*k,.014],[1.065,.443,.182*k,.014],[.992,.456,.163*k,.002]],dark,.01,4)
  carved(b,[[1.302,.22,k*.149,.003],[1.357,.215,k*.099,.009],[1.399,.235,k*.051,.002]],umber,.008,4)
  // 三笔胡须。把根藏在面颊内。
  for(let j=0;j<3;j++)chain(b,[[1.304,.267-.028*j,k*.112,.006],[1.348,.281-.034*j,k*.201,.005],[1.37-j*.026,.32-.059*j,k*.304,.001]],ochre,.006,3)
  jewel(b,.685,.061,.208*k,.081,.082,.046,gilt,9,5)
  jewel(b,.685,.061,.244*k,.052,.05,.03,dark)
  jewel(b,.7,.08,.271*k,.017,.017,.015,sun)
  carved(b,[[.617,.015,.221*k,.018],[.644,-.133,.267*k,.013],[.708,-.202,.229*k,.006]],glaze,.018,5)
  jewel(b,.708,-.205,.231*k,.049,.055,.045,gilt)
  const line=(pts,c,w)=>carved(b,pts.map(([u,v,r])=>[...axial(u,v*k,.008),r*w]),c,.012,4,2)
  line([[.593,.076,.17],[.513,.156,1.26],[.383,.133,1],[.297,.186,.873],[.21,.14,.078]],dark,.017)
  line([[.527,.097,.035],[.436,.11,.912],[.386,.093,1.1],[.249,.164,.051]],gilt,.015)
  line([[.428,.27,.023],[.48,.214,.835],[.437,.173,1.187],[.399,.223,.96],[.429,.229,.071]],glaze,.014)
 }
}
function ear(b){
 const face=(u,v,inner)=>{
  const a=.072+u*.884,t=inner?a:u
  const f=sin(t*PI)**.704
  const x=t*.989,w=f*(inner?.071:.126)+.012*(1-t),y=.131*t+.069*sin(t*PI*1.18)
  return [-x,y+cos(TAU*v)*w,sin(TAU*v)*(.045*f+.008)*(inner?1.11:1)]
 }
 relief(b,(u,v)=>face(u,v,false),17,11,(u,v)=>v<.059||v>.956?ochre:flour)
 relief(b,(u,v)=>face(u,v,true),16,11,(u,v)=>cos(TAU*v)<-.13?peach:'#dc5f43')
}
function hip(b){
 jewel(b,.021,-.056,0,.317,.281,.161,ivory,16,9)
 for(let k of sides){
  const curl=[[.265,.126,.006],[.108,.173,.024],[-.117,.113,.027],[-.116,-.041,.024],[.074,-.114,.017],[.102,-.011,.012],[.019,-.008,.003]]
  carved(b,curl.map(([x,y,w])=>[x,y,k*(.178-.51*(x*x+(y+.056)**2)),w]),teal,.018,5)
  carved(b,[[.224,-.054,.135*k,.002],[.165,-.17,.147*k,.023],[-.049,-.188,.158*k,.019],[-.203,-.106,.118*k,.004]],gilt,.014,4)
 }
}
function rear(b){
 carved(b,[[0,0,0,.112],[-.102,-.059,0,.136],[-.224,-.142,0,.089],[-.292,-.273,0,.072],[-.211,-.393,0,.061],[-.016,-.433,0,.052],[.092,-.427,0,.027]],ivory,.09,8,3)
 jewel(b,.052,-.429,0,.112,.055,.064,flour)
}
function leading(b){
 carved(b,[[0,0,0,.14],[.014,-.105,0,.122],[-.026,-.283,0,.096],[.029,-.412,0,.059],[.144,-.537,0,.046],[.264,-.579,0,.06],[.359,-.575,0,.023]],ivory,.093,8,3)
 jewel(b,.329,-.574,0,.09,.052,.055,flour)
}
export function runner(o,index){
 const mat=mineralMaterial(o)
 const move=(name,draw)=>articulate(o,buildPart(o,'frescoHare'+name,draw,mat,127),away)
 const trunk=move('coat'+index,b=>body(b,index))
 const legs=sides.map(k=>({k,head:move('ear',ear),thigh:move('hip',hip),foot:move('rear',rear),arm:move('front',leading)}))
 const frame=new T.Object3D(),point=pt(0,0,0)
 let shown=false
 return pose=>{
  if(!pose&&!shown)return
  shown=!!pose
  const q=pose?.at||away,u=pose?.phase||0,sz=pose?.size||1
  const curl=cos(TAU*u),lift=sin(TAU*u)
  const angle=(pose?.pitch||0)+.201*lift
  // 腕和脚尖各取两处最低点，贴地时也保留少量纸边。
  let bottom=.431
  const measure=(x,y)=>{bottom=max(bottom,.064-x*sin(angle)-y*cos(angle))}
  for(const a of legs){
   const z=u+.043*a.k,stroke=cos(TAU*z),kick=sin(TAU*z)
   a.r=-.729-.91*stroke+.126*kick
   a.f=.036+.796*stroke-.312*kick
   a.a=-.341+.382*kick
   a.x=-.588-.136*stroke
   a.y=-.031+.084*stroke
   a.sx=a.x+.193*cos(a.a)+.168*sin(a.a)
   a.sy=a.y+.193*sin(a.a)-.168*cos(a.a)
   const low=(x,y,r,s,t)=>measure(x+r*cos(t)-s*sin(t),y+r*sin(t)+s*cos(t))
   low(.444,-.104,.332,-.594,a.f)
   low(.444,-.104,.038,-.411,a.f)
   low(a.sx,a.sy,.066,-.438,a.r)
   low(a.sx,a.sy,-.311,-.316,a.r)
  }
  frame.position.set(q.x,q.y+bottom*sz,q.z)
  frame.rotation.set(.046*lift,pose?.yaw||0,angle,'YXZ')
  frame.scale.setScalar(sz);frame.updateMatrix()
  const m=frame.matrix
  if(shown)pose.knot.set(.623,.141,-pose.side*.171).applyMatrix4(m)
  trunk(point,0,1,0,0,m)
  for(const a of legs){
   const k=a.k
   a.head(pt(.929,.462,.079*k),.169*k,1,-.436-.217*lift+.143*k-.077*curl,.064*k,m)
   a.thigh(pt(a.x,a.y,.18*k),0,1,a.a,0,m)
   a.foot(pt(a.sx,a.sy,.199*k),0,1,a.r,0,m)
   a.arm(pt(.444,-.104,.112*k),0,1,a.f,0,m)
  }
 }
}
