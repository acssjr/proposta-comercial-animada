# Fontes, imagens e licenças

| Material | Situação |
|---|---|
| Saans (`fontes/Saans-TRIAL-*`) | Versão de teste de uma fonte comercial. Serve para estudo. Para uso com clientes, compre a licença web ou troque a fonte. A presença dos arquivos aqui não dá direito de uso nem de redistribuição. |
| Bodoni Moda, Great Vibes, Bebas Neue, Fraunces, Caveat, Syncopate | Licença SIL Open Font. O texto de cada licença está em `fontes/` e vai junto no HTML final. |
| Ícones Lucide | Licença em `marcas/LICENSE-Lucide.txt`. |
| Google, Meta, Instagram, LinkedIn e WhatsApp | Marcas de seus donos, usadas para identificar os canais. |
| Capa de *Breakthrough Advertising* | Imagem do livro, usada como referência bibliográfica no slide `niveis`. Confira a permissão antes de publicar. |
| Moldura de notebook e objetos de vidro | Arquivos da apresentação original de Antônio Júnior. |
| `logo-antonio-junior.svg` | Marca pessoal de Antônio Júnior. Use apenas quando ele for o autor. |

## Trocar a Saans

1. Coloque os arquivos WOFF2 em `fontes/`, nos pesos 400, 500 e 700.
2. Em `css/fontes.css`, aponte as três primeiras linhas para eles e mantenha `font-family:Saans`. Esse nome funciona como apelido em todos os estilos.
3. Apague os arquivos `Saans-TRIAL-*` do projeto.
4. Rode `montar.cjs`, `verificar.cjs` e `previas.cjs`. Fontes mais largas exigem títulos menores.

Procure uma grotesca neutra, de letras abertas, que aceite espaço bem justo entre letras. Instrument Sans, Geist e Inter são alternativas de licença aberta. Confirme que há acentos, aspas curvas, travessão e setas.
