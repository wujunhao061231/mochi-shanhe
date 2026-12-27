import {PI,TAU} from '../util.js'
import {skin} from '../craft.js'
import {sails} from '../riverWind.js'
import {mix} from '../data.js'
import {beam,chain,jewel,relief} from './toolkit.js'
import {foamUnderKeel} from './boats.js'
const {sin,cos,abs}=Math,pair=[-1,1]
const ebony='#33231b',iron='#163135',coal='#263331',mahogany='#77361f',wood='#935533',cedar='#bd854c',yellow='#dcb36a',gold='#dab25f',flame='#c6391d',tea='#a5512b',hemp='#9d8454',paper='#f8dfae',jade='#247b74'
const trim=['#327466','#9b3824','#1a6169']

function prow(b,j){
 const side=(u,t,k)=>{
  const a=abs(2*u-1),r=a*a*a
  let bow=u>.5?1:.36
  return [(u-.5)*(19.714+3.721*t),-1.396+(3.04+bow*1.818*r)*t,k*(1.347+1.376*t)*(1-r*(u>.5?.911:.57))]
 }
 for(let k of pair){
  relief(b,(u,t)=>side(u,t,k),24,7,(u,v)=>v>.882?trim[j]:v>.709?ebony:u>.94?flame:wood,skin.wood,
   (u,v)=>(.743+.169*cos(v*44)+.196*v))
  for(let t of [.613,.693,.879,.991]){
   chain(b,Array.from({length:25},(_,i)=>side(i/24,t,k)),t>.93?mahogany:t>.84?gold:t>.66?cedar:ebony,t>.92?.094:.067,5)
  }
  for(let q=0;q<16;q++){
   let u=.081+.804*q/16,v=u+.804/16
   const lift=(t,y)=>{
    let p=side(t,1,k);p[1]+=y;return p
   }
   beam(b,lift(u,0),lift(u,.721),.053,wood,.041)
   beam(b,lift(u,.621),lift(v,.621),.042,ebony)
   if(q%4===0)beam(b,lift(u,.669),lift(u,.79),.063,gold,.061,6)
  }
  const p=side(.921,.818,k)
  jewel(b,p[0],p[1],p[2]+.047*k,.573,.413,.361,iron,10,7)
  jewel(b,p[0]+.054,p[1],p[2]+.171*k,.481,.361,.317,paper,10)
  jewel(b,p[0]+.12,p[1],p[2]+.326*k,.293,.301,.246,coal,10)
  for(let i=0;i<6;i++){
   const a=side(.31+i*.072,.617,k),q=side(.31+i*.072,.933,k)
   beam(b,a,q,.067,ebony,.049)
  }
 }
 relief(b,(u,v)=>side(u,.993,v*2-1),24,4,wood,skin.wood)
 for(let i of [0,1])b.quad(side(i,0,-1),side(i,0,1),side(i,1,1),side(i,1,-1),ebony)
 for(let k of pair){
  const x=-6.721
  b.clad(skin.wood,x,2.018,k*1.578,5.141,1.317,.207,wood)
  for(let i=-1;i<=1;i++){
   b.clad(skin.lattice,x+i*1.576,3.05,k*1.616,1.314,1.213,.114,'#be9757')
   b.prism(x+i*1.578-.74,2.261,k*1.647,.175,2.456,.244,mahogany)
  }
  b.prism(x+2.511*k,1.729,0,.211,2.487,3.336,ebony)
  b.lantern(x-2.027,3.891,k*2.221,flame,1)
  beam(b,[10.16,2.831,.54*k],[14.438,4.571,.14*k],.083,wood,.067)
  beam(b,[.217,20.528,0],[-9.317,3.061,1.023*k],.036,hemp,.043)
  beam(b,[.146,20.118,0],[9.467,2.793,1.46*k],.034,hemp,.04)
  beam(b,[7.14,12.461,0],[14.236,4.481,.071*k],.034,hemp,.038)
 }
 b.prism(-6.721,1.684,.013,5.58,.531,3.894,wood)
 b.clad(skin.lintel,-6.721,4.302,0,5.614,.439,3.919,trim[j])
 b.roof(-6.721,4.676,0,6.621,4.833,1.677,iron,cedar,false,.577)
 b.pole(.14,0,1.631,19.414,.261,ebony,.142,10,skin.wood)
 b.pole(.14,0,20.928,.791,.172,gold,.089,8)
 b.pole(7.17,0,1.714,11.415,.117,mahogany,.088,8)
 b.pole(7.17,0,12.947,.417,.147,yellow,.07,8)
 beam(b,[10.16,2.523,0],[14.871,4.581,0],.143,ebony,.091,7)
}

