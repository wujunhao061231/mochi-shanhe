import * as T from 'three'
import {PI,TAU,basic} from '../util.js'
import {rng,mix,smooth,clamp} from '../data.js'

// A periodic turbulence tile drives several independently moving veils.
// The shape is sampled in world space to merge adjacent lobes.
let cloudMap
function fleeces(){
 if(cloudMap)return cloudMap
 const N=256,R=rng(3184)
 let pixels=new Uint8Array(N*N*4).fill(255)
 for(let j=0;j<3;j++){
  let field=new Float32Array(N*N)
  for(let n=4;n<=128;n*=2){
   let a=Float32Array.from({length:n*n},()=>R()-.5)
   const k=(4/n)**.737
   for(let y=0;y<N;y++){
    let v=y*n/N,b=Math.floor(v),z=(b+1)%n
    v=smooth(v-b,0,1)
    for(let x=0;x<N;x++){
     let u=x*n/N,c=Math.floor(u),w=(c+1)%n
     u=smooth(u-c,0,1)
     let value=mix(mix(a[b*n+c],a[b*n+w],u),mix(a[z*n+c],a[z*n+w],u),v)
     field[y*N+x]+=k*value
    }
   }
  }
  for(let i=0;i<field.length;i++)pixels[4*i+j]=255*clamp(.5+.731*field[i])
 }
 const tex=new T.DataTexture(pixels,N,N,T.RGBAFormat,T.UnsignedByteType)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 tex.magFilter=T.LinearFilter
 tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter
 tex.needsUpdate=true
 return cloudMap=tex
}
function froth(clock){
 const m=basic('#fff',{map:fleeces(),transparent:true,depthWrite:false})
 m.onBeforeCompile=s=>{
  s.uniforms.cloudHour=clock
  s.vertexShader='uniform sampler2D map;uniform float cloudHour;varying vec3 skyP;varying vec3 direction;varying vec3 puff;varying float afternoon;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    vec3 o=instanceMatrix[3].xyz;
    float at=cloudHour*.27+dot(o.xz,vec2(.214,.342));
    vec3 q=position;
    vec3 w=(instanceMatrix*vec4(position,1.)).xyz;
    float pattern=sin(dot(w.xz,vec2(.113,.073))+.616*cloudHour);
    float band=cos(dot(w.xz,vec2(.263,-.184))+cloudHour*.352+.33*pattern);
    vec2 mixPos=(w.xz+vec2(-.75,.35)*cloudHour)*.0046;
    vec2 billow=textureLod(map,mixPos,0.).rg;
    q.x+=.14*sin(at);
    q.z+=.088*cos(at);
    q.y+=(billow.x-.4)*.089+.016*pattern+.013*band;
    puff=position;
    transformed=q;
    skyP=(instanceMatrix*vec4(q,1.)).xyz;
    mat3 transform=mat3(instanceMatrix);
    vec3 norms=vec3(dot(transform[0],transform[0]),dot(transform[1],transform[1]),dot(transform[2],transform[2]));
    direction=((skyP-cameraPosition)*transform)/norms;
    afternoon=smoothstep(36.,65.,o.y);
  `)
  s.fragmentShader='uniform float cloudHour; varying vec3 skyP;varying vec3 direction;varying vec3 puff;varying float afternoon;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec3 view=skyP-cameraPosition;
    float depthCloud=length(view);
    vec2 u=(skyP.xz+vec2(.31,-.27)*skyP.y)*.0054;
    vec2 passage=vec2(-.006,.0013)*cloudHour;
    vec3 n=texture2D(map,u+passage).rgb;
    vec3 k=texture2D(map,u*3.6+passage*2.17+n.rg*.14).rgb;
    vec3 grain=texture2D(map,u*15.34+passage*7.15+k.gb*.24).rgb;
    float flow=n.x*.62+.247*k.g+.133*grain.b;
    vec3 ray=normalize(direction);
    float height=dot(ray,puff);
    vec3 centre=puff-height*ray;
    float feathering=length(centre);
    float fade=1.-smoothstep(.383,.978,feathering+.206*(k.b-.54)+.093*(grain.x-.46)+.091*(n.y-.516));
    fade*=1.-smoothstep(.92,.992,feathering);
    float stamp=dot(puff,vec3(.23,.97,.11))*.32+flow+.063*grain.r;
    float edge=smoothstep(.16,.791,stamp);
    float light=clamp(.55*flow+.35*stamp+.27*fade,0.,1.);
    float sunward=smoothstep(.41,.932,light);
    vec3 shadow=mix(vec3(.446,.331,.321),vec3(.366,.363,.441),afternoon);
    vec3 wash=mix(shadow,vec3(1.,.781,.617),smoothstep(.15,.747,light));
    diffuseColor.rgb=mix(wash,vec3(1.1,.987,.786),sunward);
    float shade=.424+.298*flow+.283*edge;
    float feather=fade*smoothstep(-.76,.77,puff.y+.566*flow);
    float c=smoothstep(10.,29.,depthCloud)*(1.-smoothstep(116.,259.,depthCloud));
    float up=smoothstep(.012,.24,-view.y/depthCloud+.108*(flow-.263));
    diffuseColor.a*=shade*feather*c*(.13+.87*up);
  `)
 }
 m.customProgramCacheKey=()=>'flowing-banks'
 return m
}
export function rollingMist({t,pack,at,clock,terrain}){
 if(t.id!==5)return
 const art=pack.asset(new T.SphereGeometry(1,21,15),froth(clock))
 art.reach=258
 const R=rng(864139)
 // Two sea levels. The high track runs through high cloud tops and the
 // gallery farther below passes underneath them at the crossing.
 let paths=[t.rows,...t.forks.map(f=>f.rows)].flatMap(rows=>rows.filter((v,i)=>i%4===0))
 let zones=[
  [1168,1752,0,19,27,0],[1967,2473,2,22,28,0],[3372,4243,0,18,23,0],
  [5148,5676,4,32,28,1],[5948,6834,0,22,24,0],[6892,7148,5,23,23,0],
  [8248,9057,0,18,31,0],[8521,9006,6,16,21,-1]
 ]
 for(let [a,b,lane,depth,stride,side] of zones){
  let scale=lane?t.forks[lane-1].scale:1
  for(let s=a;s<b;s+=stride*(.687+.547*R())/scale){
   const p=t.sample(s,0,0,{},lane)
   const y=p.y-depth+4.813*Math.cos(s*.0167)+R()*4.162
   for(let k of side?[side]:[-1,1]){
    let d=(.36+R())*53
    for(let j=0;j<4;j++){
     let offset=(d+(j===0?51:j===2?-13:j===3?-27:0))*k
     let q=t.sample(s+(R()-.5)*27/scale,offset,0,{},lane)
     let w=j===0?41+R()*38:j===1?28+R()*17:16+R()*14
     let h=w*(.14+R()*.24),z=w*(.441+R()*.347)
     let top=y+h+R()*5.7
     if(j===3)top-=4
     let limit=p.y+Math.min(11,Math.max(-9,Math.abs(offset)*.41-11))
     let crest=Math.min(limit,top,lane===5?16:lane===6&&s>8743?11:150)
     if(crest<terrain.at(q.x,q.z)-7.16)continue
     const rot=-q.heading+R()*1.415
     const diag=Math.max(w,z)
     // A descending lane can be metres below an adjacent shortcut.
     // Choose the upper envelope against every road the lobe can reach.
     for(let guide of paths){
      let dx=guide.x-q.x,dz=guide.z-q.z
      if(crest<guide.y-13||dx*dx+dz*dz>(diag*1.23+21)**2)continue
      const span=Math.sqrt(dx*dx+dz*dz)-guide.width
      let y=guide.y-4.733+Math.max(0,span-diag*.64-8)*.57
      crest=Math.min(crest,y)
     }
     at(art,{x:q.x,y:crest-h,z:q.z},rot,w,h,z)
    }
   }
  }
 }
}
