import {PI,TAU} from '../util.js'
import {clamp,smooth,mix} from '../data.js'
import {paddle,plaque,vent,horizon} from './body.js'
import {Cabinet,Helm,pt,circle} from './studio.js'
import {INK,PAPER,CERAMIC,GILDING,LACQUER,CORD,WOOD,PATINA,LIGHT,CLOTH,JADE,IRIS,LETTER,SLIP} from './pigment.js'
import {cloud,plume} from './vessels.js'

const ochre='#af5b34',turq='#1c796f',gold='#e9bd74',earth='#612b2a'
export const deer={
 draft:c=>({material:CLOTH,finish:PAPER,base:earth,face:ochre,deep:'#40202c',lacing:gold,rim:'#d89f57',
  curve:-.015,top:-.351,edgeHeight:.092,window:.788,dial:3,needle:'#81dcbd',mirrorCurve:.42,center:-.107,
  fuel:[.586,-.696,.551,.135],roof:-.061}),
 carve(b,o,s){
  // Wall-painting border folded into the raised shoulder. Two long sashes
  // cross at the dash and finish on the lower strut.
  s.pair(side=>{
   let low=[[.061,-.788,.831],[.573,-.54,.855],[1.038,-.514,.781],[1.527,-.605,.66],[1.99,-.316,.513]]
   let high=[[.061,-.475,1.01],[.573,-.391,.937],[1.038,-.341,.86],[1.527,-.371,.81],[1.99,-.072,.586]]
   s.strip([low,high],earth,PAPER,{shade:'#de9b59',raise:.035})
   for(let j=0;j<3;j++){
    let z=.839-.036*j
    let a=[[.167,-.548-.036*j,z,.001],[.6,-.52-.06*j,z,.032],[1.029,-.434-.078*j,z-.088,.064],[1.501,-.463-.076*j,z-.158,.047],[1.698,-.264-.034*j,z-.233,.045],[1.818,.083-.06*j,z-.298,.004]]
    s.brush(a,[turq,gold,'#6e322b'][j],CLOTH,{shade:j===1?'#e76738':turq,bow:.5})
    s.bezier(a.map(([x,y,d,w])=>[x,y+.883*w,d-.017,Math.max(.001,w*.087)]),gold,.005,GILDING)
   }
   s.emblem(1.103,-.46,.558,.569,.128,[0,.5,1,.5],turq,.06)
   for(let j=0;j<5;j++){
    let x=1.563+.038*j,y=-.71+.026*j*j
    s.bead(x,y,.488,.023,.022,'#62b3a5',JADE)
   }
   vent(s,1.202,-.762,.572,.167,.062,o.rim,GILDING,.947,-.049,3)
  })
  b.pair(()=>{
   let horn=[[.215,-.713,.636,.032],[.322,-.606,.643,.038],[.418,-.51,.646,.019],[.444,-.385,.679,.012],[.523,-.312,.724,.001]]
   b.bezier(horn.map(([x,y,d,w])=>[x+.087+o.center*b.side,y,d+.089,w]),gold,.013,PAPER)
   b.bezier([[.485+o.center*b.side,-.535,.728,.013],[.571+o.center*b.side,-.439,.733,.009],[.687+o.center*b.side,-.365,.78,.002]],gold,.011,PAPER)
  })
 },
 steer(h){
  h.rim({rx:.437,ry:.462,p:.912,r:.046,top:.466,c:gold,grip:turq,spans:[[-.733,.783],[2.358,3.875]],mode:WOOD,bead:'#c4863a'})
  h.pair(()=>{
   h.spoke([[0,-.01,.092],[.183,-.023,.038],[.329,.007,.043],[.428,.117,.067]],turq,JADE,gold)
   h.line([[.115,-.05,.062,.021],[.235,-.088,.042,.022],[.377,-.008,.061,.012],[.42,.121,.064,.003]],gold,.01,{mode:GILDING})
   let forks=[[[.321,.328,.017,.028],[.391,.363,.021,.02],[.442,.479,.036,.001]],
     [[.349,.342,.019,.019],[.508,.313,.054,.014],[.574,.364,.048,.002]],
     [[.496,.317,.054,.011],[.471,.385,.068,.003]]]
   forks.forEach(pts=>h.line(pts,'#edcf8e',.013,{mode:WOOD}))
   paddle(h,.335,.041,-.065,.21,-.18,WOOD)
  })
  h.medallion({r:.117,c:turq,trim:gold,n:9,mode:JADE})
 }
}

