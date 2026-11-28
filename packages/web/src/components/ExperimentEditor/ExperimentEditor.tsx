import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useBlocker } from "react-router";
import { Package, Table, Settings, Save, Play, Check, BarChart2, AlertTriangle, ArrowLeft } from "react-feather";
import type { ExperimentDefinition, ScreenEntity, ParticipantAssignmentConfig } from "@/@types/screen.model";
import { resolveAssignmentGroups } from "@/utils/participantAssignmentUtils";
import { useConfirm } from "@/hooks";
import { blockEditorActions, type StoreDispatch, type StoreState } from "@/store";
import { ScreenEntityEditor } from "@/components/ScreenEntityEditor";
import { SpreadsheetPanel } from "@/components/SpreadsheetPanel";
import { StepPropertyForm } from "@/components/StepPropertyForm";
import { DrillInView } from "@/components/DrillInView";
import { BlocksView } from "@/components/BlocksView";
import { SettingsView, SettingsViewStyles as SV } from "@/components/SettingsView";
import { ExperimentResults } from "@/components/ExperimentResults";
import S from "./ExperimentEditor.styles";

type View = "blocks" | "data" | "results" | "settings";

type Toast = { tone: "success" | "error"; message: string };

interface ExperimentEditorProps {
	experiment?: ExperimentDefinition;
	/** Last persisted version, compared against to detect unsaved changes. Defaults to `experiment`. */
	savedExperiment?: ExperimentDefinition;
	/** Persisted experiment id (Mongo `_id`) used to fetch and download results. */
	experimentId?: string;
	/** Rejecting tells the editor the save failed, so changes stay marked as unsaved. */
	onSave?: (experiment: ExperimentDefinition) => void | Promise<void>;
	onRun?: (experiment: ExperimentDefinition) => void;
	backLink?: { label: string; onClick: () => void };
}

/** Serializes with sorted keys, so definitions with the same content compare equal. */
const stableStringify = (value: unknown): string =>
	JSON.stringify(value, (_key, val) =>
		val && typeof val === "object" && !Array.isArray(val)
			? Object.fromEntries(Object.entries(val).sort(([a], [b]) => a.localeCompare(b)))
			: val
	);

/** Mirrors the defaults `buildDefinition` applies, so a freshly loaded experiment is not dirty. */
const definitionSnapshot = (def: ExperimentDefinition): string =>
	stableStringify({
		...def,
		name: def.name || "Untitled Experiment",
		description: def.description || undefined,
		spreadsheet: def.spreadsheet ?? { columns: [], rows: [], shuffleMode: "none" },
		participantAssignment: def.participantAssignment?.enabled ? def.participantAssignment : undefined,
	});

/** The fields the screen editor round-trips, used to tell real edits from just opening a screen. */
const editableScreen = (screen: ScreenEntity): ScreenEntity => ({
	uid: screen.uid,
	kind: "Screen",
	name: screen.name || "Untitled Screen",
	props: { grid: { type: screen.props.grid.type, subtype: screen.props.grid.subtype } },
	children: screen.children,
	behaviors: screen.behaviors ?? [],
});

