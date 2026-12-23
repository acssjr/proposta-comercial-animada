// Digita a busca, move o cursor, clica no resultado e abre a página correspondente.
cena('busca',s=>{
 const itens=conteudo.busca,engine=$('.engine'),resultLink=$('#resultLink')
 function openDestination(){
  clearTimeout(typing)
  engine.classList.remove('writing','aim')
  engine.classList.add('opened')
 }
 const detalhes={
  texto:v=>'<p>'+v+'</p>',
  lista:v=>'<div class="workshops">'+v.map((t,k)=>'<div><span>0'+(k+1)+'</span>'+t+'</div>').join('')+'</div>',
  antesDepois:v=>'<div class="profileChange"><div>Antes</div><span>'+v[0]+'</span><div>Depois</div><span>'+v[1]+'</span></div>'
 }
 function runSearch(i){
  clearTimeout(typing)
  const b=itens[i],formato=Object.keys(detalhes).find(k=>b.pagina[k])
  engine.dataset.page=i
  engine.classList.remove('opened','aim','writing')
  $('#routeReason').textContent=b.explicacao
  $('#term').textContent=b.termo
  resultLink.textContent=b.resultado
  $('.found p').textContent=b.resumo
  $('.url').textContent=proposta.cliente+'  '+b.caminho
  $('.destinationBody').innerHTML='<strong>'+b.pagina.titulo+'</strong>'+(formato?detalhes[formato](b.pagina[formato]):'')+'<em>'+b.pagina.botao+' ↗</em>'
  if(!motions()){openDestination();return}
  engine.classList.add('writing')
  let count=0
  $('#term').textContent=''
  function typeTerm(){
   $('#term').textContent=b.termo.slice(0,++count)
   if(count<b.termo.length){typing=setTimeout(typeTerm,31);return}
   engine.classList.remove('writing')
   typing=setTimeout(()=>{
    engine.classList.add('aim')
    typing=setTimeout(openDestination,850)
   },1150)
  }
  typing=setTimeout(typeTerm,260)
 }
 const selectFind=abas(s.querySelector('.tabs'),'find',itens.map(b=>b.aba),i=>{
  if(s.classList.contains('active'))runSearch(i)
 })
 resultLink.onclick=()=>{clearInterval(cycle);openDestination()}
 return {entrar(){
  let i=0;selectFind(i)
  if(motions())cycle=setInterval(()=>selectFind(++i%itens.length),9100)
 }}
})
