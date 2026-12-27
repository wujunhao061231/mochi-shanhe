import {Quill,curve} from '../atelier/quill.js'
import {TAU,PI,mesh} from '../util.js'
import {clamp,mix,smooth} from '../data.js'
import {inks} from '../washField.js'
import {CARS} from '../data.js'
import {INK,WOOD,CORD,GILDING,LETTER,LIGHT,LACQUER} from './pigment.js'

// A draughtsman's plane at sqrt(3) from a 60° eye. The third coordinate
// of a control point is the distance ratio, not a painter's sort key.
export const D=Math.sqrt(3)
export const pt=(x,y,d=1,w=undefined,rot=0)=>w===undefined?[x*d,y*d,-D*d]:[x*d,y*d,-D*d,w*d,rot]
export const path=ps=>ps.map(p=>pt(...p))
export const sym=(n,k=1)=>Math.sign(n)*Math.abs(n)**k
export const circle=(x,y,r,q=r,n=42,twist=0)=>Array.from({length:n+1},(_,j)=>{
 let t=j*TAU/n+twist
 return [x+r*Math.cos(t),y+q*Math.sin(t)]
})
export function tones(id){
 const [dark,deep,mid,light,edge]=inks[id]
 return {dark,deep,mid,light,edge,fx:CARS[id].fx,gold:['#d4a257','#d8a044','#a88754','#edbd78','#c9a879','#ffca72'][id%6],jade:'#84bfad',bone:'#ebdbbc',paper:'#eee8d4',ink:'#101b24'}
}
export class Cabinet extends Quill{
 constructor(id){super(id);this.c=tones(id)}
 bezier(ps,c,width,mode=INK,opts={}){
  this.line(path(ps),c,width*(ps[0][2]||1),{mode,...opts})
 }
 strip(rows,c,mode=INK,o={}){
  // Rows are the shared seams between curved panels. Using one curve
  // on either side allows a thin trim to follow the join without gaps.
  let points=rows.map(p=>curve(p)),n=o.n||Math.max(10,rows[0].length*6)
  let m=o.m||Math.max(2,rows.length*2)
  this.add(n,m,(u,v)=>{
   const f=v*(points.length-1),i=Math.min(Math.floor(f),points.length-2)
   let a=points[i](u),b=points[i+1](u),k=f-i
   let x=mix(a[0],b[0],k),y=mix(a[1],b[1],k),d=mix(a[2],b[2],k)
   return pt(x,y,d-(o.raise||0)*4*v*(1-v))
  },c,{grade:-1,mode,...o})
 }
 arc(x,y,d,rx,ry,w,c,mode=INK,start=0,end=TAU,power=1,opts={}){
  const n=opts.n||Math.max(14,Math.ceil(Math.abs(end-start)*11))
  let N=Math.min(50,Math.ceil(n/1.6))
  let a=Array.from({length:N+1},(_,j)=>{
   const t=mix(start,end,j/N)
   return pt(x+rx*sym(Math.cos(t),power),y+ry*sym(Math.sin(t),power),d)
  })
  this.line(a,c,w*d,{axis:'z',mode,n,m:opts.m||7,...opts})
 }
 bead(x,y,d,rx,ry,c,mode=INK,size=.62){
  this.oval(pt(x,y,d),[rx*d,ry*d,Math.min(rx,ry)*size*d],c,{mode,n:rx<.019?8:rx<.064?13:20,m:rx<.019?5:8})
 }
 cut(edge,holes,map,c,opts={}){
  const begin=this.uv.length
  super.cut(edge,holes,map,c,opts)
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
  for(let i=begin;i<this.uv.length;i+=2){
   let x=this.uv[i],y=this.uv[i+1];x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)
  }
  for(let i=begin;i<this.uv.length;i+=2){
   this.uv[i]=.043+.91*(this.uv[i]-x0)/Math.max(.001,x1-x0)
   this.uv[i+1]=.043+.91*(this.uv[i+1]-y0)/Math.max(.001,y1-y0)
  }
 }
 fill(poly,d,c,mode=INK,holes=[],opts={}){
  this.cut(poly,holes,(x,y)=>pt(x,y,d),c,{mode,...opts})
 }
 brush(ps,c,mode=INK,o={}){
  this.ribbon(path(ps),c,{mode,axis:'y',...o})
 }
 emblem(x,y,d,w,h=w,cell=[0,0,1,1],color=this.c.dark,shape=1){
  let idx=this.uv.length
  this.add(28,6,(u,v)=>{
   let p=2*u-1,q=2*v-1,r=.499*Math.min(1,shape)
   return pt(x+.5*w*p,y+.5*h*q*Math.sqrt(Math.max(.003,1-(1-r*2)*p*p)),d-.004*(1-q*q)*(1-p*p))
  },color,{mode:LETTER})
  for(let i=idx;i<this.uv.length;i+=2){this.uv[i]=cell[0]+this.uv[i]*cell[2];this.uv[i+1]=cell[1]+this.uv[i+1]*cell[3]}
 }
 band(x,y,d,rx,ry,rot,c1,c2,mode=INK,depth=.014){
  const f=t=>[x+Math.cos(rot)*rx*t,y+Math.sin(rot)*rx*t,d]
  const end=1.49
  let pts=Array.from({length:7},(_,i)=>{
   let t=i/3-1
   let p=f(t)
   return [...p,ry*Math.pow(Math.cos(t*end),.79)]
  })
  this.brush(pts,c1,mode,{axis:[-Math.sin(rot),Math.cos(rot),0],bow:depth/ry,shade:c2})
 }
 place(group,mat){
  let g=this.build()
  let o=mesh(group,g,mat)
  o.name='cabinet-'+this.id
  return o
 }
}
// The moving steering assembly is drawn in its own steering-column frame.
export class Helm extends Cabinet{
 constructor(id){super(id);this.c=tones(id)}
 rim({rx=.475,ry=.414,p=1,top=.43,bottom=-.368,depth=.026,r=.045,c=this.c.dark,mode=LACQUER,spans=[[0,TAU]],grip=true,bead=this.c.edge,wrap=0,rate=0,swell=.218}={}){
  const rail=(t,z=0,k=1)=>{
   const a=Math.cos(t),b=Math.sin(t)
   const x=rx*sym(a,p)
   let y=clamp(ry*sym(b,p),bottom,top)
   return [x*k,y*k,z+depth*Math.sin(2*t)**2+rate*b,r*(1+swell*Math.pow(Math.abs(a),5))]
  }
  for(let [l,h] of spans){
   const n=Math.ceil((h-l)*21)
   let pts=Array.from({length:n+1},(_,i)=>rail(mix(l,h,i/n)))
   this.line(pts,c,0,{axis:'z',mode,n,m:14,shade:c})
   let stripe=pts.map(([x,y,z,w])=>[x*.985,y*.984,z+w*.997,w*.074])
   if(bead)this.line(stripe,bead,0,{mode:GILDING,n,m:5})
   if(grip)for(let mid of [0,PI,-PI,TAU]){
    let a=Math.max(l,mid-.572),b=Math.min(h,mid+.54)
    if(a>=b-.008)continue
    let count=Math.max(2,Math.ceil((b-a)*24))
    this.line(Array.from({length:count+1},(_,i)=>{
     let [x,y,z,w]=rail(mix(a,b,i/count));return [x,y,z,w*1.089]
    }),typeof grip==='string'?grip:this.c.deep,r,{mode:wrap?CORD:LACQUER,axis:'z',n:count,m:12})
   }
   if(wrap||grip){
    const cuff=t=>{
     const d=rail(t),a=rail(t-.012),b=rail(t+.012)
     let theta=Math.atan2(b[1]-a[1],b[0]-a[0])+PI*.5
     let range=d[3]*(Math.abs(Math.sin(t))<.533?1.119:1.027)
     this.add(14,3,(u,v)=>{
      let q=u*TAU,k=(v-.5)*.014
      const rad=(range+.003*Math.sin(PI*v))*Math.cos(q)
      return [d[0]+rad*Math.cos(theta)+k*Math.sin(theta),d[1]+rad*Math.sin(theta)-k*Math.cos(theta),d[2]+(range+.002)*Math.sin(q)]
     },bead||this.c.gold,{mode:GILDING})
    }
    for(let t of [l+.021,h-.021,...[-1,0,1,2].flatMap(k=>[PI*k-.582,PI*k+.551])]){
      if(t<=l||t>=h||h-l>6.28&&(t===l+.021||t===h-.021))continue
      cuff(t)
    }
    if(wrap>0){
     for(let t=Math.ceil(l*wrap/TAU)*TAU/wrap;t<h;t+=TAU/wrap)if(Math.abs(Math.sin(t))>.61)cuff(t)
    }
   }
  }
  this.rail=rail
 }
 // Lower the spokes relative to the dial aperture and raise the upper
 // lip. Rims and the fittings use the same change of polar angle: the
 // joints remain closed as the column turns under the driver's hands.
 fitOpening({fall=.279,raise=.083,open=1.121}={}){
  const xyz=this.vertex
  for(let i=0;i<xyz.length;i+=3){
   let x=xyz[i],y=xyz[i+1],r=Math.hypot(x,y)
   if(r<=.123)continue
   const f=fall*smooth(r,.123,.287)*(1-smooth(Math.abs(y/r),.316,.992))
   const l=x>=0?1:-1,c=Math.cos(f),s=Math.sin(f)*l
   const width=1+(open-1)*smooth(r,.138,.431)
   xyz[i]=(x*c+y*s)*width
   xyz[i+1]=y*c-x*s+raise*smooth(y,.09,.422)
  }
 }
 spoke(points,c=this.c.mid,mode=INK,trim=this.c.edge,h=.017){
  let ps=points.map(([x,y,r,z=0])=>[x,y,z,r])
  this.ribbon(ps,c,{axis:'y',shade:this.c.deep,mode,bow:.42,m:8})
  this.ribbon(ps.map(([x,y,z,r])=>[x,y,z-.018,r*1.137]),this.c.dark,{axis:'y',mode:LACQUER,bow:-.478})
  if(trim)this.line(ps.map(([x,y,z,r])=>[x,y+r*.81,z+.34*r,.0045]),trim,.003,{mode:GILDING})
 }
 medallion({r=.112,c=this.c.deep,trim=this.c.gold,shape=1,n=0,mode=LACQUER,scroll=true,z=.083}={}){
  this.oval([0,0,.004],[r*1.043,r*1.013,z*.771],this.c.dark,{mode:LACQUER})
  this.add(56,10,(u,v)=>{
   let a=TAU*u,b=.91+.063*Math.sin(PI*v),k=1+.036*Math.cos(n*a)
   return [r*sym(Math.cos(a),shape)*b*k,r*sym(Math.sin(a),shape)*b*k,z*v]
  },c,{mode,shade:this.c.dark,grade:-1})
  let edge=circle(0,0,r,r,56).map(([x,y],j)=>{
   let k=1+.036*Math.cos(n*j*TAU/56)
   return [r*sym(x/r,shape)*k*.942,r*sym(y/r,shape)*k*.942,z+.002]
  })
  this.line(edge,trim,.0067,{mode:GILDING,n:65})
  this.add(28,10,(u,v)=>{
   let a=TAU*u,k=1+.036*Math.cos(n*a)
   return [r*sym(Math.cos(a),shape)*k*v*.98,r*sym(Math.sin(a),shape)*k*v*.98,z]
  },c,{mode})
  if(scroll){
   let index=this.uv.length
   this.add(8,8,(u,v)=>[(u-.5)*r*1.279,(v-.5)*r*1.279,z+.005],c,{mode:LETTER})
   for(let i=index;i<this.uv.length;i+=2){this.uv[i]*=.25;this.uv[i+1]*=.5}
  }
 }
}
