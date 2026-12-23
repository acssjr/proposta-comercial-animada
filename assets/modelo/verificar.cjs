// Confere a proposta montada: campos vazios, sobras do modelo, erros de script,
// texto cortado, texto sobreposto e as trocas de slide. Uso: node verificar.cjs
const p=require('./ferramentas/projeto.cjs'),abrir=require('./ferramentas/janela.cjs')
const modelo=p.cfg.cliente.nome==='Helena Barcelos'
const problemas=[],iguais=[]
// Procura textos da demonstração apenas no que será apresentado.
if(!modelo){
 const {lista}=p.deck(),notas=p.dados('notas.js','notas')
 const trechos=[['proposta.json',p.json(p.cfg)],...lista.map(s=>['slides.html, slide '+s.id,p.preencher(s.html)]),...Object.entries(p.conteudo(lista)).map(([k,v])=>['conteudo.js, '+k,p.json(v)]),...lista.map(s=>['notas.js, '+s.id,p.json(notas[s.id]||'')])]
 for(const [onde,texto] of trechos){
  const m=texto.match(/Helena|Barcelos|mentoria de estudos|vestibular|\bLia\b|\bCaio\b|\bRita\b|4\.850|Seu Nome|Sua especialidade/)
  if(m)problemas.push(onde+' ainda traz o texto do modelo: '+m[0])
 }
 const arquivo=p.path.join(__dirname,'ferramentas/demonstracao.json')
 const demo=new Set(p.fs.existsSync(arquivo)?JSON.parse(p.fs.readFileSync(arquivo,'utf8')):[])
 const olhar=(v,onde)=>typeof v==='string'?demo.has(v)&&iguais.push(onde+': '+v.slice(0,70)):v&&typeof v==='object'&&Object.entries(v).forEach(([k,x])=>olhar(x,onde+'.'+k))
 olhar(p.conteudo(lista),'conteudo')
 const bruto=p.read('slides.html')
 for(const s of lista){
  const fonte=bruto.match(new RegExp('<section[^>]*data-slide="'+s.id+'"[\\s\\S]*?</section>'))
  if(fonte)for(const t of fonte[0].split(/<[^>]*>/))if(demo.has(t.trim()))iguais.push('slides.html, '+s.id+': '+t.trim().slice(0,110))
 }
}
// Roda dentro da página, com um slide aberto.
function medir(){
 const s=document.querySelector('section.active'),esc=document.querySelector('#deck').getBoundingClientRect(),k=esc.width/1600
 const decorativo='.testtype,.sheets,.mac,.phone,.movie,.studio,.depth,.browserStage,[aria-hidden=true],footer,header'
 const caixas=[]
 const w=document.createTreeWalker(s,NodeFilter.SHOW_TEXT)
 while(w.nextNode()){
  const t=w.currentNode,el=t.parentElement
  if(!t.textContent.trim()||el.closest(decorativo)||!el.checkVisibility({opacityProperty:true,visibilityProperty:true}))continue
  const r=document.createRange();r.selectNodeContents(t);const b=r.getBoundingClientRect()
  if(b.width)caixas.push({t:t.textContent.trim().slice(0,50),el,x:(b.left-esc.left)/k,y:(b.top-esc.top)/k,x2:(b.right-esc.left)/k,y2:(b.bottom-esc.top)/k,aside:!!el.closest('section>aside'),botao:!!el.closest('.reveal')})
 }
 const saida=[]
 for(const c of caixas)if(c.x<40||c.x2>1572||c.y2>838)saida.push('passa da margem: '+c.t)
 for(const a of caixas.filter(c=>c.aside||c.botao))for(const c of caixas){
  if(c.el===a.el||(a.aside&&c.aside))continue
  if(c.x<a.x2&&c.x2>a.x&&c.y<a.y2-4&&c.y2>a.y+4)saida.push('sobrepõe "'+a.t+'": '+c.t)
 }
 // Conteúdo cortado dentro de molduras.
 for(const el of s.querySelectorAll('.sheet,.web,.hub,.display,.destinationBody,.chat,.movie,.divider h2 span'))
  if(el.scrollHeight>el.clientHeight+12&&!el.matches('.divider h2 span'))saida.push('não cabe na moldura .'+el.className.split(' ')[0]+' ('+(el.scrollHeight-el.clientHeight)+'px)')
 for(const el of s.querySelectorAll('.sheet')){const f=el.querySelector('.docFoot').getBoundingClientRect(),u=[...el.querySelectorAll('p')].pop().getBoundingClientRect();if(u.bottom>f.top+12&&el.dataset.pos==='0')saida.push('texto alcança o rodapé da folha')}
 const d=s.querySelector('#details'),cta=s.querySelector('#cta');if(d&&cta&&cta.getBoundingClientRect().bottom>d.getBoundingClientRect().top)saida.push('botão do notebook alcança os itens')
 const em=s.querySelector('.destinationBody em'),corpo=em?.previousElementSibling;if(em&&corpo.getBoundingClientRect().bottom>em.getBoundingClientRect().top)saida.push('texto da página de destino alcança o botão')
 return [...new Set(saida)]
}
async function parado(){
 const j=await abrir(p.arquivoFinal(),{largura:1600,altura:900})
 try{
  const n=await j.avaliar('slides.length')
  let voltas=0
  for(;;){
   await j.espera(40)
   const [i,id]=await j.avaliar('[index,slides[index].dataset.slide]')
   const abas=await j.avaliar('(document.querySelectorAll("section.active [data-find],section.active [data-route],section.active [data-doc]")).length')
   for(let a=0;a<Math.max(1,abas);a++){
    if(abas)await j.avaliar('document.querySelectorAll("section.active [data-find],section.active [data-route],section.active [data-doc]")['+a+'].click()')
    for(const m of await j.avaliar('('+medir+')()'))problemas.push('slide '+(i+1)+' '+id+(abas?' (opção '+(a+1)+')':'')+' '+m)
   }
   if(i===n-1)break
   if(++voltas>400){problemas.push('a navegação ficou presa no slide '+id);break}
   await j.avaliar('go(index+1);1')
  }
  problemas.push(...j.erros.map(e=>'erro de script: '+e))
 }finally{await j.fechar()}
}
// Percorre todas as trocas com movimento ligado, nos dois sentidos, e confere a limpeza.
async function movimento(sentido){
 const j=await abrir(p.arquivoFinal(),{semMovimento:false,largura:1280,altura:720})
 try{
  const n=await j.avaliar('slides.length')
  for(let k=0;k<n-1;k++){
   const de=sentido>0?k:n-1-k
   const r=await j.avaliar(`(async()=>{finishCut();index=${de};slides.forEach((s,i)=>s.classList.toggle('active',i===${de}));const s=slides[${de}],t=slides[${de+sentido}];s.classList.add('outgoing');index=${de+sentido};t.classList.add('active');s.classList.remove('active');enter(index,${de});transitionTo(s,t,${sentido>0});const q=document.getAnimations().length;document.getAnimations().forEach(a=>{if(a.effect.getTiming().iterations!==Infinity)a.finish()});await new Promise(r=>setTimeout(r,30));return [q,document.querySelectorAll('.outgoing,.transit,.sceneGround').length,t.dataset.slide]})()`)
   if(r[0]<3)problemas.push('troca para '+r[2]+' quase sem animação')
   if(r[1])problemas.push('troca para '+r[2]+' deixou elementos temporários')
  }
  problemas.push(...j.erros.map(e=>'erro de script: '+e))
 }finally{await j.fechar()}
}
if(!p.fs.existsSync(p.arquivoFinal()))throw Error('Rode antes: node montar.cjs')
Promise.all([parado(),movimento(1),movimento(-1)]).then(()=>{
 const unicos=[...new Set(problemas)]
 if(modelo)console.log('Este ainda é o modelo de demonstração. Troque o conteúdo antes de apresentar.')
 if(iguais.length)console.log('Confira, igual à demonstração:\n'+iguais.map(x=>'  '+x).join('\n'))
 console.log(unicos.length?unicos.map(x=>'• '+x).join('\n')+'\n'+unicos.length+' ponto(s) para revisar':'Tudo certo: textos dentro da tela, navegação e transições sem erros.')
 process.exitCode=unicos.length?1:0
})
