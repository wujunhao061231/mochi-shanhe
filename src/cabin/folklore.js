import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

import {stitch,spiral} from './handwork.js'
const chalk='#f0efda',crimson='#b52729',carbon='#2c3441',shade='#98a8ad'
export function origami(b,a,m,c,d){
 b.leaf([pt(...a[0]),pt(...a[1])],[pt(...a[0]),pt(...a[2])],c,{n:2,m:2,mode:PAPER,shade:d||c})
 if(m)b.bezier([a[1],a[2]],m,.004,GILDING)
}
export const crane={
 draft:c=>({material:PAPER,finish:PAPER,base:chalk,face:chalk,deep:carbon,lacing:crimson,rim:'#abae9d',roof:-.096,window:.819,curve:-.002,
  top:-.4,edgeHeight:.026,flare:.029,mirrorCurve:.112,dial:8,needle:'#ff9c84',fuel:[.615,-.639,.552,.134]}),
 carve(b,o,s){
  s.pair(()=>{
   let folds=[[.217,-.731,.757],[.603,-.47,.831],[1.641,-.248,.721],[1.378,-.517,.631],[1.822,-.483,.532],[1.241,-.682,.602],[1.531,-.859,.547],[.796,-.754,.625]]
   const tri=(a,b,c,k)=>origami(s,[folds[a],folds[b],folds[c]],'#49545f',k,shade)
   tri(0,1,3,shade);tri(1,2,3,chalk);tri(3,2,4,carbon);tri(0,3,5,chalk)
   tri(3,4,5,chalk);tri(0,5,7,shade);tri(7,5,6,chalk)
   for(let j=0;j<5;j++){
    let a=1.756+j*.071
    origami(s,[[.773+j*.103,-.8,.558],[1.32+j*.07,-.57-j*.024,.584],[a,-.482+j*.025,.542]],false,j%2?shade:carbon,'#424b56')
   }
   s.bezier([[.55,-.421,.717,.002],[.873,-.316,.668,.015],[1.69,-.227,.641,.003]],crimson,.009,INK)
   vent(s,1.044,-.63,.479,.176,.041,'#51646f',LACQUER,.38,.146,3)
  })
  b.fill([[0,-.36],[.082,-.437],[0,-.502],[-.076,-.441]],.689,crimson,INK)
 },
 steer(h){
  h.rim({rx:.432,ry:.397,p:.526,top:.438,r:.042,c:chalk,mode:PAPER,spans:[[-.789,.611],[PI-.611,PI+.789]],grip:carbon,bead:'#a4b4b5'})
  h.pair(()=>{
   h.spoke([[0,-.042,.076],[.209,-.057,.052],[.334,.036,.073],[.432,.01,.087]],chalk,PAPER,shade)
   h.cut([[.021,.026],[.255,-.007],[.404,.124],[.326,.005],[.456,-.027],[.194,-.127]],[],(x,y)=>[x,y,.068-.037*x],chalk,{mode:PAPER})
   h.cut([[.138,-.078],[.365,.078],[.326,.005]],[],(x,y)=>[x,y,.074-.037*x],shade,{mode:PAPER})
   h.line([[.332,.027,.055,.004],[.418,.082,.066,.016],[.457,.139,.043,.005]],crimson,.013,{mode:INK})
   h.line([[.392,-.28,.017],[.182,-.371,.023],[0,-.372,.027]],chalk,.021,{mode:PAPER})
  })
  h.medallion({r:.108,c:chalk,trim:crimson,shape:.46,mode:PAPER})
 }
}

