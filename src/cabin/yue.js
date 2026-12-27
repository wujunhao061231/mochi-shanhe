import {PI,TAU} from '../util.js'
import {clamp,smooth,mix,damp} from '../data.js'
import {Cabinet,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,SLIP} from './pigment.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {line,facet,rail,blade,dot,pivot,spin,band,lozenge,inlay,thread,knuckle,hands} from './carving.js'
const {abs,sin,cos,pow,max,min}=Math

// 越剑凌霄. A diamond lattice cut in a dark sheath. A narrow white ridge
// and a darker bevel meet along an unbroken seam. Three jade settings on
// each cheek follow the drawn blades, leaving the forward view unobstructed.
const lacquer='#141f24',sword='#83aea0',ochre='#c19c50',gilt='#f5cb75',agate='#207168',light='#dbf1cd',tie='#a53922'
export const yue={
 draft:c=>({center:.017,top:-.427,curve:.04,window:.768,material:PATINA,finish:LACQUER,base:'#183738',deep:'#11202a',face:'#364e49',lacing:ochre,rim:gilt,mirrorCurve:.247,dial:4,hub:-.938,edgeHeight:.142,fuel:[-.625,-.648,.56,.131]}),
 carve(b,o,s){
  s.pair(k=>{
   facet(s,[[.312,-.762],[.51,-.536],[1.572,-.332],[1.764,-.417],[1.671,-.56],[.832,-.748]],.672,lacquer,LACQUER,ochre,.006)
   const y=x=>-.68+.18*(x-.47)
   band(s,[[.42,y(.42)],[.997,y(.997)],[1.378,y(1.378)],[1.711,y(1.711)]],.641,.098,'#2f4f49',PATINA,'#12272a',ochre)
   for(let j=0;j<9;j++){
    const x=.642+j*.115
    for(let m of [-1,1]){
     let v=y(x)+m*.042
     facet(s,[[x-.052,v-.011],[x,v+.043],[x+.056,v+.01],[x,v-.041]],.597,j%2?'#193b38':'#283933',LACQUER,'#aa8244',.0039)
     if(!((j+m)%2))dot(s,x,v,.592,.0085,ochre)
    }
   }
   blade(s,.203,-.468,.583,.138,1.622,.099,sword,PATINA,light,-.331,'#164440')
   line(s,[[.357,-.463],[1.023,-.394],[1.63,-.259],[1.819,-.221]],.548,light,.006)
   line(s,[[.351,-.483],[.881,-.475],[1.553,-.361],[1.821,-.218]],.546,ochre,.0026)
   rail(s,[[.118,-.839],[.693,-.847],[1.261,-.756],[1.698,-.594]],.574,agate,.023,JADE,gilt)
   for(let j=0;j<4;j++){
    const x=1.312+j*.082,y=-.682+.035*j
    line(s,[[x,y],[x+.059,y+.114]],.539,j?lacquer:ochre,.014,PATINA)
   }
   if(k===1){
    s.bead(.707,-.648,.564,.232,.143,lacquer,LACQUER,.151)
    for(let j=0;j<10;j++)s.arc(.706,-.64,.551-.00194*j,.183-.014*j,.107-.007*j,.0042,j%3===0?ochre:sword,PATINA,-PI*.97,PI*.97,.948,{n:43})
    dot(s,.706,-.64,.517,.044,'#63ad8c',JADE)
   }
   facet(s,[[1.298,.718],[1.468,.838],[1.724,.543],[1.569,.582]],.417,'#234f50',PATINA,gilt)
   for(let j=0;j<3;j++)line(s,[[1.408+.039*j,.773],[1.587+.05*j,.578]],.406,ochre,.008,PATINA)
  })
  b.pair(()=>line(b,[[.017,-.481],[.323,-.542],[.441,-.788]],.611,gilt,.007))
 },
 steer(h){
  h.rim({rx:.483,ry:.443,top:.408,p:.832,r:.037,c:agate,grip:lacquer,mode:PATINA,wrap:15,bead:ochre})
  h.pair(()=>{
   h.spoke([[.023,.04,.046],[.163,.065,.071],[.224,.014,.048],[.37,-.022,.044],[.467,.098,.014]],sword,PATINA,gilt,.024)
   h.spoke([[.051,-.007,.067],[.156,-.051,.036],[.299,-.094,.017],[.443,-.037,.01]],agate,JADE,ochre)
   for(let j=0;j<4;j++)h.line([[.142+j*.066,.075-j*.019,.048],[.174+j*.066,-.046-j*.011,.054]],j%2?ochre:light,.005,{mode:GILDING})
   hands(h,.356,.096,.161,agate)
  })
  h.medallion({c:agate,trim:gilt,r:.128,shape:.694,n:4,mode:JADE})
 },
 move(id,dash,shell,o,mat){
  let pieces=[]
  for(let k of [-1,1])for(let j=0;j<3;j++){
   let x=1.023+j*.106,y=-.618+j*.021,d=.497
   const obj=pivot(id,dash,mat,k*x,y,d,(b,d)=>{
    lozenge(b,0,0,d,.048,.077,agate,JADE,ochre)
    facet(b,[[-.018,0],[0,.068],[.018,0],[0,-.039]],d-.008,light,GILDING,'')
    dot(b,0,-.013,d-.016,.014,tie,LACQUER)
   })
   pieces.push({obj,j,y,d,k})
  }
  return (t,dt,a,level)=>{
   for(const {obj,j,y,d,k} of pieces){
    let wind=a.skill?smooth(a.focus?.age||0,.071+.057*j,.416+.067*j):0
    const ready=j>=(a.focus?.count||0)
    const target=wind*+ready
    obj.position.y=damp(obj.position.y,d*(y+.155*target),17,dt)
    obj.rotation.z=damp(obj.rotation.z,-k*(.32+.294*target),16,dt)
    obj.scale.y=damp(obj.scale.y,(wind&&!ready?.36:.82)+.717*target,18,dt)
   }
  }
 }
}
