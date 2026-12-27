import {inks} from '../washField.js'
import {WASH,DRY,LIGHT,JADE,TRACE} from './quill.js'
import {TAU,PI} from '../util.js'
import {split,flake,halo,pin,pendant} from './detail.js'
import {NIB,BEAT,DANGLE} from './gestures.js'

// Finishing the first three leaves. Each piece is anchored to a different
// structural detail. Leave room for the wash to show through at race scale.
function whiskers(b,d,i,m,p,e){
 b.pair(k=>{
  split(b,[[.062,.452,-2.331,.003],[.278,.523,-2.249,.025],[.661,.596,-2.104,.012],[.943,.629,-1.871,.024],[1.132,.656,-1.662,.002]],i,m,{phase:.31,range:.26,wind:.033,hairs:1})
  split(b,[[.412,.764,1.865,.004],[.806,.884,1.97,.046],[1.106,1.011,2.322,.042],[1.161,1.193,2.503,.032],[1.068,1.225,2.56,.008],[1.037,1.17,2.578,.001]],p,m,{phase:.83,range:.59})
  split(b,[[.569,.744,2.135,.02],[.882,.911,2.381,.024],[1.017,1.019,2.602,.006],[1.002,1.074,2.72,.001]],m,p,{hairs:1,range:1.1})
  flake(b,1.052,1.106,2.477,p,.033,.74)
  flake(b,.92,.946,2.315,m,.025,.94)
 })
}
function afterfeather(b,d,i,m,p,e){
 b.pair(k=>{
  let a=[[.082,.761,.77,.009],[.132,.933,1.174,.066],[.269,1.136,1.582,.08],[.287,1.369,1.92,.049],[.304,1.513,2.21,.001]]
  split(b,a,i,m,{life:2,wind:.21,axis:'x',range:.51,hairs:1})
  b.line(a.map(([x,y,z,r])=>[x+.005,y+.024,z+.023,.148*r]),e,.008,{life:2,wind:.21,phase:.77,range:.51})
  split(b,[[.207,.562,2.277,.002],[.486,.742,2.36,.033],[.788,.89,2.438,.021],[.988,.987,2.576,.015],[1.04,1.043,2.723,.001]],e,m,{phase:2.24,hairs:1,range:.51})
  if(!b.lod)for(let j=0;j<3;j++)b.ribbon([[.401+j*.149,.729+.055*j,2.39,.002],[.506+j*.163,.788+.081*j,2.402,.019],[.514+j*.181,.869+.084*j,2.338,.001]],p,{life:2,range:.51,mode:DRY,n:13,m:3})
 })
}
function bronzeEyes(b,d,i,m,p,e){
 b.pair(()=>{
  const frame=[[.056,.88,2.083,.001],[.242,.777,2.199,.035],[.498,.872,2.216,.046],[.599,.979,2.156,.004]]
  b.ribbon(frame,p,{axis:'y',mode:DRY,shade:m})
  b.leaf([[.176,.738,2.234],[.322,.766,2.265],[.495,.843,2.229]],[[.176,.738,2.234],[.367,.637,2.277],[.495,.843,2.229]],d,{n:11,m:4})
  pin(b,[.341,.733,2.271],.052,e,p)
  b.line([[.151,.711,2.255],[.219,.671,2.278],[.34,.657,2.287],[.483,.731,2.254],[.516,.831,2.211]],e,.01,{life:3})
  if(!b.lod)for(let j=0;j<4;j++)b.line([[.115,.931,1.812+j*.109],[.169,.904-j*.035,1.865+j*.11],[.226,.857-j*.033,1.875+j*.102]],m,.011,{life:3,phase:j})
 })
}
function deerAntlers(b,d,i,m,p,e){
 b.pair(k=>{
  split(b,[[.56,.851,1.717,.004],[.714,1.034,1.632,.047],[.707,1.213,1.674,.028],[.643,1.373,1.819,.018],[.721,1.513,1.903,.001]],m,p,{phase:.09,range:.33,wind:.065,axis:'x',hairs:1})
  split(b,[[.706,1.179,1.656,.012],[.814,1.349,1.713,.021],[.861,1.445,1.654,.001]],p,m,{phase:.11,range:.244,hairs:0})
  if(!b.lod)for(let j=0;j<5;j++){
   const x=.542+j*.094
   b.oval([x,.517+.064*j,1.996-.053*j],[.036,.024,.029],p,{life:4,range:.16,n:6,m:4})
  }
 })
}
function plumSnow(b,d,i,m,p,e){
 // A single crooked twig interrupts the symmetry of the white field.
 b.line([[-.928,.674,1.711,.028],[-.811,.969,1.658,.027],[-.691,1.027,1.759,.017],[-.54,1.035,1.914,.012],[-.394,1.209,1.927,.001]],d,.014,{life:5,range:.52,phase:1.7,shade:e})
 b.line([[-.704,1.017,1.722,.012],[-.738,1.156,1.825,.01],[-.838,1.236,1.894,.001]],d,.013,{life:5,range:.52,phase:1.7})
 for(let [x,y,z,r] of [[-.733,1.147,1.829,.072],[-.539,1.051,1.917,.092],[-.421,1.184,1.927,.035]]){
  for(let j=0;j<5;j++){
   let a=TAU*j/5
   b.oval([x+.551*r*Math.cos(a),y+.551*r*Math.sin(a),z],[r*.46,r*.48,r*.326],e,{life:5,phase:1.7,range:.52,shade:'#fb7986',mode:WASH,n:7,m:4})
  }
  b.oval([x,y,z+r*.33],[.02,.019,.01],'#ffdf86',{life:5,phase:1.7,range:.52,n:6,m:4})
  flake(b,x,y,z,e,.043,.411)
 }
 flake(b,.781,.925,1.629,'#db7488',.051,.43)
}
function eclipse(b,d,i,m,p,e){
 b.pair(k=>{
  // Split one dark upstroke into the vanes of a feather below the sun.
  let pts=[[.413,.719,1.116,.004],[.602,.843,1.477,.061],[.723,1.009,1.967,.034],[.728,1.157,2.331,.001]]
  split(b,pts,i,e,{life:2,wind:.093,range:.293,phase:.28,hairs:2})
  for(let v=0;v<3;v++){
   let y=.843+.086*v
   b.line([[.69,y,1.688+v*.169],[.752,y+.082,1.759+v*.17],[.841,y+.128,1.835+v*.159]],v?e:p,.006,
    {life:2,wind:.084,phase:.28,range:.293,n:10,m:3})
  }
 })
}
function bambooShoot(b,d,i,m,p,e){
 b.pair(k=>{
  let x=k>0?.204:.248
  let top=k>0?1.211:1.084
  b.line([[x,.585,1.706,.024],[x+.044,.872,1.712,.017],[x+.152,top,1.817,.001]],i,.017,{life:7,range:.54})
  for(let j=0;j<3;j++){
   let s=j===1?-1:1
   let y=top-.33+j*.119
   b.ribbon([[x+.056+j*.027,y,1.761,.004],[x+.089+j*.022+s*.137,y+.179,1.826,.061],[x+.142+s*.24,y+.193,1.96,.047],[x+.137+s*.331,y+.09,2.183,.002]],j===2?p:i,{mode:DRY,shade:j===2?m:p,axis:'y',life:7,phase:j*.73,wind:.138,n:13})
  }
  flake(b,x+.19,top,2.131,p,.03,.78)
 })
}
function silverFringe(b,d,i,m,p,e){
 b.pair(k=>{
  let [x,y,z]=[.918,.89,1.965]
  for(let j=0;j<3;j++)pendant(b,x+.055*j,y+.017*j,z-.067*j,.346+j*.05,j===1?p:e,d,j===1?3:1,.77+j*.088)
  for(let j=0;j<7;j++){
   let a=j*PI/6
   let r=j===3?.032:.019
   b.oval([.483+.437*j/6,.631+.066*j+.056*Math.sin(a),2.293-.277*j/6],[r,r,r],e,{life:8,range:.711,phase:-.426,n:7,m:4})
  }
 })
}
export const finishers=[whiskers,afterfeather,bronzeEyes,deerAntlers,plumSnow,eclipse,bambooShoot,silverFringe]
export function finishInk(b){if(finishers[b.id])finishers[b.id](b,...inks[b.id])}

