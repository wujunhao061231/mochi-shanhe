// Match a painted wheel to the existing body. The three fit values are
// front and rear radii relative to its old running gear, then the lateral
// centre in the unscaled drawing. Body and tyre proportions stay separate.
export function wheelwork(colours,circle,plume,voice,fit,inspect){
 const [ink,dark,mid,pure,light,white,gold,spot]=colours.split(' ').map(c=>'#'+c)
 return {ink,dark,mid,pure,light,white,gold,spot,circle,plume,voice,fit,inspect}
}
