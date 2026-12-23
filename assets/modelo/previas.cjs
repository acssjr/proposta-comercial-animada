// Fotografa cada slide e cada etapa de preço. Uso: node previas.cjs
const p=require('./ferramentas/projeto.cjs'),abrir=require('./ferramentas/janela.cjs')
const pasta=p.path.join(p.saida,'previas')
;(async()=>{
 p.fs.mkdirSync(pasta,{recursive:true})
 for(const f of p.fs.readdirSync(pasta))if(f.endsWith('.jpg'))p.fs.unlinkSync(p.path.join(pasta,f))
 const j=await abrir(p.arquivoFinal())
 try{
  const ids=await j.avaliar('slides.map(s=>s.dataset.slide)')
  for(let i=0;i<ids.length;i++){
   // Abre o slide direto, sem percorrer as etapas dos anteriores.
   const abrirSlide='slides.forEach(s=>s.classList.remove("active"));index='+i+';slides['+i+'].classList.add("active");announceChapter(slides['+i+']);enter('+i+',-1);$("#label").textContent='+(i===0||i===ids.length-1?'proposta.titulo+"   /   "+proposta.ano':'proposta.cliente')+';$("#count").textContent=String('+(i+1)+').padStart(2,"0")+"   /   "+slides.length;1'
   await j.avaliar(abrirSlide)
   await j.espera(60)
   await j.foto(p.path.join(pasta,ids[i]+'-0.jpg'))
   if(ids[i]==='investimento'||ids[i]==='oferta')for(let k=1;await j.avaliar('stepInside(1)');k++){
    await j.espera(60)
    await j.foto(p.path.join(pasta,ids[i]+'-'+k+'.jpg'))
   }
  }
  console.log(ids.length+' slides fotografados em '+pasta)
  if(j.erros.length){console.error(j.erros.join('\n'));process.exitCode=1}
 }finally{await j.fechar()}
})()
