import {cableSeat} from './journeys/cableSeat.js'
import {riverFrame} from './journeys/waterInk.js'
import {rainPlanks} from './world/wetPavers.js'
import {bambooScreen} from './world/dangLian.js'
import {snowPack} from './world/snowPack.js'
import {peonyThread} from './world/peonyRoute.js'
import {silkRise} from './celestialLoom.js'
import {skinUniforms} from './world/lotusHide.js'
import {lashDeck} from './world/tideDeck.js'
import {seasonedWood,arrowBoards} from './world/stonecut.js'
import {reflectedInk} from './contest/afterglow.js'
import {roadStone} from './world/wuRoad.js'
import {wetStone,underEaves,cascadeWet} from './surfaces.js'
import {emberlight} from './world/emberlight.js'
import {dividers} from './world/splitter.js'
import {anchor,parapet,joinBanks,rimStrips} from './world/banks.js'
import {hazeAt} from './fallShade.js'
import {shallowMirror} from './world/lotusFilm.js'
import {runnel} from './springs.js'
import {lashSurface} from './journeys/logMotion.js'
import {skin,layered} from './craft.js'
import {coverAt} from './shelter.js'
import {skyRise} from './paths/wingRoad.js'
import * as T from 'three'
import {rng,clamp,smooth,mix,mod} from './data.js'
import {basic,canvas,imgs,texture,mesh,geom,color,TAU} from './util.js'
import {edge} from './forks.js'
import {paperRoad,roadSheen} from './paving.js'

import {lacedDeck} from './journeys/jadeCut.js'
import {kilnBoard} from './journeys/blueWash.js'
export function planks(id,p){
 if(imgs['timber'+id])return texture(imgs['timber'+id],true,6)
 if(id===10)return kilnBoard()
 if(id===11)return lacedDeck()
 if(id===4)return rainPlanks()
 if(id===3)return arrowBoards()
 if(id===2)return seasonedWood(id,['#a46045','#2a141a','#f6c884','#714030','#ffb949','#285c5a'])
 if(id===1)return seasonedWood(id,['#9e6d51','#271923','#f5c790','#784132','#e1a44d','#a3311b'])
 if(id===0)return seasonedWood(id,['#966748','#2d2521','#efca8b','#694736','#deae62','#175253'])
 let g=canvas(768,1536),R=rng(7318+id)
 let dry=id===2||id===5
 g.fillStyle=dry?'#69432f':id===3?'#393c4c':'#3e3330';g.fillRect(0,0,768,1536)
 const line=(x,y,x1,y1,c,d=1)=>{g.beginPath();g.moveTo(x,y);g.lineTo(x1,y1);g.strokeStyle=c;g.lineWidth=d;g.stroke()}
 for(let y=0,j=0;y<1536;y+=48,j++){
  for(let k=0;k<4;k++){
   let x=(k-.5*(j%2))*256
   let grad=g.createLinearGradient(0,y,0,y+46)
   let body=dry?'#ba8059':id===3?'#807678':id===4?'#856b56':'#996b4e'
   let top=id===3?'#b9bdc2':'#d2a775'
   grad.addColorStop(0,top);grad.addColorStop(.065,body)
   grad.addColorStop(.798,body);grad.addColorStop(.975,dry?'#966242':'#745342')
   g.fillStyle=grad;g.fillRect(x,y,255,46)
   g.fillStyle=R()<.5?'rgba(33,42,51,'+R()*.18+')':'rgba(249,214,174,'+R()*.144+')';g.fillRect(x,y,255,46)
   for(let m=0;m<143;m++){
    let yy=y+R()*46,xx=x+R()*206
    line(xx,yy,xx+R()*61,yy+R()-.5,R()>.448?'#2a1c1518':'#ffe7bd19',R()*1.72)
   }
  }
  for(let x of [61,287,480,708]){
   g.fillStyle='#422d2cbd';g.beginPath();g.arc(x,y+24,3.83,0,TAU);g.fill()
   g.fillStyle='#9f8262';g.fillRect(x-2,y+21,3.75,2)
  }
 }
 for(let k of [-1,1]){
  g.save()
  if(k<0){g.translate(768,0);g.scale(-1,1)}
  const grad=g.createLinearGradient(0,0,183,0);grad.addColorStop(0,'#21314196');grad.addColorStop(1,'#281a1300')
  g.fillStyle=grad;g.fillRect(0,0,183,1536)
  for(let x of [16,37,42])line(x,0,x,1536,p.rim,x===16?6:2.7)
  if(id===3){
   g.fillStyle='#dbe8f1bb'
   for(let k=0;k<1536;k++)g.fillRect(0,k,25+R()*24+12*Math.sin(k*.031),1)
  }
  g.restore()
 }
 return texture(g.canvas,true,6)
}

