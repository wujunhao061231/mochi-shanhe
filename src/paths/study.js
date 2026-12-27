// 分段试跑的车辙。每隔固定的赛道里程才取一点，图的横轴与帧率、速度无关。
// 曲线采用道路本身的左右坐标。岔道换坐标系时断笔，避免在纸上画出一次假的横漂。
const N=260
export function openStudy(r){
 const q=r.trial
 if(!q)return r
 const z=q.z
 q.study={lo:z.s,hi:z.e,ds:(z.e-z.s)/N,n:0,finished:false,
  x:new Float32Array(N+1),v:new Float32Array(N+1),drift:new Float32Array(N+1),
  left:new Float32Array(N+1),right:new Float32Array(N+1),stamp:new Float32Array(N+1),
  sign:new Int8Array(N+1),lane:new Int8Array(N+1),hits:new Uint8Array(N+1),
  oldX:r.me.x,oldV:r.me.v,lastHit:r.stats.hits,oldLane:r.me.route,move:0}
 return r
}
export function sampleStudy(r,prev,dt){
 const q=r.trial,w=q.study
 if(!w||w.finished||q.fault)return
 const a=r.me,s=a.s
 // 倒车后重走的一段取最后一次前进的走线，越线时间保留实耗。
 if(s<prev){
  w.n=Math.max(0,Math.min(w.n,Math.floor((s-w.lo)/w.ds)+1))
  w.move=0
 }else if(s>prev&&s>=w.lo&&q.entered){
  if(r.stats.hits>w.lastHit)w.move=1
  while(w.n<=N){
   const u=w.n===N?w.hi:w.lo+w.ds*w.n
   if(s+1e-6<u)break
   const i=w.n++,gap=Math.min(1,Math.max(0,(s-u)/(s-prev)))
   const cut=w.oldLane!==a.route,side=cut&&gap>.5?w.oldLane:a.route
   const pos=r.map.sample(u,0,0,{},side)
   const safe=cut?(gap>.5?w.oldX:a.x):a.x+(w.oldX-a.x)*gap
   w.lane[i]=side
   w.left[i]=pos.left;w.right[i]=pos.rightEdge
   w.x[i]=Math.max(-pos.left,Math.min(pos.rightEdge,safe))
   w.v[i]=3.6*(a.v+(w.oldV-a.v)*gap)
   w.stamp[i]=Math.max(0,r.t-q.entered-gap*dt)
   w.drift[i]=a.driftTime||0
   w.sign[i]=w.drift[i]>0?a.slideDir:0
   w.hits[i]=w.move;w.move=0
  }
  if(w.n===N+1)w.finished=true
 }
 w.oldX=a.x;w.oldV=a.v;w.oldLane=a.route;w.lastHit=r.stats.hits
}
