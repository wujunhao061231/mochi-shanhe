import {PI,TAU} from '../util.js'
import {rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain} from './toolkit.js'

// Each centreline is a bent old tree. A long lateral, the angular dead
// tips and the spread of the younger crown are independent of each other.
// Positive X is the exposed side over the valley.
const profiles=[
 // open palm
 [[0,-3,0,.91],[0,.26,0,.71],[.375,1.05,-.171,.561],[.481,2.337,-.482,.473],[.24,3.126,-.241,.452],[.639,4.253,-.03,.372],[1.42,5.266,.276,.286],[1.29,6.538,.281,.207],[.86,7.799,.072,.167],[1.53,8.489,-.193,.094],[1.81,8.88,-.212,.026]],
 // root in the rock, reaching low
 [[-.12,-2,.11,.64],[-.06,0,.31,.53],[.181,1.33,0,.403],[.771,2.78,-.07,.314],[1.89,2.989,.071,.295],[3.33,2.651,.23,.262],[4.317,2.58,.045,.211],[5.585,2.811,-.365,.174],[6.766,2.283,-.62,.12],[7.511,2.69,-.508,.07],[8.511,2.61,-.451,.024]],
 // tall narrow windswept trunk
 [[0,-3,0,.56],[0,.05,0,.427],[-.139,1.75,-.227,.378],[.313,3.73,-.2,.293],[1.866,5.14,.144,.267],[1.69,6.88,.492,.217],[2.44,7.48,.531,.185],[3.41,7.525,.237,.152],[4.362,7.99,.099,.132],[5.39,8.14,-.341,.09],[6.25,8.86,-.444,.04]]
]
const colours=['#251b19','#0d241d','#113b30','#13473d','#255342','#436840','#7e843f']
export function pineModels(make,p,id){
 if(id!==5)return
 for(let type=0;type<3;type++)make('tree_venerable'+type,b=>{
  const R=rng(939751+type*313)
  const bark='#2c201c',trunk=profiles[type]
  // A sliver along the lit edge of the bark
  function stroke(a,high=false){
   chain(b,a,bark,.1,high?9:6,skin.wood)
   if(!high)return
   for(let j=0;j<4;j++){
    let t=.19+.736*j
    let line=a.map(([x,y,z,r],i)=>[x+r*.941*Math.cos(t+.162*Math.sin(i)),y,z+r*.941*Math.sin(t+.162*Math.sin(i)),r*(.061+R()*.052)])
    chain(b,line,j===1?'#ad7550':j===2?'#39231a':'#674738',.036,4,skin.wood)
   }
  }
  stroke(trunk,true)
  for(let i=0;i<10;i++){
   let a=i*.628
   let p=(u,y,r,t=a)=>[Math.cos(t)*u,y,Math.sin(t)*u,r]
   stroke([[.05,.966,.023,.231],p(.64,.421,.188),p(1.2,.12,.13),p(1.67,-.047,.092,a+.16),p(2.24,-.143,.044,a+.251),p(2.81,-.661,.011,a+.181)])
  }
  function tuft([x,y,z],r,az){
   const fan=(x,y,z,a,w,h,k,lean)=>{
    let dx=.5*w*Math.cos(a),dz=.5*w*Math.sin(a)
    let q=(s,t)=>[x+dx*s-t*lean*Math.sin(a),y+h*t+.04*r*s,z+dz*s+t*lean*Math.cos(a)]
    b.quad(q(-1,0),q(-1,1),q(1,1),q(1,0),colours[k],.753+.46*R(),21)
   }
   for(let j=0;j<8;j++){
    let a=az+j*2.3953,X=x+.444*r*Math.cos(a),Z=z+.469*r*Math.sin(a),l=j/8
    fan(X,y+r*(.31*l-.15),Z,a+1.763,r*(1.155+R()*1.162),r*(.396+R()*.195),j<2?1:j<4?2:j<7?4:5,r*(.24+R()*.671))
   }
   for(let j=0;j<5;j++){
    let a=az+2.421*j
    let s=j<3?1:-1
    fan(x+r*.36*Math.cos(a),y+r*(.27+j*.048),z+r*.4*Math.sin(a),a,r*(1.22+R()*.85),r*(.13+.245*R()),j===4||R()>.71?6:5,r*s*.91)
   }
  }
  function branch(a,r,turn,old=false){
   stroke(a,old)
   tuft(a.at(-1),r,turn)
   for(let j=2;j<a.length-1;j++){
    let [x,y,z,w]=a[j],h=r*(.424+R()*.389)
    const dir=turn+Math.PI*(j%2)*.77+R()*.563
    let spread=r*(.624+R()*.634)
    let point=(s,l,w,spin=0)=>[x+spread*s*Math.cos(dir+spin),y+l*h,z+spread*s*Math.sin(dir+spin),w]
    let twig=[a[j].slice(0,3).concat(Math.min(.118,w*.7)),point(.371,.241,.059,.093),point(.791,.287,.037,-.11),point(1,1,.009)]
    stroke(twig);tuft(twig.at(-1),r*(.527+R()*.412),dir)
   }
  }
  if(type===0){
   branch([[.246,3.341,-.16,.313],[1.313,3.267,.124,.263],[2.152,3.683,.312,.219],[3.419,3.532,.231,.19],[4.627,3.141,-.024,.152],[6.262,3.336,-.363,.107],[7.359,3.659,-.472,.081],[8.17,4.25,-.329,.063],[9.572,4.177,.067,.046],[10.62,4.413,.18,.021]],1.673,1.37,true)
   branch([[1.42,5.266,.27,.191],[2.561,5.442,-.171,.147],[3.356,5.32,-.373,.104],[4.37,5.926,-.796,.063],[5.517,6.113,-.66,.025]],1.527,1.88)
   branch([[.51,4.35,0,.241],[-.784,5.45,.301,.176],[-1.37,6.157,.341,.117],[-1.29,7.455,.133,.072],[-2.27,7.926,-.363,.03]],1.641,2.51)
  }
  for(let i=type===1?3:4;i<trunk.length-1;i++){
   let [x,y,z,r]=trunk[i]
   const a=type===0?PI*(.561+.313*(i%4)):i*2.41
   const arm=(type===1?1.61:2.29)+R()*1.61,h=type===1?1.188:.713
   const pt=(u,v,sz,t=a)=>[x+u*arm*Math.cos(t),y+v*h,z+u*arm*Math.sin(t),sz]
   const wood=[pt(0,0,Math.min(.174,r)),pt(.354,.211,.137),pt(.529,-.15,.078,a-.113),pt(.719,.023,.045,a-.16),pt(.941,.17,.027),pt(1,.823,.011,a+.077)]
   if(i===4&&type!==0)stroke(wood)
   else branch(wood,1.239+R()*.465,a+1.76)
  }
  tuft(trunk.at(-1),2.16,.25)
  tuft(trunk.at(-2),1.85,1.688)
 })
}
