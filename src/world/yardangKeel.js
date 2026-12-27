import {vessels} from '../mirage.js'
import {ironLayers} from './ochreSpan.js'
import {buildPart} from './movingPart.js'
import {rng,smooth} from '../data.js'
import {TAU} from '../util.js'
const {abs,sin,cos,max,min}=Math
const deltas=[0,.152,.215,.317,.366,.427,.465,.519,.603,.679,.694,.753,.801,.856,.882,.907,.963,.978,1]
const crumbs=[.291,.073,-.018,-.034,.059,.027,-.081,-.021,.054,.023,.018,.043,.089,.016,.013,.063,.041,.009,-.112]
const beds=['#a65534','#d28753','#bb6446','#c68150','#eba569','#bd6d48','#ae5631','#b85d3d','#eb9d65','#b06042','#d58b54','#eca059','#d08244','#a75137','#b36644','#ca8150','#eca86b','#ffd784','#fbc773']
// Windward tips remain nearly upright. The long, fluted backs shear
// away into the sand. Build one ring at a time, joining the plates
// around both ends. A smaller blade rides behind the main one.
function keel(b,seed,x0,z0,w,d,h){
 const R=rng(14213+32*seed)
 const twist=R()*.211-.113,az=4.618*R(),n=x0?41:81
 const u=[]
 for(let i=0;i<n;i++){
  let theta=(i+.483*R())/n*TAU
  let x=cos(theta),z=sin(theta)
  let carve=.479*sin(theta*5+az)+.273*cos(theta*9+az)+.521*sin(theta*17)
  u.push({a:theta,u:x,v:z,e:carve,h:.017*cos(theta*6+az)+.069*x+.029*cos(3*theta)+.009*(R()-.5)})
 }
 let rows=deltas.map((f,j)=>{
  let taper=1-.162*f-.095*smooth(f,.832,1)
  return u.map(q=>{
   let a=q.a,m=q.u,t=q.v
   const inlet=.076*sin(4*a+az)+.121*sin(7.3*a+3.712)+.051*cos(28*a+az)
   let x=m*(taper+.061*q.e+.626*crumbs[j])+.166*f-.213*(1-f)*(1-m)
   let z=t*(taper+.126*q.e+inlet+crumbs[j])*(1+.226*m)+.038*sin(f*11.81+a)
   let y=f+q.h+.008*cos(f*9.383+q.a*3.28)
   y-=f*f*(.147*(1.37-m)+.316*smooth(-m,.16,1))
   let v=.125*cos(j*.9+3*a)+.288*R()
   return [x0+x*w+v,y*h-4.47,z0+d*z+x*twist*d+v]
  })
 })
 for(let i=0;i<n;i++){
  let k=(i+1)%n,light=.927+.127*R()+.137*u[i].v+.042*u[i].e
  for(let j=0;j+1<rows.length;j++){
   let a=rows[j],p=rows[j+1]
   let shade=light*(.963-.897*(crumbs[j+1]-crumbs[j])+.023*R())
   b.quad(a[i],p[i],p[k],a[k],beds[j],shade)
  }
  let top=rows.at(-1),knot=[x0+w*.36,h*.847-4.37,z0+twist*d*.49]
  b.quad(top[i],top[k],knot,knot,beds.at(-1),light+.131)
 }
}
function hull(o,i){
 return buildPart(o,'windKeel'+i,b=>{
  let s=i+17
  keel(b,s,0,0,14.97,4.44,12.93)
  keel(b,34+s,4.1,1.44,7.37,3.621,13.762+i*.841)
  keel(b,62+s,-10.09,-1.174,7.212,4.036,9.467)
  if(i%2)keel(b,78+s,9.731,-3.327,6.431,2.927,11.601)
  if(i>1)keel(b,98+s,-1.461,3.317,5.769,2.887,10.771)
  // Golden clay with violet undertones in the shade. Interrupt the
  // bright band at the crumbly ends of the shale.
  for(let j=0;j<b.c.length;j+=3){
   const x=b.v[j],y=b.v[j+1],z=b.v[j+2]
   let stratum=.984+.116*sin(y*.986+x*.031+sin(z*.591))+.078*cos(y*2.761+x*.484+z*.27)
   let gold=.068*sin(.471*x-.577*y+.286*z)+.062*cos(.594*z+1.778)
   let top=smooth(y,-2.82,9.7)
   let over=.081+.211*smooth(cos(x*.37-y*.194+z*.481),-.54,.72)
   b.c[j]=over*b.c[j]+(.514+.127*top+gold)*stratum
   b.c[j+1]=over*b.c[j+1]+(.226+.111*top+gold*.597)*stratum
   b.c[j+2]=over*b.c[j+2]+(.106+.051*top+gold*.276)*stratum
  }
 },o.silt,316)
}

