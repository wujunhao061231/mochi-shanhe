import * as T from 'three'
import {clamp,mix,rng,smooth,mod} from '../data.js'
import {headAt,contour,falls} from '../plough.js'
import {profile,position} from './knifeEdge.js'
import {TAU} from '../util.js'
const {sin,cos,abs,min}=Math

// Build a narrow, contoured chute from each snow cell back to a high
// shelf. Lookup tables keep the cost independent of the slope mesh.
function chute(t,g){
 const table=[]
 for(let i=-g.r+1;i<g.r;i++){
  const p=profile(t,g,g.s+i),w=p.w
  const row=contour(g,g.s+i)
  const xyz=new Float32Array(3*38)
  for(let j=0;j<38;j++){
   const d=j*1.596
   const v=position(p,d)
   xyz.set(v,3*j)
  }
  table.push({...row,xyz,dir:w.sin,side:w.right,x:w.x,y:w.y,z:w.z,bank:w.bank})
 }
 return table
}
function hub(scene,mat,count){
 const quad=new T.PlaneGeometry(2,2)
 const g=new T.InstancedBufferGeometry()
 g.index=quad.index
 g.setAttribute('position',quad.getAttribute('position'))
 g.setAttribute('uv',quad.getAttribute('uv'))
 const data=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
 const style=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage)
 g.setAttribute('billow',data);g.setAttribute('swirl',style)
 const mesh=new T.Mesh(g,mat)
 mesh.frustumCulled=false;mesh.renderOrder=3;mesh.visible=false;mesh.userData.noReflection=true
 scene.add(mesh)
 let index=0
 return {
  begin(){index=0},
  add(x,y,z,r,ink,opacity,rotation,key){
   if(index>=count)return
   data.setXYZW(index,x,y,z,r)
   style.setXYZW(index,ink,opacity,rotation,key)
   index++
  },
  end(){
   mesh.visible=!!index
   if(!index)return
   g.instanceCount=index
   data.needsUpdate=style.needsUpdate=true
  }
 }
}
function whiteout(paper){
 return new T.ShaderMaterial({
  transparent:true,depthTest:true,depthWrite:false,uniforms:{ink:{value:paper}},
  vertexShader:`
   attribute vec4 billow,swirl;
   varying vec2 p;
   varying vec3 shade;
   varying float face,opacity;
   void main(){
    vec4 v=viewMatrix*vec4(billow.xyz,1.);
    float d=-v.z;
    float R=billow.w,c=cos(swirl.z),s=sin(swirl.z);
    mat2 M=mat2(c,s,-s,c);
    vec2 q=M*position.xy;
    v.xy+=q*vec2(1.,.934)*R;
    p=position.xy;
    face=q.y;
    float f=clamp(.86*swirl.x,.0,1.);
    shade=vec3(sin(swirl.w*213.61),cos(swirl.w*16.77),f);
    float fog=1.-smoothstep(106.,371.,d);
    float lift=smoothstep(2.+R,9.+1.5*R,d);
    float ahead=1.-.927*(1.-smoothstep(2.,13.,abs(v.x)))*(1.-smoothstep(18.,63.,d));
    opacity=swirl.y*lift*fog*ahead;
    gl_Position=projectionMatrix*v;
   }
  `,
  fragmentShader:`
   uniform sampler2D ink;
   varying vec2 p;
   varying vec3 shade;
   varying float face,opacity;
   void main(){
    float r=dot(p,p);
    if(r>1.08||opacity<.009)discard;
    float a=texture2D(ink,p*.254+shade.xy).g;
    float b=texture2D(ink,p*.514-shade.xy*.517+.121*a).r;
    float c=texture2D(ink,p*1.318+shade.xy*.133+.093*b).r;
    float fleck=.41*a+.39*b+.22*c;
    float d=.52+.87*fleck-r;
    float alpha=smoothstep(.02,1.29,d)*(1.-smoothstep(.49,1.07,r))*(.61+.69*fleck);
    float u=.047+.661*fleck+.301*face+.416*shade.z-.168*r;
    vec3 body=mix(vec3(.096,.16,.254),vec3(.741,.881,1.06),clamp(u,0.,1.));
    gl_FragColor=vec4(body,min(.94,opacity*alpha));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }
  `
 })
}
// Irregular, faceted shards move on short ballistic arcs above the
// powder. They shrink back into the ground at the first re-contact.
function blocks(scene,capacity){
 const form=new T.IcosahedronGeometry(1),v=form.attributes.position
 for(let i=0;i<v.count;i++){
  let d=1+.149*sin(v.getX(i)*47.91+v.getY(i)*19.21+v.getZ(i)*23.76)
  v.setXYZ(i,v.getX(i)*d,v.getY(i)*d*.74,v.getZ(i)*d*1.34)
 }
 form.computeVertexNormals()
 const mat=new T.MeshBasicMaterial({color:'#f1faff'})
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 blockLight;\n'+sh.vertexShader.replace('#include <project_vertex>',`
   float k=dot(normalize(mat3(instanceMatrix)*normal),normalize(vec3(.617,.891,-.32)));
   blockLight=mix(vec3(.241,.429,.616),vec3(1.15,1.194,1.245),.46+.5*k);
   #include <project_vertex>
  `)
  sh.fragmentShader='varying vec3 blockLight;\n'+sh.fragmentShader.replace('#include <map_fragment>','diffuseColor.rgb*=blockLight;')
 }
 mat.customProgramCacheKey=()=>'blue-schist'
 const obj=new T.InstancedMesh(form,mat,capacity)
 obj.userData.noReflection=true
 obj.instanceMatrix.setUsage(T.DynamicDrawUsage);obj.frustumCulled=false;obj.visible=false
 scene.add(obj)
 const v3=new T.Object3D()
 let n=0
 return {
  begin(){n=0},
  add(x,y,z,r,a,c){
   if(n>=capacity||r<.017)return
   v3.position.set(x,y,z)
   v3.rotation.set(a,c,.82*a+.31*c)
   v3.scale.setScalar(r)
   v3.updateMatrix()
   obj.setMatrixAt(n++,v3.matrix)
  },
  end(){obj.visible=!!n;obj.count=n;if(n)obj.instanceMatrix.needsUpdate=true}
 }
}
function grains(t,g){
 const R=rng(g.s*21),rows=chute(t,g),spindrift=[]
 for(let j=0;j<2690;j++){
  let band=R()
  const spark=band<.592,heavy=band>.929
  const i=R()>.456?R():.5+.5*(R()-R())
  const row=rows[Math.floor(i*rows.length)]
  if(row.a<.038)continue
  const size=spark?.044+.294*R()**3:heavy?3.147+2.493*R():.756+2.648*R()**2
  const wait=R()**2*(spark?.614:heavy?.918:.974)-.024+.176*(1+sin(row.s*.246+g.s*.13))+.127*sin(row.s*.514+.17)
  const radius=R(),phi=R()*TAU
  spindrift.push({row,spark,heavy,size,wait,phi,radius,key:71.*R(),scale:R()*.306+.714,
   bounce:1.09+R()*(spark?3.46:2.541),spin:(R()<.5?-1:1)*(.314+R())*(spark?7.47:.697)})
 }
 return spindrift
}
export function powderFall({scene,t,paper}){
 const fog=hub(scene,whiteout(paper),2150),stones=blocks(scene,1912)
 const trains=falls.map(g=>grains(t,g))
 const point=new T.Vector3()
 return (r,eye,prefs)=>{
  fog.begin();stones.begin()
  const pos=mod(r.me.s,t.L)
  for(let i=0;i<falls.length;i++){
   const cap=r.belt?.caps[i]
   if(!cap)continue
   const g=cap.g,age=r.t-cap.at
   if(age<0||age>7.03||pos<g.s-337||pos>g.s+184)continue
   const dir=g.k
   let n=prefs.quality===0?553:prefs.quality===1?1062:1664
   if(!prefs.fx)n=491
   const flakes=trains[i]
   n=min(n,flakes.length)
   for(let j=0;j<n;j++){
    const {row,spark,heavy,wait,radius,phi,spin,bounce,scale,key,size}=flakes[j]
    const now=age-wait
    if(now<=0||spark&&!prefs.fx)continue
    const st=now-row.arrive,life=st/row.span
    const end=spark?.94+.32*radius:heavy?1.71+.397*radius:1.26+.513*radius
    if(life>end)continue
    const fade=smooth(now,0,.291)*(1-smooth(life,end-(spark?.161:.731),end))*smooth(row.a,.031,.227)
    if(fade<.012)continue
    let x,y,z
    const power=smooth(life,-.48,.012)*(1-smooth(life,0,.628))
    const tumble=now*spin+phi
    const step=st<0?0:clamp(st/row.span)
    const skid=scale*(.59+1.47*row.a)
    const drag=clamp(life,0,1)
    const go=sin(tumble*.81+radius)*(2.28+1.719*drag)*row.a
    if(st<0){
     const u=clamp(now/row.arrive)
     const l=1+(55.87-14.1*radius)*(1-u*(.413+.587*u))
     const at=l/1.596,k=Math.floor(at),f=at-k,m=3*k
     const v=row.xyz
     x=mix(v[m],v[m+3],f)
     y=mix(v[m+1],v[m+4],f)
     z=mix(v[m+2],v[m+5],f)
    }else{
     const hx=headAt(row,now)
     const side=dir*(hx+(1.59*radius+1.311*(heavy?1:.37))*step+sin(tumble)*.162)
     x=row.x+row.side*side;y=row.y+row.bank*side+.139;z=row.z+row.dir*side
    }
    x+=go*row.dir;z-=go*row.side
    if(spark){
     const leap=abs(sin(tumble*.319+phi))*bounce*(.38+.544*power)*skid
     const lift=1-smooth(life,.09,1)
     y+=.047+size*.51+leap*lift+.882*power
     const near=smooth(point.set(x,y,z).distanceToSquared(eye),9,68)
     const w=size*fade*near*(.324+.856*lift)
     stones.add(x,y,z,w,tumble,spin*.376*age)
    }else{
     const collapse=1-smooth(life,0,1.471)
     const gap=point.set(x,y,z).distanceToSquared(eye)
     const cluster=.762+.181*cos(.119*row.s+g.k*3.37)+.144*sin(.33*row.s+.51*age)
     const R=size*(.603+.46*power+.263*collapse+.23*smooth(-st,.14,.89))*(.718+.451*row.a)*cluster
     if(gap<(4.62+1.32*R)**2||gap<1126&&R>3.96)continue
     const lift=heavy?1.278:.631
     y+=power*1.386+R*(lift*radius+.214*sin(tumble)+.31)*collapse
     const alpha=fade*scale*(heavy?.591:1.072)*(.341+.523*collapse)*(prefs.quality===0?1.261:1.)
     fog.add(x,y,z,R,(heavy?.411:.281)+.237*sin(7.74*radius)+.156*power,alpha,tumble,key)
    }
   }
  }
  fog.end();stones.end()
 }
}
