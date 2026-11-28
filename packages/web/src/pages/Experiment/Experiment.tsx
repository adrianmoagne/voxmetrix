import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { Pages, type IProject } from "@/@types";
import type { ExperimentDefinition } from "@/@types/screen.model";
import { ExperimentEditor } from "@/components/ExperimentEditor";
import ExperimentEngineRuntime from "@/pages/ExperimentParticipantRuntime/ExperimentEngineRuntime";
import S from "@/pages/ExperimentParticipantRuntime/ExperimentParticipantRuntime.styles";
import { ExperimentService } from "@/api/services";
import { projectActions, type StoreDispatch, type StoreState } from "@/store";

const Experiment: React.FC = () => {
	const { id: experimentId } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();
	const projects = useSelector((state: StoreState) => state.project.projects);
	const project = projects.find((p: IProject) =>
		p.experiments.some((exp) => exp._id === experimentId)
	);
	const [draft, setDraft] = useState<ExperimentDefinition | null>(null);
	const [saved, setSaved] = useState<ExperimentDefinition | null>(null);
	const [isPreviewing, setIsPreviewing] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (projects.length === 0) dispatch(projectActions.fetchProjects());
	}, [dispatch, projects.length]);

	useEffect(() => {
		if (!experimentId) return;
		ExperimentService.fetchExperimentById(experimentId)
			.then((res) => {
				const definition = res.data?.data?.definition as
					| ExperimentDefinition
					| undefined;
				if (!definition) {
					setError("Experiment definition not found");
					return;
				}
				setDraft(definition);
				setSaved(definition);
			})
			.catch((err) => {
				console.error("Error fetching experiment:", err);
				setError("Failed to load experiment");
			});
	}, [experimentId]);

	const backLink = project
		? {
				label: project.alias,
				onClick: () => navigate(Pages.ProjectDetail.replace(":id", project._id)),
			}
		: { label: "Projects", onClick: () => navigate(Pages.Projects) };

	const handleSave = async (def: ExperimentDefinition) => {
		if (!experimentId) return;
		await ExperimentService.updateExperiment(experimentId, {
			alias: def.name,
			description: def.description,
			definition: def,
		});
		setDraft(def);
		setSaved(def);
		dispatch(projectActions.fetchProjects());
	};

	if (error) {
		return (
			<div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
				<span>{error}</span>
				<a href={Pages.Projects} onClick={(e) => { e.preventDefault(); backLink.onClick(); }}>
					Back to {backLink.label}
				</a>
			</div>
		);
	}

	if (!draft) {
		return <div style={{ padding: 24 }}>Loading…</div>;
	}

	if (isPreviewing) {
		return (
			<S.RuntimeOverlay>
				<ExperimentEngineRuntime
					experimentId={draft.uid}
					definition={draft}
					isPreview
					onExit={() => setIsPreviewing(false)}
				/>
			</S.RuntimeOverlay>
		);
	}

	return (
		<div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
			<ExperimentEditor
				experiment={draft}
				savedExperiment={saved ?? undefined}
				experimentId={experimentId}
				onSave={handleSave}
				onRun={(def) => {
					setDraft(def);
					setIsPreviewing(true);
				}}
				backLink={backLink}
			/>
		</div>
	);
};

export default Experiment;
