import {CARS} from './data.js'
import {currentInk} from './atelier/cobalt/edition.js'

// Keep the public car number stable. Each signature of eight has its own
// paper-negative sheet so the browser can decode one leaf at a time.
export const spread=8
export const volumes=Math.ceil(CARS.length/spread)
export const leafOf=id=>Math.floor(id/spread)
export const volumeStart=i=>i*spread
const normal=s=>s.normalize('NFKC').toLowerCase().trim()
const index=CARS.map(({name,sub,sigil,element,type,skill,role,brush,effect},i)=>
 normal([name,sub,sigil,element,type,skill,role,brush,effect].join(' ')))
export function titles(query){
 const terms=normal(query).split(/\s+/)
 return index.map((s,i)=>terms.every(term=>/^\d+$/.test(term)?+term===i+1:s.includes(term)))
}
export function searchCollection(root,selected,pins=[]){
 const box=root.querySelector('.fleet-find'),results=root.querySelector('.fleet')
 const input=box.querySelector('input'),count=box.querySelector('output')
 const cells=[...results.querySelectorAll('.vehicle')]
 const empty=root.querySelector('.fleet-empty')
 const roles=[...root.querySelectorAll('[data-role]')]
 let role=''
 for(const el of roles)el.addEventListener('click',()=>{
  role=el.dataset.role
  for(const k of roles)k.setAttribute('aria-pressed',String(k===el))
  filter()
 })
 function filter(){
  const match=titles(input.value).map((v,i)=>v&&(!role||(role==='常用'?pins.includes(i):CARS[i].role===role)))
  let n=0
  for(let i=0;i<match.length;i++){
   cells[i].hidden=!match[i]
   if(match[i])n++
  }
  count.textContent=n+' / '+cells.length
  empty.hidden=n!==0
  empty.textContent=role==='常用'&&!pins.length?'在车库点「设为常用」，喜欢的车就会出现在这里。':'没有找到这辆车，试试编号或工艺名。'
  results.scrollTop=0
 }
 input.addEventListener('input',filter)
 input.addEventListener('keydown',e=>{
  if(e.isComposing||e.keyCode===229)return
  if(e.key==='Enter'){
   e.preventDefault();e.stopPropagation()
   results.querySelector('.vehicle:not([hidden])')?.click()
  }
 })
 results.addEventListener('keydown',e=>{
  const place=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].indexOf(e.key)
  if(place<0)return
  const visible=cells.filter(b=>!b.hidden)
  const current=visible.indexOf(document.activeElement)
  const dim=getComputedStyle(results).gridTemplateColumns.split(' ').length
  const target=visible[current+[-1,1,-dim,dim][place]]
  if(current!==-1&&target){
   e.preventDefault();target.focus()
  }
 })
 filter()
 input.focus({preventScroll:true})
 const active=cells[selected]
 if(active)results.scrollTop=active.offsetTop-(results.clientHeight-active.offsetHeight)/2
}
export function plateStyle(i){
 if(currentInk(i))return 'background-image:var(--water-study);background-size:contain;background-position:center;background-repeat:no-repeat'
 const leaf=leafOf(i)
 if(typeof ASSET!=='undefined'&&ASSET['folio'+leaf]){
  let within=i%spread
  return 'background-image:var(--leaf'+leaf+');background-size:400% 200%;background-position:'+(within%4*100/3)+'% '+(within<4?0:100)+'%'
 }
 return 'background-position:'+((i%4)*100/3)+'% '+(Math.floor(i/4)*20)+'%'
}