function pennon(b,d,i,m,p,e){
 // A tied mane pours off the saddle in three colours.
 b.pair(k=>{
  const o={life:9,range:.747,phase:1.27}
  b.ribbon([[.182,1.237,1.56,.026],[.372,1.242,1.787,.039],[.481,1.085,1.996,.028],[.441,.874,2.206,.012]],e,{mode:DRY,...o})
  for(let j=0;j<4;j++)pin(b,[.316+.037*j,1.272-.037*j,1.758+.061*j],.026,p,e,j)
  pendant(b,.466,1.182,1.939,.297,e,p,4,.92)
  split(b,[[.065,1.259,1.459,.005],[.092,1.147,1.864,.026],[.124,.941,2.127,.033],[.221,.694,2.446,.022],[.357,.663,2.602,.001]],e,p,{phase:.82,range:.78,wind:.25,hairs:1})
 })
}
function breaker(b,d,i,m,p,e){
 b.pair(k=>{
  // A reverse curl catches the spray of the big crest.
  let o={life:10,range:.672,phase:-.142}
  b.ribbon([[.081,.671,2.199,.013],[.338,.732,2.132,.044],[.475,.887,2.113,.074],[.394,1.059,2.127,.047],[.273,1.118,2.171,.038],[.214,1.034,2.196,.014],[.269,.982,2.211,.001]],m,{axis:'y',mode:DRY,shade:e,...o})
  if(!b.lod)for(let j=0;j<5;j++)b.oval([.389-j*.045,.834+.027*j+.021*Math.sin(j),2.185],[.026-j*.002,.022-j*.002,.016],e,{...o,n:6,m:4})
  for(let j=0;j<4;j++)flake(b,.33+j*.071,1.286-j*.055,2.152-j*.014,j===2?p:e,.013+j*.007,.674)
 })
}
function flightLines(b,d,i,m,p,e){
 b.pair(k=>{
  // A short step in each folded black primary feathers the trailing edge.
  for(let j=0;j<3;j++){
   let x=.441+j*.14,y=.752+j*.068,z=1.719-j*.119
   let a=[ [x,y,z,.002],[x+.176,y+.035,z+.221,.057],[x+.34,y+.095,z+.437,.069],[x+.392,y+.131,z+.621-j*.051,.001] ]
   split(b,a,j===0?m:d,j===0?i:m,{life:11,phase:j*.11,range:.816,axis:'x',wind:.135,hairs:j===1?1:0,n:13})
   if(!b.lod)b.line(a.map(([x,y,z,r])=>[x-.012,y+.021,z,r*.085]),p,.007,{life:11,phase:j*.11,range:.816,wind:.135,n:12,m:3})
  }
 })
}
function koi(b,d,i,m,p,e){
 b.pair(k=>{
  let o={life:12,phase:.11,range:.829}
  for(let j=0;j<4;j++){
   let y=.751+.091*j,x=.234+.075*j,z=2.054+.029*j
   b.ribbon([[.021,.704,1.622,.006],[x*.61,y,1.832,.033],[x,y+.038,z,.022],[x+.082,y-.021,z+.131,.001]],j===3?p:e,{mode:DRY,axis:'x',shade:j===3?e:i,...o,n:12,m:3})
  }
  split(b,[[.071,.427,-2.193,.016],[.186,.334,-2.311,.013],[.382,.352,-2.323,.008],[.524,.415,-2.266,.005],[.517,.474,-2.262,.001]],e,p,{phase:.491,range:.37,hairs:1,wind:0})
  if(!b.lod)for(let j=0;j<4;j++){
   let z=-.56+j*.243
   b.line([[1.06,.711,z],[1.094,.782,z+.081],[1.112,.734,z+.173],[1.124,.618,z+.188]],p,.011,{life:12,range:.347,n:11,m:4})
  }
 })
}
function soundholes(b,d,i,m,p,e){
 for(let j=0;j<7;j++){
  let x=.299+(j-3)*.175/3
  b.oval([x,.641,2.268],[.023,.041,.027],j&1?e:p,{life:13,phase:j+1,n:8,m:4})
 }
 halo(b,[-.501,.669,2.144],2,p,.173,.017,{sweep:.741,angle:.257,tilt:-.51,life:28,phase:.8})
 halo(b,[-.501,.669,2.159],2,e,.123,.014,{sweep:.822,angle:-1.17,tilt:-.51,life:28,phase:.8})
 split(b,[[-.713,.656,1.64,.004],[-.857,.792,1.992,.03],[-.739,.658,2.196,.021],[-.36,.547,2.245,.027],[-.117,.689,2.266,.001]],m,e,{life:13,phase:1,range:.543,hairs:1})
 if(!b.lod)for(let j=0;j<3;j++)pendant(b,.16+.123*j,.63,2.279,.198-.017*j,i,e,2,.672)
}
function paperLantern(b,d,i,m,p,e){
 // Punch a second rosette out of folded paper on each rear quarter.
 b.pair(k=>{
  let x=.78,y=.971,z=1.763
  const points=(r,flute)=>Array.from({length:30},(_,j)=>{
   let a=j*TAU/30,R=r*(1+flute*Math.cos(5*a))
   return [.5+R*Math.cos(a),.5+R*Math.sin(a)]
  })
  let map=(u,v)=>[x+.37*(u-.5),y+.369*(v-.5),z+.166*(u-.5)-.221*(v-.5)]
  b.cut(points(.42,.172),[points(.27,-.149)],map,m,{shade:p,life:14,range:.77})
  halo(b,[x,y,z+.006],5,p,.061,.012,{life:14,range:.77,sweep:.858,tilt:-.58})
  b.ribbon([[x,y-.126,z+.084,.011],[.731,.752,1.917,.042],[.695,.701,2.102,.001]],i,{mode:DRY,life:14,axis:'x',n:9,m:3})
 })
}
function twinJades(b,d,i,m,p,e){
 // The jade rests over two small cloud-shaped supports.
 b.pair(k=>{
  let o={life:15,phase:.53*k,range:.36}
  let a=[[.115,.512,2.17,.002],[.421,.588,2.158,.029],[.603,.769,1.967,.041],[.667,.957,1.731,.019],[.58,.981,1.757,.002]]
  b.line(a,e,.018,{...o,shade:p,mode:JADE})
  b.oval([.604,.772,1.982],[.04,.043,.028],p,{...o,n:10,m:6,mode:JADE})
  pendant(b,.604,.782,2.045,.272,i,e,2,.537)
 })
}
function glints(b,d,i,m,p,e){
 let points=[[-.902,.974,1.76],[-.677,.761,2.034],[-.511,.784,2.162],[-.177,.721,2.26],[.167,.846,2.207],[.361,.991,1.972],[.619,.97,1.897]]
 for(let j=0;j<7;j++){
  let [x,y,z]=points[j]
  const f=j===3||j===5?.044:.024
  let move={life:16,phase:j*.119,range:.241}
  if(j)b.line([points[j-1],[x,y,z]],p,.0047,{...move,n:3,m:3})
  b.oval([x,y,z],[f,f,f],j===3?e:p,{...move,mode:LIGHT,n:9,m:5})
  if(!b.lod)halo(b,[x,y,z],2,j===3?p:m,f*1.667,f*.243,{life:16,phase:j*.119,range:.241,sweep:.724})
 }
}
finishers.push(pennon,breaker,flightLines,koi,soundholes,paperLantern,twinJades,glints)

