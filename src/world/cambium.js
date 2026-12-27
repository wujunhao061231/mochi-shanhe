import * as T from 'three'
import {TAU,PI} from '../util.js'
import {clamp,mix} from '../data.js'
import {chain} from './toolkit.js'
const {sin,cos,min,max,floor}=Math
const ridge=['#3e3427','#594a35','#2d2a1e','#453a27','#645236','#332e27','#373124','#443627','#53422f','#4e4729','#322920']
// One transported frame, so that a tight bend or scar in the bark
// remains continuous through the joint. The thin cambium winds around it.
export function limb(b,nodes,n=7,rate=2,aged=false){
 const g=new T.CatmullRomCurve3(nodes.map(v=>new T.Vector3(v[0],v[1],v[2])))
 let h=rate*(nodes.length-1),rows=[],channels=[]
 let normal=new T.Vector3(.33,-.087,1).normalize()
 for(let j=0;j<=h;j++){
  const t=j/h,u=nodes.length===2?t:t*(nodes.length-1)
  const i=min(nodes.length-2,floor(u)),f=u-i
  const width=mix(nodes[i][3],nodes[i+1][3],f)
  let v=g.getPoint(t),d=g.getTangent(t)
  let right=new T.Vector3().crossVectors(d,normal).normalize()
  normal=new T.Vector3().crossVectors(right,d).normalize()
  let row=[]
  for(let k=0;k<n;k++){
   const a=k*TAU/n+.079*sin(j*.713)+.037*j
   const m=width*(.987+.067*cos(a*3+j*.21)+.058*cos(a*6)+.063*sin(a*8.71+j*.267))
   const point=v.clone().addScaledVector(right,cos(a)*m).addScaledVector(normal,sin(a)*m)
   row.push(point.toArray())
   if(aged&&k%3===0){
    const stem=channels[k]||(channels[k]=[])
    stem.push([...point.toArray(),m*(.031+.029*(1+cos(a+j*.722)))])
   }
  }
  if(j)for(let k=0;k<n;k++){
   let x=(k+1)%n,col=ridge[(k*5+3)%ridge.length]
   b.quad(row[k],row[x],rows[x],rows[k],col,.92+.251*cos(.531*k-.24),45,[0,1,1,1,1,0,0,0])
  }
  rows=row
 }
 if(aged)for(let j=0;j<channels.length;j+=3)chain(b,channels[j],j%2?'#281e1b':'#8f7043',.014,4,45)
}