const ExperimentEditor: React.FC<ExperimentEditorProps> = ({
	experiment,
	savedExperiment,
	experimentId,
	onSave,
	onRun,
	backLink,
}) => {
	const dispatch = useDispatch<StoreDispatch>();
	const state = useSelector((s: StoreState) => s.blockEditor);
	const screenEditorState = useSelector((s: StoreState) => s.screenEntityEditor);
	const confirm = useConfirm();

	const [uid] = useState(experiment?.uid ?? crypto.randomUUID());
	const [name, setName] = useState(experiment?.name ?? "");
	const [description, setDescription] = useState(experiment?.description ?? "");
	const [view, setView] = useState<View>("blocks");
	const [editingStep, setEditingStep] = useState<{ blockUid: string; stepUid: string } | null>(null);
	const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null);
	const [isSaving, setIsSaving] = useState(false);
	const [toast, setToast] = useState<Toast | null>(null);
	const savingRef = useRef(false);
	const toastTimerRef = useRef<number | undefined>(undefined);

	useEffect(() => {
		if (experiment) {
			dispatch(blockEditorActions.loadExperiment({
				blocks: experiment.blocks,
				spreadsheet: experiment.spreadsheet,
				participantAssignment: experiment.participantAssignment,
			}));
			setName(experiment.name);
			setDescription(experiment.description ?? "");
		} else {
			dispatch(blockEditorActions.reset());
			dispatch(blockEditorActions.addBlock());
		}
		return () => { dispatch(blockEditorActions.reset()); };
	}, [experiment, dispatch]);

	const savedBase = savedExperiment ?? experiment;
	useEffect(() => {
		if (savedBase) setSavedSnapshot(definitionSnapshot({ ...savedBase, uid }));
	}, [savedBase, uid]);

	useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

	/** The open screen as edited, or null when nothing on it changed. */
	const getEditedScreen = useCallback((): ScreenEntity | null => {
		if (!editingStep || screenEditorState.screenUid !== editingStep.stepUid) return null;
		const block = state.blocks.find((b) => b.uid === editingStep.blockUid);
		const stored = block?.steps.find((s) => s.uid === editingStep.stepUid);
		if (!stored || stored.kind !== "Screen") return null;

		const edited: ScreenEntity = {
			uid: screenEditorState.screenUid,
			kind: "Screen",
			name: screenEditorState.name || "Untitled Screen",
			props: {
				grid: {
					type: screenEditorState.gridType,
					subtype: screenEditorState.gridSubtype,
				},
			},
			children: structuredClone(screenEditorState.children),
			behaviors: structuredClone(screenEditorState.behaviors),
		};
		return stableStringify(edited) === stableStringify(editableScreen(stored)) ? null : edited;
	}, [editingStep, screenEditorState, state.blocks]);

	const buildDefinition = useCallback((): ExperimentDefinition => {
		const blocks = structuredClone(state.blocks);
		const editedScreen = getEditedScreen();

		if (editingStep && editedScreen) {
			const block = blocks.find((b) => b.uid === editingStep.blockUid);
			const stepIndex = block?.steps.findIndex((s) => s.uid === editingStep.stepUid) ?? -1;
			if (block && stepIndex !== -1) block.steps[stepIndex] = editedScreen;
		}

		return {
			schemaVersion: 2, uid,
			name: name || "Untitled Experiment",
			description: description || undefined,
			blocks,
			spreadsheet: structuredClone(state.spreadsheet),
			participantAssignment: state.participantAssignment?.enabled
				? structuredClone(state.participantAssignment)
				: undefined,
		};
	}, [uid, name, description, state.blocks, state.spreadsheet, state.participantAssignment, editingStep, getEditedScreen]);

	const currentSnapshot = useMemo(() => definitionSnapshot(buildDefinition()), [buildDefinition]);
	const isDirty = !!onSave && savedSnapshot !== null && currentSnapshot !== savedSnapshot;

	const showToast = useCallback((next: Toast) => {
		window.clearTimeout(toastTimerRef.current);
		setToast(next);
		toastTimerRef.current = window.setTimeout(
			() => setToast(null),
			next.tone === "error" ? 6000 : 2000
		);
	}, []);

	const handleSave = useCallback(async () => {
		if (!onSave || savingRef.current) return;
		const definition = buildDefinition();
		savingRef.current = true;
		setIsSaving(true);
		try {
			await onSave(definition);
			setSavedSnapshot(definitionSnapshot(definition));
			showToast({ tone: "success", message: "Experiment saved" });
		} catch {
			showToast({
				tone: "error",
				message: "Couldn't save the experiment. Check your connection and try again.",
			});
		} finally {
			savingRef.current = false;
			setIsSaving(false);
		}
	}, [buildDefinition, onSave, showToast]);

	/** Leaves the step editor, keeping any edits to the open screen in the draft. */
	const closeStepEditor = useCallback(() => {
		const editedScreen = getEditedScreen();
		if (editingStep && editedScreen) {
			dispatch(blockEditorActions.selectBlock(editingStep.blockUid));
			dispatch(blockEditorActions.updateStep(editedScreen));
		}
		setEditingStep(null);
	}, [dispatch, editingStep, getEditedScreen]);

	const switchView = (next: View) => {
		closeStepEditor();
		setView(next);
	};

	const blocker = useBlocker(
		({ currentLocation, nextLocation }) =>
			isDirty && !savingRef.current && currentLocation.pathname !== nextLocation.pathname
	);
	const blockerRef = useRef(blocker);
	blockerRef.current = blocker;
	const leavePromptOpenRef = useRef(false);

	useEffect(() => {
		if (blocker.state !== "blocked" || leavePromptOpenRef.current) return;
		leavePromptOpenRef.current = true;
		void confirm({
			title: "Leave without saving?",
			message: "This experiment has unsaved changes. If you leave now, they will be lost.",
			confirmLabel: "Leave without saving",
			cancelLabel: "Keep editing",
			danger: true,
		}).then((leave) => {
			leavePromptOpenRef.current = false;
			if (leave) blockerRef.current.proceed?.();
			else blockerRef.current.reset?.();
		});
	}, [blocker.state, confirm]);

	useEffect(() => {
		if (!isDirty) return;
		const warn = (event: BeforeUnloadEvent) => {
			event.preventDefault();
			event.returnValue = "";
		};
		window.addEventListener("beforeunload", warn);
		return () => window.removeEventListener("beforeunload", warn);
	}, [isDirty]);

	useEffect(() => {
		if (!onSave) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
				event.preventDefault();
				void handleSave();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [handleSave, onSave]);

	const editingBlock = editingStep
		? state.blocks.find((b) => b.uid === editingStep.blockUid)
		: null;
	const editingStepData = editingBlock
		? editingBlock.steps.find((s) => s.uid === editingStep?.stepUid)
		: null;
	const editingPreviewRow = editingStep
		? state.spreadsheet.rows.find((r) => r.blockUid === editingStep.blockUid)
		: undefined;

	const assignment = state.participantAssignment;
	const assignmentGroupsPreview = resolveAssignmentGroups({
		schemaVersion: 2,
		uid,
		name,
		blocks: state.blocks,
		spreadsheet: state.spreadsheet,
		participantAssignment: assignment,
	});

	const updateAssignment = useCallback(
		(next: ParticipantAssignmentConfig | undefined) => {
			dispatch(blockEditorActions.setParticipantAssignment(next));
		},
		[dispatch]
	);

	const renderContent = () => {
		if (view === "blocks" && editingStep && editingStepData && editingBlock) {
			return (
				<DrillInView
					onBack={closeStepEditor}
					breadcrumb={<>{editingBlock.name} / <span>{editingStepData.name}</span></>}
				>
					{editingStepData.kind === "Screen" ? (
						<ScreenEntityEditor
							screen={editingStepData as ScreenEntity}
							previewRow={editingPreviewRow}
						/>
					) : (
						<StepPropertyForm step={editingStepData} dispatch={dispatch as StoreDispatch} />
					)}
				</DrillInView>
			);
		}

		switch (view) {
			case "blocks":
				return (
					<BlocksView
						onEditStep={(blockUid, stepUid) => {
							dispatch(blockEditorActions.selectBlock(blockUid));
							setEditingStep({ blockUid, stepUid });
						}}
					/>
				);
			case "data":
				return <SpreadsheetPanel />;
			case "results":
				return experimentId ? (
					<ExperimentResults experimentId={experimentId} />
				) : (
					<SV.Readonly>Save the experiment to collect and download results.</SV.Readonly>
				);
			case "settings":
				return (
					<SettingsView
						title="Experiment Settings"
						fields={[
							{
								label: "Name",
								content: (
									<SV.Input
										value={name}
										onChange={(e) => setName(e.target.value)}
										placeholder="Experiment name"
									/>
								),
							},
							{
								label: "Description",
								content: (
									<SV.Textarea
										value={description}
										onChange={(e) => setDescription(e.target.value)}
										placeholder="Describe the experiment..."
									/>
								),
							},
							{ label: "UID", content: <SV.Readonly>{uid}</SV.Readonly> },
							{ label: "Schema Version", content: <SV.Readonly>2</SV.Readonly> },
							{
								label: "Participant assignment",
								content: (
									<>
										<label style={{ display: "flex", alignItems: "center", gap: 8 }}>
											<input
												type="checkbox"
												checked={assignment?.enabled ?? false}
												onChange={(e) => {
													if (e.target.checked) {
														updateAssignment({
															enabled: true,
															mode: assignment?.mode ?? "random",
															groups: assignment?.groups,
														});
													} else {
														updateAssignment(undefined);
													}
												}}
											/>
											Enable between-subjects conditions (A/B)
										</label>
										{assignment?.enabled && (
											<div style={{ marginTop: 12, display: "grid", gap: 12 }}>
												<div>
													<div style={{ marginBottom: 4, fontSize: 13, fontWeight: 600 }}>
														Assignment mode
													</div>
													<SV.Input
														as="select"
														value={assignment.mode ?? "random"}
														onChange={(e) =>
															updateAssignment({
																...assignment,
																mode: e.target.value as ParticipantAssignmentConfig["mode"],
															})
														}
													>
														<option value="random">Random at start</option>
														<option value="url">From URL (?condition=)</option>
													</SV.Input>
												</div>
												<div>
													<div style={{ marginBottom: 4, fontSize: 13, fontWeight: 600 }}>
														Groups (optional)
													</div>
													<SV.Input
														value={(assignment.groups ?? []).join(", ")}
														placeholder="A, B — leave empty to use spreadsheet row conditions"
														onChange={(e) => {
															const groups = e.target.value
																.split(",")
																.map((group) => group.trim())
																.filter(Boolean);
															updateAssignment({
																...assignment,
																groups: groups.length > 0 ? groups : undefined,
															});
														}}
													/>
												</div>
												<div style={{ fontSize: 12, color: "#6b7280" }}>
													Active groups:{" "}
													{assignmentGroupsPreview.length > 0
														? assignmentGroupsPreview.join(", ")
														: "none — tag spreadsheet rows with a condition column"}
												</div>
											</div>
										)}
									</>
								),
							},
						]}
					/>
				);
		}
	};

	return (
		<S.Container>
			<S.TopBar>
				{backLink && (
					<S.BackLink onClick={backLink.onClick} title={`Back to ${backLink.label}`}>
						<ArrowLeft size={14} />
						{backLink.label}
					</S.BackLink>
				)}
				<S.ExperimentName
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Experiment name"
				/>
				<div style={{ flex: 1 }} />
				{isDirty && (
					<S.SaveStatus>
						<S.UnsavedDot />
						Unsaved changes
					</S.SaveStatus>
				)}
				{onRun && (
					<S.ActionButton
						$variant="run"
						onClick={() => onRun(buildDefinition())}
						title="Try the experiment as a participant. Results are not recorded."
					>
						<Play size={12} />
						Run
					</S.ActionButton>
				)}
				{onSave && (
					<S.ActionButton
						$variant="primary"
						onClick={() => void handleSave()}
						disabled={isSaving}
						title="Save experiment (Ctrl+S)"
					>
						<Save size={12} />
						{isSaving ? "Saving…" : "Save Experiment"}
					</S.ActionButton>
				)}
			</S.TopBar>

			<S.Shell>
				<S.Sidebar>
					<S.SidebarItem
						$active={view === "blocks"}
						onClick={() => switchView("blocks")}
						title="Blocks"
					>
						<Package size={18} />
						<S.SidebarLabel>Blocks</S.SidebarLabel>
					</S.SidebarItem>
					<S.SidebarItem
						$active={view === "data"}
						onClick={() => switchView("data")}
						title="Data"
					>
						<Table size={18} />
						<S.SidebarLabel>Data</S.SidebarLabel>
					</S.SidebarItem>
					<S.SidebarItem
						$active={view === "results"}
						onClick={() => switchView("results")}
						title="Results"
					>
						<BarChart2 size={18} />
						<S.SidebarLabel>Results</S.SidebarLabel>
					</S.SidebarItem>
					<S.SidebarItem
						$active={view === "settings"}
						onClick={() => switchView("settings")}
						title="Settings"
					>
						<Settings size={18} />
						<S.SidebarLabel>Settings</S.SidebarLabel>
					</S.SidebarItem>
				</S.Sidebar>

				<S.Content>{renderContent()}</S.Content>
			</S.Shell>

			<S.SaveToast $visible={!!toast} $tone={toast?.tone ?? "success"} role="status">
				{toast?.tone === "error" ? <AlertTriangle size={14} /> : <Check size={14} />}
				{toast?.message}
			</S.SaveToast>
		</S.Container>
	);
};

export default ExperimentEditor;
