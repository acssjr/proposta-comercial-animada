// Junta slides, estilo, fontes, imagens e scripts em um único HTML. Uso: node montar.cjs
const p=require('./ferramentas/projeto.cjs')
// A ordem dos estilos importa: os últimos ajustam os primeiros.
const estilos=['fontes','estilo','vendas','revisao','capitulos','refino','estudos','cortes','jornada','marca','aplicacoes','tema']
const {html,lista,fora}=p.deck()
const css=p.embutir(p.preencher(estilos.map(f=>p.read('css/'+f+'.css')).join('\n')))
const licencas=p.fs.readdirSync(p.path.join(p.raiz,'fontes')).filter(f=>f.endsWith('.LICENSE')).map(f=>p.read('fontes/'+f)).join('\n')
const cenas=p.fs.readdirSync(p.path.join(p.raiz,'js/cenas')).filter(f=>f.endsWith('.js')).sort().map(f=>'cenas/'+f)
const js='const proposta='+p.json(p.proposta)+'\nconst conteudo='+p.json(p.conteudo(lista))+'\n'+['controle.js','cenas.js','movimento.js','cortes.js',...cenas].map(f=>p.read('js/'+f)).join('\n')+'\ngo(0);\n'+p.read('js/palco.js')
const corpo=lista.map(s=>s.html).join('\n')
// Um seletor de arquivo por vídeo, na mesma ordem em que os vídeos aparecem no deck.
const videos=[...corpo.matchAll(/<video[^>]*data-video="([^"]+)"/g)].map(m=>'<label>'+m[1]+' <input type="file" accept="video/*"></label>').join('\n')
const inicio=html.indexOf('<section'),fim=html.lastIndexOf('<footer>')
const pagina=p.embutir(p.preencher(html.slice(0,inicio)+corpo+html.slice(fim).replace('<!--VIDEOS-->',videos)))
 .replace('/*ESTILO*/',()=>css+'\n/*'+licencas+'*/').replace('/*CONTROLE*/',()=>p.embutir(js))
p.fs.mkdirSync(p.saida,{recursive:true})
p.fs.writeFileSync(p.arquivoFinal(),pagina)
console.log('Apresentação: '+p.arquivoFinal()+' · '+lista.length+' slides · '+(pagina.length/1e6).toFixed(1)+' MB')
if(fora.length)console.log('Slides disponíveis em slides.html que não entraram: '+fora.join(', '))
