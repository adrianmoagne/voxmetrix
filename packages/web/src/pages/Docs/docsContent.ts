import type { DocCategory, DocPage } from "./docs.types";

export const DOC_CATEGORIES: DocCategory[] = [
	{ id: "introducao", label: "Primeiros Passos" },
	{ id: "estrutura", label: "Estrutura (BLOCKS)" },
	{ id: "componentes", label: "Componentes (CHILDREN)" },
	{ id: "comportamentos", label: "Comportamentos (BEHAVIORS)" },
	{ id: "dados", label: "Dados (DATA)" },
	{ id: "execucao", label: "Execução e Resultados" },
];

export const DOC_PAGES: DocPage[] = [
	// -------------------------------------------------------------------------
	// 1. Primeiros Passos
	// -------------------------------------------------------------------------
	{
		categoryId: "introducao",
		slug: "visao-geral",
		title: "Visão Geral",
		badge: "VoxMetrix",
		summary:
			"VoxMetrix é uma plataforma para criar e aplicar testes perceptivos de fala (MOS, CMOS, XAB, EyetrackingMOS) com rastreamento ocular opcional via webcam.",
		keywords: [
			"visão geral",
			"arquitetura",
			"hierarquia",
			"blocos",
			"etapas",
			"navegador",
			"chrome",
		],
		sections: [
			{
				id: "hierarquia",
				title: "Como um experimento é organizado",
				blocks: [
					{
						type: "paragraph",
						text: "Todo experimento segue a mesma hierarquia: **Projeto → Experimento → Blocos → Etapas**. Um projeto agrupa experimentos relacionados.",
					},
					{
						type: "screenshot",
						screenshot: {
							src: "/docs/visao_geral_projetos.png",
							alt: "Tela My Projects mostrando projetos e o botão Create New",
							caption:
								"Tela inicial My Projects: onde você cria e organiza projetos e experimentos.",
						},
					},
					{
						type: "paragraph",
						text: "Cada experimento é uma sequência de blocos. Cada bloco é uma sequência de etapas (telas, fixação, calibração etc.).",
					},
					{
						type: "screenshot",
						screenshot: {
							src: "/docs/visao_geral_blocos_etapas.png",
							alt: "Aba BLOCKS do editor destacando blocos (Instruções e Avaliação) e suas etapas (Boas-vindas, Calibration, Validation e Tentativa)",
							caption:
								"O editor: barra superior (nome, Run, Save Experiment), navegação lateral (BLOCKS, DATA, RESULTS, SETTINGS) e os blocos com suas etapas. A legenda à direita de cada bloco diz quantas vezes ele roda.",
						},
					},
					{
						type: "paragraph",
						text: "O conteúdo que muda de uma tela para outra (o áudio, a imagem, o texto) pode ser vinculado à **planilha DATA**, em que as telas apontam para colunas da planilha. Assim, uma única tela de avaliação serve para dezenas de estímulos.",
					},
				],
				keyValueTable: {
					headers: ["Área do editor", "Para que serve"],
					rows: [
						["BLOCKS", "Monta a sequência de blocos e etapas e abre o Editor de Tela."],
						["DATA", "Planilha: uma linha por execução de bloco."],
						["RESULTS", "Sessões coletadas dos participantes e exportação em CSV ou JSON."],
						["SETTINGS", "Nome, descrição e atribuição de condições."],
					],
				},
			},
			{
				id: "regra-blocos",
				title: "A regra que explica tudo",
				paragraphs: [
					"**Cada bloco executa uma vez para cada linha da planilha DATA associada a ele.** Se um bloco é repetido 30 vezes na planilha, suas etapas rodam 30 vezes, e em cada vez as colunas vinculadas recebem os valores daquela linha.",
					"Todo bloco novo ganha **1 linha** na planilha, então roda uma vez. A legenda no cartão do bloco mostra isso: **Runs for 1 row**. Blocos de uma linha servem para boas-vindas, instruções, calibração e encerramento. Se você apagar essa linha, a legenda vira **Runs once** e o bloco continua rodando uma vez.",
				],
			},
			{
				id: "vocabulario",
				title: "Vocabulário",
				keyValueTable: {
					headers: ["Termo", "Significado"],
					rows: [
						[
							"Etapa (Step)",
							"Um item dentro de um bloco: Screen, Fixation, Calibration, Validation ou Feedback.",
						],
						[
							"Entity (Child)",
							"Algo visível dentro de uma Screen: Text, AudioPlayer, Image, RatingScale, TextHighlighter, ContinueButton.",
						],
						[
							"Comportamento (Behavior)",
							"Uma regra invisível ligada a uma Screen: quando avançar, cruz de fixação, rastreamento ocular etc.",
						],
						[
							"Vínculo (Binding)",
							"Propriedade de um componente que lê seu valor de uma coluna da planilha.",
						],
					],
				},
				callout: {
					tone: "info",
					title: "Requisito de navegador",
					body: "Edite e aplique experimentos no Google Chrome ou navegadores baseado no Chrome, em computador. Experimentos com rastreamento ocular bloqueiam outros navegadores e exigem webcam.",
				},
			},
		],
	},
	{
		categoryId: "introducao",
		slug: "guia-rapido",
		title: "Guia Rápido: um teste MOS",
		badge: "Tutorial",
		summary:
			"Monte do zero um teste MOS com instruções, avaliação de vários áudios em escala de 1 a 5 e ordem aleatória por participante.",
		keywords: ["tutorial", "guia", "mos", "começar", "passo a passo", "primeiro experimento"],
		sections: [
			{
				id: "resultado-mos",
				title: "O que você vai montar",
				paragraphs: [
					"Um teste perceptivo clássico com dois blocos: primeiro, o participante lê as instruções e clica em **Começar**; depois, ouve cada áudio em ordem aleatória e dá uma nota de 1 a 5.",
				],
				screenshot: {
					src: "/docs/mos_00_resultado.png",
					alt: "Preview da tela Nota mostrando o player de áudio, a escala MOS de 1 a 5 e o contador de progresso",
					caption:
						"Uma tentativa vista pelo participante: player de áudio, escala MOS (liberada assim que o áudio termina) e o contador no canto superior direito.",
				},
			},
			{
				id: "criar",
				title: "1. Crie o projeto e o experimento",
				steps: [
					{
						text: "Em **My Projects**, clique em **Create New**, escreva o nome do projeto (ex.: `Meu projeto`) e clique em **Create**.",
						screenshot: {
							src: "/docs/eyemos_01_novo_projeto.png",
							alt: "Janela New Project com o campo Name preenchido com Meu projeto e o botão Create",
							caption: "A janela New Project. Só o nome é obrigatório.",
						},
					},
					{
						text: "Clique no projeto na lista para abri-lo e depois em **New Experiment**. O editor abre na aba **BLOCKS**.",
						screenshot: {
							src: "/docs/mos_01_abrir_projeto.png",
							alt: "Página do projeto Meu projeto, ainda sem experimentos, com os botões Import e New Experiment",
							caption:
								"A página do projeto. O botão **New Experiment** fica no canto superior direito.",
						},
					},
					{
						text: "Na barra superior, clique no nome `New Experiment` e troque por `Meu primeiro MOS`. Salve com **Save Experiment**; enquanto houver algo por salvar, aparece o aviso **Unsaved changes**.",
						screenshot: {
							src: "/docs/mos_01_nome_experimento.png",
							alt: "Barra superior do editor com o nome Meu primeiro MOS, o aviso Unsaved changes e os botões Run e Save Experiment",
							caption:
								"O editor com o nome já trocado. O aviso **Unsaved changes** some depois de clicar em **Save Experiment**.",
						},
					},
				],
			},
			{
				id: "instrucoes",
				title: "2. Bloco de instruções",
				steps: [
					{
						text: "Clique em **+ Add Block**. Clique no nome `Block 1` e troque por `Instruções`.",
						screenshot: {
							src: "/docs/mos_02a_bloco.png",
							alt: "Aba BLOCKS com o bloco Instruções recém-criado, ainda sem etapas, e o selo Runs for 1 row",
							caption: "O bloco `Instruções` criado e renomeado, ainda vazio.",
						},
					},
					{
						text: "Dentro dele, **+ Add Step → Screen**. O Editor de Tela abre na hora; troque `New Screen` (campo do alto à esquerda) por `Texto inicial`.",
						screenshotLayout: "stack",
						screenshot: [
							{
								src: "/docs/mos_02b_add_step.png",
								alt: "Menu do botão Add Step aberto com as opções Screen, Fixation, Calibration, Validation e Feedback",
								caption: "O menu **+ Add Step**. Escolha **Screen**.",
							},
							{
								src: "/docs/mos_02b_texto_inicial.png",
								alt: "Editor da tela Texto inicial com a grade 3×3 vazia e a aba CHILDREN aberta",
								caption:
									"Após renomear a tela, confira o nome `Texto inicial` no campo à esquerda. A grade ainda está vazia.",
							},
						],
					},
					{
						text: "Na aba **CHILDREN**, clique em **Add Entity** e escolha **Text**. Ele entra na célula do centro e a aba **PROPERTIES** abre: escreva as instruções no campo **TEXT** (ex.: `Você vai ouvir alguns áudios e dar uma nota de 1 a 5 para cada um.`).",
						screenshotLayout: "stack",
						screenshot: [
							{
								src: "/docs/eyemos_04_catalogo.png",
								alt: "Janela Add Entity com Audio Player, Image, Text, Rating Scale, Text Highlighter e Continue Button",
								caption:
									"A janela **Add Entity**, aberta pelo botão **Add Entity** da aba **CHILDREN**. Escolha **Text**.",
							},
							{
								src: "/docs/mos_02c_texto.png",
								alt: "Editor de Tela Texto inicial com o Text na célula central e a aba PROPERTIES mostrando o texto das instruções",
								caption: "O Text na célula do centro, com as instruções no campo **TEXT**.",
							},
						],
					},
					{
						text: "Volte à aba **CHILDREN**, clique em **Add Entity** e escolha **Continue Button**. Ele também entra na célula do centro, abaixo do texto. Em **LABEL**, troque `Continue` por `Começar`.",
						screenshot: {
							src: "/docs/mos_02d_continuar.png",
							alt: "Editor de Tela com Text e ContinueButton empilhados na célula central e LABEL igual a Começar em PROPERTIES",
							caption: "O ContinueButton abaixo do texto, com **LABEL** = `Começar`.",
						},
					},
					{
						text: "Clique em **← Back** (canto superior esquerdo) para voltar à lista de blocos.",
						screenshot: [
							{
								src: "/docs/mos_02e_botao_back.png",
								aspectRatio: 350 / 150,
								alt: "Canto superior esquerdo do Editor de Tela com uma seta vermelha apontando para o botão Back",
								caption: "O botão **← Back**, no canto superior esquerdo.",
							},
							{
								src: "/docs/mos_02e_voltar.png",
								aspectRatio: 1110 / 330,
								alt: "Aba BLOCKS com o bloco Instruções contendo a tela Texto inicial e o selo Runs for 1 row",
								caption: "De volta à lista: o bloco `Instruções` agora tem a tela `Texto inicial`.",
							},
						],
					},
				],
				callout: {
					tone: "info",
					title: "Executa uma vez",
					body: "O VoxMetrix já criou 1 linha para este bloco na planilha (selo **Runs for 1 row** no cartão), por isso ele executa uma única vez. Não é preciso mexer nela.",
				},
			},
			{
				id: "avaliacao-audio",
				title: "3. Bloco de avaliação: adicione o áudio",
				steps: [
					{
						text: "Clique em **+ Add Block** abaixo do primeiro bloco. Clique no nome `Block 2` e troque por `Avaliação`.",
						screenshot: {
							src: "/docs/mos_03a_bloco.png",
							alt: "Aba BLOCKS com os blocos Instruções e Avaliação; Avaliação ainda sem etapas",
							caption: "O segundo bloco, `Avaliação`, criado abaixo de `Instruções`.",
						},
					},
					{
						text: "Dentro de `Avaliação`, **+ Add Step → Screen**. No Editor de Tela, troque `New Screen` por `Nota`.",
						screenshot: {
							src: "/docs/mos_03b_nota.png",
							alt: "Editor de Tela vazio da tela Nota, no bloco Avaliação",
							caption: "A tela `Nota` recém-criada, ainda vazia.",
						},
					},
					{
						text: "Em **CHILDREN → Add Entity**, escolha **Audio Player**. Em **PROPERTIES**, clique no selo **VALUE** ao lado de **AUDIO SOURCE** para trocá-lo por **BINDING** e digite `audio` no campo **Column name**.",
						screenshotLayout: "stack",
						screenshot: [
							{
								src: "/docs/mos_03c_valor_binding.png",
								compact: true,
								alt: "Painel PROPERTIES do AudioPlayer com uma seta vermelha apontando para o selo VALUE ao lado de AUDIO SOURCE",
								caption:
									"Clique no selo **VALUE** ao lado de **AUDIO SOURCE** para trocá-lo por **BINDING**.",
							},
							{
								src: "/docs/mos_03_audio.png",
								alt: "Tela Nota com AudioPlayer na célula central e AUDIO SOURCE em BINDING apontando para a coluna audio",
								caption:
									"AudioPlayer na tela Nota com AUDIO SOURCE em BINDING, lendo a coluna `audio` da planilha.",
							},
						],
					},
				],
			},
			{
				id: "avaliacao-escala",
				title: "4. Adicione a escala MOS",
				steps: [
					{
						text: "Volte à aba **CHILDREN**, clique em **Add Entity** e escolha **Rating Scale**. Ela entra na célula do centro, abaixo do player. Em **PROMPT**, escreva `Qual a qualidade deste áudio?`.",
						screenshot: {
							src: "/docs/mos_04a_escala.png",
							alt: "Tela Nota com AudioPlayer e RatingScale na célula central e PROMPT preenchido em PROPERTIES",
							caption: "A RatingScale abaixo do player, com o **PROMPT** preenchido.",
						},
					},
					{
						text: "Em **SCALE**, as opções vêm com valor e rótulo de `1` a `5`. Troque só os rótulos (o campo da direita) por `1 - Ruim`, `2 - Pobre`, `3 - Razoável`, `4 - Bom` e `5 - Excelente`. Depois, preencha **CONFIRM BUTTON** (ex.: `Confirmar`) e **LOCKED HINT** (ex.: `Ouça o áudio até o fim`).",
						screenshot: {
							src: "/docs/mos_04_escala.png",
							alt: "Tela Nota com AudioPlayer e RatingScale na célula central e PROPERTIES com os rótulos MOS preenchidos",
							caption: "Os rótulos MOS, `Confirmar` e `Ouça o áudio até o fim` preenchidos.",
						},
					},
				],
				callout: {
					tone: "tip",
					title: "A nota só libera depois do áudio",
					body: "A RatingScale fica bloqueada até todos os áudios da tela terminarem de tocar. Não é preciso configurar nada para isso.",
				},
			},
			{
				id: "avaliacao-comportamentos",
				title: "5. Ative os comportamentos",
				steps: [
					{
						text: "Ainda na tela `Nota`: **(1)** abra a aba **BEHAVIORS** e clique em **Advance Rule**. **(2)** A aba **PROPERTIES** abre sozinha: em **WHEN**, escolha **Responses Complete**. Assim a tela avança assim que a nota for confirmada.",
						screenshotLayout: "stack",
						screenshot: [
							{
								src: "/docs/mos_05a_advance_rule.png",
								alt: "Aba BEHAVIORS com a opção Advance Rule destacada em vermelho",
								caption:
									"**(1)** Em **BEHAVIORS**, clique em **Advance Rule**, a segunda opção da lista.",
								compact: true,
							},
							{
								src: "/docs/mos_05a_avanco.png",
								alt: "Editor da tela Nota com marcador 1 na aba BEHAVIORS e marcador 2 no campo WHEN, preenchido com Responses Complete",
								caption:
									"**(2)** Em **PROPERTIES**, confira se **WHEN** está em **Responses Complete**.",
							},
						],
					},
					{
						text: "Opcional: volte à aba **BEHAVIORS** e clique em **Audio Progress** para o participante ver o progresso no canto da tela (em **PROPERTIES**, você pode trocar **LABEL** para `Áudio`).",
						screenshot: {
							src: "/docs/mos_05_comportamentos.png",
							alt: "Aba BEHAVIORS com Advance Rule e Audio Progress ativos e suas propriedades ao lado",
							caption:
								"Da esquerda para a direita: BEHAVIORS com os dois comportamentos ativos (ponto verde), Advance Rule em Responses Complete e Audio Progress com LABEL = `Áudio`.",
						},
					},
					{
						text: "Clique em **← Back** para voltar à lista de blocos.",
						screenshot: {
							src: "/docs/mos_05c_voltar.png",
							alt: "Aba BLOCKS com Instruções (tela Texto inicial) e Avaliação (tela Nota), cada um com Runs for 1 row",
							caption:
								"Os dois blocos com suas telas. `Avaliação` ainda roda 1 vez: as linhas vêm na planilha.",
						},
					},
				],
			},
			{
				id: "dados",
				title: "6. Preencha a planilha",
				steps: [
					{
						text: "Abra a aba **DATA** na navegação lateral. Já há duas linhas, uma por bloco (veja a coluna `block`).",
						screenshot: {
							src: "/docs/mos_06a_planilha.png",
							alt: "Aba DATA com duas linhas, uma para Instruções e outra para Avaliação, e SHUFFLE desligado",
							caption: "A planilha inicial: uma linha por bloco.",
						},
					},
					{
						text: "Clique no **+** à direita do último cabeçalho, digite `audio` e tecle **Enter** para criar a coluna.",
						screenshot: {
							src: "/docs/mos_06b_coluna.png",
							alt: "Aba DATA com a coluna audio criada e vazia nas duas linhas",
							caption: "A coluna `audio` criada, ainda vazia.",
						},
					},
					{
						text: "Escolha **apenas uma opção** para preencher a coluna `audio`. Se você tem links externos, vá para o passo 4. **Opção A — Biblioteca Medias.** Passe o mouse no cabeçalho `audio` e clique no ícone de imagem. Na janela **Fill column with media**, escolha `Avaliação` em **Block**, clique nos áudios na ordem desejada (um número mostra a ordem) e clique em **Fill N rows**. O VoxMetrix cria as linhas que faltarem em `Avaliação`. Continue no passo 5 desta seção.",
						screenshot: {
							src: "/docs/mos_06c_midia.png",
							alt: "Janela Fill column with media com Block em Avaliação, quatro áudios numerados de 1 a 4 e o botão Fill 4 rows",
							caption: "A janela **Fill column with media**: os números mostram a ordem escolhida.",
						},
					},
					{
						text: "**Opção B — Links externos.** Clique em **+ Add trial** até ter uma linha de `Avaliação` por áudio, confira a coluna `block` de cada linha nova e cole uma URL por linha na coluna `audio`.",
						screenshot: {
							src: "/docs/mos_06d_urls.png",
							alt: "Aba DATA com a linha 1 de Instruções sem áudio e as linhas 2 a 5 de Avaliação com uma URL cada na coluna audio",
							caption:
								"Os links da imagem são ilustrativos. Use links diretos para os seus áudios e teste se eles abrem em uma janela anônima.",
						},
					},
					"Deixe vazia a célula `audio` da linha de `Instruções`: aquele bloco não tem player.",
					{
						text: "Em **SHUFFLE**, no topo da aba, escolha **Within group** para que cada participante ouça os áudios em uma ordem diferente.",
						screenshot: {
							src: "/docs/mos_06_planilha.png",
							alt: "Aba DATA com SHUFFLE em Within group, linha 1 de Instruções e linhas 2 a 5 de Avaliação preenchidas na coluna audio",
							caption:
								"A planilha pronta com SHUFFLE em Within group: linha 1 para Instruções e 4 tentativas para Avaliação.",
						},
					},
				],
				callout: {
					tone: "warning",
					title: "Em qual bloco o + Add trial coloca a linha",
					body: "A linha nova vai para o bloco selecionado na aba BLOCKS, ou seja, o último bloco em que você clicou. Se ela aparecer com `Instruções`, troque para `Avaliação` no seletor da coluna `block`.",
				},
			},
			{
				id: "testar",
				title: "7. Confira, teste e compartilhe",
				steps: [
					{
						text: "Volte à aba **BLOCKS** e confira os selos: `Instruções` deve mostrar **Runs for 1 row** e `Avaliação`, **Runs for N rows** (uma por áudio).",
						screenshot: {
							src: "/docs/mos_07_blocos_final.png",
							alt: "Aba BLOCKS final de Meu primeiro MOS mostrando Instruções (Runs for 1 row) e Avaliação (Runs for 4 rows)",
							caption:
								"Experimento completo na aba BLOCKS: Instruções roda 1 vez e Avaliação roda 1 vez para cada áudio da planilha.",
						},
					},
					{
						text: "Antes de testar, clique em **Save Experiment** e espere o aviso **Unsaved changes** desaparecer. Assim, se um áudio não carregar, você poderá recarregar a página sem perder as alterações.",
						screenshot: {
							src: "/docs/mos_07c_salvo.png",
							alt: "Barra superior do editor de Meu primeiro MOS sem o aviso Unsaved changes",
							caption: "Depois de salvar, o aviso **Unsaved changes** some.",
						},
					},
					{
						text: "Clique em **Run** e, na tela **Welcome to the Experiment**, clique em **Next** para ver as instruções. As respostas do teste não são salvas.",
						screenshot: {
							src: "/docs/mos_07b_run.png",
							alt: "Tela de instruções no modo Run, com o texto das instruções e o botão Começar",
							caption:
								"Na tela `Texto inicial`, clique em **Começar**. Ouça cada áudio até o fim e confirme a nota. Ao ver **Preview Complete**, clique em **Back to Editor**.",
						},
					},
					{
						text: "Clique na seta com o nome do projeto (`← Meu projeto`, no canto superior esquerdo) para voltar à lista de experimentos. Abra o menu **⋯** do experimento, escolha **Invite Participants** e clique em **Copy Link**.",
						screenshot: {
							src: "/docs/mos_07d_convite.png",
							alt: "Janela Invite Participants com o link do experimento e os botões Open Link e Copy Link",
							caption:
								"A janela **Invite Participants**. **Copy Link** copia o endereço para enviar aos participantes.",
						},
					},
					{
						text: "Depois das primeiras sessões, veja e exporte as respostas na aba **RESULTS**.",
						screenshot: {
							src: "/docs/mos_07e_resultados.png",
							alt: "Aba RESULTS ainda vazia com a mensagem No results yet",
							caption: "A aba **RESULTS** antes da primeira sessão. As respostas aparecem aqui.",
						},
					},
				],
			},
		],
	},
	{
		categoryId: "introducao",
		slug: "guia-eyetracking-mos",
		title: "Guia Rápido: um teste EyetrackingMOS",
		badge: "Tutorial",
		summary:
			"Monte seu primeiro teste com rastreamento ocular, clique a clique: o participante ouve 4 vozes e, para cada uma, olha para a imagem do humano ou do robô.",
		keywords: [
			"tutorial",
			"eyetracking mos",
			"eyemos",
			"eye tracking",
			"rastreamento ocular",
			"humano",
			"robô",
			"calibração",
			"webcam",
			"passo a passo",
			"primeiro experimento",
		],
		sections: [
			{
				id: "resultado-eyemos",
				title: "O que você vai montar",
				paragraphs: [
					"Um teste curto com duas partes. Primeiro, o participante lê as instruções e calibra a câmera. Depois, em cada tentativa, ele olha para uma cruz, ouve uma voz e olha para a imagem que combina com ela: o humano ou o robô. A webcam registra para onde ele olhou.",
				],
				screenshot: {
					src: "/docs/eyemos_00_resultado.png",
					alt: "Uma tentativa: primeiro a cruz de fixação, depois as imagens do robô e do humano",
					caption:
						"Uma tentativa vista pelo participante: a cruz de fixação e, 3 segundos depois, as duas imagens com o áudio tocando.",
				},
				bullets: [
					"**Você vai precisar de:** os links de 4 áudios (ex.: 2 vozes naturais e 2 sintéticas) e de duas imagens (humano e robô).",
					"**O participante vai precisar de:** um computador com webcam e o Google Chrome ou o Microsoft Edge.",
					"**Nomes usados neste guia:** bloco `Instruções` com a tela `Boas-vindas`, e bloco `Avaliação` com a tela `Tentativa`. O VoxMetrix cria tudo com nomes genéricos (`Block 1`, `New Screen`); cada passo diz onde renomear.",
				],
				callout: {
					tone: "tip",
					title: "Prefere começar pelo exemplo pronto?",
					body: "[Baixe o exemplo deste guia](/docs/eyetracking-mos-simples.experiment.json) e use **Import** na página do seu projeto. Ele abre exatamente como nas imagens abaixo.",
				},
			},
			{
				id: "projeto-eyemos",
				title: "1. Crie um projeto",
				steps: [
					"No menu lateral, clique em **Projects**.",
					{
						text: "Clique em **Create New**. Na janela **New Project**, escreva um nome (ex.: `Meu projeto`).",
						screenshot: {
							src: "/docs/eyemos_01_novo_projeto.png",
							alt: "Janela New Project com o campo Name preenchido e o botão Create",
							caption: "A janela New Project. Só o nome é obrigatório.",
						},
					},
					"Clique em **Create** e, na lista de projetos, clique no nome do projeto para abri-lo.",
				],
			},
			{
				id: "experimento-eyemos",
				title: "2. Crie o experimento",
				steps: [
					"Na página do projeto, clique em **New Experiment**. O editor abre direto, na aba **BLOCKS**.",
					"No alto, ao lado de `← Meu projeto`, está o nome `New Experiment`. Clique nele e troque por `Meu primeiro EyetrackingMOS`.",
				],
				screenshot: {
					src: "/docs/eyemos_02_experimento.png",
					alt: "Editor vazio com o nome do experimento no alto e o botão Add Block",
					caption:
						"O editor de um experimento novo: o nome fica no alto e a área BLOCKS começa vazia, só com o botão Add Block.",
				},
				callout: {
					tone: "warning",
					title: "Salve com frequência",
					body: "Nada é salvo sozinho. O aviso **Unsaved changes** no alto lembra que há alterações. Clique em **Save Experiment**.",
				},
			},
			{
				id: "bloco-instrucoes-eyemos",
				title: "3. Crie o bloco Instruções",
				steps: [
					"Clique em **+ Add Block**. Aparece um bloco chamado `Block 1`.",
					"Clique no nome `Block 1` e troque por `Instruções`.",
					{
						text: "Dentro do bloco, clique em **+ Add Step**. Abre um menu com os tipos de etapa.",
						screenshot: {
							src: "/docs/eyemos_03_bloco_instrucoes.png",
							alt: "Bloco Instruções com o menu Add Step aberto: Screen, Fixation, Calibration, Validation e Feedback",
							caption:
								"O bloco já renomeado para Instruções e o menu Add Step aberto. Screen é uma tela que você monta; as outras etapas são prontas.",
						},
					},
					"Escolha **Screen**. O Editor de Tela abre na mesma hora (próximo passo).",
				],
			},
			{
				id: "tela-boas-vindas-eyemos",
				title: "4. Renomeie a tela para Boas-vindas e adicione um componente",
				steps: [
					"No Editor de Tela, o campo do alto à esquerda mostra `New Screen`. Clique nele e troque por `Boas-vindas`.",
					{
						text: "A tela é uma grade de 3x3 células. Para adicionar algo, use o painel da direita: aba **CHILDREN** → **Add Entity**.",
						screenshot: {
							src: "/docs/eyemos_04_catalogo.png",
							alt: "Janela Add Entity com Audio Player, Image, Text, Rating Scale, Text Highlighter e Continue Button",
							caption:
								"A janela Add Entity, aberta pelo botão Add Entity da aba CHILDREN. É aqui que você escolhe cada componente da tela.",
						},
					},
					"Na janela **Add Entity**, escolha **Text**.",
					"O componente aparece na célula do centro e já fica selecionado, com suas opções na aba **PROPERTIES**.",
					"Para mudar o componente de lugar, com ele selecionado, clique em uma célula vazia (ela aparece tracejada, com um **+**). Clique na célula do meio, no alto.",
				],
			},
			{
				id: "instrucoes-texto-eyemos",
				title: "5. Escreva as instruções",
				steps: [
					"Com o Text do alto selecionado, escreva `Bem-vindo(a)!` no campo **TEXT** e coloque `28` em **FONT SIZE**.",
					"Adicione outro **Text** (**CHILDREN** → **Add Entity** → **Text**) e deixe-o na célula do centro. Em **TEXT**, escreva a tarefa. Por exemplo: `Para cada voz, olhe para a imagem que combina com ela: o humano ou o robô. Antes de cada áudio, olhe para a cruz no centro da tela.` Use `20` em **FONT SIZE**.",
					{
						text: "Volte à aba **CHILDREN**, clique em **Add Entity → Continue Button** e mova-o para a célula do meio, embaixo. Em **LABEL**, escreva `Começar`.",
						screenshot: {
							src: "/docs/eyemos_05_boas_vindas.png",
							alt: "Tela Boas-vindas com um Text no alto, um Text no centro e o ContinueButton embaixo; PROPERTIES mostra LABEL = Começar",
							caption:
								"A tela Boas-vindas pronta: título no alto, tarefa no centro e o botão embaixo, selecionado, com LABEL = Começar.",
						},
					},
					"Clique em **← Back** (no alto, à esquerda) para voltar aos blocos.",
				],
				callout: {
					tone: "tip",
					title: "Destaque palavras",
					body: "No campo TEXT, escrever uma palavra entre dois asteriscos de cada lado a deixa em negrito para o participante.",
				},
			},
			{
				id: "calibracao-eyemos",
				title: "6. Adicione a calibração",
				steps: [
					"De volta aos blocos, clique em **+ Add Step** no bloco `Instruções` e escolha **Calibration**.",
					"Clique de novo em **+ Add Step** e escolha **Validation**.",
					"Confira: o bloco tem `Boas-vindas`, `Calibration` e `Validation`, nesta ordem. Calibration e Validation não têm nada para configurar.",
				],
				screenshot: {
					src: "/docs/eyemos_06_calibracao.png",
					alt: "Bloco Instruções com Boas-vindas, Calibration e Validation",
					caption: "O bloco Instruções completo.",
				},
				callout: {
					tone: "info",
					title: "O que o participante faz na calibração",
					body: "Ele permite o acesso à câmera e olha para 5 pontos na tela, para o sistema aprender a ler o olhar dele. A validação confere o resultado e, se não estiver bom, repete a calibração sozinha.",
				},
			},
			{
				id: "audio-eyemos",
				title: "7. Crie o bloco Avaliação e a tela Tentativa",
				steps: [
					"Clique em **+ Add Block** (abaixo do bloco Instruções). Troque o nome `Block 2` por `Avaliação`.",
					"No bloco `Avaliação`, clique em **+ Add Step** → **Screen**. No Editor de Tela, troque `New Screen` por `Tentativa`.",
					"Adicione um **Audio Player** (**CHILDREN** → **Add Entity** → **Audio Player**) e mova-o para a célula do meio, no alto.",
					"Em **AUDIO SOURCE**, clique no selo **VALUE** à direita: ele vira **BINDING**. Agora digite `audio` no campo **Column name**. Isso diz à tela para pegar o áudio da coluna `audio` da planilha (passo 10).",
					"Marque **AUTOPLAY** (o áudio toca sozinho) e **HIDDEN** (o player fica invisível).",
				],
				screenshot: {
					src: "/docs/eyemos_07_audio.png",
					alt: "Tela Tentativa com o AudioPlayer no alto; PROPERTIES com AUDIO SOURCE em BINDING = audio, AUTOPLAY e HIDDEN marcados",
					caption:
						"O Audio Player no alto da tela Tentativa: AUDIO SOURCE com o selo BINDING e a coluna audio, AUTOPLAY e HIDDEN marcados.",
				},
			},
			{
				id: "imagens-eyemos",
				title: "8. Adicione as duas imagens",
				steps: [
					"Volte à aba **CHILDREN**, clique em **Add Entity → Image** e mova-o para a célula do meio à esquerda.",
					"Em **IMAGE SOURCE**, clique em **VALUE** para trocar para **BINDING** e digite `imagem_humano` no campo **Column name**.",
					"Volte à aba **CHILDREN**, clique em **Add Entity → Image**, mova-o para a célula do meio à direita, troque **IMAGE SOURCE** para **BINDING** e digite `imagem_robo` no campo **Column name**.",
				],
				screenshot: {
					src: "/docs/eyemos_08_imagens.png",
					alt: "Tela Tentativa com AudioPlayer no alto e duas Images nas laterais; PROPERTIES com IMAGE SOURCE em BINDING = imagem_robo",
					caption:
						"A tela Tentativa com as duas imagens. A da direita está selecionada: IMAGE SOURCE em BINDING, coluna imagem_robo.",
				},
			},
			{
				id: "behaviors-eyemos",
				title: "9. Ative os comportamentos",
				paragraphs: [
					"Ainda na tela `Tentativa`, abra a aba **BEHAVIORS**. Clicar em um comportamento cinza o ativa (ele ganha um ponto verde) e abre suas opções em **PROPERTIES**. Para ativar o próximo, volte à aba **BEHAVIORS**.",
				],
				keyValueTable: {
					headers: ["Comportamento", "O que fazer"],
					rows: [
						[
							"Fixation Gate",
							"Só ativar: já vem com **DURATION (MS)** = `3000` (a cruz aparece por 3 segundos).",
						],
						[
							"Eye Tracking",
							"Ativar e mudar **START ON** para **Screen Enter**. Manter **STOP ON** em **Audio End**. Marcar **HIDE CURSOR**.",
						],
						[
							"Advance Rule",
							"Ativar e mudar **WHEN** para **Audio Ended** (a tela avança quando o áudio acaba).",
						],
						[
							"Shuffle Stimuli",
							"Ativar e, em **ENTITIES TO SHUFFLE**, marcar as duas **Image**. Deixar o **AudioPlayer** desmarcado. Assim o lado do humano e do robô é sorteado a cada tentativa.",
						],
					],
				},
				screenshot: {
					src: "/docs/eyemos_09_comportamentos.png",
					alt: "Aba BEHAVIORS e as propriedades de Fixation Gate, Eye Tracking, Advance Rule e Shuffle Stimuli",
					caption:
						"Da esquerda para a direita: a lista com os 4 comportamentos ativos (ponto verde) e as opções de Fixation Gate, Eye Tracking, Advance Rule e Shuffle Stimuli.",
				},
				callout: {
					tone: "info",
					title: "Quando terminar",
					body: "Clique em **← Back** para voltar aos blocos e depois em **Save Experiment**.",
				},
			},
			{
				id: "planilha-eyemos",
				title: "10. Preencha a planilha",
				paragraphs: [
					"Abra a aba **DATA** no menu da esquerda do editor. Ela já tem 2 linhas: o VoxMetrix cria uma linha para cada bloco novo. Deixe a linha do bloco `Instruções` como está: ela só faz o bloco rodar uma vez.",
				],
				steps: [
					"Clique no **+** à direita do cabeçalho, digite `audio` e tecle **Enter**. Repita para criar `imagem_humano`, `imagem_robo` e `voz`.",
					"Clique em **+ Add trial** 3 vezes, para ter 4 linhas do bloco `Avaliação` (uma por áudio).",
					"Confira a coluna **block** de cada linha nova e escolha `Avaliação` se estiver com outro bloco.",
					"Nas 4 linhas de `Avaliação`, cole o link de cada áudio em `audio` e repita os links das imagens em `imagem_humano` e `imagem_robo`.",
					"Em `voz`, anote o tipo de cada áudio (`Natural` ou `Sintética`). O participante não vê essa coluna, mas ela vai para os resultados.",
					"No alto, em **SHUFFLE**, escolha **Within group** para cada participante ouvir os áudios em uma ordem diferente.",
				],
				screenshot: {
					src: "/docs/eyemos_10_planilha.png",
					alt: "Aba DATA com a linha de Instruções e quatro linhas de Avaliação com audio, imagem_humano, imagem_robo e voz",
					caption:
						"A planilha pronta: a linha 1 é do bloco Instruções; as linhas 2 a 5 são as 4 tentativas do bloco Avaliação.",
				},
				callout: {
					tone: "warning",
					title: "Atenção ao bloco das linhas novas",
					body: "O **+ Add trial** cria a linha no último bloco que você selecionou, que pode ser `Instruções`. Se uma linha nova ficar no bloco errado, o participante verá a tela de boas-vindas de novo em vez de uma tentativa.",
				},
			},
			{
				id: "testar-eyemos",
				title: "11. Confira, teste e compartilhe",
				steps: [
					{
						text: "Clique em **Save Experiment** e volte à aba **BLOCKS**. O bloco `Avaliação` deve mostrar **Runs for 4 rows**.",
						screenshot: {
							src: "/docs/eyemos_11_blocos_final.png",
							alt: "Aba BLOCKS final: Instruções com Boas-vindas, Calibration e Validation (Runs for 1 row); Avaliação com Tentativa (Runs for 4 rows)",
							caption:
								"O experimento completo. O selo à direita de cada bloco mostra quantas vezes ele roda: Instruções uma vez, Avaliação uma vez por áudio.",
						},
					},
					"Clique em **Run** para fazer o teste completo como participante, com calibração. Nada é gravado nesse modo.",
					"Clique em `← Meu projeto` (canto superior esquerdo) para voltar à página do projeto, abra o menu **⋯** do experimento, escolha **Invite Participants** e clique em **Copy Link** para enviar aos participantes.",
					"Depois das primeiras sessões, abra a aba **RESULTS** e exporte em **JSON**: lá estão o olhar de cada tentativa e o lado em que cada imagem apareceu.",
				],
				callout: {
					tone: "warning",
					title: "Peça ao participante para não recarregar a página",
					body: "A calibração se perde ao recarregar. Se isso acontecer, o VoxMetrix pede uma nova calibração antes de continuar.",
				},
			},
			{
				id: "proximos-eyemos",
				title: "Próximos passos",
				paragraphs: ["Quando o teste básico estiver funcionando, você pode:"],
				bullets: [
					"**Adicionar treino:** crie no bloco `Instruções` uma tela igual à `Tentativa`, com links fixos (VALUE) e sem Eye Tracking, para o participante praticar.",
					"**Recalibrar em testes longos:** crie um bloco com Screen + Calibration + Validation e coloque linhas dele no meio da planilha, marcadas como `fixed`. Veja [Planilha e Aleatorização](/docs/dados/planilha).",
					"**Dividir participantes em grupos:** veja [Condições](/docs/dados/condicoes).",
					"**Entender cada opção do rastreamento:** veja [Eye Tracking](/docs/comportamentos/eye-tracking).",
					"**Ver um estudo completo:** o experimento do estudo Tagarela está em `experiments/tagarela/EyeMOS.experiment.json` no repositório.",
				],
			},
		],
	},
	{
		categoryId: "introducao",
		slug: "guia-xab",
		title: "Guia Rápido: um teste XAB",
		badge: "Tutorial",
		summary:
			"Monte um teste XAB: o participante ouve uma referência X e duas amostras, A e B, e escolhe qual delas é mais semelhante a X. Qual sistema toca em A e qual toca em B é sorteado a cada tentativa.",
		keywords: [
			"tutorial",
			"xab",
			"abx",
			"comparação",
			"preferência",
			"referência",
			"similaridade",
			"shuffle stimuli",
			"passo a passo",
			"primeiro experimento",
		],
		sections: [
			{
				id: "resultado-xab",
				title: "O que você vai montar",
				paragraphs: [
					"Um teste de comparação com dois blocos. Primeiro, o participante lê as instruções e clica em **Começar**. Depois, em cada tentativa, ele ouve a referência **X** (ex.: a voz natural) e duas amostras, **A** e **B** (ex.: a mesma frase gerada por dois sistemas), e escolhe qual amostra soa mais parecida com X.",
					"A cada tentativa, o VoxMetrix sorteia qual sistema toca em **A** e qual toca em **B**. Assim, uma tendência a escolher sempre a mesma posição não favorece nenhum dos sistemas.",
				],
				screenshot: {
					src: "/docs/xab_00_resultado.png",
					alt: "Preview da tela Comparação com os players X, A e B empilhados no centro e a escala A/B logo abaixo",
					caption:
						"Uma tentativa vista pelo participante: X, A e B empilhados no centro e a escala de resposta logo abaixo, liberada depois que os três áudios terminam.",
				},
				bullets: [
					"**Você vai precisar de:** para cada frase, 3 links de áudio: a referência X e as amostras dos dois sistemas comparados.",
					"**Nomes usados neste guia:** bloco `Instruções` com a tela `Boas-vindas`, e bloco `Avaliação` com a tela `Comparação`. Na planilha, as colunas `x`, `sistema_1` e `sistema_2`.",
				],
				callout: {
					tone: "tip",
					title: "Prefere começar pelo exemplo pronto?",
					body: "[Baixe o exemplo deste guia](/docs/xab-simples.experiment.json) e use **Import** na página do seu projeto. Ele já vem com 4 comparações e abre exatamente como nas imagens abaixo.",
				},
			},
			{
				id: "criar-xab",
				title: "1. Crie o projeto e o experimento",
				steps: [
					{
						text: "Em **Projects**, clique em **Create New** e escreva o nome do projeto (ex.: `Meu projeto`).",
						screenshot: {
							src: "/docs/eyemos_01_novo_projeto.png",
							alt: "Janela New Project com o campo Name preenchido com Meu projeto e o botão Create",
							caption: "A janela New Project. Só o nome é obrigatório.",
						},
					},
					"Clique em **Create**. Abra o projeto na lista e clique em **New Experiment**. O editor abre na aba **BLOCKS**.",
					"Na barra superior, clique no nome `New Experiment` e troque por `Meu primeiro XAB`. Salve com **Save Experiment** (ou `Ctrl+S`) de vez em quando: nada é salvo sozinho.",
				],
			},
			{
				id: "instrucoes-xab",
				title: "2. Bloco de instruções",
				steps: [
					"Clique em **+ Add Block** e troque o nome `Block 1` por `Instruções`.",
					"Dentro dele, **+ Add Step → Screen**. No Editor de Tela, troque `New Screen` por `Boas-vindas`.",
					"Em **CHILDREN → Add Entity**, escolha **Text** e escreva a tarefa no campo **TEXT**. Por exemplo: `Em cada tela você vai ouvir uma **referência X** e duas amostras, **A** e **B**. Indique qual amostra é **mais semelhante** à referência X. Ouça os três áudios até o fim antes de responder.` Use `20` em **FONT SIZE**.",
					"Opcional: adicione outro **Text**, mova-o para a célula do meio, no alto, e escreva `Bem-vindo(a)!` com `28` em **FONT SIZE**.",
					{
						text: "Volte à aba **CHILDREN**, clique em **Add Entity → Continue Button**, mova-o para a célula do meio, embaixo, e troque **LABEL** por `Começar`.",
						screenshot: {
							src: "/docs/xab_02_instrucoes.png",
							alt: "Tela Boas-vindas com título opcional no alto, instruções selecionadas no centro e botão Começar embaixo",
							caption:
								"Antes de voltar aos blocos, confira as instruções no centro e o botão **Começar** embaixo. Neste exemplo, o título opcional está no alto e o texto central foi selecionado para mostrar suas propriedades.",
						},
					},
					"Clique em **← Back** para voltar à lista de blocos.",
				],
			},
			{
				id: "referencia-xab",
				title: "3. Bloco de avaliação: a referência X",
				steps: [
					"Clique em **+ Add Block** abaixo do primeiro bloco e troque `Block 2` por `Avaliação`.",
					"Dentro de `Avaliação`, **+ Add Step → Screen**. No Editor de Tela, troque `New Screen` por `Comparação`.",
					"Em **CHILDREN → Add Entity**, escolha **Audio Player**. Ele entra na célula do centro; deixe-o lá.",
					"Em **AUDIO SOURCE**, clique no selo **VALUE** para trocá-lo por **BINDING** e digite `x` no campo **Column name**.",
					"Em **LABEL**, escreva `X (referência)`. Deixe **AUTOPLAY** e **HIDDEN** desmarcados: o participante toca cada áudio quando quiser, quantas vezes quiser.",
				],
				screenshot: {
					src: "/docs/xab_03_referencia.png",
					alt: "Tela Comparação com o AudioPlayer na célula do centro; PROPERTIES com AUDIO SOURCE em BINDING = x e LABEL = X (referência)",
					caption:
						"O player da referência na célula do centro: AUDIO SOURCE em BINDING, coluna `x`, e LABEL = `X (referência)`.",
				},
			},
			{
				id: "amostras-xab",
				title: "4. Adicione as amostras A e B",
				steps: [
					"Volte à aba **CHILDREN**, clique em **Add Entity → Audio Player**. Ele entra na célula do centro, abaixo do X. Troque **AUDIO SOURCE** para **BINDING**, digite `sistema_1` em **Column name** e escreva `A` em **LABEL**. No fim de PROPERTIES, em **SPACE ABOVE (PX)**, coloque `24` para separar um pouco a referência das amostras.",
					"Adicione mais um **Audio Player**. Ele entra na mesma célula, abaixo do A (o número no canto da célula mostra quantos componentes ela tem). Troque **AUDIO SOURCE** para **BINDING**, digite `sistema_2` e escreva `B` em **LABEL**.",
				],
				screenshot: {
					src: "/docs/xab_04_amostras.png",
					alt: "Tela Comparação com os players X, A e B na célula do centro; PROPERTIES do player B com BINDING = sistema_2",
					caption:
						"Os três players empilhados na célula do centro, na ordem X, A, B. O player B está selecionado: coluna `sistema_2`, LABEL = `B`.",
				},
				callout: {
					tone: "info",
					title: "A e B são posições, sistema_1 e sistema_2 são sistemas",
					body: "O rótulo `A` fica sempre em cima e o `B` sempre embaixo. No passo 6, o Shuffle Stimuli vai sortear, a cada tentativa, se o player A toca o `sistema_1` ou o `sistema_2`. Por isso as colunas têm nomes de sistema, e não de posição. Evite colocar os players nas células laterais: o player tem largura fixa e pode sair da tela em notebooks.",
				},
			},
			{
				id: "escala-xab",
				title: "5. Adicione a escala de resposta",
				steps: [
					"Volte à aba **CHILDREN**, clique em **Add Entity → Rating Scale**. Ela entra na célula do centro, abaixo dos players; deixe-a lá. Em **SPACE ABOVE (PX)**, coloque `24`. Com tudo na mesma célula, o conjunto fica centralizado na tela.",
					"Em **PROMPT**, escreva `Qual amostra é mais semelhante à referência X?`.",
					"Em **SCALE**, as opções vêm de `1` a `5`. Troque o rótulo (campo da direita) da opção `1` por `A` e o da opção `2` por `B`. Remova as opções `3`, `4` e `5` com o **×**.",
					"Em **LAYOUT**, escolha **Horizontal row**, para `A` e `B` ficarem lado a lado.",
					"Preencha **CONFIRM BUTTON** (ex.: `Confirmar`) e **LOCKED HINT** (ex.: `Ouça os três áudios até o fim`).",
				],
				screenshot: {
					src: "/docs/xab_05_escala.png",
					alt: "Tela Comparação com a RatingScale na célula do centro, abaixo dos players, e PROPERTIES com as opções 1: A e 2: B em layout horizontal",
					caption:
						"A RatingScale com duas opções: valor `1` = A e valor `2` = B, em layout horizontal.",
				},
				callout: {
					tone: "tip",
					title: "A escala espera os três áudios",
					body: "A RatingScale só libera depois que todos os players da tela tocaram até o fim, inclusive o X. Não é preciso configurar nada para isso. Para permitir empate, adicione uma opção como `0: Sem diferença`.",
				},
			},
			{
				id: "comportamentos-xab",
				title: "6. Ative os comportamentos",
				paragraphs: [
					"Ainda na tela `Comparação`, abra a aba **BEHAVIORS**. Clicar em um comportamento cinza o ativa (ponto verde) e abre suas opções em **PROPERTIES**. Para ativar o próximo, volte à aba **BEHAVIORS**.",
				],
				keyValueTable: {
					headers: ["Comportamento", "O que fazer"],
					rows: [
						[
							"Advance Rule",
							"Ativar e mudar **WHEN** para **Responses Complete** (a tela avança assim que a resposta é confirmada).",
						],
						[
							"Shuffle Stimuli",
							"Ativar e, em **ENTITIES TO SHUFFLE**, marcar os players ligados a `sistema_1` e `sistema_2`. **Deixe o player de `x` desmarcado:** a referência nunca troca de lugar.",
						],
						[
							"Audio Progress",
							"Opcional: mostra o progresso no canto da tela. Em **LABEL**, você pode escrever `Comparação`.",
						],
					],
				},
				screenshot: {
					src: "/docs/xab_06_comportamentos.png",
					alt: "Aba BEHAVIORS com Advance Rule, Audio Progress e Shuffle Stimuli ativos e as opções de cada um",
					caption:
						"Os três comportamentos ativos. Em Shuffle Stimuli, só os players de `sistema_1` e `sistema_2` estão marcados.",
				},
				callout: {
					tone: "warning",
					title: "Não marque a referência",
					body: "Se o player de `x` entrar no Shuffle Stimuli, a referência pode tocar no lugar de A ou B e o teste perde o sentido. Ao terminar, clique em **← Back** e depois em **Save Experiment**.",
				},
			},
			{
				id: "planilha-xab",
				title: "7. Preencha a planilha",
				paragraphs: [
					"Abra a aba **DATA** no menu da esquerda do editor. Ela já tem 2 linhas, uma por bloco. Deixe vazia a linha do bloco `Instruções`: ela só faz o bloco rodar uma vez.",
				],
				steps: [
					"Clique no **+** à direita do cabeçalho, digite `x` e tecle **Enter**. Repita para criar `sistema_1`, `sistema_2` e `frase`.",
					"Clique em **+ Add trial** até ter uma linha de `Avaliação` para cada frase. Confira a coluna **block** de cada linha nova.",
					"Em cada linha de `Avaliação`, cole o link da referência em `x`, o áudio do primeiro sistema em `sistema_1` e o do segundo em `sistema_2`. **Os três áudios de uma linha devem ser da mesma frase.**",
					"Em `frase`, anote um identificador (ex.: `0001`). O participante não vê essa coluna, mas ela vai para os resultados.",
					"No alto, em **SHUFFLE**, escolha **Within group** para cada participante ouvir as frases em uma ordem diferente.",
				],
				screenshot: {
					src: "/docs/xab_07_planilha.png",
					alt: "Aba DATA com SHUFFLE em Within group, a linha de Instruções e quatro linhas de Avaliação com x, sistema_1, sistema_2 e frase",
					caption:
						"A planilha pronta: a linha 1 é do bloco Instruções; as linhas 2 a 5 são as 4 comparações do bloco Avaliação.",
				},
				callout: {
					tone: "warning",
					title: "Sempre o mesmo sistema na mesma coluna",
					body: "Mantenha um sistema em `sistema_1` e o outro em `sistema_2` em todas as linhas. O sorteio de posições é feito pelo Shuffle Stimuli; trocar as colunas à mão só embaralha a análise.",
				},
			},
			{
				id: "testar-xab",
				title: "8. Confira, teste e compartilhe",
				steps: [
					{
						text: "Clique em **Save Experiment** e volte à aba **BLOCKS**. O bloco `Instruções` deve mostrar **Runs for 1 row** e `Avaliação`, **Runs for N rows** (uma por frase).",
						screenshot: {
							src: "/docs/xab_08_blocos_final.png",
							alt: "Aba BLOCKS final de Meu primeiro XAB: Instruções (Runs for 1 row) e Avaliação com Comparação (Runs for 4 rows)",
							caption:
								"O experimento completo: Instruções roda uma vez e Avaliação roda uma vez para cada frase da planilha.",
						},
					},
					"Clique em **Run** para fazer o teste como participante. Nada é gravado nesse modo.",
					"Ao concluir o teste, clique em **Back to Editor** e depois em `← Meu projeto`, abra o menu **⋯** do experimento, escolha **Invite Participants** e clique em **Copy Link**.",
				],
			},
			{
				id: "analise-xab",
				title: "9. Leia os resultados",
				paragraphs: [
					"Reabra o experimento e entre em **RESULTS**. No **Export CSV**, a coluna `Response` mostra a posição escolhida e `Chosen Column` identifica o sistema que tocou nessa posição.",
				],
				bullets: [
					"Para conferir o sorteio, clique em **Export JSON** e descompacte o arquivo `.json.gz`. Para analisar apenas sessões concluídas, ignore as que têm `status` igual a `in_progress`.",
					"Em `steps`, use as tentativas da tela `Comparação`. Em `responseItems`, a resposta indica a posição escolhida (`1` para A e `2` para B). Em `audios`, procure o player com o mesmo `label` e leia `shownColumn`. Se a resposta foi A e o player A tocou `sistema_2`, conte uma escolha para o sistema 2.",
					"Divida o número de escolhas de cada sistema pelo total de respostas válidas. Se houver apenas duas opções, 50% para cada sistema indica que ambos foram escolhidos com a mesma frequência na amostra. Esse resultado, por si só, não demonstra equivalência.",
					"No JSON, use `row.values.frase` para agrupar as respostas por frase.",
				],
			},
			{
				id: "proximos-xab",
				title: "Próximos passos",
				paragraphs: ["Quando o teste básico estiver funcionando, você pode:"],
				bullets: [
					"**Adicionar treino:** crie no bloco `Instruções` uma tela igual à `Comparação`, com links fixos (VALUE), para o participante praticar antes da avaliação.",
					"**Dividir participantes em grupos:** veja [Condições](/docs/dados/condicoes).",
					"**Entender o sorteio de posições:** veja [Shuffle Stimuli](/docs/comportamentos/shuffle-stimuli).",
					"**Ver um estudo completo:** o experimento do estudo Tagarela, com TCLE, treino e questionário final, está em `experiments/tagarela/XAB.experiment.json` no repositório.",
				],
			},
		],
	},
	{
		categoryId: "introducao",
		slug: "projetos",
		title: "Projetos, Experimentos e Mídias",
		badge: "Projects",
		summary:
			"Navegue entre projetos, crie, duplique, exporte e importe experimentos, e gerencie arquivos de áudio e imagem.",
		keywords: [
			"projects",
			"my projects",
			"create new",
			"medias",
			"import",
			"export",
			"duplicar",
			"invite",
		],
		sections: [
			{
				id: "my-projects",
				title: "Painel My Projects",
				paragraphs: [
					"Após entrar, você vê seus projetos em **My Projects**. Clique em um projeto para ver seus experimentos. Para criar um projeto, clique em **Create New**, preencha **Name** (a descrição é opcional) e clique em **Create**.",
					"Dentro do projeto, o botão **New Experiment** abre o editor com um experimento vazio chamado `New Experiment`. Ele só é gravado quando você clica em **Save Experiment**.",
				],
				screenshot: {
					src: "/docs/01_projetos.png",
					alt: "Tela inicial My Projects do VoxMetrix",
					caption:
						"Tela My Projects com a navegação lateral (Projects e Medias) e o botão Create New.",
				},
			},
			{
				id: "acoes-experimento",
				title: "Ações de um experimento",
				paragraphs: [
					"Na lista de experimentos do projeto, clique na linha para abrir o editor. O menu **⋯** de cada linha oferece:",
				],
				keyValueTable: {
					headers: ["Ação", "O que faz"],
					rows: [
						[
							"Duplicate",
							"Cria uma cópia do experimento, sem os resultados, e abre a cópia no editor.",
						],
						["Export", "Baixa a definição do experimento como arquivo `.experiment.json`."],
						[
							"Invite Participants",
							"Mostra o link público que os participantes usam para fazer o experimento. Clique em **Copy Link** para copiá-lo.",
						],
						[
							"Delete",
							"Remove o experimento **e todos os seus resultados**. Não pode ser desfeito; exporte os resultados antes.",
						],
					],
				},
				bullets: [
					"Para trazer um experimento exportado (seu ou de outra pessoa), clique em **Import**, ao lado de **New Experiment**, e escolha o arquivo `.experiment.json`. O experimento importado abre direto no editor.",
				],
			},
			{
				id: "medias",
				title: "Mídias: biblioteca ou URL externa",
				paragraphs: [
					"Componentes de áudio e imagem aceitam qualquer URL pública (`https://...`). Se seus arquivos já estão hospedados na nuvem, basta colar os links na planilha.",
					"Para enviar arquivos do seu computador, abra **Medias** na navegação lateral e clique em **Upload**. Depois do envio, para preencher uma coluna da planilha com esses arquivos:",
				],
				steps: [
					"No editor, abra a aba **DATA** e passe o mouse no cabeçalho da coluna que vai receber os arquivos (ex.: `audio`).",
					"Clique no ícone de imagem que aparece no cabeçalho. A janela **Fill column with media** abre.",
					"Em **Block**, escolha o bloco que vai receber os arquivos. Use os filtros **All**, **Audio** e **Images** se precisar.",
					"Clique nos arquivos na ordem em que devem entrar; um número mostra a posição de cada um.",
					"Clique em **Fill N rows**. Cada arquivo vai para uma linha do bloco escolhido; se faltarem linhas, elas são criadas.",
				],
			},
		],
	},

	// -------------------------------------------------------------------------
	// 2. Estrutura (BLOCKS)
	// -------------------------------------------------------------------------
	{
		categoryId: "estrutura",
		slug: "blocos",
		title: "Blocos",
		badge: "BLOCKS",
		summary:
			"Blocos agrupam etapas e definem quantas vezes essa sequência se repete, conforme as linhas da planilha DATA.",
		keywords: ["block", "blocks", "add block", "repetição", "ordem", "execução"],
		sections: [
			{
				id: "gerenciar-blocos",
				title: "Criando e organizando blocos",
				paragraphs: [
					"Na aba BLOCKS, clique em **+ Add Block** para criar um bloco. Ele entra no fim da lista com o nome `Block 1`, `Block 2` etc. Para renomear, clique nesse nome no cabeçalho do cartão e digite o novo (ex.: `Instruções`, `Treino`, `Avaliação`).",
					"Junto com o bloco, o VoxMetrix cria 1 linha para ele na aba DATA. O selo à direita do nome mostra quantas vezes o bloco será executado: **Runs for 1 row**, **Runs for 20 rows** ou, se você apagar todas as linhas dele, **Runs once**.",
					"Para apagar um bloco, passe o mouse no cabeçalho e clique na lixeira. O botão só aparece quando há mais de um bloco.",
				],
				callout: {
					tone: "warning",
					title: "Crie os blocos na ordem em que devem rodar",
					body: "Os blocos rodam na ordem da lista, e por enquanto não é possível arrastá-los para mudar essa ordem. O mesmo vale para as etapas dentro de um bloco. Planeje a sequência antes de começar.",
				},
			},
			{
				id: "ordem-execucao",
				title: "Em que ordem os blocos rodam",
				bullets: [
					"Um bloco com N linhas executa N vezes, uma por linha, na ordem da planilha (ou embaralhada, se SHUFFLE estiver ativo).",
					"Um bloco com 1 linha (o padrão) ou sem linhas executa uma vez, antes das linhas de qualquer bloco que venha depois dele na lista.",
					"Um desenho típico: `Instruções` (1 linha) → `Calibração` (1 linha) → `Avaliação` (N linhas) → `Encerramento` (1 linha).",
				],
				callout: {
					tone: "tip",
					title: "Treino separado da avaliação",
					body: "Crie um bloco `Treino` com poucas linhas antes do bloco `Avaliação`. Como cada bloco tem suas próprias linhas, o embaralhamento nunca mistura tentativas de treino com as de avaliação.",
				},
			},
		],
	},
	{
		categoryId: "estrutura",
		slug: "etapas",
		title: "Etapas (Steps)",
		badge: "Steps",
		summary: "Os cinco tipos de etapa que podem entrar em um bloco pelo botão + Add Step.",
		keywords: [
			"step",
			"steps",
			"screen",
			"fixation",
			"calibration",
			"validation",
			"feedback",
			"add step",
		],
		sections: [
			{
				id: "catalogo-etapas",
				title: "Tipos de etapa",
				paragraphs: [
					"Dentro de um bloco, clique em **+ Add Step** para abrir o catálogo. A etapa nova entra no fim do bloco, e a ordem das etapas é a ordem em que rodam em cada tentativa. Como ainda não dá para reordenar etapas, adicione-as na sequência certa.",
					"Ao escolher **Screen**, o Editor de Tela abre na hora. As outras etapas entram na lista com o nome do tipo (ex.: `Calibration`); clique nelas para editar. Para apagar uma etapa, passe o mouse na linha dela e clique na lixeira.",
				],
				screenshot: {
					src: "/docs/02_blocos_etapas.png",
					alt: "Menu + Add Step aberto mostrando os 5 tipos de etapa",
					caption: "Catálogo + Add Step com Screen, Fixation, Calibration, Validation e Feedback.",
				},
				keyValueTable: {
					headers: ["Etapa", "Uso"],
					rows: [
						[
							"Screen",
							"Tela com grade (1x1, 2x2 ou 3x3) onde você posiciona componentes e ativa comportamentos. É a etapa principal.",
						],
						["Fixation", "Cruz de fixação central por um tempo fixo, como etapa separada."],
						[
							"Calibration",
							"Calibração do rastreamento ocular: o participante olha para pontos na tela.",
						],
						[
							"Validation",
							"Mede a precisão da calibração. Se ficar abaixo do mínimo, o participante é convidado a recalibrar.",
						],
						[
							"Feedback",
							"Tela com o título Feedback e um botão Submit. Por enquanto não mostra perguntas.",
						],
					],
				},
			},
			{
				id: "propriedades-etapas",
				title: "Propriedades das etapas não visuais",
				paragraphs: [
					"Ao clicar em uma etapa Fixation, Calibration, Validation ou Feedback, abre um formulário com o campo **Name** e as propriedades daquele tipo. Clique em **← Back** para voltar à lista de blocos.",
				],
				propsTable: [
					{
						name: "name",
						uiLabel: "Name",
						type: "string",
						defaultValue: "nome do tipo",
						description: "Nome da etapa na lista de blocos e nos resultados.",
					},
					{
						name: "durationMs",
						uiLabel: "Duration (ms) (Fixation)",
						type: "number",
						defaultValue: "1000",
						description: "Duração da cruz em milissegundos (ex.: `3000` = 3 segundos).",
					},
					{
						name: "hideCursor",
						uiLabel: "Hide cursor (Fixation)",
						type: "boolean",
						defaultValue: "false",
						description: "Oculta o cursor do mouse enquanto a cruz aparece.",
					},
					{
						name: "preset",
						uiLabel: "Preset (Calibration / Validation)",
						type: "string",
						defaultValue: '"default"',
						description:
							"O seletor oferece Default (9-point), Fast (5-point) e Precise (13-point) na Calibration, e Default e Strict na Validation, mas a escolha ainda não tem efeito: hoje toda calibração usa 5 pontos.",
					},
					{
						name: "questionSetId",
						uiLabel: "Question Set ID (Feedback)",
						type: "string",
						defaultValue: "—",
						description: "Reservado para conjuntos de perguntas; ainda não tem efeito.",
					},
				],
				callout: {
					tone: "info",
					title: "Para perguntas finais, use uma Screen",
					body: "Enquanto a etapa Feedback não aceita perguntas próprias, monte o questionário final como uma Screen com Text e RatingScale.",
				},
			},
		],
	},
	{
		categoryId: "estrutura",
		slug: "execucao-tela",
		title: "Como uma tela é executada",
		badge: "Runtime",
		summary:
			"Uma Screen passa por fases (estímulo, resposta, pronto). Elas decidem quando a escala libera e quando o botão Continue fica ativo.",
		keywords: ["fase", "phase", "stimulus", "response", "ready", "bloqueado", "liberar", "ordem"],
		sections: [
			{
				id: "fases",
				title: "As três fases",
				keyValueTable: {
					headers: ["Fase", "O que acontece"],
					rows: [
						[
							"Estímulo",
							"Os áudios estão tocando ou ainda não terminaram. Text e Image já aparecem. RatingScale e TextHighlighter ficam bloqueados.",
						],
						[
							"Resposta",
							"Todos os áudios da tela terminaram. RatingScale e TextHighlighter ficam disponíveis.",
						],
						["Pronto", "Todas as respostas foram confirmadas. O ContinueButton fica ativo."],
					],
				},
				paragraphs: [
					"A tela pula as fases que não se aplicam: sem áudio, começa em Resposta; sem áudio e sem componentes de resposta, começa em Pronto.",
				],
			},
			{
				id: "fixacao",
				title: "Com Fixation Gate",
				paragraphs: [
					"Se a tela tem o comportamento Fixation Gate, ela começa mostrando apenas a cruz. Ao fim do tempo, os componentes aparecem, os áudios em Autoplay começam e a tela segue as fases normalmente.",
				],
			},
			{
				id: "avanco",
				title: "Como a tela termina",
				paragraphs: [
					"A tela termina quando o participante clica no ContinueButton ou quando o Advance Rule dispara (fim do áudio, respostas completas ou tempo esgotado). Nesse momento o VoxMetrix grava as respostas, os tempos e, se houver, os dados de olhar.",
				],
				callout: {
					tone: "warning",
					title: "Toda tela precisa de uma saída",
					body: "Uma tela sem ContinueButton e sem Advance Rule nunca avança. O mesmo vale para `Audio Ended` sem AudioPlayer e para `Responses Complete` sem RatingScale ou TextHighlighter.",
				},
			},
			{
				id: "telemetria",
				title: "O que é registrado em cada tela",
				bullets: [
					"Momento de início e de fim da tela e o motivo do avanço.",
					"Para cada áudio: quantas vezes foi tocado do início, quantas pausas, e quanto tempo realmente tocou.",
					"Para cada resposta: o valor confirmado, quantas vezes o participante mudou a escolha e o tempo até a primeira escolha.",
				],
			},
		],
	},

	// -------------------------------------------------------------------------
	// 3. Componentes de Tela (CHILDREN)
	// -------------------------------------------------------------------------
	{
		categoryId: "componentes",
		slug: "editor-tela",
		title: "Editor de Tela",
		badge: "Screen",
		summary:
			"Posicione componentes na grade, edite suas propriedades, ajuste o alinhamento (PLACEMENT) e pré-visualize a tela.",
		keywords: [
			"screen",
			"grid",
			"1x1",
			"2x2",
			"3x3",
			"children",
			"properties",
			"placement",
			"preview",
		],
		sections: [
			{
				id: "layout-grade",
				title: "Grade e painéis",
				paragraphs: [
					"O Editor de Tela abre logo que você cria uma etapa Screen e sempre que clica em uma Screen na lista de blocos. No topo ficam **← Back** (volta à lista), o nome da tela (começa como `New Screen`; clique e digite para trocar), o formato da grade (**1x1**, **2x2** ou **3x3**, padrão 3x3) e o botão **Preview**, que mostra apenas esta tela.",
					"O painel à direita tem três abas: **CHILDREN** (componentes da tela), **BEHAVIORS** (comportamentos) e **PROPERTIES** (propriedades do item selecionado). Para adicionar um componente, use **CHILDREN → Add Entity**: ele entra na célula do centro, já selecionado. Para mudá-lo de lugar, clique em uma célula vazia (com **+**) enquanto ele estiver selecionado, ou use o PLACEMENT, no fim de PROPERTIES. Clicar em uma célula ocupada seleciona o componente que está nela.",
					"Para editar um componente, clique nele na grade ou na lista de CHILDREN. Para apagá-lo, use a lixeira ao lado do nome dele em CHILDREN.",
				],
				screenshot: {
					src: "/docs/03_editor_tela_binding.png",
					alt: "Editor de Tela com grade 3x3 e painel PROPERTIES",
					caption:
						"Editor de Tela com grade 3x3, componentes na célula central e painel PROPERTIES à direita.",
				},
				bullets: [
					"**3x3 (padrão)**: serve para tudo — empilhe componentes na célula do centro (ideal para MOS e instruções) ou coloque estímulos lado a lado (ex.: duas imagens nas células do meio à esquerda e à direita).",
					"**1x1** e **2x2**: úteis quando você quer menos divisões na tela final; confira a posição dos itens pelo **Preview** e pela aba **CHILDREN**.",
				],
			},
			{
				id: "placement",
				title: "Posicionamento (PLACEMENT)",
				paragraphs: ["Todo componente tem um bloco PLACEMENT no fim da aba PROPERTIES:"],
				propsTable: [
					{
						name: "position",
						uiLabel: "Seletor de célula",
						type: "grid cell",
						defaultValue: "Centro",
						description: "Célula da grade onde o componente aparece.",
					},
					{
						name: "order",
						uiLabel: "ORDER",
						type: "number",
						defaultValue: "0",
						description:
							"Ordem de cima para baixo quando há mais de um componente na mesma célula.",
					},
					{
						name: "hAlign",
						uiLabel: "H-ALIGN",
						type: '"left" | "center" | "right"',
						defaultValue: '"center"',
						description: "Alinhamento horizontal do componente dentro da célula.",
					},
					{
						name: "vAlign",
						uiLabel: "V-ALIGN",
						type: '"top" | "center" | "bottom"',
						defaultValue: '"center"',
						description:
							"Alinhamento vertical. Vale para a célula inteira: mudar em um componente muda em todos daquela célula.",
					},
					{
						name: "spaceBefore",
						uiLabel: "SPACE ABOVE (PX)",
						type: "number",
						defaultValue: "0",
						description: "Espaço extra, em pixels, acima do componente.",
					},
				],
			},
			{
				id: "preview",
				title: "Preview da tela",
				paragraphs: [
					"O **Preview** mostra a tela como o participante verá, usando os valores da primeira linha deste bloco na planilha para os vínculos. Para testar o fluxo completo (blocos, calibração, embaralhamento), use **Run** na barra superior.",
				],
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "text",
		title: "Text",
		badge: "Stimulus",
		summary:
			"Exibe títulos, instruções e mensagens, fixas ou vindas da planilha, com Markdown simples.",
		keywords: ["text", "markdown", "título", "rótulo", "font size", "align", "instruções"],
		sections: [
			{
				id: "text-visual",
				title: "Como o participante vê",
				paragraphs: [
					"O texto aparece na célula da grade em que o componente está. Use-o para instruções, títulos e perguntas.",
				],
				screenshot: {
					src: "/docs/componente_text_preview.png",
					alt: "Componente Text no Preview com o título Instruções e dois parágrafos",
					caption: "Preview de um Text com `# Instruções`, um parágrafo e um trecho em negrito.",
					compact: true,
				},
			},
			{
				id: "text-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Text**. Com o componente selecionado, as propriedades ficam na aba **PROPERTIES**.",
					"O campo TEXT aceita Markdown simples: `# Título`, `- lista`, `1. lista numerada`, `**negrito**`, `*itálico*`. Uma linha em branco começa um novo parágrafo.",
				],
				screenshot: {
					src: "/docs/componente_text_editor.png",
					alt: "Editor de Tela com um Text selecionado e o painel PROPERTIES",
					caption:
						"O Text selecionado na célula central e suas propriedades: TEXT, FONT SIZE, ALIGN e, no fim, PLACEMENT.",
				},
				propsTable: [
					{
						name: "text",
						uiLabel: "TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Conteúdo exibido.",
					},
					{
						name: "fontSize",
						uiLabel: "FONT SIZE",
						type: "number",
						defaultValue: "14",
						bindable: true,
						description: "Tamanho da fonte em pixels.",
					},
					{
						name: "align",
						uiLabel: "ALIGN",
						type: '"left" | "center" | "right"',
						defaultValue: '"center"',
						bindable: true,
						description: "Alinhamento do texto.",
					},
				],
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "audio-player",
		title: "AudioPlayer",
		badge: "Stimulus",
		summary:
			"Toca um arquivo de áudio, com reprodução automática opcional e controles visíveis ou ocultos.",
		keywords: ["audio", "audioplayer", "audio source", "autoplay", "hidden", "reprodutor", "som"],
		sections: [
			{
				id: "audio-visual",
				title: "Como o participante vê",
				paragraphs: [
					"Um player com botão de tocar/pausar e a barra de progresso, com o rótulo (LABEL) acima. Com **HIDDEN** e **AUTOPLAY** ativos, nada disso aparece e o áudio toca sozinho.",
				],
				screenshot: {
					src: "/docs/componente_audio_preview.png",
					alt: "AudioPlayer no Preview com o rótulo Áudio A e o botão de tocar",
					caption: "Preview de um AudioPlayer com LABEL = `Áudio A`.",
					compact: true,
				},
			},
			{
				id: "audio-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Audio Player**. As propriedades ficam na aba **PROPERTIES**.",
					"Você pode ter um ou vários AudioPlayers na mesma tela, cada um vinculado a uma coluna diferente (ex.: `audio_a` e `audio_b` em um teste de comparação).",
				],
				screenshot: {
					src: "/docs/componente_audio_editor.png",
					alt: "Editor de Tela com um AudioPlayer selecionado e o painel PROPERTIES",
					caption:
						"AudioPlayer com uma URL fixa em AUDIO SOURCE (VALUE). Para ler da planilha, clique em VALUE e troque para BINDING.",
				},
				propsTable: [
					{
						name: "audioSrc",
						uiLabel: "AUDIO SOURCE",
						type: "string (URL)",
						defaultValue: '""',
						bindable: true,
						description: "URL do arquivo de áudio. Normalmente vinculada a uma coluna da planilha.",
					},
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Rótulo opcional exibido junto ao player (ex.: `A`, `B`).",
					},
					{
						name: "autoplay",
						uiLabel: "AUTOPLAY",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description:
							"Começa a tocar sozinho quando a tela aparece (ou quando a cruz do Fixation Gate some).",
					},
					{
						name: "hidden",
						uiLabel: "HIDDEN",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Esconde os controles do player. Use sempre junto com Autoplay.",
					},
				],
				callout: {
					tone: "warning",
					title: "Hidden sem Autoplay trava a tela",
					body: "Com os controles ocultos e sem Autoplay, o participante não tem como tocar o áudio, e a RatingScale nunca libera.",
				},
			},
			{
				id: "audio-escala",
				title: "Relação com a RatingScale",
				paragraphs: [
					"Enquanto algum áudio da tela não terminou, a RatingScale fica bloqueada e mostra o **Locked Hint**. Assim o participante sempre ouve cada áudio inteiro antes de avaliar. Ele pode tocar de novo depois; as repetições e pausas ficam registradas nos resultados.",
				],
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "image",
		title: "Image",
		badge: "Stimulus",
		summary:
			"Exibe uma imagem fixa ou vinda da planilha. Imagens são as áreas de interesse do rastreamento ocular.",
		keywords: [
			"image",
			"imagem",
			"image source",
			"alt text",
			"lado a lado",
			"aoi",
			"área de interesse",
		],
		sections: [
			{
				id: "image-visual",
				title: "Como o participante vê",
				paragraphs: [
					"A imagem ocupa a célula em que está, mantendo a proporção. Em **Auto** ela preenche a célula inteira; diminua em **SIZE (% OF CELL)**.",
				],
				screenshot: {
					src: "/docs/componente_image_preview.png",
					alt: "Componente Image no Preview mostrando duas ilustrações de rostos",
					caption: "Preview de uma Image na célula central, com SIZE em Auto.",
					compact: true,
				},
			},
			{
				id: "image-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Image**. As propriedades ficam na aba **PROPERTIES**.",
					"Na grade 3x3, coloque duas imagens em células opostas (ex.: meio-esquerda e meio-direita) para apresentá-las lado a lado.",
				],
				screenshot: {
					src: "/docs/componente_image_editor.png",
					alt: "Editor de Tela com uma Image selecionada e o painel PROPERTIES",
					caption:
						"Image selecionada: IMAGE SOURCE, ALT TEXT e SIZE (% OF CELL), com o controle deslizante e o número ao lado.",
				},
				propsTable: [
					{
						name: "imageSrc",
						uiLabel: "IMAGE SOURCE",
						type: "string (URL)",
						defaultValue: '""',
						bindable: true,
						description: "URL da imagem. Normalmente vinculada a uma coluna da planilha.",
					},
					{
						name: "alt",
						uiLabel: "ALT TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Texto alternativo que descreve a imagem.",
					},
					{
						name: "size",
						uiLabel: "SIZE (% OF CELL)",
						type: "number (1–100)",
						defaultValue: "Auto (100%)",
						description:
							"Tamanho da imagem como porcentagem da célula, por um controle deslizante ou pelo número ao lado. Apague o número para voltar a Auto.",
					},
				],
				callout: {
					tone: "info",
					title: "Alvo de rastreamento ocular",
					body: "Quando a tela tem o comportamento Eye Tracking, a posição de cada Image é registrada como área de interesse. Text, escalas e botões não são alvos.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "rating-scale",
		title: "RatingScale",
		badge: "Response",
		summary:
			"Coleta uma resposta em uma escala de opções com valor numérico e rótulo: MOS, CMOS, preferência, sim/não.",
		keywords: [
			"rating",
			"ratingscale",
			"escala",
			"likert",
			"mos",
			"cmos",
			"opções",
			"scale",
			"layout",
			"confirm",
		],
		sections: [
			{
				id: "rating-visual",
				title: "Como o participante vê",
				paragraphs: [
					"A pergunta (PROMPT), as opções e o botão de confirmação. O participante marca uma opção e clica no botão; só então a resposta conta. Enquanto algum áudio da tela não terminou, as opções ficam bloqueadas e aparece o LOCKED HINT.",
				],
				screenshot: {
					src: "/docs/componente_rating_preview.png",
					alt: "RatingScale no Preview com a pergunta, cinco opções e o botão Confirmar",
					caption:
						"Preview de uma RatingScale MOS em layout vertical, com a opção `4 - Bom` marcada.",
					compact: true,
				},
			},
			{
				id: "rating-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Rating Scale**. As propriedades ficam na aba **PROPERTIES**.",
					"Cada opção tem um **valor** (o número gravado nos resultados, à esquerda) e um **rótulo** (o texto que o participante vê, à direita).",
				],
				screenshot: {
					src: "/docs/componente_rating_editor.png",
					alt: "Editor de Tela com uma RatingScale selecionada e o painel PROPERTIES",
					caption:
						"RatingScale selecionada: PROMPT, as opções de SCALE (valor e rótulo), Add option, LAYOUT, CONFIRM BUTTON e LOCKED HINT.",
				},
				propsTable: [
					{
						name: "prompt",
						uiLabel: "PROMPT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Pergunta exibida acima das opções.",
					},
					{
						name: "scale",
						uiLabel: "SCALE",
						type: "Array<{ value, label }>",
						defaultValue: "1 a 5 (rótulos 1…5)",
						bindable: true,
						description:
							"Cada linha tem o valor (à esquerda) e o rótulo (à direita). Use **Add option** para incluir uma opção e o **×** para remover. Não há como arrastar opções: para mudar a ordem, edite valores e rótulos.",
					},
					{
						name: "layout",
						uiLabel: "LAYOUT",
						type: '"vertical" | "horizontal"',
						defaultValue: '"vertical"',
						bindable: true,
						description:
							"Lista vertical ou linha horizontal. Se a linha não couber na célula, a escala volta para vertical automaticamente.",
					},
					{
						name: "confirmLabel",
						uiLabel: "CONFIRM BUTTON",
						type: "string",
						defaultValue: '"Confirm"',
						bindable: true,
						description: "Texto do botão de confirmação.",
					},
					{
						name: "lockedHint",
						uiLabel: "LOCKED HINT",
						type: "string",
						defaultValue: '"Listen to all the audios"',
						bindable: true,
						description: "Aviso exibido enquanto a escala espera os áudios terminarem.",
					},
				],
			},
			{
				id: "rating-exemplos",
				title: "Escalas comuns",
				keyValueTable: {
					headers: ["Teste", "Opções sugeridas (valor: rótulo)"],
					rows: [
						["MOS", "1: Ruim · 2: Pobre · 3: Razoável · 4: Bom · 5: Excelente"],
						[
							"CMOS",
							"-3: Muito pior · -2: Pior · -1: Ligeiramente pior · 0: Igual · 1: Ligeiramente melhor · 2: Melhor · 3: Muito melhor",
						],
						["Preferência (AB)", "1: A · 2: B (ou inclua 0: Sem preferência)"],
					],
				},
				callout: {
					tone: "tip",
					title: "Avançar ao confirmar",
					body: "Para a tela avançar assim que a nota é confirmada, ative o [Advance Rule](/docs/comportamentos/advance-rule) com `WHEN = Responses Complete`. Sem isso, adicione um ContinueButton.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "text-highlighter",
		title: "TextHighlighter",
		badge: "Response",
		summary:
			"O participante marca trechos de um texto, por exemplo as palavras que soaram estranhas no áudio.",
		keywords: ["highlighter", "texthighlighter", "destacar", "marcação", "texto", "trecho"],
		sections: [
			{
				id: "highlighter-visual",
				title: "Como o participante vê",
				paragraphs: [
					"A instrução e o texto. O participante seleciona trechos com o mouse e eles ficam destacados; clicar em um trecho marcado remove a marcação. O botão de confirmação aparece depois da primeira marcação, ao lado da contagem.",
				],
				screenshot: {
					src: "/docs/componente_highlighter_preview.png",
					alt: "TextHighlighter no Preview com as palavras roupa e Roma destacadas e o botão Confirmar",
					caption: "Preview de um TextHighlighter com duas marcações.",
					compact: true,
				},
			},
			{
				id: "highlighter-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Text Highlighter**. As propriedades ficam na aba **PROPERTIES**. Ao confirmar, os trechos marcados são gravados como resposta.",
				],
				screenshot: {
					src: "/docs/componente_highlighter_editor.png",
					alt: "Editor de Tela com um TextHighlighter selecionado e o painel PROPERTIES",
					caption:
						"TextHighlighter selecionado: TEXT, HIGHLIGHT COLOR, INSTRUCTIONS e CONFIRM BUTTON.",
				},
				propsTable: [
					{
						name: "text",
						uiLabel: "TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description:
							"Texto a ser marcado (ex.: a transcrição do áudio, vinculada a uma coluna).",
					},
					{
						name: "highlightColor",
						uiLabel: "HIGHLIGHT COLOR",
						type: "string (cor CSS)",
						defaultValue: '"rgba(255,255,0,0.3)"',
						bindable: true,
						description: "Cor das marcações.",
					},
					{
						name: "instructions",
						uiLabel: "INSTRUCTIONS",
						type: "string",
						defaultValue: '"Select parts of the text…"',
						bindable: true,
						description: "Instrução exibida acima do texto.",
					},
					{
						name: "confirmLabel",
						uiLabel: "CONFIRM BUTTON",
						type: "string",
						defaultValue: '"Confirm Selection"',
						bindable: true,
						description: "Texto do botão de confirmação.",
					},
				],
				callout: {
					tone: "tip",
					title: "Textos padrão em inglês",
					body: "As instruções e os botões têm texto padrão em inglês. Em estudos em português, preencha INSTRUCTIONS e CONFIRM BUTTON, assim como LOCKED HINT e CONFIRM BUTTON na RatingScale.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "continue-button",
		title: "ContinueButton",
		badge: "Control",
		summary: "Botão para o participante avançar manualmente para a próxima etapa.",
		keywords: ["continue", "continuebutton", "botão", "avançar", "label", "próximo"],
		sections: [
			{
				id: "continue-visual",
				title: "Como o participante vê",
				paragraphs: [
					"Um botão com o texto de LABEL. Ele fica desativado (apagado) até a tela chegar à fase **Pronto**.",
				],
				screenshot: {
					src: "/docs/componente_continue_preview.png",
					alt: "ContinueButton no Preview com o texto Continuar",
					caption: "Preview de um ContinueButton com LABEL = `Continuar`.",
					compact: true,
				},
			},
			{
				id: "continue-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione pelo **CHILDREN → Add Entity → Continue Button**. A única propriedade fica na aba **PROPERTIES**.",
					"O botão avança a tela por conta própria; não é preciso ativar nenhum comportamento. Ele só fica ativo na fase **Pronto**: depois que todos os áudios da tela terminaram e todas as respostas foram confirmadas.",
				],
				screenshot: {
					src: "/docs/componente_continue_editor.png",
					alt: "Editor de Tela com um ContinueButton selecionado e o painel PROPERTIES",
					caption: "ContinueButton selecionado, com LABEL trocado para Continuar.",
				},
				propsTable: [
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '"Continue"',
						bindable: true,
						description: "Texto do botão (ex.: `Continuar`).",
					},
				],
			},
		],
	},

	// -------------------------------------------------------------------------
	// 4. Comportamentos (BEHAVIORS)
	// -------------------------------------------------------------------------
	{
		categoryId: "comportamentos",
		slug: "visao-geral-behaviors",
		title: "Visão Geral de Behaviors",
		badge: "BEHAVIORS",
		summary:
			"Comportamentos são regras invisíveis ligadas a uma tela: quando avançar, cruz de fixação, contador de progresso, embaralhamento de estímulos e rastreamento ocular.",
		keywords: ["behaviors", "comportamentos", "regras", "tela"],
		sections: [
			{
				id: "como-ativar",
				title: "Ativando e configurando",
				paragraphs: [
					"No Editor de Tela, abra a aba **BEHAVIORS**. Clique em um comportamento para ativá-lo; um ponto colorido indica que está ativo. Clique de novo para editar suas propriedades na aba PROPERTIES, ou no ícone de lixeira para removê-lo.",
					"Cada comportamento pode ser ativado uma vez por tela.",
				],
				screenshot: {
					src: "/docs/04_comportamentos.png",
					alt: "Aba BEHAVIORS no Editor de Tela mostrando os 5 comportamentos",
					caption:
						"Os cinco comportamentos: Eye Tracking, Advance Rule, Fixation Gate, Audio Progress e Shuffle Stimuli.",
				},
				keyValueTable: {
					headers: ["Comportamento", "Resumo"],
					rows: [
						["Advance Rule", "Avança a tela sozinha quando algo acontece."],
						["Fixation Gate", "Mostra uma cruz antes de revelar a tela."],
						["Audio Progress", "Mostra `Audio 3 / 20` no canto da tela."],
						["Shuffle Stimuli", "Sorteia qual estímulo aparece em qual posição."],
						["Eye Tracking", "Grava para onde o participante olha."],
					],
				},
				callout: {
					tone: "info",
					title: "Lateral Counterbalance (legado)",
					body: "Telas antigas podem mostrar Lateral Counterbalance. Ele foi substituído pelo Shuffle Stimuli e não pode ser adicionado em telas novas.",
				},
			},
		],
	},
	{
		categoryId: "comportamentos",
		slug: "advance-rule",
		title: "Advance Rule",
		badge: "Behavior",
		summary:
			"Faz a tela avançar sozinha quando os áudios terminam, quando as respostas são confirmadas ou depois de um tempo.",
		keywords: [
			"advance",
			"advance rule",
			"when",
			"continue-click",
			"audio-ended",
			"responses-complete",
			"timeout",
		],
		sections: [
			{
				id: "advance-props",
				title: "Propriedades",
				propsTable: [
					{
						name: "when",
						uiLabel: "WHEN",
						type: '"continue-click" | "audio-ended" | "responses-complete" | "timeout"',
						defaultValue: '"continue-click"',
						bindable: true,
						description: "O evento que avança a tela.",
					},
					{
						name: "timeoutMs",
						uiLabel: "TIMEOUT (MS)",
						type: "number",
						defaultValue: "5000",
						bindable: true,
						description: "Aparece só com `WHEN = Timeout`. Tempo em milissegundos até avançar.",
					},
				],
				keyValueTable: {
					headers: ["When", "A tela avança quando…"],
					rows: [
						[
							"Continue Click",
							"…o participante clica no ContinueButton. Equivale a não ter a regra, pois o botão já avança sozinho.",
						],
						["Audio Ended", "…todos os áudios da tela terminam de tocar."],
						[
							"Responses Complete",
							"…todas as RatingScales e TextHighlighters da tela são confirmados.",
						],
						["Timeout", "…passa o tempo configurado em **TIMEOUT (MS)** desde que a tela abriu."],
					],
				},
				callout: {
					tone: "tip",
					title: "Timeout + ContinueButton",
					body: "Com `WHEN = Timeout` e um ContinueButton na mesma tela, o que acontecer primeiro avança. Útil para limitar o tempo de uma tela de descanso.",
				},
			},
		],
	},
	{
		categoryId: "comportamentos",
		slug: "audio-progress",
		title: "Audio Progress",
		badge: "Behavior",
		summary:
			"Mostra no canto superior direito em qual tentativa de áudio o participante está (ex.: Audio 3 / 20).",
		keywords: ["audio progress", "progresso", "contador", "label"],
		sections: [
			{
				id: "audio-progress-props",
				title: "Propriedades",
				paragraphs: [
					"Ative na tela de tentativa. O total é o número de vezes que telas com Audio Progress aparecem na sessão do participante, e o número atual avança a cada uma.",
				],
				propsTable: [
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '"Audio"',
						bindable: true,
						description: "Texto antes do contador (ex.: `Áudio`, `Amostra`).",
					},
				],
			},
		],
	},
	{
		categoryId: "comportamentos",
		slug: "fixation-gate",
		title: "Fixation Gate",
		badge: "Behavior",
		summary:
			"Mostra uma cruz de fixação por um tempo antes de revelar os componentes da própria tela.",
		keywords: ["fixation", "fixation gate", "cruz", "3000", "durationMs", "hideCursor"],
		sections: [
			{
				id: "fixation-gate-props",
				title: "Propriedades",
				paragraphs: [
					"Diferente da etapa **Fixation** (uma etapa separada no bloco), o Fixation Gate age dentro da tela: mostra a cruz pelo tempo de **DURATION (MS)**, depois revela os componentes e inicia os áudios em Autoplay. Assim o áudio começa junto com o fim da cruz, sem depender de um clique.",
				],
				propsTable: [
					{
						name: "durationMs",
						uiLabel: "DURATION (MS)",
						type: "number",
						defaultValue: "3000",
						bindable: true,
						description: "Tempo da cruz em milissegundos.",
					},
					{
						name: "hideCursor",
						uiLabel: "HIDE CURSOR",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Oculta o cursor do mouse enquanto a cruz aparece.",
					},
				],
			},
		],
	},
	{
		categoryId: "comportamentos",
		slug: "shuffle-stimuli",
		title: "Shuffle Stimuli",
		badge: "Behavior",
		summary:
			"Sorteia, a cada tentativa, qual coluna da planilha aparece em cada componente escolhido. Serve para contrabalancear lados ou ordem A/B.",
		keywords: [
			"shuffle stimuli",
			"contrabalanceamento",
			"aleatório",
			"sortear",
			"trocar",
			"colunas",
			"lados",
			"ab",
		],
		sections: [
			{
				id: "como-funciona-shuffle-stimuli",
				title: "Como funciona",
				paragraphs: [
					"Suponha dois AudioPlayers, `A` vinculado à coluna `audio_sistema1` e `B` vinculado a `audio_sistema2`. Se ambos estiverem marcados no Shuffle Stimuli, em cada tentativa o VoxMetrix sorteia se `A` toca o sistema 1 ou o sistema 2.",
					"Rótulos e posições ficam fixos; só as colunas trocam entre os componentes marcados. Componentes não marcados mantêm sempre sua coluna.",
				],
				propsTable: [
					{
						name: "entityUids",
						uiLabel: "ENTITIES TO SHUFFLE",
						type: "string[]",
						defaultValue: "[]",
						description:
							"Marque pelo menos 2 componentes, todos com a fonte vinculada (BINDING) a colunas.",
					},
				],
				callout: {
					tone: "info",
					title: "Registrado nos resultados",
					body: "Para cada tentativa, os resultados guardam qual coluna apareceu em qual componente. Assim, a resposta `A` pode ser traduzida de volta para o sistema certo na análise.",
				},
			},
		],
	},
	{
		categoryId: "comportamentos",
		slug: "eye-tracking",
		title: "Eye Tracking",
		badge: "Behavior",
		summary:
			"Grava, via webcam, para onde o participante olha durante a tela, sincronizado com o áudio.",
		keywords: [
			"eye tracking",
			"rastreamento ocular",
			"webcam",
			"webgazer",
			"startOn",
			"stopOn",
			"hideCursor",
			"calibration",
			"recalibração",
		],
		sections: [
			{
				id: "eye-tracking-props",
				title: "Propriedades",
				paragraphs: [
					"Ative Eye Tracking na tela em que o olhar deve ser registrado. Cada Image da tela vira uma área de interesse, e sua posição é gravada junto com as amostras de olhar.",
				],
				propsTable: [
					{
						name: "startOn",
						uiLabel: "START ON",
						type: '"screen-enter" | "audio-start"',
						defaultValue: '"audio-start"',
						bindable: true,
						description: "Quando a captura começa: ao entrar na tela ou quando o áudio começa.",
					},
					{
						name: "stopOn",
						uiLabel: "STOP ON",
						type: '"audio-end" | "continue-click" | "responses-complete" | "screen-exit"',
						defaultValue: '"audio-end"',
						bindable: true,
						description: "Quando a captura termina.",
					},
					{
						name: "hideCursor",
						uiLabel: "HIDE CURSOR",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Oculta o cursor durante a captura para não atrair o olhar.",
					},
					{
						name: "calibrationPolicy",
						uiLabel: "CALIBRATION POLICY",
						type: '"none" | "once-before-first" | "per-block"',
						defaultValue: '"none"',
						bindable: true,
						description: "Reservado; ainda não tem efeito. Use etapas Calibration e Validation.",
					},
				],
			},
			{
				id: "calibracao",
				title: "Calibração e validação",
				steps: [
					"Antes do bloco das tentativas, crie um bloco (ex.: `Calibração`) e adicione **+ Add Step → Calibration** e depois **+ Add Step → Validation**, nessa ordem. Com a linha automática, esse bloco roda uma vez.",
					"Ao iniciar, o participante permite o acesso à câmera e ajusta o rosto na imagem.",
					"Na calibração, ele olha para 5 pontos na tela. Na validação, o VoxMetrix confere se o olhar estimado cai perto de cada ponto.",
					"Se a precisão ficar abaixo do mínimo, aparece a tela **Recalibration Needed** e o participante repete calibração e validação.",
				],
				callout: {
					tone: "warning",
					title: "Recarregar a página perde a calibração",
					body: "Se o participante fechar ou recarregar a página e retomar a sessão, o VoxMetrix insere uma nova calibração e validação antes da próxima tela com rastreamento.",
				},
			},
			{
				id: "dados-olhar",
				title: "O que é gravado",
				bullets: [
					"Amostras de olhar quadro a quadro da webcam, cada uma com o instante e a posição no áudio.",
					"Posição e tamanho de cada área de interesse no início da captura.",
					"Geometria da tela e possíveis interrupções: troca de aba, perda de foco da janela, redimensionamento e tela cheia.",
				],
				paragraphs: [
					"Esses dados estão na exportação **JSON** da aba RESULTS; o CSV traz apenas o resumo de fixação.",
				],
			},
		],
	},

	// -------------------------------------------------------------------------
	// 5. Dados (DATA)
	// -------------------------------------------------------------------------
	{
		categoryId: "dados",
		slug: "bindings",
		title: "Vínculos (VALUE vs. BINDING)",
		badge: "BINDING",
		summary:
			"Ligue propriedades de componentes a colunas da planilha para reutilizar uma mesma tela em muitas tentativas.",
		keywords: ["binding", "value", "column name", "fallback", "vínculo", "dinâmico", "coluna"],
		sections: [
			{
				id: "como-vincular",
				title: "Alternando de VALUE para BINDING",
				paragraphs: [
					"Na aba PROPERTIES, a maioria dos campos tem, à direita do nome do campo, um selo escrito **VALUE**. Clique nele para trocar para **BINDING**, e de novo para voltar:",
				],
				bullets: [
					"**VALUE** (padrão): o valor digitado é fixo e igual em todas as tentativas.",
					"**BINDING**: aparecem os campos **Column name** e **Fallback (optional)**. Digite em Column name o nome de uma coluna da aba DATA (ex.: `mensagem`).",
					"Durante a execução, cada tentativa usa o valor da coluna na linha atual.",
				],
				screenshot: {
					src: "/docs/03_editor_tela_binding.png",
					alt: "Propriedade TEXT alternada para BINDING com Column name mensagem",
					caption:
						"A propriedade TEXT do componente Text alternada para BINDING, lendo a coluna mensagem.",
				},
				callout: {
					tone: "warning",
					title: "O nome da coluna deve ser idêntico",
					body: "Column name precisa ser exatamente igual ao cabeçalho da coluna, inclusive maiúsculas e sublinhados. Um nome errado não gera aviso: o componente aparece vazio (ou mostra o Fallback, se houver). Confira com o Preview.",
				},
			},
			{
				id: "fallback",
				title: "Quando o Fallback é usado",
				paragraphs: [
					"O Fallback é usado quando a coluna não existe para aquela execução: quando o bloco não tem linhas (você apagou a linha automática dele) ou quando o Column name está escrito errado. Toda linha tem todas as colunas, então uma célula vazia conta como texto vazio e **não** aciona o Fallback.",
				],
			},
		],
	},
	{
		categoryId: "dados",
		slug: "planilha",
		title: "Planilha e Aleatorização",
		badge: "DATA",
		summary:
			"Crie colunas de estímulos, associe cada linha a um bloco e embaralhe a ordem das tentativas por participante.",
		keywords: [
			"data",
			"planilha",
			"spreadsheet",
			"shuffle",
			"within group",
			"fixed",
			"group",
			"cond",
			"add trial",
		],
		sections: [
			{
				id: "estrutura-planilha",
				title: "Estrutura da planilha",
				paragraphs: [
					"Cada linha é uma tentativa: uma execução do bloco escolhido na coluna `block`. Cada bloco já começa com 1 linha.",
				],
				steps: [
					"**Criar uma coluna:** clique no **+** à direita do último cabeçalho, digite o nome (ex.: `audio`) e tecle **Enter**.",
					"**Renomear ou apagar uma coluna:** dê dois cliques no nome para renomear. Passe o mouse no cabeçalho e clique no **×** para apagar. Uma coluna usada por algum vínculo não pode ser apagada.",
					"**Criar uma linha:** clique em **+ Add trial**, abaixo da tabela. A linha entra no bloco selecionado na aba BLOCKS (o último em que você clicou); troque o bloco no seletor da coluna `block` se precisar.",
					"**Mexer em uma linha:** os botões no fim de cada linha a movem para cima ou para baixo, inserem uma linha logo abaixo ou apagam a linha.",
				],
				screenshot: {
					src: "/docs/05_planilha_data.png",
					alt: "Aba DATA mostrando colunas fixas, coluna mensagem, linhas e seletor SHUFFLE",
					caption:
						"Aba DATA com as colunas do sistema (block, fixed, group, cond), a coluna mensagem, duas linhas e o seletor SHUFFLE.",
				},
				keyValueTable: {
					headers: ["Coluna", "Função"],
					rows: [
						["block", "Bloco que esta linha executa."],
						["fixed", "Com SHUFFLE ativo, mantém esta linha na sua posição."],
						["group", "Grupo de embaralhamento. Vazio = grupo padrão do bloco."],
						[
							"cond",
							"Condição entre sujeitos. Vazio (`all`) = a linha roda para todos. Veja [Condições](/docs/dados/condicoes).",
						],
						[
							"suas colunas",
							"Estímulos e textos lidos pelos vínculos (ex.: `audio`, `image_a`, `transcricao`).",
						],
					],
				},
				callout: {
					tone: "tip",
					title: "Use nomes de coluna simples",
					body: "Prefira minúsculas, sem espaços nem acentos: `audio_a`, `sistema`, `frase_id`. Fica mais fácil digitar o vínculo e analisar os dados depois.",
				},
			},
			{
				id: "aleatorizacao",
				title: "Aleatorização (SHUFFLE)",
				paragraphs: ["O seletor **SHUFFLE**, no topo da aba DATA, define a ordem das linhas:"],
				bullets: [
					"**Off (spreadsheet order)**: as linhas rodam na ordem da tabela.",
					"**Within group**: para cada participante, as linhas do mesmo bloco e do mesmo `group` trocam de lugar entre si. Linhas marcadas como `fixed` não se movem.",
				],
				callout: {
					tone: "info",
					title: "O embaralhamento não mistura blocos",
					body: "Linhas só trocam de posição com linhas do mesmo bloco e do mesmo grupo, e cada uma ocupa uma das posições que o grupo já tinha. Linhas de treino em um bloco separado ficam sempre antes da avaliação.",
				},
			},
			{
				id: "exemplo-grupos",
				title: "Exemplo: embaralhar por partes",
				paragraphs: [
					"Para avaliar duas partes em sequência (todas as frases curtas e depois todas as longas), cada parte embaralhada internamente, coloque `group = curtas` nas primeiras linhas e `group = longas` nas seguintes. Para que a primeira tentativa seja sempre a mesma âncora, marque essa linha como `fixed`.",
				],
			},
		],
	},
	{
		categoryId: "dados",
		slug: "condicoes",
		title: "Condições (entre sujeitos)",
		badge: "SETTINGS",
		summary:
			"Divida os participantes em grupos (A/B) para que cada grupo veja um subconjunto diferente das linhas da planilha.",
		keywords: [
			"condição",
			"condition",
			"between subjects",
			"entre sujeitos",
			"grupo",
			"a/b",
			"cond",
			"participant assignment",
		],
		sections: [
			{
				id: "ativar-condicoes",
				title: "Ativando",
				steps: [
					"Na aba **SETTINGS**, marque **Enable between-subjects conditions (A/B)**.",
					"Escolha o **Assignment mode** (veja abaixo).",
					"Opcional: em **Groups (optional)**, liste os grupos separados por vírgula (`A, B`). Se ficar vazio, os grupos são os valores distintos da coluna `cond` da planilha. A linha **Active groups** abaixo mostra os grupos em uso.",
					"Na aba DATA, preencha `cond` nas linhas específicas de cada grupo.",
				],
			},
			{
				id: "modos",
				title: "Modos de atribuição",
				keyValueTable: {
					headers: ["Modo", "Como o grupo é escolhido"],
					rows: [
						["Random at start", "Sorteado com chance igual quando o participante começa."],
						[
							"From URL (?condition=)",
							"Lido do link: `.../experiment/run/ID?condition=A`. Útil para distribuir links diferentes por plataforma de recrutamento.",
						],
					],
				},
			},
			{
				id: "linhas-condicao",
				title: "Quais linhas cada participante vê",
				bullets: [
					"Linhas com `cond` vazio rodam para todos os participantes.",
					"Linhas com `cond` preenchido rodam apenas para os participantes daquele grupo.",
					"O grupo de um participante é salvo: ao retomar uma sessão, ele continua no mesmo grupo.",
				],
				callout: {
					tone: "warning",
					title: "Sorteio não garante grupos do mesmo tamanho",
					body: "No modo **Random at start**, cada participante é sorteado de forma independente. Se você precisa de grupos exatamente equilibrados, use o modo **From URL (?condition=)** e distribua os links.",
				},
			},
		],
	},

	// -------------------------------------------------------------------------
	// 6. Execução e Resultados
	// -------------------------------------------------------------------------
	{
		categoryId: "execucao",
		slug: "previa-salvamento",
		title: "Testar e Salvar",
		badge: "Run & Save",
		summary: "Teste uma tela com Preview, o experimento inteiro com Run, e salve suas alterações.",
		keywords: ["run", "preview", "save", "salvar", "unsaved", "ctrl+s", "testar"],
		sections: [
			{
				id: "preview-vs-run",
				title: "Preview, Run e Save",
				keyValueTable: {
					headers: ["Botão", "O que faz"],
					rows: [
						[
							"Preview (Editor de Tela)",
							"Mostra só a tela aberta, com os valores da primeira linha deste bloco na planilha.",
						],
						[
							"Run (barra superior)",
							"Executa o experimento inteiro como participante: blocos, calibração, embaralhamento. **Nada é gravado.** Com condições ativas, você escolhe a condição antes de começar.",
						],
						[
							"Save Experiment (Ctrl+S)",
							"Salva o experimento. O aviso **Unsaved changes** some quando tudo está salvo.",
						],
					],
				},
				callout: {
					tone: "warning",
					title: "Salve antes de sair",
					body: "Ao sair do editor com alterações pendentes, aparece **Leave without saving?**: escolha **Keep editing** para voltar e salvar, ou **Leave without saving** para descartar. Salve antes de compartilhar o link: participantes sempre recebem a última versão salva.",
				},
			},
			{
				id: "checklist",
				title: "Checklist antes de publicar",
				bullets: [
					"Rodou o experimento inteiro com **Run** pelo menos uma vez, em Chrome ou Edge.",
					"Toda tela tem uma saída (ContinueButton ou Advance Rule).",
					"Todos os vínculos mostram conteúdo no Preview (nenhum nome de coluna errado).",
					"Textos padrão em inglês (Confirm, Listen to all the audios) foram traduzidos, se o estudo for em português.",
					"Todas as URLs de áudio e imagem abrem em uma aba anônima do navegador.",
				],
			},
		],
	},
	{
		categoryId: "execucao",
		slug: "participantes",
		title: "Aplicando com Participantes",
		badge: "Participants",
		summary:
			"Compartilhe o link, entenda o que o participante vê e o que acontece se a sessão for interrompida.",
		keywords: [
			"participante",
			"link",
			"invite",
			"compartilhar",
			"retomar",
			"resume",
			"interrompido",
			"navegador",
		],
		sections: [
			{
				id: "link",
				title: "Link do experimento",
				paragraphs: [
					"No projeto, abra o menu **⋯** do experimento, escolha **Invite Participants** e clique em **Copy Link**. O link tem o formato `/experiment/run/ID` e não exige conta: o participante informa apenas nome e e-mail.",
				],
			},
			{
				id: "fluxo",
				title: "O que o participante vê",
				steps: [
					"Tela de boas-vindas.",
					"Formulário com **Full Name** e **Email Address**.",
					"Se o experimento usa rastreamento ocular: configuração da câmera.",
					"As etapas do experimento.",
					"Tela final, avisando que a janela já pode ser fechada.",
				],
				callout: {
					tone: "info",
					title: "Navegadores bloqueados",
					body: "Se o experimento usa rastreamento ocular e o participante abre o link fora do Chrome ou Edge, aparece **Navegador não compatível**, com um botão para copiar o link e abri-lo em outro navegador.",
				},
			},
			{
				id: "interrupcao",
				title: "Sessões interrompidas",
				bullets: [
					"Se o participante fecha ou recarrega a página, ao abrir o link de novo ele vê **Welcome back** e pode continuar de onde parou.",
					"A tela que estava em andamento é apresentada de novo, e os resultados marcam que ela foi retomada.",
					"Se outra pessoa estiver usando o mesmo computador, ela escolhe **I am a different participant** e começa uma sessão nova.",
					"Se o envio final falhar (por exemplo, sem internet), o participante pode tentar de novo ou baixar as respostas em um arquivo para enviar ao pesquisador.",
				],
			},
		],
	},
	{
		categoryId: "execucao",
		slug: "resultados",
		title: "Resultados",
		badge: "RESULTS",
		summary:
			"Veja as sessões coletadas e exporte os dados em CSV (resumo) ou JSON (completo, com dados de olhar).",
		keywords: ["results", "resultados", "exportar", "csv", "json", "gz", "análise", "dados"],
		sections: [
			{
				id: "aba-results",
				title: "Aba RESULTS",
				paragraphs: [
					"A aba RESULTS lista as sessões por participante. Expanda uma sessão para ver as tentativas com a resposta e o tempo de cada uma.",
				],
			},
			{
				id: "exportar",
				title: "Formatos de exportação",
				keyValueTable: {
					headers: ["Botão", "Conteúdo"],
					rows: [
						[
							"Export CSV",
							"Resumo das sessões concluídas com participante, tela, áudio, resposta e tempo de resposta. Nas tentativas com rastreamento ocular, confira o total de amostras e quantas são válidas. Para analisar o olhar quadro a quadro, use **Export JSON**.",
						],
						[
							"Export JSON",
							"Arquivo `.json.gz` com respostas, telemetria, sorteios do Shuffle Stimuli, condição do participante e dados de olhar quadro a quadro. Diferentemente da lista em RESULTS, inclui também sessões em andamento (`status` igual a `in_progress`).",
						],
					],
				},
				callout: {
					tone: "tip",
					title: "Abrindo o .json.gz",
					body: 'O arquivo é JSON compactado com gzip. Em Python: `json.load(gzip.open("arquivo.json.gz"))`. A maioria dos sistemas também descompacta com dois cliques.',
				},
			},
		],
	},
	{
		categoryId: "execucao",
		slug: "solucao-problemas",
		title: "Solução de Problemas",
		badge: "FAQ",
		summary: "Causas e soluções para os problemas mais comuns ao montar e aplicar experimentos.",
		keywords: ["problema", "erro", "travou", "não avança", "vazio", "faq", "ajuda", "bloqueado"],
		sections: [
			{
				id: "tela-nao-avanca",
				title: "A tela não avança",
				bullets: [
					"A tela não tem ContinueButton nem Advance Rule.",
					"O ContinueButton está desativado porque um áudio não terminou ou uma resposta não foi confirmada (veja [Como uma tela é executada](/docs/estrutura/execucao-tela)).",
					"O Advance Rule espera algo que não existe na tela: `Audio Ended` sem AudioPlayer, `Responses Complete` sem RatingScale ou TextHighlighter.",
				],
			},
			{
				id: "escala-bloqueada",
				title: "A escala fica bloqueada",
				bullets: [
					"Algum áudio da tela não tocou até o fim. Com vários players, todos precisam terminar.",
					"O AudioPlayer está com Hidden ativo e Autoplay desligado: o participante não consegue tocar o áudio.",
					"A URL do áudio não carrega. Teste o link em uma aba anônima.",
				],
			},
			{
				id: "componente-vazio",
				title: "Um componente aparece vazio",
				bullets: [
					"O Column name do vínculo não é idêntico ao cabeçalho da coluna.",
					"A célula daquela linha está vazia.",
					"A tela está em um bloco sem linhas (a linha automática foi apagada) e o vínculo não tem Fallback.",
				],
			},
			{
				id: "ordem-inesperada",
				title: "A ordem não é a esperada",
				bullets: [
					"**SHUFFLE** está em **Off (spreadsheet order)**: as linhas seguem a ordem da tabela.",
					"As linhas estão em grupos (`group`) ou blocos diferentes e por isso não trocam de lugar entre si.",
					"Uma linha marcada como `fixed` não se move.",
				],
			},
			{
				id: "participante-sem-linhas",
				title: "O participante não vê nenhuma tentativa",
				bullets: [
					"As condições estão ativas e nenhuma linha tem `cond` igual ao grupo dele nem `cond` vazio.",
				],
			},
			{
				id: "link-recusado",
				title: "O link mostra erro ao começar",
				bullets: [
					"O modo é **From URL (?condition=)** e o link foi aberto sem `?condition=`, ou com um grupo que não existe. O participante vê `Could not assign a participant condition`. Confira o final do link (ex.: `?condition=A`).",
				],
			},
		],
	},
];

export const DEFAULT_DOC_CATEGORY = DOC_PAGES[0].categoryId;
export const DEFAULT_DOC_SLUG = DOC_PAGES[0].slug;
