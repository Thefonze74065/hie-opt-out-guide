// Open the question a link points to, such as faq.html#care
function openLinkedQuestion() {
	const item = location.hash && document.getElementById(location.hash.slice(1));
	if (!item || item.tagName !== 'DETAILS') return;
	item.open = true;
	item.scrollIntoView();
}

openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);
