// Handles the provider request form. Every other path is a static file, which
// Cloudflare serves without running this code.

const LIMITS = { provider: 200, location: 200, email: 254 };
const MAX_BODY = 4000;

const json = (body, status = 200) =>
	Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// One line of plain text: no control characters, so nothing can break out of a field
const clean = value => typeof value === 'string' ? value.replace(/\p{C}+/gu, ' ').trim() : '';

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname !== '/api/provider-request') return json({ error: 'Not found' }, 404);
		if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
		if (request.headers.get('Origin') !== url.origin) return json({ error: 'Not allowed' }, 403);

		const { success } = await env.LIMIT.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
		if (!success) return json({ error: 'Too many requests. Please wait a minute and try again.' }, 429);

		let input;
		try {
			const text = await request.text();
			if (text.length > MAX_BODY) return json({ error: 'That request is too long.' }, 413);
			input = JSON.parse(text);
		} catch {
			input = null;
		}
		if (!input || typeof input !== 'object') return json({ error: 'Something was wrong with that request.' }, 400);

		// Hidden field that people never see. Bots fill it in, so pretend it worked.
		if (input.website) return json({ ok: true });

		const provider = clean(input.provider);
		const location = clean(input.location);
		const email = clean(input.email);

		if (!provider || !location) return json({ error: 'Please fill in the provider and location.' }, 400);
		if (provider.length > LIMITS.provider || location.length > LIMITS.location || email.length > LIMITS.email) {
			return json({ error: 'One of those answers is too long.' }, 400);
		}
		if (email && !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) {
			return json({ error: 'That email address doesn\'t look right.' }, 400);
		}

		try {
			await env.EMAIL.send({
				from: { email: env.REQUEST_FROM, name: 'HIE Opt-Out Guide' },
				to: env.REQUEST_TO,
				...(email && { replyTo: email }),
				subject: `Provider request: ${provider.slice(0, 80)}`,
				text: `Provider: ${provider}\nLocation: ${location}\nReply to: ${email || 'not given'}\n`
			});
		} catch (error) {
			// Log the reason only, never what the visitor typed
			console.error('Provider request email failed:', error?.code || error?.name);
			return json({ error: 'We couldn\'t send that. Please try again later.' }, 502);
		}

		return json({ ok: true });
	}
};
