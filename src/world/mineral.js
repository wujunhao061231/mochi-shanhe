import * as T from 'three'
import {basic,imgs,texture as silk} from '../util.js'

// Use the same washes at the top of a distant rock and at the foot of a
// waterfall. The direction of a seam is chosen in metres, not UV islands.
export function mineralCliffs(texture,id){
 const mat=basic('#fff',{map:texture,vertexColors:true,side:T.DoubleSide})
 const ridge=id===0?silk(imgs.hillside,true,4):texture
 if(id===0)mat.addEventListener('dispose',()=>ridge.dispose())
 mat.onBeforeCompile=sh=>{
  sh.uniforms.ridge={value:ridge}
  sh.vertexShader='varying vec3 pillar;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   pillar=position;
   if(length(instanceMatrix[1].xyz)<7.)pillar.y=.158+.837*clamp(position.y/47.,0.,1.);
  `)
  sh.fragmentShader='uniform sampler2D ridge;varying vec3 pillar;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=siteXYZ;
   vec3 facet=normalize(cross(dFdx(p),dFdy(p)));
   vec2 uv=vec2(p.x+.64*p.z,p.y);
   vec2 ab=vec2(p.z-.53*p.x,p.y);
   vec2 grain=texture2D(map,p.xz*.014+vec2(.02,.012)*p.y).rg;
   float swipe=texture2D(map,uv*vec2(.167,.045)+grain.r*.063).r;
   float fine=texture2D(map,ab*vec2(.491,.054)+grain.g*.057).g;
   float strand=texture2D(map,uv*vec2(.794,.202)+vec2(.12,.08)*swipe).r;
   float steep=1.-abs(facet.y);
   float flakes=.28*swipe+.34*fine+.38*strand;
   float coarse=texture2D(map,ab*.018).r;
   float crack=1.-smoothstep(.098,.32,swipe+.067*strand);
   float grit=1.-smoothstep(.102,.247,fine*.67+strand*.39);
   float wash=.46*grain.r+.286*coarse+.254*swipe;
   float tilt=dot(facet,normalize(vec3(.57,.91,-.13)));
   float altitude=pillar.y;
   float band=altitude+.26*(wash-.476)+.054*sin(p.z*.36+p.x*.24+.677*grain.y);
   #if ${id}==0
    vec3 ink=vec3(.019,.092,.119);
    vec3 jade=vec3(.053,.313,.236);
    vec3 teal=vec3(.05,.295,.331);
    vec3 blue=vec3(.021,.116,.287);
    vec3 earth=vec3(.507,.358,.204);
    vec3 chalk=vec3(.727,.691,.471);
    float shell=smoothstep(.531,.737,coarse+.139*swipe+.14*tilt-.177*altitude);
    float slope=.097+.52*wash+.41*altitude+.131*tilt;
    vec3 pigment=mix(ink,jade,slope);
    pigment=mix(pigment,teal,smoothstep(.192,.876,band));
    pigment=mix(pigment,blue,smoothstep(.81,1.042,band));
    pigment=mix(pigment,mix(earth,chalk,swipe),shell*(.361+.336*steep));
    pigment=mix(pigment,vec3(.17,.36,.177),smoothstep(.28,.82,facet.y)*(.411+swipe*.413));
    pigment*=.531+.78*flakes+.214*swipe+.086*tilt;
    pigment*=1.-(.38*crack+.37*grit)*steep;
    pigment+=vec3(.33,.343,.206)*max(0.,max(smoothstep(.791,.979,swipe),smoothstep(.906,.962,fine)))*(.37+wash);
    vec2 uvM=vec2((p.x+p.z*.418)*.051+.063*swipe+.008*p.y,
     clamp(.124+.712*altitude+.093*wash+.032*strand+.033*sin(p.z),.031,.98));
    vec3 sideWash=texture2D(ridge,uvM).rgb;
    pigment=mix(pigment,sideWash*(.681+.647*flakes),.486+.231*steep);
    float wet=smoothstep(.643,.986,facet.y+.238*(strand-.51));
    pigment=mix(pigment,vec3(.084,.175,.046)*(.47+.83*swipe),wet*.639);
    float ridgeEdge=1.-smoothstep(.019,.234,abs(dot(normalize(cameraPosition-p),facet)));
    pigment*=1.-.347*ridgeEdge;
    diffuseColor.rgb=pigment;
   #else
    vec3 col=diffuseColor.rgb;
    vec3 paint=mix(vec3(.118,.157,.119),vec3(.446,.381,.281),.237+.537*wash+.183*tilt);
    #if ${id}==7
      paint=mix(vec3(.079,.063,.135),vec3(.401,.33,.486),.263+.566*wash+.141*tilt);
    #elif ${id}==5
      paint=mix(vec3(.068,.055,.078),vec3(.525,.405,.34),.237+.61*wash+.182*tilt);
    #elif ${id}==4
      paint=mix(vec3(.038,.055,.056),vec3(.329,.372,.351),.176+.611*wash+.113*tilt);
    #endif
    diffuseColor.rgb=mix(col,paint,.81)*(.56+.71*flakes+.427*wash+.164*swipe);
    diffuseColor.rgb*=1.-.336*grit-.183*crack;
   #endif
   float deep=1.-smoothstep(-.18,.348,band);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.446,.496,.428),deep*.27);
  `)
  if(id===0)sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>','')
 }
 mat.customProgramCacheKey=()=>'mineral-'+id
 return mat
}
