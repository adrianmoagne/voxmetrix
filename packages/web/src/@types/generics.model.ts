import type { SelectOption } from "@leux/ui";

export const LocalStorageKeys = {
	SidebarCollapsed: "tts-sidebar-collapsed",
	I18NLocale: "i18n-locale",
};

export const Pages = {
	Base: "/",
	Login: "/login",
	SignUp: "/signup",
	Admin: "/admin",
	Projects: "/admin/projects",
	ProjectDetail: "/admin/projects/:id",
	ProjectExperimentCreate: "/admin/projects/:id/experiments/new",
	Experiment: "/admin/experiments/:id",
	Medias: "/admin/medias",
	// Unified routes (type-agnostic)
	ExperimentPreview: "/admin/experiment-preview/:id",
	ExperimentParticipant: "/experiment/run/:id",
	// Public documentation
	Docs: "/docs",
	DocsPage: "/docs/:category/:slug",
	// Entity engine preview
	ExperimentEnginePreview: "/admin/experiment-engine-preview",
	ScreenEntityEditorPreview: "/admin/screen-entity-editor-preview",
	ExperimentEditorPreview: "/admin/experiment-editor-preview",
};

export const ModalId = {
	MediaViewer: "media-viewer",
	AppSettings: "app-settings",
	Upload: "upload",
	NewProject: "new-project",
	InviteParticipants: "invite-participants",
	BulkMediaFill: "bulk-media-fill",
	Confirm: "confirm",
};

export const ModalSizes: Record<keyof typeof ModalId, number> = {
	MediaViewer: 720,
	AppSettings: 480,
	Upload: 520,
	NewProject: 400,
	InviteParticipants: 500,
	BulkMediaFill: 720,
	Confirm: 440,
};

export const LocalesArr: SelectOption[] = [
	{
		label: "English (US)",
		value: "en",
	},
	{
		label: "Português (Brasil)",
		value: "pt-BR",
	},
];
