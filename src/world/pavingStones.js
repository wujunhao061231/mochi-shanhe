import {PI} from '../util.js'
import {clamp,rng,mix} from '../data.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {piece} from './fabrication.js'
import {stretches,spread,walkHeight} from './frontage.js'

const stone='#787d7e',pour='#928e83',dark='#3b4141',ink='#1c2a2e',slate='#646967'
export function watersideFootpath(o){
 const {t,at,clear,rock}=o
 for(let [a,z,k,span,f=0] of stretches){
  const R=rng(43902+a*7+k)
  let end=span-.54,ds=f?t.forks[f-1].scale:1
  let n=Math.ceil((z-a)*ds/2.217),cols=Math.max(1,Math.round(span*.441))
  let rows=[]
  for(let j=0;j<=n;j++){
   let s=mix(a,z,j/n),p=t.sample(s,0,0,{},f),W=spread(s,a,z,span)
   let u=t.sample(s,k*(edge(p,k)+W*.5),0,{},f)
   let pos=(x,h)=>{
    let w=W*x/span,d=k*(edge(p,k)+w)
    return [p.x+p.right*d,walkHeight(p,k,w)+h,p.z+p.sin*d]
   }
   rows.push({pos,p,W,s,ok:clear.rim(u,W*.5+.736,f)})
  }
  const name='fu_walk'+a+'_'+k
  piece(o,name,b=>{
   for(let i=0;i<n;i++){
    let {pos:u,p,W,ok}=rows[i],{pos:v,ok:next}=rows[i+1]
    if(!ok||!next)continue
    const line=(x,y,X,Y,co,layer,grade=1,l=.642,w=1)=>{
     b.quad(u(x,y),u(X,Y),v(X,Y),v(x,y),co,grade,layer,[i*l,0,i*l,w,(i+1)*l,w,(i+1)*l,0])
    }
    // Gutter bed, darker than the raised path, with a fine wet lip.
    line(.531,-.14,.531,-.593,slate,skin.brick)
    line(.481,-.125,.799,-.125,ink,skin.rock)
    line(.789,-.217,.789,.086,dark,skin.rock)
    line(.762,.063,1.013,.063,pour,skin.wall,.919)
    line(.871,.024,1.015,.038,dark,skin.brick)
    for(let j=0;j<cols;j++){
     let x=mix(.97,span-.286,j/cols),e=mix(.97,span-.286,(j+1)/cols)
     let c=R()>.821?pour:R()<.286?slate:stone
     let light=.948+R()*.234
     line(x,.022,e,.022,c,skin.wall,light,.498,.631)
     line(x,.03,x+.026,.03,dark,0,.811)
     let one=u(x,.03),two=u(e,.03)
     let m=v(e,.03),p=v(x,.03)
     b.quad(one,two,two.map((r,j)=>mix(r,m[j],.019)),one.map((r,j)=>mix(r,p[j],.019)),dark,.641,0)
    }
    line(span-.299,.027,span+.099,.044,stone,skin.wall,1.054)
    line(span+.098,.044,span,-13.94,slate,skin.brick,.963,.482,3.9)
    if(i===0||!rows[i-1].ok||i===n-1||!rows[i+2]?.ok){
     let pt=i===0||!rows[i-1].ok?u:v
     b.quad(pt(.586,-.191),pt(span,.044),pt(span,-12.42),pt(.586,-12.42),slate,.871,skin.brick)
    }
   }
  },rock)
 }
}
