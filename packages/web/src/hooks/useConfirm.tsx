import { useCallback, useRef } from "react";
import { useModal } from "@leux/ui";
import { ModalId, ModalSizes } from "@/@types";
import ConfirmModal from "@/components/Modals/ConfirmModal/ConfirmModal";

export interface ConfirmOptions {
	title: string;
	message: React.ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	danger?: boolean;
}

let confirmCount = 0;

/** Opens a confirmation dialog and resolves to true only when the user confirms. */
export const useConfirm = (): ((options: ConfirmOptions) => Promise<boolean>) => {
	// useModal returns new functions on every render; a ref keeps the returned callback stable.
	const modal = useModal();
	const modalRef = useRef(modal);
	modalRef.current = modal;

	return useCallback(
		(options: ConfirmOptions) =>
			new Promise<boolean>((resolve) => {
				const { createModal, closeModal } = modalRef.current;
				confirmCount += 1;
				const id = `${ModalId.Confirm}-${confirmCount}`;
				const settle = (confirmed: boolean) => {
					closeModal(id, true);
					resolve(confirmed);
				};

				createModal({
					id,
					title: options.title,
					width: ModalSizes.Confirm,
					footer: null,
					onClose: () => resolve(false),
					children: (
						<ConfirmModal.Content
							message={options.message}
							confirmLabel={options.confirmLabel ?? (options.danger ? "Delete" : "Confirm")}
							cancelLabel={options.cancelLabel ?? "Cancel"}
							danger={options.danger}
							onConfirm={() => settle(true)}
							onCancel={() => settle(false)}
						/>
					),
				});
			}),
		[]
	);
};