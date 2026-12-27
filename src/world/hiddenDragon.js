import * as T from 'three'
import {PI,TAU,geom,basic,mesh,color,V} from '../util.js'
import {rng,clamp,smooth,mix} from '../data.js'
import {jewel,chain,beam,carved} from './toolkit.js'

const ice='#acdbe0',shadow='#163957',deep='#174c5b',ink='#152639',teal='#2d7984'
const ivory='#e7f4ee',lip='#892d27',red='#f9723f',gold='#e6ab50',lemon='#ffe294'
const both=[-1,1]

// Mouth faces the approach, at the springing of the rocky vault. The
// tangent of its whiskers flows along the brow all the way into the horn.
export function winterDragon(make,p,id){
 if(id!==3)return
 make('braceDragon',b=>{
  carved(b,[[0,0,0,.557],[1.127,-.36,-.874,.467],[1.846,-.863,-.632,.345],[1.746,-1.04,.344,.234],[2.316,-1.311,.921,.284],[2.887,-1.416,.844,.168]],teal,.418,8)
  carved(b,[[0,-.411,.096,.12],[1.107,-.776,-.673,.181],[1.413,-.91,-.415,.163],[1.561,-1.233,.496,.067],[2.224,-1.47,.892,.023]],ivory,.137,7)
  carved(b,[[1.274,-.493,-1.025,.318],[1.406,-.603,-1.421,.218],[1.219,-.651,-1.647,.138],[1.511,-.849,-2.441,.019]],gold,.167)
  jewel(b,2.824,-1.323,.869,.484,.346,.454,ice,10,5)
  for(let k of [-1,0,1]){
   let z=.833+k*.371
   carved(b,[[2.718,-1.326,z,.166],[3.246,-1.026,z+.264*k,.169],[3.705,-1.168,z+.496*k,.137]],teal,.124)
   carved(b,[[3.643,-1.143,z+.479*k,.138],[3.829,-1.229,z+.549*k,.111],[4.097,-1.558,z+.576*k,.057],[4.182,-1.723,z+.687*k,.013]],lemon,.16)
  }
 })
 make('pearlGuardian',b=>{
  // Irregular cross-sections give the chin and the projecting snout a
  // shared profile without any rectangular blocks.
  function form(rows,top,low){
   const point=(i,k)=>{
    let [y,z,wide,high]=rows[i],f=TAU*k/16
    return [wide*Math.sign(Math.sin(f))*Math.abs(Math.sin(f))**.861,y+high*Math.cos(f),z]
   }
   for(let j=0;j+1<rows.length;j++)for(let k=0;k<16;k++){
    let c=Math.cos(TAU*(k+.5)/16)
    b.quad(point(j,k),point(j+1,k),point(j+1,k+1),point(j,k+1),c<-.18?low:top,.85+.182*c+.114*Math.sin(k*.393))
   }
  }
  form([[.16,-2.83,.986,1.07],[.38,-1.432,1.437,1.512],[.277,-.227,1.682,1.377],[.154,.734,1.194,1.242],[-.16,1.295,.961,.782],[-.222,2.051,1.079,.864],[-.173,2.668,.91,.655],[-.209,2.994,.654,.313],[-.216,3.013,.031,.019]],teal,ice)
  form([[-.728,-.677,1.225,.726],[-1.206,.533,1.276,.629],[-1.523,1.193,1.269,.489],[-1.68,2.327,1.031,.483],[-1.481,2.756,.851,.369],[-1.58,2.866,.061,.072]],ice,deep)
  form([[-.626,.562,1.022,.266],[-1.113,1.731,1.017,.541],[-1.091,2.38,.981,.298],[-1.026,2.641,.841,.054]],lip,ink)
  jewel(b,0,-1.048,2.911,.459,.483,.523,gold,24,12)
  jewel(b,0,-1.048,3.041,.391,.416,.496,ivory,24,12)
  jewel(b,0,-.41,2.786,.71,.241,.352,deep,17,8)
  jewel(b,0,-1.673,2.416,.714,.353,.464,teal,16,10)
  chain(b,[[0,1.59,-1.351,.313],[0,1.717,-.694,.252],[0,1.689,.177,.195],[0,1.338,.843,.137],[0,.434,1.537,.102],[0,.531,1.882,.049]],gold,.144,8)
  for(let k of both){
   let line=(list,c,r,n=6)=>carved(b,list.map(([x,y,z,t])=>[k*x,y,z,t]),c,r,n)
    // Pairs of nested contour lines make the irises readable at speed.
   jewel(b,k*1.19,.39,1.119,.632,.561,.491,ink,16,9)
   jewel(b,k*1.207,.323,1.419,.502,.41,.381,lemon,16,10)
   jewel(b,k*1.165,.294,1.701,.208,.313,.136,ink,12,8)
   jewel(b,k*1.09,.38,1.821,.076,.092,.048,ivory,9,6)
   line([[.81,.043,1.626,.047],[1.3,-.029,1.56,.113],[1.76,.267,1.351,.121],[2.084,.416,.831,.051]],gold,.102)
   line([[.357,.372,1.896,.136],[.768,.582,1.831,.176],[1.328,.872,1.58,.24],[1.922,1.101,1.01,.216],[2.323,1.667,.474,.118],[2.686,1.911,.781,.011]],ivory,.231,8)
   line([[.581,.265,1.9,.093],[1.153,.613,1.786,.081],[1.833,.928,1.212,.128],[2.446,1.411,1.377,.017]],gold,.141,6)
   line([[.792,-.354,1.397,.154],[1.428,-.238,1.233,.081],[1.852,.177,.514,.176],[2.691,.678,.593,.015]],ice,.074)
   line([[1.041,-.932,.992,.149],[1.62,-.648,.556,.316],[2.461,-.481,.261,.134],[2.798,-.062,.123,.008]],gold,.101)
   // The paired antlers and thin rear spurs are self-supporting sculpted forms.
   line([[1.027,1.097,-.618,.45],[1.369,1.72,-.772,.328],[1.928,2.316,-1.446,.25],[2.129,3.031,-1.811,.207],[2.911,3.755,-2.874,.11],[2.974,4.518,-3.861,.011]],gold,.213,8)
   line([[1.887,2.318,-1.446,.221],[2.841,2.489,-1.334,.16],[3.388,3.273,-1.934,.025]],lemon,.149)
   line([[2.238,3.095,-1.933,.206],[2.068,3.562,-1.167,.159],[2.211,4.181,-.963,.016]],gold,.156)
   line([[2.068,1.736,-1.039,.716],[2.86,2.117,-1.385,.239],[3.338,2.592,-2.169,.025]],deep,.126)
   for(let j=0;j<6;j++){
    let h=1.311-.527*j,z=-.772-.265*j,d=j/6
    let linePts=[[1.267,h,-.641,.417],[2.124,h+.37,z-.663,.364],[3.259-d,h+.408,z-1.481,.211],[3.446-d,h+1.04,z-2.155,.026]]
    line(linePts,j%3===0?gold:j%2?teal:ice,.282)
   }
   // A raised edge traces the jaws, with a long carved beard under the pearl.
   jewel(b,k*.468,-.186,2.577,.426,.391,.486,teal,16,9)
   jewel(b,k*.46,-.123,2.948,.211,.108,.149,ink,12,8)
   line([[.134,-.116,3.025,.049],[.268,.034,3.081,.071],[.65,.041,3.042,.082],[.764,-.217,2.978,.038]],gold,.106)
   line([[.094,-.018,2.84,.039],[.159,.22,2.641,.107],[.282,.409,2.267,.12],[.469,.454,1.81,.013]],ice,.103)
   line([[.363,-.659,2.867,.154],[.971,-.68,2.598,.139],[1.166,-.942,1.581,.117],[1.363,-1.252,1.013,.067]],red,.124)
   line([[1.119,-1.521,1.26,.157],[1.041,-1.711,2.135,.173],[.701,-1.578,2.711,.141],[.083,-1.588,2.713,.167]],gold,.144)
   line([[.579,-1.744,2.17,.239],[.746,-2.068,2.748,.177],[.928,-2.853,2.338,.104],[1.304,-3.293,2.611,.008]],ice,.164)
   for(let j=0;j<3;j++){
    let z=2.413-.391*j
    beam(b,[k*(.828+.108*j),-.681-.123*j,z],[k*(.91+.088*j),-1.332-.063*j,z+.167],.128,ivory,.01,7)
   }
   line([[.677,-.292,2.894,.089],[1.413,-.223,3.275,.118],[1.958,-.631,3.497,.099],[2.425,-.999,3.224,.096],[3.013,-1.238,2.96,.074],[3.822,-1.206,2.417,.069],[4.327,-.712,1.961,.05],[4.421,-.009,1.569,.035],[4.018,.391,1.164,.014]],lemon,.106)
   line([[1.218,-.512,2.626,.111],[1.671,-.944,2.713,.111],[2.006,-1.817,2.742,.087],[2.571,-2.127,2.967,.059],[3.263,-2.171,3.165,.041],[3.821,-1.928,3.624,.006]],ice,.082)
   line([[.19,-1.827,2.562,.171],[.266,-2.423,2.657,.18],[.237,-2.873,2.309,.123],[.453,-3.271,1.94,.076],[.565,-3.778,2.234,.008]],gold,.15)
   for(let j=0;j<4;j++){
    let d=j*.261
    line([[.173,1.331,.896,.112],[.453+d*.145,1.679-d*.471,.581+d*.466,.147],[.363+d*.612,2.208-d*.632,.056+d*.642,.132],[.624+d*1.172,2.679-d*.571,-.397+d*.311,.016]],j%2?gold:ice,.171)
    line([[1.998,.18-d,.517,.12],[2.882,.936-d,.493,.21],[3.491,1.026-d,1.013,.128],[4.219,1.639-d,1.262,.013]],j%2?ice:teal,.153)
   }
  }
 })
}

