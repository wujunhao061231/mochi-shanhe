// 选图页使用本地赛道的实景运镜。选项改变不重载，离开时释放视频解码器与临时 URL。
// 预览没有音轨，试听和大厅配乐由 mixer 独立管理。
let active=null
export function clearVista(){
 const q=active
 if(!q)return
 active=null
 clearTimeout(q.delay)
 q.el.pause()
 q.el.classList.remove('running')
 if(q.url){
  q.el.removeAttribute('src')
  q.el.load()
  URL.revokeObjectURL(q.url)
 }
}
function resume(q){
 const el=q.el
 if(!q.play||q.failed||!el.isConnected||document.hidden||active!==q)return
 if(!q.url){
  const input=ASSET['tour'+q.id]
  if(!input||!el.canPlayType('video/mp4')){q.failed=true;return}
  const b64=input.slice(input.indexOf(',')+1)
  const raw=Uint8Array.fromBase64?Uint8Array.fromBase64(b64):Uint8Array.from(atob(b64),v=>v.charCodeAt(0))
  q.url=URL.createObjectURL(new Blob([raw],{type:'video/mp4'}))
  el.src=q.url
 }
 el.muted=true
 const pending=el.play()
 pending?.then(()=>{
  if(active===q&&q.play&&!el.paused)el.classList.add('running')
 }).catch(err=>{if(active===q&&err?.name!=='AbortError'){q.failed=true;el.classList.remove('running')}})
}
export function paintVista(el,id,play){
 if(active?.el!==el){
  clearVista()
  if(!el)return
  active={el,id,url:'',play:false,failed:false}
 }
 const q=active
 if(!q||q.play===play)return
 q.play=play
 if(!play){
  clearTimeout(q.delay);q.el.pause()
  return
 }
 // 连续按左右键翻图时，只为最终停留的场景解码。
 q.delay=setTimeout(()=>resume(q),q.url?0:92)
}
