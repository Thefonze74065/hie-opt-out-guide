// Providers page functionality

// Provider files list states as two-letter codes; people search by name
const STATE_NAMES = {
	AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
	CO: 'Colorado', CT: 'Connecticut', DC: 'District of Columbia', DE: 'Delaware', FL: 'Florida',
	GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana',
	IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine',
	MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi',
	MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire',
	NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota',
	OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island',
	SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah',
	VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin',
	WY: 'Wyoming'
};

const providers = window.providerData;
const results = document.getElementById('provider-results');
const searchStatus = document.getElementById('search-status');
const searchBox = document.getElementById('provider-search');

const phoneLink = phone => `<a href="tel:${phone.replace(/\D/g, '')}">${phone}</a>`;
const emailLink = email => `<a href="mailto:${email}">${email}</a>`;
const siteName = url => new URL(url).hostname.replace(/^www\./, '');

// The one card that isn't a provider: what to do when yours isn't listed
const NOT_LISTED = `
	<div class="record">
		<h3>Don't see your provider?</h3>
		<p>We only list a few so far. You can still ask yours directly.</p>
		<p><a href="#ask">Follow the steps above</a>, or <a href="resources.html#letter">send our letter</a>.</p>
	</div>`;

function providerCard(provider) {
	const contact = provider.privacy_contact;
	return `
		<div class="record" id="${provider.id}">
			<h3>${provider.name}</h3>
			<p class="kind">${provider.system_type}, ${provider.states.map(code => STATE_NAMES[code]).join(' and ')}</p>
			${provider.locations ? `<p><strong>Location:</strong> ${provider.locations.join(', ')}</p>` : ''}

			<h4>How to opt out</h4>
			<p>${provider.opt_out_intro}</p>
			<ul>${provider.opt_out_steps.map(step => `<li>${step}</li>`).join('')}</ul>
			<p>${provider.notes}</p>

			<h4>Privacy office</h4>
			<p>${contact.department}</p>
			<p><strong>Phone:</strong> ${phoneLink(contact.phone)}</p>
			<p><strong>Email:</strong> ${emailLink(contact.email)}</p>
			<p><strong>Website:</strong> <a href="${provider.main_contact.website}" target="_blank" rel="noopener">${siteName(provider.main_contact.website)}</a></p>

			<p class="contact-source">Sources: ${provider.sources.map((url, i) => `<a href="${url}" target="_blank" rel="noopener">${siteName(url)}${provider.sources.length > 1 ? ` (${i + 1})` : ''}</a>`).join(', ')}</p>
		</div>`;
}

function findProviders(term) {
	if (!term) return providers;

	// A two-letter state code should match that state only, not any word containing it
	const code = term.toUpperCase();
	if (STATE_NAMES[code]) return providers.filter(provider => provider.states.includes(code));

	return providers.filter(provider => [
		provider.name,
		provider.system_type,
		...provider.states.map(state => STATE_NAMES[state]),
		...(provider.locations || [])
	].some(field => field.toLowerCase().includes(term)));
}

function showProviders() {
	const term = searchBox.value.trim().toLowerCase();
	const found = findProviders(term);
	results.innerHTML = found.map(providerCard).join('') + NOT_LISTED;
	linkContacts(results);
	searchStatus.textContent = !term ? ''
		: found.length ? `${found.length} ${found.length === 1 ? 'provider' : 'providers'} found`
			: 'No match in our short list. See what to do below.';
}

searchBox.addEventListener('input', showProviders);
showProviders();

// Links such as providers.html#duke-health
const linked = location.hash && document.getElementById(location.hash.slice(1));
if (linked) linked.scrollIntoView();
