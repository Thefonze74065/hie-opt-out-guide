// Letters and the checklist. The letter text lives only in resources.html.

const FILENAMES = { letter: 'opt-out-letter.txt', form: 'record-sharing-questions.txt' };
const templateText = name => document.querySelector(`[data-text="${name}"]`).textContent;

function setStatus(name, message) {
	document.querySelector(`[data-status="${name}"]`).textContent = message;
}

document.querySelectorAll('[data-copy]').forEach(button => {
	const name = button.dataset.copy;
	button.addEventListener('click', async () => {
		try {
			await navigator.clipboard.writeText(templateText(name));
			setStatus(name, 'Copied. Paste it into a document or a patient portal message.');
		} catch {
			setStatus(name, 'Your browser blocked copying. Use the download button instead.');
		}
	});
});

document.querySelectorAll('[data-download]').forEach(button => {
	const name = button.dataset.download;
	button.addEventListener('click', () => {
		const url = URL.createObjectURL(new Blob([templateText(name)], { type: 'text/plain' }));
		const link = document.createElement('a');
		link.href = url;
		link.download = FILENAMES[name];
		link.click();
		URL.revokeObjectURL(url);
		setStatus(name, `Downloaded ${FILENAMES[name]}`);
	});
});

// The checklist is saved only in this browser. Storage can be blocked, and the
// checklist still works without it.
const storage = {
	get(key) { try { return localStorage.getItem(key); } catch { return null; } },
	set(key, value) { try { localStorage.setItem(key, value); } catch { /* not saved */ } },
	remove(key) { try { localStorage.removeItem(key); } catch { /* nothing to remove */ } }
};

const checkboxes = [...document.querySelectorAll('.check input')];

function showProgress() {
	const done = checkboxes.filter(checkbox => checkbox.checked).length;
	document.getElementById('checklist-progress').textContent = `${done} of ${checkboxes.length} done`;
}

checkboxes.forEach((checkbox, index) => {
	checkbox.checked = storage.get(`opt-out-checklist-${index}`) === 'true';
	checkbox.addEventListener('change', () => {
		storage.set(`opt-out-checklist-${index}`, checkbox.checked);
		showProgress();
	});
});

document.getElementById('checklist-clear').addEventListener('click', () => {
	checkboxes.forEach((checkbox, index) => {
		checkbox.checked = false;
		storage.remove(`opt-out-checklist-${index}`);
	});
	showProgress();
});

showProgress();
