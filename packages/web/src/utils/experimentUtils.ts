import { Pages } from "@/@types";

/** Participant URL for the deployment the user is currently on (preview or production). */
export const buildParticipantShareUrl = (experimentId: string): string => {
	const path = Pages.ExperimentParticipant.replace(":id", experimentId);
	return `${window.location.origin}${path}`;
};
