export enum SystemErrors {
	USER_NOT_FOUND = "User not found",
	INVALID_PASSWORD = "Invalid password",
	UNAUTHORIZED = "Unauthorized access",
	EMAIL_ALREADY_EXISTS = "Email already exists",
	USERNAME_ALREADY_EXISTS = "Username already exists",
	REGISTRATION_CLOSED = "Registration is closed",

	// Media
	NO_FILE_UPLOADED = "No file uploaded",
	UNSUPPORTED_FILE_TYPE = "Unsupported file type",

	// Experiment
	INVALID_EXPERIMENT_DATA = "Invalid experiment data",
	INVALID_EXPERIMENT_DEFINITION = "Invalid experiment definition",
	MISSING_REQUIRED_FIELDS = "Missing required fields",
	EXPERIMENT_NOT_FOUND = "Experiment not found",
	NO_GROUPS = "No participant conditions are configured for this experiment",
	MISSING_URL_CONDITION = "This experiment requires a condition in the URL (?condition=)",
	INVALID_URL_CONDITION = "The requested participant condition is not available for this experiment",

	// Result sessions
	SESSION_NOT_FOUND = "Session not found",
	SESSION_COMPLETED = "Session is already completed",
	INVALID_SESSION_DATA = "Invalid session data",
	INVALID_STEP_DATA = "Invalid step data",

	// Project
	PROJECT_NOT_FOUND = "Project not found",
}

export type TSystemErrors = keyof typeof SystemErrors;