const red='#aa2d23',amber='#eba94b',fire='#f46731',warm='#f8dc8e'
export const fish={
 draft:c=>({material:WOOD,finish:INK,base:'#972326',face:fire,deep:'#4c1923',lacing:amber,rim:'#d2a259',top:-.377,curve:.05,
  edgeHeight:.111,window:.729,dial:7,needle:'#ffc872',mirrorCurve:.692,center:-.027,fuel:[.647,-.673,.548,.151]}),
 carve(b,o,s){
  s.pair(side=>{
   s.bead(1.124,-.614,.879,.673,.258,red,LACQUER,.422)
   for(let row=0;row<3;row++){
    for(let k=0;k<6;k++){
     let x=.765+k*.161-(row%2)*.079,y=-.416-row*.126-.068*(x-1.071)**2,d=.723-.057*row-.031*k
     let c=row===0?'#ffc565':row===1?'#f97530':'#c04524'
     s.bead(x,y,d,.116,.092,c,PAPER,.565)
     s.arc(x,y,d-.037,.096,.078,.006,amber,GILDING,-.91*PI,-.09*PI)
    }
   }
   s.bezier([[.462,-.553,.673,.019],[.789,-.445,.649,.013],[1.281,-.389,.604,.012],[1.741,-.258,.516,.017]],warm,.011,WOOD)
   s.bezier([[.526,-.854,.633,.019],[.808,-.798,.569,.011],[1.207,-.817,.508,.019],[1.738,-.626,.463,.014]],warm,.018,WOOD)
   vent(s,1.591,-.557,.434,.101,.11,red,LACQUER,.925,.028,4)
   for(let j=0;j<4;j++)s.bezier([[1.521+j*.021,-.496,.471,.001],[1.708+j*.048,-.265,.507,.009],[1.764+j*.067,.024-.102*j,.53,.001]],amber,.006,GILDING)
  })
 },
 steer(h){
  h.rim({rx:.458,ry:.442,p:.958,top:.423,wrap:16,c:red,r:.039,mode:CORD,grip:'#75282a',bead:amber})
  h.pair(()=>{
   h.spoke([[0,-.052,.089],[.149,-.04,.073],[.296,.002,.086],[.458,.02,.053]],fire,CLOTH,warm)
   for(let i=0;i<4;i++){
    h.ribbon([[.043,-.032,.056,.003],[.223,-.038+.021*i,.061,.011],[.364,-.09+.062*i,.054,.034],[.396,-.129+.092*i,.031,.003]],i===0?amber:fire,{mode:PAPER,axis:'y',shade:i===3?warm:red,bow:.772})
   }
   h.oval([.15,.008,.081],[.025,.025,.022],amber,{mode:GILDING})
  })
  h.medallion({r:.123,trim:amber,c:'#982526',mode:LACQUER})
 },
 move(id,dash,shell,o,paint){
  let scales=[]
  for(let j=0;j<3;j++){
   let skin=new Cabinet(id)
   skin.pair(()=>{
    let x=.936+j*.176
    skin.bead(x,-.571,.452,.094,.078,'#ffd76c',LIGHT,.327)
    skin.arc(x,-.571,.442,.096,.082,.008,warm,GILDING)
   })
   scales.push(skin.place(shell,paint))
  }
  return (t,dt,a,lit)=>scales.forEach((o,i)=>o.visible=a.skill>0&&(a.focus?.count||0)>i)
 }
}

const wine='#53232a',wood='#8b4136',bone='#edddba',jet='#1b1118'
export const zither={
 draft:c=>({base:wine,deep:jet,material:WOOD,finish:LACQUER,face:wine,rim:bone,lacing:'#bd9459',top:-.392,curve:-.012,flare:.006,
  edgeHeight:.015,roof:.013,window:.76,dial:5,needle:bone,center:-.151,fuel:[.444,-.662,.567,.124],mirrorCurve:.138}),
 carve(b,o,s){
  // A long, asymmetrical guqin case. The seven strings have separate
  // tension and are deliberately not mirrored on the player's side.
  s.pair(()=>{
   s.strip([[[-.005,-.986,.717],[.458,-.90,.702],[1.01,-.866,.666],[1.397,-.956,.601],[1.976,-.744,.493]],
    [[-.005,-.409,.935],[.447,-.422,.892],[.939,-.423,.797],[1.396,-.347,.749],[1.975,-.372,.595]]],jet,WOOD,{shade:wood,raise:.028})
   s.bezier([[0,-.426,.898],[.431,-.438,.861],[.93,-.452,.772],[1.394,-.379,.664],[1.94,-.381,.502]],bone,.004,GILDING)
   for(let i=0;i<3;i++)s.bezier([[.196,-.92-i*.02,.654],[.782,-.846-i*.024,.574],[1.227,-.877-i*.025,.539],[1.8,-.781-i*.021,.492]],i===1?bone:wine,.004,WOOD)
  })
  s.fill([[.638,-.545],[.709,-.463],[1.436,-.41],[1.552,-.458],[1.704,-.434],[1.701,-.71],[1.594,-.727],[1.505,-.782],[.718,-.777],[.672,-.702]],.537,'#3d181d',LACQUER)
  for(let j=0;j<13;j++){
   let x=.767+.811*j/12
   s.bead(x,-.527+.042*(x-.76),.478,(j===6?.013:.008),.0088,bone,CERAMIC)
  }
  s.bezier([[.733,-.46,.507],[.757,-.78,.514]],bone,.012,JADE)
  s.bezier([[1.626,-.411,.47],[1.607,-.743,.468]],bone,.017,WOOD)
  for(let j=0;j<7;j++){
   let y=-.578-.024*j
   s.bezier([[.705,y,.493],[1.606,y+.053,.465]],'#b7805a',.0035,CORD)
   s.bead(1.654,y+.05,.455,.012,.009,bone,CERAMIC)
  }
  vent(s,-.942,-.64,.516,.192,.063,bone,WOOD,.461,-.059,4)
  for(let j=0;j<9;j++)s.bead(-1.144+.046*j,-.537,.53,.011,.01,bone,JADE)
  plaque(b,-.925,-.773,.49,.652)
 },
 steer(h){
  h.rim({rx:.444,ry:.413,r:.043,p:.833,grip:wine,c:'#713829',mode:WOOD,bead:bone,top:.414})
  h.pair(()=>{
   h.spoke([[.031,-.059,.071],[.158,-.046,.068],[.287,-.04,.051],[.438,.002,.085]],wood,WOOD,bone)
   for(let j=0;j<4;j++)h.line([[.091,-.018-j*.017,.071],[.335,-.008-j*.018,.062],[.443,.054-j*.027,.051]],j===0?bone:'#bda796',.003,{mode:CORD})
   h.line([[.067,-.039,.036],[.128,-.192,.039],[.247,-.339,.016]],'#873c2d',.043,{mode:WOOD})
   paddle(h,.344,.075,-.052,.179,.287,WOOD,bone)
  })
  h.medallion({r:.108,c:wine,trim:bone,shape:.584,mode:WOOD})
 },
 move(id,dash,shell,o,paint){
  let cords=[]
  for(let i=0;i<7;i++){
   let b=new Cabinet(id),y=-.578-.024*i
   b.bezier([[.715,y,.478],[1.161,y+.026,.43],[1.629,y+.053,.453]],'#ffe5a0',.004,LIGHT)
   cords.push(b.place(shell,paint))
  }
  return (t,dt,a)=>cords.forEach((o,i)=>{
   o.visible=a.skill>0&&i<(a.focus?.count||0)
   o.position.y=o.visible&&i===a.focus.count-1?.0037*Math.sin(46*t)*a.focus.glow*2:0
  })
 }
}

