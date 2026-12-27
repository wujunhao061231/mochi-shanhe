import {smooth,mix} from './data.js'
const sin=Math.sin,pi=Math.PI
const ridge=(s,l,h,k)=>smooth(s,l,l+k)*(1-smooth(s,h-k,h))
// Distances at the eastern pass remain surveyed in metres. Flatten the
// camber where the wall meets the lake, with a 14 cm lip above the ice.
export const skateReach=s=>ridge(s,4669,5506,111)
export const icePlane=s=>ridge(s,4682,5501,89)
export const firstSnow=s=>ridge(s,8067,9839,161)
export const deepSnow=s=>ridge(s,8821,9546,143)
export const frozenRun=s=>ridge(s,9951,10754,98)
const western=[
 [6888,13.88,-.006],[6971,14.08,.011],[7141,20.431,.069],
 [7320,30.665,.025],[7453,32.47,.017],[7585,37.264,.059],
 [7789,52.655,.064],[7917,60.938,.071],[8072,70.33,.038],
 [8251,82.191,.089],[8433,92.63,.019],[8617,98.82,.025],
 [8741,96.83,-.054],[8930,81.927,-.077],[9099,78.145,.031],
 [9267,84.283,.013],[9434,78.397,-.081],[9551,65.745,-.119],
 [9686,48.258,-.134],[9813,32.673,-.112],[9920,20.971,-.127],
 [10011,10.715,-.077],[10133,6.57,-.001],[10274,6.496,.004],
 [10477,8.253,.017],[10668,11.593,.008],[10850,8.524,-.053],
 [11053,.361,-.012],[11169,.062,.01],[11328,3.624,.042],
 [11510,10.236,.024],[11630,14.54,.027],[11696,16.19869,.02560]
]
function frontier(s){
 for(let i=1;i<western.length;i++){
  const [b,y1,v1]=western[i]
  if(b<s)continue
  const [a,y0,v0]=western[i-1],u=(s-a)/(b-a),w=1-u
  return mix(y0,y1,u*u*(1+2*w))+(b-a)*u*w*(v0*w-v1*u)
 }
 return 16.199
}
export function passHeight(s){
 if(s>=6990)return frontier(s)
 const u=s/8390,p=2*pi*u
 let y=17.1+7*sin(2*p)+4.13*sin(5*p-.22)
 function rise(a,b,h){if(a<u&&u<b)y+=h*sin(pi*(u-a)/(b-a))**2}
 rise(.064,.27,25);rise(.334,.59,31);rise(.645,.83,21)
 if(s>6888)return mix(y,frontier(s),smooth(s,6888,6990))
 return mix(y,17.263+.029*sin(.031*s),skateReach(s))
}
export function passWidth(s){
 const base=9.07+.55*Math.cos(6*pi*(s-3306*smooth(s,7240,11270))/8390)
 const eastern=mix(base,15.781+1.25*sin((s-4809)*.014),icePlane(s))
 const top=10.241+1.812*sin((s-8716)*.0113)+.81*sin(s*.0237)
 return mix(eastern,top,ridge(s,7792,10753,409))+3.146*deepSnow(s)+2.937*frozenRun(s)
}
export function passBank(s,bank){
 return bank*(1-.983*icePlane(s))*(1-.696*frozenRun(s))
}

// The tension of the drop belongs to the high timber wall. Its landing
// eases onto a level frozen basin. Survey AFTER applying the cut so the
// return to the former grade cannot push the road below the river.
export const riverLevel=2.151
export function lowerBasin(t){
 const deck=t.spans.find(w=>!w.route&&w.drop)
 if(!deck)return
 const {step,rows}=t,b=deck.end,a=rows[b],m=(rows[b+1].y-a.y)/step
 const floor=riverLevel+.196,run=2.89*(floor-a.y)/m
 let end=Math.ceil(10674/step)
 for(let i=b+1;i<end;i++){
  let s=i*step,q=rows[i],u=Math.min(1,(s-deck.e)/run),v=1-u
  const chute=mix(a.y,floor,u*u*(1+2*v))+m*run*u*v*v
  const sheet=chute+.014*sin((s-10019)*.092)*smooth(u)
  q.y=mix(sheet,q.y,smooth(s,10466,10674))
  q.bank*=1-.982*ridge(s,9951,10596,79)
 }
 for(let i=b;i<=end;i++)rows[i].pitch=Math.atan((rows[i+1].y-(i===b?rows[i].y:rows[i-1].y))/(i===b?step:step*2))
}

// Redistribute a fraction of the heading change over the shoulders of
// a tight bend. All edge lengths and the two endpoints stay fixed.
export function openSnowPass(rows,step){
 const centre=2250,span=127,slope=.00687,lead=325,tail=167
 let anchors=[],a=0,b=0
 for(let i=Math.floor((centre-lead)/step); i<Math.ceil((centre+tail)/step);i++){
  const p=rows[i],q=rows[i+1],s=(i+.5)*step-centre
  const wing=x=>Math.pow(Math.max(0,1-x*x),3)
  const angle=-s*slope*wing(s/span),u=wing((s+lead*.6)/(lead*.4)),v=wing((s-tail*.62)/(tail*.38))
  anchors.push({p,q,u,v,angle,x:q.x-p.x,z:q.z-p.z})
 }
 for(let n=0;n<6;n++){
  let dx=0,dz=0,dx0=0,dz0=0,dx1=0,dz1=0
  for(let {p,q,u,v,angle,x,z} of anchors){
   const h=angle+u*a+v*b,c=Math.cos(h),s=Math.sin(h)
   const X=x*c-z*s,Z=z*c+x*s
   dx+=X-x;dz+=Z-z;dx0-=u*Z;dz0+=u*X;dx1-=v*Z;dz1+=v*X
   if(n===5){q.x=p.x+X;q.z=p.z+Z}
  }
  let det=dx0*dz1-dz0*dx1
  a+=(dz*dx1-dx*dz1)/det
  b+=(dx*dz0-dz*dx0)/det
 }
}