function selvedge(b,d,i,m,p,e){
 b.pair(k=>{
  let A=[[.121,.716,2.281],[.438,.81,2.115],[.735,.903,1.78],[.974,.957,1.579]]
  for(let j=0;j<(b.lod?2:5);j++){
   let a=A.map(([x,y,z],l)=>[x+.019*j,y-.013*j+.018*Math.sin(l*3+j),z+.034*j])
   b.line(a,j===1?e:j===3?p:m,.009,{m:4,n:17,life:17,phase:1.76,range:.68})
  }
  for(let j=0;j<(b.lod?1:5);j++){
   let x=.796+.056*j,h=.82+.052*j
   b.ribbon([[x,h,1.896,.012],[x+.047,h-.08,2.126,.023],[x+.084,h-.199,2.339,.009],[x+.03,h-.166,2.487-.071*Math.cos(j),.003]],j%3===0?e:j===1?i:p,{axis:'x',mode:DRY,wind:.303,life:17,phase:1.56+j*.316,n:13,m:3,range:.74})
  }
 })
}
function stays(b,d,i,m,p,e){
 b.pair(()=>{
  const mo={life:18,phase:.48,range:-.85}
  b.line([[.608,1.752,1.509],[.485,1.228,1.886],[.251,.672,2.128]],p,.009,{...mo,m:4,n:11,shade:m})
  b.line([[.611,1.746,1.51],[.595,1.304,.86],[.646,.752,.158]],m,.009,{...mo,m:4,n:13,shade:e})
  for(let j=0;j<(b.lod?1:3);j++)b.line([[.617,1.78-j*.034,1.53],[.657,1.773-j*.034,1.603],[.739,1.798-j*.034,1.822],[.858,1.84-j*.034,2.188+.11*Math.sin(j)]],j===1?p:'#b84625',.011,{...mo,mode:DRY,m:3,n:12,wind:.377})
  pin(b,[.25,.713,2.109],.034,e,m)
  split(b,[[.039,.337,2.25,.019],[.271,.338,2.324,.025],[.675,.416,2.301,.026],[.926,.569,2.266,.001]],'#a8cad0',p,{phase:-.31,wind:.157,range:.31,hairs:1})
 })
}
function blossoms(b,d,i,m,p,e){
 // The sweep of loose flowers follows the asymmetry of the branch.
 for(let j=0;j<8;j++){
  let y=.837+j*.088,x=.793-.36*j/8+.11*Math.cos(2.3*j),z=1.898+.372*Math.sin(j*1.7)
  flake(b,x,y,z,j%3?p:'#ffc768',.024+.009*(j%3),.537)
 }
 split(b,[[-.766,.81,1.789,.001],[-.927,.867,2.064,.036],[-.821,.646,2.291,.021],[-.586,.588,2.384,.015],[-.44,.732,2.32,.001]],p,m,{life:19,phase:.851,range:.45,wind:.091,hairs:2})
}
function lionBob(b,d,i,m,p,e){
 b.pair(()=>{
  let o={life:20,range:.631,phase:.98}
  b.line([[.457,1.029,1.617],[.612,1.239,1.771],[.806,1.178,1.891]],e,.012,o)
  b.oval([.82,1.151,1.911],[.113,.101,.102],m,{mode:WASH,shade:p,...o,n:12,m:7})
  for(let j=0;j<(b.lod?4:9);j++){
   let a=TAU*j/(b.lod?4:9)
   b.ribbon([[.819,1.149,1.833,.007],[.814+.128*Math.cos(a),1.15+.116*Math.sin(a),1.908,.042],[.831+.077*Math.cos(a+.3),1.159+.066*Math.sin(a+.3),2.016,.021],[.832,1.151,2.036,.002]],j%3?i:e,{...o,mode:DRY,shade:j%3?m:p,n:9,m:3})
  }
  pendant(b,.838,1.124,1.942,.376,e,m,3,.86)
 })
}
function teaPool(b,d,i,m,p,e){
 // A pair of leaves and a thin spiral of steam above the rear well.
 halo(b,[0,.764,1.94],2,e,.35,.015,{angle:.373,tilt:-1.031,sweep:.64,life:21,range:.29})
 for(let j=0;j<2;j++){
  let a=j===0?-1:1
  b.ribbon([[a*.008,.847,1.911,.001],[.074*a,.937,1.983,.082],[.192*a,.977,2.077,.061],[.227*a,1.064,2.024,.001]],e,{mode:DRY,axis:'y',shade:i,life:21,phase:j,range:.41})
 }
 split(b,[[.071,.831,1.956,.007],[-.038,.997,2.038,.041],[.009,1.058,2.077,.018],[.092,1.121,2.035,.039],[.048,1.26,2.02,.029],[-.068,1.297,2.055,.001]],'#a49680',p,{life:21,range:.715,phase:.714,hairs:1,axis:'x'})
}
function tether(b,d,i,m,p,e){
 // Tails hang in a shallow V and catch up with the tips when airborne.
 b.pair(()=>{
  let a=[[.136,.679,1.748,.011],[.361,.706,2.036,.018],[.684,.861,2.214,.026],[.924,.795,2.41,.042],[1.02,.649,2.607,.036],[.923,.548,2.814,.001]]
  split(b,a,p,e,{life:22,phase:.61,hairs:1,wind:.42,range:1.16})
  b.line([[.172,.58,1.757],[.31,.55,1.966],[.574,.647,2.135],[.691,.887,2.177]],p,.007,{n:14,m:4,life:22,phase:.61,range:1.1})
  b.ribbon([[.517,.764,2.132,.003],[.638,.699,2.169,.052],[.788,.693,2.144,.003]],e,{life:22,mode:DRY,phase:.61,range:1.2,axis:'y'})
 })
}
function lotusDew(b,d,i,m,p,e){
 b.pair(k=>{
  // Pool the light along the lip. A drop runs off below the side petal.
  const stripe=[[.212,.984,1.84,.004],[.442,1.049,1.979,.012],[.553,1.119,2.018,.015],[.671,1.121,1.98,.001]]
  b.line(stripe,p,.009,{life:23,phase:.9*k,range:.53})
  for(let j=0;j<4;j++){
   const x=.441+.116*j,y=1.116-.057*j,z=1.797+.107*Math.sin(1.7*j)
   const w=[.044,.018,.021,.035][j]
   b.oval([x,y,z],[w,w*.971,w],p,{mode:JADE,shade:m,life:23,range:.237,phase:j,n:10,m:6})
   if(!b.lod)b.oval([x-.011,y+w*.651,z+w*.683],[w*.391,w*.372,w*.257],'#fffce1',{mode:LIGHT,n:6,m:4})
   flake(b,x,y+.027,z,j%2?e:p,.017,.92)
  }
  split(b,[[.517,.593,2.16,.001],[.711,.717,2.086,.041],[.885,.792,2.011,.053],[1.053,.938,1.946,.002]],p,e,{axis:'x',life:23,range:.431,phase:.16,hairs:1})
 })
}
function binding(b,d,i,m,p,e){
 b.pair(k=>{
  // Crossed silk binding held by a short washer above the inscription.
  let opts={life:24,phase:3,range:.636}
  for(let a of [-1,1]){
   let line=[[.656-.039*a,1.152,1.791],[.711+.053*a,1.051,1.912],[.699-.04*a,.932,2.023],[.731+.035*a,.792,2.186],[.718-.048*a,.607,2.24]]
   b.line(line,a===1?'#922f28':e,.014,{...opts,shade:a===1?e:p,n:22,m:4})
  }
  halo(b,[.713,.768,2.177],2,m,.074,.026,{...opts,sweep:.917,tilt:-.23})
  pendant(b,.706,.72,2.204,.412,'#a73828',p,4,.842)
 })
}
finishers.push(selvedge,stays,blossoms,lionBob,teaPool,tether,lotusDew,binding)
