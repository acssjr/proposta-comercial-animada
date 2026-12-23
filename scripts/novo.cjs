// Copia o modelo para uma pasta nova. Uso: node scripts/novo.cjs <pasta-de-destino>
const fs=require('node:fs'),path=require('node:path')
const destino=process.argv[2]&&path.resolve(process.argv[2]),modelo=path.resolve(__dirname,'../assets/modelo')
if(!destino){console.error('Informe a pasta de destino. Exemplo: node scripts/novo.cjs ./proposta-maria');process.exit(1)}
if(fs.existsSync(destino)&&fs.readdirSync(destino).length){console.error('A pasta já tem arquivos: '+destino);process.exit(1)}
fs.cpSync(modelo,destino,{recursive:true,filter:f=>path.relative(modelo,f).split(path.sep)[0]!=='saida'})
// Guarda os textos da demonstração para verificar.cjs apontar o que não foi trocado.
const {dados}=require(path.join(destino,'ferramentas/projeto.cjs')),textos=new Set()
const juntar=v=>typeof v==='string'?v.length>14&&!v.startsWith('marcas/')&&textos.add(v):v&&typeof v==='object'&&Object.values(v).forEach(juntar)
juntar(dados('conteudo.js','conteudo'))
for(const t of fs.readFileSync(path.join(destino,'slides.html'),'utf8').replace(/\r/g,'').split(/<[^>]*>/))if(t.trim().length>14&&!t.trim().startsWith('{{'))textos.add(t.trim())
fs.writeFileSync(path.join(destino,'ferramentas/demonstracao.json'),JSON.stringify([...textos],null,1))
console.log('Projeto criado em '+destino+'\nEdite proposta.json, slides.html, conteudo.js e notas.js. Depois rode: node montar.cjs')