export function ribbons(scene,t,P,light,clock,lights,puddle,shade){
 const glow=t.id===1||t.id===3||t.id===10?emberlight(t,lights):null
 joinBanks(t)
 for(let a of t.hairpins||[]){
  t.changes.add(Math.ceil(a.enter/t.step))
  t.changes.add(Math.floor(a.leave/t.step))
 }
 const taper=dividers(t)
 const {id,N,L,step}=t
 const paving=basic('#fff',{map:paperRoad(id),vertexColors:true,side:T.DoubleSide})
 const wood=basic('#fff',{map:planks(id,P),vertexColors:true,side:T.DoubleSide})
 const shimmer=reflectedInk(),floating=id===11?cableSeat(t):id===10?lashSurface(t):id===0||id===2?lashDeck(t,shimmer):null
 if(id===3)Object.assign(shimmer.uniforms,{footfall:{value:new T.Vector4(0,0,70,0)},tongue:{value:new T.Vector4(0,0,0,0)},nock:{value:new T.Vector4(-1,0,0,0)},pondMatrix:{value:new T.Matrix4()},pondImage:{value:null},pondVisible:{value:0}})
 if(id===1)shimmer.uniforms.canalTime={value:0}
 if(id===2)shimmer.uniforms.yardang={value:Array.from({length:4},()=>new T.Vector4(0,0,0,0))}
 const tide=id===11?riverFrame(shimmer.uniforms):null
 if(id===10)shimmer.uniforms.ferryInk={value:new T.Vector4()}
 const skinHead=id===2?skinUniforms(shimmer):null
 const embroidery=id===2?peonyThread(shimmer):null
 const membrane=id===4?bambooScreen(shimmer):id===3?snowPack(shimmer):skinHead?{tick(r){skinHead.tick(r);embroidery.tick(r)},release(){skinHead.release();embroidery.release()}}:null
 const glint=id===0?shallowMirror(t,shimmer):null
 const coat=roadSheen(paving,id,P,clock,null,false,puddle,shade,shimmer)
 roadSheen(wood,id,P,clock,coat,true,puddle,shade,shimmer)
 const sides=layered(basic('#fff',{map:coat,vertexColors:true,side:T.DoubleSide}),coat,.476)
 light.receive(paving,'street');light.receive(wood,'street');light.receive(sides)
 let strips=[]
 function bake(line,nRow,fork){
  const at=i=>line[i===nRow&&!fork?0:i]
  const seg=112,standard=fork?8:id===2?24:14,dist=fork?fork.spacing:step

  let motion=null
  const q=(i,x,y=0)=>{
   motion?.row(i,x)
   let p=at(i)
   return [p.x+Math.cos(p.heading)*x,p.y+p.bank*x+y+(fork?0:id===2?silkRise(i*dist,x):id===7?skyRise(i*dist,x):0),p.z+Math.sin(p.heading)*x]
  }
  const stops=fork?fork.changes:t.changes
  const skips=new Map(t.spans.filter(w=>w.route===(fork?.id||0)&&!w.wet).map(w=>[w.launch,w.end]))
  for(let a=0;a<nRow;){
   if(skips.has(a)){a=skips.get(a);continue}
   let woodDeck=at(a).material==='timber'
   const style=parapet(t,a*dist+1e-4,fork),origin=anchor(t,a*dist+1e-4,fork)
   const repeats=woodDeck?Math.round(nRow*dist/(fork?21:25)):Math.round(nRow*dist/(fork?29:36))
   let n=Math.min(seg,nRow-a)
   if(stops)for(let j=1;j<n;j++)if(stops.has(a+j)){n=j;break}
   motion=id===11?(!fork&&a*dist<9194&&(a+n)*dist>8693?floating:null):id===10?(fork?.id===6?floating:null):floating&&!fork&&(id===2?a*dist<5842&&(a+n)*dist>5547:a*dist<7964&&(a+n)*dist>7440)?floating:null
   const sheet=id===4&&!fork&&(a*dist<5358&&(a+n)*dist>4877||a*dist<747&&(a+n)*dist>358)
   const raft=id===10&&fork?.id===6
   const ploughed=id===3&&!fork&&a*dist<9490&&(a+n)*dist>8961,across=raft?114:ploughed||sheet?32:id===7&&!fork&&a*dist<11460&&(a+n)*dist>11059?36:standard
   let vs=[],ix=[],uv=[],rgb=[],tiles=[],dye=[],lit=[]
   const span=j=>{
    let p=at(a+j)
    return j===n&&p.incoming?p.incoming:p
   }
   for(let j=0;j<=n;j++){
    let i=a+j,w=span(j),m=i*dist
    let styleAt=parapet(t,m,fork),[r0,g0,b0]=styleAt.tint
    let cast=coverAt(t,(fork?.s||0)+i*t.step,fork?.id||0)
    for(let k=0;k<=across;k++){
     let x=mix(-w.left,w.rightEdge,k/across),f=k/across,v=Math.abs(f*2-1)
     // Nineteen logs tied into a floating crossing. The crowns stay
     // inside the contact allowance, even as the outer gunwale rises.
     let log=raft?(.5-.5*Math.cos(TAU*f*19)):0
     let rise=raft?(w.wash||0)*(.053*log-.038):0
     vs.push(...q(i,x,rise));if(glow)glow(vs,lit);uv.push(f,i/nRow*repeats)
     let s=1-.134*smooth(v,.78,1)
     s-=Math.max(0,Math.cos(m*.031)*.078+Math.cos(m*.143)*.056)*smooth(v,.24,1)
     let illuminated=(.5+.5*Math.cos(m*TAU/(id===1?18:24)))**1.9*smooth(v,.34,.985)
     let shadow=id===6&&!fork&&m>5931&&m<6176?coverAt(t,m,0,x):cast
     let lamp=shadow*Math.pow(.5+.5*Math.cos(m*.45),4)*(.54+.46*v)
     s*=1-shadow*.477+.148*lamp
     if(id===5&&fork?.id===7){
      const beam=(d,k,b)=>Math.exp(-((m-d-x*k)**2)/b)
      const day=.34*beam(69,-.592,23)+.726*beam(102,.485,27)+.644*beam(133,-.627,42)+.379*beam(165,.487,23)
      const occlude=.14*smooth(m,40,89)*(1-smooth(m,133,197))+.114*shadow
      const wet=s*(1-occlude)
      rgb.push(wet+day,wet+.697*day+.024*occlude,wet+.329*day+.234*occlude)
     }
     else if(id===5&&fork?.id===6){
      let light=.51*Math.exp(-((m-217)**2)/6300)*(.617+.81*v)
      rgb.push((1.06+light)*s,(1.009+.49*light)*s,(.992+.114*light)*s)
     }
     else if(id===6&&fork?.id===7){
      const window=Math.pow(.5+.5*Math.cos((m-3.56-.57*x)*TAU/8.734),3)
      const day=.481*window*(.31+.69*v)*shadow
      const wood=s*(1-.26*shadow)
      rgb.push(wood+day,wood*.933+day*.779,wood*.81+day*.592+.077*shadow)
     }
     else if(id===6&&fork?.id===6){
      let day=Math.exp(-((m-155.3-.381*x)**2)/25)+Math.exp(-((m-208.2-.427*x)**2)/45)
      let wick=v*.96*shadow*Math.exp(-8*(1-Math.cos((m-115.63)*TAU/18.81)))
      let dye=(1-.536*shadow)*s+.573*day
      rgb.push(dye+.043*s+.371*wick,dye+.164*wick+.038*shadow,dye+.057*wick+.062*shadow)
     }
     else if(id===6&&fork?.id===4){
      let day=.451*Math.pow(.5+.5*Math.cos(.071*m+.31*x+Math.sin(m*.139)),5)*(1-v*.291)
      rgb.push(s*(.969+day)+lamp*.213,s*(.936+.87*day)+.123*lamp,s*(.909+.516*day))
     }
     else if(id===3)rgb.push(.823*s,s*.896,s*.981)
     else if(id===1)rgb.push(s*.98+illuminated*.208,s*.971+illuminated*.091,s*.996+illuminated*.069)
     else if(id===4)rgb.push(s*.976,s,s*1.027)
     else if(id===7)roadStone(rgb,s,lamp,fork,m,woodDeck)
     else if(id===8&&at(i).material==='reef')rgb.push((.841+.043*v)*s,1.112*s,1.336*s)
     else if(id===9&&woodDeck)rgb.push(1.14*s+lamp*.297,1.078*s+lamp*.172,.976*s+lamp*.113)
     else rgb.push(s+.207*lamp,s*.992+.076*lamp,s*.971)
     let field=styleAt.key==='dune'||styleAt.key==='snow'?1:styleAt.key==='moss'||styleAt.key==='earth'||styleAt.key==='bamboo'?.7:styleAt.key==='cloud'?.35:.13
     if((id===1||id===3||id===10||id===11)&&fork)field=-fork.id
     if(id===6&&fork?.id===3)field=-smooth(Math.min(m,fork.len-m),4,27)
     if(id===6&&fork?.id===2)field=1+smooth(Math.min(m,fork.len-m),3,27)
     if(id===4)field=wetStone(vs[vs.length-3],vs[vs.length-1],fork?.id===3?underEaves(m):0)
     if(id===0&&fork?.id===3)field=-2
     if(id===0&&fork?.id===1)field=-3
     let film=id===0&&fork?.id===3?hazeAt(fork.s+m/fork.scale,x):id===0&&!fork?runnel(m,x):id===5||id===6||id===7?cascadeWet(id,fork?.id||0,(fork?.s||0)+i*t.step,x,w.width):at(i).wash||0
     if(id===3||id===4||id===11)film=x
     if(id===2){
      film=x
      if(!fork&&m>1942&&m<2750){
       const fade=smooth(m,1942,2161)*(1-smooth(m,2530,2750))
       field=mix(field,.167,fade)
      }
     }
     dye.push(id===4&&fork?(fork.id===1?-(fork.s+m/fork.scale):-1800-m):id===7&&fork?.id===4||id===0&&(fork?.id===3||fork?.id===1)?fork.s+m/fork.scale:m,field,film)
     let tone=.957+.041*Math.cos(.029*m+.17*f)+.023*Math.sin(.082*m-.84*f)
     let l=rgb.length
     rgb[l-3]*=tone*r0;rgb[l-2]*=tone*g0;rgb[l-1]*=tone*b0
     if(j<n&&k<across){
      let z=j*(across+1)+k,h=z+across+1
      ix.push(z,z+1,h,h,z+1,h+1)
     }
    }
   }
   const road=mesh(scene,geom(vs,ix,uv,rgb),woodDeck?wood:paving)
   if(id===0&&fork?.id===1)road.userData.noReflection=true
   road.geometry.setAttribute('dye',new T.Float32BufferAttribute(dye,3))
   if(glow)road.geometry.setAttribute('ember',new T.Float32BufferAttribute(lit,2))
   motion?.sew(road)
   if(ploughed||sheet)membrane.sew(road.geometry)
   if(__DEV__)road.userData.road={route:fork?.id||0,start:a,end:a+n}
   vs=[];ix=[];rgb=[];uv=[]
   let corners=[[],[]]
   for(let k of [-1,1])for(let j=0;j<=n;j++)
    corners[k<0?0:1][j]=taper(fork?.id||0,a+j,k,j===0,j===n)
   const wall=id===3&&style.form!=='rope'&&style.key!=='weir'
   let toe=[]
   if(wall)for(let j=0;j<=n;j++){
    const i=a+j,v=span(j)
    let bottom=at(i).y-18
    for(let k of [-1,1])for(let d of [0,2.1,5.1]){
     const [x,y,z]=q(i,k*(edge(v,k)+d))
     bottom=Math.min(bottom,t.terrain.at(x,z)-6.44-Math.abs(at(i).bank)*25)
    }
    toe.push(clamp(at(i).y-bottom,21,108))
   }
   function stripe(k,u,y,e,h,c,f=1,slot=skin.rock,hang=0){
    let co=color(c).multiplyScalar(f).toArray()
    let width=Math.max(.083,Math.hypot(e-u,h-y))
    for(let j=0;j<=n;j++){
     let z=vs.length/3,i=a+j,w=edge(span(j),k),m=i*dist
     const room=corners[k<0?0:1][j]
     const scale=(1-.953*(at(i).wash||0))*(room?.rise||1)
     const fit=room?Math.max(.007,Math.min(1,room.free/(id===3?.953:.644))):1
     const offset=hang?hang*Math.pow(Math.sin(Math.PI*(m-origin)/style.step),2):0
     const y0=wall&&y<-9.344?y<=-24?-toe[j]:-16.783:y
     const y1=wall&&h<-9.344?h<=-24?-toe[j]:-16.783:h
     vs.push(...q(i,k*(w+u*fit),y>0?(y+offset)*scale:y0),...q(i,k*(w+e*fit),h>0?(h+offset)*scale:y1))
     const U=m*(slot===skin.brick?.23:.319)
     uv.push(U,(y+u)*.314,U,(h+e)*.314)
     tiles.push(U,0,slot,U,(wall&&h<-9.344?y0-y1:width)*(slot===skin.brick?.25:.81),slot)
     rgb.push(...co,...co)
     if(j<n)ix.push(z,z+1,z+2,z+1,z+3,z+2)
    }
   }
   for(let k of [-1,1])if(fork||(!at(a+Math.floor(n/2)).doubleDivider&&at(a+Math.floor(n/2)).divider!==k))rimStrips(stripe,k,P,style,woodDeck)
   // The underside follows the curved trough too. A single wide
   // quad between its high edges would break through the centre line.
   const ribs=id===2&&!fork&&a*dist<10515&&(a+n)*dist>9859?12:id===7&&!fork&&a*dist<11460&&(a+n)*dist>11059?16:1
   for(let j=0;j<=n;j++)for(let h=0;h<=ribs;h++){
    let z=vs.length/3,i=a+j,w=span(j),u=h/ribs,k=z+ribs+1
    vs.push(...q(i,mix(-w.left+.59,w.rightEdge-.59,u),-1.811))
    rgb.push(.083,.067,.042)
    uv.push(i*.213,u*2);tiles.push(0,0,0)
    if(j<n&&h<ribs)ix.push(z,z+1,k,z+1,k+1,k)
   }
   // A clean end face reveals the layered deck at each broken lip.
   for(let i of [a,a+n]){
    const lip=t.spans.find(w=>!w.wet&&w.route===(fork?.id||0)&&(i===w.launch||i===w.end))
    let w=span(i-a)
    let j=i-a,left=w.left,right=w.rightEdge
    if(wall&&(lip||!fork&&parapet(t,mod(i*dist+(j===0?-1.7:.1),t.L)).form==='rope')){
     const deep=toe[j]
     for(let [base,top,d,col] of [[1.468,4.792,1.291,'#54657a'],[4.792,9.342,1.58,'#465569'],[9.342,deep,2.011,'#344564']]){
      let z=vs.length/3,dt=base===1.468?.951:base===4.792?1.291:1.58
      vs.push(...q(i,-left-dt,-base),...q(i,right+dt,-base),...q(i,-left-d,-top),...q(i,right+d,-top))
      let c=color(col).multiplyScalar(.856).toArray()
      rgb.push(...c,...c,...c,...c)
      let S=(left+right)*.214,H=(top-base)*.251
      uv.push(0,0,S,0,0,H,S,H);tiles.push(0,0,skin.brick,S,0,skin.brick,0,H,skin.brick,S,H,skin.brick)
      ix.push(z,z+1,z+2,z+1,z+3,z+2)
     }
    }
    if(!lip)continue
    for(let [y,top,co] of [[-1.811,-1.344,P.rock],[-1.344,-.19,woodDeck?P.wood:P.stone],[-.19,-.107,P.rim],[-.107,-.004,P.rock]]){
     let z=vs.length/3
     vs.push(...q(i,-w.left,y),...q(i,w.rightEdge,y),...q(i,-w.left,top),...q(i,w.rightEdge,top))
     let rgb1=color(co).multiplyScalar(y===-.19?1.249:.774).toArray()
     rgb.push(...rgb1,...rgb1,...rgb1,...rgb1)
     uv.push(0,y,3,y,0,top,3,top);tiles.push(0,y,2,4,y,2,0,top,2,4,top,2)
     ix.push(z,z+1,z+2,z+1,z+2,z+3)
    }
   }
   const railGeo=geom(vs,ix,uv,rgb)
   railGeo.setAttribute('tileCode',new T.Float32BufferAttribute(tiles,3))
   const rail=light.cast(mesh(scene,railGeo,sides))
   motion?.sew(rail)
   if(__DEV__)rail.userData.rail={route:fork?.id||0,start:a,end:a+n}
   road.geometry.computeBoundingSphere()
   strips.push({road,rail,b:road.geometry.boundingSphere})
   a+=n
  }
 }
 bake(t.rows,t.N,null)
 for(let f of t.forks)bake(f.rows,f.n,f)
 return {coat,shimmer,membrane,update(eye,quality,r,prefs){
  if(tide&&r)tide(r)
  if(id===1&&r)shimmer.uniforms.canalTime.value=r.t
  if(id===3&&r){
   const strike=r.me.icePulse
   shimmer.uniforms.footfall.value.set(strike?.s||0,strike?.x||0,r.t-(strike?.t??-70),strike?.clean?1:0)
   const v=r.me.torch
   shimmer.uniforms.tongue.value.set(v?.i??0,v?.w??0,v?.last?.i??0,v?.last?r.t-v.last.light:60)
   const q=r.me.hunt,age=r.t-(q?.last?.at??-100)
   shimmer.uniforms.nock.value.set(q?.i??-1,q?.high?1:-1,q?.aim??0,age<.776&&age>=0&&q?.last?.g.i===q.i?1-age/.776:0)
  }
  if(id===10&&r?.works.raft){
   const m=r.works.raft.wings
   shimmer.uniforms.ferryInk.value.set(m[2].run,m[0].run,m[2].speed,m[0].speed)
  }
  shimmer.update(r,prefs)
  glint?.(r,prefs)
  membrane?.tick(r)
  floating?.tick(r)
  const limit=quality===0?265:quality===1?352:439
  for(let it of strips){
   it.road.visible=it.rail.visible=it.b.center.distanceToSquared(eye)<(limit+it.b.radius)**2
  }
 }}
}
