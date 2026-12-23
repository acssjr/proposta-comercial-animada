// Monta o painel do segundo monitor. Uso: node painel.cjs [--pdf]
// Rode depois de montar.cjs e previas.cjs.
const p=require('./ferramentas/projeto.cjs')
const {lista}=p.deck(),notas=p.dados('notas.js','notas'),refs=p.dados('notas.js','refs')
const pasta=p.path.join(p.saida,'previas')
if(!p.fs.existsSync(p.arquivoFinal())||!p.fs.existsSync(pasta))throw Error('Rode antes: node montar.cjs e node previas.cjs')
const previas=p.fs.readdirSync(pasta)
const slides=lista.map(({id,arte,capitulo,numero,escuro})=>{
 const n=notas[id]
 if(!n){console.warn('Sem nota do apresentador: '+id)}
 for(const f of n?.fontes||[])if(!refs[f])throw Error('Fonte '+f+' citada em '+id+' não existe em refs')
 const fotos=previas.filter(f=>f.startsWith(id+'-')&&/^\d+\.jpg$/.test(f.slice(id.length+1))).sort((a,b)=>parseInt(a.slice(id.length+1))-parseInt(b.slice(id.length+1)))
 if(!arte&&!fotos.length)throw Error('Falta a prévia de '+id+'. Rode node previas.cjs')
 return {id,titulo:capitulo,fala:'',pergunta:'',conducao:'',...n,capitulo,numero:escuro&&numero!==undefined?numero+1:null,escuro:!!escuro,
  imagens:arte?[p.uri(arte)]:fotos.map(f=>p.uri('saida/previas/'+f))}
})
const sobras=Object.keys(notas).filter(id=>!lista.some(s=>s.id===id))
if(sobras.length)console.log('Notas de slides fora da proposta, ignoradas: '+sobras.join(', '))
const fontes=p.read('css/fontes.css').split('\n').filter(l=>l.includes('Saans')).join('\n')
const dados='const cliente='+p.json(p.proposta.cliente)+',arquivo='+p.json(p.cfg.arquivo+'.html')+',slides='+p.json(slides)+',refs='+p.json(refs)
const html=p.embutir(p.preencher(p.read('painel/visor.html')).replace('/*fontes*/',()=>fontes)).replace('/*dados*/',()=>dados).replace('/*controles*/',()=>p.read('painel/controles.js'))
p.fs.writeFileSync(p.arquivoPainel(),html)
console.log('Painel: '+p.arquivoPainel())
if(process.argv.includes('--pdf'))(async()=>{
 const j=await require('./ferramentas/janela.cjs')(p.arquivoPainel(),{largura:1440})
 try{
  await j.avaliar('printPages();Promise.all([...document.images].map(i=>i.decode().catch(()=>0))).then(()=>true)')
  const destino=p.path.join(p.saida,'Roteiro-de-apoio.pdf')
  await j.pdf(destino);console.log('Roteiro: '+destino)
 }finally{await j.fechar()}
})()
