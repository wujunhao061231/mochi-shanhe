import {clamp, mix, damp} from './data.js'
// Speed in m/s. Engine and instruments read the same shaft state.
// The final drive varies per body and gears overlap for downshifts.
const redline=[7970,8720,6990,8280,7580,8400,9120,7880,7210,9570,8810,8310,8020,9370,7260,8340,8510,7760,8150,7180,7650,9430,8090,7750,
 8430,7360,7510,7890,8750,7020,7240,8810,7930,9130,9390,6830,8960,8010,7390,7130,
 7610,7760,8650,9160,8220,7570,9400,8890,7320,8950,7080,8540,9090,9240,7920,6910,
 8980,6670,8390,8910,7780,8570,9310,7870,
 8810,7410,8960,7330,9200,8460,7980,7240,9230,7490,9510,8630,8210,6730,8140,8610,8010,9630,6860,8130,
 8630,6840,9260,9520,7510,8080,7790,6980,7140,9340,8410,7700]
const shiftPoints=[0, .252,.397,.543,.712,.886,1.085,1.586]
export function red(id){return redline[id]||7900}
export function gear(speed,vmax=256){
 if(speed<1)return 0
 let g=1
 while(g<7&&speed>vmax*shiftPoints[g])g++
 return g
}
export function drivetrain(a,car,manual,dt,input){
 // A reset or contact can return a reversing car to forward motion
 // before the next pedal update. Never index a forward ratio with R.
 if(!Number.isInteger(a.gear)||a.gear<1||a.gear>7)a.gear=1
 let g=a.gear
 const limit=red(a.id)
 let frac=a.v*3.6/car.vmax
 let target=g
 a.shift=Math.max(0,(a.shift||0)-dt)
 a.clutch=Math.max(0,(a.clutch||0)-dt)
 if(!a.clutch){
  if(manual){
   if(input.up&&!a.up&&g<7)target++
   if(input.down&&!a.down&&g>1&&frac<shiftPoints[g-1]*1.066)target--
  }else{
   if(frac>=shiftPoints[g]*.973&&g<7)target++
   if(frac<shiftPoints[g-1]*(a.brake?.916:.844)&&g>1)target--
  }
 }
 a.up=!!input.up;a.down=!!input.down
 if(g!==target){
  a.gear=target
  a.shift=target>g?.139:.103
  a.clutch=.28
 }
 const ideal=frac/shiftPoints[a.gear]
 const power=!!a.gas&&!a.brake,throttle=power||a.boost||a.burst>0
 const launch=clamp(1-frac/.132)
 let desired=clamp(ideal+.025*a.drift+(throttle?.314*launch:0),.126,1.045)
 if(a.air>.06&&throttle)desired=mix(desired,1.006,.525)
 const shudder=desired>.994?.019*Math.sin(a.travel*2.331):0
 let rev=damp((a.rpm||1080)/limit,desired+shudder,throttle?16:11,dt)
 a.rpm=rev*limit
 a.load=damp(a.load||0,(throttle?1:.059)*(a.shift>0?.14:a.air?.424:1),a.shift?42:12,dt)
 a.revLimit=ideal>1.015
 // Engine torque rises from launch, peaks in the middle of each gear
 // and trails away at the redline. The clutch briefly unloads on a shift.
 let torque=1.083-.842*(clamp(rev,0,1)-.686)**2
 if(a.v<8&&a.gear===1)torque+=.12
 if(a.shift>0)torque*=.24+.28*Math.cos(a.shift/.139*Math.PI*2)
 return torque
}
