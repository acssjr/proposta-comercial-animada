// Cada slide interativo registra uma cena. Se o slide não estiver na proposta, a cena é ignorada.
//   entrar(avancando)  roda quando o slide aparece
//   passo(dir)         consome a seta antes de trocar de slide; devolve true se avançou por dentro
//   desvio(avancando)  devolve outro slide quando este ainda não pode ser aberto
//   relato()           texto da etapa atual, enviado ao painel do apresentador
const registro=new Map()
let typing,cycle,frameTimer
const slideDe=id=>slides.find(s=>s.dataset.slide===id)
function cena(id,montar){
 const s=slideDe(id)
 if(s)registro.set(s,montar(s)||{})
}
const motions=()=>!matchMedia('(prefers-reduced-motion:reduce)').matches
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')
function show(el,delay=0){
 if(motions()&&el.closest('section.active'))el.animate([{opacity:0,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:390,delay,fill:'backwards',easing:'ease-out'})
}
// Monta os botões de uma lista e devolve a função que seleciona um deles.
function abas(caixa,chave,nomes,fn){
 caixa.innerHTML=nomes.map((nome,i)=>'<button data-'+chave+'="'+i+'">'+nome+'</button>').join('')
 return ligar(chave,fn)
}
function ligar(chave,fn){
 const botoes=all('[data-'+chave+']')
 function select(i){botoes.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));fn(i)}
 botoes.forEach((b,i)=>b.onclick=()=>{clearInterval(cycle);select(i)})
 select(0)
 return select
}
function passoPorAbas(s,chave,dir){
 const nodes=[...s.querySelectorAll('[data-'+chave+']')]
 const next=nodes.findIndex(b=>b.getAttribute('aria-pressed')==='true')+dir
 if(!nodes[next])return false
 nodes[next].click()
 return true
}
function enter(n,prev){
 clearInterval(cycle);clearTimeout(typing);clearTimeout(frameTimer)
 registro.get(slides[n])?.entrar?.(n>prev)
}
function stepInside(dir){return registro.get(slides[index])?.passo?.(dir)||false}
