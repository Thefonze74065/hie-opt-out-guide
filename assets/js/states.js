// States page. Without ?state= it shows the map and the list of states. With
// it, that state's opt-out record.

// Text the dataset conversion left behind where there was no real answer
const PLACEHOLDER_TEXT = ['Secondary research required', 'See Additional Information Column'];

// Surescripts takes opt-outs directly from people in these states only
const SURESCRIPTS_STATES = ['md', 'mn', 'nm'];

const states = window.STATE_INDEX;
const byName = (a, b) => states[a].name.localeCompare(states[b].name);

// Return usable text, or null for missing values and leftover placeholders
function cleanText(value) {
	return typeof value === 'string' && value.trim() && !PLACEHOLDER_TEXT.includes(value.trim()) ? value : null;
}

const externalLink = (url, text) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
const siteName = url => new URL(url).hostname.replace(/^www\./, '');

// "trentonhealthteam.org: Trenton HIE Opt Out Form 2 (PDF)" instead of the whole address
function sourceName(url) {
	const last = decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() || '');
	const page = last.replace(/\.\w{3,5}$/, '').replace(/[-_+\s]+/g, ' ').trim();
	return siteName(url) + (page ? `: ${page}` : '') + (/\.pdf$/i.test(last) ? ' (PDF)' : '');
}

function renderContacts(hie, code) {
	const disabled = (window.disabledContacts || {})[code] || {};
	const show = field => hie.contact[field] && !disabled[field];
	const { phone, email, website } = hie.contact;

	const items = [
		show('phone') ? `<li><span>Phone</span><a href="tel:${phone.replace(/\D/g, '')}">${phone}</a></li>` : '',
		show('email') ? `<li><span>Email</span><a href="mailto:${email}">${email}</a></li>` : '',
		show('website') ? `<li><span>Website</span>${externalLink(website, siteName(website))}</li>` : ''
	].join('');

	const removed = Object.keys(disabled).length
		? '<p>We removed one or more contact details here because they stopped working or led to the wrong place.</p>' : '';
	const none = items || show('optOutFormUrl') ? ''
		: '<p>We don\'t have a working contact for this state yet. Ask your healthcare provider\'s Privacy Officer how to opt out.</p>';

	return `<section class="record">
		<h2>Contact</h2>
		<p>${cleanText(hie.name) || 'HIE organization not confirmed'}</p>
		${items ? `<ul class="contact-list">${items}</ul>` : ''}${removed}${none}
	</section>`;
}

const longDate = date => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

function renderMentalHealth(mental) {
	if (!mental || !mental.note) return '';
	const sites = (mental.sources || []).map(siteName);
	const links = (mental.sources || []).map((url, i) => {
		const same = sites.filter(site => site === sites[i]).length > 1;
		return externalLink(url, sites[i] + (same ? ` (${sites.slice(0, i + 1).filter(site => site === sites[i]).length})` : ''));
	});

	return `<section><h2>Mental health records</h2>
		<p>${mental.note}</p>
		${mental.exchange ? `<p><strong>In the exchange:</strong> ${mental.exchange}</p>` : ''}
		${mental.checked ? `<p class="contact-source">Checked ${longDate(mental.checked)}. Researched with AI, then approved by a person. This isn't legal advice.</p>
			<p class="contact-source">Law: ${mental.citation}. Sources: ${links.join(', ')}</p>` : ''}
	</section>`;
}

