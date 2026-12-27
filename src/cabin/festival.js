import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

import {petal} from './legends.js'
import {spiral} from './handwork.js'

const navy='#383b58',plum='#453047',bone='#fae6af',pollen='#f6be48'
export const cassia={
 draft:c=>({material:INK,finish:PAPER,base:navy,deep:'#222538',face:'#857998',lacing:bone,rim:'#c8b789',top:-.382,window:.758,edgeHeight:.026,curve:.037,flare:.021,roof:-.043,dial:4,needle:'#ffebbe',fuel:[.598,-.671,.539,.136],mirrorCurve:.482}),
 carve(b,o,s){
  s.pair(side=>{
   s.bezier([[.171,-.617,.692,.003],[.716,-.461,.707,.013],[1.097,-.429,.696,.019],[1.48,-.466,.593,.028],[1.936,-.361,.509,.038]],plum,.018,WOOD)
   let line=[[1.914,-.814,.431,.048],[1.55,-.732,.516,.028],[1.382,-.592,.573,.018],[1.291,-.417,.586,.009],[1.109,-.328,.573,.003]]
   s.bezier(line,'#4a2c31',.03,WOOD)
   s.bezier(line.map(([x,y,z,w])=>[x,y+.547*w,z-.028,w*.25]),'#bb9567',.008,PAPER)
   for(let j=0;j<5;j++){
    let x=1.328+j*.118,y=-.549-.06*j,d=.513-.026*j
    s.band(x,y+.128,d,.132,.052,1.66-j*.29,'#42484c','#6b7273',INK)
    s.band(x-.08,y-.11,d,.126,.039,3.67+j*.074,'#2c4d42','#6b7164',INK)
    for(let k=0;k<3;k++){
     let t=k*2.09
     petal(s,x+Math.cos(t)*.037,y+Math.sin(t)*.041,d-.038,.028,k===1?pollen:bone,4,j)
    }
   }
   s.bezier([[.467,-.884,.534],[.826,-.832,.539],[1.086,-.85,.49],[1.42,-.92,.447]],'#e5bb68',.007,GILDING)
   s.bezier([[.409,-.914,.533],[.883,-.862,.532],[1.178,-.897,.491],[1.493,-.946,.444]],'#67586e',.015,INK)
  })
  b.arc(1.004,-.616,.579,.174,.174,.006,bone,GILDING)
  b.bead(1.004,-.616,.601,.179,.179,navy,IRIS,.164)
  b.emblem(-.993,-.626,.505,.402,.117,[.25,0,.75,.5],navy)
  b.arc(-.993,-.646,.536,.254,.128,.009,'#94878d',INK,.826,5.28)
 },
 steer(h){
  h.rim({rx:.446,ry:.448,r:.036,c:navy,grip:'#382738',bead:bone,mode:PAPER,top:.439})
  h.pair(()=>{
   h.line([[.061,-.011,.031,.046],[.262,-.054,.04,.052],[.395,-.011,.034,.041],[.464,.133,.029,.007]],'#a6938a',.016,{mode:GILDING})
   h.line([[.032,-.056,.046,.012],[.27,-.105,.047,.017],[.386,-.083,.037,.012],[.44,-.027,.031,.005]],pollen,.018,{mode:GILDING})
   for(let i=0;i<3;i++){
    let x=.196+i*.062,y=-.023-.017*Math.sin(i*2.1)
    for(let k=0;k<4;k++){
     let t=k*PI*.5+i
     h.oval([x+.014*Math.cos(t),y+.014*Math.sin(t),.101],[.012,.013,.007],i===0?bone:pollen,{n:8,m:5,mode:GILDING})
    }
   }
  })
  h.medallion({c:navy,trim:bone,r:.109,n:4,mode:INK})
 },
 move(id,dash,shell,o,paint){
  // The bright limb stays round. Only the interior terminator moves.
  let b=new Cabinet(id)
  b.add(39,8,(u,v)=>{
   let p=2*u-1,r=Math.sqrt(Math.max(0,1-p*p))
   return pt(1.004+r*.165*(2*v-1),-.616+.165*p,.523)
  },bone,{mode:LIGHT})
  let moon=b.place(dash,paint)
  const position=moon.geometry.attributes.position,original=position.array.slice()
  let u=.14
  return (t,dt,a)=>{
   let raw=a.skill>0&&a.focus?(a.focus.glow>.28?1:.093+.907*a.focus.charge):clamp(.12+a.v*.007,.1,.815)
   u+=clamp(dt*10)*(raw-u)
   for(let i=0;i<position.count;i++){
    const j=Math.floor(i/9)*9+8,x1=original[3*j]
    position.setX(i,mix(x1,original[3*i],u))
   }
   position.needsUpdate=true
  }
 }
}

