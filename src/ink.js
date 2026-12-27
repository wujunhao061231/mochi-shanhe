import {rng,mod,clamp} from './data.js'
import {canvas,imgs,TAU} from './util.js'

const icons={
 book:'<path d="M6 4Q6 2 4 2T2 4v15q0-2 2-2t2 2ZM18 4q0-2 2-2t2 2v15q0-2-2-2t-2 2ZM6 5h12M6 19h12M9 10h6M9 14h4"/>',
 cup:'<path d="M3 5h4m10 0h4M3 5l2 9 6 1-2 5h6l-2-5 6-1 2-9 M12 2l3.2 5.4-3.2 4-3.2-4z"/><path d="m9 11 3.1 3.5L15 11"/>',
 brush:'<path d="M8.1 13.7c2.7-4.6 8.1-9.6 12-11.2a1 1 0 0 1 1.4 1.3c-2.4 4.1-5.6 8-11 12zm-.1 0c-5 .3-2 4.9-6 7 5 1 8.8-1 8.5-4.8m-.9-4.7 3.5 3.4"/>',
 seal:'<path d="M5 12h14l1 7H4zm-1 9h16M9 12c0-4.4-2-10 3-10s3 5.6 3 10M8 16h8"/>',
 sound:'<path d="M3 9h4l5-4v14l-5-4H3z M15.5 8.5a5 5 0 0 1 0 7 M18.5 5.5a9 9 0 0 1 0 13"/>',
 mute:'<path d="M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5"/>',
 expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
 shrink:'<path d="M9 4v5H4m11-5v5h5m0 6h-5v5m-6 0v-5H4"/>',
 settings:'<path d="M9.6 3.6 10.4 2h3.2l.8 1.6 2 .9 1.8-.6 2.3 2.3-.7 1.9.9 1.9 1.3.6v3l-1.5.7-.8 2 .6 1.8-2.3 2.2-1.8-.6-1.9.8-.8 1.5h-3l-.8-1.5-2-.9-1.8.6-2.3-2.4.7-1.8-.9-1.9-1.4-.7v-3l1.5-.8.8-1.9-.6-1.8 2.3-2.2 1.8.6z"/><circle cx="12" cy="12" r="3.35"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 close:'<path d="M5 5l14 14m0-14L5 19"/>',
 right:'<path d="m9 5 7 7-7 7"/>',
 left:'<path d="m15 5-7 7 7 7"/>',
 go:'<path d="m4 4 8 8-8 8m8-16 8 8-8 8" stroke-width="3.1" stroke-linejoin="miter" stroke-linecap="butt"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="3"/>',
 play:'<path d="M6 4v16l13-8z" fill="currentColor" />',
 turn:'<path d="M6 6 2 8l4 3M2 8c6-4 20-2 20 3 0 4-6 6-12 6M7 17H6M3 16l-.5-.45"/>',
 compass:'<circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
 clock:'<circle cx="12" cy="13.6" r="8.2"/><path d="M10 2h4m-2 0v3m0 4v5l3 1.6m3-8 1.9-2"/>',
 flag:'<path d="M5 22V4c6-5 9 4 16 0v10c-7 4-10-5-16 0M10 3v10m5-8v10M5 9c6-5 9 4 15 0"/>',
 record:'<path d="M7 3h10v6c0 4-2 6-5 6s-5-2-5-6Zm0 2H3c0 5 1 7 4 7m10-7h4c0 5-1 7-4 7m-5 4v4m-4 1h8"/>',
 check:'<path d="m5 12 4 4 10-10"/>',
 lens:'<circle cx="11" cy="11" r="7.5"/><path d="m17 17 5 5M8 11h6m-3-3v6"/>',
 camera:'<path d="m4 6 4 0 2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 10-12h-7z" fill="currentColor"/>',
 droplet:'<path d="M12 2Q5 10 5 14a7 7 0 0 0 14 0q0-4-7-12Z"/><path d="M8 14q.5 3 3 3"/>',
 restart:'<path d="M3 5v6h6M3 11a9 9 0 1 1 1.5 6"/>',
 home:'<path d="m2 11 10-8 10 8M5 10v11h14V10M10 21v-7h4v7"/>',
 star:'<path d="m12 2 3 6.5 7 .9-5 5 .9 7-5.9-3-6 3 1-7-5-5 7-.9z" fill="currentColor" stroke-width="1"/>'
}
export const icon=n=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(icons[n]||'')+'</svg>'

