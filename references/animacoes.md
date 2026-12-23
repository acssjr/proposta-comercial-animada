# Animações

Tudo é feito com CSS e a Web Animations API do navegador. Não há biblioteca externa.

| Arquivo | Papel |
|---|---|
| `js/cortes.js` | troca de slides |
| `js/cenas/*.js` | movimento e interação dentro de cada slide |
| `css/*.css`, blocos `@media(prefers-reduced-motion:no-preference)` | entradas e movimentos contínuos |

## Como acontece uma troca

`transitionTo(from,to,forward)` mantém os dois slides na tela por cerca de meio segundo:

1. o texto antigo sai em conjunto, recortado, em 295 ms;
2. uma camada `.sceneGround` com o fundo do novo slide abre por uma máscara, em 485 ms;
3. o objeto principal do novo slide entra em 700 a 900 ms, vindo de fora ou do lugar de um objeto anterior;
4. título e textos surgem por volta de 335 ms, com desfoque de 9 px que se desfaz;
5. cabeçalho e numeração ficam parados e só mudam de cor.

Ao voltar, a direção se inverte. Se a pessoa avançar rápido, `finishCut()` encerra a troca em andamento e limpa tudo.

### Máscaras

| Nome | Efeito | Onde aparece |
|---|---|---|
| `panel` | cortina lateral | níveis, jornada e padrão |
| `slash` | corte diagonal | materiais, publicação, oferta, agradecimento |
| `lens` | círculo que cresce | busca, Google |
| `card` | cartão que se abre | páginas, bio, reel, atendimento |
| `spine` | abre do centro para os lados | capa, índice, identidade, redes, abordagens, responsáveis |
| `lift` | sobe com cantos arredondados | anúncios, métricas, prazo, investimento |
| `letterbox` | abre do centro para cima e para baixo | posicionamento, pautas, retorno, whatsapp |

As capas de capítulo usam uma sequência própria de oito máscaras, com o objeto chegando de um lado diferente em cada uma.

### Objetos que atravessam os slides

`bridge(destino,origem)` mede dois elementos e faz o novo nascer na posição e no tamanho do antigo. É o recurso mais marcante do estilo:

- a página aberta na busca vira a tela do notebook;
- o objeto da capa do Google vira a ficha da empresa;
- um celular vira outro celular, conversa ou publicação;
- a soma dos serviços vira o valor "De" da oferta, que depois é riscado.

Auxiliares: `take` traz um objeto de fora com leve rotação, `fold` abre como uma página em perspectiva e `lead` anima o elemento e o retira da entrada padrão.

### Escolher a transição de um slide novo

Slides com `.duo`, `.trio` ou `.editor` já recebem uma: duas colunas entram pelos lados; três ou mais, alternadas por cima e por baixo. Para outra máscara, inclua um ramo em `transitionTo`:

```js
}else if(to.matches('.meuslide')){
  mask='lens';wait=55
  if(!bridge(find('.objetoNovo'),from.querySelector('.objetoAntigo')))take(find('.objetoNovo'),680,130,12)
```

Sempre deixe um `take` ou `fold` de reserva, porque o slide anterior muda conforme a ordem escolhida.

## Movimentos dentro dos slides

| Efeito | Tempo | Onde |
|---|---|---|
| Objeto de vidro flutua, sobe 23 px e gira 4° | 5,6 s, vai e volta | capas de capítulo |
| Linhas do título sobem de trás de um recorte | 0,95 s, 0,1 s entre linhas | capas de capítulo |
| Algarismos giram até parar | 0,95 s, 45 ms entre algarismos | todo `<b>` |
| Paredes de assinaturas rolam em sentidos opostos | 42 s e 51 s | identidade |
| Folhas trocam de posição | 0,85 s, a cada 4,2 s | materiais |
| Busca digita, cursor clica, página abre | 31 ms por letra; ciclo de 9,1 s | busca |
| Versão da página troca | a cada 8,2 s | páginas |
| Etapa surge e a linha avança | 0,32 a 0,42 s | jornada |
| Valor sai do desfoque; risco vermelho cruza a soma | 0,41 a 0,55 s | investimento, oferta |
| Logotipo em 28 camadas gira até a frente e recebe brilho | 2,3 s | agradecimento |

Clicar em um botão interrompe o ciclo automático, para que a pessoa controle a demonstração.

## Curvas

- Entrada geral: `cubic-bezier(.23,1,.32,1)`, disponível em `var(--out)`.
- Entrada nas trocas: `cubic-bezier(.18,.85,.23,1)`.
- Máscara do fundo: `cubic-bezier(.72,0,.16,1)`.
- Objeto que atravessa: `cubic-bezier(.52,.02,.12,1)`.
- Saída do texto: `cubic-bezier(.55,0,.32,1)`.

As entradas são rápidas no começo e suaves no fim. Evite molas e quiques.

## Cuidados

- Use `translate`, `scale`, `rotate`, `clip-path` e `opacity`. Animar largura, altura ou posição causa engasgos.
- Mantenha cada troca abaixo de 1 segundo.
- Consulte `motions()` antes de iniciar ciclos ou animações em JavaScript.
- Guarde ciclos em `cycle` e esperas em `typing` ou `frameTimer`. `enter` limpa os três ao trocar de slide.
