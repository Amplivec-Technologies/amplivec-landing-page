const form = document.querySelector(".contact-form");
const fieldset = form.querySelector("fieldset");
const fields = Array.from(form.querySelectorAll("[required]"));
const submissionStatus = document.querySelector("#contact-status");

function validateField(field) {
	const value = field.value.trim();
	const feedback = document.getElementById(`${field.id}-error`);
	let message = "";

	if (field.type === "checkbox" && !field.checked) {
		message = "Marcá esta casilla para enviar la consulta.";
	} else if (!value) {
		message = "Completá este campo.";
	} else if (field.validity.typeMismatch) {
		message = "Ingresá un mail válido, por ejemplo nombre@ejemplo.com.";
	} else if (field.type === "tel" && !/^\+?(?=[\d\s().-]*\d)[\d\s().-]+$/.test(value)) {
		message = "Ingresá un teléfono válido. Podés incluir el código de país con +.";
	}

	feedback.textContent = message;
	field.classList.toggle("is-invalid", Boolean(message));

	if (message) {
		field.setAttribute("aria-invalid", "true");
	} else {
		field.removeAttribute("aria-invalid");
	}

	return !message;
}

for (const field of fields) {
	field.addEventListener("input", () => {
		if (field.hasAttribute("aria-invalid")) {
			validateField(field);
		}
	});
}

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	if (fieldset.disabled) {
		return;
	}

	submissionStatus.textContent = "";
	const invalidFields = fields.filter(field => !validateField(field));

	if (invalidFields.length) {
		invalidFields[0].focus();
		return;
	}

	const data = new FormData(form);

	for (const field of fields) {
		data.set(field.name, field.value.trim());
	}

	const focusedControl = document.activeElement;
	fieldset.disabled = true;
	submissionStatus.textContent = "Enviando tu consulta…";

	try {
		const response = await fetch(form.action, {
			method: form.method,
			headers: { Accept: "application/json" },
			body: data,
			signal: AbortSignal.timeout(15000),
		});

		if (!response.ok) {
			throw new Error(`Formspree respondió con el estado HTTP ${response.status}.`);
		}

		form.reset();
		submissionStatus.textContent = "Recibimos tu consulta. Gracias por escribirnos.";
	} catch {
		submissionStatus.textContent = "No pudimos confirmar el envío. Podés volver a intentar.";
	} finally {
		fieldset.disabled = false;

		if (document.activeElement === document.body && fieldset.contains(focusedControl)) {
			focusedControl.focus();
		}
	}
});

form.noValidate = true;
fieldset.disabled = false;
