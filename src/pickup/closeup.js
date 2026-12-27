import {smooth} from '../data.js'

// Retain the painted contact mark until the bumper really passes the row.
// The three-dimensional part folds back to the road before it fills the
// windscreen. Use physical distance to the lens so this also covers a
// banked shortcut, a camera change and the approach from the opposite side.
export function approachScale(place,eye,large){
 if(!eye)return 1
 let x=place.x-eye.x,z=place.z-eye.z
 let d=x*x+z*z,max=large?14.5:9.5
 if(d>=max*max)return 1
 return smooth(Math.sqrt(d),large?2.668:1.771,max)
}

// Keep a launch intact for the seat, mirror, the sun map and any car
// riding the incline. In a chase view a missed ramp is occasionally
// taller than the line between the lens and the rear bumper. Only fade
// the strip inside that sight cone, at the back of the vehicle.
export function rampOcclusion(lens,...materials){
 for(let m of materials){
  let draw=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.transparent=true;m.forceSinglePass=true
  m.onBeforeCompile=(sh,renderer)=>{
   draw.call(m,sh,renderer)
   sh.uniforms.launchLens=lens
   sh.fragmentShader='uniform vec4 launchLens;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
    vec2 guide=launchLens.zw/max(.0001,length(launchLens.zw));
    vec2 localPt=siteXYZ.xz-launchLens.xy;
    float fwd=dot(localPt,guide);
    float wing=abs(dot(localPt,vec2(guide.y,-guide.x)));
    float crossFade=smoothstep(-16.,-11.,fwd)*(1.-smoothstep(-1.07,1.16,fwd));
    float taper=1.-.61*smoothstep(1.42,7.87,-fwd);
    crossFade*=1.-smoothstep(.698*taper,1.782*taper,wing);
    float cover=clamp(length(launchLens.zw),.0,1.)*crossFade;
    if(cover>.997)discard;
    diffuseColor.a*=1.-cover;
    #include <opaque_fragment>
   `)
  }
  m.customProgramCacheKey=()=>key+'-launch-clearance'
 }
 return (p,me,enabled)=>{
  let h=enabled?1-smooth(me.h,.082,1.496):0
  lens.value.set(p.x,p.z,p.sin*h,-p.right*h)
 }
}
