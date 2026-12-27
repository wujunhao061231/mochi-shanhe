import {PI,TAU} from '../util.js'
import {mix,smooth,rng,clamp} from '../data.js'
import {skin} from '../craft.js'
import {beam,carved,jewel,ovalArc} from './toolkit.js'
import {brass,teal,jade,paper,shadow,light,coal,slate,windBell} from './starGate.js'
import {piece} from './fabrication.js'
const {sin,cos,abs,min,max,atan2}=Math
const sides=[-1,1],stone='#a49892',violet='#6a6174',celadon='#77b3aa',moss='#485245'

// The brow of a carved astronomical gate: 28 thin unequally spaced
// dividers separate the lunar mansions into the four quarters of the sky.
function lintel(b){
 const arc=(u,x,y,z)=>[cos(u)*x,6.196+sin(u)*y,z]
 const widths=[12,9,15,5,5,18,11,26,8,12,10,17,16,9,16,12,14,11,16,2,9,33,4,14,7,18,18,17]
 const measure=PI/widths.reduce((a,b)=>a+b)
 let theta=0
 for(let [i,w] of widths.entries()){
  const phi=theta+w*measure,t=(phi+theta)*.5
  const quarter=i%7===0,h=quarter?.272:0
  const q=arc(theta,6.659,8.567,1.58)
  const c=i%2?teal:'#34474b'
  for(let j=0;j<3;j++){
   let x=mix(theta,phi,j/3),y=mix(theta,phi,(j+1)/3)
   b.quad(arc(x,6.781,8.604,1.523),arc(y,6.781,8.604,1.523),arc(y,8.279,10.033,1.523),arc(x,8.279,10.033,1.523),c,.944+.04*j,skin.brick)
   b.quad(arc(x,6.781,8.604,-1.167),arc(y,6.781,8.604,-1.167),arc(y,6.781,8.604,1.524),arc(x,6.781,8.604,1.524),violet,.751,skin.brick)
  }
  beam(b,q,arc(theta,8.364+h,10.062+h,1.585),quarter?.161:.06,quarter?light:brass,.054)
  const r=.081+min(.121,w*.005)
  jewel(b,...arc(t,7.427,9.282,1.694),r,r,r*.713,paper,7,4)
  if(w>12)ovalArc(b,...arc(t,7.427,9.282,1.591),r*2,r*2,brass,.039,0,TAU,16)
  theta=phi
 }
 for(let [x,y,col,r] of [[6.546,8.53,jade,.177],[6.723,8.572,brass,.079],[8.193,9.969,brass,.18],[8.548,10.267,jade,.225],[8.677,10.38,light,.05]]){
  ovalArc(b,0,6.196,1.587,x,y,col,r,0,PI,48)
 }
 for(let k of sides){
  b.clad(skin.brick,k*7.88,-3,-.379,2.716,9.319,4.038,violet)
  for(let j of [0,.41,4.662,5.779]){
   b.clad(skin.lintel,k*7.777,j,0,3.14,.382,4.169,teal)
   b.clad(skin.wood,k*7.779,j+.359,0,3.14,.089,4.226,brass)
  }
  for(let x of [6.96,8.599])b.pole(x*k,1.767,.9,3.876,.212,jade,.177,7)
  for(let h of [1.68,3.9,5.427])jewel(b,k*7.761,h,1.758,.311,.329,.171,paper,6,4)
  b.clad(skin.lintel,k*7.641,2.646,1.926,1.114,.628,.448,teal)
  windBell(b,k*7.641,1.491,2.06,1.18)
 }
 for(let j=-3;j<=3;j++){
  let a=PI*.5+j*.228,x=6.405*cos(a)
  let top=6.297+8.37*sin(a),low=top-(1.54+.97*cos(j*2.997))
  beam(b,[x,top,1.462],[x,low,1.462],.037,brass)
  ovalArc(b,x,low,1.465,.384,.466,brass,.041,0,TAU,14)
  jewel(b,x,low,1.453,.132,.267,.131,light,6,4)
  windBell(b,x,low-1.468,1.467,.991,jade)
 }
}
function stoneCurtain(b){
 // Layered limestone draperies. Several straws share a common collar.
 let R=rng(9179)
 for(let i=0;i<18;i++){
  let theta=PI*(i+.5)/18
  let x=6.34*cos(theta),y=5.964+6.57*sin(theta),z=(R()-.5)*2.11
  let s=.664+R(),h=(.46+R()**2*2.647)*min(1,(y-5)*.269)
  jewel(b,x,y+.652,z,.931*s,1.478,1.662,stone,7,4)
  for(let j=0;j<6;j++){
   let tone=j===2?'#a0b6bb':j%2?slate:'#766979',length=h*(1.28-j*.143)*(.71+R()*.64)
   let q=[x+(.5-R())*.834,y+.996,z+R()*.748]
   let p=[q[0]+.224*R(),max(6.384,y+.74-length),q[2]+.134*R()]
   beam(b,p,q,.022,tone,.251*s,6)
   if(j===1&&h>.83)jewel(b,p[0],p[1]-.105,p[2],.044,.093,.046,'#83e4d2',6,4)
  }
 }
 for(let k of sides){
  for(let j=0;j<9;j++){
   let x=k*(6.84+R()*.78),z=R()*4-2
   let h=3.459*R()+.871
   b.pole(x,z,-1.281,h,.757,stone,.071,7)
   if(j%3===0)b.pole(x,z,h-1.290,.817,.062,celadon,.03,5)
  }
 }
}
export function vaultModels(make,id){
 if(id!==7)return
 make('tianLunar',lintel)
 make('tianCurtain',stoneCurtain)
}

