cena('bio',()=>{
 const {opcoes,rodape}=conteudo.bio,el=$('.hub')
 function menu(reset){
  el.innerHTML='<div class="bioName">'+esc(proposta.cliente)+'</div><small>'+esc(proposta.assinatura)+'</small><div class="linkgrid">'+opcoes.map((o,i)=>'<button data-bio="'+i+'">'+(i?o.botao+'<i>↗</i>':'<span>'+o.botao+'</span><i>Conhecer ↗</i>')+'</button>').join('')+'</div><small>'+rodape+'</small>'
  all('[data-bio]').forEach((btn,i)=>btn.onclick=()=>{
   const o=opcoes[i]
   el.innerHTML='<strong>'+o.titulo+'</strong><p>'+o.texto+'</p><em>'+o.chamada+'</em><button>Voltar ao menu</button>'
   el.querySelector('button').onclick=()=>menu(true)
   show(el)
  })
  if(reset)show(el)
 }
 menu(false)
})