const carbon='#171623',mulberry='#9b1f37',ivory='#f1e9db'
export function petal(b,x,y,d,scale,c=mulberry,count=5,angle=0){
 for(let i=0;i<count;i++){
  let a=TAU*i/count+angle
  let j=x+scale*.447*Math.cos(a),k=y+scale*.447*Math.sin(a)
  b.bead(j,k,d-.003*(i%2),.447*scale,.428*scale,c,PAPER,.473)
  b.bezier([[x,y,d-.014,.001],[j,k,d-.016,.0017]],'#fcd090',.001,GILDING)
 }
 b.bead(x,y,d-.015,scale*.175,scale*.175,'#f5d887',GILDING,.68)
}
export const plum={
 draft:c=>({material:INK,finish:PAPER,base:'#474055',face:ivory,deep:carbon,lacing:'#a03245',rim:'#d8c199',top:-.388,edgeHeight:.109,
  curve:.011,window:.762,roof:-.036,dial:4,needle:'#fbcad4',fuel:[.666,-.687,.532,.124],mirrorCurve:.572,center:.031}),
 carve(b,o,s){
  s.pair(side=>{
   const fold=[[0,-.749,.816],[.448,-.705,.791],[.922,-.842,.744],[1.298,-.836,.698],[1.724,-.68,.501],[1.967,-.559,.492]]
   let edge=[[0,-.479,.93],[.448,-.434,.923],[.922,-.423,.806],[1.298,-.406,.794],[1.724,-.341,.631],[1.967,-.228,.583]]
   s.strip([fold,edge],ivory,PAPER,{shade:'#c7cbc8',raise:.046})
   s.bezier(fold,mulberry,.009,LACQUER)
   s.bezier(edge,carbon,.012,INK)
   let f=side===1?0:.067
   s.bezier([[1.912,-.293-f,.516,.063],[1.514,-.449-f,.584,.034],[1.34,-.431-f,.601,.026],[1.247,-.517-f,.595,.029],[1.108,-.603-f,.611,.013],[.896,-.622-f,.629,.009],[.69,-.592-f,.648,.001]],carbon,.02,INK)
   s.bezier([[1.178,-.564-f,.577,.017],[1.089,-.544-f,.591,.011],[.962,-.478-f,.598,.006],[.761,-.47-f,.628,.001]],carbon,.013,INK)
   s.bezier([[1.519,-.463-f,.587,.019],[1.35,-.594-f,.569,.011],[1.226,-.693-f,.571,.005],[1.097,-.717-f,.592,.001]],carbon,.01,INK)
   for(let [x,y,d,k] of [[1.412,-.511,.539,.063],[1.27,-.509,.534,.034],[1.041,-.496,.556,.052],[.94,-.464,.565,.023],[1.311,-.631,.537,.042],[.918,-.621,.574,.038],[1.58,-.417,.558,.054]]){
    if(side===-1&&x<1)continue
    petal(s,x,y-f,d,k,side===1?mulberry:'#db777b',5,9*x)
   }
   s.arc(1.562,-.404,.566,.151,.151,.006,mulberry,INK,.18,3.853)
   vent(s,1.542,-.822,.52,.127,.043,carbon,INK,.796,.236,3)
  })
  b.arc(.031,-.642,.684,.298,.258,.022,carbon,INK,.211,2.961)
  b.arc(.031,-.642,.676,.264,.236,.008,ivory,PAPER,.112,3.026)
 },
 steer(h){
  h.rim({rx:.471,ry:.435,p:.998,top:.451,r:.037,c:carbon,mode:INK,grip:'#ded7cd',bead:'#93253a'})
  h.pair(()=>{
   h.spoke([[.06,-.038,.066],[.194,-.01,.029],[.352,.004,.017],[.462,.04,.039]],ivory,PAPER,carbon)
   h.line([[.061,-.035,.036,.032],[.162,-.075,.059,.014],[.249,-.062,.051,.009],[.338,.023,.06,.011],[.456,.031,.044,.002]],carbon,.017,{mode:INK})
   h.line([[.223,-.061,.054,.009],[.238,-.004,.056,.008],[.295,.037,.057,.001]],carbon,.009,{mode:INK})
   for(let [x,y,r] of [[.213,-.063,.039],[.31,.014,.03],[.268,.016,.021]]){
    for(let i=0;i<5;i++){
     let a=TAU*i/5
     h.oval([x+Math.cos(a)*r*.576,y+Math.sin(a)*r*.576,.067],[r*.421,r*.48,.011],mulberry,{mode:LACQUER,n:12,m:6})
    }
    h.oval([x,y,.076],[r*.223,r*.223,.008],gold,{mode:GILDING})
   }
  })
  h.medallion({c:ivory,r:.115,mode:PAPER,n:5,trim:carbon})
 },
 move(id,dash,shell,o,paint){
  const buds=[]
  for(let i=0;i<4;i++){
   const b=new Cabinet(id)
   petal(b,0,0,.49,.013+.003*i,'#c53252')
   buds.push(b.place(shell,paint))
  }
  return (t,dt,a,lift)=>buds.forEach((b,j)=>{
   let k=(t*(.189+j*.016)+j*.37)%1
   b.position.set(.49*(1.581-.712*k-.116*Math.sin(k*8+j)),.49*(-.338-k*.498-.024*Math.sin(k*21)),0)
   b.rotation.z=8*k
   b.visible=k<.897&&k>.037&&(a.drift>.07||lift>0)
  })
 }
}

