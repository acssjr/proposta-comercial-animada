cena('whatsapp',s=>{
 const itens=conteudo.whatsapp
 const selectChat=abas(s.querySelector('.switch'),'contact',itens.map(c=>c.aba),i=>{
  const c=itens[i]
  ;[['ask',c.pergunta],['reply',c.resposta],['tag','Etiqueta · '+c.etiqueta]].forEach(([id,texto],j)=>{const el=$('#'+id);el.textContent=texto;show(el,j*210)})
 })
 return {entrar:av=>selectChat(av?0:itens.length-1),passo:dir=>passoPorAbas(s,'contact',dir)}
})
