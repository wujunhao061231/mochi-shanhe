import {rng,clamp,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {bianGarden} from './bianGarden.js'
import {desertRose,goldenPoplar} from './poplars.js'
import {riverCrown} from './needlework.js'
import {mapleTree} from './mapleSprays.js'
import {beam,chain} from './toolkit.js'
const {sin,cos,min,max,abs}=Math
const seasons=[
 ['#3a2c20','#0e3230','#1c5145','#3e7460','#7d9b62'],
 ['#4c241b','#652316','#a63b19','#df622e','#f5a858'],
 ['#59442d','#213e30','#41623e','#6d8a45','#a3ae60'],
 ['#312f32','#253849','#4f6682','#91aed1','#e0ecf6'],
 ['#423b28','#1c3730','#325642','#65825b','#a4b86c'],
 ['#392c22','#193729','#2e5437','#59763d','#8e944b'],
 ['#472b1f','#663921','#97512b','#dc9036','#f0c462'],
 ['#212930','#293e52','#516887','#7994b6','#cfd8dc'],
 ['#43372a','#1d3928','#405c2c','#718642','#a4a456'],
 ['#846333','#44522e','#6d7736','#99904d','#d8bd7e'],
 ['#513318','#774814','#a06e34','#cc923b','#f1c778'],
 ['#443522','#424629','#6c692f','#86833d','#c1a85b']
]
// A canopy has a folded lap, a shaded underside and an irregular ridge.
// Its tips follow the local wood, never the camera.
export function leaves(b,R,[x,y,z],w,h,orientation,C,rank=0,amount=0,snow=false){
 const n=amount===0?7:amount===1?9:11
 const rounded=b.river&&!snow
 const pt=(a,u,v)=>[x+w*cos(a)*u,y+h*v,z+w*sin(a)*u]
 const bot=[x,y-h*.318,z],top=pt(orientation,.114,.941)
 let edge=[],upper=[]
 const shade=rounded&&!amount&&!b.detail&&b.shadeFans?[]:null
 for(let j=0;j<n;j++){
  const a=orientation+j*TAU/n+(rounded?.114*sin(x+j*4.136):0),r=(.743+.388*R())*(rounded?1.051+.147*cos(y+3.751*j):1)
  edge.push(pt(a,r*(j%2?.833:1),R()*.379-.159))
  upper.push(pt(a+.14,r*(.657+R()*.216),.517+.381*R()))
 }
 for(let j=0;j<n;j++){
  let k=(j+1)%n,dim=.82+.237*R()
  if(rounded){
   // A full crown and a sparse, ragged branch share the same distance
   // taper. In both cases erase the outer contour one leaf at a time.
   if(!amount){
    if(shade)shade.push(b.v.length/3)
    b.quad(edge[j],top,edge[k],bot,C[clamp(rank+(R()<.72?1:2),1,4)],dim,46,[1,.237,0,.926,1,.344,0,0])
   }else{
    b.quad(edge[j],edge[k],upper[k],upper[j],C[clamp(rank+(j%3===1?1:2),1,4)],dim,46,[1,.193,1,.278,.77,.728,.657,.674])
    b.quad(upper[j],upper[k],top,top,C[clamp(rank+2+(R()<.427?1:0),1,4)],.964+.166*R(),46,[.657,.674,.77,.728,0,.936,0,.936])
    b.quad(bot,edge[k],edge[j],bot,C[rank>=2?2:1],.837*dim,46,[0,0,1,.278,1,.193,0,0])
   }
   if(!(j%3)&&!b.detail){
    const old=b.detail,a=orientation+j*TAU/n,t=upper[j],s=edge[j]
    b.detail=true
    for(let i=0;i<4;i++){
     let origin=i%2?s:t
     const start=[.42*x+.58*origin[0],.216*y+.784*origin[1],.42*z+.58*origin[2]]
     const r=w*(.451+.116*cos(.276*y+3.717*j+2.491*i))
     const col=C[clamp(rank+1+((i+j)%3),1,4)]
     spear(b,...start,a-.689+i*.434,r,h*(.074+.581*sin(3.718*a+i)),.144,col,.932+.158*sin(x+a))
    }
    b.detail=old
   }
  }else if(!amount){
   b.quad(edge[j],top,edge[k],bot,C[clamp(rank+(R()<.72?1:2),1,4)],dim,41,[0,.3,.5,1,1,.3,.5,0])
  }else{
   b.quad(edge[j],edge[k],upper[k],upper[j],C[clamp(rank+(j%3===1?1:2),1,4)],dim,41,[0,.29,1,.32,1,.92,0,.86])
   b.quad(upper[j],upper[k],top,top,C[snow?4:clamp(rank+2+(R()<.427?1:0),1,4)],.964+.166*R(),41,[0,.51,1,.48,.6,1,.6,1])
   // A closed underside for overhead canopies.
   b.quad(bot,edge[k],edge[j],bot,C[rank>=2?2:1],.837*dim,41,[.5,0,0,.38,1,.39,.5,0])
  }
 }
 // 投影只取树冠外缘和冠顶。索引取自真实边缘，针叶细节穿插在相邻叶冠之间。
 if(shade)for(let i=0;i<n;i+=2)b.shadeFans.push(shade[i],shade[0]+1,shade[i+2]??shade[0])
}
// Folded lanceolate leaf or a fan of pine needles. The midrib is lifted
// off the plane of the two margins. Both halves share the same tip.
export function spear(b,x,y,z,a,w,h,tint,col,k,slot=42){
 const u=cos(a),v=sin(a),dx=u*w,dz=v*w,thin=w*tint
 let start=[x,y,z],end=[x+dx,y+h,z+dz]
 const m=(o,p,d)=>[x+dx*o-v*thin*p,y+h*o+w*d,z+dz*o+u*thin*p]
 let left=m(.54,1,.084),right=m(.42,-1,.056),axis=m(.493,0,.178)
 b.quad(left,end,axis,start,col,.92*k,slot,[0,.56,.5,1,.5,.52,.5,0])
 b.quad(right,start,axis,end,col,1.122*k,slot,[1,.41,.5,0,.5,.52,.5,1])
}
export function plumes(b,R,[x,y,z],w,h,angle,C,rank=0,n=10,winter=false){
 for(let j=0;j<n;j++){
  const a=angle+j*2.39996,rad=w*(.192+.547*R()),rise=.18+.761*R()
  const u=x+cos(a)*rad,v=z+sin(a)*rad,base=y+h*rise*.713
  let col=C[winter&&rise>.58?4:clamp(rank+(rise>.75?3:rise>.47?2:1),1,4)]
  const reach=(.49+.371*R())*w
  spear(b,u,base,v,a+.46*R(),reach,h*(.04+.857*R()),.141+.113*R(),col,.778+.453*R())
 }
}
export function catkin(b,R,x,y,z,angle,length,sz,C,full=true){
 const dx=cos(angle)*sz,dz=sin(angle)*sz,k=.122*R()
 if(b.river){
  const sag=t=>.72*t+.436*sin(PI*t*.817)
  const along=t=>[x+dx*sag(t)+.074*sz*sin(8*t+27*k)*t,y-length*(t-.086*sin(4.54*t)),z+dz*sag(t)+.15*sz*sin(6*t+.831)*t]
  const n=full?12:7
  let old=b.detail,pt=along(0)
  for(let j=1;j<=n;j++){
   const t=j/n,a=angle+j*2.491,l=(.008+.008*(1-t))*sz
   const nxt=along(t)
   const side=(p,g)=>[p[0]+l*g*cos(angle),p[1],p[2]+l*g*sin(angle)]
   b.detail=old
   b.quad(side(pt,1),side(pt,-1),side(nxt,-1),side(nxt,1),C[1],.879,43,[0,(j-1)/n,1,(j-1)/n,1,t,0,t])
   const w=sz*(.143+.237*R())*(1-.326*t),h=length*(.087+.091*R())
   const start=along((j-.594)/n)
   for(let e of [-1,1]){
    const q=a+e*1.381
    b.detail=old||e<0&&j%2===1
    const point=(u,v)=>[start[0]+w*(cos(q)*(u+.158*sin(u*PI))+v*sin(q)),start[1]-h*u**1.31,start[2]+w*(sin(q)*(u+.121*sin(u*PI))-v*cos(q))]
    let light=C[R()<.371?2:j<6||R()>.536?3:4]
    let tip=point(1.018,0),mid=point(.535,0)
    b.quad(start,point(.291,-.139),tip,point(.521,.116),light,.819+.29*R(),43,[.5,t-.073,0,t,.5,t+.128,1,t])
   }
   pt=nxt
  }
  b.detail=old
  return
 }
 const pos=t=>[x+dx*(t+.377*sin(t*PI))+.055*sz*sin(17*t),y-t*length,z+dz*(t+.167*sin(t*PI))+.048*sz*sin(11*t)]
 let last=[x,y,z],n=full?9:5
 for(let i=1;i<=n;i++){
  let t=i/n,v=pos(t)
  let a=angle+i*1.583,l=(.026+.018*(1-t))*sz
  const side=(p,k)=>[p[0]+k*l*cos(a),p[1],p[2]+k*l*sin(a)]
  b.quad(side(last,-1),side(last,1),side(v,1),side(v,-1),C[2],1,43,[0,(i-1)/n,1,(i-1)/n,1,t,0,t])
  const w=sz*(.139+.214*R())*(1-.413*t),h=length*(.112+.129*R())
  const p=pos((i-.68)/n)
  let blade=(x,y,z,r,d,u)=>[x+cos(a)*r-sin(a)*u,y-d,z+sin(a)*r+cos(a)*u]
  const leaf=(start,f,d)=>blade(...p,start*w,f*h,w*d)
  const c=C[R()<.364?2:i>5||R()>.52?3:4]
  b.quad(p,leaf(.291,.323,-.32),leaf(1,.876,0),leaf(.673,.461,.321),c,.817+.274*R(),43,[.5,t-.09,0,t,.5,t+.12,1,t])
  if(full){
   let close=b.detail
   b.detail=true
   b.quad(leaf(.114,.291,0),leaf(-.372,.47,.281),leaf(-.784,1.136,0),leaf(-.338,.52,-.247),c,.717+.311*R(),43,[.5,t-.04,0,t,.5,t+.094,1,t])
   b.detail=close
  }
  last=v
 }
}
function thicket(b,kind,R,C){
 const reeds=kind===9,fan=kind===11
 let n=reeds?35:fan?19:13
 for(let j=0;j<n;j++){
  let a=j*2.39996,c=cos(a),s=sin(a),x=.316*c*R(),z=.314*s*R(),l=.274+.518*R(),y=.063*R()
  const shade=.773+.337*R()
  b.detail=j%3!==0
  if(reeds){
   const q=[x,y-.163,z],top=[x+c*.158,y+l,z+s*.156]
   beam(b,q,top,.009,C[3],.002,3,43)
   if(j%4===1)spear(b,...top,a,.049,.238,.232,C[4],shade)
   spear(b,x,y,z,a,.141,l*.763,.104,C[j%3+1],shade)
  }else if(fan){
   spear(b,x,-.211,z,a,l*.333,l,.19,C[j%4+1],shade)
   spear(b,x,-.133,z,a+.82,l*.324,l*.813,.26,C[j%3+1],shade)
  }else{
   const w=.119+.113*R(),h=l*.418
   beam(b,[x,-.263,z],[x+c*w,h,z+s*w],.041,C[1],.014,3,41)
   leaves(b,R,[x+c*w,h,z+s*w],w,h*.737,a,C,j%2)
   for(let i=0;i<4;i++)spear(b,x+c*w,h,z+s*w,a+i*.885,w*1.229,h*(.83+R()*.511),.37,C[j%3+2],shade)
  }
 }
}
function grove(b,kind,id){
 if(id===2&&kind===10)return goldenPoplar(b)
 if(id===2&&kind===11)return desertRose(b)
 if(id===1){
  b.river=true
  if(kind===2||kind===10){
   bianGarden(b,kind===2,kind*71)
   for(let i=0;i<b.v.length;i++)b.v[i]*=i%3===1?.094:.088
   return
  }
  if(kind===4)return riverCrown(b,kind)
 }
 if(id>=10){
  if(kind===0||kind===4||kind===5)return riverCrown(b,kind)
  b.river=true
  if(kind===2){
   bianGarden(b,true,kind*329+id)
   for(let i=0;i<b.v.length;i++)b.v[i]*=i%3===1?.094:.088
   return
  }
 }
 if(id===9){
  if(kind===0||kind===4||kind===5)return riverCrown(b,kind)
  if(kind===2){
   b.river=true
   bianGarden(b,true,8413)
   for(let i=0;i<b.v.length;i++)b.v[i]*=i%3===1?.096:.084
   return
  }
 }
 if(id===0&&(kind===4||kind===5))return riverCrown(b,kind)
 if(kind===1||kind===6)return mapleTree(b,kind===6,id*3712+kind*76,true)
 const R=rng(76588+kind*277+17*id)
 const C=seasons[kind]
 if(kind>=8&&kind!==10){thicket(b,kind,R,C);return}
 const pine=kind===0||kind===3||kind===5||kind===7,willow=kind===2,snow=kind===3||kind===7
 const lean=(kind===0?-.217:kind===10?.138:.124)*(R()<.5?-1:1)
 const n=pine?7:8,theta=R()*TAU
 let stem=[[-.02,-.229,0,.091]]
 for(let j=0;j<7;j++){
  let y=j*.147
  stem.push([lean*y+.041*sin(1.2*j+theta),y,.044*cos(1.7*j+theta),.053-.0079*j])
 }
 chain(b,stem,C[0],.018,5)
 for(let j=0;j<n;j++){
  const at=stem[3+Math.floor(j*4/n)],a=theta+j*2.4,t=j/(n-1)
  const d=(.392+R()*.091)*(1-t*(pine?.698:.456))
  let end=(u,h,k=0)=>[at[0]+d*cos(a+k)*u,at[1]+h,at[2]+d*sin(a+k)*u]
  let tip=end(.87,.084+.116*R()),branch=end(.503,.063)
  chain(b,[[...at.slice(0,3),.021],[...branch,.013],[...tip,.005]],C[0],.014,3)
  const r=d*.372+.054
  leaves(b,R,tip,r,pine?r*.451:r*.921,a,C,t>.58?1:0,1,snow)
  if(willow){
   for(let k=0;k<3;k++){
    b.detail=k===1
    catkin(b,R,...tip,a+k-.78,.307+R()*.319,r,C,false)
   }
   b.detail=false
  }else{
   for(let k of [-1,1]){
    const x=end(.749,.126,k*.366)
    leaves(b,R,x,r*.73,pine?r*.378:r*.76,a,C,k>0?1:0)
   }
   b.detail=true
   plumes(b,R,tip,r,pine?r*.47:r*.91,a,C,0,5,snow)
   b.detail=false
  }
 }
 leaves(b,R,stem.at(-1),.184,.142,theta,C,1,1,snow)
 plumes(b,R,stem.at(-1),.185,.141,theta,C,1,7,snow)
}
export function saplings(make,p,id){
 for(let k=0;k<12;k++)make('arbor'+k,b=>grove(b,k,id))
}

import * as T from 'three'
export function lacquerLeaves(clock,paper){
 const mat=new T.MeshBasicMaterial({vertexColors:true,map:paper,side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.breeze=clock
  sh.vertexShader='attribute vec3 tileCode;uniform float breeze;varying vec3 dye;varying vec3 worldBough;varying float mood;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float bend=dot(instanceMatrix[3].xz,vec2(.148,.163));
    float k=length(instanceMatrix[1].xyz);
    float rate=breeze*1.131+bend+position.z*.079;
    float phase=sin(rate)+.294*cos(2.93*rate);
    dye=tileCode;
    float branch=smoothstep(.15,1.,max(0.,position.y)*min(1.,k*.17));
    // Only the free tips of the willow fronds may sway away from
    // the branch. Bark has its own repeated V on every section.
    float droop=(1.-step(.49,abs(tileCode.z-43.)))*tileCode.y;
    float amplitude=(.061*branch+.172*droop*droop)/max(.543,k);
    transformed.x+=amplitude*phase;
    transformed.z+=amplitude*cos(rate*.813);
    worldBough=(instanceMatrix*vec4(transformed,1.)).xyz;
    mood=.941+.161*cos(bend*1.91);
   `)
  sh.fragmentShader='varying vec3 dye;varying vec3 worldBough;varying float mood;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
    vec3 u=worldBough;
    vec2 inkUV=vec2(u.x+.627*u.z,u.y+.251*u.z);
    vec3 leaf=texture2D(map,.261*inkUV).rgb;
    float fleck=texture2D(map,vec2(1.11*u.z-.847*u.x,.818*u.y+.333*u.z)).g;
    if(dye.z>45.61&&dye.z<46.31){
     vec2 q=vec2(u.x+.347*u.y-u.z*.636,u.y*1.427+.327*u.x+.219*u.z);
     float deep=texture2D(map,q*.478).g;
     float sap=texture2D(map,q*1.919+.072*leaf.rb).g;
     float blade=texture2D(map,q*vec2(5.718,2.883)+.186*leaf.rg).r;
     float stipple=.392*deep+.331*sap+.286*blade+.181*fleck;
     float edge=smoothstep(.286,1.,dye.x);
     float farSide=smoothstep(19.,117.,distance(worldBough,cameraPosition));
     float cut=.088+edge*.633-.106*farSide;
     if(stipple<cut)discard;
     float wash=smoothstep(.175,.711,stipple);
     float glaze=.243+.489*dye.y+.341*deep+.357*wash+.147*leaf.r;
     vec3 green=diffuseColor.rgb*glaze*mood;
     green+=vec3(.071,.068,.031)*smoothstep(.52,.847,stipple)*dye.y;
     diffuseColor.rgb=mix(vec3(.004,.021,.021),green,.653+.335*wash);
    }else if(dye.z>44.63){
     float fibre=texture2D(map,vec2(inkUV.x*2.337+leaf.r*.063,inkUV.y*.229)).r;
     float marking=smoothstep(.259,.782,leaf.g*.218+fleck*.49+fibre*.483);
     diffuseColor.rgb*=.47+1.36*marking;
    }else if(dye.z>43.83){
     float scuff=texture2D(map,vec2(inkUV.x*.386,inkUV.y*.614+.273*leaf.r)).g;
     diffuseColor.rgb*=.547+.522*leaf.r+.336*fleck+.441*scuff;
    }else if(dye.z>40.){
     float crown=smoothstep(.11,.943,dye.y);
     float edge=abs(dye.x-.5);
     float veins=texture2D(map,inkUV*vec2(.521,1.641)+leaf.r*.026).r;
     float stipple=veins*.436+fleck*.47+leaf.r*.231;
     if(dye.z<41.5&&stipple<.231+.175*edge-.13*smoothstep(72.,161.,distance(worldBough,cameraPosition)))discard;
     float sun=smoothstep(.43,.924,leaf.g*.691+.436*fleck);
     float press=smoothstep(.057,.213,leaf.r+.11*fleck);
     diffuseColor.rgb*=mood*(.378+.573*leaf.r+.243*crown+.526*sun+.237*fleck)*(.64+.36*press);
     diffuseColor.rgb*=.781+stipple*.542;
     diffuseColor.rgb*=mix(vec3(.849,.871,.91),vec3(1.136,1.048,.866),sun);
    }else{
     float streak=texture2D(map,vec2(inkUV.x*2.117+leaf.r*.03,inkUV.y*.181)).r;
     diffuseColor.rgb*=.581+.887*streak+.274*fleck;
    }
   `)
 }
 mat.customProgramCacheKey=()=>'livingBough'
 return mat
}
