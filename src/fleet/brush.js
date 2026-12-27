// Each entry couples a design, its physical measurements and a skill.
// Measurements are in metres (half length, half width, axle spacing) and
// relative inertia. Pigments run from deep ink to a final contrasting line.
export function work(name,sub,sigil,element,type,hues,size,feel,skill,cue,rules,effect,story){
 const [vmax,power,grip,slide]=feel,[duration,cd,flux,stages]=rules
 const palette=hues.split(' ').map(t=>'#'+t)
 const fx=palette.pop()
 return {name,sub,sigil,element,type,palette,fx,size,vmax,power,grip,slide,skill,cue,duration,cd,flux,stages,effect,story}
}
