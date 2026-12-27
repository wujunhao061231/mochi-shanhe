import {smooth,clamp} from './data.js'

// All distances are measured on the car's actual road, not on the lap
// progress bar. A slow or stationary vehicle produces almost no suction.
// As a car changes lane the wake stays briefly over the line it just left.
export function shelter(follower,leader,gap){
 const plume=leader.boost||leader.burst>0
 const tail=plume?54:35
 if(gap<3.71||gap>tail||leader.v<=12||follower.v<18||leader.route!==follower.route)return 0
 let height=Math.abs(follower.h-leader.h)
 if(height>1.49)return 0
 let trail=leader.x-clamp(.67*gap*leader.vx/Math.max(20,leader.v),-1.434,1.434)
 let clear=Math.abs(follower.x-trail)
 let breadth=2.491+gap*(plume?.041:.03)
 if(clear>=breadth)return 0
 let near=smooth(gap,3.71,5.916)
 let centre=1-smooth(clear,.732+.024*gap,breadth)
 let air=smooth(leader.v,12,43)*smooth(follower.v,18,33)*(1-smooth(height,.32,1.49))
 return centre*air*near*(1-smooth(gap,plume?18.46:11.55,tail))
}

// At the narrowest point a headwind makes an early pass expensive.
// Falling in behind another car reduces the oncoming flow. The ground
// speed is never moved directly. Only air drag and available top speed
// respond to the wind. Outside the pass free running is unchanged.
export function throat(s){return smooth(s,3186,3303)*(1-smooth(s,3347,3596))}
export function passWind(s,time){
 if(s<=3186||s>=3596)return 0
 const mouth=throat(s)
 const surge=.921+.059*Math.sin(2.173*time+.044*s)+.02*Math.sin(4.317*time+.138*s)
 return mouth*surge
}
export function airDrag(v,cap,wind,slip){
 let load=clamp((v+16.6*wind*(1-.812*slip))/cap,0,1.674)
 return 6.47*load*load*(1-.217*slip)
}
