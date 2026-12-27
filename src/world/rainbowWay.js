import {rng,smooth,mix} from '../data.js'
import {PI,TAU} from '../util.js'
import {edge} from '../forks.js'
import {skin} from '../craft.js'
import {piece} from './fabrication.js'
import {overChasm} from './skyTrestle.js'
import {beam,chain,jewel,carved} from './toolkit.js'

const {cos,sin,abs,max}=Math
const brass='#c98946',dust='#c39c6d',red='#b64620',verm='#9d3b1f',iron='#32261e',birch='#6a2d1b'
const hemp='#ad814a',tea='#38635c',soot='#362d26',wood='#884b26',pine='#753d1a',smoke='#42281d',tan='#e6b260'
const ash='#877461',grey='#62554a',green='#516749',pearl='#ffe1a7',blue='#174249'
const both=[-1,1]

// The upper and lower chords cross at each projecting transom. Every
// joint is sampled on its own side of the curve, keeping the cant and
// clearance correct when the right-hand approach opens up at the fork.
function timberBow(o,a,z,H,n,num){
 const {t}=o,R=rng(91139+a)
 function point(u,k,x,h){
  let p=t.sample(mix(a,z,u)),d=k*(edge(p,k)+x)
  return [p.x+p.right*d,p.y+h+p.bank*d,p.z+p.sin*d]
 }
 const height=u=>max(0,4*u*(1-u))*.68*H+sin(PI*u)*H*.32-.318
 const arm=(j,k,x,h=0)=>point(j/n,k,x,height(j/n)+h)
 piece(o,'interlock'+a,b=>{
  for(let k of both){
   // Alternating logs pass above and below the sloping weave of
   // struts, fastened by lacquered cheek blocks at the exposed ends.
   for(let j=0;j<n;j++){
    let u=j/n,v=(j+1)/n
    let base=(j,x,y)=>point(j/n,k,x,y)
    const lumber=(p,q,c,r,R=r)=>beam(b,p,q,r,c,R,7,skin.wood)
    const link=(d,X,h,g,r,c)=>lumber(base(j,X,h),base(j+d,X,g),c,r)
    link(1,1.493,-.087,-.087,.459,pine)
    link(1,2.381,-.421,-.421,.398,smoke)
    link(1,1.478,-1.528,-1.528,.527,wood)
    link(1,2.208,-2.134,-2.134,.398,iron)
    if(j%2===0)link(1,2.229,-.427,-2.067,.216,hemp)
    else link(1,2.229,-2.06,-.42,.216,hemp)
    for(let l=0;l<3;l++){
     let x=1.533+l*.578,c=l===0?verm:l===1?wood:birch
     let h=l===0?-.228:l===1?.33:-.518
     let q0=arm(j,k,x,h),q1=arm(j+1,k,x,h)
     lumber(q0,q1,c,.417)
     let p=q0.map((val,i)=>mix(val,q1[i],.062))
     beam(b,q0,p,.442,l===1?brass:iron,.444,7)
    }
    // The ring of the mortise is visible all the way down the descent.
    if(j>0){
     let y=height(u)
     lumber(base(j,1.313,-.391),base(j,1.313,y+.42),j%3===0?red:pine,.279)
     lumber(base(j,2.746,-.791),base(j,2.746,y+.28),brown,.203)
     beam(b,arm(j,k,.647,-.122),arm(j,k,3.417,-.122),.301,birch,.312,6,skin.wood)
     beam(b,arm(j,k,.577,-.122),arm(j,k,.731,-.122),.234,brass,.237,7)
     if(y>2.485){
      for(let h of [1.473,y-.693]){
       beam(b,base(j,1.313,h),base(j,1.313,h+.223),.326,brass,.326,7)
      }
      const outlet=(j%2===0&&j>n/2||j%2===1&&j<n/2)?-1:1
      let next=Math.max(0,Math.min(n,j+outlet))
      lumber(base(j,1.942,.491),arm(next,k,1.946,-.419),R()<.431?wood:verm,.228)
      if(y>7.947){
       let pillar=h=>base(j,1.171,h)
       beam(b,pillar(.095),pillar(.396),.484,ash,.474,8)
       beam(b,pillar(.396),pillar(.591),.499,brass,.388,8)
       for(let r=0;r<3;r++){
        let X=1.259-1.111*(r%2),h=y-1.517+.268*r
        beam(b,base(j,.966+1.194+.347*r,h),base(j,.954-.28*r,h),.195,[red,tea,brass][r],.19,4)
        beam(b,base(j-.108-r*.073,X+.728,h+.137),base(j+.108+r*.073,X+.728,h+.137),.118,r===1?red:wood,.147,4)
       }
       let d=Math.min(5.43,.31*y)
       for(let side of both)lumber(base(j,1.379,y-d),arm(j+side*.731,k,1.379,-.632),red,.172)
      }
     }
     if(j%3===0&&y>6.54){
      const P=base(j,.886,4.791)
      beam(b,P,base(j,.886,y-.342),.041,iron)
      b.lantern(...P,red,2.109)
      let tassel=base(j,.886,4.12)
      b.pole(tassel[0],tassel[2],tassel[1]-.614,.394,.147,brass,.187,7)
      b.pole(tassel[0],tassel[2],tassel[1]-.972,.363,.174,verm,.106,7)
      jewel(b,...base(j,.89,3.53),.174,.156,.174,pearl,7,5)
     }
    }
    for(let s of [0,1]){
     let U=s?v:u
     if(s&&j<n-1)continue
     // Two opposed heel blocks sit below the carriageway.
     lumber(point(U,k,-3.168,-1.986),point(U,k,3.844,-1.986),wood,.442)
     lumber(point(U,k,-1.231,-5.917),point(U,k,3.166,-2.263),birch,.348)
     if(j===0||s){
      const p=point(U,k,1.447,-5)
      b.pole(p[0],p[2],p[1]-.716,6.476,1.423,grey,.967,9,skin.brick)
      for(let h of [1.21,1.516])b.pole(p[0],p[2],p[1]+5+h,.242,1.108,ash,.936,9,skin.wall)
     }
    }
   }
  }
  // A strip of barrel tiles lies on each bow. The dark undersides
  // catch a thin red painted fascia, with a curved ridge at the crown.
  for(let k of both){
   for(let j=0;j<n;j++)for(let l=0;l<3;l++){
    const crest=(u,v,dy=0)=>{
     let h=height(u)+.722+.937*(1.-abs(v))**2
     if(u>.281&&u<.719&&!num)h+=.214
     return point(u,k,2.046+v*(1.476+1.652*smooth(h,4,9.13)),h+dy)
    }
    let u=j/n,v=(j+1)/n
    for(let side of both){
     let L=side*l/3,R=side*(l+1)/3
     b.quad(crest(u,L),crest(u,R),crest(v,R),crest(v,L),blue,1.13-.104*l,skin.tile)
     if(l===2){
      b.quad(crest(u,R),crest(v,R),crest(v,R,-.181),crest(u,R,-.181),brass,.847)
      b.quad(crest(u,R,-.181),crest(v,R,-.181),crest(v,R,-.318),crest(u,R,-.318),verm)
      b.quad(crest(u,R,-.318),crest(v,R,-.318),crest(v,.138*R,.229),crest(u,.138*R,.229),birch,.826,skin.wood)
     }
    }
    if(l===0)beam(b,crest(u,0,.072),crest(v,0,.072),.172,blue,.16,6,skin.tile)
   }
  }
  let last=0
  for(let j=2;j<=n-2;j+=2){
   let rise=height(j/n)
   if(rise<12.276)continue
   let q=(k,d,h=0)=>arm(j,k,d,h)
   beam(b,q(-1,2.73),q(1,2.73),.452,wood,.452,8,skin.wood)
   beam(b,q(-1,2.441,.522),q(1,2.441,.522),.226,verm,.226,6,skin.wood)
   beam(b,q(-1,1.214,-.535),q(1,1.214,-.535),.22,tea,.22,6,skin.wood)
   if(last)for(let k of both){
    beam(b,arm(last,k,1.753,.313),q(-k,1.753,.342),.132,smoke,.132,6,skin.wood)
   }
   for(let k of both){
    beam(b,q(k,1.367,-3.237),q(k,-2.182,-.488),.317,verm,.269,6,skin.wood)
    beam(b,q(k,-1.114,-1.966),q(k,-3.19,-.461),.182,wood,.164)
    beam(b,q(k,-2.737,-.598),q(k,-2.737,.831),.177,brass,.227,6)
   }
   if(!last||height((j+2)/n)<12.276){
    let p=(x,h,u=0)=>point((j+u)/n,x<0?-1:1,abs(x)-edge(t.sample(mix(a,z,(j+u)/n)),x<0?-1:1),rise+h)
    // A cut-out cloud above the open centre. The lowest curled ends
    // remain a full carriageway above the surface at maximum bank.
    for(let k of both){
     let line=[p(10.71*k,-4.187),p(10.04*k,-2.73),p(8.86*k,-2.553),p(8.12*k,-2.667),p(7.71*k,-2.13),p(8.076*k,-1.791),p(8.599*k,-2.116)]
     carved(b,line,brass,.127,6,3)
     let w=[p(k*9.86,-2.38),p(k*9.176,-1.719),p(k*7.387,-1.498),p(k*5.136,-1.064),p(k*4.621,-.263)]
     carved(b,w,red,.17,6,3)
     for(let i=6;i<=10;i++){
      let x=k*(i+.21)
      beam(b,p(x,-1.228-.172*(i-6)),p(x,-.409),.077,wood)
     }
    }
    for(let h of [.791,1.196])beam(b,p(-11.277,h),p(11.277,h),.175,h>1?brass:blue,.175,5)
    for(let j=-10;j<=10;j++){
     let q=p(j,.78)
     jewel(b,...q,.123,.221,.176,j%3?red:brass,6,4)
    }
   }
   last=j
  }
 })
}
const brown='#5f4026'

export function rainbowWay(o){
 const {t}=o
 timberBow(o,9706.741,9815.372,19.186,16,0)
 timberBow(o,9815.372,9894.825,13.883,12,1)
 overChasm(o,[9567,9598,9624,9650,9677,9707,9741,9778,9815,9856,9895,9925,9951,9973,9997,10021,10047,10084,10118,10152,10186,10221,10256])
}

