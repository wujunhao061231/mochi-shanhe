import * as T from 'three'
import {canvas,texture,TAU,PI} from '../util.js'
import {rng,smooth,mod} from '../data.js'
// Ink the borders of a long piece of fabric. Inside the two metallic
// cords the road is quiet, with only the shadow of a damask lozenge.
function peony(){
 const c=canvas(640,1792),R=rng(19778)
 const bronze='#bf8e48',amber='#ffca68',cream='#fff2c0',umber='#582d24',jade='#378778',ink='#123e4a',red='#a4301b'
 function path(d,fill,line,w=3){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}
 }
 function round(x,y,r,colour){
  c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=colour;c.fill()
 }
 function at(x,y,f,scale=1,theta=0){
  c.save();c.translate(x,y);c.rotate(theta);c.scale(scale,scale);f();c.restore()
 }
 function leaves(){
  path('M1 2 Q-32 -47 -72 -33 Q-59 -79 -12 -76 Q-41 -107 -17 -133 Q-13 -96 0 -106 Q32 -139 8 -168 C55 -169 42 -73 21 -69 Q54 -82 57 -36 Q19 -46 1 2',jade,amber)
  path('M0 0 Q-9 -64 -45 -55 Q-4 -69 -2 -38 Q-8 -88 21 -106 Q-8 -62 0 0',cream)
 }
 function blossom(n){
  round(0,0,141,umber);round(0,0,136,amber);round(0,0,131,ink)
  for(let i=0;i<12;i++){
   let a=TAU*i/12
   at(0,0,()=>{
    path('M0 -15 C-3 -52 -48 -76 -19 -101 Q-5 -110 0 -124 Q30 -95 23 -77 Q18 -48 0 -15',i%2?red:jade,amber,4)
    path('M0 -62 Q-24 -87 -3 -104 Q1 -82 12 -77',cream)
    round(-26,-98,5,cream)
   },1,a)
  }
  round(0,0,64,umber);round(0,0,57,n?red:jade)
  for(let i=0;i<6;i++)at(0,0,()=>{
   path('M0 0 C-54 -28 4 -86 11 -30 L0 0',amber,cream)
  },1,TAU*i/6)
  round(0,0,25,ink);round(0,0,18,cream);round(0,0,11,amber)
 }
 c.fillStyle='#296366';c.fillRect(0,0,640,1792)
 for(let [x,w,k] of [[3,8,bronze],[26,23,umber],[28,7,amber],[45,6,cream],[59,13,red],[78,5,amber],[120,5,bronze],[158,7,amber]]){
  c.fillStyle=k
  for(let X of [x,640-x])c.fillRect(X-w*.5,0,w,1792)
 }
 for(let i=0;i<32;i++)for(let x of [99,541]){
  let y=i*56+28
  round(x,y,13,i%2?amber:cream);round(x,y,6,i%2?red:bronze)
 }
 for(let i=0;i<=4;i++){
  let y=i*448
  at(320,y,()=>{
   path('M0 205C-94 137 -170 147 -168 16 Q-83 196 86 83 Q68 123 0 145 Q32 143 63 135 Q56 161 0 205M-115 -43 Q-145 -55 -152 -138 Q-97 -107 -79 -143 Q-109 -136 -114 -157 Q-77 -196 -6 -188 Q19 -152 90 -166 Q41 -89 10 -127Z',jade,bronze,2)
   at(128,166,leaves,.528,-.306)
   at(-77,-136,leaves,.441,2.171)
   at(0,0,()=>blossom(i%2),i%2?.771:.944,PI*i/4)
  },1,i%2?PI:0)
  for(let k of [-1,1]){
   at(320+k*225,y,()=>{
    path('M0 0Q-58 9 -20 69 L-2 154L14 87C40 59 -3 54 7 31 Q44 18 0 0',ink,bronze,4)
    round(0,50,9,amber)
   },1,i%2?0:PI)
  }
 }
 for(let i=0;i<24033;i++){
  let x=R()*640,y=R()*1792
  c.fillStyle=i%3?'#ffe89922':'#37232434'
  c.fillRect(x,y,.72+R()*1.772,2+R()*10.17)
 }
 return texture(c.canvas,true)
}

