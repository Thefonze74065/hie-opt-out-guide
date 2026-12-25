import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { stateIndex } from './state-index.mjs';

test('the state index matches the state files', async () => {
	assert.equal(await readFile('data/state-index.js', 'utf8'), await stateIndex());
});

test('both state menus list all 51 entries', async () => {
	const codes = [...(await stateIndex()).matchAll(/^\t(\w\w):/gm)].map(match => match[1]).sort();
	assert.equal(codes.length, 51);
	for (const page of ['index.html', 'states.html']) {
		const menus = (await readFile(page, 'utf8')).match(/<select[\s\S]*?<\/select>/g);
		for (const menu of menus) {
			assert.deepEqual([...menu.matchAll(/value="(\w\w)"/g)].map(match => match[1]).sort(), codes, page);
		}
	}
});
