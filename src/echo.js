import * as T from 'three'

// Each depth sample is shared among the ghost's panels. A depth-only pass
// avoids a bright mass of overdraw from the bodywork and hidden wheels.
export function echo(auto){
 const shade=new T.ShaderMaterial({
  uniforms:{visibility:{value:1},age:{value:0}},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`
    varying vec3 norm; varying vec3 eye; varying vec3 wp;
    void main(){
      norm=normalize(normalMatrix*normal);
      wp=(modelMatrix*vec4(position,1.)).xyz;
      vec4 p=modelViewMatrix*vec4(position,1.);
      eye=-p.xyz;
      gl_Position=projectionMatrix*p;
    }`,
  fragmentShader:`
    uniform float age; uniform float visibility;
    varying vec3 norm; varying vec3 eye; varying vec3 wp;
    void main(){
     vec3 n=normalize(norm);
     float edge=1.-abs(dot(n,normalize(eye)));
     float line=smoothstep(.87,.999,sin(dot(wp,vec3(-.58,23.,.71))-age*4.));
     vec3 c=mix(vec3(.033,.38,.43),vec3(.37,1.,.927),edge);
     float f=.207+.437*pow(edge,1.87)+.061*line;
     gl_FragColor=vec4(c,visibility*f);
     #include <colorspace_fragment>
    }`
 })
 shade.forceSinglePass=true
 const mask=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false,depthWrite:true})
 let parts=[],old=new Set()
 auto.traverse(o=>{if(o.isMesh)parts.push(o)})
 for(let o of parts){
  const m=o.material
  if(!old.has(m)&&!m.userData.persist){
   if(m.map&&!m.map.userData.persist)m.map.dispose()
   m.dispose();old.add(m)
  }
  o.material=shade
  let proxy=new T.Mesh(o.geometry,mask)
  proxy.renderOrder=822
  o.add(proxy)
 }
 return function update(time,fade){
  shade.uniforms.visibility.value=fade
  shade.uniforms.age.value=time
 }
}
