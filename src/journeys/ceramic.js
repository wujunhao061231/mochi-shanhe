// Shared slip, pigment, celadon glaze. Keep the ridges of a thrown vessel
// round even when there is only room for two bands of underglaze ornament.
import {workshop,tooth} from '../world/stonecut.js'
import {lotusOnClay} from './blueWash.js'
import {PI,TAU,texture} from '../util.js'
import {skin} from '../craft.js'
import {beam} from '../world/toolkit.js'
const {cos,sin}=Math
export const body='#c2d4d8',blue='#244c7e',ink='#192439',ebony='#3a2930',lacquer='#8a3825',gold='#e2a758',silt='#865741',ash='#68728b',lamp='#ffc06a'
export const pattern=18,warm=19,roofClay=20,heating=21,ember=22
const white='#fbf8d9'
let band
export function design(){
 if(band)return band
 const z=workshop(21105,1024,256)
 const {g,r,dot,strip,path,line}=z
 strip(0,0,1024,256,[[0,'#93b0c7'],[.087,'#def0ed'],[.65,'#f5f8f3'],[.94,'#bfddd9'],[1,'#98b5be']])
 const indigo='#1a468c',lagoon='#2b699f',dark='#163972',fibre='#95c2cd',pale='#dfeeea'
 for(let pad of [0,1]){
  g.save()
  if(pad){g.translate(0,256);g.scale(1,-1)}
  line(0,9,1024,9,indigo,6);line(0,18,1024,18,lagoon,2.4);line(0,26,1024,26,ink,1.4)
  for(let i=0;i<32;i++){
   g.save();g.translate(i*32,32)
   path('M-1 1H27V13H8V8H17M0 0V18H32',lagoon,2.7)
   g.restore()
  }
  g.restore()
 }
 for(let i=0;i<4;i++){
  g.save();g.translate(i*256+128,128)
  for(let d of [-1,1]){
   g.save();g.scale(d,d)
   path('M-143 -1C-80 8 -91 -87 -9 -68C14 -63 21 -35 36 -35C111 -36 79 39 133 0',indigo,4)
   path('M-122 5Q-72 -65 -79 -3Q-99 -11 -111 15Q-88 -10 -65 13Q-88 31 -113 18Q-126 14 -122 5',lagoon)
   path('M-78 -12Q-84 -55 -39 -61Q-66 -51 -68 -17Q-50 -49 -31 -33Q-54 -14 -78 -12',indigo)
   path('M-76 -21L-53 -43M-76 -20L-53 -30M-79 -21L-73 -43',fibre,2.5)
   path('M68 -22Q47 -56 65 -67Q78 -58 82 -41Q87 -81 112 -60Q93 -41 91 -24Q120 -57 123 -28Q99 -26 83 -6Q82 -16 68 -22',indigo)
   path('M83 -14L98 -52M65 -55L82 -14L115 -35',fibre,2)
   for(let j=0;j<8;j++)dot(-54+85*r(),-51-r()*20,r()*4+.7,r()*4+.7,indigo)
   g.restore()
  }
  lotusOnClay(z,0,0,127,i%2?indigo:dark,pale,lagoon,i%2?8:7,1)
  for(let j=0;j<620;j++)dot((r()-.5)*253,(r()-.5)*226,r()*1.8,r()*1.4,j%2?white+'75':blue+'4f')
  g.restore()
 }
 tooth(z,12)
 return band=texture(g.canvas,true,4)
}
const colours=new WeakMap()
export function paintedRings(clock){
 if(!colours.has(clock))colours.set(clock,{value:new Float32Array(4)})
 return colours.get(clock)
}
export function kilnPigment(m,clock){
 const apply=m.onBeforeCompile
 m.onBeforeCompile=(sh,renderer)=>{
  apply.call(m,sh,renderer)
  sh.uniforms.cobaltInk={value:design()};sh.uniforms.potteryTime=clock;sh.uniforms.petalLight=paintedRings(clock)
  sh.vertexShader='varying vec3 kilnLocal;uniform float potteryTime;\n'+sh.vertexShader.replace('vTile=tileCode;', `
   vTile=tileCode;kilnLocal=position;
   #ifdef USE_INSTANCING
    if(abs(tileCode.z-29.)<.5){
     float u=tileCode.x,v=tileCode.y;
     float freeEdge=smoothstep(0.,1.,v);
     float beat=potteryTime*3.215+dot(instanceMatrix[3].xz,vec2(.106,.074));
     float sway=sin(u*8.361-1.47*beat+v*3.046)+.32*sin(u*16.4+.813*beat);
     transformed.z+=freeEdge*(.277*sway+.22*sin(beat-.611));
     transformed.y+=freeEdge*(.103*sin(12.11*u+1.317*beat)+.104*sway);
    }
   #endif
  `)
  sh.fragmentShader='varying vec3 kilnLocal;uniform sampler2D cobaltInk;uniform float potteryTime;uniform vec4 petalLight;\n'+sh.fragmentShader.replace('if(slot>.5){',`
    if(slot==32.){
      // 斜向的赭石和白色瓷土矿脉。近处皴笔短，远处墨色混为青灰。
      vec3 p=siteXYZ;
      vec3 N=normalize(cross(dFdx(p),dFdy(p)));
      vec2 q=vec2(p.x+.78*p.z,p.y-.39*p.x+.34*p.z);
      vec2 z=vec2(p.z-.544*p.x,p.y-.37*p.z-.11*p.x);
      vec3 wash=texture2D(map,q*vec2(.059,.042)).rgb;
      vec3 pen=texture2D(map,z*vec2(.381,.104)+wash.r*.243).rgb;
      vec3 tip=texture2D(map,q*vec2(1.041,.417)+pen.gb*.24).rgb;
      float drag=.37*tip.r+.434*pen.r+.21*wash.g;
      float lightShade=.53+.41*dot(N,normalize(vec3(.626,.754,-.48)));
      float line=cos(q.y*1.49+.216*q.x+wash.g*4.479+tip.x*.38);
      float flow=cos(z.y*3.218+wash.r*3.527+pen.r*2.191);
      float chalk=smoothstep(.613,.967,.226*line+.183*flow+drag*.654+.144*lightShade+.128*wash.r);
      float water=1.-smoothstep(.298,.488,.438*pen.g+.268*tip.g+.314*wash.b+.06*line);
      float stripe=.33*chalk+.263*lightShade+.41*drag;
      vec3 c=mix(vec3(.028,.049,.079),vec3(.246,.291,.318),smoothstep(.203,.746,stripe));
      c=mix(c,vec3(.519,.515,.439),chalk*(.287+.78*drag));
      c=mix(c,vec3(.026,.052,.072),water*.53);
      float ledge=smoothstep(.452,.893,N.y*.72+.386*pen.g+.173*tip.r);
      c=mix(c,mix(vec3(.04,.114,.127),vec3(.24,.249,.144),drag),ledge*.761);
      diffuseColor.rgb=c*(.647+.396*lightShade+.255*tip.g)+.137*diffuseColor.rgb;
    }else if(slot==31.){
      // 窑眼内部两层热流。火舌随上升气流收窄，中心露白，外沿炭红。
      float t=potteryTime+dot(siteXYZ.xz,vec2(.011,.019));
      vec2 u=vTile.xy;
      float v=sin(13.*u.y-4.4*t+u.x*3.36);
      float a=sin(8.*u.y-2.18*t+3.4*u.x);
      float x=u.x-.5+u.y*(.052*v+.076*a);
      float s=sin(24.32*x+t+5.*u.y+v*.86);
      float f=1.098-u.y*(1.081+.18*s+.13*a)-.819*abs(x)+tones.r*.22;
      float shade=smoothstep(.085,.892,f);
      vec3 ember=mix(vec3(.818,.041,.006),vec3(1.82,.528,.039),smoothstep(.17,.69,f));
      diffuseColor.rgb=mix(ember,vec3(2.1,1.39,.554),smoothstep(.706,.867,f))*(.704+.31*shade);
    }else if(slot==30.){
      vec2 ripple=vec2(siteXYZ.z,siteXYZ.x);
      float n=sin(ripple.x*.8+ripple.y*.49+potteryTime*1.424)+.47*sin(ripple.x*1.537-ripple.y+potteryTime*2.22);
      float ray=sin(6.179*ripple.y+potteryTime+2.64*n);
      float flash=smoothstep(1.165,1.43,n)*smoothstep(.07,.874,ray);
      diffuseColor.rgb=diffuseColor.rgb*(.962+.181*n+.12*ray)+.022+vec3(.187,.222,.191)*flash;
    }else if(slot==29.){
      float v=vTile.y;
      vec2 linen=vec2(vTile.x*2.,.773+v*.236);
      vec3 border=textureGrad(cobaltInk,linen,edgeU*8.315,edgeV).rgb;
      vec3 textile=diffuseColor.rgb*(.82+.341*tones.g);
      float dotted=smoothstep(.48,.64,v)*(1.-smoothstep(.927,.95,v));
      diffuseColor.rgb=mix(textile*(.85+.11*sin(47.2*vTile.x+.6*tones.r)),.061+border*.875,dotted);
      if(v>.932)diffuseColor.rgb=mix(vec3(.938,.439,.091),vec3(.034,.096,.228),smoothstep(.955,.984,v));
    }else if(slot==28.){
      // 匣钵反复入窑留下赭褐色的火皮。分开处理燎斑、轮痕和唇缘。
      float salt=tones.g*.47+tones.r*.29+.21*sin(1.2*siteXYZ.y-1.732*siteXYZ.z+.42*siteXYZ.x);
      float scorch=smoothstep(.31,.624,salt);
      float grooves=sin(kilnLocal.y*94.2+tones.b*3.75+kilnLocal.z*.37);
      float mask=1.-smoothstep(.84,4.73,fwidth(kilnLocal.y)*91.);
      diffuseColor.rgb*=mix(vec3(.733,.662,.698),vec3(1.287,1.192,1.067),scorch)*(.781+.412*tones.g+.055*mask*grooves);
      diffuseColor.rgb+=vec3(.083,.042,.017)*smoothstep(.642,.789,salt);
    }else if(slot==26.){
      vec2 tile=vTile.xy*vec2(1.64,3.927);
      tile+=.077*vec2(tones.x-.55,tones.z-.55);
      tile.x+=mod(floor(tile.y),2.)*.5;
      vec2 local=fract(tile),side=min(local,1.-local);
      vec2 smoothing=min(.48*vec2(1.),fwidth(tile));
      float joint=min(smoothstep(.018,.068+smoothing.x,side.x),smoothstep(.018,.113+smoothing.y,side.y));
      float weight=fract(sin(dot(floor(tile),vec2(117.35,14.374)))*461.414);
      float flicker=.5+.3*sin(siteXYZ.x*1.324+potteryTime*2.361)+.2*cos(siteXYZ.z*1.108+potteryTime*3.67);
      diffuseColor.rgb*=.87+.457*weight+.294*(tones.g-.33);
      diffuseColor.rgb+=vec3(.118,.021,.012)*flicker;
      float mortar=1.-smoothstep(.147,.933,max(smoothing.x,smoothing.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.035,.025),.756*(1.-joint)*mortar);
      diffuseColor.rgb+=vec3(.061,.032,.006)*mortar*(1.-smoothstep(.094,.18,local.y))*joint;
    }else if(slot==27.){
      diffuseColor.rgb+=vec3(1.115,.214,.056)*(.822+.177*cos(siteXYZ.x*.17+potteryTime*3.411));
    }else if(slot==18.||(slot>22.5&&slot<25.5)){
      vec3 enamel=textureGrad(cobaltInk,fract(vTile.xy),edgeU*4.113,edgeV*4.113).rgb;
      float paint=slot==23.?petalLight.x:slot==24.?petalLight.y:slot==25.?petalLight.z:1.;
      if(slot>22.5){
       float gleam=sin(potteryTime*1.643+siteXYZ.x*.364+siteXYZ.z*.362+siteXYZ.y*.318);
       vec3 applied=mix(enamel,vec3(1.201,.867,.391)*(.12+enamel.g),petalLight.w*.657);
       enamel=mix(vec3(.84,.923,.983)+.124*enamel,applied,paint);
       diffuseColor.rgb+=vec3(.246,.343,.573)*(.573+.109*gleam)*paint+vec3(.243,.13,.036)*petalLight.w;
      }
      diffuseColor.rgb*=enamel*1.176+vec3(.021,.057,.088);
      vec3 view=normalize(cameraPosition-siteXYZ);
      vec3 face=normalize(cross(dFdx(siteXYZ),dFdy(siteXYZ)));
      float highlight=pow(abs(dot(normalize(view+vec3(.37,.83,.42)),face)),19.);
      diffuseColor.rgb+=vec3(.139,.188,.216)*(highlight+.53*pow(1.-min(1.,abs(dot(face,view))),2.));
    }else if(slot==19.||slot==21.||slot==22.){
      float flicker=.5+.5*sin(potteryTime*3.19+siteXYZ.y*.53+sin(siteXYZ.x*.31+potteryTime*8.03));
      float throb=.5+.5*cos(siteXYZ.z*.52+potteryTime*5.42);
      if(slot==19.){
       float ribs=.84+.16*smoothstep(.04,.19,abs(fract(vTile.x*12.)-.5));
       diffuseColor.rgb=diffuseColor.rgb*vec3(1.231,1.,.427)*ribs+vec3(.713,.15,.019)*(.761+.13*flicker+.187*tones.g);
      }
      if(slot==21.){
       diffuseColor.rgb*=vec3(1.18,.761,.39)*(.568+tones.r+.36*throb);
       diffuseColor.rgb+=vec3(1.33,.22,.046)*(.376+.416*flicker);
      }
      if(slot==22.)diffuseColor.rgb*=1.181+.281*throb;
    }else if(slot==20.){
      float run=vTile.x*11.;
      float weight=1.-smoothstep(.035,.282,min(fract(run),1.-fract(run)));
      float edge=smoothstep(.79,.999,fract(vTile.y*9.+.11*cos(run*6.283)));
      diffuseColor.rgb*=.873+.147*tones.g+.52*weight-.24*edge;
      diffuseColor.rgb+=vec3(.004,.017,.049)*weight;
    }else if(slot>.5){`)
  sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>',`
    if(slot<17.){
      vec3 lp=kilnLocal;
      vec3 pigment=texture2D(map,.143*vec2(siteXYZ.x+siteXYZ.z*.541,siteXYZ.y*1.27+siteXYZ.z*.234)).rgb;
      float wear=1.-smoothstep(0.,2.74,lp.y+pigment.r);
      float pool=length(vec3(abs(lp.x)-5.677,(lp.y-3.487)*.898,lp.z-5.281));
      float gold=exp(-.361*pool*pool);
      float soot=exp(-.281*abs(lp.y-4.296));
      diffuseColor.rgb*=mix(vec3(.657,.712,.867),vec3(.972,.983,1.),.61+.47*pigment.b-.64*wear-.131*soot);
      diffuseColor.rgb+=vec3(.39,.092,.011)*gold;
      if(slot==6.){
       float marks=.486*texture2D(map,vec2(lp.z+lp.x,lp.y*.337)*.117).g+.394*pigment.r;
       diffuseColor.rgb*=.691+.627*marks;
       diffuseColor.rgb+=vec3(.027,.081,.114)*wear;
      }
    }
    #include <alphamap_fragment>
   `)
 }
 m.customProgramCacheKey=()=>'firedBlue'
 return m
}
// Each row describes the foot of a ring. A single wrap follows the vessel,
// avoiding a stretched flower at each seam. The last ring can close a bowl.
export function throwPot(b,x,y,z,rad,height,profile,steps=12,repeat=1){
 for(let j=1;j<profile.length;j++){
  let [r0,h0,c=body,slot=0,lo=.005]=profile[j-1]
  let [r1,h1,,,,hi=.995]=profile[j]
  const ring=(r,h,u)=>[x+sin(u*TAU)*r*rad,y+h*height,z+cos(u*TAU)*r*rad]
  for(let i=0;i<steps;i++){
   const u=i/steps,v=(i+1)/steps
   let fade=.873+.218*cos(u*TAU+.97)+.069*Math.sign(r0-r1)
   b.quad(ring(r0,h0,u),ring(r0,h0,v),ring(r1,h1,v),ring(r1,h1,u),c,fade,slot,[u*repeat,lo,v*repeat,lo,v*repeat,hi,u*repeat,hi])
  }
 }
}
const rim='#899db6'
const vases=[
 [[.52,0,blue],[.53,.076,body],[.435,.132,body,pattern],[.831,.55,body,pattern],[.993,.669],[1,.731,blue],[.958,.764,body,pattern],[.574,.857],[.236,.881,body],[.219,.928,blue],[.321,.963],[.318,1],[.246,1,ink],[.183,.904,ink],[0,.904]],
 [[.432,0,blue],[.425,.038,body],[.439,.073,body,pattern],[.864,.274],[1,.483,blue],[1,.527,body,pattern],[.83,.737],[.339,.832,blue],[.325,.912],[.421,.978,body],[.422,1],[.337,1,ink],[.314,.825,ink],[0,.826]],
 [[.527,0,blue],[.575,.093,body,pattern],[.8,.18],[.972,.363,body,pattern],[1,.583],[.831,.803,blue],[.614,.874,body],[.751,.908,blue],[.726,.947,body],[.256,.981,blue],[.174,1],[0,1]]
]
export function vase(b,x,y,z,r,h,style=0,n=12){throwPot(b,x,y,z,r,h,vases[style],n)}
export function bowl(b,x,y,z,r,h,style=0,n=9){
 const c=style===1?'#9bc1bb':style===2?'#c89571':body
 throwPot(b,x,y,z,r,h,[[.349,0,rim],[.4,.166,c],[.71,.357,c,style?0:pattern],[1,1,c],[.939,1,rim],[.787,.607,c],[0,.239]],n)
}
export function lampion(b,x,y,z,k=1){
 let brass='#c37c36'
 throwPot(b,x,y,z,k*.42,k,[[.47,-.543,ebony],[.56,-.444,brass],[.61,-.39,'#e66826',warm],[.91,-.293,'#ff9c38',warm],[1,-.111,lamp,warm],[1,.158,'#ff9439',warm],[.87,.324,'#ed7623',warm],[.584,.427,ebony],[.503,.493,brass],[0,.519]],12)
 b.pole(x,z,y-.876*k,.341*k,.04*k,'#e67230',.028*k,4)
 b.pole(x,z,y-.666*k,.079*k,.066*k,gold,.066*k,6)
}
export function ties(b,x,y,z,d,w,k=1){
 for(let c of [-1,1])beam(b,[x+c*w*.418,y+.826*k,z],[x+c*w*.47,y+.166*k,z+c*d],.058*k,ebony,.052*k,5,skin.wood)
}
