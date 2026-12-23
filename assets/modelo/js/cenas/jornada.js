const canais={Instagram:"marcas/instagram-icon.svg",LinkedIn:"marcas/linkedin-icon.svg","Google Ads":"marcas/google-ads.svg",Google:"marcas/google-icon.svg","Meta Ads":"marcas/meta-icon.svg",WhatsApp:"marcas/whatsapp-icon.svg",Site:"marcas/panels-top-left.svg","Indicação":"marcas/messages-square.svg","Reunião":"marcas/users.svg",Proposta:"marcas/files.svg","Formulário":"marcas/clipboard-check.svg"}
cena('jornada',journey=>{
 const stories=conteudo.jornada,trail=$('.trail'),credit=$('.credit')
 const iconFor=nome=>{
  if(!canais[nome])throw Error('Canal sem ícone em conteudo.js: '+nome)
  return '<img alt="" src="'+canais[nome]+'">'
 }
 let storyIndex=0,point=0
 $('.person').innerHTML=stories.map((h,i)=>'<button data-story="'+i+'">'+h.botao+'</button>').join('')
 function selectStory(i,atEnd=false){
  storyIndex=i
  const story=stories[i]
  journey.dataset.market=i
  $('#who').textContent=story.quem
  all('[data-story]').forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j))
  trail.style.setProperty('--count',story.etapas.length)
  trail.innerHTML=story.etapas.map(e=>'<div class="stop"><span>'+iconFor(e.canal)+'</span><h3>'+e.canal+'</h3><p>'+e.acao+'</p></div>').join('')
  renderPoint(atEnd?story.etapas.length:0)
 }
 function renderPoint(n){
  point=n
  const {etapas,ultimoClique,motivo,influencia}=stories[storyIndex]
  const final=n===etapas.length
  journey.classList.toggle('compare',final)
  ;[...trail.children].forEach((el,k)=>{
   el.classList.toggle('seen',k<=n)
   el.classList.toggle('current',final?k===ultimoClique:k===n)
   el.classList.toggle('linked',k<n&&k<etapas.length-1)
  })
  credit.classList.toggle('summary',final)
  if(final){
   const name=etapas[ultimoClique].canal
   credit.innerHTML='<div><h3>Relatório de último clique</h3><div class="award">'+iconFor(name)+'<strong>'+name+'</strong><span><em>100%</em>do crédito pelo contato</span></div></div><div><h3>O que pesou na decisão</h3><div class="impact"><div>'+influencia.map(i=>iconFor(etapas[i].canal)).join('')+'</div><p>'+motivo+'</p></div></div>'
  }else{
   const {titulo,detalhe}=etapas[n]
   credit.innerHTML='<div><h3>'+titulo+'</h3><p>'+detalhe+'</p></div><button class="advanceStory">'+(n===etapas.length-1?'Comparar com o relatório':'Avançar')+' →</button>'
   credit.querySelector('button').onclick=()=>stepStory(1)
  }
  if(motions()&&journey.classList.contains('active')){
   credit.getAnimations().filter(a=>a.id==='detail').forEach(a=>a.cancel())
   credit.animate([{opacity:.12,translate:'0 14px'},{}],{id:'detail',duration:330,easing:'ease-out'})
  }
 }
 function stepStory(dir){
  const next=point+dir
  if(next>=0&&next<=stories[storyIndex].etapas.length)renderPoint(next)
  else if(stories[storyIndex+dir])selectStory(storyIndex+dir,dir<0)
  else return false
  return true
 }
 all('[data-story]').forEach((btn,i)=>btn.onclick=()=>selectStory(i))
 selectStory(0)
 return {
  entrar:av=>selectStory(av?0:stories.length-1,!av),
  passo:stepStory,
  relato(){
   const h=stories[storyIndex],fim=point===h.etapas.length
   return h.quem.split(' ')[0].replace(',','')+' · '+(fim?'Comparação final':h.etapas[point].canal+' · '+(point+1)+'/'+h.etapas.length)
  }
 }
})
