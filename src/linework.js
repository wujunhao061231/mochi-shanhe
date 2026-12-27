// The timekeeper, camera and tyre sampler all measure the same chainage.
// Turn selected edges without stretching them. Two low-frequency heading
// corrections close the resulting path at exactly the old end point.
// The heading correction has zero slope and curvature at both ends.
const {cos,sin,abs,max,PI,ceil,floor,hypot}=Math
export const fuchunBends=[
 [278,801,[398,120,0.337],[463,125,-0.153],[556,122,-0.287],[700,101,-0.378]],
 [1845,2397,[1968,91,-0.113],[2108,92,0.183],[2261,127,-0.24]],
 [3160,3641,[3260,100,0.018],[3339,124,0.413],[3412,132,0.261],[3548,93,0.384]],
 [4040,4441,[4128,88,0.314],[4291,118,0.246],[4353,88,-0.296]],
 [4469,4818,[4609,103,0.147],[4713,74,-0.14]],
 [5792,6506,[5925,133,0.201],[6028,98,0.385],[6109,109,-0.088],[6356,113,0.022],[6359,147,-0.284]]
]
export const lean=(s,j,w)=>{
 if(s<=j-w||s>=j+w)return 0
 const h=(s-j)/w
 return (1-h*h)**3
}
export function bendLine(rows,step,plan,inspect=false){
 for(const [start,end,...swings] of plan){
  const a=ceil(start/step),b=floor(end/step)
  let z0=rows[b].z,x0=rows[b].x
  let offset=0,hinge=0,fit=0,shift=0
  const work=[]
  for(let i=a;i<b;i++){
   const p=rows[i],q=rows[i+1],s=step*(i+.5),u=(s-start)/(end-start)
   let bow=sin(PI*u)**3,h=0
   for(let [station,w,length] of swings)h+=lean(s,station,w)*length
   work.push({q,h,g:bow,m:bow*cos(PI*u)*2,x:q.x-p.x,z:q.z-p.z})
  }
  for(let trial=0;trial<9;trial++){
   let ax=0,az=0,bx=0,bz=0,cx=0,cz=0
   for(let {q,h,g,m,x,z} of work){
    const t=h+offset*g+hinge*m,c=cos(t),s=sin(t)
    const dx=x*c-z*s,dz=x*s+z*c
    cx+=dx-x;cz+=dz-z
    ax-=dz*g;az+=dx*g
    bx-=dz*m;bz+=dx*m
   }
   fit=hypot(cx,cz)
   if(fit<1e-9)break
   const det=ax*bz-az*bx
   if(abs(det)<1e-9)return false
   offset+=(cz*bx-cx*bz)/det
   hinge+=(cx*az-cz*ax)/det
  }
  if(!(fit<.00001))return false
  let u=rows[a]
  for(let {q,h,g,m,x,z} of work){
   const t=h+offset*g+hinge*m,c=cos(t),s=sin(t)
   const px=u.x+x*c-z*s,pz=u.z+x*s+z*c
   if(inspect)shift=max(shift,hypot(px-q.x,pz-q.z))
   q.x=px;q.z=pz;u=q
  }
  rows[b].x=x0;rows[b].z=z0
  if(inspect)inspect({a,b,start,end,offset,hinge,fit,shift})
 }
 return true
}

