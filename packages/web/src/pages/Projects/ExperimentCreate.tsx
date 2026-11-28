import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import type { ExperimentDefinition } from "@/@types/screen.model";
import { Pages, type IProject } from "@/@types";
import { projectActions, type StoreDispatch, type StoreState } from "@/store";
import { ExperimentEditor } from "@/components/ExperimentEditor";
import ExperimentEngineRuntime from "@/pages/ExperimentParticipantRuntime/ExperimentEngineRuntime";
import { ExperimentService } from "@/api/services";

const ExperimentCreate: React.FC = () => {
	const { id: projectId } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();
	const projects = useSelector((state: StoreState) => state.project.projects);
	const project = projects.find((p: IProject) => p._id === projectId);

	useEffect(() => {
		if (projects.length === 0) dispatch(projectActions.fetchProjects());
	}, [dispatch, projects.length]);

	const initialExperiment = useMemo<ExperimentDefinition>(
		() => ({
			schemaVersion: 2,
			uid: crypto.randomUUID(),
			name: "New Experiment",
			description: "",
			blocks: [],
			spreadsheet: { columns: [], rows: [] },
		}),
		[]
	);

	const [draft, setDraft] = useState<ExperimentDefinition>(initialExperiment);
	const [isPreviewing, setIsPreviewing] = useState(false);

	const goToProject = () => {
		if (projectId) navigate(Pages.ProjectDetail.replace(":id", projectId));
		else navigate(Pages.Projects);
	};

	const handleSave = async (def: ExperimentDefinition) => {
		if (!projectId) throw new Error("Missing project id");
		const res = await ExperimentService.createExperiment({
			alias: def.name,
			description: def.description,
			status: "draft",
			project_id: projectId,
			definition: def,
		});
		const newId = res.data?.content?.id;
		if (!newId) throw new Error("Experiment was not created");
		dispatch(projectActions.fetchProjects());
		// Continue on the experiment's own page so results, reloads and links work from now on.
		navigate(Pages.Experiment.replace(":id", String(newId)), { replace: true });
	};

	if (isPreviewing) {
		return (
			<div style={{ width: "100vw", height: "100vh", overflow: "hidden" }}>
				<ExperimentEngineRuntime
					experimentId={draft.uid}
					definition={draft}
					isPreview
					onExit={() => setIsPreviewing(false)}
				/>
			</div>
		);
	}

	return (
		<div style={{ flex: 1, minHeight: 0, width: "100%", overflow: "hidden" }}>
			<ExperimentEditor
				experiment={draft}
				savedExperiment={initialExperiment}
				onSave={handleSave}
				onRun={(def) => {
					setDraft(def);
					setIsPreviewing(true);
				}}
				backLink={{ label: project?.alias ?? "Project", onClick: goToProject }}
			/>
		</div>
	);
};

export default ExperimentCreate;
