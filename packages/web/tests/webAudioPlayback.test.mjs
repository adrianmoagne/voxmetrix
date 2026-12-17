import assert from "node:assert/strict";
import test from "node:test";
import { resolveStudyAudioUrl } from "../src/utils/studyAudioUrls.ts";
import {
	createWebAudioTrack,
	loadAudioBuffer,
	PLAYBACK_START_LEAD_SEC,
} from "../src/utils/webAudioPlayback.ts";

const short = "https://tinyurl.com/67b3hefu";
const direct = "https://res.cloudinary.com/dksemmwll/video/upload/gt_0001_mefzbk.flac";

globalThis.AudioContext = class {
	state = "running";
	currentTime = 0;
	sources = [];

	async decodeAudioData() {
		return { duration: 8 };
	}

	createBufferSource() {
		const source = {
			connect() {},
			disconnect() {},
			stop() {},
			start(at, offset) {
				this.startAt = at;
				this.offset = offset;
			},
		};
		this.sources.push(source);
		return source;
	}
};
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = () => {};

test("matches only the published study links", () => {
	assert.equal(resolveStudyAudioUrl(" " + short + "\n"), direct);
	for (const url of [
		"https://tinyurl.com/other",
		short + "-other",
		"https://example.org/67b3hefu",
		"/api/media/files/voice.wav",
		direct + "?signature=abc",
	]) {
		assert.equal(resolveStudyAudioUrl(url), url);
	}
});

test("both short links and the direct URL share a single Web Audio download", async (t) => {
	const fetch = t.mock.method(globalThis, "fetch", async () => new Response("audio"));
	const buffers = await Promise.all(
		[short, "https://tinyurl.com/juktd79z", direct].map(loadAudioBuffer)
	);
	assert.equal(fetch.mock.callCount(), 1);
	assert.equal(fetch.mock.calls[0].arguments[0], direct);
	assert.ok(buffers.every((buffer) => buffer === buffers[0]));
});

test("a failed download can be retried without starting or completing the trial early", async (t) => {
	const fetch = t.mock.method(globalThis, "fetch", async () => new Response("audio"));
	fetch.mock.mockImplementationOnce(async () => {
		throw new TypeError("Network connection lost");
	});
	const track = createWebAudioTrack("https://tinyurl.com/4vuju923");
	await assert.rejects(track.play(), /connection lost/);
	assert.equal(track.isPlaying, false);
	assert.equal(track.isEnded, false);
	assert.deepEqual(track.getTimeline().segments, []);
	await track.play();
	assert.equal(fetch.mock.callCount(), 2);
	assert.equal(track.isPlaying, true);
	assert.equal(track.getTimeline().segments.length, 1);
	track.dispose();
});

test("overlapping Play requests wait for the complete file and schedule one segment", async (t) => {
	const body = Promise.withResolvers();
	t.mock.method(globalThis, "fetch", async () => ({ ok: true, arrayBuffer: () => body.promise }));
	const track = createWebAudioTrack("https://tinyurl.com/mry75ntf");
	const { audioContext } = track;
	const before = audioContext.sources.length;
	const ended = t.mock.fn();
	track.setOnEnded(ended);
	const requests = [track.preload(), track.play(), track.play()];
	await Promise.resolve();
	audioContext.currentTime = 6;
	assert.equal(track.positionAtContextTime(6), null);
	assert.equal(track.isPlaying, false);
	body.resolve(new ArrayBuffer(1));
	await Promise.all(requests);

	assert.equal(audioContext.sources.length, before + 1);
	const source = audioContext.sources.at(-1);
	assert.equal(source.startAt, 6 + PLAYBACK_START_LEAD_SEC);
	assert.equal(track.positionAtContextTime(6), null);
	for (const elapsed of [1, 7.5]) {
		const { positionSec } = track.positionAtContextTime(source.startAt + elapsed);
		assert.ok(Math.abs(positionSec - elapsed) < 1e-9);
	}
	assert.equal(ended.mock.callCount(), 0);
	source.onended();
	assert.equal(ended.mock.callCount(), 1);
	assert.equal(track.getTimeline().segments[0].endReason, "ended");
	track.dispose();
});

for (const action of ["pause", "stop", "dispose"]) {
	test(action + " while loading prevents a late playback", async (t) => {
		const download = Promise.withResolvers();
		t.mock.method(globalThis, "fetch", () => download.promise);
		const track = createWebAudioTrack("/media/" + action + ".wav");
		const pending = track.play();
		track[action]();
		download.resolve(new Response("audio"));
		await pending;
		assert.equal(track.isPlaying, false);
		assert.deepEqual(track.getTimeline().segments, []);
		track.dispose();
	});
}
