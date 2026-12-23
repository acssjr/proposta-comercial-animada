cena('atendimento',()=>{
 const {saudacao,opcoes,humano,despedida}=conteudo.atendimento
 function thread(kind,answer){
  $('#restart').hidden=kind===undefined&&answer===undefined
  const el=$('#thread'),ended=answer!==undefined
  el.innerHTML='<div>'+saudacao+'</div>'
  if(kind!==undefined)el.innerHTML+='<p>'+opcoes[kind].nome+'</p><div>'+opcoes[kind].pergunta+'</div>'
  if(ended)el.innerHTML+='<p>'+answer+'</p><div>'+despedida+'</div>'
  const botao=(texto,fn)=>{const b=document.createElement('button');b.textContent=texto;b.onclick=fn;el.append(b)}
  if(!ended){
   if(kind===undefined)opcoes.forEach((o,i)=>botao(o.nome,()=>thread(i)))
   else opcoes[kind].respostas.forEach(r=>botao(r,()=>thread(kind,r)))
   botao(humano.botao,()=>thread(undefined,humano.mensagem))
  }
  show(el.lastElementChild)
 }
 thread()
 $('#restart').onclick=()=>thread()
 return {entrar:()=>thread()}
})
