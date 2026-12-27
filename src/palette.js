import {coloursOf} from './journeys/atlas.js'
import {rng,clamp,smooth} from './data.js'
import {moonWindow} from './world/moonWindow.js'
import {wuHaze,wuSky,wuSurface} from './world/cloudSea.js'
import {tideMath,tideSky,tideSurface} from './world/depth.js'
import * as T from 'three'
import {texture,canvas,imgs,PI,TAU,mesh,geom,color,basic,V} from './util.js'
export const palettes=[
 {fog:'#eee9ce',density:.0057,road:'#687776',stone:'#a1aaa1',rock:'#34524c',light:'#fffbe3',rim:'#edd089',rails:'#ae3925',line:'#fcf2bf',lantern:'#ea4122',water:'#57a7a6',skyPos:.215,exposure:[1.04,1,.944],roof:'#254547',wood:'#ad3625',sun:'#f35b30',sunDir:[.248,.212,-1]},
 {fog:'#f3c7ac',density:.006,road:'#7d7168',stone:'#af9988',rock:'#675142',light:'#ffeece',rim:'#efae5d',rails:'#652a21',line:'#ffe1a2',lantern:'#ff4223',water:'#c38962',skyPos:.298,exposure:[1.14,.906,.758],roof:'#323740',wood:'#992619',sun:'#fff2c3',sunDir:[-.284,.218,-1]},
 {fog:'#f7d79e',density:.00475,road:'#997455',stone:'#cc9462',rock:'#a45129',light:'#fff7d0',rim:'#70d2cc',rails:'#11817c',line:'#ffe3a3',lantern:'#ff8827',water:'#e8b36b',skyPos:.25,exposure:[1.17,.975,.82],roof:'#175656',wood:'#a74726',sun:'#ffefac',sunDir:[.363,.263,-1]},
 {fog:'#91aacb',density:.0053,road:'#4d6480',stone:'#71869f',rock:'#283750',light:'#cde6ff',rim:'#e9c06c',rails:'#395679',line:'#f3faff',lantern:'#ff7925',water:'#657fa7',skyPos:.22,exposure:[.67,.8,1.16],roof:'#25354b',wood:'#612a26',sun:'#fff9de',sunDir:[.066,.279,-1]},
 {fog:'#e1e6df',density:.00694,road:'#617774',stone:'#9ca7a2',rock:'#404f51',light:'#ebefed',rim:'#d4bb8c',rails:'#475250',line:'#e6e9dc',lantern:'#c64f2c',water:'#7d9996',skyPos:.293,exposure:[.84,.92,.97],roof:'#293133',wood:'#573a2f',sun:'#ffffff',sunDir:[-.45,.28,-1]},
 {fog:'#f7e1cc',density:.0049,road:'#9c8068',stone:'#a69583',rock:'#574941',light:'#ffefda',rim:'#edc077',rails:'#8d321e',line:'#f5d894',lantern:'#ef5731',water:'#f9e9cf',skyPos:.216,exposure:[1.114,.952,.794],roof:'#373839',wood:'#852f21',sun:'#ffc36b',sunDir:[-.272,.124,-1]},
 {fog:'#dedfc7',density:.00444,road:'#7c8574',stone:'#aba78c',rock:'#435143',light:'#f9f6e5',rim:'#e1b671',rails:'#504331',line:'#f4e3ac',lantern:'#d9421a',water:'#417566',skyPos:.387,exposure:[.988,1.036,.924],roof:'#1f372e',wood:'#633b2a',sun:'#fce3a0',sunDir:[-.44,.244,-1]},
 {fog:'#d6cfe2',density:.00369,road:'#746e83',stone:'#a394a5',rock:'#45405b',light:'#f6e6f4',rim:'#f3c77f',rails:'#633539',line:'#fff1ea',lantern:'#ea532d',water:'#e4d9e7',skyPos:.394,exposure:[.949,.919,1.055],roof:'#27293d',wood:'#592c39',sun:'#ffdda9',sunDir:[.955,.243,-.298]},
 {fog:'#d6ebe0',density:.00483,road:'#869491',stone:'#bba588',rock:'#436258',light:'#fff1c5',rim:'#eac57b',rails:'#893727',line:'#ffecc1',lantern:'#fd4b24',water:'#459c9b',skyPos:.426,exposure:[1.032,1.05,.917],roof:'#344646',wood:'#943523',sun:'#ffdc8c',sunDir:[-.381,.283,-1]},
 {fog:'#f3e4c8',density:.0051,road:'#a99169',stone:'#a19b7c',rock:'#504b3d',light:'#ffefcd',rim:'#f7d073',rails:'#754b32',line:'#fff3bd',lantern:'#e34925',water:'#c5cdae',skyPos:.407,exposure:[1.078,1.014,.862],roof:'#37403f',wood:'#7a4630',sun:'#ffd598',sunDir:[.267,.143,-1]},
 ...coloursOf('palette')
]
// Two continuous sweeps meet under a feathered ink wash. The same GLSL
// function is injected into both the dome and the atmospheric perspective.
const scroll=`
 vec3 scrollSample(sampler2D img,float yaw,float height){
  float q=fract(yaw);
  float sweep=mod(floor(yaw),2.);
  float v=clamp(height,.032,.994);
  if(height>.681)v=.681+.287*(1.-exp(-3.484*(height-.681)));
  if(height<.26)v=.26-.203*(1.-exp(4.926*(height-.26)));
  float u=q*.855;
  float scale=(1.-smoothstep(.708,.98,q))*smoothstep(.02,.26,q);
  v=clamp(v+(sweep-.5)*scale*(.031+.048*sin(q*9.6)),.032,.994);
  // Differentiating a wrapped UV makes the GPU select its coarsest
  // mip across the join. Keep the intentional two half-turns continuous.
  vec2 dx=vec2(.855*(fract(dFdx(yaw)+.5)-.5),dFdx(v));
  vec2 dy=vec2(.855*(fract(dFdy(yaw)+.5)-.5),dFdy(v));
  vec3 mainInk=textureGrad(img,vec2(u,v),dx,dy).rgb;
  if(q>.181)return mainInk;
  vec3 lastInk=textureGrad(img,vec2(min(1.,u+.855),v),dx,dy).rgb;
  float f=smoothstep(.0,.166,q+.013*sin(v*23.+.7));
  return mix(lastInk,mainInk,f);
 }
`
// With open water at a driver's eye the horizon stays low. Climbing the
// pass lets us see over a second ridge of the scroll. The sampling function
// is identical for the sky and for the disappearing line of a distant road.
function skyRelief(id){
 const mountain=[1,3,5,6,7,9].includes(id)
 // 近地平线的远山、城楼与前景共用仰角。减小前三卷纵向的过采样，保留山脊高度。
 let scale=[1.18,1.05,1.16,1.257,1.19,1.061,1.014,.917,1.109,.893,...coloursOf('sky')][id]
 let rise=['.031+.098*smoothstep(3.,36.,cameraPosition.y)+.071*smoothstep(32.,69.,cameraPosition.y)','.024+.163*smoothstep(11.,45.,cameraPosition.y)','.049+.054*smoothstep(8.,38.,cameraPosition.y)','.037+.145*smoothstep(18.,76.,cameraPosition.y)','.036','.102*smoothstep(31.,129.,cameraPosition.y)','.102*smoothstep(26.,333.,cameraPosition.y)','.091*smoothstep(46.,467.,cameraPosition.y)','.024','.093*smoothstep(13.,408.,cameraPosition.y)',...coloursOf('lift')][id]
 return `vec3 facing(vec3 ray){
  float yaw=atan(ray.x,-ray.z)/3.14159265+${id===5?'.611':'.375'};
  float height=horizon+asin(clamp(ray.y,-.99999,.99999))*${scale.toFixed(4)}+${rise};
  ${id===5?`
  float sundist=length(sunVec-ray);
  float east=1.-smoothstep(.161,1.246,sundist);
  height+=east*.173;
  `:''}
  ${id===6?'height+=.184*(1.-smoothstep(.09,1.17,length(sunVec-ray)));':''}
  vec3 c=scrollSample(art,yaw,height);
  float peak=1.-smoothstep(.058,.060,length(ray-sunVec));
  c=mix(c,haze,${id===0?'.186':id===2?'.13':id===6?'.121':'.056'}*(1.-smoothstep(.026,.433,ray.y)));
  ${id===4?'':id===7?wuSky:id===10?`
   vec2 rel=(ray.xy-sunVec.xy);
   float r=length(ray-sunVec);
   vec3 fibre=texture2D(art,vec2(.333,.27)+rel*vec2(1.72,5.16)).rgb;
   float moon=1.-smoothstep(.0338,.0357,r+.0017*(fibre.r-.23));
   float hazeBand=smoothstep(.134,.524,texture2D(art,vec2(.631,.547)+rel*vec2(.39,6.293)).r);
   vec3 chalk=mix(vec3(.96,.784,.593),vec3(1.,.994,.817),.38+fibre.g);
   c+=sun*(.113*exp(-r*7.3)+.314*exp(-r*37.1))*(1.-.22*hazeBand);
   c=mix(c,chalk,moon*(.961-.348*hazeBand));
   c*=vec3(.902,.968,1.03);
  `:id===5?`
  if(sundist<.69){
   float thin=texture2D(art,vec2(.563,.36)+(ray.xy-sunVec.xy)*vec2(.527,1.721)).g;
   float halo=exp(-sundist*6.77);
   float speck=texture2D(art,vec2(.37,.197)+(ray.xy-sunVec.xy)*vec2(2.6,8.44)).g;
   float r=sundist+.0057*(thin-.517)+.00276*(speck-.46);
   float disk=1.-smoothstep(.071,.074,r);
   float rim=smoothstep(.059,.072,r)*(1.-smoothstep(.069,.077,r));
   float relief=smoothstep(.296,.738,thin);
   float glow=.148+.21*relief;
   vec3 p=mix(vec3(.989,.184,.057),vec3(1.1,.685,.211),smoothstep(-.064,.084,ray.y-sunVec.y));
   float breath=sin(81.*ray.y+.119*solarTime)+1.6*sin(31.*ray.x+ray.y*343.+thin*3.+.317*solarTime);
   vec2 d=ray.xy-sunVec.xy;
   float silk=smoothstep(.617,1.002,relief+.038*breath)*smoothstep(.025,.076,sunVec.y-ray.y+.033);
   float flow=texture2D(art,vec2(.431,.513)+vec2(d.x*.471+solarTime*.00074,d.y*6.43+d.x*.16)).g;
   float curl=smoothstep(.513,.837,flow)*smoothstep(.002,.082,-d.y+.017);
   float line=smoothstep(.54,.93,thin*.69+.38*speck);
   float dry=.13*(.86-speck);
   p*=vec3(1.,.932,.728);
   p=mix(p,vec3(.982,.669,.469),.187*line);
   p=mix(p,c,.286*silk+dry+.423*curl+.637*smoothstep(.046,.09,-d.y+flow*.011));
   p*=1.+.108*(speck-.636);
   c=mix(c,c*vec3(1.247,.964,.751),east*.913);
   c+=halo*glow*vec3(1.46,.83,.454);
   c=mix(c,p,disk*.957);
   c+=rim*vec3(.16,.091,.024)*relief;
   c+=vec3(.136,.071,.045)*halo*flow*.86;
  }
  `:id===6?`
  vec2 pane=ray.xy-sunVec.xy;
  float sep=length(sunVec-ray);
  if(sep<1.02){
   float fiber=texture2D(art,vec2(.12,.763)+pane*vec2(.81,2.13)).g;
   float mist=texture2D(art,vec2(.37,.741)+pane*vec2(.442,4.)+solarTime*.0017).r;
   float pulse=exp(-sep*4.987);
   float disc=1.-smoothstep(.058,.066,sep+.004*(fiber-.432));
   float limit=smoothstep(.048,.074,sep);
   float vapor=smoothstep(.154,.493,mist+.292*fiber)*smoothstep(-.055,.129,-pane.y+.003);
   c=mix(c,vec3(.979,.758,.382),pulse*.552+.061*fiber*exp(-sep*2.988));
   c=mix(c,mix(vec3(1.,.501,.174),vec3(1.,.922,.575),smoothstep(-.081,.05,pane.y)),(.97-.7*vapor)*disc);
   c+=pulse*vec3(.163,.143,.072)*(.843+.351*mist+.134*limit);
  }
  `:'c=mix(c,sun,.93*peak)+sun*.14*exp(-length(ray-sunVec)*8.5);'}
  return mix(haze,c,smoothstep(${id===0?'mix(-.057,-.228,smoothstep(11.,51.,cameraPosition.y)),.068':id===10?'-.219,.062':id===1?'-.17,.03':mountain?'-.37,.041':id===2?'-.135,.041':'-.041,.058'},ray.y));
 }`
}
export function skyWorld(scene,map){
 const id=map.id,P=palettes[id],skyTex=texture(imgs['sky'+id])
 scene.fog=new T.FogExp2(P.fog,P.density)
 const mat=new T.ShaderMaterial({
  uniforms:{art:{value:skyTex},haze:{value:color(P.fog)},sea:{value:color(P.water)},sun:{value:color(P.sun)},sunVec:{value:V(...P.sunDir).normalize()},clock:{value:0},horizon:{value:P.skyPos},waterHeight:{value:id===2?-1:-2}},
  side:T.BackSide,depthWrite:false,fog:false,
  defines:{BIOME:id},
  vertexShader:`
  varying vec3 vD;
  void main(){vD=position;
   vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);
   gl_Position=q.xyww;
  }`,
  fragmentShader:`
  varying vec3 vD;
  uniform sampler2D art;
  uniform float clock,horizon,waterHeight;
  uniform vec3 haze,sea,sun,sunVec;
  #define solarTime clock
  const float pi=3.14159265;
  float hash(vec2 p){return fract(sin(dot(p,vec2(41.52,177.31)))*4001.1573);}
  float noise(vec2 p){
    vec2 a=floor(p),b=fract(p);
    b=b*b*(3.-2.*b);
    return mix(mix(hash(a),hash(a+vec2(1,0)),b.x),mix(hash(a+vec2(0,1)),hash(a+vec2(1,1)),b.x),b.y);
  }
  ${scroll}
  ${id===8?tideMath:id===7?wuHaze:''}
  ${skyRelief(id)}
   vec3 sky(vec3 d){return facing(d);}
  void main(){
    vec3 d=normalize(vD);
    vec3 col=sky(d);
    #if BIOME==3 || BIOME>=5 && BIOME<=9 && BIOME!=8
    if(d.y<-.01){
      float m=smoothstep(.093,.53,-d.y);
      vec2 p=vec2(cameraPosition.xz*.0056+d.xz*3.17/(.09-d.y));
      float bands=noise(p+.013*clock)+noise(p*2.8+.056*clock)*.45+noise(p*8.)*.125;
      #if BIOME==6
       vec3 high=mix(haze,vec3(.727,.77,.555),bands*.664)*(.823+.184*bands);
       float dist=max(0.,(waterHeight-cameraPosition.y)/d.y);
       float low=1.-smoothstep(38.,157.,cameraPosition.y);
       vec3 field=mix(col,high,m);
       if(dist<580.&&low>.01){
        vec2 shore=cameraPosition.xz+d.xz*dist;
        float ripple=noise(shore*vec2(.24,.74)+clock*.24)-.39+.36*(noise(shore*.31+clock*.14)-.5);
        vec3 mirrored=normalize(vec3(d.x+ripple*.059,-d.y+ripple*.128,d.z+ripple*.064));
        float shimmer=smoothstep(.69,.836,ripple)*.21;
        float glare=pow(max(dot(mirrored,sunVec),0.),128.)*max(0.,ripple+.12);
        vec3 water=mix(sea*(.79+.45*ripple),sky(mirrored),.17+.355*pow(max(0.,1.+d.y),2.)+.262*ripple)+sun*(1.395*glare+shimmer);
        field=mix(field,water,low*(1.-smoothstep(72.,470.,dist)));
       }
       col=field;
      #else
       col=mix(col,mix(haze,sea,bands*.743)*(.87+.163*bands),m);
      #endif
    }
    #else
    if(d.y<-.0001){
      float dist=max(0.,(waterHeight-cameraPosition.y)/d.y);
      vec2 pos=cameraPosition.xz+d.xz*dist;
      vec2 rp=vec2(dot(pos,normalize(vec2(d.z,-d.x))),dist);
      #if BIOME==5
        float wave=noise(pos*.014+.014*clock)+.55*noise(pos*.03);
        col=mix(haze,sea,.8)*(.93+wave*.162);
      #elif BIOME==2
        float wave=noise(pos*.021)+.34*noise(pos*.086);
        col=sea*(.71+.38*wave+.04*sin(pos.x+wave*41.));
      #else
        float wave=noise(rp*vec2(.85,2.9)+clock*.64)-.5+.44*(noise(pos*.19+clock*.32)-.5);
        vec3 rd=normalize(vec3(d.x+wave*.042,-d.y+wave*.074,d.z));
        vec3 reflected=sky(rd);
        float glint=pow(max(dot(rd,sunVec),.0),160.)*max(0.,wave+.18);
        col=mix(sea*(.91+.12*wave),reflected,.25+.31*pow(1.+d.y,3.1)+.19*wave)+sun*1.8*glint;
        #if BIOME==10
         float mist=noise(pos*.042+vec2(clock*.019,0.))-.5;
         vec3 rt=normalize(vec3(d.x+wave*.039,-d.y+wave*.081,d.z));
         col=mix(sea*(.811+.22*wave+.152*mist),sky(rt),.162+.407*pow(1.+d.y,5.1)+.127*wave);
         col+=sun*(.92*glint+.044*smoothstep(.31,.595,wave));
        #elif BIOME==4
         // Diffuse, overcast reflections without a hard solar sparkle.
         col=mix(sea*(.883+.128*wave),reflected,.158+.36*pow(1.+d.y,2.7)+.095*wave);
         col+=.039*smoothstep(.34,.561,wave);
        #else
         col+=.08*smoothstep(.31,.6,wave);
        #endif
      #endif
      #if BIOME==0
       vec3 page=facing(d);
       float band=smoothstep(131.,417.,dist);
       vec3 edge=mix(haze,page,band);
       if(cameraPosition.y>13.&&d.y<-.016){
        vec2 a=pos*.0094+vec2(clock*.015,clock*-.008);
        float wisp=noise(a)+.42*noise(a*2.271)+.133*noise(a*6.527);
        float curl=smoothstep(.453,1.069,wisp)*smoothstep(.018,.143,-d.y);
        edge=mix(edge,vec3(.939,.895,.713),curl*.26);
       }
       col=mix(col,edge,1.-exp(-dist*dist*.000014));
      #elif BIOME==8
       // 从画里的远岸接到真实水面，在低角度保留岛屿倒影和纸纹。
       vec3 shore=facing(d);
       float band=smoothstep(.004,.081,-d.y);
       float distant=smoothstep(89.,641.,dist);
       float lace=noise(pos*vec2(.021,.054)+vec2(.131,.024)*clock)-.46;
       vec3 reflection=mix(reflected,sea,.28+.093*lace);
       vec3 middle=mix(haze,reflection,.681+lace*.149)*(1.02+lace*.084);
       vec3 outer=mix(shore,middle,band);
       col=mix(col,outer,distant);
      #elif BIOME==1 || BIOME==2 || BIOME==4 || BIOME>=10
       vec3 line=facing(d);
       float further=1.-exp(-dist*dist*.000022);
       col=mix(col,mix(haze,line,smoothstep(105.,272.,dist)),further);
      #else
       col=mix(col,haze,1.-exp(-dist*dist*.000018));
      #endif
    }
    #endif
    ${id===7?`
    if(d.y<.34){
     vec4 gauze=wuLayer(cameraPosition,d,640.);
     col=mix(col,gauze.rgb,gauze.a);
    }
    `:''}
    ${id===8?tideSky:''}
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
  }`
 })
 const rise=id===7?new T.Vector2():null
 const fogBase=scene.fog.color.clone(),moonFog=color('#7b93ae')
 if(rise){
  mat.uniforms.selenograph={value:moonWindow()}
  mat.uniforms.moonTide={value:rise}
 }
 let sky=mesh(scene,new T.SphereGeometry(370,48,26),mat);sky.frustumCulled=false;sky.renderOrder=id===7?901:-1000
 // Render the horizon after opaque mountain silhouettes on Tianmen.
 // The depth-only floor would leave holes there, so paint it with the
 // identical, eye-relative sky shader at the actual ground depth.
 function paintFloor(ground){
  const m=new T.ShaderMaterial({
   uniforms:mat.uniforms,defines:mat.defines,
   vertexShader:`
    varying vec3 vD;
    void main(){
     vD=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
   fragmentShader:mat.fragmentShader,depthWrite:true,fog:false
  })
  ground.material.dispose()
  ground.material=m
  ground.renderOrder=900
 }
 return {art:mat.uniforms,paintFloor,update(camera,t,s=0,prefs){
  sky.position.copy(camera.position);mat.uniforms.clock.value=t
  if(rise){
   let a=(s%map.L+map.L)%map.L
   let open=smooth(a,7397,7652)*(1-smooth(a,8024,8415))
   rise.set(open,prefs?.fx===false?0:1)
   scene.fog.color.copy(fogBase).lerp(moonFog,open*.851)
   mat.uniforms.haze.value.copy(scene.fog.color)
  }
 },dispose(){skyTex.dispose();mat.uniforms.selenograph?.value.dispose()}}
}
export function bannerTex(str,p,vertical=false){
 let g=canvas(vertical?174:768,vertical?512:164),w=g.canvas.width,h=g.canvas.height
 let R=rng(str.charCodeAt(0)+h)
 let body=g.createLinearGradient(0,0,vertical?w:0,vertical?0:h)
 body.addColorStop(0,'#281813');body.addColorStop(.18,vertical?p.wood:'#153637')
 body.addColorStop(.748,vertical?p.wood:'#122429');body.addColorStop(1,'#2b231a')
 g.fillStyle=body;g.fillRect(0,0,w,h)
 for(let j=0;j<410;j++){
  g.fillStyle=R()>.5?'#fff5ca0a':'#2216140d'
  g.fillRect(R()*w,R()*h,vertical?1.22:w*.338,vertical?h*.946:1.132)
 }
 for(let x of [-1,1])for(let y of [-1,1]){
  g.save();g.translate(x>0?0:w,y>0?0:h);g.scale(x,y)
  g.strokeStyle='#d6ac69';g.lineWidth=3.38
  g.stroke(new Path2D('M19 58H41V43H26V31H48V18H66M44 31H59V44H53'))
  g.restore()
 }
 g.strokeStyle='#edca83';g.lineWidth=7;g.strokeRect(6,6,w-12,h-12)
 g.lineWidth=2;g.strokeRect(16,16,w-32,h-32)
 g.fillStyle='#ffe3ac';g.textAlign='center';g.textBaseline='middle'
 let patina=g.createLinearGradient(0,0,0,h)
 patina.addColorStop(0,'#e1ac60');patina.addColorStop(.26,'#ffeab2')
 patina.addColorStop(.6,'#ffeeaf');patina.addColorStop(1,'#ebb464')
 g.shadowColor='#301d10';g.shadowBlur=6;g.shadowOffsetY=3.3
 g.fillStyle=patina
 g.font=(vertical?101:121)+'px Brush,serif'
 if(vertical)Array.from(str).forEach((s,i)=>g.fillText(s,w/2,h/2+(i-(str.length-1)/2)*117))
 else {
  let letters=Array.from(str)
  letters.forEach((s,i)=>g.fillText(s,w/2+(i-(str.length-1)/2)*143,h/2+3))
 }
 g.shadowColor='transparent'
 for(let i=0;i<3312;i++){g.fillStyle=R()<.47?'#2e241948':'#f7ecc131';g.fillRect(w*R(),h*R(),.63+R()**4*6,.5+R()**2*2.51)}
 return texture(g.canvas)
}
// Reconstruct a direction from camera space, then use the same ink wash as
// the background for distant fog. A flat fog colour cuts a white silhouette
// out of a darker ridge, particularly when looking up a mountain road.
export function horizonMist(scene,sky,t){
 let done=new Set()
 scene.traverse(o=>{
  const m=o.material
  if(!m?.isMeshBasicMaterial||done.has(m)||!m.fog||!m.colorWrite)return
  done.add(m)
  const original=m.onBeforeCompile,base=m.customProgramCacheKey()
  m.onBeforeCompile=(sh,r)=>{
   original.call(m,sh,r)
   if(!sh.fragmentShader.includes('#include <fog_fragment>'))return
   Object.assign(sh.uniforms,sky.art)
   if(t.id===5||t.id===6||t.id===7)sh.uniforms.solarTime=sky.art.clock
   if(t.id===8)sh.uniforms.tideTime=sky.art.clock
   sh.vertexShader='varying vec3 hazeRay;\n'+sh.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    hazeRay=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;
   `)
   sh.fragmentShader=`
    uniform sampler2D art;
    uniform vec3 haze,sea,sun,sunVec;
    uniform float horizon;
    ${t.id===5||t.id===6||t.id===7?'uniform float solarTime;':''}
    varying vec3 hazeRay;
    ${t.id===8?'uniform float tideTime;'+tideMath:t.id===7?wuHaze:''}
    ${scroll}
    ${skyRelief(t.id)}
   `+sh.fragmentShader.replace('#include <fog_fragment>',`
    #ifdef USE_FOG
     float fogZ=length(hazeRay);
     float depth=fogZ*fogDensity;
     float factor=1.-exp(-depth*depth);
     #if ${t.id}==0
      factor*=.46+.54*smoothstep(78.,202.,fogZ);
     #endif
     #if ${Number([3,5,6,7,9].includes(t.id))}==1
      float below=smoothstep(11.,79.,-hazeRay.y);
      float layer=smoothstep(18.,70.,cameraPosition.y);
      factor=mix(factor,1.,below*layer*${t.id===7?'.73':'.963'});
     #endif
     vec3 hue=fogColor;
     if(depth>.28){
      vec3 ray=hazeRay/max(fogZ,.01);
      vec3 col=facing(ray);
      float usePage=smoothstep(.28,1.79,depth);
      hue=mix(fogColor,linearToOutputTexel(vec4(col,1.)).rgb,usePage);
     }
     gl_FragColor.rgb=mix(gl_FragColor.rgb,hue,factor);
     ${t.id===8?tideSurface:t.id===7?wuSurface:''}
    #endif
   `)
  }
  m.customProgramCacheKey=()=>base+'-panorama-'+t.id
 })
}
