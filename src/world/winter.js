import {mix,smooth,rng,clamp} from '../data.js'
import {skin} from '../craft.js'
const {sin,cos}=Math
const snow='#e1efff',cold='#adc7e0',slate='#50647e',ink='#253651',dark='#172235'
export function snowRidge(x,z,h,k,s,f,side,scree){
 const m=(a,b,h=54)=>smooth(s,a-h,a+h)*(1-smooth(s,b-h,b+h))
 let ridge=.411*sin(x*.0251+z*.031)+.362*cos(z*.046-x*.016)+.227*sin(.083*x+.069*z)
 let brunt=side>0?m(1122,1711)+m(2801,3166)+m(4615,4980)+m(5546,5939)+m(7058,7578):m(43,635)+m(1877,2219)+m(3473,3760)+m(6095,6281)+m(7545,8104)
 let crown=clamp(.634+.418*ridge+.343*sin(s*.01916+side*2.468))
 let depth=8.13+4.44*crown+3.46*scree+4.591*m(3220,4400)
 let sideRise=brunt*(31.64+32.27*crown+9.78*ridge)
 let trough=11.727+22.05*(1.-crown)+13.694*m(2200,2727)
 let field=h-depth+(sideRise-trough)*smooth(k,3.12,55.86)
 if(f){
  const u=f.id
  const along=smooth(s-f.s,16,107)*(1-smooth(s-f.e,-111,-9))
  const horizon=u===2?45.7:u===5?33.31:u===3?22.4:11.481
  let base=h+(u===4?14:-horizon)+4.911*ridge
  if(u===4)base=h-5.04+29.7*smooth(k,3,18)
  if(u===1)base=h-7.771+3.281*ridge
  if(u===6)base=h-14.27+3.575*ridge
  field=mix(field,base,along*(1-smooth(k,17,64)))
 }
 let hill=13.6+48.41*crown+18.115*ridge+31.322*brunt
 field+=hill*smooth(k,43.412,117.634)
 field+=7.26*(scree-.5)+2.74*ridge
 let shelf=m(4,290,20)+m(813,1105)+m(2754,3008)+m(11304,11680)
 if(!f)field=mix(field,h-2.234+2.178*scree,.753*clamp(shelf)*(1-smooth(k,10,40)))
 let frozen=clamp(m(4828,5419)+m(6788,7076))
 if(side===1&&s<5500||side<0&&s>6530)field=mix(field,2.723+scree*2.82+2.822*ridge,frozen*(1-smooth(k,43,87)))
 return field
}

