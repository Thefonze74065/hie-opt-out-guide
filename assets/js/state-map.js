// The state picker and map shared by the homepage and the states page.

// How each consent model is named and drawn. The drawing differs by pattern as
// well as color, so nobody has to tell colors apart.
window.CONSENT_MODELS = {
	'opt-out': { label: 'Shared unless you opt out', fill: '#1b2559' },
	'opt-in': { label: 'Your consent is needed first, with exceptions', short: 'Needs your consent first, with exceptions', fill: '#0b7350' },
	'varies': { label: 'It depends on the exchange', short: 'Depends on the exchange', fill: 'url(#map-stripes)' },
	'no-statewide-opt-out': { label: 'No statewide opt-out found', fill: '#fff' }
};
window.UNCONFIRMED_MODEL = { label: 'Not confirmed', fill: '#fff' };

window.consentModel = type => window.CONSENT_MODELS[type] || window.UNCONFIRMED_MODEL;

const stateUrl = code => `states.html?state=${code}`;
const shortLabel = type => window.consentModel(type).short || window.consentModel(type).label;

// Too small to tap on the map
const SMALL_STATES = ['ct', 'dc', 'de', 'ma', 'md', 'nh', 'nj', 'ri', 'vt'];

async function drawStateMap(container) {
	const states = window.STATE_INDEX;
	const response = await fetch('assets/images/us.svg');
	if (!response.ok) return;

	const source = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
	const ns = 'http://www.w3.org/2000/svg';
	const svg = document.createElementNS(ns, 'svg');
	svg.setAttribute('viewBox', '60 0 930 589');
	// Hidden from screen readers and the Tab key: the menu and list do the same job
	svg.setAttribute('aria-hidden', 'true');
	svg.innerHTML = `<defs><pattern id="map-stripes" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
		<rect width="10" height="10" fill="#fff"/><rect width="5" height="10" fill="#1b2559"/></pattern></defs><g></g>`;

	const caption = document.createElement('p');
	caption.className = 'state-map-caption';
	caption.setAttribute('aria-hidden', 'true');
	const hint = 'Or choose your state on the map.';
	caption.textContent = hint;

	source.querySelectorAll('path[data-id]').forEach(original => {
		const code = original.getAttribute('data-id').toLowerCase();
		if (!states[code]) return;

		const path = document.createElementNS(ns, 'path');
		path.setAttribute('d', original.getAttribute('d'));
		path.setAttribute('fill', window.consentModel(states[code].type).fill);
		// White borders show up between dark states; dark ones outline pale states
		if (['opt-out', 'opt-in'].includes(states[code].type)) path.style.stroke = '#fff';

		const link = document.createElementNS(ns, 'a');
		link.setAttribute('href', stateUrl(code));
		link.setAttribute('tabindex', '-1');
		link.append(path);
		link.addEventListener('mouseenter', () => {
			caption.textContent = `${states[code].name}: ${shortLabel(states[code].type).toLowerCase()}`;
		});
		link.addEventListener('mouseleave', () => { caption.textContent = hint; });
		svg.querySelector('g').append(link);
	});

	const small = document.createElement('div');
	small.className = 'small-states';
	small.innerHTML = '<span>Small on the map:</span>' + SMALL_STATES.map(code =>
		`<a href="${stateUrl(code)}" aria-label="${code.toUpperCase()}, ${states[code].name}">${code.toUpperCase()}</a>`).join('');

	const legend = document.createElement('ul');
	legend.className = 'legend';
	legend.innerHTML = Object.keys(window.CONSENT_MODELS).map(type => {
		const count = Object.values(states).filter(state => state.type === type).length;
		return `<li><span class="swatch ${type}"></span>${shortLabel(type)} (${count})</li>`;
	}).join('');

	container.append(svg, caption, small, legend);
}

document.querySelectorAll('.state-map').forEach(container => {
	drawStateMap(container).catch(error => console.error('Could not draw the map:', error));
});
