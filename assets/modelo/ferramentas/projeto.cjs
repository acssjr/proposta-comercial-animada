// Leitura do projeto e montagem do deck. Usado por montar.cjs, painel.cjs e previas.cjs.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const raiz=path.resolve(__dirname,'..'),saida=path.join(raiz,'saida')
const read=f=>fs.readFileSync(path.join(raiz,f),'utf8').replace(/\r\n/g,'\n')
const mimes={woff2:'font/woff2',svg:'image/svg+xml',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp'}
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')
const pad=i=>String(i+1).padStart(2,'0')
function uri(f){
 const arquivo=path.join(raiz,f)
 if(!fs.existsSync(arquivo))throw Error('Arquivo não encontrado: '+f)
 return 'data:'+mimes[f.split('.').pop().toLowerCase()]+';base64,'+fs.readFileSync(arquivo).toString('base64')
}
// Todo caminho imagens/, marcas/ ou fontes/ vira parte do HTML. O arquivo final funciona sem internet.
const embutir=t=>t.replace(/(?:imagens|marcas|fontes)\/[\w./-]+\.(?:woff2|svg|jpe?g|png|webp)/g,uri)
const json=v=>JSON.stringify(v).replace(/</g,'\\u003c')

const cfg=JSON.parse(read('proposta.json'))
const proposta={arquivo:cfg.arquivo,titulo:cfg.titulo,ano:cfg.ano,cliente:cfg.cliente.nome,assinatura:cfg.cliente.assinatura}
const campos={
 cliente:esc(cfg.cliente.nome),primeiroNome:esc(cfg.cliente.primeiroNome),sobrenome:esc(cfg.cliente.sobrenome),
 assinatura:esc(cfg.cliente.assinatura),autor:esc(cfg.autor.nome),cargo:esc(cfg.autor.cargo),logo:cfg.autor.logo,
 avatar:cfg.cliente.avatar,escultura:cfg.escultura,titulo:esc(cfg.titulo),ano:esc(cfg.ano),
 selo:cfg.autor.verificado?'<img src="marcas/selo-verificado.svg" alt="Verificado">':'',
 agradecimento:cfg.agradecimento.map(esc).join('<br>'),
 relevo:Array.from({length:28},(_,k)=>'<i style="--z:'+k+'"></i>').join('')
}
const preencher=t=>t.replace(/\{\{(\w+)\}\}/g,(_,k)=>{
 if(!(k in campos))throw Error('Campo desconhecido: {{'+k+'}}')
 return campos[k]
})

// Devolve o deck na ordem final: capa, índice, capítulos com seus slides e agradecimento.
function deck(){
 const html=read('slides.html')
 const partes=new Map()
 for(const s of html.match(/<section[\s\S]*?<\/section>/g)){
  const id=s.match(/^<section[^>]*data-slide="([\w-]+)"/)?.[1]
  if(!id)throw Error('Section sem data-slide: '+s.slice(0,90))
  if(partes.has(id))throw Error('data-slide repetido: '+id)
  partes.set(id,s)
 }
 for(const id of ['capa','agradecimento'])if(!partes.has(id))throw Error('Falta o slide '+id+' em slides.html')
 const caps=cfg.capitulos
 if(!caps.length||caps.length>8)throw Error('Use de 1 a 8 capítulos. O índice comporta 8.')
 const usados=new Set(['capa','agradecimento'])
 const lista=[{id:'capa',html:partes.get('capa'),arte:cfg.escultura,capitulo:'Abertura',escuro:true}]
 const linhas=Math.ceil(caps.length/2)
 lista.push({id:'indice',capitulo:'Abertura',html:'<section class="agenda white" data-slide="indice" data-title="Índice"><h2>'+esc(cfg.indice)+'</h2><div style="grid-template-rows:repeat('+linhas+',1fr)">'+caps.map((c,i)=>'<button data-jump="'+i+'"><span>'+pad(i)+'</span>'+esc(c.titulo.replace('|',' '))+'<i>↗</i></button>').join('')+'</div></section>'})
 caps.forEach((c,i)=>{
  const nome=c.titulo.replace('|',' ')
  const linhasTitulo=c.titulo.split('|').map((w,j)=>'<span><em style="--line:'+j+'">'+esc(w)+'</em></span>').join('')
  lista.push({id:'cap-'+c.id,capitulo:nome,numero:i,arte:c.arte,escuro:true,html:'<section class="divider" data-slide="cap-'+c.id+'" data-title="'+esc(nome)+'" data-idx="'+i+'" style="--tint:'+c.cor+'"><div class="objeto" aria-hidden="true" style="--art:url('+c.arte+')"></div><div class="part">Capítulo '+pad(i)+'</div><h2>'+linhasTitulo+'</h2><div class="track">'+caps.map((_,k)=>'<i class="'+(i===k?'now':'')+'"></i>').join('')+'</div></section>'})
  for(const id of c.slides){
   if(!partes.has(id))throw Error('O capítulo '+c.id+' pede o slide '+id+', que não existe em slides.html')
   if(usados.has(id))throw Error('O slide '+id+' aparece duas vezes nos capítulos')
   usados.add(id)
   lista.push({id,capitulo:nome,numero:i,html:partes.get(id).replace('<section ','<section data-group="'+i+'" ')})
  }
 })
 lista.push({id:'agradecimento',html:partes.get('agradecimento'),arte:'imagens/lapis.png',capitulo:'Encerramento',escuro:true})
 return {html,lista,fora:[...partes.keys()].filter(id=>!usados.has(id))}
}
// Lê uma constante declarada em conteudo.js ou notas.js.
function dados(arquivo,nome){
 const ctx={proposta}
 vm.runInNewContext(read(arquivo)+'\n;this.valor='+nome,ctx,{filename:arquivo})
 return ctx.valor
}
// Só o conteúdo dos slides presentes vai para o arquivo final. O resto não chega à cliente.
const donos={niveisRotulos:['niveis'],niveis:['niveis'],jornada:['jornada'],documentos:['materiais'],busca:['busca'],paginas:['paginas'],bio:['bio'],reel:['reel'],whatsapp:['whatsapp'],atendimento:['atendimento'],investimento:['investimento','oferta']}
function conteudo(lista){
 const ids=new Set(lista.map(s=>s.id)),todo=dados('conteudo.js','conteudo')
 return Object.fromEntries(Object.entries(todo).filter(([k])=>!donos[k]||donos[k].some(id=>ids.has(id))))
}
function navegador(){
 const candidatos=[process.env.CHROME,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',(process.env.LOCALAPPDATA||'')+'/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/microsoft-edge']
 const achado=candidatos.find(c=>c&&fs.existsSync(c))
 if(!achado)throw Error('Chrome ou Edge não encontrado. Informe o caminho na variável CHROME.')
 return achado
}
const arquivoFinal=()=>path.join(saida,cfg.arquivo+'.html')
const arquivoPainel=()=>path.join(saida,'Painel-do-apresentador.html')
module.exports={fs,path,raiz,saida,read,uri,embutir,json,esc,cfg,proposta,campos,preencher,deck,dados,conteudo,navegador,arquivoFinal,arquivoPainel}
