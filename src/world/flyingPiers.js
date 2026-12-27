import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {edge} from '../forks.js'
import {clamp,mix} from '../data.js'
import {piece} from './fabrication.js'
import {beam,carved,jewel,chain} from './toolkit.js'
import {buildPart} from './movingPart.js'
const {sin,cos,abs,min,max}=Math
const pair=[-1,1]
const vermilion='#a63c25',coral='#c6552c',ash='#86412b',umber='#4f2920',lapis='#185158',pool='#248480',gold='#e6aa52',bone='#ffda8e',rope='#976845',terra='#b56b43'
// Each list gives the *actual* abutment stations. The moon span passes
// over two decks in a single bay. The oblique gate above the market
// has one narrower leg to clear the inner curve below.
const plans=[
 [0,[7399,7433,7463,7494,7539,7583,7627,7674,7716,7733.5]],
 [0,[7840.8,7877,7910,7941,7975,8015,8054,8089]],
 [0,[9867,9908,9942,9978,10008,10081,10129,10171,10274,10314,10354,10389,10429,10471,10508]],
 [3,[3091,3126,3169,3219,3269,3318,3372,3411,3448,3524,3567,3595]],
 [1,[376,410,423.7]],[1,[522.7,570,610,650,698,743,781,823]],
 // End the last pier short of the break. The centre-line over the void
 // is an interpolated reference for flight, 12 metres above the far lip.
 [4,[5571,5612,5643,5671.8]],[5,[6846,6897,6946,6996,7046,7099,7155,7212,7253]]
]
export function redSpans(t,s,r){
 if(t.id!==2)return false
 return plans.some(([j,list])=>j===r&&s>list[0]-17&&s<list.at(-1)+17)
}
function sepals(b){
 // Open lotus centred below the principal intersections. The flowers
 // use the same paired colour as the two courses of the flying arch.
 b.pole(0,0,-.78,1.377,1.164,ash,1.91,16)
 const v=(a,r,y)=>[r*cos(a),y,r*sin(a)]
 for(let i=0;i<12;i++){
  let a=TAU*i/12
  let path=(u,k=0)=>v(a+.248*k*sin(PI*u)**.674,1.98+.59*sin(PI*u)-1.73*u*u,.319-u*2.08-.076*sin(u*PI))
  for(let j=0;j<6;j++)for(let k of pair){
   let u=j/6,l=(j+1)/6
   let q=b=>{let [x,y,z]=path(b);return [x*1.077,y,z*1.077]}
   b.quad(path(u,k),q(u),q(l),path(l,k),i%2?coral:pool,.826+.281*sin(l*PI))
   if(k<0)beam(b,path(u,k),path(l,k),.056,gold,.058,4)
  }
 }
 b.pole(0,0,-1.546,.129,.961,gold,.966,16)
 b.pole(0,0,-1.954,.419,.411,lapis,.851,14)
 jewel(b,0,-2.081,0,.364,.513,.364,bone,8,6)
}
function capital(b){
 const xy=(x,z,y,w,d,h,c,t=1)=>b.clad(skin.wood,x,y,z,w,h,d,c,1,t)
 xy(0,0,-1.411,3.37,3.37,.983,ash,1.279)
 xy(0,0,-.475,4.671,4.611,.56,lapis)
 for(let k of pair){
  for(let j of pair){
   beam(b,[k*1.342,-1.219,j*.729],[k*3.926,.447,j*.764],.273,vermilion,.341,5)
   beam(b,[k*1.161,-1.147,j*.926],[k*1.389,.317,j*2.877],.274,coral,.326,5)
  }
  xy(0,k*1.369,.093,8.651,1.156,.692,vermilion,1.07)
  xy(0,k*1.393,.532,9.239,1.188,.155,gold)
  xy(k*3.141,0,.764,1.353,6.703,.634,lapis,1.116)
  xy(k*3.247,0,1.362,1.466,7.746,.236,gold)
  for(let j of pair){
   xy(k*3.248,j*2.461,1.517,1.338,1.588,.881,ash,1.281)
   xy(k*3.253,j*2.499,2.189,1.688,1.621,.211,pool)
  }
 }
 xy(0,0,1.874,9.628,5.414,.491,umber)
}
function shaft(b){
 // Local Y is normalized so each red sandstone shaft actually reaches
 // its bed, even where the moon bay slopes laterally.
 b.pole(0,0,-1,1,2.138,terra,1.311,12,skin.brick)
 for(let j=0;j<8;j++){
  const a=j*TAU/8+.19,x=cos(a),z=sin(a)
  b.pole(x*1.415,z*1.415,-.847,.879,.487,ash,.29,7,skin.wood)
 }
 for(let h of [.13,.526,.874,.932]){
  let w=1.313+.85*h
  b.pole(0,0,-h,.034,w+.438,lapis,w+.397,12)
  b.pole(0,0,-h-.008,.008,w+.49,gold,w+.49,12)
  b.pole(0,0,-h+.032,.011,w+.41,ash,w+.543,12)
 }
}
function foot(b){
 for(let [a,h,r,R,c] of [[-4.713,4.918,4.813,4.16,ash],[.2,.28,4.263,4.263,terra],[.478,.327,4.126,3.612,ash],[.783,.514,3.587,3.351,lapis],[1.296,.147,3.471,3.562,gold],[1.441,.474,3.157,2.978,ash],[1.914,.354,2.944,2.489,terra]]){
  b.pole(0,0,a,h,r,c,R,12,h>2?skin.brick:h>.4?skin.wall:0)
 }
 for(let i=0;i<12;i++){
  let a=i*TAU/12
  b.pole(3.661*cos(a),3.661*sin(a),.48,.282,.42,terra,.288,6)
 }
}
function coffer(b){
 for(let k of pair){
  b.clad(skin.lintel,k*3.411,-.197,0,1.48,.862,5.927,vermilion)
  b.clad(skin.wall,k*3.372,.617,0,1.537,.253,5.916,gold)
 }
 for(let [x,y,c] of [[4.813,-.82,ash],[5.136,-.586,umber],[5.024,-.374,pool],[4.989,-.232,gold],[5.094,.133,lapis],[4.963,.368,gold]])b.prism(0,y,0,x*1.992,.312,6.279,c)
}
export function westernBridges(o){
 if(o.t.id!==2)return
 returns(o)
 const {t,terrain,at}=o
 const shoes=buildPart(o,'redPedestal',foot)
 const pillar=buildPart(o,'redFlute',shaft)
 const neck=buildPart(o,'lotusRafters',capital)
 const rim=buildPart(o,'lotusBlock',coffer)
 const bud=buildPart(o,'moonBoss',sepals)
 pillar.solid=neck.solid=rim.solid=true
 for(let [route,list] of plans){
  let narrow=!!route
  let house=route===3,moon=list[0]>9800
  let c=moon?lapis:house?ash:vermilion
  let lip=moon?vermilion:house?lapis:pool
  let scale=route?t.forks[route-1].scale:1
  let pt=(s,x=0,h=0)=>t.sample(s,x,h,{},route)
  // All heights here are measured from the deck at the lateral
  // coordinate. On the tight upper curve this matters by over a metre.
  let dot=(p,k,d,dx=0)=>{
   let w=edge(p,k),x=k*(w+dx)
   return [p.x+x*p.right,p.y+p.bank*x-d,p.z+x*p.sin]
  }
  let z=list.map((s,i)=>{
   let p=pt(s),height=p.y-terrain.at(p.x,p.z),u=clamp(p.width*.108,.628,1.28)
   let pad=1.346+abs(p.pitch)*3.146+abs(p.bank)*(p.width+.24)
   let base=p.y-pad
   if(height>3.38){
    let turn=-p.heading
    let centre=y=>({x:p.x,y,z:p.z}),y=base-2.331*u
    let d=max(3.789,y-p.y+height+5.186)
    at(pillar,centre(y-.839*u),turn,u,d,u)
    if(height>10*u+1.5)at(shoes,centre(p.y-height-.131),turn,u)
    at(neck,centre(y),turn,u)
    at(rim,centre(base),turn,p.width*.199,1,1)
    for(let k of pair){
     let x=k*(p.width*.813),a=pt(s,x,-pad-.1)
     if(!narrow&&height>12.4)at(bud,a,turn,.736)
    }
   }
   return {s,p,height,pad}
  })
  for(let k=0;k<z.length-1;k+=3){
   piece(o,'flyingArch_'+route+'_'+list[k],b=>{
    for(let j=k;j<min(k+3,z.length-1);j++){
     let a=z[j],e=z[j+1],L=e.s-a.s,l=L*scale,long=l>56
     let deep=min(long?18.743:12.63,l*.269,max(1.19,min(a.height,e.height)-4.341))
     if(house&&long)deep=9.572
     let n=Math.ceil(l/3.24)*2
     let slice=u=>{
      let arc=(1-cos(PI*u))*.5
      let p=pt(a.s+arc*L)
      let level=mix(a.pad,e.pad,arc)
      let gap=1.91+deep*(1-sin(PI*u))
      return {bottom:(k,d=0,x=0)=>dot(p,k,gap+d,-.811+x),upper:(k,d=0,x=0)=>dot(p,k,d+1.432,-.456+x),p,level}
     }
     let A=slice(0)
     for(let i=0;i<n;i++){
      let Z=slice((i+1)/n),g=i/n
      let key=i===n/2||i===n/2-1||i===2||i===n-3
      for(let side of pair){
       let slab=(a,b1,c1,d,col,m=0,shade=1)=>b.quad(a,b1,c1,d,col,shade,m)
       let v=(a,z,x,c,sl=0)=>slab(A.bottom(side,a,x),Z.bottom(side,a,x),Z.bottom(side,z,x),A.bottom(side,z,x),c,sl)
       v(-.24,.814,0,key?coral:c,skin.lintel)
       v(-.48,-.22,.014,gold)
       v(.804,1.071,.018,key?bone:lip)
       slab(A.bottom(side,1.071),Z.bottom(side,1.071),Z.bottom(side,1.071,-1.441),A.bottom(side,1.071,-1.441),umber)
       slab(A.bottom(side,-.48),Z.bottom(side,-.48),Z.bottom(side,-.48,-1.439),A.bottom(side,-.48,-1.439),lip)
       slab(A.bottom(side,-.48,-1.439),Z.bottom(side,-.48,-1.439),Z.bottom(side,1.071,-1.439),A.bottom(side,1.071,-1.439),ash,skin.wood)
       for(let [lo,hi,dx,color] of [[-.861,-.626,.154,c],[-.626,-.41,.179,gold],[-.416,.256,.083,umber],[.253,.433,.146,lip]]){
        slab(A.upper(side,lo,dx),Z.upper(side,lo,dx),Z.upper(side,hi,dx),A.upper(side,hi,dx),color)
       }
       if(i%3===0){
        beam(b,A.upper(side,-.256,-.674),A.bottom(side,.681,-.647),narrow?.247:.356,c,narrow?.271:.427,5,skin.wood)
       }
      }
      slabBottom(b,A,Z)
      if(i%3===0&&i>0){
       beam(b,A.bottom(-1,.478,-.771),A.bottom(1,.478,-.771),.47,lip,.47,6,skin.wood)
       if(i%6===0&&(long||moon||house)){
        let p=A.p
        at(bud,{...p,y:p.y-(1.91+deep*(1-sin(PI*g)))-.816},-p.heading,long?1.017:.729)
       }
      }
      A=Z
     }
     for(let side of pair)for(let u of [a,e]){
      let p=u.p,w=edge(p,side),q=[p.x,p.y-u.pad-1.56,p.z]
      let foot=dot(p,side,1.91+deep+.552,-1.467)
      let b0=[p.x,p.y-1.87-deep,p.z]
      beam(b,foot,b0,narrow?.568:.878,ash,.871,6,skin.wood)
      beam(b,foot,q,.638,lip,.742,7,skin.wood)
      beam(b,b0,dot(p,side,u.pad+.15,-2.166),.416,ash,.624,6,skin.wood)
     }
    }
   })
  }
 }
}
function slabBottom(b,A,Z){
 b.quad(A.upper(-1,-.441),A.upper(1,-.441),Z.upper(1,-.441),Z.upper(-1,-.441),umber,.896,skin.wood)
 b.quad(A.upper(-1,.038),A.upper(1,.038),Z.upper(1,.038),Z.upper(-1,.038),ash,.862,skin.lintel)
}