export function peonyThread(shimmer){
 const cloth=peony(),tune=new T.Vector4()
 shimmer.uniforms.peony={value:cloth}
 shimmer.uniforms.sewing={value:tune}
 return {
  release(){cloth.dispose()},
  tick(r){
   if(!r)return
   const a=r.me
   const s=mod(a.s,r.map.L),side=a.x<0?-1:1
   tune.set(s,a.pullSilk||0,side,smooth(a.v,9,71))
  }
 }
}
export const threadArt=`
 if(d>9851.&&d<10522.){
   float run=smoothstep(9851.,9956.,d)*(1.-smoothstep(10391.,10522.,d));
   float above=abs(lat);
   float tail=lat*.14-1.14;
   float behind=clamp(sewing.x-d,-140.,220.);
   float bias=.026*sin(.166*d+tail)+.017*cos(.51*d+tail)+.027*shade;
   float selvedge=above+bias;
   float fly=d-sewing.x-87.-side*13.+4.116*sin(.773*lat+.06*d)+3.68*shade;
   float activeBand=1.-smoothstep(1.,8.,fly);
   float goldNeedle=1.-smoothstep(.6,7.62,abs(fly));
   float coin=smoothstep(4.861,5.326,selvedge)*(1.-smoothstep(9.965,10.4,selvedge));
   float u_robe=clamp((selvedge-5.062)/5.16,.001,.999);
   vec3 silk=texture2D(peony,vec2(u_robe,.03673*d)).rgb;
   vec3 sunweave=vec3(.827*silk.r+.741*silk.g+.043,.783*silk.g+.071*silk.r,.357*silk.b+.011);
   float burnt=(1.-smoothstep(.02,.281,silk.r-silk.b))*.91;
   silk=mix(silk,sunweave,(1.-step(0.,lat))*burnt);
   float crossStitch=.5+.5*cos(3.221*lat+1.744*d)*cos(3.221*lat-1.744*d);
   float damask=smoothstep(.761,.943,crossStitch)*(1.-smoothstep(.636,2.356,fwidth(d)));
   vec3 dusk=vec3(.214,.241,.212)*(.714+.214*fleck+.347*dry+.136*damask);
   dusk+=vec3(.031,.017,.006)*sin(side*.41+1.3*lat)+vec3(.092,.037,.018)*shade;
   float ridges=smoothstep(10.121,10.677,selvedge);
   float reed=side>.7?step(.94,cos(18.61*lat+.241*dry)):0.;
   vec3 edgeDye=lat>0.?vec3(.036,.316,.301):vec3(.451,.105,.056);
   silk=mix(silk,edgeDye,.223);
   silk=mix(silk,silk*(.561+.73*shade+.274*brushed+.15*reed),.901);
   vec3 facet=mix(dusk,edgeDye*(.416+.33*dry),ridges);
   facet=mix(facet,silk,.91*coin);
   float bind=sewing.y*step(.0,sewing.z*lat)*(1.-smoothstep(4.,53.,abs(behind+3.)));
   float warp=pow(.5+.5*cos(5.584*lat-d*.263+wetTime*8.2+.4*grain),8.);
   float breakLight=(1.-smoothstep(.03,.681,abs(abs(selvedge-7.616)-2.311)))*activeBand;
   facet+=vec3(.696,.327,.123)*breakLight*(.147+warp*(.238+bind*.413));
   facet+=vec3(.387,.208,.106)*coin*bind*(.422+warp*shade);
   facet+=vec3(.939,.527,.199)*goldNeedle*(coin+.214)*(.467+.783*fleck);
   diffuseColor.rgb=mix(diffuseColor.rgb,facet,run*(.716+.284*activeBand));
   wet*=1.-.374*run;
 }
`

