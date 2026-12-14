import assert from "node:assert/strict";
import test from "node:test";
import Papa from "papaparse";
import { resultsCsv, toResultSession } from "../src/components/ExperimentResults/resultTrials.ts";

function exportedRows(result) {
	const csv = resultsCsv([toResultSession(result)]);
	const { data, errors } = Papa.parse(csv, { header: true });
	assert.deepEqual(errors, []);
	return data;
}

test("counts rating screens once, skipping instructions and calibration", () => {
	const result = {
		participantName: 'Teste, "A"',
		steps: [
			{ screenUid: "welcome", responses: {} },
			{ screenUid: "cal", screen: { kind: "CalibrationStep" }, responses: { calibration: {} } },
			{ screenUid: "revalidation", responses: { validation: {} } },
			{
				screenUid: "nota",
				rowUid: "r1",
				audios: [{ source: "test.wav" }],
				responseItems: [{ entityUid: "rating", score: 4, label: "4 - Bom", confirmedAfterMs: 555 }],
				responses: { rating: { value: 4, label: "4 - Bom" } },
				timing: { durationMs: 600 },
			},
			{
				screenUid: "nota",
				responses: { rating: { value: 0, label: "Neutro" } },
				startedAt: 10,
				completedAt: 10,
			},
		],
	};
	const rows = exportedRows(result);
	assert.equal(rows.length, 2);
	assert.equal(rows[0].Participant, result.participantName);
	assert.equal(rows[0]["Row ID"], "r1");
	assert.equal(rows[0]["Audio ID"], "test.wav");
	assert.equal(rows[0].Response, "4 - Bom");
	assert.equal(rows[0].Score, "4");
	assert.equal(rows[0]["Response Time (ms)"], "555");
	assert.equal(rows[1].Score, "0");
	assert.equal(rows[1]["Response Time (ms)"], "0");
});

test("uses the actual shuffled column for an XAB choice", () => {
	const [row] = exportedRows({
		steps: [
			{
				screenUid: "comparison",
				audios: [
					{ label: "X" },
					{ label: "A", shownColumn: "sistema_2" },
					{ label: "B", shownColumn: "sistema_1" },
				],
				responseItems: [{ entityUid: "choice", value: { value: 1, label: "A" } }],
			},
		],
	});
	assert.equal(row["Trial Type"], "xab");
	assert.equal(row.Response, "A");
	assert.equal(row["Chosen Column"], "sistema_2");
});

test("includes gaze-only trials without inventing fixation metrics", () => {
	const [row] = exportedRows({
		steps: [
			{
				screenUid: "gaze",
				responses: {},
				extras: { gazeSummary: { sampleCount: 50, validSampleCount: 42 } },
			},
		],
	});
	assert.equal(row["Trial Type"], "eyetracking");
	assert.equal(row["Gaze Samples"], "50");
	assert.equal(row["Valid Gaze Samples"], "42");
	assert.equal(row["Fixation %"], "");
	assert.equal(row["Response Time (ms)"], "");
});

test("keeps multiple answers in one trial and quotes highlighted text", () => {
	const rows = exportedRows({
		steps: [
			{
				screenUid: "text",
				responses: { rating: 2, text: { highlights: [{ start: 0, end: 8, text: 'a, "b"\nc' }] } },
			},
		],
	});
	assert.equal(rows.length, 1);
	assert.equal(rows[0].Score, "2");
	assert.equal(rows[0]["Highlights Count"], "1");
	assert.equal(rows[0]["Highlighted Text"], '[0-8]: "a, "b"\nc"');
});

test("keeps legacy trials and their per-target fixation data", () => {
	const [row] = exportedRows({
		trials: [
			{
				screen_id: "legacy",
				response: 0,
				rt: 0,
				targets: [{ selector: "left", fixation_percentage: 25, fixation_time_ms: 100 }],
			},
		],
	});
	assert.equal(row.Response, "0");
	assert.equal(row["Response Time (ms)"], "0");
	assert.equal(row.Target, "left");
	assert.equal(row["Fixation %"], "25");
});
