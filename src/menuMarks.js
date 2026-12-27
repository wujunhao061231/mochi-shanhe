// Tiny ink drawings built at 64 × 52. Open negative space survives at 32 px.
const pigment='#b9341e'
const drawings=[
 // A brush silhouette with two open wheels.
 '<path d="M1 32Q5 25 15 23L23 18Q35 8 48 13L57 19 62 18 59 23Q62 27 60 32L55 34C55 20 37 23 40 35L25 35C24 21 7 25 8 34ZM12 28L7 27 4 30ZM21 22L40 20 43 15Q33 12 21 22ZM44 20L52 19 46 15Z" fill-rule="evenodd"/>'+
 '<path d="M28 24L49 22 26 28Z" fill="#e9deca"/>'+
 '<path d="M3 39Q26 39 38 38L61 39 23 41Z" opacity=".56"/>'+
 '<path d="M52 15L53 11Q56 12 64 9L62 14 56 14 56 19Z" fill="'+pigment+'"/>'+
 [16.2,47].map(x=>'<circle cx="'+x+'" cy="33" r="5.7" fill="none" stroke="currentColor" stroke-width="3.1"/><circle cx="'+x+'" cy="33" r="2"/>').join(''),
 // Two ridges, a pass and a receding S bend.
 '<path d="M2 36L12 24 18 16 23 21 34 6 50 28 53 25 62 39 51 32 48 34 38 24 45 27 34 12 29 22 32 20 28 27 19 23 11 34 14 26Z"/>'+
 '<circle cx="49.8" cy="11" r="5" fill="'+pigment+'"/>'+
 '<path d="M9 44Q14 39 28 37C48 33 26 33 24 31Q20 29 34 26C9 30 31 32 34 34Q10 35 2 44ZM55 44Q34 43 36 41C39 38 49 39 49 36Q47 32 32 30Q29 28 36 27C17 29 48 33 45 35Q42 37 33 38Q20 41 25 44Z"/>',
 // Hanging landscape scroll with rolled edges and one square seal.
 '<path d="M10 8Q32 9 54 7L54 11 52 11 52 40Q56 39 55 43L9 44 9 40 12 40 12 11 9 11ZM15 11V40L49 39 49 11Z" fill-rule="evenodd"/>'+
 '<path d="M5 7H9V13H5ZM55 7H59V12H55ZM5 39H9V45H5ZM55 38H59V44H55Z"/>'+
 '<path d="M16 35L26 21 31 28 37 17 49 35 38 23 35 33 32 29 29 34 26 26 22 34ZM26 36L43 35 49 36 35 37Z"/>'+
 '<path d="M18 14L23.8 14 24 21 18 21Z" fill="'+pigment+'"/>',
 // A half-open ribbon bound book and a brush.
 '<path d="M5 11Q22 5 31 15L32 43Q20 36 4 41ZM59 14L60 40Q47 36 32 43L33 15Q37 11 42 11L39 15 35 17 35 37Q42 33 56 36L55 20Z" fill-rule="evenodd"/>'+
 '<path d="M9 14Q20 10 28 17L28 36Q18 32 8 36Z" fill="#faf1dc"/>'+
 '<path d="M11 17L25 20 23 21 11 19ZM11 22L25 25 23 26 11 24ZM11 27L21 29 20 31 11 29Z"/>'+
 '<path d="M36 32C41 28 38 24 42 21L46 23Q46 30 36 32Z" fill="'+pigment+'"/><path d="M43 19Q55 1 59 3Q62 5 47 22Z"/>',
 // Three bridges on strings. Red inlay on the second one.
 '<path d="M4 12Q26 9 60 12L57 14 4 15ZM3 25L61 23 59 27 4 28ZM5 38L59 37 58 40 3 41Z"/>'+
 [[20,13],[44,25],[27,39]].map(([x,y],i)=>'<path transform="translate('+x+' '+y+')" fill="'+(i===1?pigment:'currentColor')+'" stroke="#f3e9d9" stroke-width="1.25" d="M-6-1Q-3-4-1-7L6-1 0 7Z"/>').join('')
]
export const menuMark=i=>'<svg viewBox="0 0 64 52" class="menu-art" fill="currentColor" aria-hidden="true">'+drawings[i]+'</svg>'