function fan(b,j,small=false){
 const h=small?8.725:15.613,w=small?5.16:12.164,n=small?5:8
 const x=small?7.17:.14,y=small?3.57:4.571
 const pt=(u,v,t=0)=>{
  const r=(1-.314*v**3)*w
  const spread=r*(u-.656)+1.741*v-.396*v*v
  const rise=v*v*(u-.491)*3.337-.784*(1-u)*(1-v)**3
  const press=(small?.644:1)*(.197+.223*sin(v*n*PI)**2+1.046*sin(PI*u)*(.37+.63*sin(PI*v)))
  return [x+spread,y+h*v+rise,-press+t]
 }
 // Work in full sail coordinates, so the entire picture flexes with the
 // bamboo spars instead of restarting at every panel.
 for(let i=0;i<n;i++){
  for(let u=0;u<16;u++)for(let v=0;v<4;v++){
   let a=u/16,q=(u+1)/16,g=(i+.25*v)/n,e=g+.25/n
   b.quad(pt(a,g),pt(a,e),pt(q,e),pt(q,g),small?'#f1d6a0':paper,.872+.091*a+.051*(i%2),skin.sail+(small?0:24+j),[a,g,a,e,q,e,q,g])
  }
 }
 function patch(fn,a,c,col=trim[j],offset=-.031,n=26){
  for(let i=0;i<n;i++){
   let u=mix(a,c,i/n),v=mix(a,c,(i+1)/n)
   let p=fn(u),q=fn(v)
   b.quad(pt(u,p[0],offset),pt(u,p[1],offset),pt(v,q[1],offset),pt(v,q[0],offset),col)
  }
 }
 for(let d of [0,1]){
  let k=1-2*d
  patch(()=>[d,d+.032*k],0,1,trim[j])
  patch(()=>[d+.044*k,d+.051*k],0,1,tea)
  let side=Array.from({length:n+1},(_,i)=>pt(d,i/n))
  chain(b,side,ebony,.061,4)
  beam(b,pt(d,1),[x,y+h+.651,0],.041,hemp,.036)
 }
 for(let i=0;i<=n;i++){
  let nodes=Array.from({length:13},(_,z)=>pt(z/12,i/n,-.036))
  chain(b,nodes,i===0||i===n?ebony:wood,i===0||i===n?.086:.043,5)
  beam(b,nodes[0],pt(.026,i/n,-.041),.064,gold,.06,5)
 }
 if(small)return
 // The printed landscape is evaluated on the same cloth vertices. Only
 // seams and the two pennants are raised from the sail.
 for(let ty of [0,1])for(let i=0;i<24;i++){
  const tail=(u,v)=>[x-5.06*u,21.28-v*(.641-.38*u)-ty*.439+.422*sin(u*5.27+ty*.241),-1.719*u+.442*sin(u*7.186)]
  let a=i/24,q=(i+1)/24
  b.quad(tail(a,0),tail(a,1),tail(q,1),tail(q,0),ty?yellow:flame,.736+.341*sin(a*5.79),skin.cloth,[a,0,a,1,q,1,q,0])
 }
}

export function sailKit(make){
 for(let j=0;j<3;j++)make('fullCanvas'+j,b=>{
  prow(b,j)
  const point=b.v.length/3
  fan(b,j);fan(b,j,true)
  // Tag every spar, painted crest and binding, not just the linen.
  for(let i=point*3+2;i<b.tiles.length;i+=3)b.tiles[i]+=64
 })
}

