import { useEffect } from "react";
import { Button, Typography } from "@leux/ui";
import S from "./ConfirmModal.styles";

interface ConfirmModalProps {
	message: React.ReactNode;
	confirmLabel: string;
	cancelLabel: string;
	danger?: boolean;
	onConfirm: () => void;
	onCancel: () => void;
}

const Content: React.FC<ConfirmModalProps> = ({
	message,
	confirmLabel,
	cancelLabel,
	danger,
	onConfirm,
	onCancel,
}) => {
	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") onCancel();
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [onCancel]);

	return (
		<S.Container>
			<Typography variant="body-2" textColor="textOne">
				{message}
			</Typography>
			<S.Footer>
				<Button colorScheme="default" variant="outlined" onClick={onCancel}>
					{cancelLabel}
				</Button>
				<Button
					colorScheme={danger ? "danger" : "primary"}
					onClick={onConfirm}
					buttonProps={{ autoFocus: true }}
				>
					{confirmLabel}
				</Button>
			</S.Footer>
		</S.Container>
	);
};

const ConfirmModal = {
	Content,
};

export default ConfirmModal;