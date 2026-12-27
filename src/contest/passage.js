// A short circular tape of the *actual* path. Sample at physics ticks
// so steering, deck clamps and a late sidestep survive dropped frames.
// Positions stay in road coordinates until they are needed by the GPU.
const L=56,S=4
export function trace(m){
 if(!m.age||m.wind||!m.v||m.mode==='trail'||m.mode==='ring'||m.mode==='fall'||m.mode==='sugar'||m.mode==='shadow'||m.mode==='chord')return
 let b=m.trace
 if(!b){
  b=m.trace={data:new Float64Array(S*L),next:0,n:0}
  const x=m.mode==='sword'||m.mode==='tiger'||m.mode==='leaf'||m.mode==='surge'?m.x:m.origin
  put(b,0,m.s-m.age*m.v/m.k,x,m.width)
 }
 put(b,m.age,m.s,m.x,m.width)
}
function put(b,t,s,x,w){
 const j=b.next*S,r=b.data
 r[j]=t;r[j+1]=s;r[j+2]=x;r[j+3]=w
 b.next=(b.next+1)%L
 if(b.n<L)b.n++
}
export function release(duel,m){
 const b=m.trace
 // A cut, closed branch, or natural fade ends the ink here. A genuine
 // collision leaves a finite wisp that retracts into the impact.
 if(!b||b.n<3||(!m.mask&&!m.spent)||m.age>=m.life-.031)return
 const tails=duel.tails
 if(tails.length>=24)tails.shift()
 tails.push({m,age:0})
}
export function evaporate(duel,dt){
 const ends=duel.tails
 for(let i=ends.length-1;i>=0;i--){
  if((ends[i].age+=dt)>.39)ends.splice(i,1)
 }
}
// Cache a moving strip of actual banked surface positions in the local
// system of the shot. Consumers can sample many sparks on the same strip.
export function spine(p,m,span,n){
 const b=m.trace,d=b.data,oldest=(b.next-b.n+L)%L
 const line=p.passage||(p.passage={tape:new Float32Array(32*6),sample:{}})
 const out=line.tape,q=line.sample
 const age=d[((b.next+L-1)%L)*S]
 const length=Math.min(span,age-d[oldest*S])
 if(length<.003)return 0
 let j=0
 for(let i=n;i>=0;i--){
  const t=age-length*i/n
  while(j<b.n-2&&d[((oldest+j+1)%L)*S]<t)j++
  const l=(oldest+j)%L*S,h=(oldest+j+1)%L*S
  const u=(t-d[l])/Math.max(.00001,d[h]-d[l])
  const s=d[l+1]+(d[h+1]-d[l+1])*u,x=d[l+2]+(d[h+2]-d[l+2])*u
  if(i===0){out[0]=out[1]=out[2]=0;out[3]=1;out[4]=0;out[5]=m.width;continue}
  p.track.sample(s,x,0,q,m.route)
  const dx=q.x-p.px,dz=q.z-p.pz,X=dx*p.c+dz*p.s,Z=dx*p.s-dz*p.c
  const k=6*i
  out[k]=X;out[k+1]=q.y+.055-p.py-X*p.bank-Z*p.pitch;out[k+2]=Z
  const theta=q.heading-p.frame.heading
  out[k+3]=Math.cos(theta);out[k+4]=-Math.sin(theta)
  out[k+5]=d[l+3]+(d[h+3]-d[l+3])*u
 }
 return length
}
