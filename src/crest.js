import {mix,smooth} from './data.js'

// Bearings at equal arc-length stations. Left and right easements were
// solved together with fixed endpoints, a continuous curvature at the
// junctions, and zero yaw rate along the entire flight. Distances do
// not change when the upper road and its shortcut separate.
const bearings=[
 [5308,-0.83109334,0.00019179],
 [5322,-0.76647878,0.00687612],
 [5336,-0.67816991,0.00507303],
 [5350,-0.63810393,0.00034065],
 [5364,-0.67299363,-0.00532644],
 [5378,-0.78331013,-0.01015052],
 [5392,-0.94487665,-0.01233212],
 [5406,-1.1199272,-0.01265324],
 [5420,-1.29874445,-0.01288373],
 [5434,-1.48044105,-0.01306481],
 [5448,-1.66430813,-0.01319209],
 [5462,-1.84953363,-0.0132581],
 [5476,-2.03312256,-0.01280716],
 [5490,-2.15047176,0],
 [5718,-2.15047176,0],
 [5728.875,-2.18288757,-0.00510649],
 [5739.75,-2.24824228,-0.00654522],
 [5750.625,-2.31858116,-0.00614535],
 [5761.5,-2.37772185,-0.0045919],
 [5772.375,-2.41603495,-0.00237087],
 [5783.25,-2.42772511,0.00028136],
 [5794.125,-2.40921941,0.00312557],
 [5805,-2.35785401,0.00649113]
]
const sill=[[5400,341.6616,.1211],[5480,347.217,.0334],[5516,347.755,.003],[5610,346.85,-.017],[5660,345.83,-.042],[5710,340.7013,-.151]]
function read(table,s){
 let i=1
 while(i<table.length-1&&s>table[i][0])i++
 let [a,x,v]=table[i-1],[b,y,w]=table[i]
 let u=(s-a)/(b-a),q=1-u
 return mix(x,y,u*u*(1+2*q))+(b-a)*u*q*(q*v-u*w)
}
export function vaultAtCrest(rows,step){
 const a=Math.round(bearings[0][0]/step),z=Math.round(bearings.at(-1)[0]/step)
 let x=rows[a].x,y=rows[a].z,u=[],v=[]
 for(let i=a+1;i<=z;i++){
  let angle=read(bearings,(i-.5)*step)
  x+=Math.sin(angle)*step;y-=Math.cos(angle)*step
  u[i]=x;v[i]=y
 }
 // Absorb the sub-centimetre residual from sampling the two stations
 // on the fixed mesh entirely outside the straight.
 const dx=rows[z].x-x,dz=rows[z].z-y
 for(let i=a+1;i<z;i++){
  let p=rows[i],s=i*step,q=smooth(s,5318,5473)
  p.x=u[i]+q*dx
  p.z=v[i]+q*dz
  if(s>sill[0][0]&&s<sill.at(-1)[0])p.y=read(sill,s)
 }
}