// A continuous eroded outcrop supports the lower road. The upper gallery
// passes over its flank 70–80 m above the water, never through a pillar.
function bedrock(o){
 const {t,terrain}=o,f=t.forks[2]
 const R=rng(32571)
 const S=(s,x,y=0)=>t.sample(s,x,y,{},3)
 for(let section=0;section<6;section++){
  let start=4675+127*section
  piece(o,'gorgeBed'+section,b=>{
   const n=37,layer=['#4f525c',violet,slate,'#786870',stone,moss,'#7b7b73']
   let last
   for(let j=0;j<=n;j++){
    const s=start+j*127/n
    const p=S(s,0)
    let row=[]
    for(let k of sides){
     let step=min(1,smooth(s,4691,4782)*(1-smooth(s,5332,5423)))
     let w=p.width+.613+step*(1.967+2.416*sin(.091*s)+.583*sin(.512*s))
     w=max(p.width+.638,w)
     let pillar=step*max(0,cos(.114*s+k*2.6))
     let rng1=.77+.26*sin(.36*s)+.17*k*cos(.057*s)
     let cliff=1.814+step*6.961+6.811*pillar
     const points=[]
     for(let [a,beta] of [[1.121,1],[.912,.61],[.61,.41],[.68,.267],[.374,.146],[.261,.039],[.131,.009],[0,0]]){
      const offset=k*(w+cliff*a*rng1)
      let q=S(s,offset)
      let top=p.y-.963+p.bank*k*min(w,p.width)+(a?(.164*sin(.312*s)+.056*cos(1.73*s)):-.13)
      const y=mix(top,min(-18,terrain.at(q.x,q.z)-5.617),beta)
      points.push([q.x,y,q.z])
     }
     row.push(...(k<0?points:points.reverse()))
    }
    if(last)for(let j=0;j<row.length-1;j++){
     let i=min(j,row.length-2-j)
     b.quad(last[j],row[j],row[j+1],last[j+1],layer[min(6,i)],.856+R()*.197)
    }
    last=row
   }
  },o.rock)
 }
}
function outer(o,start,end,index){
 let {t,at}=o
 let R=rng(76023+index),S=(s,x,y=0)=>t.sample(s,x,y,{},3)
 const n=Math.ceil((end-start+26)/3.317)
 // A broken crest and skirts hide the structural shell. Retain pockets
 // above the first gallery so the sky remains visible through the flutes.
 for(let k of sides){
  let toe=8.38
  let peaks=[]
  piece(o,'crystalCliff'+index+(k>0?'East':'West'),b=>{
   let previous
   for(let j=0;j<=n;j++){
    let u=j/n,s=mix(start-12.7,end+13.2,u)
    let p=S(s,0)
    let shoulder=sin(PI*u)**.418
    let rock=.184+sin(2.12+s*.137*k)*.312+.211*cos(.323*s)+.19*R()
    let weight=1+.226*sin(1.193*s)+.167*R()
    const rise=2.76+shoulder*(21.847+8.41*rock+6.18*weight)
    const w=3.148+(k<0?9.24:13.61)*weight*(.36+.641*shoulder)
    const foot=toe+1.657*R()
    let row=[]
    for(let [dx,h] of [[0,-24],[0,1],[.076,.187],[.132,.463],[.18,.674],[.316,.838],[.46,.977],[.57,1],[.721,.916],[.89,.554],[1,.469],[1.16,.073],[1.43,-98]]){
     let x=k*(foot+w*dx*(.88+.246*R()))
     let q=S(s,x)
     let y=h<0?(h===-24?p.y+h:-21):p.y+(h===1&&dx===0?-1:rise*h)
     row.push([q.x,y,q.z])
    }
    if(j%5===1&&u>.11&&u<.92)peaks.push(row[7])
    if(previous)for(let j=0;j<row.length-1;j++){
     const tint=j===6||j===7?moss:j%3?slate:stone
     b.quad(previous[j],row[j],row[j+1],previous[j+1],tint,.89+.153*R())
    }
    if(j===0||j===n)for(let i=1;i<row.length-1;i++)b.quad(row[0],row[i],row[i+1],row[0],violet)
    previous=row
   }
  },o.rock)
  for(let [x,y,z] of peaks){
   const scale=.736+.837*R()
   at('tree_wu'+Math.floor(4*R()),{x,y:y-.96,z},R()*TAU,scale)
  }
 }
}
export function moonCave(o){
 const {t,at}=o
 bedrock(o)
 const f=t.forks[2]
 const dot=v=>f.s+v*f.ds
 outer(o,dot(.177),dot(.396),0)
 outer(o,dot(.535),dot(.757),1)
 for(let [u,name,scale,d] of [[.177,'tianLunar',1,1],[.396,'tianLunar',.996,-1],[.535,'tianCurtain',1,1],[.617,'tianCurtain',.988,1],[.688,'tianCurtain',1.012,-1],[.751,'tianCurtain',1.002,-1]]){
  let p=t.sample(dot(u),0,0,{},3)
  at(name,p,-p.heading+(d<0?PI:0),scale,1,1,p.bank*d)
 }
 for(let a of [
  [4779,-22,9,43,3],[4796,19,8,25,4],[4804,32,15,56,1],
  [4834,-21,8,54,2],[4858,25,10,41,0],[4904,44,22,58,3],
  [4932,29,13,31,2],[4978,21,9,31,4],[4984,39,18,57,1],
  [5067,51,26,42,1],[5097,29,12,28,1],[5109,41,20,64,2],
  [5174,22,9,55,4],[5231,-25,10,44,3],[5232,31,14,46,0],
  [5264,-27,12,62,1],[5284,35,17,41,5],[5287,-17,6,29,0]
 ])o.group(...a,3)
}
