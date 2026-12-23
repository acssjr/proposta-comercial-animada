const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const slides=all('#deck>section'),deck=$('#deck'),media=$('#media'),videos=all('video')
let index=0,timer,origin
function scale(){deck.style.setProperty('--scale',Math.min(innerWidth/1600,innerHeight/900))}
addEventListener('resize',scale);scale()
function full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}
for(const s of slides){
 s.querySelectorAll('article,.stats>div').forEach((a,i)=>a.style.setProperty('--i',i+1))
 for(const el of s.querySelectorAll('b')){
 if(el.querySelector('.digit'))continue
 const t=el.textContent;el.setAttribute('aria-label',t)
 el.innerHTML=Array.from(t,(d,j)=>/\d/.test(d)?'<span class="digit" aria-hidden="true" style="--j:'+j+'"><em>'+Array.from({length:6},(_,k)=>'<u style="top:-'+(k+1)*100+'%">'+((+d+9-k)%10)+'</u>').join('')+'<i>'+d+'</i></em></span>':d).join('')
 }
}
function go(n){
 const prev=index
 if(Math.abs(n-index)===1&&stepInside(n-index))return
 scale()
 if(n<0||n>=slides.length)return
 const desvio=registro.get(slides[n])?.desvio?.(prev<n)
 if(desvio)n=slides.indexOf(desvio)
 videos.forEach(v=>v.pause())
 const previous=slides[index]
 finishCut()
 const animateCut=n!==prev&&previous.classList.contains('active')&&motions()
 if(animateCut)previous.classList.add('outgoing')
 index=n;slides.forEach((s,i)=>s.classList.toggle('active',i===n))
 announceChapter(slides[n])
 if(n!==prev)enter(n,prev)
 if(animateCut)transitionTo(previous,slides[n],n>prev)
 $('#label').textContent=(n===0||n===slides.length-1)?proposta.titulo+'   /   '+proposta.ano:proposta.cliente
 $('#count').textContent=String(n+1).padStart(2,'0')+'   /   '+slides.length
}
addEventListener('keydown',e=>{
 if(e.repeat||media.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(e.target.matches('video,button')&&e.key===' ')return
 const actions={ArrowRight:()=>go(index+1),ArrowLeft:()=>go(index-1),' ':()=>go(index+1),Home:()=>go(0),End:()=>go(slides.length-1),f:full,v:()=>media.showModal()}
 let fn=actions[e.key.toLowerCase()]||actions[e.key];if(fn){e.preventDefault();fn()}
})
addEventListener('pointermove',()=>{deck.classList.add('awake');clearTimeout(timer);timer=setTimeout(()=>deck.classList.remove('awake'),1800)})
addEventListener('touchstart',e=>origin=e.target.closest('video,dialog,.studio')?null:e.touches[0].clientX,{passive:true})
addEventListener('touchend',e=>{if(origin==null)return;const dx=origin-e.changedTouches[0].clientX;if(Math.abs(dx)>45)go(index+Math.sign(dx));origin=null})
const statusText=$('#status'),files=all('input')
files.forEach((input,i)=>input.onchange=()=>{
 let f=input.files[0];if(!f)return
 let v=videos[i];if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src)
 v.src=URL.createObjectURL(f);if(v.closest('.sample.active'))startReel(true);v.onerror=()=>statusText.textContent='Vídeo incompatível. Tente MP4 com H.264.'
 statusText.textContent='Vídeo selecionado para a tela '+(slides.indexOf(v.closest('section'))+1)+'. Salve uma cópia para manter a alteração.'
})
$('#clear').onclick=()=>{
 videos.forEach((v,i)=>{v.pause();if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src);v.removeAttribute('src');v.load();files[i].value=''})
 statusText.textContent='Exemplos restaurados.'
 if($('.sample.active'))startReel()
}
$('#save').onclick=async()=>{
 const button=$('#save');button.disabled=true;statusText.textContent='Gerando arquivo…'
 try{
 finishCut()
 let clone=document.documentElement.cloneNode(true)
 clone.querySelectorAll('section').forEach(s=>s.classList.remove('active'));clone.querySelector('dialog').removeAttribute('open');clone.querySelector('#save').disabled=false;clone.querySelector('#status').textContent=''
 for(const [i,v] of [...clone.querySelectorAll('video')].entries()){
 const f=files[i].files[0];if(f)v.src=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)})
 }
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['<!doctype html>',clone.outerHTML],{type:'text/html;charset=utf-8'}))
 a.download=proposta.arquivo+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 statusText.textContent='Cópia gerada. Abra o HTML salvo para conferir.'
 }catch{statusText.textContent='Erro ao salvar. Tente vídeos menores.'}finally{button.disabled=false}
}
