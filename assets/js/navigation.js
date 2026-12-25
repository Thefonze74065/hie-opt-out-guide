// Shared navigation functionality

class Navigation {
	constructor() {
		this.currentPage = this.getCurrentPage();
		this.init();
	}

	getCurrentPage() {
		const path = window.location.pathname;
		const page = path.split('/').pop() || 'index.html';
		return page.replace('.html', '');
	}

	init() {
		this.createNavigation();
		this.createSkipLink();
		this.setupMobileMenu();
		this.setActiveLink();
		this.createContents();
	}

	createNavigation() {
		const nav = document.querySelector('.nav');
		if (!nav) return;

		const items = [
			['states', 'Find your state'], ['providers', 'Doctors'], ['prescriptions', 'Prescriptions'],
			['insurance', 'Insurance'], ['federal', 'VA and Medicare'], ['faq', 'FAQ'],
			['resources', 'Letters and tools'], ['about', 'About HIEs']
		];

		nav.setAttribute('aria-label', 'Main');
		nav.innerHTML = `
            <div class="nav-container">
                <a href="index.html" class="logo"><img src="assets/images/favicon.svg" alt="">HIE Opt-Out Guide</a>
                <button type="button" class="mobile-menu-toggle" aria-expanded="false" aria-controls="nav-menu">Menu</button>
                <ul class="nav-menu" id="nav-menu">
                    ${items.map(([page, label]) => `<li><a href="${page}.html" data-page="${page}">${label}</a></li>`).join('')}
                </ul>
            </div>`;
	}

	// Lets keyboard users jump past the menu
	createSkipLink() {
		const main = document.querySelector('main');
		if (!main) return;

		main.id = main.id || 'main-content';
		main.setAttribute('tabindex', '-1');

		const link = document.createElement('a');
		link.href = `#${main.id}`;
		link.className = 'skip-link';
		link.textContent = 'Skip to main content';
		document.body.prepend(link);
	}

	setupMobileMenu() {
		const toggle = document.querySelector('.mobile-menu-toggle');
		const menu = document.querySelector('.nav-menu');

		if (toggle && menu) {
			const setOpen = open => {
				menu.classList.toggle('active', open);
				toggle.setAttribute('aria-expanded', String(open));
			};

			toggle.addEventListener('click', () => setOpen(!menu.classList.contains('active')));

			document.addEventListener('keydown', (e) => {
				if (e.key === 'Escape' && menu.classList.contains('active')) {
					setOpen(false);
					toggle.focus();
				}
			});

			// Close menu when clicking outside
			document.addEventListener('click', (e) => {
				if (!toggle.contains(e.target) && !menu.contains(e.target)) {
					setOpen(false);
				}
			});

			// Close menu when clicking on a link
			menu.addEventListener('click', (e) => {
				if (e.target.tagName === 'A') {
					setOpen(false);
				}
			});
		}
	}

	setActiveLink() {
		const link = document.querySelector(`.nav-menu a[data-page="${this.currentPage}"]`);
		if (link) link.setAttribute('aria-current', 'page');
	}

	// Links to each section, on long pages that have a .toc
	createContents() {
		const toc = document.querySelector('.toc');
		if (!toc) return;

		const headings = [...document.querySelectorAll('main section[id] > .container > h2, main section[id] > h2')];
		toc.setAttribute('aria-label', 'On this page');
		toc.innerHTML = `<p>On this page</p><ul>${headings.map(heading =>
			`<li><a href="#${heading.closest('section[id]').id}">${heading.innerHTML}</a></li>`).join('')}</ul>`;
	}
}

// Create shared footer
function createFooter() {
	const footer = document.querySelector('.footer');
	if (footer) {
		footer.innerHTML = `
            <div class="container">
                <div class="footer-notes">
                    <div>
                        <h2>Not legal advice</h2>
                        <p>This is general information about opting out of health information exchanges. For advice about your situation, talk to a lawyer or your healthcare provider.</p>
                    </div>
                    <div>
                        <h2>How AI was used</h2>
                        <p>AI tools wrote this site's code and helped research its content. A person approved the state steps, mental health notes, contacts and general information, and pages list their sources.</p>
                    </div>
                    <div>
                        <h2>Check before you act</h2>
                        <p>Contacts, forms and rules change often. Confirm with your provider or the exchange before you send anything.</p>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>This resource is provided freely to help protect healthcare privacy rights. If you find it valuable, consider <a href="https://ko-fi.com/thefonze7" target="_blank" rel="noopener">supporting the project</a>.</p>
                    <p>&copy; 2025&ndash;${new Date().getFullYear()} HIE Opt-Out Guide. This website is not affiliated with any government agency or healthcare organization.</p>
                </div>
            </div>
        `;
	}
}

// Make plain phone numbers and email addresses tappable, but not fax numbers
function linkContacts(root) {
	const pattern = /(?:1-)?\(?\d{3}\)?[- ]\d{3}-\d{4}|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
	const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	const nodes = [];
	while (walker.nextNode()) nodes.push(walker.currentNode);

	nodes.filter(node => !node.parentElement.closest('a')).forEach(node => {
		const text = node.textContent;
		const parts = [];
		let end = 0;
		for (const match of text.matchAll(pattern)) {
			const isEmail = match[0].includes('@');
			if (!isEmail && /\bfax\b[^.,]{0,20}$/i.test(text.slice(0, match.index))) continue;
			const link = document.createElement('a');
			link.href = isEmail ? `mailto:${match[0]}` : `tel:${match[0].replace(/\D/g, '')}`;
			link.textContent = match[0];
			parts.push(text.slice(end, match.index), link);
			end = match.index + match[0].length;
		}
		if (parts.length) node.replaceWith(...parts, text.slice(end));
	});
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
	new Navigation();
	createFooter();
});

// Export for use in other scripts
window.Navigation = Navigation;
