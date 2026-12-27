import * as T from 'three'
// A short length of the steering line on either side of a survey peg
// shares the change of curvature. The result has continuous steering at
// a control point. Arc length, rather than the number of pegs, sets the
// radius of the filter. All distances in the original ten laps stay put.
export function fairCurve(path,length,metres=17.4){
 const count=Math.ceil(length/6.5)
 const points=path.getSpacedPoints(count)
 points.pop()
 const spread=count*metres/length,range=Math.ceil(3.5*spread),weights=[]
 let total=0
 for(let k=-range;k<=range;k++){
  const w=Math.exp(-.5*k*k/(spread*spread))
  weights.push(w);total+=w
 }
 const row=points.map((_,i)=>{
  const sum=new T.Vector3()
  for(let k=-range;k<=range;k++)sum.addScaledVector(points[(count+i+k)%count],weights[k+range])
  return sum.multiplyScalar(1/total)
 })
 const line=new T.CatmullRomCurve3(row,true,'centripetal')
 line.arcLengthDivisions=count*10
 return line
}
