import { showFeedbackDialog } from "./feedback-dialog.js";

async function copyAddress(address) {
	if (navigator.clipboard) {
		try {
			await navigator.clipboard.writeText(address);
			return true;
		} catch {
			// Probá la copia por selección si el navegador rechaza el acceso al portapapeles.
		}
	}

	const input = document.createElement("textarea");
	input.className = "position-fixed opacity-0 pe-none";
	input.value = address;
	input.readOnly = true;
	input.tabIndex = -1;
	document.body.append(input);

	try {
		input.select();
		return document.execCommand("copy");
	} catch {
		return false;
	} finally {
		input.remove();
	}
}

export function initFooterContact() {
	const button = document.querySelector(".footer-email");

	if (!button) {
		return;
	}

	button.addEventListener("click", async (event) => {
		const keyboardActivated = event.detail === 0;
		const address = button.textContent.trim();
		const copied = await copyAddress(address);
		const title = copied ? "Email copiado" : "No se pudo copiar el email";

		const message = copied
			? `La dirección ${address} se copió al portapapeles.`
			: `Copiá manualmente esta dirección: ${address}.`;

		if (keyboardActivated) {
			button.focus({ preventScroll: true });
		}

		const onClose = keyboardActivated ? undefined : () => button.blur();

		if (!showFeedbackDialog({ title, message, onClose })) {
			window.alert(`${title}\n\n${message}`);
		}
	});

	button.disabled = false;
}
