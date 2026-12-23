---
name: proposta-comercial-animada
description: Cria propostas comerciais animadas em HTML, em tela cheia, com capas de objetos de vidro 3D, tipografia grande, transições cinematográficas entre slides, simulações interativas (busca no Google, notebook, celular, WhatsApp), preços revelados por etapa e painel do apresentador em segundo monitor. Use sempre que alguém pedir proposta comercial, apresentação de serviços, orçamento apresentado em reunião, pitch para cliente ou deck animado, e também quando pedirem "no estilo das propostas do Antônio Júnior", mesmo sem citar o nome da skill. Não use para arquivos PowerPoint editáveis nem para landing pages com rolagem.
---

# Proposta comercial animada

O resultado é um único arquivo HTML que abre sem internet, com 1600 × 900 de área de desenho, navegação por setas e um painel com as notas de quem apresenta. O motor, os estilos e as imagens já estão prontos em `assets/modelo`. Seu trabalho é trocar o conteúdo e escolher os slides sem perder o estilo.

Escreva o texto dos slides no idioma da pessoa. Requer Node.js 22 ou mais novo e Chrome ou Edge instalado. Não há pacotes para instalar.

## Antes de montar

Descubra, no material que a pessoa já deu, estas informações. Pergunte só o que faltar e mudar a proposta:

- cliente: nome, área, para quem vende e o que quer receber com mais frequência;
- quem apresenta: nome, cargo e logotipo em SVG de uma cor. Sem logotipo, desenhe um monograma simples com a inicial, em um `path` com fundo transparente. O `logo.svg` do modelo é um "R" de exemplo;
- serviços oferecidos, valores, condição do conjunto e plano mensal, se houver;
- prazo e responsabilidades de cada lado.

Não invente preço, número de seguidores, depoimento ou resultado. Um dado inventado em proposta vira promessa. Se faltar, deixe o slide fora ou marque o exemplo como ilustrativo no rodapé. Só use a comparação "De / por" quando os valores avulsos forem praticados de verdade.

## Passo a passo

1. **Crie o projeto** na pasta em que a pessoa trabalha, nunca dentro da skill:

   ```
   node <pasta-da-skill>/scripts/novo.cjs <pasta-do-projeto>
   ```

2. **Escolha os slides.** Leia [references/slides.md](references/slides.md), que mostra o que cada um faz, onde editar e quantos itens comporta. Em `proposta.json`, organize de 1 a 8 capítulos. Os slides que ficarem de fora não vão para o arquivo final. Uma proposta de um ou dois serviços pede menos capítulos: corte o que não ajuda a decidir.

3. **Escreva o conteúdo.**

   | Arquivo | O que contém |
   |---|---|
   | `proposta.json` | cliente, autor, capítulos, ordem dos slides, cores e imagens das capas |
   | `slides.html` | textos dos slides estáticos e a parte fixa dos interativos |
   | `conteudo.js` | textos das simulações, histórias, documentos e preços |
   | `notas.js` | fala, pergunta e lembrete de cada slide para o painel |

   A cliente do modelo, Helena Barcelos, é fictícia. Tudo sobre ela precisa sair, inclusive o subtítulo da capa. Ajuste `agradecimento` a quem fala: "Obrigado,", "Obrigada," ou "Até breve,".

4. **Troque a escultura da capa** (campo `escultura` em `proposta.json`), se ela não tiver relação com a área da cliente. O modelo traz uma cabeça de vidro com cérebro. [references/estilo-visual.md](references/estilo-visual.md) tem a receita dos objetos e o pedido para gerar outros. Sem gerador de imagem, aponte o campo para uma das `imagens/capa-*.webp`, de preferência de um capítulo que não entrou.

5. **Monte e confira:**

   ```
   node montar.cjs
   node verificar.cjs
   node previas.cjs
   ```

   `verificar.cjs` aponta texto cortado ou sobreposto, sobras do modelo, erros de script e falhas nas transições. Corrija e repita até passar. A lista "Confira" mostra textos iguais aos da demonstração. Leia um por um: títulos genéricos podem ficar, mas prazos, suporte de 30 dias, contrato pelo GOV.BR e custos à parte são compromissos e só ficam se quem apresenta confirmar. Depois **olhe as imagens** em `saida/previas`: a verificação automática não julga quebra de linha feia, texto apertado ou imagem errada.

6. **Monte o painel**, se houver reunião: `node painel.cjs`, ou `node painel.cjs --pdf` para gerar também o roteiro impresso. Refaça as prévias antes, porque o painel usa essas fotos.

7. **Entregue** o conteúdo de `saida/`. O painel e o HTML da proposta precisam ficar na mesma pasta. O painel e o PDF trazem notas internas: avise para não enviar à cliente.

## O que sustenta o estilo

Estes pontos fazem a proposta parecer a mesma família. Ao mudar algo, preserve a intenção:

- **Uma ideia por tela.** Título curto e grande, pouco texto, uma demonstração. Se o texto não couber, corte o texto antes de diminuir a letra.
- **Contraste entre capas e conteúdo.** Capas escuras com um objeto de vidro na cor do capítulo; conteúdo claro, escuro ou azul, alternado para dar ritmo.
- **O movimento liga uma tela à outra.** O fundo novo entra recortado, o texto antigo sai junto e um objeto costuma viajar de um slide para o seguinte. Leia [references/animacoes.md](references/animacoes.md) antes de criar ou alterar uma transição.
- **Mostrar em vez de descrever.** A busca digita sozinha, o celular responde ao clique, a soma dos serviços viaja até a oferta e só então é riscada.
- **Preço no fim e por etapas**, para que cada valor seja explicado antes do próximo.
- **Respeito a quem reduz animações.** O modo `prefers-reduced-motion` mostra o estado final de cada cena. Mantenha isso em qualquer efeito novo.

## Ajustes e slides novos

Coloque mudanças de estilo em `css/tema.css`, que carrega por último. Os outros CSS dependem da ordem em que são lidos, e regras posteriores ajustam as anteriores; mexer neles costuma afetar slides distantes.

Para um slide estático novo, copie em `slides.html` uma `section` parecida, dê um `data-slide` único e inclua esse nome em um capítulo. A transição é escolhida pela classe. Para um slide interativo novo, crie também `js/cenas/<nome>.js`, seguindo o contrato descrito em `js/cenas.js`.

## Quem apresenta é o Antônio Júnior

Use no `proposta.json`:

```json
"autor": { "nome": "Antônio Júnior", "cargo": "Product Designer", "logo": "imagens/logo-antonio-junior.svg", "verificado": true }
```

Para qualquer outra pessoa, use o nome e o logotipo dela. O selo de verificado só entra se a pessoa pedir.

## Fontes e imagens

A Saans incluída é a versão de teste, sem licença comercial. Avise isso ao entregar uma proposta para uso real e leia [references/fontes-e-licencas.md](references/fontes-e-licencas.md) para trocar a fonte.
