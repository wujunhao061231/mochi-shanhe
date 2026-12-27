import {TAU} from '../util.js'
import {mix,rng} from '../data.js'
import {local} from '../portals.js'
import {chain} from './toolkit.js'

// Two shoulders meet under a single sheet of horizontally split granite.
// The profiles turn up at their ends like the overlapping petals of a lotus.
export function graniteLintel(make){
 make('huangshiBeam',b=>{
  const R=rng(29141)
  function flake(start,end,base,tilt,rise,d,dz,radius,tip=0){
   let n=34,m=27,prev=[]
   let grain=Array.from({length:m},(_,i)=>.913+R()*.146+(i%7===0?.12:.01))
   const sign=v=>Math.sign(v)*Math.abs(v)**.48
   let guide=(u)=>{
    let x=mix(start,end,u),s=2*u-1
    let arch=tip*Math.max(0,s)**2
    let profile=base+tilt*s+1.172*Math.sin(2.5*s)+arch+.54*Math.sin(x*.34)
    let z=d+.565*Math.cos(x*.19)+.53*Math.sin(x*.333)+dz*s
    return [x,profile,z]
   }
   for(let i=0;i<=n;i++){
    let u=i/n,c=guide(u),v=2*u-1
    let taper=1-.41*v**6+.081*Math.sin(u*13)+.052*Math.sin(u*17.162)
    let rad=taper*(.934+R()*.118)
    const row=[]
    for(let j=0;j<m;j++){
     let a=TAU*j/m
     let sy=sign(Math.sin(a)),sz=sign(Math.cos(a))
     let chip=grain[j]*(.872+R()*.189)*rad
     row.push([c[0]+.591*sy+.117*sz+.56*(R()-.5),c[1]+rise*sy*chip,c[2]+radius*sz*chip+.296*sy])
    }
    for(let j=0;j<m;j++){
     let k=(j+1)%m
     let warm=.087+.937*R()+Math.sin(.76*i+.011*j)*.23
     let col=warm<.14?'#6a514e':warm<.656?'#977064':'#be9875'
     let shade=(.855+.172*Math.sin(TAU*j/m))*(.824+R()*.341)
     if(i>0)b.quad(prev[j],prev[k],row[k],row[j],col,shade)
     if(!i||i===n)b.quad(row[j],row[k],c,c,'#82614f',.863)
    }
    prev=row
   }
  }
  flake(-37,29,17.922,.24,3.298,.14,-1.861,7.149,1.477)
  flake(27,-33,21.283,.551,2.465,.014,2.084,6.352,4.251)
  flake(-39,-2,22.228,-1.874,2.963,2.897,-2.51,5.061)
  flake(39,5,20.519,-2.804,3.876,-.898,1.383,5.113)
  flake(-16,-38,14.67,-1.324,3.36,6.18,1.582,4.961,3.762)
  flake(16,35,13.97,-1.324,3.19,1.473,2.471,6.926,3.325)
 })
 make('rockRoots',b=>{
  let R=rng(33271)
  for(let j=0;j<47;j++){
   let x=(R()-.5)*7.08,y=.238+R()*.226,z=.596*(R()-.5)
   let n=3+Math.round(R()*5),path=[[x,y,-2.347,.087],[x-.26,y,z,.091]]
   const length=.145+R()**3*.512,sway=(R()-.5)*.32
   for(let i=0;i<n;i++){
    x+=sway+(R()-.5)*.27;y-=length;z+=.146*R()
    path.push([x,y,z,.065*(1-(i+.87)/n)])
    if(i>1&&R()>.28){
     const k=i%2?1:-1
     let v=.19+R()*.27
     b.quad([x,y,z],[x+.19*k,y-.19,z+.151],[x+v*k,y-.113,z+.216],[x+.32*k,y+.13,z+.091],R()<.36?'#873b1e':'#6c682c')
    }
   }
   chain(b,path,j%5?'#3f392a':'#61441f',.04,3)
  }
 })
}

export function lotusCrest(o){
 let {t,at,terrain}=o
 const p=t.sample(4428),yaw=-p.heading
 const L=(x,h,z)=>local(p,x,h,z)
 at('huangshiBeam',p,yaw)
 t.shelters.push({s:4428,route:0,back:8.1,front:7.41,h:13.2})
 // Close up the laminated shoulders, higher on the landward side.
 for(let [x,h,z,w,deep,type] of [
  [-27,37,0,15,16,0],[-21.7,18,6,10.85,12,2],[-24,24,-11,13,15,3],
  [27,28,0,15,15,2],[23,18,6,11.4,12,3],[27,21,-12,15.6,13,0],
  [-42,46,4,17,15,3],[42,43,-3,18,19,3],
  [-44,54,-9,18.47,19,1],[51,62,-16,22,23,1],[-32,39,17,12,13,1],
  [-28,33,-28,11,14,1],[26,23,-26,11,14,0],[29,32,17,9,11,1],
  [38,41,24,12.4,17,0]
 ]){
  let q=L(x,0,z)
  let bottom=Math.min(terrain.at(q.x,q.z)-25,p.y-28)
  at('huangshi'+type,{...q,y:bottom},yaw-.17*Math.sign(x),w,p.y+h-bottom,deep)
 }
 at('tree_venerable0',L(-7,23.453,.53),yaw+.326,1.237,1.088,1.28)
 at('tree_venerable1',L(21,18.338,6.42),yaw-.97,-1.478,1.437,1.237)
 at('tree_venerable1',L(-20,16.046,8.26),yaw+1.09,1.147,1.26,1.165)
 at('tree_redMaple',L(26,13.181,-21),yaw,1.66)
 for(let [x,y,z,size] of [[-19,17.16,11.2,1.387],[-9,17.78,8.02,1.673],[2,20.35,6.88,1.369],[18,17.32,7.756,1.107]]){
  at('rockRoots',L(x,y,z),yaw+.031,size,size*1.328,size)
 }
}