export function paintedCanvas(m,clock){
 const raw=m.onBeforeCompile,stamp=m.customProgramCacheKey()
 m.onBeforeCompile=(sh,r)=>{
  raw.call(m,sh,r)
  sh.uniforms.fanTime=clock
  sh.vertexShader='varying float seascape;uniform float fanTime;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   seascape=0.;
   vec3 home=instanceMatrix[3].xyz;
   float rise=cos(dot(home.xz,vec2(.4,.17))+.76*fanTime);
   if(vTile.z>63.){
    vTile.z-=64.;
    if(vTile.z>30.){
     seascape=vTile.z-30.;
     vTile.z=7.;
    }
    float span=sin(fanTime*1.77-.379*position.x+.333*position.y);
    float pull=.663+.312*span+.065*cos(span*2.711+position.x);
    float era=1.-smoothstep(6.33,8.741,position.x);
    float mainSail=smoothstep(3.09,6.14,position.y)*era;
    transformed.z+=position.z*.297*pull-mainSail*.317*pull;
    transformed.z-=.0236*position.y*span;
    if(abs(vTile.z-9.)<.49){
     float u=vTile.x;
     transformed.z+=u*(sin(9.39*u-fanTime*5.39)*.723-.773);
     transformed.y+=u*cos(7.78*u-fanTime*4.841)*.344;
    }
   }
   float roll=.0133*rise,yaw=-.008*sin(fanTime+.087*home.z);
   transformed.y+=.134*rise+roll*position.z+yaw*position.x;
   transformed.z-=roll*position.y;
   transformed.x-=yaw*position.y;
  `)
  sh.fragmentShader='varying float seascape;\n'+sh.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   if(seascape>.01){
    float side=step(1.5,seascape)-step(2.5,seascape);
    vec2 art=vec2(mix(vTile.x,1.-vTile.x,side),vTile.y);
    vec3 body=diffuseColor.rgb;
    vec2 w=vec2(art.x,art.y*1.297);
    float u=art.x,v=art.y;
    vec2 tex=vec2(u,v*8.);
    float section=abs(fract(tex.y)-.5);
    float blot=texture2D(map,vec2(.19,.43)+art*2.41).r;
    float splinter=texture2D(map,vec2(u*7.413,v*4.738)).g;
    float grain=.728+.271*splinter+.154*blot;
    float fold=.0027*(blot-.32);
    vec2 pos=w-vec2(.67,.86);
    float disk=length(pos);
    float sun=1.-smoothstep(.086,.091,disk+fold);
    sun*=1.-.211*smoothstep(.707,.741,art.y+splinter*.021);
    vec3 dye=mix(body,vec3(.72,.103,.032)*grain,.98*sun);
    for(int j=0;j<5;j++){
     float i=float(j),dist=u-.31+.13*cos(i*2.981);
     float q=abs(dist)/(.093-.0063*i);
     float f=.816-.077*i+.028*sin(2.414*q)-.017*q+.086*dist;
     float pen=(1.-smoothstep(.002,.0063+.012*max(0.,1.-q),abs(v-f+fold)))*(1.-smoothstep(.55,1.,q));
     dye=mix(dye,vec3(.016,.036,.029),pen);
    }
    float a=u+.037*blot+.014*splinter;
    for(int j=0;j<3;j++){
     float i=float(j);
     float peak=.133+.053*i+.171*pow(abs(cos(4.917*a+.851*i+seascape*.621)),3.7)+.046*sin(19.39*a+.951*i)+.061*blot;
     float ridge=peak-v-.021*splinter;
     float fill=smoothstep(-.004,.003,ridge);
     vec3 green=mix(vec3(.027,.163,.133),vec3(.066,.327,.276),smoothstep(.12,.68,splinter));
     green=mix(green,vec3(.171,.254,.196),.7*side);
     float striation=pow(.5+.5*cos(242.*u+67.*v+blot*4.1),3.);
     float edge=1.-smoothstep(.002,.022,ridge);
     float strength=(.29+.149*i+.095*striation+.151*edge)*(1.-smoothstep(.055,.217,ridge));
     dye=mix(dye,mix(green,vec3(.147,.071,.034),.61*edge)*grain,strength*fill);
    }
    float hem=min(min(u,1.-u),min(v,1.-v));
    dye=mix(dye,vec3(.236,.097,.047),1.-smoothstep(.01,.017,hem));
    diffuseColor.rgb=dye*(1.-.149*smoothstep(.31,.508,section));
   }
  `)
 }
 m.customProgramCacheKey=()=>stamp+'-furl'
 return m
}
export function waterGate(o){
 const {pack,at,t,clock}=o
 const wake=foamUnderKeel(pack,clock)
 for(let i=0;i<3;i++){
  const {lead:s,side:k}=sails[i]
  const p=t.sample(s,[26.21,-26.873,27.81][i])
  const yaw=-p.heading+PI*.5+k*.613,w=[1.126,1.321,1.055][i]
  p.y=-2.17
  at('fullCanvas'+i,p,yaw,w,w,k*w)
  at(wake,{...p,y:-1.962},yaw,10.731*w,1,2.62*w)
 }
}