function renderState(state, code) {
	const hie = state.hie;
	const optOut = hie.optOut || {};
	const model = window.consentModel(hie.type);
	const formUrl = !((window.disabledContacts || {})[code] || {}).optOutFormUrl && hie.contact.optOutFormUrl;
	const verified = state.verified;
	const checkedDate = verified && longDate(verified.date);
	const stepsTitle = ['opt-out', 'varies'].includes(hie.type) ? 'How to opt out' : 'What you can do';
	const emergency = optOut.emergencyAccess ? `${optOut.emergencyAccess} National networks have their own rules.`
		: optOut.available ? 'We couldn\'t confirm whether your records can still be seen in an emergency after you opt out. Ask the exchange or your provider before you decide.' : '';
	const facts = [
		emergency ? `<dt>In an emergency</dt><dd>${emergency}</dd>` : '',
		optOut.exceptions ? `<dt>Good to know</dt><dd>${optOut.exceptions}</dd>` : ''
	].join('');

	document.title = `${state.name}: ${stepsTitle.toLowerCase()} - HIE Opt-Out Guide`;
	document.getElementById('state-name').textContent = state.name;
	document.getElementById('state-summary').innerHTML = `
		<p class="verdict"><span class="swatch ${hie.type}"></span>${model.label}</p>
		<p class="process">${cleanText(optOut.process) || 'We don\'t have confirmed information about the process in this state. That doesn\'t mean you can\'t opt out.'}</p>
		${verified ? `<p class="checked">Checked ${checkedDate}. <a href="#sources">See the sources</a></p>` : ''}
		<h2 class="tab" id="steps-title">${stepsTitle}</h2>`;

	document.getElementById('state-body').innerHTML = `
		<section class="state-steps" aria-labelledby="steps-title">
			${verified ? '' : `<div class="note caution"><h3>Not yet verified</h3>
				<p>We haven't confirmed the information for ${state.name}. It may be out of date or wrong, including whether your records are shared by default. Check with your healthcare provider or the HIE before relying on it.</p></div>`}
			${formUrl ? `<div class="form-link">${externalLink(formUrl, 'Open the opt-out form or information page').replace('<a ', '<a class="btn" ')}
				<p>Opens ${siteName(formUrl)}${/\.pdf$/i.test(formUrl) ? ' (PDF)' : ''} in a new tab</p></div>` : ''}
			${optOut.steps && optOut.steps.length ? `<ol class="steps">${optOut.steps.map(step => `<li>${step}</li>`).join('')}</ol>` : ''}
			<div class="btn-row no-print">
				<button type="button" class="btn quiet" id="print-state">Print these steps</button>
				<a class="btn quiet" href="resources.html#letter">Get a letter for your doctor or hospital</a>
			</div>
		</section>
		<div class="state-side">
			${renderContacts(hie, code)}
			${verified ? `<section class="note" id="sources"><h2>Checked ${checkedDate}</h2>
				<p>Researched with AI from the sources below, then approved by a person. Things change, so confirm before you send anything.</p>
				<ul class="sources">${verified.sources.map(url => `<li>${externalLink(url, sourceName(url))}</li>`).join('')}</ul></section>` : ''}
		</div>
		<div class="state-more">
			${facts ? `<section><h2>Before you decide</h2><dl>${facts}</dl></section>` : ''}
			${renderMentalHealth(state.mentalHealth)}
			<section class="no-print"><h2>Other places your records can be shared</h2>
				<ul>
					${SURESCRIPTS_STATES.includes(code) ? `<li><a href="prescriptions.html#surescripts">Surescripts</a>, a prescription network. People who live in ${state.name} can opt out with it directly</li>` : ''}
					<li><a href="providers.html">Your hospital or clinic</a>, through national networks such as Care Everywhere and TEFCA. Your state's opt-out may not cover these</li>
					<li><a href="prescriptions.html">Your pharmacy</a></li>
					<li><a href="insurance.html">Your health insurance</a></li>
					<li><a href="federal.html">VA, military, Indian Health Service or Medicare</a></li>
				</ul>
			</section>
		</div>`;

	linkContacts(document.getElementById('state-body'));
	document.getElementById('print-state').addEventListener('click', () => window.print());
}

function renderList() {
	document.getElementById('state-list').innerHTML = Object.keys(states).sort(byName).map(code => `
		<li><a href="states.html?state=${code}"><span class="swatch ${states[code].type}"></span>
			<span><strong>${states[code].name}</strong> <small>${shortLabel(states[code].type)}</small></span></a></li>`).join('');
}

function showState(code) {
	document.getElementById('browse').hidden = true;
	document.getElementById('record').hidden = false;
	document.getElementById('state-name').textContent = states[code].name;

	const script = document.createElement('script');
	script.src = `data/states/${code}.js`;
	script.onload = () => {
		renderState(window.stateData[code], code);
		// Links like #sources point at content that didn't exist until now
		const target = location.hash && document.getElementById(location.hash.slice(1));
		if (target) target.scrollIntoView();
	};
	script.onerror = () => {
		document.getElementById('state-summary').innerHTML = '<p role="alert">We couldn\'t load this state\'s information. Please refresh the page.</p>';
	};
	document.head.append(script);
}

const requested = (new URLSearchParams(location.search).get('state') || '').toLowerCase();
if (Object.hasOwn(states, requested)) showState(requested);
else renderList();
