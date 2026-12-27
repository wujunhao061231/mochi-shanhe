import {skin} from '../craft.js'
import {PI,TAU} from '../util.js'
import {clamp,mix,rng} from '../data.js'
import {beam,chain,relief,jewel,ovalArc} from './toolkit.js'
const gold='#d99742',light='#ffe293',red='#bd321f',ink='#322526',black='#26272c',ivory='#fff3d4',teal='#286969',umber='#653f2d'
const both=[-1,1]
function block(b,p,size=1){
 b.clad(skin.brick,.11,-1.79,0,size*1.62,2.67,size*1.74,p.rock,.9,.84)
 b.clad(skin.rail,.11,.718,0,size*1.59,.321,size*1.63,p.stone,1.126)
 b.prism(.11,1.035,0,size*1.48,.066,size*1.54,p.rim)
}
function shaft(b,p,h,r=.16,c=umber,x=0,z=0){
 b.pole(x,z,-.55,h+.55,r*1.253,c,r,9,skin.wood)
 for(let d of [1.13,1.34,h*.754,h*.795,h-.167,h])b.pole(x,z,d,.08,r*1.335,gold,r*1.334,9)
}
function fall(b,x,y,z,h,c=red){
 beam(b,[x,y,z],[x,y-h*.51,z],.026,gold)
 jewel(b,x,y-h*.47,z,.126,.23,.103,c,8,4)
 b.pole(x,z,y-h,h*.47,.114,c,.061,7,skin.cloth)
 b.pole(x,z,y-h*.62,h*.033,.105,light)
}
export function flora(make,p,id){
 make('lotus',b=>{
  block(b,p,.81)
  shaft(b,p,2.71,.116,teal)
  for(let j=0;j<3;j++)for(let i=0;i<(j===2?5:8);i++){
   const a=TAU*(i/(j===2?5:8)+.0625*j)
   relief(b,(u,t)=>{
    const w=Math.sin(PI*u)**.68*.438*(1-j*.138)
    const reach=.11+u*(1.384-.369*j)
    const x=w*(t*2-1),y=2.18+u*(.55+.473*j)+.37*u**3+.198*x*x
    return [x*Math.cos(a)+Math.sin(a)*reach,y,reach*Math.cos(a)-Math.sin(a)*x]
   },5,2,(u,t)=>j===0?u<.6?'#24605c':'#82a27c':u<.33?'#e77c80':u<.83?'#ffcdc2':'#dd586c',0,(u,t)=>.68+.41*u+.123*t)
  }
  jewel(b,0,3.47,0,.39,.693,.39,'#ffcb5e',10,7)
  for(let i=0;i<5;i++){
   let a=TAU*i/5
   b.pole(.52*Math.sin(a),.52*Math.cos(a),1.77,.26,.066,gold,.098,5)
  }
 })
 function tree(b,bamboo=false,maple=false){
  let R=rng(maple?5917:bamboo?4197:3193)
  let shadow=bamboo?'#324b35':maple?'#67341b':id===3?'#283540':'#203539'
  let c=bamboo?['#49663b','#405e3b','#799057']:maple?['#95351f','#c6411a','#ee7f23','#db5822']:id===3?['#d7e7fa','#aebfd4','#637789']:['#224441','#345143','#466251']
  const tufts=(p,w,n)=>{
   for(let j=0;j<n;j++){
    let ang=R()*TAU,x=p[0]+.645*w*Math.cos(ang)*R(),y=p[1]+R()*.57,z=p[2]+.61*w*Math.sin(ang)
    let size=(.33+.77*R())*w
    for(let l=0;l<7;l++){
     let angle=ang+l*TAU/7
     let a=x+size*Math.cos(angle)*.846,bz=z+size*Math.sin(angle)*.784
     let len=.65+.61*R(),w0=.185+R()*.221
     let p1=[a,y+R()*.41,bz],p2=[a+Math.sin(angle)*len,y+.27*R()-.13,bz+Math.cos(angle)*len]
     b.quad([x,y-.37,z],p1,p2,[x+.22,y-.24,z+.12],shadow,.72)
     b.quad([x,y+.054,z],p1,[a+.124,y+.4*R()-.014,bz+.088],p2,c[Math.floor(R()*c.length)],.91+.27*R())
     if(maple){
      let h=y+R()*.44
      b.quad(p1,[a+w0,h,bz+.43],[a+.11,h+.29,bz+.31],[a-.24,h,bz+.31],c[(l+j)%4],1.2)
     }
    }
   }
  }
  if(bamboo){
   for(let k=0;k<7;k++){
    let x=.21+R()*1.24,z=R()*4.47-2.18,h=7+R()*7.762,skew=(R()-.31)*3.2
    let pt=u=>[x+skew*u-3.83*u**3,h*u-1,z+.816*u,.088+.052*(1-u)]
    for(let j=0;j<13;j++){
     const d=pt(j/13),e=pt((j+1)/13)
     beam(b,d,e,d[3],c[k%3],e[3],7)
     b.pole(e[0],e[2],e[1]-.08,.071,e[3]*1.15,'#9f9c55',e[3],7)
     if(j<5||R()<.361)continue
     for(let side of both){
      if(h<11&&side===-1&&j<9)continue
      let o=[e[0]+side*(.5+R()),e[1]+.532+R()*.591,e[2]+R()-.483]
      beam(b,e,o,.053,shadow,.013,3)
      for(let n=0;n<9;n++){
       let q=R()*.671,dx=side*(1.428*R()+.29),a=mix(o[0],e[0],q),y=mix(o[1],e[1],q),z=o[2]+R()*.356
       b.quad([a,y,z],[a+dx*.35,y+.2,z],[a+dx,y-R()*.682,z+.5-R()],[a+dx*.37,y+.048,z+.061],c[(k+n)%3],.81+.33*R())
      }
     }
    }
   }
   return
  }
  let base=[[.64,-7,0,1.25],[.26,1.4,.06,.698],[.39,3,.13,.592],[-.46,5.847,-.23,.454],[-.85,6.32,-.004,.39],[-2.473,7.37,-.1,.308],[-3.78,7.34,.046,.137],[-5.745,7.81,-.172,.041]]
  chain(b,base,'#3d2b23',.235,8,skin.wood)
  for(let i=2;i<8;i++){
   const j=base[i],s=i===2?1:i%2?-1:1
   let a=[j[0]+.96*s,j[1]+1.59,R()*1.391,.152],v=[a[0]+1.853*s,a[1]+R()*.51,a[2]+.71,.069]
   if(i>=6)a[1]+=1.35
   chain(b,[j,a,v],shadow,.12,6)
   tufts(v,1.247+1.064*R(),5)
   tufts(a,1.723,3)
  }
  tufts([-5.55,8.372,.08],2.82,9)
  if(maple)fall(b,-2.02,7.24,.017,1.62)
 }
 make('fir',b=>tree(b))
 make('maple',b=>tree(b,false,true))
 make('bamboos',b=>tree(b,true,false))

 make('palm',b=>{
  const bark='#794528'
  chain(b,[[.05,-3,0,.54],[.14,4,0,.4],[.73,6,0,.337],[.34,8.1,0,.32]],bark,.46,9,skin.wood)
  for(let i=0;i<17;i++){
   const a=i*2.399
   const n=i%3,reach=2.9+n*.97
   relief(b,(v,u)=>{
    const r=v*reach,x=Math.sin(a)*r,y=Math.cos(a)*r,z=(u-.5)*Math.sin(PI*v)*1.03
    return [x+.34+Math.cos(a)*z,8.21+v*5.5-v*v*(4.5+n*1.34)-Math.abs(z)*.624+(Math.round(v*16)%2)*.079,y-Math.sin(a)*z]
   },16,2,['#397661','#877732','#527b3d'][n],0,(v,u)=>.69+.54*u)
  }
 })
 make('rice',b=>{
  let R=rng(5534)
  block(b,p,.83)
  for(let i=0;i<11;i++){
   const theta=TAU*i/11,reach=.62+R()*.887,top=3.6+R()*1.91
   const pt=(t)=>[.16+Math.cos(theta)*reach*t*t,top*t+.29-1.17*Math.max(0,t-1)**2*15,Math.sin(theta)*reach*t*t]
   chain(b,[pt(.09),pt(.41),pt(.66),pt(.92),pt(1),pt(1.095),pt(1.198),pt(1.243)],i%2?'#e8b34c':'#a77a21',.039)
   for(let j=0;j<7;j++){
    const [x,y,z]=pt(.988+j*.039)
    jewel(b,x,y,z,.118,.226,.126,['#ffcf57','#d58921','#ffdf88'][j%3],4,3)
   }
   const a=pt(.573)
   b.quad(pt(.41),[a[0]+.45,a[1],a[2]+.34],[a[0]+1.35,a[1]+.35,a[2]+.83],a,i%3?'#9c832d':'#537431')
  }
  b.pole(.16,0,1.44,.376,.46,red,.5,10,skin.cloth)
 })
}
function plume(b,p,loom){
 const main=loom?'#b63e21':p.roof
 const hues=loom?['#a3371e','#ed9340','#357572','#ead395']:['#226868','#5fa198','#f7e5ae',p.rim]
 block(b,p,.887)
 b.pole(0,0,.937,2.71,.346,main,.183,10,skin.wood)
 for(let j=0;j<7;j++){
  let reach=loom?4.46-j*.531:3.51-j*.394
  let top=(loom?9.51:7.152)-j*(loom?.758:.596)
  const f=(u,s)=>{
   const d=Math.sin(PI*u)**.68
   let x=-.29+u*reach+.32*Math.sin(PI*2*u)+.573*d*(s-.5)
   let y=2.044+(top-2.044)*u+.37*Math.sin(PI*u*2)-.343*d*s
   let z=.258*Math.sin(u*2.9)-j*.128-.14*Math.pow(2*s-1,2)
   return [x,y,z]
  }
  relief(b,f,17,3,hues[j%4],skin.cloth,(u,v)=>1.221-v*.429)
  let path=[]
  for(let i=0;i<=15;i++)path.push(f(i/15,.39))
  chain(b,path,light,.026,4)
 }
 let stem=[[0,2,.52,.267],[-.19,3,.42,.19],[-.529,3.466,.37,.134],[-.68,4.19,.34,.098],[-.53,4.54,.34,.13],[-.12,4.62,.3,.097],[.85,4.18,.21,.026]]
 chain(b,stem,loom?gold:ivory,.179,7)
 jewel(b,-.48,4.43,.327,.264,.204,.197,loom?light:red,9,5)
 jewel(b,-.388,4.4,.472,.059,.063,.059,ink,6,4)
 fall(b,-.13,2.428,.394,.963)
}
function wheel(b,x,y,z,r,n,c=gold){
 for(let d of [-.107,.107])ovalArc(b,x,y,z+d,r,r,c,.068,0,TAU,36)
 for(let i=0;i<n;i++){
  let a=i*TAU/n
  let p=d=>[x+Math.cos(a)*r*d,y+Math.sin(a)*r*d,z]
  beam(b,p(.14),p(.992),.041,c,.046,4)
  const t=p(.874)
  jewel(b,...t,.074,.083,.133,light,6,3)
 }
 jewel(b,x,y,z,.248,.249,.196,red,10,6)
}
export function ritual(make,p,id){
 make('pinion',b=>plume(b,p,true))
 make('feather',b=>plume(b,p,false))
 make('spear',b=>{
  block(b,p,.882)
  for(let i=0;i<3;i++){
   const x=.03+i*.498,h=6.41+(i===1?1:0)
   shaft(b,p,h,.106,red,x)
   b.pole(x,0,h,.457,.158,'#3a4a55',.292,5)
   b.pole(x,0,h+.457,1.21,.292,'#e7f8fc',.016,5)
   fall(b,x,h-.16,.17,1.41)
  }
 })
 make('blade',b=>{
  block(b,p,1.24)
  const h=8.19
  for(let k of both){
   const c=k<0?'#bfad78':'#668d8d'
   for(let sign of both){
    b.quad([0,1,.23*sign],[.524*k,1,0],[.339*k,h,0],[0,h+.2,.207*sign],sign===-1?p.rock:c)
    b.quad([.339*k,h,0],[0,h+.2,.207*sign],[0,h+1.614,0],[0,h+1.614,0],light)
    b.quad([.383*k,1,.042*sign],[.536*k,1,0],[.361*k,h+.01,0],[.269*k,h+.23,.039*sign],ivory)
   }
   chain(b,[[.1,2.76,.09],[k*.551,2.919,.11],[k*1.19,2.93,.08],[k*1.39,3.404,.055]],gold,.154,7)
   fall(b,k*1.14,2.87,.11,1.27)
  }
  for(let i=0;i<5;i++){
   let y=3.77+i*.634
   b.quad([0,y+.313,.227],[-.14,y,.174],[0,y-.26,.231],[.14,y,.177],id===6?teal:red)
  }
 })

 make('fire',b=>{
  block(b,p,1.35)
  for(let j=0;j<5;j++){
   const w=1.6-j*.13
   b.clad(skin.brick,0,1+j*.53,0,w,.512,w,p.rock,1.39,.896)
  }
  b.pole(0,0,3.42,.626,.469,umber,1.096,9)
  b.pole(0,0,3.98,.154,1.164,gold,1.088,9)
  for(let i=0;i<12;i++){
   let a=2.399*i,r=.177+(i%3)*.221
   let x=Math.cos(a)*r,z=Math.sin(a)*r,h=(i%2?1.91:1.47)*(1.594-r)
   beam(b,[x,3.921,z],[x+.32,4+h,z-.213],.273,['#e9581f','#f4b430','#ffdd8a'][i%3],.01,6)
  }
 })
 make('star',b=>{
  block(b,p,.78);shaft(b,p,3.24,.149,p.wood)
  for(let j=0;j<8;j++){
   let a=.785398*j,n=j%2?1.14:1.613
   const q=(u,r,z)=>[Math.sin(u)*r,4.15+Math.cos(u)*r,z]
   b.quad(q(a-.393,.493,0),q(a,n,0),q(a+.393,.493,0),q(a,0,.41),j%2?gold:light)
  }
  ovalArc(b,0,4.15,-.09,1.123,1.123,gold,.055)
  jewel(b,0,4.15,.299,.372,.361,.255,'#fff7e0')
  for(let k of both)fall(b,k*.918,3.42,.04,1.62,id===7?'#992f58':red)
 })
 make('halo',b=>{
  block(b,p,.83);shaft(b,p,2.671,.188,p.wood)
  for(let r of [1.93,2.17,2.614])ovalArc(b,.87,4.942,.09,r,r,r===2.17?ivory:gold,r===2.17?.106:.046,0,TAU,39)
  for(let j=0;j<6;j++){
   let a=TAU*j/6
   const c=[.87+2.18*Math.cos(a),4.942+2.18*Math.sin(a),.17]
   jewel(b,...c,.188,.188,.196,j%2?red:gold)
  }
  for(let j=0;j<5;j++){
   let x=1.667*Math.sin(-1.371+j*.677)
   fall(b,.87+x,3.193+.307*x*x,.05,1.027+(j%3)*.447,j%2?light:red)
  }
  wheel(b,.87,4.942,.112,.62,6,light)
 })
 make('crescent',b=>{
  block(b,p,1)
  for(let k of both){
   relief(b,(u,v)=>[.59+3.27*Math.sin(PI*u)*(1-v*.46),1.096+6.519*u-.31*Math.sin(u*TAU)*v,k*(.081+.361*Math.sin(u*PI)*Math.sin(v*PI))],25,6,(u,v)=>v<.21||v>.911?gold:v<.45?light:'#ffde76',skin.cloth,(u,v)=>.947+.31*u)
  }
  jewel(b,-.01,4.061,.13,.631,.631,.639,ivory)
  for(let h of [1.486,5.366])ovalArc(b,.687,h,.41,.308,.282,teal,.057)
  fall(b,.064,7.49,.146,1.786)
 })
 make('gong',b=>{
  block(b,p,1.09)
  const wood='#983423'
  for(let k of both)shaft(b,p,5.72,.167,wood,.151+k*1.224)
  b.prism(.151,5.31,0,3.41,.294,.296,wood)
  b.roof(.151,5.793,0,3.67,1.613,.916,p.roof,p.rim,false,.614)
  jewel(b,.151,3.465,0,1.061,1.061,.225,'#b67332',18,8)
  for(let r of [.312,.935,1.073])ovalArc(b,.151,3.465,.203,r,r,gold,.046)
  for(let k of both)beam(b,[k*.563+.151,5.354,0],[k*.37+.151,4.264,0],.032,gold)
  jewel(b,.151,3.465,.23,.3,.3,.128,light)
 })
 make('pearl',b=>{
  block(b,p,.83);shaft(b,p,2.66,.116,teal)
  for(let k of both){
   let path=[]
   for(let j=0;j<=15;j++){
    const u=j/15
    path.push([k*(.254+Math.sin(PI*u)*1.363+.591*u),1.25+4.9*u,k*.129,.24-.18*u])
   }
   chain(b,path,k===1?'#d2724f':'#239996',.137,6)
  }
  ovalArc(b,0,4,.133,1.169,1.169,'#ffc77a',.078)
  jewel(b,0,4,.168,.882,.882,.882,'#8aeee2',11,8)
  jewel(b,-.246,4.387,.762,.342,.364,.311,'#fcffe0')
 })

 make('drum',b=>{
  block(b,p,1.11)
  for(let k of both){
   shaft(b,p,4.36,.194,p.wood,.11+k*.946)
   b.prism(.106,1.561,k*.481,2.24,.226,.27,p.wood)
  }
  let edge=a=>[.116+.879*Math.sin(a),2.99+.879*Math.cos(a)]
  for(let i=0;i<18;i++){
   const [x,y]=edge(TAU*i/18),[u,v]=edge(TAU*(i+1)/18)
   b.quad([x,y,.613],[x,y,-.613],[u,v,-.613],[u,v,.613],red,.754+.084*(i%3),skin.wood)
   for(let k of both){
    b.quad([x,y,.626*k],[u,v,.626*k],[.116,2.99,.631*k],[.116,2.99,.631*k],ivory)
    jewel(b,x,y,.656*k,.055,.056,.074,gold,4,3)
   }
  }
  for(let r of [.674,.22])ovalArc(b,.116,2.99,.647,r,r,red,.044)
  b.roof(.104,4.494,0,3.51,2.41,1.064,p.roof,p.rim)
 })
 make('ball',b=>{
  block(b,p,.839)
  shaft(b,p,6.61,.16,p.wood)
  b.prism(-.226,5.891,0,2.63,.177,.189,p.roof)
  beam(b,[.058,4.6,0],[-1.234,5.98,0],.079,umber)
  b.lantern(-1.3,4.55,.14,'#ff4e27',1.873)
  b.lantern(.788,4.293,0,'#ffac4b',1.5)
  fall(b,-1.302,3.84,.19,1.076)
  fall(b,.784,3.75,.214,1.68)
 })
 make('knot',b=>{
  block(b,p,.764);shaft(b,p,7.65,.145,p.wood)
  b.prism(.471,7.09,.071,2.167,.193,.178,gold)
  let path=[]
  for(let i=0;i<=74;i++){
   const a=i/74*TAU
   path.push([.616+1.336*Math.sin(5*a)*Math.cos(a),4.99+1.427*Math.sin(5*a)*Math.sin(a),.204+.127*Math.cos(5*a)])
  }
  chain(b,path,red,.132,6)
  for(let k of both){
   fall(b,.587+.319*k,4.14,.208,2.27)
   chain(b,[[.65,6.96,.12],[.67+k*.451,6.41,.12],[.68,5.88,.14]],gold,.065)
  }
  jewel(b,.63,4.99,.481,.317,.318,.193,light)
 })
}
function banner(b,p,dist,h,r,a,c,ward=false){
 let x=dist
 shaft(b,p,h,.119,p.wood,x)
 b.prism(x+r*.42,h-.376,0,r*1.21,.112,.144,umber)
 const silken=(v,u,z=.017)=>[x+r*u+.18*v*v+.129*v,h-.474-v*a+.149*v*u+.519*Math.pow(Math.abs(u-.5)*2,1.4)*v**8,z+.194*Math.sin(3.486*u+3.56*v)+.186*u]
 relief(b,silken,12,4,c,skin.cloth,(v,u)=>.93+.181*Math.sin(v*4.61+u*3.14))
 for(let i of [.02,.064,.955]){
  relief(b,(u,v)=>silken(i+v*.017,u,.061),6,1,light)
 }
 if(!ward){
  for(let i=0;i<3;i++){
   let a=(i+1)*.23
   b.quad(silken(a-.083,.49,.096),silken(a,.773,.096),silken(a+.11,.499,.096),silken(a,.189,.096),i===1?gold:ivory)
  }
 }
}
export function loom(make,p,id){
 make('pennant',b=>{
  block(b,p,.86);banner(b,p,.016,7.874,1.779,5.525,id===2?'#117075':'#ac2e31')
  fall(b,.246,7.347,-.131,1.169)
  fall(b,1.982,7.443,.169,3.34)
 })
 make('print',b=>{
  block(b,p,1)
  banner(b,p,.03,6.868,2.13,4.55,id===4?'#41585c':id===6?'#635138':'#8b391d')
  b.lantern(-.597,4.851,-.161,p.lantern,1.344)
 })
 make('booth',b=>{
  let wall=id===8?'#ce6741':'#e9c697'
  b.clad(skin.wall,1.863,-4,0,4.92,8,6.41,wall)
  for(let k of both){
   b.clad(skin.lattice,2.038,1.332,3.286*k,3.294,2.29,.119,p.roof)
   b.prism(2.11,3.688,3.326*k,4.433,.197,.311,p.wood)
   b.clad(skin.lattice,-.647,1.307,1.281*k,.169,2.534,2.403,p.roof)
   for(let d of [-.441,4.2])shaft(b,p,4.151,.217,p.wood,d,3.291*k)
  }
  b.roof(1.96,4.159,0,7.31,8.43,1.75,p.roof,p.rim,false,.681)
  b.lantern(.149,3.336,3.829,p.lantern,1.316)
  b.lantern(-.89,3.318,-2.783,'#ff9133',1.492)
  for(let i=0;i<4;i++){
   let z=i*1.239-1.845
   b.quad([-.751,2.533,z-.563],[-.768,3.618,z-.597],[-.766,3.628,z+.598],[-.918,2.452,z+.576],id===9?'#293e5e':'#a82d23',1,skin.cloth)
  }
 })
 make('parasol',b=>{
  let x=.31
  shaft(b,p,5.3,.096,umber,x)
  for(let i=0;i<20;i++){
   const a=TAU*i/20,c=TAU*(i+1)/20
   const pt=(u,t)=>[x+2.015*Math.cos(u)*t,5.39-.871*t*t-.013*Math.sin(4*u)*t,2.067*Math.sin(u)*t]
   for(let j=1;j<=4;j++){
    let v=j/4,w=v-.25
    b.quad(pt(a,w),pt(c,w),pt(c,v),pt(a,v),j===4&&i%2?gold:i%3?'#bb382c':'#d65742',.85+.113*Math.sin(a),skin.cloth)
    beam(b,pt(a,w),pt(a,v),.018,umber,.019,3)
   }
   if(i%4===1)fall(b,...pt(a,1),.525)
  }
  jewel(b,x,5.462,0,.136,.148,.146,gold)
 })

 make('spar',b=>{
  block(b,p,1.071);shaft(b,p,9.63,.179,umber,.1)
  for(let j=0;j<6;j++){
   let y=2.383+j
   const w=3.03-.11*j
   relief(b,(v,u)=>[.1+u*w,y+v-.49*u,.05+.67*Math.sin(u*PI)+.146*Math.sin(v*PI)],4,8,j===5||j===0?'#a6462e':'#efd2a6',skin.sail)
   beam(b,[ -.17,y,.076],[w+.16,y-.49,.133],.051,umber)
  }
  for(let k of both)beam(b,[.096,9.323,.11],[.104,1,3.715*k],.041,gold)
  b.lantern(-.287,2.28,.14,'#e1401e',1.052)
 })
 make('basket',b=>{
  block(b,p,.877)
  const wood='#9d7434'
  for(let i=0;i<5;i++){
   let h=i===2?4.497:2.043+i*.392
   shaft(b,p,h,.144,wood,i*.293-.389,(i%2)*.14)
  }
  for(let y of [1.32,1.56,2.117])b.pole(.19,.084,y,.127,.836,'#765035',.824,10,skin.wood)
  b.lantern(.077,3.48,.626,id===9?'#eaca70':'#ff7f39',1.384)
 })
 make('rack',b=>{
  for(let k of both)shaft(b,p,6.884,.13,umber,.842+k*1.771)
  for(let j=1;j<6;j++){
   const y=j+.79
   b.prism(.884,y,0,4.89,.185,.213,umber)
   for(let k=-2;k<=2;k++){
    const x=.864+k*.67
    b.pole(x,.157,y-.691,.765,.314,j%2?'#d69b39':'#e7af4e',.095,6,skin.cloth)
    b.pole(x,.157,y-.215,.093,.215,red,.199,6)
   }
  }
  b.roof(.86,6.89,0,5.11,2.34,1.113,p.roof,p.rim)
 })
 make('wind',b=>{
  block(b,p,1.18)
  shaft(b,p,6.351,.196,umber,.894)
  wheel(b,.817,4.76,.316,2.18,12,'#a77131')
  for(let i=0;i<12;i++){
   const pt=(u,r,z)=>[.817+Math.cos(u)*r,4.76+Math.sin(u)*r,z]
   const a=TAU*i/12,d=a+.364
   b.quad(pt(a,.563,.316),pt(a,2.08,.316),pt(d,2.069,.661),pt(d,.887,.423),i%3?'#e9c996':'#375273',1,skin.cloth)
  }
 })
}
export function weathered(make,p,id){
 const R=rng(998+id)
 function cliff(b,x,z,w,h,d,c,ice=false){
  let ring=[],m=9
  for(let j=0;j<=9;j++){
   let t=j/9,f=.62+.34*(1-t),line=[]
   if(j===9)f=.046
   for(let i=0;i<m;i++){
    let a=TAU*i/m,q=f*(.86+.211*R())
    line.push([x+w*(Math.cos(a)*q+.217*t),h*(t+(R()-.54)*.071)-1.45,z+d*Math.sin(a)*q])
   }
   if(j)for(let i=0;i<m;i++){
    let k=(i+1)%m
    b.quad(ring[i],ring[k],line[k],line[i],j>=8&&ice?'#dceff2':c,.913+.364*Math.sin(TAU*i/m)+.159*R(),ice?skin.wall:skin.rock)
   }
   ring=line
  }
 }
 make('stone',b=>{
  cliff(b,1.43,-.791,1.602,10.8,1.874,p.rock,id===3)
  cliff(b,.726,.687,.933,8.033,.824,p.stone,id===3)
  cliff(b,2.463,1.318,1.671,6.941,1.38,p.rock,id===3)
  for(let j=0;j<7;j++)cliff(b,.181+R()*3.38,-2.71+5.1*R(),.561,2.79+1.7*R(),.976,p.rock,id===3)
 })
 make('grotto',b=>{
  cliff(b,1.016,-1.11,1.696,10.85,1.986,p.rock)
  for(let i=0;i<3;i++){
   let y=1.645+i*2.243
   b.prism(.876,y,.689,1.22,1.434,.127,'#693121')
   ovalArc(b,.876,y+1.43,.783,.613,.452,'#f1c482',.115,0,PI,13)
   b.clad(skin.screen,.876,y+.021,.8,.98,1.289,.017,'#e29c61')
   b.prism(.876,y,.893,1.737,.216,.481,umber)
  }
 })
 make('frost',b=>{
  cliff(b,.924,-.34,1.566,6.183,2.942,p.rock,true)
  cliff(b,.019,.616,.941,5.112,1.251,p.stone,true)
  for(let j=0;j<8;j++){
   const x=R()*2-.317,z=R()*2.346+.513
   b.pole(x,z,1.761+2.163*R(),1.696,.016,'#b2e1fa',.111+R()*.11,5)
  }
 })
 make('ewer',b=>{
  block(b,p,.91)
  for(let i=0;i<4;i++){
   const x=i===0?0:Math.sin(i*2.735)*.582,z=Math.cos(i*2.735)*.69
   let h=[4.11,3.319,2.48,2.91][i]
   b.pole(x,z,1,h-1,.167,teal,.168,8,skin.wood)
   for(let j=1.566;j<h;j+=.633)b.pole(x,z,j,.067,.203,p.rim,.202,8)
   b.pole(x,z,h,.049,.15,black,.15)
  }
  for(let i=0;i<4;i++){
   let pts=[]
   for(let j=0;j<=10;j++){
    let t=j/10
    pts.push([.03-t*1.087+i*.086,4.062+.762*t-3.751*t*t,.562+t*(1.29-i*.34)])
   }
   chain(b,pts,i%2?'#bee0e1':'#6ca7a1',.037,4)
  }
 })
 make('fan',b=>{
  const grow=(p,h,angle,r,c,n)=>{
   const q=[p[0]+h*Math.sin(angle),p[1]+h*Math.cos(angle),p[2]+(R()-.476)*h]
   beam(b,p,q,r,c,r*.79,5)
   if(n){
    grow(q,h*.672,angle+.216+.461*R(),r*.684,c,n-1)
    grow(q,h*.788,angle-.18-.453*R(),r*.674,c,n-1)
   }else jewel(b,...q,r*.875,r*1.373,r*.872,'#fca976',5,3)
  }
  cliff(b,.126,0,.896,3.051,1.23,p.rock)
  grow([.13,.629,-.42],1.984,.227,.348,'#d8493b',4)
  grow([.522,.518,.63],1.292,-.083,.253,'#e88d40',3)
 })
 make('wreck',b=>{
  cliff(b,1.412,.45,1.975,4.14,2.37,p.rock)
  for(let j=0;j<7;j++){
   let x=R()*2.3,z=R()*5-2.473
   beam(b,[x,-2,z],[x+1.381,1.352+R()*4.518,z-.88],.171,'#59452f',.091,5)
  }
  chain(b,[[.72,-.576,.43,.328],[2.116,5.483,0,.218],[2.761,8.14,-.861,.138]],umber,.21,6)
  beam(b,[-.102,6.846,-.474],[5.163,5.48,.115],.096,umber)
  for(let j=0;j<5;j++){
   let x=j*.86,y=6.77-j*.241
   b.quad([x,y,-.31],[x+.864,y-.253,-.243],[x+.653,y-2-R()*2,.33],[x-.489,y-2.389,.149],p.stone,.98,skin.sail)
  }
 })
}
