// Controle local. Só a janela que abriu a apresentação pode enviar comandos.
if(window.opener && location.hash==='#monitor'){
 const remote=window.opener
 let lastState=''
 function reportSlide(force=false){
   if(remote.closed)return
   const slide=slides[index]
   const step=registro.get(slide)?.relato?.()??slide.querySelector('[aria-pressed="true"]')?.textContent.trim()??''
   const state=JSON.stringify([index,step])
   if(force||state!==lastState){
     lastState=state
     remote.postMessage({type:'proposta-slide',index,step},'*')
   }
 }
 addEventListener('message',event=>{
   if(event.source!==remote||event.data?.type!=='proposta-control')return
   const key=event.data.key
   if(!media.open&&[1,-1].includes(key))go(index+key)
   if(!media.open&&key==='home')go(0)
   reportSlide(true)
 })
 const sync=setInterval(()=>remote.closed?clearInterval(sync):reportSlide(),220)
 reportSlide(true)
}
