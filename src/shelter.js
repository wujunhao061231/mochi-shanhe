import {mod,smooth} from './data.js'

// Signed distance fields are defined in the same reference latitude as the
// game, including at a merge and across the seam of a second or third lap.
export function coverAt(t,s,route=0,x=0){
 if(!t.shelters)return 0
 const u=s>=0&&s<t.L?s:mod(s,t.L)
 let opacity=0
 for(let c of t.shelters){
  if((c.route||0)!==route)continue
  const d=u-c.s,a=Math.min(c.back+d,c.front-d)
  if(a<-11)continue
  const scope=(c.front+c.back)*.5
  const width=c.side?.12+.88*smooth(x*c.side,-1.433,7.31):1
  opacity=Math.max(opacity,width*(scope<14?.382*smooth(a,-3.5,.3):smooth(a,-8,10)))
 }
 return opacity
}