export function initInk(){
 const r=rng(173)
 let g=canvas(900,275)
 g.fillStyle='#000';g.lineCap='round'
 // A stroke is made of hundreds of individual bristles. The white paper
 // shows through the gaps at the edges.
 for(let j=0;j<1220;j++){
  let y=r(),fy=32+218*y,lean=63*(1-y)
  let start=18+lean+47*r()+8*Math.sin(y*15)+6*Math.cos(y*27)
  let end=845-84*y-49*r()+19*Math.sin(y*13)
  let thick=r()*3.9
  if(j<250){start-=r()*42;end+=r()*60}
  if(y>.963||y<.04)thick*=.52
  g.strokeStyle='rgba(0,0,0,'+(.32+r()*.66)+')'
  g.beginPath();g.moveTo(start,fy+Math.cos(5*y)*5+r()*10)
  g.quadraticCurveTo(289+r()*320,fy-21+15*r(),end,fy-23+Math.cos(3*y)*9+12*r())
  g.lineWidth=thick;g.stroke()
 }
 for(let j=0;j<184;j++){
  let x=r()<.5?100*r():900-r()*124,y=r()*226+22
  g.beginPath();g.arc(x,y,r()**3*6,0,TAU);g.fill()
 }
 g.globalCompositeOperation='destination-out'
 for(let i=0;i<380;i++){
  let y=20+r()*224,x=r()*900
  g.lineWidth=r()*2;g.strokeStyle='rgba(0,0,0,'+r()*.27+')'
  g.beginPath();g.moveTo(x,y);g.lineTo(x+r()**5*200,y-1);g.stroke()
 }
 document.documentElement.style.setProperty('--wash','url('+g.canvas.toDataURL()+')')
 g=canvas(192);g.lineCap='round'
 for(let j=0;j<50;j++){
  g.lineWidth=.8+1.9*r();g.strokeStyle='rgba(22,30,31,'+(.16+.42*r())+')'
  let a=r()*5
  g.beginPath();g.ellipse(96+r()*4-2,96+r()*4-2,83+r()*5,83+r()*5,r()*2,a,1.2+r()*5+a);g.stroke()
 }
 document.documentElement.style.setProperty('--circle','url('+g.canvas.toDataURL()+')')
 g=canvas(230)
 for(let j=0;j<14200;j++){
  g.fillStyle='rgba(54,45,32,'+r()*.098+')'
  g.fillRect(r()*230,r()*230,r()**3*4+.4,r()*.96+.28)
 }
 document.documentElement.style.setProperty('--paper','url('+g.canvas.toDataURL()+')')
 
 for(let [id,w,h] of [['title',1200,400]]){
   let g=canvas(w,h)
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high'
   g.drawImage(imgs[id],0,0,w,h)
   let im=g.getImageData(0,0,w,h),d=im.data
   for(let j=0;j<d.length;j+=4){
    d[j+3]=Math.min(255,(255-d[j])*1.21)
    d[j]=15;d[j+1]=21;d[j+2]=22
   }
   g.putImageData(im,0,0)
   document.documentElement.style.setProperty('--'+id,'url('+g.canvas.toDataURL()+')')
 }
}
export const leafPath=new Path2D('M0 6 Q-3 5-8 7 L-7 5 -14 2 -9 1 -10 -2 -6 0 -6 -6 -9 -11 -3 -7 -3 -10 -1 -6 1 -17 4 -8 4 -6 9 -10 7 -3 10 -4 8 0 14 1 10 3 12 4 4 6 2 5 Q1 10 4 13 L3 13 Q1 11 0 6Z')
export function homeFx(g,t,w,h,clear=true){
 if(clear)g.clearRect(0,0,w,h)
 const r=rng(3177),n=Math.min(1.5,w/1360)
 for(let i=0;i<25;i++){
  let size=(.18+r()**2*.83)*n,start=r(),y=mod(r()+t*(.029+.037*r()),1),x=mod(start-.12*y+.029*Math.sin(t*1.04+i),1)
  let center=smoothEdge(x,.32,.76)*smoothEdge(y,.32,.72)
  let alpha=(1-center)*.88*clamp(Math.min(y*7,5*(1-y)))
  if(alpha<.015)continue
  g.save();g.globalAlpha=alpha;g.fillStyle=['#ad2d13','#ca441e','#e26431'][i%3]
  g.translate(w*x,h*y);g.rotate(i*2+t*(.7+i*.023));g.scale(size,size*(.12+.82*Math.sin(t*1.43+i*.446)))
  g.fill(leafPath);g.restore()
 }
}
function smoothEdge(t,a,b){return clamp(Math.min((t-a)*9,(b-t)*9))}
