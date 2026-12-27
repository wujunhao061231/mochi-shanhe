import {polar} from './brushwork.js'
const {sin,cos,PI,max}=Math
// 纹样的横坐标沿弧长，纵坐标沿半径。每种车可在同一弧上各自题画。
// 负的弧长落在左手侧。scale 的单位为十分之一轮径。
export function detail(b,s=0,r=.536,scale=1,t=0,z=.026){
 const u=cos(t)*scale*.1,v=sin(t)*scale*.1
 const to=(x,y)=>[s+u*x-v*y,r+v*x+u*y]
 const pen=(ps,c,h=0,m=2,o={})=>b.arc(ps.map(([x,y,w])=>[...to(x,y),w*scale*.1]),c,z+h*.001,m,o)
 const dot=(x,y,w,c,h=0,q=w,a=0,m=3)=>{
  const [l,d]=to(x,y)
  b.fleck(...polar(l,d),w*scale*.1,q*scale*.1,c,z+h*.001,m,(t-l/.535)+a)
 }
 const line=(ps,w,c,h=0,m=3)=>pen(ps.map(([x,y])=>[x,y,w]),c,h,m)
 const circle=(x,y,w,c,h=0,f=.031,lo=0,hi=PI*2,q=w,mode=3)=>{
  const n=max(6,Math.ceil((hi-lo)*3.8))
  pen(Array.from({length:n+1},(_,j)=>{
   const a=lo+(hi-lo)*j/n
   return [x+cos(a)*w,y+sin(a)*q,f*(lo||hi<6.27?.181+.848*sin(PI*j/n)**.62:1)]
  }),c,h,mode,{n:Math.round(n*1.8),m:1})
 }
 function petal(x,y,a,len,w,c,h=0,tooth=.052,dye=null){
  const i=cos(a),k=sin(a)
  const p=(l,v,r)=>[x+i*l*len-k*v*w,y+k*l*len+i*v*w,r*w]
  pen([p(0,0,.018),p(.26,.18,.737),p(.59,.06,1),p(.854,-.131,.619),p(1,-.19,tooth)],c,h,2,dye?{shade:dye}:{})
 }
 return {pen,dot,line,circle,petal,to,c:b.c}
}
export function swash(b,s,r,k,theta,c,gold){
 const {pen}=detail(b,s,r,k,theta)
 pen([[-1.42,-.191,.002],[-.63,.118,.08],[-.09,.303,.16],[.38,.231,.153],[.439,-.067,.171],[.119,-.106,.09],[-.012,.028,0]],c,1,1)
 pen([[-1.08,-.29,0],[-.527,-.079,.041],[-.113,-.104,.04],[.262,-.26,.068],[.591,-.193,.122],[.734,.062,.052],[.897,.086,0]],gold,5,4)
}
export function spark(b,s,r,k,th,c){
 const {pen}=detail(b,s,r,k,th,.046)
 pen([[0,-.916,0],[.022,0,.106],[0,.941,0]],c,0,4)
 pen([[-.567,0,0],[.034,.052,.18],[.637,0,0]],c,1,4)
}
export function moon(b,s,r,k,col,ink,open=0){
 const {circle,dot}=detail(b,s,r,k)
 if(open){
  circle(0,0,.491,ink,-3,.096,-.25,5.313,.491)
  circle(0,0,.472,col,0,.073,-.223,5.108,.466,4)
  circle(0,0,.341,col,1,.018,.54,4.82)
 }else{
  dot(0,0,.498,ink,-5)
  dot(0,.008,.402,col,0,.392,0,4)
  circle(0,.005,.534,col,2,.021,.086,4.94)
 }
}
export function peak(b,s,r,k,snow,stone,gold){
 const {pen}=detail(b,s,r,k)
 pen([[-1.47,-.17,.013],[-.94,.16,.14],[-.723,.047,.191],[-.332,.327,.391],[-.115,.169,.268],[.117,.202,.279],[.337,.05,.16],[.848,-.19,.16],[1.163,-.181,0]],stone,-5,1)
 pen([[-.914,.102,0],[-.539,.303,.086],[-.343,.612,.081],[-.293,.321,.121],[-.473,.03,.091],[-.512,-.141,0]],snow,2,2)
 pen([[-.381,.599,0],[-.239,.453,.079],[.004,.206,.038],[.14,.466,.022],[.463,.142,0]],gold,3,4)
 pen([[-.128,.054,0],[.261,.242,.098],[.648,.044,.083],[1.026,-.047,.112],[1.571,-.24,0]],stone,1,1)
 pen([[-1.261,-.315,0],[-.684,-.175,.071],[.311,-.223,.054],[1.416,-.269,0]],snow,6)
}
