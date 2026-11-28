import { useState } from "react";
import S from "./NewProject.styles";
import { Button, Input, TextArea, Typography, useModal } from "@leux/ui";
import { useDispatch } from "react-redux";
import { ModalId } from "@/@types";
import type { StoreDispatch } from "@/store";
import { projectActions } from "@/store";
const Content: React.FC = () => {
	const dispatch = useDispatch<StoreDispatch>();
	const { closeModal } = useModal();
	const [name, setName] = useState("Project");
	const [description, setDescription] = useState("");
	const [creating, setCreating] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const handleCreate = async () => {
		if (!name.trim() || creating) return;
		setCreating(true);
		setError(null);
		const result = await dispatch(
			projectActions.createProject({ alias: name.trim(), description })
		);
		setCreating(false);
		if (projectActions.createProject.fulfilled.match(result)) {
			closeModal(ModalId.NewProject, true);
		} else {
			setError("Couldn't create the project. Check your connection and try again.");
		}
	};
	return (
		<S.Container>
			<Typography variant="body-2">Name</Typography>
			<Input
				placeholder="Project name"
				inputProps={{ defaultValue: name, onChange: (e) => setName(e.target.value) }}
			/>
			<Typography variant="body-2">Description</Typography>
			<TextArea
				rows={3}
				placeholder="About your project..."
				onChange={(e) => setDescription(e.target.value)}
			/>
			{error && (
				<Typography variant="caption" textColor="danger">
					{error}
				</Typography>
			)}
			<S.FooterRow>
				<Button
					colorScheme="primary"
					customStyles={{ width: "100px" }}
					onClick={() => void handleCreate()}
					state={{ disabled: !name.trim() || creating }}
				>
					{creating ? "Creating…" : "Create"}
				</Button>
			</S.FooterRow>
		</S.Container>
	);
};

const NewProjectModal = {
	Content,
};

export default NewProjectModal;
