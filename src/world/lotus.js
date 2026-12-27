import {TAU,PI} from '../util.js'
import {rng,clamp,mix} from '../data.js'
import {beam,relief,chain,jewel} from './toolkit.js'
const sin=Math.sin,cos=Math.cos
const stalk='#68793b',rose='#fff9ef',gold='#ffcd4f',deep='#1a5d59'
export function lotusModels(make,p,id){
 if(![0,1,4,10].includes(id))return
 for(let form of ['bud','bloom','pad','reeds'])make('pond_'+form,b=>{
  let R=rng(187621+form.charCodeAt(2))
  if(form==='reeds'){
   for(let j=0;j<17;j++){
    let x=R()*3.6-1.8,z=R()*2-1,h=1.4+R()*.916
    for(let l=0;l<4;l++){
     let a=R()*TAU,d=R()*.81+.18
     let u=cos(a),v=sin(a),sz=h*(l? .611+.287*R():1)
     let c=['#84863e','#b0a450','#626d2a','#697734'][l]
     let pt=(t,k)=>[x+u*d*t*t+v*k*.071*(1-t),-.33+sz*t,z+v*d*t*t-u*k*.071*(1-t)]
     for(let n=0;n<3;n++)b.quad(pt(n/3,-1),pt(n/3,1),pt((n+1)/3,1),pt((n+1)/3,-1),c,.617+n*.246)
     if(l===0&&j%4===0){
      let tip=pt(1,0)
      beam(b,pt(.54,0),tip,.026,c,.021,3)
      beam(b,tip,[tip[0]+u*.22,sz+.18,tip[2]+v*.29],.052,'#e6c688',.021,4)
     }
    }
   }
   return
  }
  const leaf=(x,z,h,r,a,k)=>{
   let frequency=5+k%3
   const point=(u,t)=>{
    const ang=a+mix(.071,TAU-.061,t)
    let radius=r*u*(1+.076*sin(ang*4)+.032*cos(ang*7+1.24*k))
    let y=h+(.075*sin(ang*frequency)+.129*cos(ang)+.143)*u*u+.017*sin(ang*8)*u
    return [x+radius*cos(ang),Math.max(.042,y),z+radius*sin(ang)]
   }
   const range=['#277055','#428159','#8caa6a','#5a884a']
   if(h>.21)beam(b,[x+.12,-.321,z],[x,h,z],.028,stalk,.022,4)
   const N=21
   for(let j=0;j<N;j++){
    let t=j/N,q=(j+1)/N
    let tone=.817+.09*R()+.119*cos(TAU*t)
    for(let w=0;w<2;w++){
     let u=w===0?0:.663,v=w===0?.663:1
     let edge=point(u,t)
     b.quad(edge,point(v,t),point(v,q),w?point(u,q):edge,range[k],tone+w*.152,-3,[t,u,t,v,q,v,q,u])
    }
    if(j%2)continue
    const vein=(u,d)=>{
     let p=point(u,t+d)
     p[1]+=.012
     return p
    }
    for(let u of [.06,.38]){
     let v=u<.1?.38:.826
     b.quad(vein(u,0),vein(v,0),vein(v,-.0027),vein(u,-.0035),'#bcd58c',1.031)
    }
   }
   if(k===1||k===2){
    const w=point(.314,.527)
    jewel(b,w[0],w[1]+.023,w[2],.071,.051,.059,'#c1dcc3',7,3)
   }
  }
  if(form==='pad'){
   for(let j=0;j<7;j++){
    let a=j*2.399,d=.13+j*.396
    leaf(d*cos(a),d*sin(a),.09+R()*(j===1?.471:.18),.58+R()*.618,a,j%4)
   }
   return
  }
  let bud=form==='bud',h=bud?1.72:1.296
  chain(b,[[.315,-.728,0],[.221,.068,.044],[.037,h*.613,.08],[0,h,0]],stalk,.037,7)
  leaf(-.182,.276,.33,.939,1.151,1)
  leaf(.757,.177,.559,.662,.641,2)
  for(let l=0;l<(bud?2:3);l++){
   let n=bud?7-l:10-l*2
   for(let j=0;j<n;j++){
    const a=(j+.593*l)*TAU/n+.281*R()
    const tip=.813+.281*R(),lean=R()-.42
    const line=(v,u)=>{
     let spread=Math.sin(PI*v)**.774
     let side=u*2-1,s=sin(a+.114*v*lean),c=cos(a+.114*v*lean)
     let d=bud?.218*sin(v*3.057)*(.986-.34*l):(.882-l*.283)*v*tip+.037*v*v
     let w=side*spread*(bud?.119:.264-.037*l)
     let h0=h+v*(bud?.851:(.128+l*.226)*tip)+(bud?0:.216*v*v)-.017*spread
     let edge=side*side*spread*(bud?.034:.154)
     d-=edge*.344
     return [d*c+w*s,h0+edge,d*s-w*c]
    }
    const levels=bud?8:6,wide=bud?4:5
    const shade=.918+.151*R()
    for(let y=0;y<levels;y++)for(let k=0;k<wide;k++){
     let a=y/levels,e=(y+1)/levels,c=k/wide,d=(k+1)/wide
     let f=shade*(.93+.092*(1-Math.abs(c-.5)))
     let col=bud&&l===0&&y===0?'#a09553':rose
     b.quad(line(a,c),line(a,d),line(e,d),line(e,c),col,f,-2,[c,a,d,a,d,e,c,e])
    }
   }
  }
  if(!bud){
   jewel(b,0,h+.161,0,.188,.09,.187,gold,12,5)
   for(let n=0;n<17;n++){
    let a=TAU*n/17,s=sin(a),c=cos(a)
    beam(b,[s*.112,h+.09,c*.112],[s*.218,h+.298,c*.218],.016,'#eba11e',.021,5)
    jewel(b,s*.218,h+.307,c*.218,.026,.043,.036,'#ffe086',4,3)
   }
   for(let n=0;n<6;n++)jewel(b,.147*sin(TAU*n/6),h+.237,.147*cos(TAU*n/6),.021,.024,.026,'#a77716',4,3)
  }
 })
}
export function swayLotus(mat,clock,bow){
 const prev=mat.onBeforeCompile
 mat.onBeforeCompile=(sh,r)=>{
  prev.call(mat,sh,r)
  sh.uniforms.lotusTime=clock
  sh.uniforms.pondWind=bow
  sh.vertexShader='uniform vec4 pondWind;uniform float lotusTime;\n'+sh.vertexShader.replace('vTile=tileCode;',`
   vTile=tileCode;
   vec3 q=(instanceMatrix*vec4(position,1.)).xyz;
   float gust=dot(q.xz,vec2(.58,.23))+lotusTime*2.14;
   float y=max(0.,position.y);
   vec2 diff=q.xz-pondWind.xy;
   float draft=(1.-smoothstep(4.32,26.,length(diff)))*pondWind.z;
   vec2 pressure=diff/max(1.,length(diff));
   transformed.xz+=pressure*y*y*.073*draft;
   transformed.y+=draft*(.094*sin(lotusTime*9.12+length(diff)*.761)-.036*y*y);
   if(tileCode.z== -2.){
    float bloom=smoothstep(.021,.761,draft);
    transformed.xz+=position.xz*bloom*(.12+.189*tileCode.y);
    transformed.y-=bloom*.071*tileCode.y*tileCode.y;
   }
   transformed.x+=.062*y*sin(gust)*(.71+y*.18);
   transformed.z+=.041*y*cos(gust*.743);
   transformed.y+=.027*sin(1.37*gust+position.x*1.83);
  `)
  sh.fragmentShader=sh.fragmentShader.replace('float slot=floor(vTile.z+.5);',`
   if(vTile.z== -2.){
    float u=vTile.x,v=vTile.y;
    float vein=pow(.5+.5*cos((u-.5)*(v+.97)*31.416),7.);
    float ramp=smoothstep(.146,1.,v+.036*sin(u*17.43)+.039*vein);
    vec3 colour=mix(vec3(1.17,.904,.772),mix(vec3(1.056,.368,.402),vec3(.791,.029,.183),ramp),ramp);
    diffuseColor.rgb=colour*(.934+.17*vein+.076*cos(u*6.283));
    diffuseColor.rgb+=vec3(.041,.092,.093)*(1.-smoothstep(.117,.5,abs(u-.5)));
   }else if(vTile.z== -3.){
    float fibre=smoothstep(.934,.997,cos(132.*vTile.x+sin(vTile.y*6.28)));
    float growth=cos(62.83*vTile.x+vTile.y*.903);
    diffuseColor.rgb*=.91+.099*growth+.17*pow(.5+.5*growth,8.);
    diffuseColor.rgb*=1.+.149*fibre+.136*vTile.y;
   }
   float slot=floor(vTile.z+.5);
  `)
 }
 mat.customProgramCacheKey=()=>'windAndLotus2'
 return mat
}
export function pond(at,t,terrain,clear,start,last,x,lane=0,density=.85){
 let R=rng(Math.floor(start*3548)+Math.abs(x*12)),k=Math.sign(x)
 for(let s=start;s<last;s+=(1.9+R()*4.34)/density){
  if(R()<.241)continue
  let p=t.sample(s,x+k*(.72+R()*2.7),0,{},lane)
  if(terrain.at(p.x,p.z)>-2.04||!clear.rim(p,3.196))continue
  p.y=-2
  let scale=(.846+R()*.463)*(t.id===4?.787:1)
  let upright=R()<.14
  at(upright?'pond_reeds':'pond_pad',p,R()*TAU,scale)
  if(upright||R()<.298)continue
  for(let n=0;n<1+(R()<.36?1:0);n++){
   let q={x:p.x+(R()-.5)*2.26,y:-2,z:p.z+(R()-.5)*2.31}
   at(n===1||R()<.257?'pond_bud':'pond_bloom',q,TAU*R(),(.83+.487*R())*scale*(t.id===4?.783:1))
  }
 }
}
