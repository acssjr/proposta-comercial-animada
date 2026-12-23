cena('paginas',s=>{
 const itens=conteudo.paginas
 let atual=0
 const selectRoute=abas(s.querySelector('.switch'),'route',itens.map(p=>p.aba),i=>{
  atual=i
  const p=itens[i]
  $('#details').innerHTML=p.itens.map(x=>'<i>'+x+'</i>').join('')
  ;[['intentQuote',p.pergunta],['path',p.caminho],['promise',p.titulo],['method',p.texto],['cta',p.botao]].forEach(([id,texto],j)=>{const el=$('#'+id);el.textContent=texto;show(el,j*36)})
 })
 return {entrar(){
  selectRoute(0)
  if(motions())cycle=setInterval(()=>selectRoute((atual+1)%itens.length),8200)
 }}
})