function coat(clock){
 let mat=basic('#fff',{vertexColors:true,side:T.DoubleSide})
 mat.onBeforeCompile=sh=>{
  sh.uniforms.pulseIce=clock
  sh.vertexShader='varying vec2 scaleUV;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    scaleUV=uv;
   `)
  sh.fragmentShader='uniform float pulseIce;varying vec2 scaleUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    float s=scaleUV.x,w=scaleUV.y;
    float v=w*14.;
    vec2 cell=vec2(2.*s,v);
    float k=fract(cell.x);
    float edge=abs(fract(cell.y+.5*mod(floor(cell.x),2.))-.5);
    float scales=abs(k-(.965-1.83*edge*edge));
    vec3 c=diffuseColor.rgb;
    float n=1.-smoothstep(.026,.101+fwidth(k)*.28,scales);
    if(w>1.05)n=0.;
    float light=pow(.5+.5*cos(s*.318-3.561*pulseIce),7.);
    c=mix(c,vec3(.752,.623,.321),n*.669);
    c+=light*vec3(.183,.569,.587)*(.615+.493*n);
    diffuseColor.rgb=c;
   `)
 }
 mat.customProgramCacheKey=()=>'inlaid-jade'
 return mat
}

export function dragonCave({t,scene,at,lights,light,clock}){
 if(t.id!==3)return
 const f=t.forks[3],start=f.s+f.ds*.241
 let p=t.sample(start-2.155/f.scale,0,10.377,{},f.id)
 at('pearlGuardian',p,-p.heading-.046,1.04,1.011,1.247,0,.206)
 const R=rng(6591)
 // The spine is carved along a sinuous, elliptical path inside the
 // vault, not a flat scroll stretched between the two portals.
 const point=(d)=>{
  let theta=(.692*Math.sin(d*.161)+.296*Math.sin(d*.247))*(.231+.806*smooth(d,0,17))
  let s=start+d/f.scale,h=6.703+Math.cos(theta*1.47)*3.487+.527*Math.sin(d*.368)
  let x=Math.sin(theta*1.47)*4.527
  let q=t.sample(s,x,h,{},f.id)
  return V(q.x,q.y,q.z)
 }
 const vs=[],uv=[],ix=[],rgb=[],n=414,N=20
 const jade=color(teal),pale=color(ice),brass=color(gold),stem=color(shadow),glint=color(lemon)
 let last=null
 const dist=f.len*.517
 for(let i=0;i<=n;i++){
  let u=i/n,d=u*dist,p=point(d)
  let r=(1.138+.12*Math.cos(.383*d))*(1-.548*smooth(u,.16,.871)-.439*smooth(u,.914,1))
  let axis=point(d+.121).sub(point(d-.121)).normalize()
  let x=V().crossVectors(axis,V(0,1,0)).normalize()
  let y=V().crossVectors(x,axis).normalize()
  let vec=(a,b)=>p.clone().addScaledVector(x,a*r).addScaledVector(y,b*r)
  let ring=vs.length/3
  for(let j=0;j<=N;j++){
   let v=j/N,a=TAU*v,w=Math.cos(a)
   let pos=vec(Math.sin(a),w)
   let c=(j===0||j===N?brass:w<-.84?glint:w<-.54?pale:w<-.21?jade:stem)
   let l=vs.length/3
   vs.push(...pos.toArray());uv.push(d,v);rgb.push(...c.toArray())
   if(i>0&&j<N)ix.push(last+j,last+j+1,l,last+j+1,l,l+1)
  }
  last=ring
  if(i%3===0){
   let b=vs.length/3
   for(let pos of [vec(0,.631),vec(-.19,1.264),vec(0,1.756).addScaledVector(axis,.953),vec(.19,1.254)]){
    vs.push(...pos.toArray());uv.push(d,2);rgb.push(...brass.toArray())
   }
   ix.push(b,b+1,b+2,b,b+3,b+2,b+1,b+2,b+3)
  }
 }
 const body=mesh(scene,geom(vs,ix,uv,rgb),light.receive(coat(clock)))
 body.userData.noReflection=true
 if(__DEV__)body.userData.space='隐龙'
 light.cast(body)
 for(let d of [9,28,72,106,149,185]){
  let s=start+d/f.scale,a=t.sample(s,0,0,{},4),v=point(d)
  let u=(v.x-a.x)*a.right+(v.z-a.z)*a.sin
  let k=u<0?-1:1
  let reach=Math.max(1.734,a.width+1.234-Math.abs(u))
  let h=clamp((v.y-a.y-4.974)*.43,.347,1.02)
  at('braceDragon',v,-a.heading,k*reach/4,h,.852,a.bank,a.pitch)
 }
 for(let d=0;d<=dist;d+=3.35){
  let s=start+d/f.scale,p=t.sample(s,0,0,{},4)
  let k=d%9<4.5?1:-1
  let u=t.sample(s,(p.width+.692+R()*.357)*k,7.955+1.038*Math.sin(.389*d),{},4)
  at('icicleEave',u,-p.heading+PI*.5*k,.67+R()*.823,.37+R()*.382,.89)
  if(d%24<4&&d>10){
   let g=t.sample(s,-k*(p.width-.474),10.147,{},4)
   at('icicleEave',g,-p.heading+PI*.5*k,1+R()*.543,.374+R()*.263,1.44)
  }

 }
}

