import {clamp,smooth,mix} from '../data.js'
import {sides,ivory,milk,honey,gold,cinnabar,ink} from './paper.js'
import {glint,light,curl,droplet} from './filaments.js'
import {vane,shard,mica,stroke,grain,cycle,glimmer,emerge,origin,resonance} from './emanations.js'
import {fleck} from './ravel.js'
const {sin,cos,PI,max,min,abs,sign,sqrt,pow}=Math
const tau=PI*2,flat=PI*.5
export const iris=[.016,.276,.418],lake=[.154,.896,.789],verdigris=[.256,.607,.523],frost=[.657,.912,1]
const peacockBlue=[.121,.394,.694],garnet=[.739,.242,.078],lace=[.91,.132,.084]
// A curved rachis with two vanes, a lapis eye and a broken edge.
// The optional loose barbs are short enough to resolve at chase distance.
export function quill(p,x,y,z,theta,r,k,f,lit){
 if(f<.013||r<.12)return
 const c=cos(theta),s=sin(theta),n=p.low?6:12
 for(let j=0;j<(p.low?1:3);j++){
  for(let i=0;i<=n;i++){
   const u=i/n,h=u*(1-u),a=r*(u+.011),b=k*.514*r*h
   const w=(.019+.161*u*u)*r*pow(max(0,sin(u*PI)),.416)
   const shift=j===2?.19*w*k:0
   const width=j===2?.009*r:j===1?.76*w:w+.012*r
   p.edge(x+c*a-s*(b+shift),y+s*a+c*(b+shift),z-.23*r*u-.013*j,
    -s*width,c*width,.011*k,j===2?honey:j===1?lake:iris,f,u,j===2?2:j===1?12:11,!i)
  }
 }
 const X=x+(.779*c-.088*k*s)*r,Y=y+(.779*s+.088*k*c)*r,Z=z-.202*r
 p.oval(X,Y,Z,.149*r,.106*r,gold,f,theta,0,2,8)
 p.oval(X+.016*c*r,Y+.016*s*r,Z-.014,.121*r,.086*r,peacockBlue,f,theta,0,1,8)
 p.oval(X-.023*c*r,Y-.023*s*r,Z-.022,.082*r,.066*r,p.w[0],f,theta,0,7,8)
 if(p.low)return
 for(let j=1;j<5;j++){
  const u=.323+.094*j,A=x+c*r*u-s*k*u*(1-u)*.514*r,B=y+s*r*u+c*k*u*(1-u)*.514*r
  for(let l of sides){
   const v=theta+l*(.497+.127*j),rad=r*(.081+.026*j)
   p.curve(A,B,z-.18*u*r,A+rad*c,B+rad*s,z-.21*u*r,A+rad*(cos(v)+c),B+rad*(sin(v)+s),z-.24*u*r,
    r*.0149,j===4?gold:l===k?lake:verdigris,f,2,0,.281,.027,4)
  }
 }
 glint(p,X+.058*c*r,Y+.058*s*r,Z-.028,.113*r,honey,f*lit,theta)
}
export function fanDance(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const surge=resonance(a,b),last=1-smooth(t,.61,1.41)
 const tuck=1-smooth(a.skill,.06,.782)
 p.fold=0
 for(let k of sides){
  const v=origin(p,a,k,.414,1.119,1.591)
  const alive=b.count>1||b.count===1&&k!==b.yieldSide
  const rise=emerge((t-.026)/.553)*(1-.709*tuck)
  const f=alive?.683+.317*surge:.19*(1-smooth(t-b.yieldAt,.08,.416))
  if(f<.022)continue
  const l=(p.low?2:4)
  for(let i=0;i<l;i++){
   const j=i/(l-1),w=clamp(1.307*rise-.305*j)
   const th=(k>0?0:PI)+k*(.472+.76*(1-w)-.823*j+.087*sin(t*2.74-j*1.254))
   const r=(1.421+.397*last+.164*surge+.296*sin(PI*j)-j*.085)*w
   quill(p,v.x+k*.202*j,v.y-.293*j,v.z+.167*j,th,r,k,f,.57+.38*sin(t*5-j*2.716))
  }
  const span=rise*(1.83+.351*surge)
  const angle=PI*(k>0?-.388:.626)
  p.ring(.26*k,.138,-.63,span,2.116*rise,.152,deep,f,flat,0,angle,2.37,0,18,true)
  p.ring(.26*k,.143,-.63,span+.077,2.172*rise,.043,lake,f,flat,0,angle-.097,2.38,2,22,true)
  if(p.low)continue
  for(let i=0;i<13;i++){
   const q=grain(a.id,i),u=cycle(t*(.367+.469*q.m)+q.i),rad=span*(.81+.429*q.l)
   const x=v.x+k*rad*(.618+u*.43),y=.142+(1-u)*(.314+.949*q.j),z=v.z+.992*q.sn-u*1.252
   fleck(p,x,y,z,k*.042,.071*(1-2*u),-.039,.013+.023*q.w,i%3?lake:gold,f*glimmer(u))
  }
 }
}
// A break is fixed to a given throw, not regenerated at each render.
export function lightning(p,x,y,z,X,Y,Z,r,f,seed){
 const n=p.low?4:8
 for(let j=0;j<(p.low?1:2);j++){
  for(let i=0;i<=n;i++){
   const g=grain(seed,i),v=i/n,h=g.cs*sin(PI*v)
   const w=r*(1-.67*v)*(.837+.414*g.l)*(j?.295:1)
   p.edge(mix(x,X,v)+r*2.37*h,mix(y,Y,v)+g.sn*r*.489*sin(PI*v),mix(z,Z,v)-j*.045,
     w,.24*w*g.sn,.025,j?ivory:gold,f,v,j?2:14,!i)
  }
 }
}
export function copper(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const start=b.hand||1
 p.fold=0
 for(const k of sides){
  const d=t-(k===start?0:.782)
  if(d<0||d>1.13)continue
  const f=glimmer(d/1.13,.359),rise=emerge(d/.638),strike=smooth(d,.532,.737)
  const h=origin(p,a,k,.819,1.646,2.041)
  const x=h.x+k*(.133+.637*rise+.461*strike),y=h.y+.546*rise-1.859*strike,z=h.z+strike*5.518
  stroke(p,h.x,h.y,h.z,x+k*.785,1.621+rise,z-.87,x,y,z,.339,mid,gold,f,14)
  if(d>.347&&d<.809)lightning(p,h.x,h.y,h.z,x,y,z,.083,f,5+(k<0?3:0)+Math.floor(d*11))
  glint(p,x,y,z,.298+.433*f,honey,f,-k*.619)
  for(let i=0;i<(p.low?4:18);i++){
   const g=grain(a.id,i),v=clamp((d-.276*g.d)/.791)
   const f=glimmer(v)
   if(f>.026)shard(p,x+k*.787*v*g.sn,y+(.443+.382*g.l)*sin(v*PI)-v*v*.542,z+g.cs-.59*v,.069+.123*g.w,g.th+v*2.417,g.j*5,verdigris,honey,f)
  }
 }
}
// The darker underpaint is still visible between the stitched gores.
export function moonBall(p,x,y,z,r,spin,a){
 const [d,e,m,w,g]=p.w
 light(p,x,y,z,r*1.976,g,a*.639)
 p.oval(x,y,z,r,r,d,a,0,0,1,14)
 for(let j=0;j<8;j++){
  const q=spin+tau*j/8,dx=cos(q),dy=sin(q)
  const shade=j%4===0?w:j%2?e:garnet
  for(let i=0;i<=6;i++){
   const u=i/6,l=u*.941*r,s=.369*r*u*(1-.221*u),bow=.294*r*u*(1-u)
   p.edge(x+l*dx-bow*dy,y+l*dy+bow*dx,z-.023,-s*dy,s*dx,0,shade,a,u,11,!i)
  }
  if(!p.low)p.curve(x,y,z-.037,x+(.531*dx-.237*dy)*r,y+(.531*dy+.237*dx)*r,z-.032,
   x+(.882*dx-.36*dy)*r,y+(.882*dy+.36*dx)*r,z-.032,.027*r,honey,a,2,0,.312,.57,6)
 }
 p.oval(x,y,z-.049,.173*r,.173*r,lake,a,0,0,7,7)
 p.ring(x,y,z-.058,r*.956,r*.955,r*.061,g,a,0,0,spin,6.213,2,17)
 glint(p,x-r*.438,y+.537*r,z-.061,.627*r,ivory,.78*a,.266)
}
export function volleyKick(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const u=clamp(t/.419),v=t-b.since
 const f=max(1-smooth(t,.319,.852),.646*(1-smooth(v,.167,.579)))
 if(f<.025)return
 p.fold=0
 for(let k of sides){
  let h=origin(p,a,k,.241,1.259,1.692)
  const x=h.x+k*(.163+.914*sin(PI*u)+.262*u),y=h.y+.867*sin(PI*u)-.21*u,z=h.z+3.887*u
  stroke(p,h.x,h.y,h.z,k*1.834,h.y+1.546,h.z+.76,x,y,z,.218,k>0?deep:rim,honey,f,11)
  p.ring(h.x*.536,h.y+.138,h.z-.103,.29+.146*f,.351+.193*f,.044,k===1?pale:rim,f,.382,k*.496,t*4.17+k*flat,2.81,2,14,true)
  if(!p.low)for(let i=0;i<9;i++){
   const g=grain(a.id,i),th=4.281*t+k*g.th
   mica(p,x+.467*cos(th),y+.371*sin(th),z-.629*g.i,.022+.046*g.m,-k*sin(th),k*cos(th),i%3?gold:lake,.862*f)
  }
 }
}
export function iceStep(p,a,b,t){
 const [dark,deep,mid,pale,rim]=p.w
 const charge=b.skid||0
 const v=t-b.since,hit=1-smooth(v,.266,.931+.29*charge)
 const dir=b.edge||b.hand
 p.fold=0
 for(let k of sides){
  const h=origin(p,a,k,.784,1.019,1.966),heat=hit*(k===dir?1:.116)
  const x=k*(1.153+(.741+.289*charge)*heat),y=h.y-.26+.233*sin(t*4.71+k),z=h.z-(.539+1.613*heat)
  stroke(p,h.x,h.y,h.z,x+k*.67,h.y+.544,h.z-.61,x,y,z,.096+.061*heat,lace,honey,.731+.222*heat,11)
  const f=.267+.632*heat
  p.curve(.948*k,.089,.53,k*(1.047+.53*heat),.044,-1.76,x+.643*k*heat,.047,z-.786,.243,frost,f,14,1,.236,.037,10)
  p.curve(1.073*k,.102,-.22,k*(1.212+.53*heat),.069,-1.92,x+.664*k*heat,.05,z-.689,.045,milk,f,2,1,.165,.092,11)
  if(heat<.13)continue
  if(charge>.097){
   const w=charge*heat
   p.curve(k*.911,.149,.829,k*(1.913+.618*w),.165,-1.884,x+.856*k*heat,.093,z-1.173-1.919*w,.212,w>.5?frost:lake,w,12,1)
   p.curve(k*.92,.178,.791,k*(2.033+.618*w),.205,-1.981,x+.859*k*heat,.096,z-1.194-1.858*w,.041,ivory,w,2,1)
  }
  for(let j=0;j<(p.low?6:32);j++){
   const q=grain(b.count,j),u=clamp((v-.27*q.i)/.721)
   if(!u||u===1)continue
   const X=k*(1.087+(.42+1.675*q.d)*emerge(u)),Y=.074+(.157+.983*q.w)*sin(u*PI)
   const Z=-1.291-.391*q.sn-u*(.671+2.66*q.m)
   const f=glimmer(u)
   if(j%3===1)shard(p,X,Y,Z,.063+.121*q.i,q.th+u*3.43,u*6.318,mid,milk,f)
   else mica(p,X,Y,Z,.023+.042*q.l,k*3.23*q.d,2.47-4.67*u,frost,f,milk)
   if(!p.low&&j%7===0)glint(p,X,Y,Z-.034,.216,frost,f,q.th)
  }
 }
}
