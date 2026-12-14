import Papa from "papaparse";
import type {
	ExperimentResponseItem,
	ExperimentResult,
	ExperimentStep,
	ExperimentTrial,
} from "@/api/services/ExperimentService";

interface Highlight {
	start: number;
	end: number;
	text: string;
}

export interface ResultTrial extends ExperimentTrial {
	screenName?: string;
	rowUid?: string;
	durationMs?: number;
	scores?: number[];
	chosenColumn?: string;
	gaze?: { sampleCount: number; validSampleCount: number };
	highlights?: Highlight[];
}

export type ResultSession = Omit<ExperimentResult, "trials"> & { trials: ResultTrial[] };

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === "object" && value !== null && !Array.isArray(value);

export const getHighlights = (trial: ResultTrial): Highlight[] => {
	if (trial.highlights) return trial.highlights;
	const response = trial.response;
	return isRecord(response) && Array.isArray(response.highlights) ? response.highlights : [];
};

function trialFromStep(step: ExperimentStep, index: number): ResultTrial | undefined {
	if (step.screen && step.screen.kind !== "Screen") return;
	// Older steps and inserted recalibrations may have no screen metadata.
	const items: ExperimentResponseItem[] = step.responseItems?.length
		? step.responseItems
		: Object.entries(step.responses ?? {}).map(([entityUid, value]) => ({ entityUid, value }));
	const answers = step.screen
		? items
		: items.filter((item) => !["calibration", "validation", "feedback"].includes(item.entityUid));
	const gaze = step.extras?.gazeSummary;
	const tracksGaze = !!(gaze || step.extras?.gazeContext || step.extras?.targetBoundingBoxes);
	if (!answers.length && !tracksGaze) return;

	const highlights: Highlight[] = [];
	const scores: number[] = [];
	const responses: (string | number)[] = [];
	let hasHighlights = false;
	const shuffledPlayers = step.audios?.filter((audio) => audio.shownColumn && audio.label) ?? [];
	const isComparison = shuffledPlayers.length >= 2 && answers.length === 1;
	let chosenColumn: string | undefined;
	for (const item of answers) {
		const value = item.value;
		if (isRecord(value) && Array.isArray(value.highlights)) {
			hasHighlights = true;
			highlights.push(...value.highlights);
			continue;
		}
		const raw = isRecord(value) ? value.value : value;
		const score = item.score ?? (typeof raw === "number" ? raw : undefined);
		const label = item.label ?? (isRecord(value) ? value.label : undefined);
		if (score !== undefined) scores.push(score);
		if (typeof label === "string" && label) {
			responses.push(label);
			if (isComparison) {
				chosenColumn = shuffledPlayers.find((audio) => audio.label === label)?.shownColumn;
			}
		} else if (typeof raw === "number" || typeof raw === "string") {
			responses.push(raw);
		}
	}

	const duration =
		step.timing?.durationMs ??
		(step.startedAt != null && step.completedAt != null
			? Math.max(0, step.completedAt - step.startedAt)
			: undefined);
	const confirmed = answers.flatMap((item) =>
		item.confirmedAfterMs == null ? [] : [item.confirmedAfterMs]
	);
	return {
		trial_index: index,
		screen_id: step.screenUid,
		screenName: step.screen?.name,
		rowUid: step.rowUid,
		durationMs: duration,
		type: tracksGaze
			? "eyetracking"
			: hasHighlights
			? "textHighlighting"
			: isComparison
			? "xab"
			: "mos",
		audio_id: step.audios
			?.map((audio) => audio.source)
			.filter(Boolean)
			.join(" | "),
		response: responses.length > 1 ? responses.join(" | ") : responses[0],
		scores,
		chosenColumn,
		highlights: hasHighlights ? highlights : undefined,
		gaze,
		rt: confirmed.length ? Math.max(...confirmed) : answers.length ? duration : undefined,
	};
}

// Count one trial per response or gaze screen, even when it contains several questions.
export function toResultSession(result: ExperimentResult): ResultSession {
	if (!result.steps?.length) return { ...result, trials: result.trials ?? [] };
	const trials: ResultTrial[] = [];
	for (const step of result.steps) {
		const trial = trialFromStep(step, trials.length);
		if (trial) trials.push(trial);
	}
	return { ...result, trials };
}

export function trialType(trial: ResultTrial): "mos" | "xab" | "eyetracking" | "textHighlighting" {
	if (trial.type === "eyetracking" || trial.targets?.length || trial.quadrant_metrics)
		return "eyetracking";
	if (
		trial.type === "textHighlighting" ||
		(isRecord(trial.response) && "highlights" in trial.response)
	)
		return "textHighlighting";
	return trial.type === "xab" ? "xab" : "mos";
}

export function resultsCsv(sessions: ResultSession[]): string {
	const rows: (string | number | undefined)[][] = [
		[
			"Participant",
			"Trial Type",
			"Screen ID",
			"Audio ID",
			"Response",
			"Response Time (ms)",
			"Highlights Count",
			"Highlighted Text",
			"Target",
			"Fixation %",
			"Fixation Time (ms)",
			"Trial Time (ms)",
			"Quad A Time (ms)",
			"Quad A %",
			"Quad B Time (ms)",
			"Quad B %",
			"Quad C Time (ms)",
			"Quad C %",
			"Quad D Time (ms)",
			"Quad D %",
			"Row ID",
			"Score",
			"Chosen Column",
			"Gaze Samples",
			"Valid Gaze Samples",
		],
	];
	for (const session of sessions) {
		for (const trial of session.trials) {
			const type = trialType(trial);
			const highlights = getHighlights(trial);
			const quadrants = (["a", "b", "c", "d"] as const).flatMap((key) => {
				const metric = trial.quadrant_metrics?.[key];
				return [metric?.fixation_time_ms, metric?.fixation_percentage];
			});
			// Legacy eye-tracking trials carry one fixation record per target.
			for (const target of trial.targets?.length ? trial.targets : [undefined]) {
				rows.push([
					session.participantEmail || session.participantName || "Anonymous",
					type,
					trial.screen_id,
					trial.audio_id,
					typeof trial.response === "number" || typeof trial.response === "string"
						? trial.response
						: undefined,
					trial.rt,
					type === "textHighlighting" || trial.highlights ? highlights.length : undefined,
					highlights.map((h) => `[${h.start}-${h.end}]: "${h.text}"`).join("; "),
					target?.selector,
					target?.fixation_percentage,
					target?.fixation_time_ms,
					target?.total_trial_time_ms ?? trial.durationMs,
					...quadrants,
					trial.rowUid,
					trial.scores?.length === 1 ? trial.scores[0] : trial.scores?.join(" | "),
					trial.chosenColumn,
					trial.gaze?.sampleCount,
					trial.gaze?.validSampleCount,
				]);
			}
		}
	}
	return Papa.unparse(rows, { escapeFormulae: true });
}