const night='#161c2e',amber='#f5bb49'
export const sun={
 draft:c=>({material:IRIS,finish:LACQUER,base:night,face:'#403551',deep:'#111321',lacing:amber,rim:'#deb34b',top:-.342,edgeHeight:.115,curve:.013,window:.646,roof:.02,dial:5,needle:'#ffcc60',fuel:[.614,-.639,.553,.132],mirrorCurve:.486}),
 carve(b,o,s){
  s.pair(()=>{
   s.strip([[[.285,-.736,.82],[.722,-.888,.79],[1.252,-.803,.714],[1.671,-.608,.574],[2.11,-.421,.481]],
     [[.264,-.436,.923],[.722,-.443,.881],[1.252,-.353,.795],[1.671,-.206,.668],[2.11,.061,.534]]],night,IRIS,{shade:'#3d3b5c',raise:.047})
   for(let j=0;j<3;j++)plume(s,.398,-.72-.069*j,.739-j*.038,.302-.078*j,1.428-j*.113,.146-j*.02,'#272042','#222944',j===1?amber:'#b68c43')
   for(let j=0;j<19;j++){
    let y=Math.sin(j*.357)*.061,x=.292+.077*j
    s.bezier([[x,-.436+y,.661-j*.004,.001],[x+.049,-.41+y,.656-j*.004,.005]],'#ae8754',.005,GILDING)
   }
   vent(s,1.478,-.785,.519,.176,.041,'#ac894e',GILDING,.43,.276,3)
  })
  b.arc(.013,-.675,.688,.369,.263,.013,amber,GILDING,.09,PI-.09)
  b.arc(.014,-.675,.697,.34,.226,.029,night,LACQUER,.09,PI-.09)
  b.arc(1.096,-.63,.568,.196,.196,.009,amber,GILDING)
 },
 steer(h){
  h.rim({rx:.486,ry:.428,p:.956,top:.427,r:.051,c:night,mode:IRIS,bead:amber,grip:'#202336',wrap:12})
  h.pair(()=>{
   h.spoke([[0,-.014,.071],[.172,-.093,.064],[.381,-.096,.052],[.487,.043,.037]],'#403453',IRIS,amber)
   for(let j=0;j<3;j++){
    h.ribbon([[.056,-.01-j*.027,.081,.012],[.162,-.023-.037*j,.059,.019],[.299,-.032-.046*j,.062,.014],[.439,.093-.064*j,.048,.004]],j===0?'#ffdaa1':'#dd8b23',{axis:'y',mode:GILDING})
   }
  })
  h.medallion({c:'#321f24',trim:amber,n:12,mode:LACQUER,r:.115})
 },
 move(id,dash,shell,o,paint){
  const spinner=new Cabinet(id)
  const make=(t,r)=>[Math.cos(t)*r,Math.sin(t)*r]
  for(let j=0;j<4;j++){
   let t=TAU*j/4
   let shape=[[0,.161],[.088,.181],[.209,.155],[.319,.148],[.702,.141],[1.25,.097],[.876,.137],[.504,.159],[.28,.176],[.147,.19]]
   spinner.fill(shape.map(([p,r])=>make(t+p,r)),.541,amber,GILDING)
   spinner.bezier([[.18,.167],[.6,.17],[.931,.151],[1.477,.171]].map(([p,r],i)=>[...make(t+p,r),.541,i===0?.016:.004]),amber,.009,GILDING)
  }
  for(let j=0;j<12;j++){
   let t=TAU*j/12
   spinner.fill([[0,.068],[.054,.099],[.337,.131],[.49,.121],[.347,.102],[.329,.076]].map(([p,r])=>make(t+p,r)),.54,'#ffc85e',GILDING)
  }
  spinner.arc(0,0,.536,.066,.066,.006,amber,GILDING)
  spinner.bead(0,0,.537,.052,.052,'#ee5020',LIGHT)
  let disc=spinner.place(shell,paint)
  disc.position.set(1.096*.541,-.63*.541,0)
  return (t,dt,a,lift)=>{disc.rotation.z-=dt*(.21+a.v*.019+lift*2.27)}
 }
}

