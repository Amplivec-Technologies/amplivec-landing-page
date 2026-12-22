export function showFeedbackDialog({ title, message, onClose }) {
	const dialog = document.querySelector("#feedback-dialog");

	if (typeof dialog?.showModal !== "function") {
		return false;
	}

	dialog.querySelector("[data-feedback-dialog-title]").textContent = title;
	dialog.querySelector("[data-feedback-dialog-message]").textContent = message;

	if (!dialog.open) {
		if (onClose) {
			dialog.addEventListener("close", onClose, { once: true });
		}

		dialog.showModal();
	}

	return true;
}
