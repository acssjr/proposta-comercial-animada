cena('materiais',()=>{
 const docs=conteudo.documentos
 let docIndex=0
 const letterMark='<div class="letterMark"><svg viewBox="-32 -32 64 64" fill="none" stroke="currentColor" stroke-width="3">'+[0,120,240].map(r=>'<ellipse rx="11" ry="21" cy="-9" transform="rotate('+r+')"/>').join('')+'</svg><div>'+esc(proposta.cliente)+'<span>'+esc(proposta.assinatura)+'</span></div></div>'
 $('.sheets').innerHTML=docs.map((d,i)=>'<div class="sheet sheet'+i+'">'+letterMark+'<div class="docTitle">'+d.titulo+'</div>'+d.linhas.map(l=>'<p>'+l+'</p>').join('')+'<div class="docFoot">'+d.tipo+'</div></div>').join('')
 const selectDoc=abas($('.docNav'),'doc',docs.map(d=>d.tipo),i=>{
  docIndex=i
  all('.sheet').forEach((el,k)=>{el.dataset.pos=(k-i+docs.length)%docs.length;el.setAttribute('aria-hidden',k!==i)})
 })
 return {entrar(){
  selectDoc(0)
  if(motions())cycle=setInterval(()=>selectDoc((docIndex+1)%docs.length),4200)
 }}
})