export function rockShips(o){
 let {t,clear,terrain}=o
 if(t.id!==2)return
 o.silt=ironLayers(o)
 const R=rng(233176),fleet=Array.from({length:4},(_,i)=>hull(o,i))
 const paths=vessels.map(v=>({b:t.sample(v.s),v,x:cos(v.yaw),z:-sin(v.yaw)}))
 const used=[]
 function deploy(s,lateral,length,width,height,yaw,variant){
  let c=t.sample(s,lateral),a=cos(yaw),b=-sin(yaw)
  c.y=terrain.at(c.x,c.z)
  if(c.y>t.sample(s).y+22||c.y<0)return
  for(let p of used){
   let dx=p.x-c.x,dz=p.z-c.z
   if(Math.hypot((a*dx+b*dz)/(16*(p.l+length)),(b*dx-a*dz)/(6.1*(width+p.w)))<.83)return
  }
  for(let i=-3;i<=3;i++){
   let dx=i*6.97*length
   let u=c.x+a*dx,v=c.z+b*dx
   if(!clear.rim({x:u,y:c.y,z:v},width*8.59+1.86))return
   for(let path of paths){
    let x=u-path.b.x,z=v-path.b.z
    if(abs(x*path.z-z*path.x)>(13.1*path.v.size+8.53*width))continue
    let d=max(0,abs(x*path.x+z*path.z)-30.721*path.v.size)
    let base=path.b.y+path.v.h-7.31*path.v.size-2.781+16.1*smooth(d,34,104)
    height=min(height,(base-c.y)/13.67)
   }
  }
  if(height<.233)return
  o.at(fleet[variant],c,yaw,length,min(height,.69+length*.68),width)
  used.push({x:c.x,z:c.z,l:length,w:width})
 }
 // Several aligned ridges form a bank. Leave a gap looking toward
 // the torch tower and another where the caravan turns back.
 for(let k of [-1,1]){
  for(let [s,x,n,yaw] of [[6173,74,3,1.19],[6261,54,6,1.084],[6264,88,8,1.088],[6418,62,6,.998],[6534,89,5,1.063],[6569,45,4,.931],[6639,63,4,.98]]){
   for(let i=0;i<n;i++){
    let length=.626+.821*R(),width=.873+.59*R()
    deploy(s+i*24.891+R()*6,k*(x+12*R()),length,width,(.827+R()*.956)*(x>67?1.223:1),yaw+.121*(R()-.5),(R()*4)|0)
   }
  }
 }
 for(let [s,x,a,l,h] of [[6187,31,1.348,.731,.782],[6241,34,1.557,.917,.921],[6312,-38,1.02,.674,.54],[6338,32,1.155,.723,.987],[6416,26,1.2,.613,.649],[6509,-31,.98,.763,1.012],[6597,25,.96,.621,.731],[6634,29,.98,.657,.497],[6669,-34,.932,.619,.821]]){
  deploy(s,x,l,l*.97,h,a,Math.floor(R()*4))
 }
}
