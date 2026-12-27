import * as T from 'three'
import {TAU,basic,geom,mesh} from '../util.js'
import {rng} from '../data.js'
import {local} from '../portals.js'

// Narrow illuminated planes come from a common crack. Dust centres are
// specified in the same coordinates to keep them inside the column.
export function wellOfLight({scene,clock},windows,tint='#ffd599',strength=.248){
 let R=rng(51635)
 let m=basic(tint,{transparent:true,side:T.DoubleSide,opacity:strength,blending:T.AdditiveBlending,depthWrite:false})
 m.onBeforeCompile=sh=>{
  sh.uniforms.wellTime=clock
  sh.vertexShader='varying vec2 here;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   here=uv;
  `)
  sh.fragmentShader='varying vec2 here;uniform float wellTime;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   float x=here.x,v=here.y;
   float gauze=sin(.813+wellTime*.391+x*18.67)*.103+cos(x*31.159-wellTime*.302)*.063;
   float side=abs(2.*x-1.);
   float lines=(1.-smoothstep(.002,.013,abs(x-.672)))*.094+smoothstep(.0,.047,.047-abs(x-.753))*.171;
   diffuseColor.a*=smoothstep(.08,.19,v)*(.4+.59*v)*(1.-smoothstep(.77,1.,v));
   diffuseColor.a*=(.475+gauze+lines+.053*sin(x*123.63))*(1.-smoothstep(.13,1.,side));
   diffuseColor.a*=smoothstep(1.,6.,1./gl_FragCoord.w)*(1.-smoothstep(67.,124.,1./gl_FragCoord.w));
   #include <opaque_fragment>
  `)
 }
 m.customProgramCacheKey=()=>'warm-shafts'
 const vs=[],seed=[],rays=[],uv=[],ix=[]
 for(const [p,x,z,height,width,depth,lean=2.113,shift=0] of windows){
  const spot=(s,t,v)=>{
   let a=local(p,x+lean*(1-v)+width*s*(1.45-.45*v),v*height-.83,z+shift*(1-v)+t*depth)
   return [a.x,a.y,a.z]
  }
  for(let j=0;j<4;j++){
   let a=(j-1.5)*.298
   const k=rays.length/3
   for(let v=0;v<=1;v++)for(let u=0;u<=1;u++){
    rays.push(...spot(u-.5+a*.23,a+(u-.5)*.28,v))
    uv.push(u,v)
   }
   ix.push(k,k+2,k+1,k+1,k+2,k+3)
  }
  for(let j=0;j<259;j++){
   const pt=spot((R()-.5)*.954,R()-.5,R()*.793+.124)
   const phase=R()*TAU,s=R()**2*.022+.009
   vs.push(...pt);seed.push(phase,s)
  }
 }
 mesh(scene,geom(rays,ix,uv),m).renderOrder=2
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vs,3))
 g.setAttribute('seed',new T.Float32BufferAttribute(seed,2))
 let mat=new T.PointsMaterial({color:tint,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.696,size:.043})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.wellTime=clock
  sh.vertexShader='varying float speck;attribute vec2 seed;uniform float wellTime;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=wellTime*(.33+seed.y*17.)+seed.x*7.;
   transformed+=vec3(sin(phase+seed.x),cos(phase*.894+seed.x),sin(phase*.446))*vec3(.831,.434,.551);
   speck=.37+.51*abs(sin(seed.x*11.+wellTime*.783));
  `).replace('#include <project_vertex>',`
   #include <project_vertex>
   speck*=smoothstep(1.4,6.,-mvPosition.z)*(1.-smoothstep(28.,74.,-mvPosition.z));
  `).replace('gl_PointSize = size;', 'gl_PointSize = seed.y*2.;')
  sh.fragmentShader='varying float speck;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   diffuseColor.a*=speck*(1.-smoothstep(.13,.55,length(gl_PointCoord-.5)));
   #include <opaque_fragment>
  `)
 }
 let obj=new T.Points(g,mat);obj.renderOrder=3;scene.add(obj)
}
