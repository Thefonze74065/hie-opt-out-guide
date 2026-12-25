// "Request a Provider" form. It needs the Cloudflare Worker, so it stays hidden
// on the GitHub Pages copy of the site.

document.addEventListener('DOMContentLoaded', function () {
	const section = document.getElementById('request-provider');
	const form = document.getElementById('request-form');
	const status = document.getElementById('request-status');
	const button = form.querySelector('button');

	if (location.hostname.endsWith('.github.io')) return;
	section.hidden = false;

	form.addEventListener('submit', async function (event) {
		event.preventDefault();
		button.disabled = true;
		status.textContent = 'Sending...';

		try {
			const response = await fetch('/api/provider-request', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(Object.fromEntries(new FormData(form)))
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.error);

			form.reset();
			status.textContent = 'Thanks! Your request was sent.';
		} catch (error) {
			// Our own messages are safe to show; network and parsing errors are not useful
			const known = error.message && !(error instanceof TypeError) && !(error instanceof SyntaxError);
			status.textContent = known ? error.message : 'We couldn\'t send that. Please try again later.';
		} finally {
			button.disabled = false;
		}
	});
});
