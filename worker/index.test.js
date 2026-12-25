import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from './index.js';

const site = 'https://example.org';

async function send(body, { origin = site, method = 'POST', path = '/api/provider-request', allowed = true, fail = false } = {}) {
	const sent = [];
	const env = {
		REQUEST_TO: 'to@example.org',
		REQUEST_FROM: 'from@example.org',
		LIMIT: { limit: async () => ({ success: allowed }) },
		EMAIL: { send: async message => { if (fail) throw new Error('down'); sent.push(message); } }
	};
	const request = new Request(site + path, {
		method,
		headers: { Origin: origin },
		body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined
	});
	const response = await worker.fetch(request, env);
	return { status: response.status, sent };
}

const good = { provider: 'Test Clinic', location: 'Austin, TX' };

test('sends a valid request', async () => {
	const { status, sent } = await send({ ...good, email: 'a@b.co' });
	assert.equal(status, 200);
	assert.equal(sent[0].to, 'to@example.org');
	assert.equal(sent[0].replyTo, 'a@b.co');
});

test('email is optional', async () => {
	const { status, sent } = await send(good);
	assert.equal(status, 200);
	assert.ok(!('replyTo' in sent[0]));
});

test('line breaks cannot add email headers or fields', async () => {
	const { sent } = await send({ ...good, provider: 'X\r\nBcc: someone@example.org' });
	assert.ok(!/[\r\n]/.test(sent[0].subject));
	assert.equal(sent[0].text.trim().split('\n').length, 3);
});

test('rejects bad input without sending', async () => {
	for (const body of [{}, { provider: 'X' }, 'not json', 'null', { ...good, email: 'nope' }, { ...good, provider: 'x'.repeat(201) }]) {
		const { status, sent } = await send(body);
		assert.equal(status, 400);
		assert.equal(sent.length, 0);
	}
	assert.equal((await send({ ...good, provider: 'x'.repeat(5000) })).status, 413);
});

test('blocks other sites, floods, wrong methods and unknown paths', async () => {
	assert.equal((await send(good, { origin: 'https://evil.example' })).status, 403);
	assert.equal((await send(good, { allowed: false })).status, 429);
	assert.equal((await send(good, { method: 'GET' })).status, 405);
	assert.equal((await send(good, { path: '/api/other' })).status, 404);
});

test('bots that fill the hidden field get no email', async () => {
	const { status, sent } = await send({ ...good, website: 'spam' });
	assert.equal(status, 200);
	assert.equal(sent.length, 0);
});

test('reports a failed send', async () => {
	assert.equal((await send(good, { fail: true })).status, 502);
});
