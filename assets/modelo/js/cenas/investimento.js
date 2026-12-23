// Preços revelados um a um. A soma viaja do slide de serviços para o de oferta.
const brl=n=>'R$ '+n.toLocaleString('pt-BR')
const {servicos=[],conjunto={},mensal}=conteudo.investimento||{}
const individual=servicos.reduce((s,x)=>s+x.valor,0)
const passosDaSoma=servicos.length+1
cena('investimento',s=>{
 const botao=s.querySelector('.reveal')
 function reset(){
  s.dataset.step=0
  $('.items').innerHTML=servicos.map(x=>'<div>'+x.nome+'<span>'+brl(x.valor)+'</span></div>').join('')+'<div class="sum">Soma dos serviços avulsos<span>'+brl(individual)+'</span></div>'
  botao.textContent='Revelar valores →'
 }
 function advance(){
  const step=Number(s.dataset.step)
  if(step>=passosDaSoma)return false
  $('.items').children[step].classList.add('unveil');s.dataset.step=step+1
  botao.textContent=step===passosDaSoma-1?'Ver condição conjunta →':step===passosDaSoma-2?'Mostrar soma →':'Revelar outro valor →'
  return true
 }
 reset()
 botao.onclick=()=>{if(!advance())go(index+1)}
 return {entrar:av=>{if(av)reset()},passo:dir=>dir>0&&advance(),relato:()=>s.dataset.step}
})
cena('oferta',s=>{
 const botao=s.querySelector('.reveal'),fees=slideDe('investimento'),economia=individual-conjunto.valor
 const passos=mensal?2:1
 // Sem plano mensal, a coluna mostra o que o conjunto inclui.
 if(!mensal){
  s.querySelector('.recurring h3').textContent='O que está incluído'
  $('#monthly').innerHTML=servicos.map(x=>'<p>'+x.nome+'</p>').join('')
 }
 function reset(){
  s.dataset.step=0
  $('#package').innerHTML=(economia>0?'<div class="anchor">De <del>'+brl(individual)+'</del></div>':'')+'<div class="deal"><strong>'+brl(conjunto.valor)+'</strong>'+(economia>0?'<div class="saving">Economia de '+brl(economia)+'</div>':'')+(conjunto.parcelas?'<p>'+(conjunto.ate?'Em até ':'')+conjunto.parcelas+'× de '+(conjunto.valor/conjunto.parcelas).toLocaleString('pt-BR',{style:'currency',currency:'BRL'})+' '+conjunto.condicao+'</p>':'')+'</div>'
  if(mensal)$('#monthly').innerHTML=mensal.titulo+'<strong>'+brl(mensal.valor)+' / mês</strong><p>'+mensal.descricao+'</p>'
  botao.textContent='Revelar valor do conjunto →'
 }
 function advance(){
  const step=Number(s.dataset.step)
  if(step>=passos)return false
  s.dataset.step=step+1
  botao.textContent=step+1<passos?'Revelar acompanhamento →':'Encerrar apresentação →'
  return true
 }
 reset()
 botao.onclick=()=>{if(!advance())go(index+1)}
 return {
  entrar:av=>{if(av)reset()},
  passo:dir=>dir>0&&advance(),
  desvio:av=>av&&fees&&Number(fees.dataset.step)<passosDaSoma?fees:null,
  relato:()=>s.dataset.step
 }
})
