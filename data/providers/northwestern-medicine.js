window.providerData = window.providerData || [];

window.providerData.push({
	id: "northwestern-medicine",
	name: "Northwestern Medicine",
	states: ["IL"],
	system_type: "Academic health system",
	locations: ["Chicago, IL"],
	privacy_contact: {
		department: "Health Information Management",
		phone: "312-472-6550",
		email: "nmhprivacy@nm.org"
	},
	main_contact: { website: "https://www.nm.org/" },
	opt_out_intro: "To opt out of Epic Care Everywhere, do one of these:",
	opt_out_steps: [
		"Tell the registrar at your provider's office",
		"Email NMCareEverywhereAssistance@nm.org"
	],
	notes: "Sharing through Epic Community Connect continues even if you opt out.",
	checked: "2026-12-25",
	sources: ["https://www.nm.org/patients-and-visitors/mynm-mychart-and-medical-records/other-requests-related-to-your-health-records", "https://www.nm.org/-/media/northwestern/resources/patients-and-visitors/northwestern-medicine-universal-consent-form.pdf"]
});
