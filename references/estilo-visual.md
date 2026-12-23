# Estilo visual

## Área de desenho

A tela tem 1600 × 900 px e é ampliada ou reduzida por inteiro para caber na janela. Trabalhe em pixels fixos. Margens laterais de 76 px, topo do conteúdo em 156 px, legenda a 100 px da base e rodapé a 34 px.

O cabeçalho mostra logotipo, nome e cargo à esquerda e o capítulo à direita. O rodapé mostra a cliente e a numeração.

## Tipografia

Saans em 400, 500 e 700. Os títulos são grandes, em peso normal e com letras bem próximas. A hierarquia vem do tamanho e da cor, quase nunca do negrito.

| Uso | Tamanho | Espaço entre letras |
|---|---|---|
| Nome na capa | 200 px | -0,064 em |
| Título de capítulo | 121 px | -0,067 em |
| Agradecimento | 152 px | -0,07 em |
| Título de slide | 72 a 85 px | -0,052 em |
| Número em destaque | 115 px | -0,052 em |
| Frase em destaque | 43 a 56 px | -0,047 em |
| Rótulo | 33 a 39 px | -0,034 em |
| Texto | 25 a 31 px | -0,018 a -0,035 em |
| Legenda | 23 px | -0,018 em |

Não use texto abaixo de 22 px fora das simulações, porque ele some em videochamada.

Bodoni Moda, Great Vibes, Bebas Neue, Fraunces, Caveat e Syncopate aparecem somente na parede de assinaturas e nas folhas, representando estudos de marca.

## Cores

| Papel | Cor |
|---|---|
| Fundo escuro | `#090a0d`, `#090d14` |
| Fundo claro | `#f7f8f8` |
| Fundo azul | `#1445f7` |
| Fundo do investimento | `#f2f1ed` |
| Fundo da oferta | `#101211`, com brilho `#242b29` |
| Texto escuro | `#101114` |
| Destaque em fundo claro | `#154bfa` |
| Destaque em fundo escuro | `#80d4ff` |
| Verde de apoio | `#94e7d7`, `#9de8dc`, `#b8edcd` |
| Risco do preço | `#ff575e` |

Cada capítulo tem uma cor própria, usada no número do capítulo, na barra de progresso e em um brilho discreto atrás do objeto. Ela não invade os slides de conteúdo.

Para adaptar à marca de quem apresenta, altere primeiro o azul em `css/tema.css`:

```css
section.white{--key:#0a6b4f}
.blue{background:#0a6b4f}
```

Confira depois os botões e as simulações, que têm azuis próprios.

## Objetos de vidro

São o elemento mais reconhecível. Características comuns:

- um único objeto simples, ligado ao assunto do capítulo;
- vidro ou acrílico espesso, com bordas arredondadas e reflexos claros;
- uma cor dominante, com pequenos desvios de arco-íris nas bordas;
- detalhes internos brancos e opacos, como a seta ou o telefone;
- vista de três quartos, leve inclinação, iluminação de estúdio;
- fundo transparente, sem texto e sem sombra no chão.

Pedido para um gerador de imagens:

> Ícone 3D de [OBJETO], feito de vidro acrílico espesso e translúcido na cor [COR], bordas arredondadas e polidas, refrações internas e reflexos claros de estúdio, leve dispersão prismática nas bordas, detalhes internos em branco fosco, vista de três quartos com leve inclinação, objeto único centralizado e inteiro no quadro, fundo transparente, sem texto, sem sombra no chão. Imagem quadrada, alta resolução.

Mantenha a mesma redação para todos os objetos de uma proposta e troque só objeto e cor. Se o fundo vier preenchido, remova antes de usar. Salve em PNG ou WebP quadrado, de 1200 a 2500 px. A capa usa um objeto maior, cerca de 795 px na tela; os capítulos usam 646 px.

Ideias por área: dente para odontologia, balança para direito, folha para nutrição, planta de casa para arquitetura, halter para academia, prato para restaurante.

## Texto

Frases curtas, na segunda pessoa, com situações reais do público da cliente. Prefira perguntas que ela já ouviu. Identifique simulações na legenda. Cite a fonte de qualquer dado e guarde o contexto dele em `refs`, dentro de `notas.js`.
