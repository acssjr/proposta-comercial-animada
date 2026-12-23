# Proposta comercial animada

Skill para criar propostas comerciais animadas em HTML, no estilo da apresentação feita por Antônio Júnior. Traz fontes, objetos de vidro, ícones, estilos, transições, simulações e o painel do apresentador, com uma cliente fictícia no lugar dos dados reais.

![Capa e slides da demonstração](docs/visao-geral.jpg)

## O que ela entrega

- Um HTML único, que abre sem internet, com até 34 slides no modelo completo.
- Painel para o segundo monitor, sincronizado com os slides, com fala, pergunta e cronômetro.
- Roteiro de apoio em PDF.

## Instalação

Requer Node.js 22 ou mais novo e Chrome ou Edge. O repositório é privado: peça acesso e entre na sua conta do GitHub antes de clonar.

Claude Code, no PowerShell:

```powershell
git clone https://github.com/acssjr/proposta-comercial-animada.git "$env:USERPROFILE/.claude/skills/proposta-comercial-animada"
```

Codex, no PowerShell:

```powershell
git clone https://github.com/acssjr/proposta-comercial-animada.git "$env:USERPROFILE/.codex/skills/proposta-comercial-animada"
```

Abra uma conversa nova e peça, por exemplo:

```text
Use a skill proposta-comercial-animada para criar uma proposta de site e
identidade visual para a nutricionista Marina Alves. O site custa R$ 2.500
e a identidade, R$ 900. Quem apresenta sou eu, Paulo Reis, designer.
```

## Uso sem IA

```powershell
node scripts/novo.cjs ../minha-proposta
```

Na pasta criada, edite `proposta.json`, `slides.html`, `conteudo.js` e `notas.js`. Depois rode, nesta ordem:

| Comando | O que faz |
|---|---|
| `node montar.cjs` | gera o HTML em `saida/` |
| `node verificar.cjs` | procura texto cortado, sobras do modelo e erros |
| `node previas.cjs` | fotografa os slides |
| `node painel.cjs --pdf` | gera o painel e o roteiro em PDF |

## Atalhos

← e → navegam e revelam as etapas. `I` abre o índice, `F` alterna tela cheia, `V` escolhe vídeos, `Home` e `End` vão às pontas.

## Documentação

- [Catálogo de slides](references/slides.md)
- [Animações](references/animacoes.md)
- [Estilo visual](references/estilo-visual.md)
- [Fontes e licenças](references/fontes-e-licencas.md)

A fonte Saans incluída é uma versão de teste. Leia as licenças antes de usar com clientes e mantenha este repositório privado.
