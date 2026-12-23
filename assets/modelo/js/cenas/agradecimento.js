// O lápis acompanha o ponteiro e acende o serviço mais próximo.
cena('agradecimento',endSlide=>{
 const studio=endSlide.querySelector('.studio')
 const services=[...studio.querySelectorAll('.sketch div')]
 const alcance=105*Math.max(1,services.length-1)/900 // cada linha tem 105 px
 function movePencil(x,y){
  const clamp=t=>Math.max(0,Math.min(1,t))
  const u=clamp((x-.51)/.34),v=clamp((y-.262)/alcance)
  const row=Math.round((services.length-1)*v)
  studio.style.setProperty('--px',(502+u*26)+'px')
  studio.style.setProperty('--py',(94+v*105*(services.length-1))+'px')
  services.forEach((service,i)=>service.classList.toggle('lit',i===row))
 }
 const resetPencil=()=>movePencil(.84,.262+alcance/2)
 endSlide.addEventListener('pointermove',e=>{
  const r=endSlide.getBoundingClientRect()
  movePencil((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
 })
 endSlide.addEventListener('pointerleave',resetPencil)
 return {entrar:resetPencil}
})
