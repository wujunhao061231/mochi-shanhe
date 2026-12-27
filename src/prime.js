import * as T from 'three'

// On some Metal drivers the first real draw finalises a pipeline after
// compileAsync has returned. Exercise one primitive for each vertex layout
// and material, including smoke and the normally invisible spell sheets.
// Use the two actual framebuffer formats. The title painting still covers
// the window and a complete clean scene is drawn before the countdown.
export function firstStrokes(renderer,scene,camera,reflection){
 const batch=new T.Scene()
 batch.matrixWorldAutoUpdate=false
 batch.fog=scene.fog
 batch.environment=scene.environment
 const choices=new Map()
 scene.traverse(o=>{
  const m=o.material,g=o.geometry
  if(!m||!g||!o.layers.test(camera.layers)||!g.attributes.position?.count)return
  if(o.isInstancedMesh&&!o.instanceMatrix?.count)return
  if(g.index&&!g.index.count)return
  if(Array.isArray(m)||o.isSprite)return
  const a=g.attributes
  const sig=m.id+' '+o.type+' '+(+!!o.isInstancedMesh)+' '+(+!!o.instanceColor)+' '+Object.keys(a).join(',')
  const other=choices.get(sig)
  if(!other||other.geometry.attributes.position.count>a.position.count)choices.set(sig,o)
 })
 const objects=[],geometries=new Map()
 const box=renderer.getScissor(new T.Vector4()),clear=renderer.autoClear
 const saved=renderer.getRenderTarget(),clip=renderer.getScissorTest()
 try{
  for(const o of choices.values()){
   const g=o.geometry
   if(!geometries.has(g)){
    geometries.set(g,[g.drawRange.start,g.drawRange.count,g.instanceCount])
    g.setDrawRange(0,o.isPoints?1:o.isLine?2:3)
    if(g.isInstancedBufferGeometry)g.instanceCount=1
   }
   objects.push([o,o.visible,o.frustumCulled,o.children,o.count])
   // Borrow the draw object itself. Parentage, uniforms, bindings and
   // instance lists are unchanged when it is handed back to the stage.
   o.visible=true;o.frustumCulled=false;o.children=[]
   if(o.isInstancedMesh)o.count=1
   batch.children.push(o)
  }
  renderer.autoClear=false
  for(const target of [reflection,null]){
   renderer.setRenderTarget(target)
   renderer.setScissor(0,0,2,2)
   renderer.setScissorTest(true)
   renderer.render(batch,camera)
  }
 }finally{
  for(const [o,v,c,children,count] of objects){
   o.visible=v;o.frustumCulled=c;o.children=children
   if(o.isInstancedMesh)o.count=count
  }
  for(const [g,[start,count,instances]] of geometries){
   g.setDrawRange(start,count)
   if(g.isInstancedBufferGeometry)g.instanceCount=instances
  }
  batch.children.length=0
  renderer.setRenderTarget(saved);renderer.autoClear=clear
  renderer.setScissor(box);renderer.setScissorTest(clip)
 }
}
