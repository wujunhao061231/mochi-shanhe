import * as T from 'three'
import {PI,TAU,V,mesh,geom,basic,color} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {skin} from '../craft.js'
import {beam,chain,jewel,ovalArc} from './toolkit.js'
const colours=['#ba3420','#117470','#e88729','#eac478','#832f2c','#bf4b20']
const gold='#e2ab48',ox='#783214',red='#b44421',blue='#1f594e'
export function silkModels(make,p,id){
 if(id!==2)return
 make('streamerPole',b=>{
  b.pole(0,0,-49,49.53,.721,ox,.539,7,skin.wood)
  b.pole(0,0,.495,10.791,.291,red,.16,8,skin.wood)
  b.pole(0,0,.094,.772,.694,blue,.371,7)
  for(let y of [1.083,2.203,8.731,9.743,10.94]){
   b.pole(0,0,y,.114,.342,gold,.337,8)
  }
  ovalArc(b,0,11.63,0,1.447,1.394,gold,.093)
  ovalArc(b,0,11.63,0,1.321,1.287,red,.051)
  jewel(b,0,11.638,0,.441,.487,.439,gold,8,4)
  for(let i=0;i<6;i++){
   let a=i*TAU/6
   beam(b,[.34*Math.cos(a),11.64+.34*Math.sin(a),0],[1.36*Math.cos(a),11.64+1.31*Math.sin(a),0],.074,gold,.041,5)
  }
  b.pole(0,0,12.933,1.421,.237,blue,.005,6)
 })
}
function satin(clock){
 let m=basic('#fff',{side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=s=>{
  s.uniforms.windSilk=clock
  s.vertexShader='attribute vec3 hem;varying vec2 satin;varying float luster;uniform float windSilk;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float w=windSilk*2.531;
    float h=hem.x;
    float phi=hem.z;
    float a=sin(.246*h-w+phi);
    float b=cos(.351*h-.789*w+phi);
    float wave=sin(.072*h-.576*w);
    float sway=smoothstep(0.,7.,h);
    float crinkle=.163*sin(h*1.673-1.629*w+hem.y*2.121);
    transformed.x+=sway*(.272*a+.84*wave)+sway*crinkle;
    transformed.z+=sway*(.23*b+.417*wave);
    transformed.y+=sway*(.57*b+.183*a+.163*hem.y*sin(.61*h-w));
    luster=.964+.262*b+.12*a+crinkle;
    satin=hem.xy;
  `)
  s.fragmentShader='varying vec2 satin;varying float luster;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float y=abs(satin.y),d=abs(fract(.197*satin.x+.5)-.5);
    float line=abs(y-.818);
    float g=1.-smoothstep(.012,.043,line);
    float foil=1.-smoothstep(.011,.038,abs(y-.978));
    float medallion=abs((y*.237+d)-.152);
    float check=1.-smoothstep(.01,.031,medallion);
    vec3 n=normalize(cross(dFdx(vViewPos),dFdy(vViewPos)));
    float dotL=abs(dot(n,vec3(.51,.793,.331)));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.571,.122),max(g,max(.914*foil,.473*check)));
    diffuseColor.rgb*=luster*(.741+.538*dotL);
    diffuseColor.rgb+=vec3(.145,.116,.061)*pow(dotL,8.)+.042*y;
  `)
  s.vertexShader='varying vec3 vViewPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
   vViewPos=transformed;
   #include <project_vertex>`)
  s.fragmentShader='varying vec3 vViewPos;\n'+s.fragmentShader
 }
 m.customProgramCacheKey=()=>'satin2'
 return m
}
// Define gestures from station, lateral offset and lift. Transport a pair
// of perpendicular vectors along each spatial curve so turning a corner
// cannot flip the ribbon inside out.
export function flyingSashes({t,scene,at,clear,clock}){
 if(t.id!==2)return
 let mat=satin(clock)
 function sash(lane,table,palette,reach=1,helix=0,stake=true){
  let vs=[],uv=[],rgb=[],ix=[],hem=[]
  let pts=table.map(([s,x,y])=>{
   const q=t.sample(s,x,0,{},lane)
   const p=t.sample(s,0,0,{},lane)
   return V(q.x,p.y+y,q.z)
  })
  let [s,x,y]=table[0],q=t.sample(s,x,0,{},lane)
  q.y=pts[0].y-11.628*reach
  if(stake&&clear.rim(q,1.878*reach))at('streamerPole',q,-q.heading,reach)
  let path=new T.CatmullRomCurve3(pts,false,'centripetal')
  const len=path.getLength(),n=Math.ceil(len/.851)
  const {normals,binormals}=path.computeFrenetFrames(n,false)
  let points=path.getSpacedPoints(n)
  for(let j=0;j<palette.length;j++){
   let hue=color(colours[palette[j]]),b=vs.length/3
   for(let i=0;i<=n;i++){
    let u=i/n,h=u*len,v=j-(palette.length-1)*.5
    let turn=helix+v*.143+h*.097+1.331*Math.sin(.049*h)+.419*Math.cos(h*.176)
    let w=reach*(1.451-.271*j)*smooth(u,0,.059)*(1-smooth(u,.741,1))
    w*=1+.15*Math.sin(.212*h+.61*j)
    let away=reach*v*(1.834+.473*Math.sin(.136*h))*smooth(u,0,.176)
    let theta=helix+Math.sin(.067*h)*1.21+.024*h
    const a=normals[i],c=binormals[i]
    for(let k=-1;k<=1;k++){
     let z=points[i].clone()
     z.addScaledVector(a,Math.cos(turn)*w*k+away*Math.cos(theta))
     z.addScaledVector(c,Math.sin(turn)*w*k+away*Math.sin(theta))
     vs.push(z.x,z.y,z.z);rgb.push(hue.r,hue.g,hue.b)
     uv.push(u,(k+1)*.5);hem.push(h,k,.614*j)
     let p=b+i*3+k+1
     if(i<n&&k<1)ix.push(p,p+1,p+3,p+1,p+4,p+3)
    }
   }
  }
  let g=geom(vs,ix,uv,rgb)
  g.setAttribute('hem',new T.Float32BufferAttribute(hem,3))
  let o=mesh(scene,g,mat)
  o.userData.space='飞天绸带'
 }
 sash(0,[[288,-15,12],[308,-19,7],[331,-12,19],[356,3,22],[379,22,28],[395,24,36],[411,21,41],[423,18,39],[405,16,32],[427,16,29],[459,27,34]],[1,0,3],1.023,.79)
 sash(1,[[539,10,11],[568,21,16],[599,26,9],[618,24,12],[643,18,26],[672,-6,31],[694,-26,17],[713,-29,9],[745,-23,7]],[0,2],1.143,.1)
 sash(0,[[1015,18,13],[1041,28,20],[1062,31,29],[1068,23,33],[1055,13,29],[1057,4,26],[1074,-21,29],[1095,-46,20]],[3,0],1.12,1.661)
 sash(0,[[1649,16,16],[1676,14,10],[1701,18,19],[1720,1,27],[1740,-33,29],[1742,-41,23],[1722,-39,16],[1749,-22,19],[1784,-9,25]],[1,0,3],1.216,.213)
 sash(0,[[4282,-17,11],[4296,-14,9],[4315,-13,11],[4332,-17,12],[4343,-18,19],[4351,-6,27],[4365,33,41]],[1,0],.743,1.93,false)
 sash(4,[[5548,8,13],[5576,10,10],[5612,12,16],[5644,-7,22],[5667,-16,15],[5692,-14,9],[5723,-14,9],[5747,-18,5],[5788,-11,5],[5803,-13,12]],[0,3,1],1.173,2.37)
 sash(4,[[5821,8,9.6],[5845,14,7],[5861,16,11],[5898,4,18],[5922,-13,20],[5944,-21,9]],[1,2],.861,-1.31)
 sash(0,[[6103,16,17],[6144,23,28],[6181,19,31],[6198,-11,32],[6219,-20,27],[6238,-16,22],[6264,4,19],[6293,29,11],[6334,32,13]],[1,0,3],1.368,1.42)
}
