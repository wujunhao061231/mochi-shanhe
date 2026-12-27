import * as T from 'three'
import {Builder} from '../architecture.js'

// Small articulated parts share their cast, material and frustum batches
// with the rest of the scenery. Only their individual transforms move.
export function buildPart(o,name,draw,mat=o.wood,reach){
 if(__DEV__&&!mat?.isMaterial)throw Error('Missing scenery material '+name)
 if(o.model[name])return o.model[name]
 const b=new Builder(o.P),uv=[]
 draw(b)
 for(let i=0;i<b.v.length;i+=3)uv.push(.171*b.v[i]+.058*b.v[i+2],.137*b.v[i+2]+.191*b.v[i+1])
 const g=b.build()
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 let part=o.model[name]=o.pack.asset(g,mat)
 if(reach)part.reach=reach
 if(__DEV__)part.tag=name
 return part
}
const v=new T.Object3D()
export function articulate(o,part,origin,yaw=0,size=1){
 part.animated=true
 o.at(part,origin,yaw,size)
 const e=part.data.at(-1)
 const sphere=part.geo.boundingSphere
 return (p=origin,turn=yaw,sz=size,bank=0,pitch=0,local=null)=>{
  v.position.set(p.x,p.y,p.z)
  v.rotation.set(pitch,turn,bank,'YXZ')
  if(Array.isArray(sz))v.scale.set(...sz)
  else v.scale.setScalar(sz)
  v.updateMatrix()
  e.mat.copy(v.matrix)
  if(local)e.mat.premultiply(local)
  e.b.copy(sphere).applyMatrix4(e.mat)
  if(e.box)e.box.copy(part.geo.boundingBox).applyMatrix4(e.mat)
 }
}
export const joints=(a,b,c)=>({x:a,y:b,z:c})
export const coord=p=>[p.x,p.y,p.z]
