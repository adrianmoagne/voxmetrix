import { Button, Dropdown, Table, Typography, useModal } from "@leux/ui";
import S from "./Projects.styles";
import { useNavigate } from "react-router";
import { type IProject, ModalId, ModalSizes, Pages } from "@/@types";
import { MoreHorizontal, Trash2 } from "react-feather";
import { IconButton, Modals } from "@/components";
import { useConfirm } from "@/hooks";
import { useDispatch, useSelector } from "react-redux";
import type { StoreDispatch, StoreState } from "@/store";
import { projectActions } from "@/store";
import { useEffect } from "react";
import { useTheme } from "@emotion/react";

const Projects: React.FC = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch<StoreDispatch>();
	const { projects } = useSelector((state: StoreState) => state.project);
	const { createModal } = useModal();
	const theme = useTheme();
	const confirm = useConfirm();

	useEffect(() => {
		dispatch(projectActions.fetchProjects());
	}, [dispatch]);

	const handleRowClick = (project: IProject) => {
		navigate(Pages.ProjectDetail.replace(":id", project._id));
	};

	const openNewProjectModal = () => {
		createModal({
			id: ModalId.NewProject,
			title: "New Project",
			children: <Modals.NewProjectModal.Content />,
			width: ModalSizes.NewProject,
			footer: null,
		});
	};

	const handleDelete = async (project: IProject) => {
		const count = project.experiments?.length ?? 0;
		const contents =
			count === 0
				? ""
				: ` and its ${count} experiment${count === 1 ? "" : "s"}, including all participant results,`;
		const confirmed = await confirm({
			title: "Delete project",
			message: `"${project.alias}"${contents} will be permanently deleted. This can't be undone.`,
			confirmLabel: "Delete project",
			danger: true,
		});
		if (confirmed) dispatch(projectActions.deleteProject(project._id));
	};

	return (
		<S.Container>
			<Typography variant="h3" textColor="textOne">
				My Projects
			</Typography>
			<S.RowBetween>
				<Button colorScheme="primary" variant="filled" size="small" onClick={openNewProjectModal}>
					Create New
				</Button>
			</S.RowBetween>
			<Table.Root
				variant="bordered"
				height="auto"
				size="small"
				customClass="row-only-borders row-hover"
			>
				<Table.Header>
					<Table.HeaderRow>
						<Table.HeaderColumn>Name</Table.HeaderColumn>
						<Table.HeaderColumn>Description</Table.HeaderColumn>
						<Table.HeaderColumn>Actions</Table.HeaderColumn>
					</Table.HeaderRow>
				</Table.Header>
				<Table.Body>
					{projects.map((p) => (
						<Table.BodyRow
							key={p._id}
							clickable={true}
							onClick={() => {
								handleRowClick(p);
							}}
						>
							<Table.BodyCell>{p.alias}</Table.BodyCell>
							<Table.BodyCell>{p.description}</Table.BodyCell>
							<Table.BodyCell>
								<S.Cell onClick={(e: React.MouseEvent) => e.stopPropagation()}>
									<Dropdown.Root
										variant="outlined"
										anchor={
											<IconButton title="Project actions">
												<MoreHorizontal size={20} color={theme.main.tertiary} />
											</IconButton>
										}>
										<Dropdown.Item
											onClick={() => {
												void handleDelete(p);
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
			{projects.length === 0 && (
				<Typography variant="body-2" textColor="placeholder" customStyles={{ textAlign: "center" }}>
					No projects yet. Use Create New to start one.
				</Typography>
			)}
		</S.Container>
	);
};

export default Projects;