const red='#c12222',wine='#681724',flame='#f5642d',gold='#ffcc67',white='#ffe9c0'
export const lion={
 draft:c=>({material:CLOTH,finish:LACQUER,base:red,deep:wine,face:'#ffe5b2',lacing:gold,rim:gold,window:.707,curve:.044,top:-.371,edgeHeight:.092,flare:.034,dial:1,needle:'#ffc174',fuel:[.58,-.698,.542,.116],mirrorCurve:.3}),
 carve(b,o,s){
  s.pair(()=>{
   for(let i=0;i<17;i++){
    let x=.339+.09*i,y=-.493+.031*Math.sin(i*.611)+.121*(i/15)**3
    s.bead(x,y,.737-.013*i,.086,.079,i%2?red:flame,CLOTH)
    s.bead(x,y+.076,.709-.013*i,.067,.061,i%2?'#ffb94b':gold,CLOTH)
   }
   s.brush([[.406,-.842,.701,.002],[.769,-.776,.674,.054],[1.151,-.832,.637,.101],[1.584,-.635,.536,.133],[1.865,-.206,.52,.007]],red,CLOTH,{shade:'#af1623'})
   spiral(s,1.492,-.627,.482,.161,.748,gold,1.28)
   spiral(s,1.618,-.463,.468,.097,.681,white,1.65)
   s.bezier([[.761,-.873,.521,.003],[1.073,-.941,.524,.017],[1.536,-.866,.482,.027],[1.819,-.581,.454,.007]],gold,.019,CORD)
   let x=1.064,y=-.621
   s.arc(x,y,.567,.228,.218,.026,red,CLOTH)
   s.arc(x,y,.526,.209,.186,.017,gold,GILDING)
   s.arc(x,y,.512,.174,.147,.011,'#3a2027',LACQUER)
   s.bead(x,y,.556,.181,.154,white,PAPER,.27)
   s.bezier([[x-.232,y-.038,.473,.001],[x-.146,y+.108,.468,.042],[x+.074,y+.176,.452,.05],[x+.213,y+.122,.447,.007]],white,.03,CLOTH)
  })
  b.arc(0,-.448,.742,.082,.073,.013,gold,GILDING)
  b.bead(0,-.448,.715,.067,.061,'#ec4d24',GILDING)
  b.bead(0,-.447,.689,.032,.031,'#fae5a1',LIGHT)
 },
 steer(h){
  h.rim({rx:.447,ry:.432,p:.941,r:.041,c:red,grip:wine,mode:CLOTH,bead:gold,wrap:14})
  h.pair(()=>{
   h.spoke([[.085,-.031,.074],[.23,-.037,.073],[.383,.008,.047],[.443,.031,.065]],red,CLOTH,white)
   for(let i=0;i<5;i++){
    let x=.173+.046*i,y=-.047+.027*Math.sin(i*2)
    h.oval([x,y,.082],[.031,.022,.019],i%2?white:gold,{mode:CLOTH,n:13,m:7})
   }
   h.line([[.061,-.028,.063,.004],[.174,-.103,.077,.012],[.331,-.068,.046,.029],[.442,.091,.034,.004]],gold,.013,{mode:CLOTH})
  })
  h.medallion({r:.123,trim:gold,c:red,mode:LACQUER,n:8})
 },
 move(id,dash,shell,o,paint){
  let eyes=[]
  for(let k of [-1,1]){
   let b=new Cabinet(id)
   b.bead(0,0,.455,.114,.108,'#241528',LACQUER,.166)
   b.arc(0,0,.433,.088,.084,.007,'#fcba58',GILDING)
   b.bead(-.03,.037,.418,.026,.023,white,LIGHT)
   b.bead(.047,-.021,.418,.014,.014,white,LIGHT)
   // Anchor the circles in the same perspective plane as the backing.
   for(let i=0;i<b.vertex.length;i+=3){
    let lift=-b.vertex[i+2]/Math.sqrt(3)-.455
    b.vertex[i]+=lift*k*1.064
    b.vertex[i+1]-=lift*.621
   }
   eyes.push(b.place(shell,paint))
  }
  return (t,dt,a,lit)=>{
   let k=a.skill>0?1.12:1-.824*smooth(Math.cos(t*1.305),.988,1)
   eyes.forEach((q,i)=>{
    q.position.set(((i?1:-1)*1.064+.047*a.steer)*.455,-.619*.455,0)
    q.scale.set(1,k,1)
   })
  }
 }
}

