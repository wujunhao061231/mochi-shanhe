import {mod,smooth,mix,clamp} from './data.js'

// Left edge of Tingquan. The two falls have separate catchments and
// a dry opening; the sign of x stays that of the car on this branch.
export const curtains=[[3398,3450,1],[3482,3559,2]]
export function hazeAt(s,x){
 if(s<=3386||s>=3574||x>.314)return 0
 const second=s>=3465
 const [a,b]=curtains[second?1:0]
 let spray=smooth(s,a-10,a+6)*(1-smooth(s,b-4,b+10))
 const edge=.327*Math.sin(s*.129+1.43)+.143*Math.cos(s*.33)
 return spray*smooth(-x+edge,.173,2.027)
}
export function screened(r,a){
 return !!(r.map?.id===0&&a?.route===3&&!a.air&&!a.out&&!a.scatter&&hazeAt(mod(a.s,r.map.L),a.x)>.58)
}
export function mistLevel(t,a){
 return t.id===0&&a.route===3&&!a.air?hazeAt(mod(a.s,t.L),a.x):0
}
// No cover while jumping. Spray spoils a lock, not a hit; committed
// blades, lines, traps and return strokes remain in the shared corridor.
export function chooseShade(a,r,u,s,x){
 if(u.blocked||a.air||s<3340||s>3560||u.skill<.32)return x
 const k=clamp((u.skill-.153)*1.446)
 let hunted=!!(a.omen||a.reading||a.calls?.some(c=>c&&r.t<c.until))
 if(!hunted)for(let i of r.actors)if(i!==a&&i.route===3&&i.lockSlot===a.slot){hunted=true;break}
 if(!hunted)return x
 const aim=hazeAt(s+Math.min(44,a.v*.453),-2)
 return mix(x,-2.142,aim*(.293+.616*k))
}

