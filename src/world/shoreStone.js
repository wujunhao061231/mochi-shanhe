// 花岗岩海蚀岸。岩壁的晶粒、墨线沿世界坐标取样；纵向皴纹不因礁台高度拉长。
// 顶台供松与珊瑚扎根，脚下分成几片略错位的石理，潮痕在同一水位处交会。
import * as T from 'three'
import {TAU,PI,basic} from '../util.js'
import {rng,smooth} from '../data.js'
const {abs,cos,sin,sign}=Math
const strand=['#455554','#646458','#737862','#929175','#6e8051','#8b9571']
const reef=['#153535','#254646','#497678','#9a957a','#aeb37e','#77976e']
const shelf=['#1e3944','#355961','#467072','#5c8480','#9e9f7d','#718e63']
const brine=['#375150','#555f5b','#797867','#a49980','#697956','#859167']
export function shoreStone(b,kind){
 const tall=kind>=0,deep=kind< -1,base=deep?0:tall?-.144:-.206
 let root=tall?[.06,.413,-.474,.156][kind%4]:0
 const crestZ=tall?.021:0
 const R=rng(6372+kind*148)
 const t=deep?(kind===-2?shelf:reef):kind===-1?brine:strand
 function slice(x,z,r,d,y,h,lean,slant,spin,n,main=false){
  const crack=.736*R(),warp=(R()-.5)*.18
  const phi=TAU*R(),ratio=tall&&main?.826:.687
  const ring=Array.from({length:n},(_,i)=>{
   let a=(i+(R()-.5)*.556)*TAU/n
   const crest=.072*sin(3*a+phi)+.046*cos(6*a-phi)+.052*R()
   let rift=i%11===2?.102+R()*.147:i%7===1?.092:0
   const cut=u=>sign(u)*abs(u)**ratio
   return [cut(cos(a)),cut(sin(a)),crest,rift,a,.17*R()-.086]
  })
  const contour=main?[
   [0,.992],[.14,.952],[.291,.94],[.462,.841],[.489,.773],[.532,.874],[.648,.858],[.771,.813],
   [.796,.748],[.814,.752],[.841,.803],[.913,.714],[.961,.61],[.987,.515],[1,deep?.439:.296],[1,.001]
  ]:[[0,.99],[.384,.885],[.643,.864],[.686,.723],[.724,.798],[.878,.743],[.951,.611],[.996,.411],[1,.051],[1,0]]
  let old
  for(let j=0;j<contour.length;j++){
   const [u,belt]=contour[j],rise=sin(PI*u),wave=smooth(u,.358,.959)
   const row=ring.map(([X,Z,F,g,a,soil],i)=>{
    const bend=.067*sin(1.537*a+u*5.83+phi)+.027*cos(a*5.11+u*9.624+crack)
    const split=.77+.151*sin(a*3+phi)+.159*cos(u*3.74+a*7.15)
    const W=belt*(.874+F+soil*.52-g+bend*rise+.049*(R()-.5)+wave*(split-.76)*.321)
    const cut=rise*(.052*cos(phi+a*2.41+u*3.717)+.041*sin(u*3.214+a*4.34)+warp*.61*Z+F*.064)
    const ax=(X+.126*Z)*r*W,az=(Z-.127*X)*d*W
    const px=x+lean*u+.072*r*sin(5.18*u)*rise,py=z+slant*u+.052*d*sin(4.51*u+phi)*rise
    return [px+ax*cos(spin)+az*sin(spin),y+h*(u+cut),py+az*cos(spin)-ax*sin(spin)]
   })
   if(old)for(let i=0;i<n;i++){
    let k=(i+1)%n,[X,Z,F,g,a,soil]=ring[i]
    const notch=contour[j-1][1]<belt
    const ledge=contour[j-1][1]-belt>.051
    const scatter=sin(a*2.71+soil+phi)+.823*cos(a*7.41+.46*phi+u*1.82)
    let color=g>.178?t[1]:u>.991?t[4]:u>.848&&scatter>.436?t[5]:ledge&&scatter<-.18?t[3]:g>.093||scatter<-.71?t[1]:t[2]
    const light=.967+.121*cos(spin-a-.698)+.157*wave+.242*F+.497*soil-(notch?.011:0)
    b.quad(old[i],old[k],row[k],row[i],color,light)
   }
   old=row
  }
 }
 const seed=R()*TAU
 slice(0,0,tall?.912:.935,tall?.846:.916,base,(tall||deep?1:.786)-base,root,crestZ,seed,tall?34:deep?19:23,true)
 let n=tall?8:deep?2:5
 for(let j=0;j<n;j++){
  let a=seed+TAU*(j+.317*R())/n
  const q=.463+.256*R(),x=cos(a)*q,z=sin(a)*q
  const h=tall?.534+.573*R():deep?.628+.32*R():.335+.613*R()
  const f=.296+.316*R()
  slice(x,z,f,.44,base,h,root*h-.117*x,-.124*z,seed+.53*R(),tall?15:11)
 }
}
export function graniteSea(map){
 const m=basic(0xffffff,{map,side:T.DoubleSide,vertexColors:true})
 m.onBeforeCompile=sh=>{
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',`
   vec3 p=siteXYZ*.0814;
   vec3 n=normalize(cross(dFdx(siteXYZ),dFdy(siteXYZ)));
   vec3 w=n*n;w*=w;w/=max(.001,dot(w,vec3(1.)));
   vec2 edge=vec2(p.x+p.z*.741,p.y*.673-.071*p.z);
   vec3 v=texture2D(map,edge*.473).rgb;
   vec2 weld=v.rg*.212;
   vec3 aa=texture2D(map,p.zy*vec2(.759,.731)+weld).rgb;
   vec3 bb=texture2D(map,p.xy*vec2(.85,.791)+weld).rgb;
   vec3 cc=texture2D(map,p.xz*vec2(.982,.761)+weld).rgb;
   vec3 fibre=aa*w.x+bb*w.z+cc*w.y;
   float sharp=texture2D(map,vec2(p.x*3.9-p.z*4.86,p.y*2.45+.37*p.z+fibre.g*.296)).g;
   float fall=abs(cos(edge.y*4.346+edge.x*.733+v.b*2.214+fibre.r));
   float crack=1.-smoothstep(.011,.034+fwidth(fall),fall);
   float scratch=1.-smoothstep(.116,.243,fibre.g*.73+sharp*.254);
   float wash=.483+.431*fibre.g+.561*v.g+sharp*.489;
   vec2 inkUv=vec2(edge.x*2.738,edge.y*.532+.364*edge.x+.17*fibre.r);
   vec3 rake=texture2D(map,inkUv+.32*v.xy).rgb;
   float strata=texture2D(map,edge*vec2(.932,6.851)+fibre.rg*.141).r;
   wash*=.736+.219*rake.r+.241*strata;
   wash=clamp(wash,.556,1.413);
   float close=1.-smoothstep(39.,133.,length(cameraPosition-siteXYZ));
   float green=smoothstep(.3,.79,abs(n.y))*(.11+.92*fibre.g);
   vec3 tideEdge=mix(vec3(.85,1.046,1.119),vec3(1.143,1.016,.823),smoothstep(.137,.79,v.r));
   vec3 chalk=vec3(1.21,1.218,1.087);
   vec3 paper=diffuseColor.rgb*tideEdge*wash+vec3(.029)*sharp;
   paper*=1.-crack*(.065+.11*close)-.147*scratch*close;
   paper+=vec3(.027,.024,.013)*smoothstep(.315,.721,fibre.g)*close;
   paper=mix(paper,paper*vec3(.887,1.012,.726),green*.724);
   float tide=siteXYZ.y+2.+.224*sharp+.258*fibre.r;
   paper*=1.-.453*(1.-smoothstep(-.078,.874,tide))*smoothstep(-5.,-1.3,tide);
   diffuseColor.rgb=mix(paper,chalk,.27*(1.-smoothstep(.017,.372,abs(tide))));
  `)
 }
 m.customProgramCacheKey=()=>'tide-cliff-2'
 return m
}
