import { useRef, useState, useEffect, useImperativeHandle, forwardRef, useCallback } from "react";
import { Box, Button } from "@leux/ui";
import { Play, Pause } from "react-feather";
import { useI18nContext } from "@/i18n/i18n-react";
import { createWebAudioTrack, type WebAudioTrack } from "@/utils/webAudioPlayback";

interface AudioPlayerProps {
	src: string;
	autoPlay?: boolean;
	hidden?: boolean;
	onEnded?: () => void;
	onPlaying?: () => void;
	/** Called when the participant pauses with the play/pause control. */
	onPause?: () => void;
}

export interface AudioPlayerHandle {
	play: () => Promise<void>;
	pause: () => void;
	getTrack: () => WebAudioTrack | null;
}

const AudioPlayer = forwardRef<AudioPlayerHandle, AudioPlayerProps>(
	({ src, autoPlay = false, hidden = false, onEnded, onPlaying, onPause }, ref) => {
		const { LL } = useI18nContext();
		const [isPlaying, setIsPlaying] = useState(false);
		const [playbackFailed, setPlaybackFailed] = useState(false);
		const trackRef = useRef<WebAudioTrack | null>(null);
		const progressFillRef = useRef<HTMLDivElement | null>(null);
		const onEndedRef = useRef(onEnded);
		const onPlayingRef = useRef(onPlaying);
		const onPauseRef = useRef(onPause);

		const setBarProgress = useCallback((value: number) => {
			if (progressFillRef.current) {
				progressFillRef.current.style.width = `${value}%`;
			}
		}, []);

		useEffect(() => {
			onEndedRef.current = onEnded;
			onPlayingRef.current = onPlaying;
			onPauseRef.current = onPause;
		}, [onEnded, onPlaying, onPause]);

		useEffect(() => {
			const track = createWebAudioTrack(src);
			trackRef.current = track;
			setIsPlaying(false);
			setPlaybackFailed(false);
			setBarProgress(0);

			track.setOnProgress(setBarProgress);

			track.setOnPlaying(() => {
				setIsPlaying(true);
				onPlayingRef.current?.();
			});

			track.setOnEnded(() => {
				setIsPlaying(false);
				setBarProgress(100);
				onEndedRef.current?.();
			});

			return () => {
				track.setOnProgress(null);
				track.dispose();
				if (trackRef.current === track) {
					trackRef.current = null;
				}
			};
		}, [src, setBarProgress]);

		useImperativeHandle(ref, () => ({
			play: async () => {
				await trackRef.current?.play();
			},
			pause: () => {
				trackRef.current?.pause();
				setIsPlaying(false);
			},
			getTrack: () => trackRef.current,
		}));

		const requestAudio = useCallback((track: WebAudioTrack, action: "preload" | "play") => {
			setPlaybackFailed(false);
			void track[action]().catch((error) => {
				if (trackRef.current !== track) return;
				console.error(error);
				setPlaybackFailed(true);
			});
		}, []);

		useEffect(() => {
			const track = trackRef.current;
			if (!track || !src.trim()) return;

			requestAudio(track, autoPlay ? "play" : "preload");
			return () => {
				if (autoPlay) track.pause();
			};
		}, [autoPlay, src, requestAudio]);

		const togglePlay = () => {
			const track = trackRef.current;
			if (!track) return;

			if (isPlaying) {
				track.pause();
				setIsPlaying(false);
				onPauseRef.current?.();
			} else {
				requestAudio(track, "play");
			}
		};

		// A hidden player must still offer recovery if autoplay fails after fixation.
		if (playbackFailed && (!hidden || autoPlay)) {
			return (
				<Box flex flexDirection="column" alignItems="center" flexGap={8}>
					<p role="alert">{LL.AudioPlayer.PlaybackFailed()}</p>
					<Button
						type="button"
						colorScheme="primary"
						buttonProps={{ autoFocus: hidden }}
						onClick={togglePlay}
					>
						{LL.AudioPlayer.Retry()}
					</Button>
				</Box>
			);
		}

		if (hidden) {
			return null;
		}

		return (
			<div
				style={{
					display: "flex",
					alignItems: "center",
					backgroundColor: "#f8f9fa",
					borderRadius: "100px",
					padding: "10px 24px",
					width: "442px",
					border: "1px solid #eaeaea",
					gap: "16px",
				}}
			>
				<div
					onClick={togglePlay}
					style={{
						cursor: "pointer",
						display: "flex",
						alignItems: "center",
						color: "#444",
					}}
				>
					{isPlaying ? (
						<Pause fill="currentColor" width={16} height={16} />
					) : (
						<Play fill="currentColor" width={16} height={16} />
					)}
				</div>

				<div
					style={{
						flexGrow: 1,
						position: "relative",
						height: 10,
						borderRadius: 10,
						backgroundColor: "var(--le-color-border, #e0e0e0)",
						overflow: "hidden",
					}}
				>
					<div
						ref={progressFillRef}
						style={{
							width: "0%",
							height: "100%",
							borderRadius: 10,
							backgroundColor: "#5d69d9",
							transition: "width 0.1s linear",
						}}
					/>
				</div>
			</div>
		);
	}
);

export default AudioPlayer;
