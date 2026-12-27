import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {smooth,mix,clamp} from '../data.js'

const {cos,sin,sqrt,abs}=Math
// Continuous weave, with narrow gold braid, a coloured selvedge and
// stitched rosettes. Centres and torsion are supplied by the scene.
export function fabric(o){
 const sheets=[],ix=[],threads=[],dye=[]
 let point,mesh,mat
 function cut(n,width,c,h,run,flip=false,tip=1){
  let a=dye.length/3,first=new T.Color(c),last=new T.Color(h||c)
  for(let i=0;i<=n;i++){
   const u=i/n
   for(let j=0;j<=4;j++){
    let p=a+i*5+j
    const w=new T.Color().lerpColors(first,last,.73*u+.163*sin(u*9)*sin(u*3.14))
    w.multiplyScalar(1+.07*sin(PI*j*.5))
    dye.push(w.r,w.g,w.b)
    threads.push(u*run*1.624/width,j*.5-1)
    if(i<n&&j<4)ix.push(p,p+1,p+5,p+1,p+6,p+5)
   }
  }
  const scratch=Array.from({length:n+1},()=>new T.Vector3())
  const sizes=new Float32Array(n+1),angles=new Float32Array(n+1)
  function section(i,p,w,angle=0){
   scratch[i].copy(p)
   sizes[i]=w*width*(tip?Math.pow(clamp((1-i/n)*7.7),.31):1)
   angles[i]=angle
  }
  const lastNormal=new T.Vector3(),back=new T.Vector3(),wide=new T.Vector3(),toward=new T.Vector3(),up=new T.Vector3(...(flip?[0,0,1]:[0,1,0]))
  function flush(){
   for(let i=0;i<=n;i++){
    const p=scratch[i],w=sizes[i]
    toward.subVectors(scratch[Math.min(i+1,n)],scratch[Math.max(i-1,0)]).normalize()
    if(!i){
     wide.crossVectors(toward,up)
     if(wide.lengthSq()<.005)wide.set(toward.y,-toward.x,0)
    }else{
     wide.copy(lastNormal)
     wide.addScaledVector(toward,-toward.dot(wide))
    }
    wide.normalize()
    lastNormal.copy(wide)
    wide.applyAxisAngle(toward,angles[i])
    back.crossVectors(wide,toward)
    let fold=w*(.137+.136*sin(i*.33))
    for(let j=0;j<=4;j++){
     let v=(j-2)*.5
     let x=w*v,off=fold*(1-v*v)
     point.setXYZ(a+i*5+j,p.x+wide.x*x+back.x*off,p.y+wide.y*x+back.y*off,p.z+wide.z*x+back.z*off)
    }
   }
  }
  let strip={section,flush,count:n}
  sheets.push(strip)
  return strip
 }
 function build(){
  const g=new T.BufferGeometry()
  point=new T.BufferAttribute(new Float32Array(dye.length),3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',point)
  g.setAttribute('color',new T.Float32BufferAttribute(dye,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(threads,2))
  g.setIndex(ix)
  mat=basic('#fff',{side:T.DoubleSide,vertexColors:true})
  mat.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 cloth;varying vec3 grainPoint;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    cloth=uv;grainPoint=position;
   `)
   s.fragmentShader='varying vec2 cloth;varying vec3 grainPoint;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 normalS=normalize(cross(dFdx(grainPoint),dFdy(grainPoint)));
    float angle=abs(dot(normalS,vec3(.524,.611,-.594)));
    float v=abs(cloth.y);
    float blur=min(.22,fwidth(cloth.y));
    float hem=1.-smoothstep(.023,.069+blur,abs(v-.907));
    float root=1.-smoothstep(.014,.046+blur,abs(v-.766));
    vec2 point=vec2(fract(cloth.x*.29+.5)-.5,cloth.y*.396);
    float petal=.145+.043*cos(6.*atan(point.y,point.x));
    float gem=1.-smoothstep(.017,.029+.18*blur,abs(length(point)-petal));
    gem=max(gem,1.-smoothstep(.0,.047+.19*blur,length(point)));
    float stroke=.347*gem+.652*hem+.572*root;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.613,.169),stroke);
    diffuseColor.rgb*=.798+.553*angle;
    diffuseColor.rgb+=vec3(.192,.121,.081)*pow(angle,9.)+vec3(.031,.027,.017)*v;
   `)
  }
  mat.customProgramCacheKey=()=>'filigree_satin'
  mesh=new T.Mesh(g,mat);mesh.visible=false;mesh.frustumCulled=false
  o.scene.add(mesh)
 }
 function refresh(visible){
  mesh.visible=visible
  if(!visible)return
  for(let q of sheets)q.flush()
  point.needsUpdate=true
 }
 return {cut,build,refresh}
}
