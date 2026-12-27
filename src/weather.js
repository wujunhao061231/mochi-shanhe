import {coloursOf} from './journeys/atlas.js'
import * as T from 'three'
import {coverAt} from './shelter.js'
import {rng,clamp,smooth,mod} from './data.js'
import {canvas,texture,TAU,PI,color} from './util.js'

// Particles live in a wrapping 3D volume. The field stays anchored in world
// space as the camera moves through it. Walls and the car occlude the flakes.
const styles=[
 ['blossom',427,.159,1.46,.79,'#ffcaad','#f6eed8'],
 ['ember',912,.076,-1.738,.79,'#ffd285','#fc7e37'],
 ['sand',1576,.062,1.13,.484,'#ffdda5','#ecd2ad'],
 ['snow',3220,.107,1.965,.87,'#dcefff','#fff8e7'],
 ['rain',14610,.0258,23.48,.33,'#ccedff','#e4ede8'],
 ['maple',914,.308,2.56,.912,'#e3370f','#ffb031'],
 ['bamboo',837,.261,2.17,.854,'#a7b343','#586531'],
 ['blossom',1488,.136,.924,.764,'#e5bddc','#fce5f6'],
 ['salt',1120,.078,2.459,.71,'#fff7dc','#acd8c7'],
 ['seed',819,.184,.875,.891,'#ded482','#ecac35'],
 ...coloursOf('weather')
]
export function fallShape(kind){
 let g=canvas(128)
 let soft=kind==='ember'||kind==='snow'||kind==='sand'||kind==='salt'
 let dx=kind==='rain'?17:64
 let kernel=g.createRadialGradient(64,64,0,64,64,63)
 kernel.addColorStop(0,'white');kernel.addColorStop(.368,soft?'#fffffff8':'#ffffffe1')
 kernel.addColorStop(.66,soft?'#ffffff7a':'#ffffff8a');kernel.addColorStop(1,'#ffffff00')
 if(soft||kind==='rain'){
  g.fillStyle=kernel;g.fillRect(0,0,128,128)
  if(kind==='snow'){
   g.strokeStyle='#fff';g.lineWidth=3
   for(let i=0;i<3;i++){
    let x=Math.cos(i*PI/3)*48,y=Math.sin(i*PI/3)*48
    g.beginPath();g.moveTo(64-x,64-y);g.lineTo(64+x,64+y);g.stroke()
   }
  }
 }else{
  g.save();g.translate(64,64)
  g.fillStyle='#fff'
  if(kind==='maple'){
   g.scale(3.436,3.436)
   g.fill(new Path2D('M-1 15L-1 7L-8 8L-7 6L-16 3L-11 1L-12 -2L-9 -1L-8 -8L-3 -4L-3 -8L-1 -11L1 -17L4 -6L8 -11L7 -6L9 -3L12 -6L11 1L15 2L11 4L12 6L4 6L5 8L0 7L0 15Z'))
   g.beginPath();g.strokeStyle='#874534b5';g.lineWidth=.75
   g.moveTo(0,5);g.lineTo(-7,-6);g.moveTo(0,5);g.lineTo(1,-15);g.moveTo(0,5);g.lineTo(8,-7)
   g.moveTo(-12,2);g.lineTo(0,5);g.lineTo(11,2);g.stroke()
  }else if(kind==='bamboo'){
   g.fill(new Path2D('M-62 22Q-29 -11 56 -20Q-7 -17 -49 23ZM-45 22Q-12 -11 56 -18Q21 19 -45 22Z'))
  }else if(kind==='blossom'){
   g.fill(new Path2D('M-24 46C-19 3 -60 -41 3 -52L12 -40L23 -48C58 -19 20 27 -24 46Z'))
  }else{
   g.beginPath();g.ellipse(0,0,12,45,.633,0,TAU);g.fill()
  }
  g.restore()
 }
 return texture(g.canvas)
}
export function weather(scene,t){
 const [kind,count,extent,speed,opacity,a,b]=styles[t.id],R=rng(t.id*321+83051)
 const mist=kind==='rain',broad=kind==='maple'||kind==='bamboo',snow=kind==='snow'
 let plane=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry()
 g.index=plane.index;g.setAttribute('position',plane.attributes.position);g.setAttribute('uv',plane.attributes.uv)
 const field=new Float32Array(count*4)
 for(let i=0;i<field.length;i++)field[i]=R()
 g.setAttribute('seed',new T.InstancedBufferAttribute(field,4))
 const mat=new T.ShaderMaterial({
  uniforms:{age:{value:0},speed:{value:speed},extent:{value:extent},density:{value:opacity},
   hueA:{value:color(a)},hueB:{value:color(b)},paper:{value:fallShape(kind)}},
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`
   uniform float age,speed,extent,density;
   uniform vec3 hueA,hueB;
   attribute vec4 seed;
   varying vec2 uvP;
   varying vec4 tintP;
   void main(){
    uvP=uv;
    vec3 size=vec3(71.,18.,71.);
    float z=seed.w*643., gust=age*1.519+z*31.;
    vec3 p=seed.xyz*size;
    float wind=${kind==='sand'?'7.83':mist?'2.83':'1.476'};
    p.x+=wind*(age*(.82+.44*seed.w)+.48*cos(gust));
    p.z+=.476*wind*(age+sin(gust*.81))+cos(z*4.02);
    p.y+=-age*speed*(.7+.68*seed.w)+.24*cos(gust*1.63);
    vec3 q=mod(p-cameraPosition+size*.5,size)-size*.5;
    vec4 v=viewMatrix*vec4(q+cameraPosition,1.);
    float near=length(q);
    float fade=(1.-smoothstep(23.,35.,near))*smoothstep(1.87,5.28,near)*(1.-smoothstep(6.8,8.8,abs(q.y)));
    float radius=extent*(.624+seed.w*.997);
    float turn=z+age*(1.49+seed.x*1.93)+1.137*sin(gust);
    vec2 p2=position.xy;
    ${mist?`
     vec3 dir=(viewMatrix*vec4(wind,-speed,.72*wind,0.)).xyz;
     vec2 tilt=dir.xy/max(.001,length(dir.xy));
     fade*=smoothstep(3.39,7.76,near);
     v.xy+=p2.y*tilt*radius*24.91+p2.x*vec2(-tilt.y,tilt.x)*radius*1.29;
    `:kind==='sand'?`
     v.xy+=vec2(p2.x*5.81,p2.y*.781)*radius;
    `:`
     p2.y*=${broad?'.31+.684*abs(sin(z+age*4.21))':'1.'};
     v.xy+=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p2*radius;
     v.z+=p2.y*sin(gust)*radius*.41;
    `}
    vec3 c=mix(hueA,hueB,${broad?'step(.607,seed.x)':'seed.x'});
    tintP=vec4(c,density*fade*(.661+.339*seed.y));
    gl_Position=projectionMatrix*v;
   }
  `,
  fragmentShader:`
   uniform sampler2D paper;
   varying vec2 uvP;
   varying vec4 tintP;
   void main(){
    vec4 t=texture2D(paper,uvP);
    gl_FragColor=tintP*t;
    #include <colorspace_fragment>
   }
  `
 })
 mat.map=mat.uniforms.paper.value
 const fall=new T.Mesh(g,mat)
 fall.name='seasons';fall.frustumCulled=false;fall.renderOrder=2;scene.add(fall)
 const blossomA=color(a),blossomB=color(b),rouge=color('#da384a'),peach=color('#ffa789')
 return (actor,time,prefs)=>{
  const cover=coverAt(t,actor.s,actor.route,actor.x)
  let bloom=1
  if(broad||kind==='blossom'||kind==='salt'){
   const wave=.5+.32*Math.sin(actor.s*.0097)+.17*Math.sin(actor.s*.0267+.172)
   bloom=.173+.85*smooth(wave,.19,.791)
  }
  if(kind==='maple'){
   let lap=t.sample(actor.s,actor.x,0,{},actor.route)
   // Few deciduous trees grow above the tree line.
   let canopy=lap.litter||0
   bloom*=.139+.239*(1-smooth(lap.y,37,76))+1.41*canopy
  }
  if(t.id===7){
   const s=mod(actor.s,t.L)
   const garden=Math.max(smooth(s,2587,2763)*(1-smooth(s,3267,3436)),.64*smooth(s,3831,3916)*(1-smooth(s,4023,4164)))
   bloom=clamp(.43*bloom+.653*garden)
   mat.uniforms.hueA.value.copy(blossomA).lerp(rouge,garden)
   mat.uniforms.hueB.value.copy(blossomB).lerp(peach,garden)
   mat.uniforms.extent.value=extent+.124*garden
  }
  if(mist)bloom=.533+.392*smooth(.5+.267*Math.cos(actor.s*.0029)+.235*Math.sin(actor.s*.009),.18,.67)
  g.instanceCount=Math.floor(count*(prefs.quality===2?1:prefs.quality===0?.315:.738))
  fall.visible=prefs.fx!==false&&cover<.97
  mat.uniforms.age.value=time
  mat.uniforms.density.value=opacity*bloom*(1-cover)
 }
}
