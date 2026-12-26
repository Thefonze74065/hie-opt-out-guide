window.providerData = window.providerData || [];

window.providerData.push({
	id: "hca-healthcare",
	name: "HCA Healthcare",
	states: ["FL", "KS"], // The states its notice gives opt-out details for
	system_type: "Hospital and clinic company",
	privacy_contact: {
		department: "Corporate Privacy Office",
		phone: "1-844-720-2541",
		email: "privacy@hcahealthcare.com"
	},
	main_contact: { website: "https://hcahealthcare.com/" },
	opt_out_intro: "HCA says you can choose not to share through a health information exchange at any time.",
	opt_out_steps: [
		"In most states: contact the Privacy Office and ask how to opt out for the hospital or clinic you use",
		"In Florida, at hospitals that take part: call 1-877-940-6144 or use the <a href=\"https://connect.crisphealth.org/FL\" target=\"_blank\" rel=\"noopener\">online opt-out form</a>",
		"In Kansas: use the <a href=\"https://kanhit.ks.gov/hie_optout_add.aspx\" target=\"_blank\" rel=\"noopener\">state opt-out page</a> or call 1-785-296-0461. Your information may still be shared in an emergency"
	],
	notes: "HCA also operates in other states. These details come from the notice for CareNow, its urgent care brand, so your hospital's notice may differ.",
	checked: "2026-12-25",
	sources: ["https://www.carenow.com/legal/notice-of-privacy-practices", "https://www.flhie.org/for-patients/"]
});
