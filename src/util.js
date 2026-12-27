import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
export const PI=Math.PI,TAU=PI*2
export const V=(...v)=>new T.Vector3(...v)
export const color=c=>new T.Color(c)
export const basic=(c,opts)=>new T.MeshBasicMaterial({color:c,...opts})
export const imgs={}
// A data URI for a whole ink atlas can exceed the stylesheet's maximum
// custom property length. A document-local URL is short and reusable
// across garage pages, the loading scroll, and the in-game canvases.
// Its lifetime is the lifetime of the offline page.
const sheets=new Map()
export function sheetURL(key){
 if(sheets.has(key))return sheets.get(key)
 const data=ASSET[key]
 if(!data?.startsWith('data:image/')||!URL.createObjectURL)return data
 const text=data.slice(data.indexOf(',')+1)
 const array=Uint8Array.fromBase64?Uint8Array.fromBase64(text):Uint8Array.from(atob(text),v=>v.charCodeAt(0))
 const link=URL.createObjectURL(new Blob([array],{type:data.slice(5,data.indexOf(';'))}))
 sheets.set(key,link)
 return link
}
export async function loadAssets(){
 await Promise.all(Object.entries(ASSET).filter(([k,src])=>src.startsWith('data:image/')&&!/^(?:contour|viewpoint|scene\d|tourEdge|folio\d+$|catalog$)/.test(k)).map(async ([k,src])=>{
  const image=new Image();image.src=/^sky\d+$/.test(k)?sheetURL(k):sheets.get(k)||src
  await image.decode();imgs[k]=image
 }))
}
export function canvas(w,h=w){
 const el=document.createElement('canvas');el.width=w;el.height=h
 return el.getContext('2d')
}
export function texture(canvas,repeat=false,anisotropy=4){
 let tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=anisotropy
 if(repeat)tex.wrapS=tex.wrapT=T.RepeatWrapping
 return tex
}
export function mesh(group,g,m,x=0,y=0,z=0){
 let obj=new T.Mesh(g,m);obj.position.set(x,y,z);group.add(obj);return obj
}
export function geom(vertices,indices,uv,colors){
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 if(indices)g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
export function surface(group,m,nu,nv,point,flip=false,tex=null){
 let vs=[],ix=[],uv=[]
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
  let u=i/nu,v=j/nv,p=point(u,v)
  vs.push(...p)
  uv.push(...(tex?tex(u,v,p):[u,v]))
  let k=j*(nu+1)+i
  if(i<nu&&j<nv){let a=k,b=k+1,c=k+nu+1,d=c+1
   if(flip)ix.push(a,c,b,b,c,d)
   else ix.push(a,b,c,b,d,c)
  }
 }
 return mesh(group,geom(vs,ix,uv),m)
}
export function tube(group,m,pts,r=.006,n=0,sides=6,loop=false){
 const curve=new T.CatmullRomCurve3(pts.map(p=>V(...p)),loop)
 return mesh(group,new T.TubeGeometry(curve,n||Math.max(2,pts.length*2),r,sides,loop),m)
}
export function box(group,m,w,h,d,x=0,y=0,z=0){
 return mesh(group,new T.BoxGeometry(w,h,d),m,x,y,z)
}
export function ball(group,m,x,y,z,w,h=w,d=w,segs=12){
 let b=mesh(group,new T.SphereGeometry(1,segs,Math.max(6,segs*.6|0)),m,x,y,z)
 b.scale.set(w,h,d);return b
}
export function mergeByMaterial(group,free=true){
 group.updateWorldMatrix(true,true)
 let inv=group.matrixWorld.clone().invert(),mm=new Map()
 group.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return
  let list=mm.get(o.material)||[]
  let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld))
  if(!g.hasAttribute('uv'))g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
  list.push(g);mm.set(o.material,list)
  if(free)o.geometry.dispose()
 })
 group.clear()
 mm.forEach((list,m)=>{
  const g=mergeGeometries(list)
  mesh(group,g,m)
  for(let each of list)each.dispose()
 })
 return group
}
export function disposeGroup(group,materials=true){
 const removed=new Set()
 group.traverse(o=>{
  if(!o.isMesh&&!o.isSprite&&!o.isPoints&&!o.isLine)return
  if(!o.isSprite)o.geometry.dispose()
  if(!materials)return
  for(let m of [o.material].flat()){
   if(!m||removed.has(m)||m.userData.persist)continue
   removed.add(m)
   for(let k of ['map','alphaMap','bumpMap','emissiveMap'])if(m[k]&&!m[k].userData.persist)m[k].dispose()
   m.dispose()
  }
 })
 group.clear()
}
export function blobTexture(dark=true){
 const c=canvas(128),g=c.createRadialGradient(64,64,0,64,64,64),s=dark?'0,4,12,':'255,255,255,'
 for(let [k,a] of [[0,1],[.35,.7],[.65,.32],[.84,.09],[1,0]])g.addColorStop(k,'rgba('+s+a+')')
 c.fillStyle=g;c.fillRect(0,0,128,128)
 return texture(c.canvas,false,1)
}
