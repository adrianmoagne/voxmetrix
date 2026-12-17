import type { Translation } from "../i18n-types.js";

const en = {
	App: "VoxMetrix",
	Roles: {
		Admin: "Admin",
		Participant: "Participant",
	},
	Login: {
		Title: "Hello, insert your credentials to login.",
		Placeholders: {
			Email: "Email",
			Password: "Password",
		},
		InvalidCredentials: "Email or password is incorrect.",
		Failed: "Couldn't log in. Try again.",
		AccountCreated: "Account created. You can log in now.",
	},
	SignUp: {
		AccountTitle: "Let's create your credentials.",
		ClosedTitle: "Sign-up is closed",
		ClosedText:
			"New accounts are created by the researcher who runs this VoxMetrix server. Ask them for your login details.",
		GoToLogin: "Go to login",
		PersonalTitle: "Welcome, tell us who you are.",
		Placeholders: {
			Name: "Name",
			Username: "Username",
			Institution: "Institution",
			Phone: "Phone",
			Email: "Email",
			Password: "Password",
			Description: "About you ... purposes ...",
			ConfirmPassword: "Confirm Password",
		},
	},
	AudioPlayer: {
		PlaybackFailed: "Couldn’t play the audio. Check your connection or the audio link.",
		Retry: "Try again",
	},
	Medias: {
		Title: "Medias",
		Subtitle: "See all your images and audio files.",
		Filters: {
			All: "All",
			Audio: "Audio",
			Image: "Image",
			InUse: "In Use",
			Name: "Name",
			Size: "Size",
		},
	},
	Modals: {
		MediaViewer: {
			Title: "Media Viewer",
			Details: {
				Subtitle: "Details",
				Type: "Type",
				Filename: "Filename",
				Size: "Size",
				UploadAt: "Uploaded at",
				URL: "URL",
				UsedIn: "Used in",
				Extension: "Extension",
			},
			Of: "of {total} medias",
		},
		AppSettings: {
			Language: "Language",
			ChangeLanguage: "Change application language",
			Theme: "Theme",
			ChangeTheme: "Change application appearance",
			Light: "Light",
			Dark: "Dark",
		},
		Upload: {
			Title: "Upload Files",
			DragAndDrop: "Drag and drop files here, or click to select files",
			SelectFiles: "Select Files",
			SelectedFiles: "Selected Files ({count})",
			ClearAll: "Clear All",
			SupportedFormats: "Supported formats: Audio (MP3, WAV, etc.) and Images (JPG, PNG, etc.)",
		},
	},
	Buttons: {
		Next: "Next",
		Back: "Back",
		Submit: "Submit",
		Enter: "Enter",
		Upload: "Upload",
		Download: "Download",
		Delete: "Delete",
		New: "New",
	},
	Sidebar: {
		Search: "Search",
		Nav: {
			Projects: "Projects",
			Medias: "Medias",
		},
	},
	Breadcrumbs: {
		admin: "Admin",
		projects: "Projects",
		medias: "Medias",
		create: "Create",
		edit: "Edit",
	},
	SystemErrors: {
		InvalidEmail: "Invalid email address.",
		InvalidPassword:
			"Password does not meet the requirements. Min {minLength} characters, at least.",
		InvalidConfirmPassword: "Passwords do not match.",
		RequiredField: "The field {name} is required.",
		EmailAlreadyExists: "This email is already registered.",
		UsernameAlreadyExists: "This username is already taken.",
		RegistrationClosed: "Sign-up is closed on this server.",
		SignUpFailed: "Couldn't create the account. Try again.",
		ServerUnreachable: "Couldn't reach the server. Check your connection and try again.",
	},
	Links: {
		SignUp: "Sign Up",
		Login: "Login",
	},
	UserControl: {
		Logout: "Logout",
		Settings: "Settings",
	},
	Languages: {
		English: "English",
		Portuguese: "Português",
	},
} satisfies Translation;

export default en;