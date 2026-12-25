// Auto-generated user-focused HIE opt-out data from ONC dataset
// Structure optimized for helping users find HIE opt-out information
//
// MANUAL UPDATES NEEDED:
// - contact.phone: Add phone numbers for HIE organizations
// - contact.email: Add email addresses
// - optOut.steps: Add specific step-by-step instructions
// - optOut.emergencyAccess: Clarify emergency access policies
// - lastUpdated: Update when manual changes are made
//
// Data structure:
// - name: State name
// - status: 'active', 'inactive', 'no-hie', 'unknown'
// - hie: Primary HIE information and opt-out process
// - mentalHealth: Additional mental health privacy protections
// - rawPolicies: Complete original ONC policy data for reference

window.stateData = window.stateData || {};
window.stateData['ok'] = {
    "name": "Oklahoma",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://myhealthaccess.net/opt-out/",
            "https://myhealthaccess.net/wp-content/uploads/2026/07/Opt-Out-Request-Form.pdf"
        ]
    },
    "hie": {
        "name": "MyHealth Access Network",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "918-236-3434",
            "email": "myhealth@myhealthaccess.net",
            "website": "https://myhealthaccess.net/",
            "optOutFormUrl": "https://myhealthaccess.net/opt-out/"
        },
        "optOut": {
            "available": true,
            "process": "Your records can be shared through MyHealth unless you opt out. You can opt out through a participating provider, or by mail with a notarized form.",
            "steps": [
                "Download the <a href=\"https://myhealthaccess.net/wp-content/uploads/2026/07/Opt-Out-Request-Form.pdf\" target=\"_blank\" rel=\"noopener\">opt-out form</a>. A Spanish version is on MyHealth's opt-out page. Use a separate form for each person",
                "Give it to a provider that takes part in MyHealth. They check your identity and submit it, so you don't need a notary",
                "Or sign it in front of a notary and mail it to MyHealth Access Network, ATTN: Opt Out, PO Box 56, Tulsa, OK 74101",
                "MyHealth processes requests within one business day of receiving them. Watch for a confirmation letter"
            ],
            "emergencyAccess": "Your information will not be available through MyHealth, even in an emergency.",
            "exceptions": "Providers can still share your records in other ways, such as connected record systems, phone or fax. You can opt back in later."
        }
    },
    "mentalHealth": {
        "note": "In Oklahoma, mental health treatment information is confidential by state law, whether it comes from a doctor, a licensed therapist or a clinic. But providers can share it with another provider for treatment or payment without your permission. They must share only the minimum needed.",
        "exchange": "State fact sheets from 2023 say psychotherapy notes are kept out of the exchange.",
        "citation": "43A O.S. 1-109",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os43A.pdf",
            "https://oklahoma.gov/content/dam/ok/en/okhca/ok-shine/docs/patients/HIE%20Fact%20Sheet%20and%20FAQs.pdf"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Oklahoma Health Information Exchange Trust (OHIET)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "In Oklahoma, health information is protected and patients must provide authorization. Patients are may opt-out of their health records being accessed or exchanged.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://www.healthsciences.okstate.edu/ruralhealth/documents/SchottOOA0112.pdf",
                "http://www.himss.org/oklahoma-health-information-exchange-trust-overview",
                "http://law.justia.com/codes/oklahoma/2014/title-63/section-63-1-132",
                "http://www.healthsciences.okstate.edu/ruralhealth/documents/SchottOOA0312.pdf"
            ],
            "scope_of_consent_policy": null,
            "source_of_consent_policy": null,
            "source_of_consent_policy_url": null,
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
            "statewide_applicability_y_n": null,
            "applies_minimum_necessary_standard_to_treatment_disclosures": null,
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": null,
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": null,
            "definition_or_scope_of_information_material_covered_by_policy": null
        },
        "state HIE consent policies": {
            "organization_launch_date": null,
            "type_of_consent_policy": "No policy",
            "details_of_consent_policy": null,
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": null,
            "source_of_consent_policy": null,
            "source_of_consent_policy_url": null,
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
            "statewide_applicability_y_n": null,
            "applies_minimum_necessary_standard_to_treatment_disclosures": null,
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": null,
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": null,
            "definition_or_scope_of_information_material_covered_by_policy": null
        },
        "apply minimum necessary standard to treatment disclosures of mental health info": {
            "organization_launch_date": null,
            "type_of_consent_policy": null,
            "details_of_consent_policy": null,
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": null,
            "source_of_consent_policy": null,
            "source_of_consent_policy_url": null,
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
            "statewide_applicability_y_n": null,
            "applies_minimum_necessary_standard_to_treatment_disclosures": "Yes",
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": null,
            "citation_of_statute_or_regulation": "43A Okl. St. Ann. &sect; 109",
            "citation_of_statute_or_regulation_url": "https://www.ok.gov/odmhsas/documents/2010%20-%2043A.pdf",
            "narrative_description_of_state_law": "Oklahoma privileges mental health information and the communications between a patient and their physician or mental health professional. Providers may disclose such information and communications for treatment or related administrative purposes so long as the disclosure is limited to the minimum necessary to achieve the purpose of the disclosure.",
            "definition_or_scope_of_information_material_covered_by_policy": "Mental health treatment information and communications between an individual and a physician or a mental health professional (43A Okl. St. Ann. &sect; 109)."
        },
        "require auth to disclose mental health info for TPO": {
            "organization_launch_date": null,
            "type_of_consent_policy": null,
            "details_of_consent_policy": null,
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": null,
            "source_of_consent_policy": null,
            "source_of_consent_policy_url": null,
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
            "statewide_applicability_y_n": null,
            "applies_minimum_necessary_standard_to_treatment_disclosures": null,
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": "No",
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": "State does not require additional authorization for TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": null
        }
    }
};
