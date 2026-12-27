import {smooth,clamp} from '../data.js'
// 在视野外缘沿消失点拉开几缕飞白。行程决定流速，停表、重发不会积累粒子。
// 仅在小喷与氮气时出现，窄屏也让出道路中央、下一弯和底部仪表。
export function rush(g,a,w,h){
 const jet=a.surge>0,mini=a.miniLeft>0
 if(!jet&&!mini)return
 const left=jet?a.surge:a.miniLeft
 const elapsed=(jet?a.surgeSpan:a.miniSpan)-left
 const intensity=smooth(a.v,30,94)*smooth(left,0,.19)*smooth(elapsed,0,.08)*(jet?1:.48)
 if(intensity<.01)return
 const full=jet?a.surgeTier===2:a.miniLevel===2
 const k=w*.5,cy=h*.34
 g.save()
 for(let side=-1;side<=1;side+=2){
  for(let i=0;i<19;i++){
   const j=i+(side>0?31:2)
   const t=(a.travel*(.022+.002*(j%6))+j*.618034)%1
   const u=.65+.64*t*t,dy=h*((j*.381966)%1*.65-.22)
   const alpha=intensity*smooth(t,0,.4)*(1-smooth(t,.76,1))
   if(alpha<.02)continue
   const len=(.09+.021*(j%4))*clamp((u-.64)*4.7)
   const x=k+side*k*u,y=cy+dy*u,tail=u-len,thin=.78+(j%5)*.31
   g.fillStyle=j%6?'#fffcee':full?'#b0371d':'#256763'
   g.globalAlpha=alpha*(j%6?.54:.19)
   g.beginPath();g.moveTo(k+side*k*tail,cy+dy*tail)
   g.lineTo(x,y-thin);g.lineTo(x+side*(j%4)*4,y)
   g.lineTo(x-side*7,y+thin*.43);g.closePath();g.fill()
  }
 }
 g.restore()
}
