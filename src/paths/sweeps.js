// 第三项可选圆顺长度（米），其后为逐个切向角样本。略去长度时保留原有笔势。
// 以沿程切线来画弯。里程桩、入口和出口的指向、支路接缝、纵坡标高保留。
// 每个中间点给出本段百分位和相对入口的转向角，正值向右。
// 横向位置由弧长积分得出，车轮、导航和美术均采样同一份实测轨迹。
const {sin,cos,PI,round,atan2,hypot,abs,min}=Math
const rad=PI/180
const delta=(a,b)=>atan2(sin(a-b),cos(a-b))
const head=(p,q)=>atan2(q.x-p.x,p.z-q.z)
const ease=t=>t>1?1:t*t*(3-2*t)
const window=t=>ease(min(t,1-t)*5)
export function layBend(rows,step,stroke,review){
 const [start,end,...points]=stroke
 const fair=typeof points[0]==='number'?points.shift():0
 const a=round(start/step),b=round(end/step),n=b-a
 if(a<3||b+3>=rows.length||n<10)throw Error('桩位越界 '+stroke)
 const h=i=>head(rows[i-1],rows[i+1])
 const first=h(a),last=h(b)
 let sweep=delta(last,first)
 const pts=points.map(([q,d])=>[q*.01,d*rad])
 const seek=pts[pts.length-1][1]
 sweep+=2*PI*round((seek-sweep)/(2*PI))
 pts.unshift([0,0]);pts.push([1,sweep])
 // 相邻切线同向取加权调和平均，切换弯心处曲率过零。
 const slope=[delta(h(a+1),h(a-1))*n*.5]
 for(let j=1;j<pts.length-1;j++){
  const [x,v]=pts[j],[u,p]=pts[j-1],[w,q]=pts[j+1]
  const l=x-u,r=w-x,f=(v-p)/l,g=(q-v)/r
  if(l<=0||r<=0)throw Error('弯心次序 '+start)
  slope[j]=f*g<=0?0:3*(l+r)/((2*r+l)/f+(r+2*l)/g)
 }
 slope.push(delta(h(b+1),h(b-1))*n*.5)
 const yaw=new Float64Array(n),ds=new Float64Array(n),cushion=new Float64Array(n)
 let j=0,length=0
 const base=i=>(rows[a+i].scale||1)
 for(let i=0;i<n;i++){
  const t=(i+.5)/n
  while(t>pts[j+1][0])j++
  const [u,p]=pts[j],[w,q]=pts[j+1]
  const k=(t-u)/(w-u),f=k*(1-k)
  yaw[i]=first+p+(q-p)*k*k*(3-2*k)+(w-u)*f*(slope[j]*(1-k)-slope[j+1]*k)
  length+=ds[i]=step*.5*(base(i)+base(i+1))
  cushion[i]=16*t*t*(1-t)*(1-t)
 }
 // 按米圆顺手画的尖角，只动切线。出入口的曲率继续接原路，再一并求闭合误差。
 if(fair>0){
  const reach=min(n*.24,fair*3/step),r=Math.floor(reach)
  const raw=yaw.slice(),ker=new Float64Array(r+1)
  let total=1
  for(let i=1;i<=r;i++){
   ker[i]=(1-(i/reach)**2)**3
   total+=2*ker[i]
  }
  for(let j=0;j<n;j++){
   let sum=raw[j]
   for(let i=1;i<=r;i++){
    const l=j-i<0?2*first-raw[i-j-1]:raw[j-i]
    const h=j+i>=n?2*(first+sweep)-raw[2*n-j-i-1]:raw[j+i]
    sum+=ker[i]*(l+h)
   }
   let f=ease(min(j+.5,n-.5-j)/reach)
   yaw[j]+=(sum/total-raw[j])*f
  }
 }
 // 同解弧长与弯内转向偏差。首尾的修正与修正的一阶导数均为零。
 let add=0,tilt=0,fit=1
 for(let trial=0;trial<12;trial++){
  let x=rows[a].x-rows[b].x,z=rows[a].z-rows[b].z,A=0,B=0,C=0,D=0
  for(let i=0;i<n;i++){
   const w=window((i+.5)/n),k=cushion[i]
   const d=ds[i]+add*w,v=yaw[i]+tilt*k,s=sin(v),c=cos(v)
   x+=d*s;z-=d*c
   A+=w*s;B-=w*c;C+=k*d*c;D+=k*d*s
  }
  fit=hypot(x,z)
  if(fit<1e-8)break
  const det=A*D-C*B
  if(abs(det)<.00001)break
  add+=(z*C-x*D)/det
  tilt+=(x*B-z*A)/det
 }
 if(!(fit<.00001&&abs(tilt)<1.6&&step+add>.4))throw Error('收笔未合 '+start)
 let x=rows[a].x,z=rows[a].z,metres=0,shift=0,low=1,high=1
 for(let i=0;i<n;i++){
  const d=ds[i]+add*window((i+.5)/n),v=yaw[i]+tilt*cushion[i]
  x+=d*sin(v);z-=d*cos(v);metres+=d
  if(i+1<n){
   const row=rows[a+i+1]
   if(review)shift=Math.max(shift,hypot(row.x-x,row.z-z))
   row.x=x;row.z=z;row.scale=base(i+1)+add*window((i+1)/n)/step
   low=min(low,row.scale);high=Math.max(high,row.scale)
  }
 }
 if(review)review({a,b,sweep:sweep/rad,tilt:tilt/rad,start,end,fit,length,metres,shift,low,high})
}
export function writeTurns(rows,step,strokes,review){
 if(strokes)for(let w of strokes)layBend(rows,step,w,review)
}
