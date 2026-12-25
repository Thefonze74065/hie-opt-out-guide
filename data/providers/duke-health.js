window.providerData = window.providerData || [];

window.providerData.push({
	id: "duke-health",
	name: "Duke Health",
	states: ["NC"],
	system_type: "Academic health system",
	privacy_contact: {
		department: "DUHS Privacy Officer",
		phone: "1-800-688-1867",
		email: "Compliance@dm.duke.edu"
	},
	main_contact: { website: "https://www.dukehealth.org/" },
	opt_out_intro: "To opt out of Epic Care Everywhere, do one of these:",
	opt_out_steps: [
		"Turn off \"share everywhere\" in the Sharing Hub of your My Duke Health account",
		"Email Compliance@dm.duke.edu with \"Opt-Out\" in the subject line",
		"Call 1-800-688-1867 and say which exchange you want to opt out of",
		"Write to DUHS Privacy Officer, Duke University Health System, DUMC Box 3162, Durham, NC 27710"
	],
	notes: "NC HealthConnex is separate. Use the state form on our North Carolina page.",
	checked: "2026-12-25",
	sources: ["https://www.dukehealth.org/privacy/health-information-exchanges", "https://www.dukehealth.org/privacy"]
});