// Raise a battered return between the last pier and the point where
// the two roads meet. Even a two-metre sliver is very visible when
// travelling on the lower road.
function returns(o){
 const {t,terrain}=o
 for(let [lane,start,stop] of [[1,819,904],[1,293,377],[3,2982,3094],[3,3592,3621],[4,5518,5573],[4,5751,5976],[5,6841,6847],[5,7252,7266],[0,9879,10489]]){
  const ribbon=lane===0
  const n=Math.ceil((stop-start)/3.02)
  for(let k of [-1,1]){
   piece(o,'lipRevetment'+lane+'_'+start+'_'+k,b=>{
    let last
    for(let j=0;j<=n;j++){
     let s=start+(stop-start)*j/n
     let p=t.sample(s,0,0,{},lane)
     let x=k*(edge(p,k)-.381)
     let point=t.sample(s,x,0,{},lane)
     let h=point.y
     const foot=ribbon?(p.y+x*p.bank-1.675):min(h-2.5,terrain.at(point.x,point.z)-2.831)
     const deep=h-foot
     const facing=(u,dy=0,dw=0)=>{
      let dx=x+k*dw
      return [p.x+dx*p.right,h-deep*u+dy,p.z+dx*p.sin]
     }
     let row=[facing(0,-.318,-.17),facing(0,-.671,.238),facing(0,-.887,.298),facing(0,-1.074,.141),facing(1,0,ribbon?-.072:.219)]
     if(last){
      for(let f=0;f<4;f++){
       b.quad(last[f],row[f],row[f+1],last[f+1],
         [ash,gold,lapis,ribbon?vermilion:terra][f],f===3?.78:.933,f===3&&!ribbon?skin.brick:skin.lintel)
      }
      if(j%2===1)beam(b,facing(0,-1.266,.19),facing(1,0,ribbon?0:.283),.273,ribbon?gold:ash,ribbon?.237:.657,6,skin.wall)
     }
     if(!ribbon&&(j===0||j===n)){
      let x0=[p.x,p.y-1.61,p.z],x1=[p.x,foot,p.z]
      b.quad(x0,row[1],row[4],x1,terra,.762,skin.brick)
     }
     last=row
    }
   })
  }
 }
}
