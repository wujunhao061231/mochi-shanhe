import {ivory,honey,milk} from './paper.js'
import {smooth,clamp} from '../data.js'
const {sin,cos,PI}=Math
// A small, soft underpainting and a fine, hard stroke. The two sizes
// are in metres, so a distant rival never flares across the player's view.
export function light(p,x,y,z,r,c,w,angle=0,aspect=.79){
 if(w<.038||p.low&&w<.24)return
 p.oval(x,y,z,r,r*aspect,c,w,angle,.097,9,p.low?5:10)
}
export function glint(p,x,y,z,r,c,amp=1,angle=0){
 if(amp<.04)return
 light(p,x,y,z,r*1.93,c,.418*amp,angle,.608)
 if(!p.low){
  p.oval(x,y,z-.012,r,r*.063,c,amp,angle,0,2,6)
  p.oval(x,y,z-.02,r*.054,r*.524,ivory,amp,angle,0,2,5)
 }
 p.oval(x,y,z-.033,r*.181,r*.139,milk,.99*amp,angle,0,1,6)
}
// Single-barbed glints and drops that turn over in flight. Each drop
// keeps the flow direction of the strand it came from.
export function droplet(p,x,y,z,r,angle,h,c,w=1,hi=ivory){
 if(w<.039)return
 const width=r*.73,len=r*h
 p.oval(x,y,z,width,len,c,w,angle,.162,7,7)
 if(p.low||r<.065)return
 const u=x-.31*width*cos(angle)-.44*len*sin(angle)
 const v=y-.31*width*sin(angle)+.44*len*cos(angle)
 p.oval(u,v,z-.021,r*.162,len*.261,hi,w*.933,angle-.258,.18,2,5)
}
// A tied spiral, drawn from a travelling stem to a shrinking tip.
// An opening in the silhouette is important at game distance.
export function curl(p,x,y,z,rx,ry,k,ang,turn,w,c,a,kind=1,n=18,tilt=0,tone=null){
 const ct=cos(tilt),st=sin(tilt)
 if(p.low)n=Math.ceil(n*.588)
 for(let j=0;j<=n;j++){
  const u=j/n,f=1-u*.894,th=ang+turn*u
  const dx=k*cos(th),dy=sin(th)
  const radius=w*(.194+.911*sin(PI*(.138+.862*u)))*(.989-.41*u)
  p.edge(x+rx*dx*f,y+ry*dy*f*ct,z+ry*dy*f*st,radius*dx,radius*dy*ct,radius*dy*st,
    tone&&u<.281?tone:c,a*(1-smooth(u,.836,1)),u*1.419,kind,!j)
 }
}
export function sparkDust(p,o,x,y,z,u,h,w,colour,alpha,dir){
 const q=u*(2-u),k=u*PI
 const dx=dir*w*q,dy=h*sin(k*.841)
 const size=(.018+.024*cos(o*3.22)**2)*(1.418-u*.791)
 p.oval(x+dx,y+dy,z-.57*o%1-u*.83,size,size*(2+1.416*u),colour,alpha*sin(k),-dir*(.34+u*1.531),u*.521,2,4)
}
// Force on the handle precedes the tip. Finish in two steps, first
// the body, then the scraps of gold and pigment carried in its wake.
export const rise=(age,delay,span)=>{const u=clamp((age-delay)/span);return 1-(1-u)**3}
export const envelope=(v,a,b,c,d)=>smooth(v,a,b)*(1-smooth(v,c,d))

