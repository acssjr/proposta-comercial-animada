cena('niveis',s=>{
 const itens=conteudo.niveis,ultimo=itens.length-1
 const selectLevel=abas($('.stages'),'level',itens.map(n=>'<img alt="" src="'+n.icone+'">'+n.nome),i=>{
  const n=itens[i],el=$('.example')
  el.innerHTML='<q>'+n.pensamento+'</q><div><small>'+conteudo.niveisRotulos[0]+'</small><p>'+n.gancho+'</p></div><div><small>'+conteudo.niveisRotulos[1]+'</small><p>'+n.pagina+'</p></div>'
  $('#definition').textContent=n.descricao
  show(el)
 })
 return {entrar:av=>selectLevel(av?0:ultimo),passo:dir=>passoPorAbas(s,'level',dir)}
})
