# Catálogo de slides

Use o nome da primeira coluna na lista `slides` dos capítulos, em `proposta.json`. `capa`, `indice`, as capas de capítulo e `agradecimento` entram sozinhos.

Os limites valem para os tamanhos de letra do modelo. Ao passar deles, rode `verificar.cjs` e olhe a prévia.

## Interativos

O texto principal fica em `conteudo.js`; título, parágrafo e legenda ficam em `slides.html`. Cada um deles só pode aparecer uma vez na proposta.

| Slide | O que mostra | Chave em `conteudo.js` | Limites |
|---|---|---|---|
| `niveis` | Cinco níveis de consciência, com frase da pessoa, abertura de Reel e conteúdo de página. A seta percorre os níveis. Há também um livro de referência, em `slides.html`. | `niveis`, `niveisRotulos` | até 5 níveis; frase com até 45 letras |
| `jornada` | Linha com os contatos até a compra. Cada seta revela um contato; no fim, compara o relatório de último clique com o que pesou na decisão. | `jornada` | até 3 histórias, 4 ou 5 etapas cada; ação com até 50 letras |
| `identidade` | Três princípios de marca sobre uma parede de assinaturas em movimento, desenhada com o nome da cliente. | nome e assinatura vêm de `proposta.json` | assinatura com até 24 letras |
| `materiais` | Três folhas que trocam de lugar: timbrado, proposta e plano. | `documentos` | exatamente 3 folhas, 3 linhas cada |
| `busca` | Digita uma busca, move o cursor, clica e abre a página. | `busca` | até 3 buscas; `pagina` usa `texto`, `lista` (3 itens curtos) ou `antesDepois` (2 textos) |
| `paginas` | Notebook com três versões da mesma página. | `paginas` | até 3 versões, 3 itens no rodapé |
| `bio` | Celular com link da bio clicável e avatar. | `bio` | exatamente 3 opções |
| `reel` | Vídeo vertical em texto animado. Pode receber um vídeo real pela tecla V. | `reel` | 3 quadros |
| `whatsapp` | Conversa com resposta e etiqueta. A seta troca o exemplo. | `whatsapp` | até 3 exemplos |
| `atendimento` | Celular com menu de atendimento clicável. | `atendimento` | 3 opções, 2 respostas cada |
| `investimento` | Serviços com preço revelado por seta e soma no fim. | `investimento.servicos` | até 5 serviços; com 6, confira o botão |
| `oferta` | Soma riscada, valor do conjunto, economia, parcelas e plano mensal. | `investimento.conjunto`, `investimento.mensal` | economia aparece só se houver diferença; `ate:true` escreve "Em até"; com `mensal:null`, a coluna lista os serviços incluídos |
| `agradecimento` | Logotipo em relevo e lápis que acende os serviços conforme o mouse. | lista em `slides.html`, `.sketch` | até 5 serviços |

`investimento` e `oferta` funcionam em par: a oferta só abre depois da soma, e o valor viaja de um slide para o outro. A `oferta` também funciona sozinha.

## Estáticos

Edite direto em `slides.html`. Estes layouts podem ser copiados com outro `data-slide`.

| Slide | Layout | Bom para |
|---|---|---|
| `posicionamento` | título e duas colunas com ícone, rótulo, frase grande e explicação (`.duo`) | dois públicos, duas dores |
| `google` | fundo azul, lista à esquerda e ficha do Google à direita | presença local |
| `anuncios` | três colunas com ícones em blocos de acrílico (`.media .trio`) | canais, ferramentas |
| `redes` | dois números que giram até parar (`.network b`) | indicadores com fonte conhecida |
| `abordagens` | subtítulo e duas colunas com frases (`.adapt`) | comparar abordagens |
| `publicacao` | texto à esquerda e publicação à direita; aceita vídeo horizontal | exemplo de post |
| `pautas` | três colunas com pergunta grande e convite (`.editor`) | ideias de conteúdo |
| `metricas`, `retorno` | três colunas com ícone, rótulo e texto (`.trio`) | etapas, critérios |
| `prazo` | quatro colunas de cronograma, com número no título (`.timeline`). Para outra quantidade, mude em `css/tema.css`: `.timeline .trio{grid-template-columns:repeat(3,1fr)}` | fases do projeto |
| `responsaveis` | duas colunas (`.terms`) | quem faz o quê |

Blocos comuns: `aside` é a legenda de rodapé; `<b>123</b>` vira contador giratório; `.white` deixa o slide claro e `.blue`, azul.

## Capítulos

```json
{ "id": "web", "titulo": "Web design e|landing pages", "cor": "#99ccff", "arte": "imagens/capa-2.webp", "slides": ["busca", "paginas"] }
```

A barra `|` quebra a linha do título na capa. Cada linha comporta cerca de 14 letras. As artes prontas:

| Arquivo | Objeto | Cor do capítulo |
|---|---|---|
| `capa-0` | alvo com flecha | `#91eed7` |
| `capa-1` | pena de caneta-tinteiro | `#c4b2ff` |
| `capa-2` | janela de navegador com cursor | `#99ccff` |
| `capa-3` | lupa com gráfico | `#ffbb85` |
| `capa-4` | claquete | `#acdeff` |
| `capa-5` | balão de conversa com telefone | `#8bf4c0` |
| `capa-6` | calendário | `#f2cd96` |
| `capa-7` | cartão | `#d8e3de` |

## Campos

`{{cliente}}`, `{{primeiroNome}}`, `{{sobrenome}}`, `{{assinatura}}`, `{{autor}}`, `{{cargo}}`, `{{titulo}}` e `{{ano}}` funcionam em `slides.html`. Em `conteudo.js`, use `${proposta.cliente}` dentro de crases.

Na capa, nome e sobrenome ocupam uma linha cada, com cerca de 9 letras. Para nomes longos, diminua em `css/tema.css`: `.cover h1{font-size:160px}`.

## Atalhos na apresentação

← e → ou espaço navegam. `I` volta ao índice, `F` alterna tela cheia, `V` escolhe vídeos, `Home` e `End` vão às pontas.
