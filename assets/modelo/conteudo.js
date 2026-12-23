// Textos dos slides interativos. Os slides estáticos ficam em slides.html.
// A Helena é fictícia: troque tudo. ${proposta.cliente} usa o nome definido em proposta.json.
const nome=proposta.cliente.split(' ')[0]
const conteudo={
 // Slide "niveis" · até 5 níveis de consciência (Eugene Schwartz)
 niveisRotulos:['Como abrir o Reel','O que destacar na página'],
 niveis:[
  {nome:'Inconsciente',icone:'marcas/eye-off.svg',
   descricao:'Ainda não percebe o que atrapalha os estudos.',
   pensamento:'Se eu ler mais uma vez, eu aprendo.',
   gancho:'Você leu o capítulo. Consegue explicar sem olhar?',
   pagina:'Abrir com uma situação de prova e oferecer uma lista de sinais para observar.'},
  {nome:'Problema',icone:'marcas/goal.svg',
   descricao:'Reconhece a dificuldade, mas ainda não sabe como resolvê-la.',
   pensamento:'Estudei a semana toda e deu branco.',
   gancho:'O que fazer na véspera quando a matéria não fica na cabeça?',
   pagina:'Mostrar como distribuir as revisões e testar a memória antes da prova.'},
  {nome:'Solução',icone:'marcas/lightbulb.svg',
   descricao:'Está comparando caminhos para resolver a dificuldade.',
   pensamento:'Preciso de aula particular ou de um método?',
   gancho:'Quando a aula particular ajuda e quando falta organizar a revisão?',
   pagina:'Comparar formatos de acompanhamento, para quem servem e o que esperar de cada um.'},
  {nome:'Oferta',icone:'marcas/book-open.svg',
   descricao:'Conhece a mentoria e quer entender como funciona.',
   pensamento:'O que acontece no primeiro encontro?',
   gancho:'Como transformar o edital em um plano de oito semanas?',
   pagina:'Apresentar um exemplo de cronograma, as etapas da mentoria e o que levar ao encontro.'},
  {nome:'Decisão',icone:'marcas/circle-check.svg',
   descricao:'Já escolheu o serviço e precisa combinar os detalhes.',
   pensamento:'Tem horário nesta semana?',
   gancho:'Como agendar uma conversa sobre a sua rotina de estudos?',
   pagina:'Deixar o botão de agendamento visível e explicar como confirmar a data pelo WhatsApp.'}
 ],
 // Slide "jornada" · até 3 histórias. Canais com ícone: ver js/cenas/jornada.js.
 // ultimoClique e influencia usam a posição da etapa, contada a partir de 0.
 jornada:[
  {botao:'Instagram',quem:'Lia vai prestar vestibular. O que a convence a contratar uma mentoria?',
   etapas:[
    {canal:'Instagram',acao:'Vê um Reel patrocinado sobre memória.',titulo:'Reconhecimento',detalhe:'Lia estuda todos os dias, mas esquece o conteúdo. Ela salva o vídeo para rever antes do simulado.'},
    {canal:'LinkedIn',acao:'A mãe lê recomendações de coordenadores.',titulo:'Confiança',detalhe:'Os relatos de quem já trabalhou com a mentora dão à família uma ideia de como é o acompanhamento.'},
    {canal:'Google Ads',acao:'Clica em um anúncio de mentoria de estudos.',titulo:'Intenção',detalhe:'Depois do simulado, Lia decide buscar orientação. O anúncio leva direto à página da mentoria.'},
    {canal:'Site',acao:'Confere as etapas e abre o WhatsApp.',titulo:'Contato registrado',detalhe:'A identidade visual lembra o Reel. Lia reconhece a mentora e clica no botão de contato.'},
    {canal:'WhatsApp',acao:'Combina os horários e fecha a mentoria.',titulo:'Contratação',detalhe:'A confirmação vem na conversa. O clique no botão do site, sozinho, ainda não era uma venda.'}
   ],ultimoClique:2,influencia:[0,1,3],motivo:'Lia se identificou com o Reel, a família leu as recomendações e as duas reconheceram a marca no site.'},
  {botao:'Google Ads',quem:'Caio trabalha o dia todo e precisa de um cronograma para o concurso.',
   etapas:[
    {canal:'Google Ads',acao:'Pesquisa “cronograma de estudos” e clica no anúncio.',titulo:'Busca ativa',detalhe:'Caio já sabe o que procura. Encontra a página comparando opções no Google.'},
    {canal:'Site',acao:'Lê o que está incluído e sai sem pedir orçamento.',titulo:'Comparação',detalhe:'Ele quer ver um exemplo de cronograma antes de contratar. A primeira visita termina sem contato.'},
    {canal:'Instagram',acao:'Vê outro anúncio e volta ao site pelo vídeo.',titulo:'Retorno',detalhe:'O vídeo mostra como encaixar revisões em uma rotina de trabalho. Caio clica em “Saiba mais” e volta à página.'},
    {canal:'Formulário',acao:'Solicita um cronograma e aceita a proposta por e-mail.',titulo:'Contratação',detalhe:'O envio do formulário registra o contato. A contratação é confirmada depois, na resposta ao orçamento.'}
   ],ultimoClique:2,influencia:[0,1,2],motivo:'A busca apresentou o serviço, a página explicou a entrega e o vídeo mostrou um exemplo prático.'},
  {botao:'LinkedIn',quem:'Rita, coordenadora pedagógica, procura uma formação para os professores.',
   etapas:[
    {canal:'LinkedIn',acao:'Lê um artigo sobre revisão em sala de aula.',titulo:'Descoberta',detalhe:'Uma colega compartilhou o artigo. Rita reconhece uma dificuldade das turmas da escola.'},
    {canal:'Indicação',acao:'Pede uma referência à diretora de outra escola.',titulo:'Validação',detalhe:'A diretora recomenda o trabalho. Essa conversa particular não aparece no relatório do site.'},
    {canal:'LinkedIn',acao:'Volta ao artigo e abre o programa pelo link.',titulo:'Contato registrado',detalhe:'Rita usa o link do artigo para solicitar uma reunião no site. Essa é a origem registrada no formulário.'},
    {canal:'Reunião',acao:'Discute os desafios dos professores.',titulo:'Diagnóstico',detalhe:'A escola precisa de oficinas curtas, com exemplos de cada disciplina. O formato é ajustado ao calendário.'},
    {canal:'Proposta',acao:'Apresenta o plano à direção e fecha a formação.',titulo:'Aprovação',detalhe:'A proposta detalha as oficinas, os prazos e o investimento. A direção aprova a contratação.'}
   ],ultimoClique:2,influencia:[0,1,3,4],motivo:'A indicação deu segurança à escola. A reunião definiu o formato e a proposta ajudou na aprovação.'}
 ],
 // Slide "materiais" · exatamente 3 folhas
 documentos:[
  {tipo:'Papel timbrado',titulo:'À coordenação pedagógica',linhas:['Agradeço pela conversa sobre os desafios da revisão nas turmas do ensino médio.','O encontro vai abordar o planejamento das aulas, os exercícios de memória e a rotina de estudos.',proposta.cliente]},
  {tipo:'Proposta comercial',titulo:'Formação de professores',linhas:['Oficina de revisão em sala de aula','Planejamento de atividades curtas para cada disciplina','Programa para escolas']},
  {tipo:'Plano de estudos',titulo:'Primeiro mês de revisão',linhas:['Semana 1  ·  Mapear as matérias e o tempo livre.','Semana 2  ·  Testar a memória sem consulta.','Semana 4  ·  Refazer os erros do simulado.']}
 ],
 // Slide "busca" · até 3 buscas. pagina aceita texto, lista (3 itens) ou antesDepois (2 itens).
 busca:[
  {aba:'Mentoria',termo:'como estudar para o vestibular',caminho:'/mentoria',resultado:'Mentoria de estudos',resumo:'Organize as matérias e aprenda a revisar com um plano ajustado à sua rotina.',
   explicacao:'Quem vai fazer prova encontra orientação para montar o cronograma.',
   pagina:{titulo:'Como se preparar para o vestibular?',texto:'Separe as matérias por dificuldade e combine as datas de revisão com a sua mentora.',botao:'Conhecer a mentoria'}},
  {aba:'Escolas',termo:'formação para professores',caminho:'/escolas',resultado:'Oficinas para professores',resumo:'Oficinas para planejar revisões, criar perguntas e acompanhar a turma ao longo do bimestre.',
   explicacao:'A escola vê o que os professores vão praticar nas oficinas e pode pedir uma proposta.',
   pagina:{titulo:'Oficinas para professores',lista:['Planejar revisões','Criar perguntas','Acompanhar a turma'],botao:'Solicitar uma proposta'}},
  {aba:'Cronograma',termo:'cronograma de estudos para concurso',caminho:'/cronograma',resultado:'Cronograma de estudos personalizado',resumo:'Descubra como encaixar as revisões na semana de quem trabalha e estuda.',
   explicacao:'Quem procura um cronograma vê um exemplo de revisão antes de enviar o seu.',
   pagina:{titulo:'Seu cronograma cabe na sua semana?',antesDepois:['Estudar português na segunda','Resolver dez questões de português na segunda e refazer os erros na quinta'],botao:'Solicitar um cronograma'}}
 ],
 // Slide "paginas" · até 3 versões da mesma página
 paginas:[
  {aba:'Problema',pergunta:'“Estudei e deu branco. E agora?”',caminho:'/deu-branco',titulo:'O que fazer depois do branco',texto:'Veja como descobrir o que faltou revisar e retomar o conteúdo antes da próxima prova.',botao:'Ver roteiro de revisão',itens:['Diagnóstico','Exercícios de memória','Próxima revisão']},
  {aba:'Solução',pergunta:'“Preciso de aula ou de mentoria?”',caminho:'/formatos',titulo:'Aula particular ou mentoria?',texto:'A aula explica a matéria. Na mentoria, você organiza a rotina e aprende a revisar com orientação individual.',botao:'Comparar os formatos',itens:['Objetivo','Formato dos encontros','Exemplos práticos']},
  {aba:'Decisão',pergunta:'“Quero começar. Como agendo?”',caminho:'/agendamento',titulo:'Agende sua primeira conversa',texto:'Escolha um horário e traga a data da prova e as matérias que mais preocupam você.',botao:'Consultar horários',itens:['Disponibilidade','Contato','Confirmação']}
 ],
 // Slide "bio" · exatamente 3 opções; a primeira ocupa a linha inteira e mostra o avatar
 bio:{
  opcoes:[
   {botao:'Mentoria<br>de estudos',titulo:'Mentoria de estudos',texto:'Organize as matérias e aprenda a revisar com um plano ajustado à sua rotina.',chamada:'Planejar meus estudos'},
   {botao:'Para<br>escolas',titulo:'Formação de professores',texto:'Oficinas para planejar revisões e acompanhar a turma ao longo do bimestre.',chamada:'Conversar sobre a escola'},
   {botao:'Modelo de<br>cronograma',titulo:'Cronograma de estudos',texto:'Um modelo para distribuir matérias e revisões na semana.',chamada:'Receber o modelo'}
  ],rodape:'Atendimento on-line e presencial'},
 // Slide "reel" · 3 quadros; duracao em milissegundos
 reel:[
  {topo:'Memória',texto:'Você lê, sublinha e esquece tudo na semana seguinte?',duracao:4100},
  {topo:'Na próxima revisão, tente assim',texto:'“O que eu lembro sem abrir o caderno?”',apoio:'Escreva por dois minutos e confira o que faltou.',duracao:5200},
  {topo:'Mentoria de estudos',texto:'Quer montar o seu plano de revisão?',apoio:'Conheça a mentoria pelo link do perfil.',duracao:4100}
 ],
 // Slide "whatsapp"
 whatsapp:[
  {aba:'Mentoria',pergunta:'Meu filho estuda, mas vai mal nas provas. A mentoria ajuda?',resposta:'Podemos começar pela rotina de estudos. Em que ano ele está e qual matéria preocupa mais?',etiqueta:'Mentoria'},
  {aba:'Escolas',pergunta:'Vocês fazem oficinas para professores?',resposta:'Sim. Quantos professores vão participar e o que vocês gostariam de trabalhar com as turmas?',etiqueta:'Escolas'},
  {aba:'Cronograma',pergunta:'Trabalho o dia todo. Dá para montar um cronograma?',resposta:'Sim. Quantas horas por semana você tem livres? Pode enviar também o link do edital.',etiqueta:'Cronograma'}
 ],
 // Slide "atendimento" · menu clicável no celular
 atendimento:{
  saudacao:`Olá! Qual assunto você quer tratar com ${nome}?`,
  opcoes:[
   {nome:'Mentoria',pergunta:'Para qual prova você vai estudar?',respostas:['Vestibular','Concurso público']},
   {nome:'Escolas',pergunta:'O que a escola precisa hoje?',respostas:['Formar professores','Orientar os alunos']},
   {nome:'Cronograma',pergunta:'Quantos dias por semana você estuda?',respostas:['Até três dias','Quatro ou mais']}
  ],
  humano:{botao:`Falar com ${nome}`,mensagem:`Prefiro falar com ${nome}`},
  despedida:`Obrigada! ${nome} vai receber sua mensagem e responder por aqui.`},
 // Slides "investimento" e "oferta". Soma, economia e parcelas são calculadas.
 // Só use a comparação "De / por" se os valores avulsos forem praticados de verdade.
 // Sem plano mensal: mensal:null. Sem parcelamento: parcelas:0. Para "Em até 10×": ate:true.
 investimento:{
  servicos:[
   {nome:'Planejamento e criação das landing pages',valor:2400},
   {nome:'Identidade visual',valor:900},
   {nome:'Instagram, LinkedIn e link da bio',valor:800},
   {nome:'Configuração do WhatsApp Business e automações',valor:650},
   {nome:'Google, acompanhamento de resultados e métricas',valor:450}
  ],
  conjunto:{valor:4200,parcelas:12,condicao:'sem juros no cartão de crédito'},
  mensal:{titulo:'Conteúdo, acompanhamento e gestão de anúncios',valor:890,descricao:'Planejamento editorial, gravação presencial, edição, análise de métricas e gestão das campanhas quando os anúncios começarem.'}
 }
}
