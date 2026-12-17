import type { BaseTranslation } from "../i18n-types.js";

const pt_BR = {
	App: "VoxMetrix",
	Roles: {
		Admin: "Administrador",
		Participant: "Participante",
	},
	Login: {
		Title: "Olá, insira suas credenciais para entrar.",
		Placeholders: {
			Email: "Email",
			Password: "Senha",
		},
		InvalidCredentials: "Email ou senha incorretos.",
		Failed: "Não foi possível entrar. Tente novamente.",
		AccountCreated: "Conta criada. Agora você pode entrar.",
	},
	SignUp: {
		AccountTitle: "Vamos criar suas credenciais.",
		ClosedTitle: "Cadastro fechado",
		ClosedText:
			"As contas novas são criadas pela pessoa pesquisadora responsável por este servidor do VoxMetrix. Peça a ela seus dados de acesso.",
		GoToLogin: "Ir para o login",
		PersonalTitle: "Bem-vindo, conte-nos quem você é.",
		Placeholders: {
			Name: "Nome",
			Institution: "Instituição",
			Phone: "Telefone",
			Email: "Email",
			Password: "Senha",
			Description: "Sobre você... propósitos...",
			ConfirmPassword: "Confirmar senha",
		},
	},
	AudioPlayer: {
		PlaybackFailed: "Não foi possível reproduzir o áudio. Verifique sua conexão ou o link do áudio.",
		Retry: "Tentar novamente",
	},
	Medias: {
		Title: "Mídias",
		Subtitle: "Veja todas as suas imagens e arquivos de áudio.",
		Filters: {
			All: "Todas",
			Audio: "Áudio",
			Image: "Imagem",
			InUse: "Em uso",
			Name: "Nome",
			Size: "Tamanho",
		},
	},
	Modals: {
		MediaViewer: {
			Title: "Visualizador de Mídia",
			Details: {
				Subtitle: "Detalhes",
				Type: "Tipo",
				Filename: "Nome do arquivo",
				Size: "Tamanho",
				UploadAt: "Enviado em",
				URL: "URL",
				UsedIn: "Usado em",
				Extension: "Extensão",
			},
			Of: "de {total:number} mídias",
		},
		AppSettings: {
			Language: "Idioma",
			ChangeLanguage: "Alterar idioma do aplicativo",
			Theme: "Tema",
			ChangeTheme: "Alterar aparência do aplicativo",
			Light: "Claro",
			Dark: "Escuro",
		},
	},
	Buttons: {
		Next: "Próximo",
		Back: "Voltar",
		Submit: "Enviar",
		Enter: "Entrar",
		Upload: "Enviar",
		Download: "Baixar",
		Delete: "Excluir",
		New: "Novo",
	},
	Sidebar: {
		Search: "Pesquisar",
		Nav: {
			Projects: "Projetos",
			Medias: "Mídias",
		},
	},
	Breadcrumbs: {
		admin: "Administrador",
		projects: "Projetos",
		medias: "Mídias",
		create: "Criar",
		edit: "Editar",
	},
	SystemErrors: {
		InvalidEmail: "Endereço de email inválido.",
		InvalidPassword: "A senha não atende aos requisitos. Mínimo de {minLength:number} caracteres.",
		InvalidConfirmPassword: "As senhas não coincidem.",
		RequiredField: "O campo {name:string} é obrigatório.",
		EmailAlreadyExists: "Este email já está cadastrado.",
		UsernameAlreadyExists: "Este nome de usuário já está em uso.",
		RegistrationClosed: "O cadastro está fechado neste servidor.",
		SignUpFailed: "Não foi possível criar a conta. Tente novamente.",
		ServerUnreachable: "Não foi possível falar com o servidor. Verifique sua conexão e tente novamente.",
	},
	Links: {
		SignUp: "Criar conta",
		Login: "Entrar",
	},
	UserControl: {
		Logout: "Sair",
		Settings: "Configurações",
	},
	Languages: {
		English: "Inglês",
		Portuguese: "Português",
	},
} satisfies BaseTranslation;

export default pt_BR;
