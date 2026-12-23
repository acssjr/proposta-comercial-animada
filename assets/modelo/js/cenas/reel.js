// Reel em texto animado. Um vídeo escolhido em Vídeos (V) aparece por cima.
let startReel=()=>{}
cena('reel',s=>{
 const quadros=conteudo.reel,wrap=$('.movie'),box=$('.framecopy'),reel=$('.movie video')
 startReel=(manual=false)=>{
  clearTimeout(frameTimer)
  wrap.classList.remove('ready')
  let k=0
  function next(){
   if(slides[index]!==s)return
   const q=quadros[k]
   wrap.dataset.frame=k
   box.innerHTML='<small>'+q.topo+'</small><strong>'+q.texto+'</strong><p>'+(q.apoio||'')+'</p>'
   if(motions())box.animate([{opacity:.4,translate:'0 25px'},{}],{duration:520,easing:'ease-out'})
   const duration=q.duracao||4100
   if(motions()||manual){
    $('.clockline').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration})
    k=(k+1)%quadros.length;frameTimer=setTimeout(next,duration)
   }
  }
  next()
  if(!reel.hasAttribute('src')||(!motions()&&!manual))return
  reel.controls=false;reel.muted=true;reel.currentTime=0
  const ready=()=>{if(!reel.paused&&reel.readyState>=2)wrap.classList.add('ready')}
  reel.onplaying=()=>reel.requestVideoFrameCallback?reel.requestVideoFrameCallback(ready):ready()
  reel.onerror=reel.onwaiting=reel.onstalled=()=>wrap.classList.remove('ready')
  reel.play().catch(()=>wrap.classList.remove('ready'))
 }
 $('#play').onclick=()=>startReel(true)
 return {entrar:()=>startReel()}
})
