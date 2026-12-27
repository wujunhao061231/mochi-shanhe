import * as T from 'three'

// A sun texel is 68–104 mm wide. Trace the same brush patches at a
// coarser spacing in the depth pass. Keep the open spaces between
// strokes, the holes cut in the paper and the endpoints of every stroke.
export function silhouette(geo,lightweight=false){
 const src=geo.attributes.position.array,tri=geo.index.array
 const pts=[],out=[]
 function sample(i){
  let j=i*3
  pts.push(src[j],src[j+1],src[j+2])
 }
 for(const [base,n,m,end] of geo.userData.patches){
  if(!n){
   const remap=new Map()
   for(let i=m;i<m+end;i++){
    const v=tri[i]
    if(!remap.has(v)){
     remap.set(v,pts.length/3)
     sample(v)
    }
    out.push(remap.get(v))
   }
   continue
  }
  const U=Math.min(n,Math.max(4,Math.round(n*(lightweight?.486:.26))))
  const V=Math.min(m,Math.max(m<4?1:3,Math.round(m*(lightweight?.43:.30))))
  for(let i=0;i<=U;i++){
   const row=base+Math.round(i*n/U)*(m+1)
   for(let j=0;j<=V;j++){
    const k=pts.length/3
    sample(row+Math.round(j*m/V))
    if(i<U&&j<V)out.push(k,k+V+1,k+1,k+1,k+V+1,k+V+2)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setIndex(out)
 g.boundingSphere=geo.boundingSphere.clone()
 return g
}
export function castInk(auto,sun,rival){
 const {pen,wheels}=auto.userData
 const batch=new Map()
 const prints=auto.userData.prints=[]
 for(const part of [pen,...wheels]){
  const original=part.geometry
  if(!batch.has(original))batch.set(original,silhouette(original,rival))
  // The depth layer uses its own override material. Parenting the mesh
  // here follows suspension, pitch, roll and the steering of each wheel.
  const art=new T.Mesh(batch.get(original),part.material)
  prints.push(art)
  art.layers.disable(0)
  sun.cast(art)
  part.add(art)
 }
}