export function frostRock(mat,clock){
 mat.onBeforeCompile=s=>{
  s.uniforms.flurry=clock
  s.fragmentShader='uniform float flurry;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec3 axis=normalize(cross(dFdx(siteXYZ),dFdy(siteXYZ)));
   if(axis.y<0.)axis=-axis;
   vec3 site=siteXYZ;
   vec2 stone=vec2(site.x*.784+site.z*.577,site.y);
   float paper=texture2D(map,.032*site.xz-.0041*site.y).r;
   float coarse=texture2D(map,vec2(.048*stone.x,stone.y*.088+.17*paper)).g;
   float seam=texture2D(map,vec2(site.z*.379-.431*site.x,stone.y*.157-.116*paper)).r;
   float granular=texture2D(map,site.xz*.341+vec2(0.,.051*site.y)).g;
   float scratch=texture2D(map,stone*vec2(.651,.077)+.096*seam).g;
   float rock=.335*seam+.25*paper+.415*scratch;
   float diffuse=dot(axis,vec3(-.39,.7,.61));
   vec3 basalt=mix(vec3(.014,.027,.048),vec3(.094,.165,.277),smoothstep(.097,.74,rock+.167*diffuse));
   float powder=smoothstep(.681,.982,axis.y+.247*paper+.211*coarse+.12*rock-.17);
   float pale=smoothstep(.162,.936,.72*paper+.28*granular+.277*diffuse+.221*site.y/87.);
   vec3 snow=mix(vec3(.197,.307,.502),vec3(.798,.893,1.059),pale);
   vec3 over=mix(basalt,snow,powder);
   float cut=smoothstep(.152,.472,seam+.269*scratch);
   over*=.731+.197*granular+.236*rock+.22*cut;
   over+=vec3(.162,.197,.272)*smoothstep(.771,.961,paper+.117*granular+.141*diffuse);
   diffuseColor.rgb=mix(diffuseColor.rgb,over,.902);
  `)
 }
 mat.customProgramCacheKey=()=>'glacier-3'
}

// A stone slit passes right through each merlon. Ice gathers on the outer
// edge and sits lower on the windward face.
export function parapetStone(b,short,variant=0){
 const top=short?1.272:1.866,d=short?1.852:2.372
 b.clad(skin.brick,0,.598,0,.948,.514,d,slate,.92,.947)
 if(!short){
  for(let k of [-1,1]){
   b.clad(skin.brick,0,1.039,k*.665,.878,.571,.946,slate)
   b.prism(0,1.046,.182*k,.781,.557,.049,ink)
  }
  b.clad(skin.brick,0,1.565,0,.921,.318,d,slate)
  b.prism(0,1.014,0,1.039,.13,.581,ink)
  b.prism(0,1.101,0,1.028,.064,.598,cold)
 }else b.clad(skin.brick,0,1.062,0,.884,.232,d,slate)
 b.clad(skin.wall,0,top-.046,0,.953,.147,d+.064,'#293e58')
 b.prism(0,top+.014,0,1.022,.092,d+.081,'#69829e')
 // The ridge puts a broken lip over the pointing on the lee side, a
 // thin blue shadow underneath, and a diagonal crest catching moonlight.
 const r=rng(short?91421+variant:21678+variant*45),n=short?8:10
 let prev,prevColour
 const depth=.5*d+.049,phase=variant*2.723+short
 for(let i=0;i<=n;i++){
  let u=i/n,z=(u*2-1)*depth,shape=sin(Math.PI*u)
  let drift=(.522+.327*sin(phase+u*4.43)+.151*cos(7.43*u))*shape
  let c=sin(2*phase+u*3.234)*.179
  let pts=[],shade=[]
  for(let j of [-4,-3,-2,-1,0,1,2,3,4]){
   const edge=Math.abs(j),side=Math.sign(j)
   const ice=.041*r()+.046*sin(phase+z*5.8+j*.06)+.014*cos(z*17.91)
   const loose=(.481+.471*sin(phase*.71+u*8.35*side)+r()*.154)*shape
   const x=edge===4?.499:edge===3?.536+loose*.033:edge===2?.487+ice*.279:edge===1?.286:.001
   const y=edge===4?.046-loose*.131:edge===3?.102+ice*.392-loose*.124:edge===2?.159+.03*drift+.439*ice:edge===1?.211+.09*drift+.18*ice:.248+.117*drift
   pts.push([side*x+c*(1-edge*.25),top+y*(.46+.54*Math.min(1,shape*2.86)),z*(.977+.046*edge/4+.011*r())])
   shade.push(.921-.169*edge/4+.044*side+.075*drift+.061*r())
  }
  if(prev)for(let k=0;k<8;k++){
   let kind=k===0||k===7?'#7397bb':k===1||k===6?'#bad0e1':k===2||k===5?'#d3e6f2':snow
   b.quad(prev[k],pts[k],pts[k+1],prev[k+1],kind,(shade[k]+prevColour[k+1])*.5)
  }
  if(i===0||i===n){
   const base=[0,top+.021,z*.935]
   for(let k=0;k<8;k++)b.quad(pts[k],pts[k+1],base,base,cold,shade[k])
  }
  prev=pts;prevColour=shade
 }
 // Mortar and a bevel in the firing slit are limited to the near mesh.
 b.detail=true
 if(!short)for(let side of [-1,1]){
  b.prism(side*.477,1.102,0,.053,.11,.552,'#7292b3')
  b.prism(side*.457,1.389,0,.031,.071,.578,'#203150')
  for(let k of [-1,1]){
   const p=(x,y,z)=>[side*x,y,k*z]
   b.quad(p(.453,1.163,.254),p(.453,1.382,.254),p(.324,1.358,.141),p(.324,1.145,.141),'#23374f')
  }
 }
 for(let k of [-1,1])for(let i=0;i<3;i++){
  let z=(r()-.5)*(d-.2),w=.014+.047*r()
  b.pole(.512*k,z,top-.097,.119,.002,'#aac2d9',w,4)
 }
 b.detail=false
}
export function iceModels(make,p,id){
 if(id!==3)return
 make('halfCrenel',b=>parapetStone(b,true))
 for(let i=1;i<3;i++)for(let short of [true,false])
  make((short?'halfCrenel':'crenel')+i,b=>parapetStone(b,short,i))
 make('iceFingers',b=>{
  let R=rng(34141)
  for(let i=0;i<6;i++){
   let d=i*.292-.643,h=.287+R()*.673
   b.pole(.07*R(),d,-h,h,.009,i%2?snow:cold,.066+R()*.048,4)
  }
 })
}

