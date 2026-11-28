import { Table, Typography, Button, Box, Dropdown } from "@leux/ui";
import { useEffect, useRef, useState } from "react";
import S from "./Projects.styles";
import { useNavigate, useParams } from "react-router";
import type { IExperiment, IProject } from "@/@types";
import type { ExperimentDefinition } from "@/@types/screen.model";
import { Pages } from "@/@types";
import type { StoreDispatch, StoreState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import { duplicateExperiment, importExperiment, projectActions } from "@/store";
import { Copy, Download, MoreHorizontal, Send, Trash2, Upload } from "react-feather";
import { IconButton } from "@/components";
import { useConfirm } from "@/hooks";
import { useTheme } from "@emotion/react"
import { useModal } from "@leux/ui";
import { ModalId, ModalSizes } from "@/@types";
import { Modals } from "@/components";
import { ExperimentService } from "@/api/services";
import { downloadExperimentDefinition, parseExperimentDefinitionFile } from "@/utils";


const ProjectDetail: React.FC = () => {
	const params = useParams();
	const navigate = useNavigate();
	const projectId = params.id as string;
	const { projects, loading, duplicating, importing } = useSelector(
		(state: StoreState) => state.project
	);
	const project = projects.find((p: IProject) => p._id === projectId);
	const dispatch = useDispatch<StoreDispatch>();
	const theme = useTheme();
	const { createModal } = useModal();
	const confirm = useConfirm();
	const [duplicatingId, setDuplicatingId] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		dispatch(projectActions.fetchProjects());
	}, [dispatch]);


	const openInvitationModal = (experimentID: string, experimentName: string) => {
		createModal({
			id: ModalId.InviteParticipants,
			title: "Invite Participants",
			children: <Modals.InviteParticipantsModal.Content experimentId={experimentID} experimentName={experimentName} />,
			width: ModalSizes.InviteParticipants,
			footer: null,
		});
	};

	const handleDelete = async (experiment: IExperiment) => {
		const confirmed = await confirm({
			title: "Delete experiment",
			message: `"${experiment.alias}" will be permanently deleted, together with all its participant results and gaze recordings. This can't be undone. Export it first if you may need it again.`,
			confirmLabel: "Delete experiment",
			danger: true,
		});
		if (confirmed) dispatch(projectActions.deleteExperiment(experiment._id));
	};

	const handleDuplicate = async (experimentId: string) => {
		setDuplicatingId(experimentId);
		const result = await dispatch(
			projectActions.duplicateExperiment({ experimentId, projectId })
		);
		setDuplicatingId(null);

		if (duplicateExperiment.fulfilled.match(result)) {
			navigate(Pages.Experiment.replace(":id", result.payload.newId));
		}
	};

	const handleExport = async (experimentId: string) => {
		try {
			const res = await ExperimentService.fetchExperimentById(experimentId);
			const definition = res.data?.data?.definition as ExperimentDefinition | undefined;
			if (!definition) {
				throw new Error("Experiment definition not found");
			}
			downloadExperimentDefinition(definition);
		} catch (err) {
			console.error("Failed to export experiment:", err);
		}
	};

	const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		// Reset so selecting the same file again still triggers a change event.
		event.target.value = "";
		if (!file) return;

		try {
			const definition = parseExperimentDefinitionFile(await file.text());
			const result = await dispatch(importExperiment({ definition, projectId }));
			if (importExperiment.fulfilled.match(result)) {
				navigate(Pages.Experiment.replace(":id", result.payload.newId));
			}
		} catch (err) {
			console.error("Failed to import experiment:", err);
		}
	};

	if (loading || projects.length === 0) {
		return (
			<S.Container>
				<Typography variant="h3" textColor="textOne">
					Loading…
				</Typography>
			</S.Container>
		);
	}

	if (!project) {
		return (
			<S.Container>
				<Typography variant="h3" textColor="danger">
					Project not found
				</Typography>
			</S.Container>
		);
	}
	return (
		<S.Container>
			<Box flex flexDirection="row" justifyContent="space-between" alignItems="center">
				<Typography variant="h3" textColor="textOne">
					{project.alias}
				</Typography>
				<div style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 12 }}>
					<input
						ref={fileInputRef}
						type="file"
						accept="application/json,.json"
						style={{ display: "none" }}
						onChange={handleImportFile}
					/>
					<Button
						colorScheme="secondary"
						variant="outlined"
						onClick={() => {
							if (!importing) fileInputRef.current?.click();
						}}
					>
						<Upload size={16} />
						&nbsp; {importing ? "Importing…" : "Import"}
					</Button>
					<Button
						colorScheme="primary"
						onClick={() => navigate(Pages.ProjectExperimentCreate.replace(":id", project._id))}
					>
						New Experiment
					</Button>
				</div>
			</Box>
			<Typography variant="h6" textColor="textOne">
				{project.description}
			</Typography>

			<Table.Root variant="bordered" height="auto" size="medium">
				<Table.Header>
					<Table.HeaderRow>
						<Table.HeaderColumn>Alias</Table.HeaderColumn>
						<Table.HeaderColumn>Description</Table.HeaderColumn>
						<Table.HeaderColumn>Status</Table.HeaderColumn>
						<Table.HeaderColumn>Created At</Table.HeaderColumn>
						<Table.HeaderColumn>Actions</Table.HeaderColumn>

					</Table.HeaderRow>
				</Table.Header>
				<Table.Body>
					{project.experiments.length > 0 &&
						project.experiments.map((exp: IExperiment) => (
							<Table.BodyRow key={exp._id} onClick={() => navigate(Pages.Experiment.replace(":id", exp._id))} clickable={true}

							>
								<Table.BodyCell>{exp.alias}</Table.BodyCell>
								<Table.BodyCell>{exp.description || "---"}</Table.BodyCell>
								<Table.BodyCell>{exp.status || "---"}</Table.BodyCell>
								<Table.BodyCell>{new Date(exp.createdAt).toLocaleString()}</Table.BodyCell>
								<Table.BodyCell>
									<S.Cell
										onClick={(e: React.MouseEvent) => e.stopPropagation()}
									>
										<Dropdown.Root
											variant="outlined"
											anchor={
												<IconButton title="Experiment actions">
													<MoreHorizontal size={20} color={theme.main.tertiary} />
												</IconButton>
											}>
											<Dropdown.Item
												onClick={() => {
													void handleDuplicate(exp._id);
												}}
												disabled={duplicating || duplicatingId === exp._id}
											>
												<Copy color={theme.main.tertiary} size={20} />
												Duplicate
											</Dropdown.Item>
											<Dropdown.Item
												onClick={() => {
													void handleExport(exp._id);
												}}
											>
												<Download color={theme.main.tertiary} size={20} />
												Export
											</Dropdown.Item>
											<Dropdown.Item
												onClick={() => {
													openInvitationModal(exp._id, exp.alias);
												}}
											>
												<Send color={theme.main.tertiary} size={20} />
												Invite Participants
											</Dropdown.Item>
											<Dropdown.Item
												onClick={() => {
													void handleDelete(exp);
												}}
											>
												<Trash2 color={theme.main.danger} size={20} />
												<span style={{ color: theme.main.danger }}>Delete</span>
											</Dropdown.Item>
										</Dropdown.Root>
									</S.Cell>
								</Table.BodyCell>

							</Table.BodyRow>
						))}
				</Table.Body>
			</Table.Root>
			{project.experiments.length === 0 && (
				<Typography variant="body-2" textColor="placeholder" customStyles={{ textAlign: "center" }}>
					No experiments yet. Create one with New Experiment, or Import an exported experiment file.
				</Typography>
			)}
		</S.Container>
	);
};

export default ProjectDetail;