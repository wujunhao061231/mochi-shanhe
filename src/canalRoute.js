// River gates and court circuit. The first 6.4 km keep the old river
// stations, so the launch from the arched timber branch still meets
// the barge and the two market lanes still share their approach.
import {smooth} from './data.js'
const elevation=[
 [6435,1.808,-.002],[6749,21.117,0],[7024,5.161,0],
 [7439,29.27,0],[7746,8.211,-.053],[7962,2.68,0],
 [8333,19.464,0],[8724,1.191,-.007],[9082,-.686,0],
 [9310,.956,.014],[9535,1.311,-.009],[9735,.712,.004],
 [9870,1.647,.007],[10090,3.161411043,.006364739]
]
export function cityHeight(s){
 if(s<6435){
  let u=s/6950,p=u*2*Math.PI
  let y=3.36+Math.sin(p*2)*1.3+Math.sin(p*5-.22)*.91
  const bump=(a,b,h)=>u<a||u>b?0:h*Math.sin((u-a)/(b-a)*Math.PI)**2
  return y+bump(.183,.331,7)+bump(.46,.56,4)+bump(.743,.85,5)
 }
 for(let i=1;i<elevation.length;i++){
  let [b,v,n]=elevation[i]
  if(b<s)continue
  let [a,u,m]=elevation[i-1],k=(s-a)/(b-a),l=1-k
  return u+(v-u)*k*k*(1+2*l)+(m*l-n*k)*(b-a)*k*l
 }
 return 3.161411043
}
export function cityWidth(s){
 let gate=(a,b,d)=>smooth(s,a,a+d)*(1-smooth(s,b-d,b))
 return 9.47+.55*Math.cos(6*Math.PI*Math.min(s,6950)/6950)+
  1.473*gate(5140,5770,206)-1.544*gate(6891,7490,156)+2.371*gate(7617,8058,136)
  -.966*gate(8104,8600,82)+1.341*gate(8693,9626,123)-1.421*gate(9641,10079,91)
}
export function lakeBed(k,s,x,z,field){
 if(s<6462)return field
 const f=smooth(s,6462,6621)*(1-smooth(s,9819,9952))
 const bank=smooth(k,21,68)
 const contour=.493*Math.cos(.013*x)+.366*Math.cos(z*.042+x*.017)
 const island=smooth(s,7634,7769)*(1-smooth(s,8417,8634))
 const bed=-8.453+contour+bank*island*(9.191+.226*contour)
 return Math.min(field+10*f,field*(1-f)+bed*f)
}
