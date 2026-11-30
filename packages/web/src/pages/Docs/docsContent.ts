import type { DocCategory, DocPage } from "./docs.types";

export const DOC_CATEGORIES: DocCategory[] = [
	{ id: "introducao", label: "Primeiros Passos" },
	{ id: "estrutura", label: "Estrutura (BLOCKS)" },
	{ id: "componentes", label: "Componentes (CHILDREN)" },
	{ id: "comportamentos", label: "Comportamentos (BEHAVIORS)" },
	{ id: "dados", label: "Dados e Execução (DATA)" },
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
			"Entenda a arquitetura conceitual do editor do VoxMetrix e como projetos, blocos, etapas, componentes, comportamentos e a planilha de dados trabalham juntos.",
		keywords: ["visão geral", "arquitetura", "hierarquia", "blocos", "etapas", "navegador", "chrome"],
		sections: [
			{
				id: "hierarquia",
				title: "Hierarquia de um experimento",
				paragraphs: [
					"Todo experimento criado no VoxMetrix segue uma hierarquia em quatro níveis: Projeto (Project) → Experimento (Experiment) → Blocos (Blocks) → Etapas (Steps).",
					"A interface do editor utiliza rótulos em inglês (BLOCKS, DATA, RESULTS, SETTINGS, PROPERTIES, BEHAVIORS). Esta documentação mapeia exatamente esses controles para que você encontre rapidamente cada recurso.",
				],
				keyValueTable: {
					headers: ["Área do editor", "Função"],
					rows: [
						["BLOCKS", "Define a sequência de blocos e etapas (telas, fixação, calibração, validação e feedback)."],
						["DATA", "Planilha de tentativas/estímulos (colunas, linhas associadas aos blocos e aleatorização)."],
						["RESULTS", "Visualização e exportação das respostas coletadas dos participantes."],
						["SETTINGS", "Descrição do experimento e configuração de atribuição de grupos/condições."],
					],
				},
				screenshot: {
					src: "/docs/02_blocos_etapas.png",
					alt: "Visão geral da aba BLOCKS no editor de experimentos do VoxMetrix",
					caption:
						"Visão geral do editor: barra superior (nome, Run, Save Experiment), navegação lateral (BLOCKS, DATA, RESULTS, SETTINGS) e catálogo de etapas.",
				},
			},
			{
				id: "regra-blocos",
				title: "Regra fundamental de execução",
				paragraphs: [
					"Cada bloco executa uma vez para cada linha associada a ele na aba DATA. Assim, se um bloco possui 3 linhas na planilha, todas as etapas daquele bloco rodam 3 vezes — carregando os valores de cada linha.",
					"Se um bloco não tiver nenhuma linha na planilha DATA, ele executa uma única vez. Isso é útil para etapas únicas, como telas de boas-vindas, instruções ou calibração inicial.",
				],
				callout: {
					tone: "info",
					title: "Requisito de navegador",
					body: "Utilize Google Chrome ou Microsoft Edge em computador (desktop), especialmente ao testar experimentos com rastreamento ocular (webcam).",
				},
			},
		],
	},
	{
		categoryId: "introducao",
		slug: "projetos",
		title: "Projetos e Experimentos",
		badge: "Projects",
		summary:
			"Como navegar pela área de projetos, criar ou abrir experimentos e entender a diferença entre arquivos enviados em Medias e URLs externas.",
		keywords: ["projects", "my projects", "create new", "medias", "import", "export", "duplicar"],
		sections: [
			{
				id: "my-projects",
				title: "Painel My Projects",
				paragraphs: [
					"Após entrar na plataforma, você visualiza a lista de projetos em My Projects. Clique sobre o nome de um projeto para acessar seus experimentos ou clique em Create New para criar um novo projeto.",
				],
				screenshot: {
					src: "/docs/01_projetos.png",
					alt: "Tela inicial My Projects do VoxMetrix",
					caption: "Tela My Projects com a navegação lateral (Projects e Medias) e o botão Create New.",
				},
			},
			{
				id: "acoes-projeto",
				title: "Ações dentro de um projeto",
				bullets: [
					"Criar novo experimento: abre o editor vazio pronto para configurar blocos, telas e dados.",
					"Abrir experimento: clique no experimento listado para continuar editando ou inspecionar resultados.",
					"Duplicar, exportar e importar: experimentos podem ser exportados e importados como arquivos .experiment.json.",
					"Convidar participantes: gera o link público de execução (/experiment/run/:id).",
				],
				callout: {
					tone: "tip",
					title: "Mídias na nuvem vs. Medias",
					body: "Qualquer componente de áudio ou imagem aceita URLs diretas hospedadas na nuvem (https://...). Você só precisa usar a aba Medias se quiser enviar arquivos do seu computador para o servidor.",
				},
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
			"Blocos agrupam sequências de etapas e controlam quantas vezes aquela sequência se repete conforme as linhas da planilha DATA.",
		keywords: ["block", "blocks", "add block", "repetição", "ordem", "execução"],
		sections: [
			{
				id: "gerenciar-blocos",
				title: "Criando e organizando blocos",
				paragraphs: [
					"Na aba BLOCKS, clique em + Add Block para criar um bloco. Você pode renomear o bloco diretamente no cabeçalho do cartão (por exemplo, Introdução ou Avaliação) e reordenar blocos quando necessário.",
					"Cada cartão de bloco exibe quantas vezes ele será executado com base nas linhas associadas a ele na aba DATA.",
				],
				bullets: [
					"Blocos sem linhas na aba DATA executam uma única vez na posição em que aparecem.",
					"Blocos com N linhas na aba DATA executam N vezes, uma para cada linha correspondente.",
					"Você pode combinar vários blocos em sequência (por exemplo: bloco inicial sem linhas → bloco de tentativas com N linhas).",
				],
			},
		],
	},
	{
		categoryId: "estrutura",
		slug: "etapas",
		title: "Etapas (Steps)",
		badge: "Steps",
		summary:
			"Catálogo das cinco etapas que podem ser inseridas dentro de um bloco clicando em + Add Step.",
		keywords: ["step", "steps", "screen", "fixation", "calibration", "validation", "feedback", "add step"],
		sections: [
			{
				id: "catalogo-etapas",
				title: "Tipos de etapa disponíveis",
				paragraphs: [
					"Dentro de qualquer bloco, clique em + Add Step para abrir o catálogo de etapas. A ordem vertical das etapas dentro do bloco define a ordem exata de execução em cada tentativa.",
				],
				screenshot: {
					src: "/docs/02_blocos_etapas.png",
					alt: "Menu + Add Step aberto mostrando os 5 tipos de etapa",
					caption: "Catálogo + Add Step com Screen, Fixation, Calibration, Validation e Feedback.",
				},
				keyValueTable: {
					headers: ["Etapa", "Descrição e uso"],
					rows: [
						["Screen", "Tela visual baseada em grade (1x1, 2x2 ou 3x3). Clicar nela abre o Editor de Tela para adicionar componentes e comportamentos."],
						["Fixation", "Etapa independente que exibe uma cruz de fixação central por um tempo fixo antes da próxima etapa."],
						["Calibration", "Etapa de calibração de rastreamento ocular via webcam (WebGazer). Solicita acesso à câmera e guia os pontos de calibração."],
						["Validation", "Etapa de validação da acurácia do rastreamento ocular logo após a calibração."],
						["Feedback", "Etapa dedicada para encerramento / feedback do participante."],
					],
				},
			},
			{
				id: "propriedades-etapas",
				title: "Propriedades de etapas não-visuais",
				paragraphs: [
					"Ao clicar em uma etapa Fixation, Calibration, Validation ou Feedback, suas configurações aparecem diretamente no formulário de propriedades da etapa.",
				],
				propsTable: [
					{
						name: "durationMs",
						uiLabel: "Duration (ms) — Fixation",
						type: "number",
						defaultValue: "1000",
						bindable: true,
						description: "Duração da cruz de fixação em milissegundos (ex.: 3000 para 3 segundos).",
					},
					{
						name: "hideCursor",
						uiLabel: "Hide Cursor — Fixation",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Oculta o cursor do mouse durante a exibição da cruz de fixação.",
					},
					{
						name: "preset",
						uiLabel: "Preset — Calibration / Validation",
						type: "string",
						defaultValue: "padrão",
						bindable: true,
						description: "Configuração opcional de pontos da calibração ou validação (deixe vazio para o padrão).",
					},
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
			"Como posicionar componentes na grade da tela, editar propriedades, ajustar alinhamento (PLACEMENT) e usar a prévia rápida.",
		keywords: ["screen", "grid", "1x1", "2x2", "3x3", "children", "properties", "placement", "preview"],
		sections: [
			{
				id: "layout-grade",
				title: "Grade e posicionamento",
				paragraphs: [
					"Ao clicar em uma etapa Screen, o Editor de Tela é aberto. No topo você escolhe o nome da tela, o formato da grade (1x1, 2x2 ou 3x3) e o botão Preview (que pré-visualiza apenas a tela atual).",
					"Clique no botão + de qualquer célula da grade (ou use a aba CHILDREN à direita) para inserir componentes. Na grade 3x3, as células esquerda, centro e direita permitem dispor estímulos lado a lado ou empilhados.",
				],
				screenshot: {
					src: "/docs/03_editor_tela_binding.png",
					alt: "Editor de Tela com grade 3x3 e painel PROPERTIES",
					caption: "Editor de Tela com grade 3x3, componentes na célula central e painel PROPERTIES à direita.",
				},
			},
			{
				id: "placement",
				title: "Propriedades de posicionamento (PLACEMENT)",
				paragraphs: [
					"Todo componente adicionado à tela possui um bloco PLACEMENT no final da aba PROPERTIES:",
				],
				propsTable: [
					{
						name: "position",
						uiLabel: "Seletor visual de célula",
						type: "grid cell",
						defaultValue: "Centro",
						description: "Define em qual célula da grade o componente aparece (ex.: esquerda, centro, direita, topo ou base).",
					},
					{
						name: "order",
						uiLabel: "ORDER",
						type: "number",
						defaultValue: "0",
						description: "Ordem vertical quando há mais de um componente na mesma célula.",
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
						description: "Alinhamento vertical aplicado aos componentes da célula.",
					},
					{
						name: "spaceBefore",
						uiLabel: "SPACE ABOVE (PX)",
						type: "number",
						defaultValue: "0",
						description: "Espaçamento vertical extra (em pixels) acima do componente.",
					},
				],
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "text",
		title: "Text",
		badge: "Child",
		summary:
			"Exibe títulos, instruções, rótulos de estímulos ou mensagens dinâmicas com suporte a formatação Markdown simples.",
		keywords: ["text", "markdown", "título", "rótulo", "font size", "align"],
		sections: [
			{
				id: "text-props",
				title: "Propriedades",
				paragraphs: [
					"O componente Text renderiza texto estático (VALUE) ou dinâmico vinculado a uma coluna da planilha (BINDING). O campo aceita Markdown simples: # Título, - lista, 1. lista numerada, **negrito**, *itálico* e linha em branco para novo parágrafo.",
				],
				propsTable: [
					{
						name: "text",
						uiLabel: "TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Conteúdo textual a exibir. Aceita formatação Markdown básica.",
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
		badge: "Child",
		summary:
			"Reproduz arquivos de áudio (via URL direta ou mídia enviada) com controle de reprodução automática e visibilidade do player.",
		keywords: ["audio", "audioplayer", "audio source", "autoplay", "hidden", "reprodutor", "som"],
		sections: [
			{
				id: "audio-props",
				title: "Propriedades",
				paragraphs: [
					"Use AudioPlayer para apresentar estímulos sonoros. Você pode adicionar um ou vários AudioPlayers na mesma tela e vincular cada um a uma coluna distinta da planilha DATA.",
				],
				propsTable: [
					{
						name: "audioSrc",
						uiLabel: "AUDIO SOURCE",
						type: "string (URL)",
						defaultValue: '""',
						bindable: true,
						description: "URL do arquivo de áudio ou vínculo (BINDING) para uma coluna da aba DATA.",
					},
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Rótulo opcional exibido junto ao reprodutor.",
					},
					{
						name: "autoplay",
						uiLabel: "AUTOPLAY",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Quando ativado, o áudio inicia automaticamente assim que a tela (ou a revelação pós-fixação) aparece.",
					},
					{
						name: "hidden",
						uiLabel: "HIDDEN",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Quando ativado, oculta visualmente os controles do player na tela (útil em combinação com Autoplay).",
					},
				],
				callout: {
					tone: "tip",
					title: "Interação com RatingScale",
					body: "Quando há AudioPlayer(s) e uma RatingScale na mesma tela, o participante precisa ouvir os áudios até o final para liberar o envio da resposta.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "image",
		title: "Image",
		badge: "Child",
		summary:
			"Exibe imagens estáticas ou vinculadas a colunas da planilha, com suporte automático a rastreamento ocular e embaralhamento de estímulos.",
		keywords: ["image", "imagem", "image source", "alt text", "lado a lado", "aoi"],
		sections: [
			{
				id: "image-props",
				title: "Propriedades",
				paragraphs: [
					"O componente Image exibe imagens a partir de URLs na nuvem ou mídias da plataforma. Na grade 3x3, você pode posicionar duas imagens em células opostas (por exemplo, centro-esquerda e centro-direita) para apresentá-las lado a lado.",
				],
				propsTable: [
					{
						name: "imageSrc",
						uiLabel: "IMAGE SOURCE",
						type: "string (URL)",
						defaultValue: '""',
						bindable: true,
						description: "URL da imagem ou vínculo (BINDING) para uma coluna da aba DATA.",
					},
					{
						name: "alt",
						uiLabel: "ALT TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Texto alternativo descritivo da imagem.",
					},
				],
				callout: {
					tone: "info",
					title: "Alvo de rastreamento ocular",
					body: "Imagens são automaticamente reconhecidas como áreas de interesse (trackable) quando o comportamento Eye Tracking está ativo na tela.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "rating-scale",
		title: "RatingScale",
		badge: "Child",
		summary:
			"Coleta respostas em escalas ordinais, numéricas, comparativas ou de escolha binária, com rótulos e valores personalizáveis.",
		keywords: ["rating", "ratingscale", "escala", "likert", "opções", "scale", "layout", "confirm"],
		sections: [
			{
				id: "rating-props",
				title: "Propriedades",
				paragraphs: [
					"A RatingScale permite definir qualquer conjunto ordenado de opções — cada opção possui um valor numérico (value) gravado nos resultados e um rótulo (label) exibido ao participante.",
				],
				propsTable: [
					{
						name: "prompt",
						uiLabel: "PROMPT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Pergunta ou instrução exibida acima das opções da escala.",
					},
					{
						name: "scale",
						uiLabel: "SCALE",
						type: "Array<{ value: number, label: string }>",
						defaultValue: "[]",
						bindable: true,
						description: "Lista ordenada de opções (valor numérico + texto exibido). Você pode adicionar, remover, editar e reordenar opções.",
					},
					{
						name: "layout",
						uiLabel: "LAYOUT",
						type: '"vertical" | "horizontal"',
						defaultValue: '"vertical"',
						bindable: true,
						description: "Disposição visual das opções em lista vertical ou linha horizontal.",
					},
					{
						name: "confirmLabel",
						uiLabel: "CONFIRM BUTTON",
						type: "string",
						defaultValue: '"Confirm"',
						bindable: true,
						description: "Texto do botão de confirmação da resposta.",
					},
					{
						name: "lockedHint",
						uiLabel: "LOCKED HINT",
						type: "string",
						defaultValue: "mensagem padrão",
						bindable: true,
						description: "Aviso exibido enquanto a resposta está bloqueada aguardando a reprodução do(s) áudio(s).",
					},
				],
				callout: {
					tone: "tip",
					title: "Avanço automático após responder",
					body: "Para que a tela avance automaticamente assim que o participante confirmar a nota, ative o comportamento Advance Rule com When = Responses Complete.",
				},
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "text-highlighter",
		title: "TextHighlighter",
		badge: "Child",
		summary:
			"Permite que o participante destaque trechos específicos de um texto exibido na tela.",
		keywords: ["highlighter", "texthighlighter", "destacar", "marcação", "texto"],
		sections: [
			{
				id: "highlighter-props",
				title: "Propriedades",
				propsTable: [
					{
						name: "text",
						uiLabel: "TEXT",
						type: "string",
						defaultValue: '""',
						bindable: true,
						description: "Texto no qual o participante poderá selecionar e destacar trechos.",
					},
					{
						name: "highlightColor",
						uiLabel: "HIGHLIGHT COLOR",
						type: "string (CSS color)",
						defaultValue: '"rgba(255,255,0,0.3)"',
						bindable: true,
						description: "Cor aplicada aos trechos destacados.",
					},
					{
						name: "instructions",
						uiLabel: "INSTRUCTIONS",
						type: "string",
						defaultValue: "padrão",
						bindable: true,
						description: "Instrução breve exibida ao participante.",
					},
					{
						name: "confirmLabel",
						uiLabel: "CONFIRM BUTTON",
						type: "string",
						defaultValue: "padrão",
						bindable: true,
						description: "Rótulo do botão de confirmação.",
					},
				],
			},
		],
	},
	{
		categoryId: "componentes",
		slug: "continue-button",
		title: "ContinueButton",
		badge: "Child",
		summary:
			"Botão de ação para permitir que o participante avance manualmente de uma tela para a próxima.",
		keywords: ["continue", "continuebutton", "botão", "avançar", "label"],
		sections: [
			{
				id: "continue-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione ContinueButton em telas de instruções ou transição manual. Combine-o com o comportamento Advance Rule configurado em Continue Click.",
				],
				propsTable: [
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '"Continue"',
						bindable: true,
						description: "Texto exibido no botão (ex.: Continuar).",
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
			"Comportamentos controlam regras de execução acopladas a uma tela: avanço, progresso de áudio, fixação, embaralhamento de estímulos e rastreamento ocular.",
		keywords: ["behaviors", "comportamentos", "regras", "tela"],
		sections: [
			{
				id: "como-ativar",
				title: "Ativando e configurando comportamentos",
				paragraphs: [
					"Dentro do Editor de Tela, abra a aba BEHAVIORS no painel direito. Clique em qualquer comportamento para ativá-lo na tela; um ponto colorido indica que ele está ativo.",
					"Para ajustar as propriedades de um comportamento ativo, clique novamente sobre ele — o editor abrirá suas opções na aba PROPERTIES. Para removê-lo, clique no ícone de lixeira.",
				],
				screenshot: {
					src: "/docs/04_comportamentos.png",
					alt: "Aba BEHAVIORS no Editor de Tela mostrando os 5 comportamentos",
					caption:
						"Os cinco comportamentos disponíveis para telas novas: Eye Tracking, Advance Rule, Fixation Gate, Audio Progress e Shuffle Stimuli.",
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
			"Controla qual evento faz o experimento avançar da tela atual para a próxima etapa ou tentativa.",
		keywords: ["advance", "advance rule", "when", "continue-click", "audio-ended", "responses-complete", "timeout"],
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
						description: "Define o gatilho de avanço da tela.",
					},
					{
						name: "timeoutMs",
						uiLabel: "TIMEOUT (MS)",
						type: "number",
						defaultValue: "5000",
						bindable: true,
						description: "Exibido apenas quando When = Timeout. Tempo em milissegundos antes de avançar automaticamente.",
					},
				],
				keyValueTable: {
					headers: ["Opção de When", "Comportamento em execução"],
					rows: [
						["Continue Click", "Avança quando o participante clica no componente ContinueButton."],
						["Responses Complete", "Avança automaticamente após o participante confirmar todas as respostas da tela (ex.: RatingScale)."],
						["Audio Ended", "Avança automaticamente assim que o áudio termina de tocar."],
						["Timeout", "Avança automaticamente após decorridos timeoutMs milissegundos."],
					],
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
			"Exibe um indicador visual do andamento das tentativas com áudio ao longo do experimento (ex.: 1 / 3).",
		keywords: ["audio progress", "progresso", "contador", "label"],
		sections: [
			{
				id: "audio-progress-props",
				title: "Propriedades",
				paragraphs: [
					"Ao ativar Audio Progress na tela de tentativa, o participante visualiza automaticamente em qual áudio/tentativa se encontra e quantos restam.",
				],
				propsTable: [
					{
						name: "label",
						uiLabel: "LABEL",
						type: "string",
						defaultValue: '"Audio"',
						bindable: true,
						description: "Rótulo exibido junto ao contador de progresso.",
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
			"Exibe uma cruz de fixação por um tempo configurável antes de revelar os estímulos da própria tela.",
		keywords: ["fixation", "fixation gate", "cruz", "3000", "durationMs", "hideCursor"],
		sections: [
			{
				id: "fixation-gate-props",
				title: "Propriedades",
				paragraphs: [
					"Diferente da etapa Fixation (que é uma etapa separada no bloco), o Fixation Gate atua diretamente na própria tela: exibe a cruz de fixação por durationMs milissegundos e, ao término, revela os estímulos (e inicia áudios em autoplay).",
				],
				propsTable: [
					{
						name: "durationMs",
						uiLabel: "DURATION (MS)",
						type: "number",
						defaultValue: "1000",
						bindable: true,
						description: "Tempo da cruz de fixação em milissegundos (ex.: 3000 para 3 segundos).",
					},
					{
						name: "hideCursor",
						uiLabel: "HIDE CURSOR",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Oculta o cursor do mouse enquanto a cruz de fixação estiver visível.",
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
			"Sorteia aleatoriamente, a cada tentativa, qual coluna vinculada da planilha aparece em cada componente selecionado.",
		keywords: ["shuffle stimuli", "contrabalanceamento", "aleatório", "sortear", "trocar", "colunas", "lados"],
		sections: [
			{
				id: "como-funciona-shuffle-stimuli",
				title: "Como funciona",
				paragraphs: [
					"Quando uma tela possui dois ou mais componentes vinculados a colunas diferentes da planilha (por exemplo, dois componentes Image ou dois ou mais AudioPlayers), o Shuffle Stimuli permite selecionar quais componentes devem trocar suas colunas vinculadas entre si de forma aleatória em cada tentativa.",
					"Os rótulos e posições na tela permanecem fixos — apenas as fontes de dados (colunas) são permutadas entre os componentes selecionados. Componentes não marcados permanecem sempre com sua coluna original fixa.",
				],
				propsTable: [
					{
						name: "entityUids",
						uiLabel: "Seleção de componentes (checkboxes)",
						type: "string[]",
						defaultValue: "[]",
						description: "Marque os componentes da tela (mínimo 2, todos vinculados via BINDING) que terão suas colunas permutadas aleatoriamente a cada tentativa.",
					},
				],
				callout: {
					tone: "info",
					title: "Registro automático nos resultados",
					body: "A atribuição sorteada em cada tentativa (qual coluna apareceu em qual componente) é gravada automaticamente nos resultados para análise posterior.",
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
			"Ativa a captura de olhar via webcam (WebGazer) sincronizada com a tela e com o áudio, gravando amostras de olhar e áreas de interesse.",
		keywords: ["eye tracking", "rastreamento ocular", "webcam", "webgazer", "startOn", "stopOn", "hideCursor", "calibration"],
		sections: [
			{
				id: "eye-tracking-props",
				title: "Propriedades",
				paragraphs: [
					"Adicione Eye Tracking à tela onde o olhar do participante deve ser registrado. Para calibrar e validar a câmera antes da avaliação, adicione etapas Calibration e Validation nos blocos anteriores (ou configure a política de calibração).",
				],
				propsTable: [
					{
						name: "startOn",
						uiLabel: "START ON",
						type: '"screen-enter" | "audio-start"',
						defaultValue: '"screen-enter"',
						description: "Momento de início da captura: na entrada da tela (Screen Enter) ou ao iniciar o áudio (Audio Start).",
					},
					{
						name: "stopOn",
						uiLabel: "STOP ON",
						type: '"audio-end" | "continue-click" | "responses-complete" | "screen-exit"',
						defaultValue: '"audio-end"',
						description: "Momento de encerramento da captura (ex.: Audio End ao final do áudio).",
					},
					{
						name: "hideCursor",
						uiLabel: "HIDE CURSOR",
						type: "boolean",
						defaultValue: "false",
						bindable: true,
						description: "Oculta o cursor do mouse durante a captura do olhar para evitar distrações visuais.",
					},
					{
						name: "calibrationPolicy",
						uiLabel: "CALIBRATION POLICY",
						type: '"none" | "once-before-first" | "per-block"',
						defaultValue: '"none"',
						description: "Política automática de calibração caso não utilize etapas explícitas de Calibration/Validation.",
					},
				],
			},
		],
	},

	// -------------------------------------------------------------------------
	// 5. Dados e Execução (DATA)
	// -------------------------------------------------------------------------
	{
		categoryId: "dados",
		slug: "bindings",
		title: "Vínculos (VALUE vs. BINDING)",
		badge: "BINDING",
		summary:
			"Conecte propriedades de qualquer componente a colunas da planilha DATA para reutilizar uma mesma tela em múltiplas tentativas.",
		keywords: ["binding", "value", "column name", "fallback", "vínculo", "dinâmico", "coluna"],
		sections: [
			{
				id: "como-vincular",
				title: "Alternando de VALUE para BINDING",
				paragraphs: [
					"No painel PROPERTIES de qualquer componente, a maioria dos campos exibe no canto direito um botão alternador entre VALUE e BINDING:",
				],
				bullets: [
					"VALUE (padrão): o valor digitado é fixo e aparece igual em todas as execuções da tela.",
					"BINDING: abre o campo Column name (e Fallback opcional). Digite o nome exato de uma coluna criada na aba DATA — por exemplo, mensagem.",
					"Durante a execução do experimento, o VoxMetrix substitui automaticamente o valor pela célula daquela coluna na linha atual da planilha.",
				],
				screenshot: {
					src: "/docs/03_editor_tela_binding.png",
					alt: "Propriedade TEXT alternada para BINDING com Column name mensagem",
					caption:
						"Exemplo neutro: a propriedade TEXT do componente Text foi alternada para BINDING apontando para a coluna mensagem.",
				},
				callout: {
					tone: "warning",
					title: "Nome exato da coluna",
					body: "O nome digitado em Column name deve coincidir exatamente (em minúsculas/sublinhados) com o cabeçalho da coluna na aba DATA.",
				},
			},
		],
	},
	{
		categoryId: "dados",
		slug: "planilha",
		title: "Planilha (DATA) e Aleatorização",
		badge: "DATA",
		summary:
			"Gerencie colunas de variáveis, associe linhas aos blocos corretos e configure a aleatorização de tentativas dentro de grupos.",
		keywords: ["data", "planilha", "spreadsheet", "shuffle", "within group", "fixed", "group", "cond", "add trial"],
		sections: [
			{
				id: "estrutura-planilha",
				title: "Estrutura da planilha EXPERIMENT DATA",
				paragraphs: [
					"A aba DATA organiza todas as tentativas do experimento em formato tabular. Clique no botão + à direita do cabeçalho para adicionar novas colunas de dados e em + Add trial para inserir novas linhas.",
				],
				screenshot: {
					src: "/docs/05_planilha_data.png",
					alt: "Aba DATA mostrando colunas fixas, coluna mensagem, linhas e seletor SHUFFLE",
					caption:
						"Aba DATA com as colunas do sistema (block, fixed, group, cond), a coluna personalizada mensagem, duas linhas e o seletor SHUFFLE.",
				},
				keyValueTable: {
					headers: ["Coluna / Controle", "Função"],
					rows: [
						["block", "Seleciona qual bloco será executado para aquela linha. Cada linha gera 1 execução do bloco selecionado."],
						["fixed", "Quando o embaralhamento está ativo, trava a posição daquela linha para que ela não seja movida."],
						["group", "Nome do grupo de aleatorização. Linhas do mesmo bloco com o mesmo valor em group (e sem fixed) são embaralhadas entre si."],
						["cond", "Condição/grupo de participante (opcional, usado com Participant Assignment em SETTINGS)."],
						["+ (Add column)", "Cria uma nova coluna de dados (ex.: mensagem, audio_src, image_a)."],
						["+ Add trial", "Adiciona uma nova linha à planilha."],
					],
				},
			},
			{
				id: "aleatorizacao",
				title: "Ativando a aleatorização (SHUFFLE)",
				paragraphs: [
					"No topo da aba DATA, o seletor SHUFFLE controla a ordem de execução das linhas:",
				],
				bullets: [
					"Off (spreadsheet order): executa as linhas exatamente na ordem em que aparecem na tabela.",
					"Within group: embaralha aleatoriamente, para cada participante, as linhas que pertencem ao mesmo bloco e ao mesmo grupo (group) e que não estão marcadas como fixed.",
				],
				callout: {
					tone: "tip",
					title: "Mesmo grupo de aleatorização",
					body: "Para garantir que um conjunto de tentativas seja embaralhado entre si, certifique-se de que todas as linhas apontam para o mesmo bloco, compartilham o mesmo valor em group (ou estão todas no grupo padrão) e possuem SHUFFLE = Within group.",
				},
			},
		],
	},
	{
		categoryId: "dados",
		slug: "previa-salvamento",
		title: "Prévia, Salvamento e Resultados",
		badge: "Run & Save",
		summary:
			"Como validar o experimento inteiro na prévia (Run), salvar alterações com segurança e inspecionar resultados e configurações.",
		keywords: ["run", "preview", "save", "salvar", "results", "settings", "webcam", "ctrl+s"],
		sections: [
			{
				id: "preview-vs-run",
				title: "Preview (tela) vs. Run (experimento completo)",
				keyValueTable: {
					headers: ["Botão", "O que executa"],
					rows: [
						["Preview (dentro do Editor de Tela)", "Mostra uma prévia rápida apenas da tela aberta, útil para conferir layout visual."],
						["Run (barra superior do editor)", "Executa o experimento inteiro na visão do participante (todos os blocos, calibração/validação, planilha e embaralhamento), sem gravar resultados."],
						["Save Experiment (ou Ctrl+S)", "Salva o experimento na sua conta. Verifique se o aviso Unsaved changes desapareceu."],
					],
				},
				callout: {
					tone: "warning",
					title: "Alterações não salvas",
					body: "Sair da aba ou voltar para o projeto sem clicar em Save Experiment descarta as alterações pendentes. Sempre salve antes de encerrar.",
				},
			},
			{
				id: "results-settings",
				title: "Abas RESULTS e SETTINGS",
				bullets: [
					"RESULTS: exibe as sessões coletadas dos participantes e permite exportar os dados estruturados do experimento.",
					"SETTINGS: permite editar a descrição do experimento e configurar Participant Assignment (atribuição aleatória ou via parâmetro de URL ?condition=).",
				],
			},
		],
	},
];

export const DEFAULT_DOC_CATEGORY = DOC_PAGES[0].categoryId;
export const DEFAULT_DOC_SLUG = DOC_PAGES[0].slug;