const scarlet='#cc2030',rose='#a52b22',tea='#ffd09e'
export const paper={
 draft:c=>({material:PAPER,finish:PAPER,deep:'#4c1425',base:'#94162a',face:'#ed6a50',rim:tea,lacing:'#e0733a',dial:2,needle:'#ff9270',
  window:.731,roof:.033,top:-.384,edgeHeight:.121,curve:.016,mirrorCurve:.129,fuel:[.678,-.659,.535,.145]}),
 carve(b,o,s){
  s.pair(()=>{
   let lower=[[.17,-.856,.776],[.586,-.819,.758],[.974,-.84,.693],[1.34,-.87,.677],[1.674,-.772,.588],[2.081,-.501,.519]]
   let upper=[[.17,-.462,.863],[.586,-.411,.861],[.974,-.446,.827],[1.34,-.379,.735],[1.674,-.289,.63],[2.081,.033,.572]]
   s.strip([lower,upper],'#921b27',PAPER,{shade:scarlet})
   s.bezier(lower,tea,.012,PAPER)
   let outline=[],holes=[],X=1.155,Y=-.613
   for(let j=0;j<16;j++){
    let a=j*PI/8,r=j%2?.198:.254
    outline.push([X+r*Math.cos(a),Y+r*Math.sin(a)])
   }
   for(let j=0;j<8;j++){
    let a=TAU*j/8
    holes.push([[.038,0],[.124,-.034],[.174,-.02],[.201,.002],[.17,.021],[.15,.037],[.121,.034]].map(([x,y])=>[X+x*Math.cos(a)-y*Math.sin(a),Y+x*Math.sin(a)+y*Math.cos(a)]))
   }
   s.fill(outline,.578,tea,PAPER)
   s.fill(outline,.556,scarlet,PAPER,holes)
   s.arc(X,Y,.56,.254,.254,.008,tea,INK,0,TAU,.735)
   s.bead(X,Y,.527,.046,.039,'#f6ab52',INK)
   for(let k of [.839,1.507,1.628]){
    for(let j=0;j<3;j++){
     let y=-.737+j*.118,form=[[k,y+.07],[k+.065,y],[k,y-.062],[k-.064,y]]
     let hole=form.map(([x,t])=>[x*.74+k*.26,t*.74+y*.26])
     s.fill(form,.577,tea,PAPER,[hole])
    }
   }
  })
  b.bezier([[-.34,-.532,.635],[-.213,-.442,.652],[0,-.48,.674],[.213,-.442,.652],[.34,-.532,.635]],tea,.014,PAPER)
 },
 steer(h){
  h.rim({rx:.425,ry:.408,p:.463,r:.049,c:scarlet,mode:PAPER,grip:rose,bead:tea,top:.406})
  h.pair(()=>{
   let edge=[[.056,-.034],[.341,.071],[.437,.107],[.418,-.133],[.115,-.103]]
   let holes=[]
   for(let j=0;j<3;j++){
    let x=.167+j*.088
    holes.push([[x,.482*x-.076],[x+.038,-.035],[x,-.076],[x-.038,-.035]])
   }
   h.cut(edge,holes,(x,y)=>[x,y,.057],scarlet,{mode:PAPER})
   h.line([[.111,-.088,.068],[.298,-.119,.064],[.429,-.101,.065]],tea,.008,{mode:PAPER})
   h.line([[.096,-.026,.071],[.317,.052,.066],[.431,.111,.067]],tea,.008,{mode:PAPER})
   paddle(h,.351,.059,-.041,.228,-.068,PAPER,tea)
  })
  h.medallion({r:.124,c:'#b31925',trim:tea,mode:PAPER,n:8,shape:.54})
 }
}

