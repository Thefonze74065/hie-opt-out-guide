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
window.stateData['nv'] = {
    "name": "Nevada",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://healthienevada.org/frequently-asked-questions",
            "https://healthienevada.org/s/HealtHIE-Nevada-Patient-Information-Sheet-2026-11-13.pdf",
            "https://static1.squarespace.com/static/654a7025f3705843f04cb5e2/t/67b90e1f3a22ac314e78a6ea/1740181030504/HealtHIE+Nevada+Policy+Packet+2025.02.pdf"
        ]
    },
    "hie": {
        "name": "HealtHIE Nevada",
        "type": "opt-in",
        "isActive": true,
        "contact": {
            "phone": "1-855-484-3443",
            "email": "HIEsupport@healthienevada.org",
            "website": "https://healthienevada.org/",
            "optOutFormUrl": "https://healthienevada.org/frequently-asked-questions"
        },
        "optOut": {
            "available": true,
            "process": "Providers need your consent before they can look up your records. The big exception is Medicaid and the Children's Health Insurance Program: state law says people with that coverage can't opt out.",
            "steps": [
                "When a provider gives you the consent form, choose I DO NOT CONSENT if you don't want to share",
                "To change an earlier choice, fill in a new form at any participating provider that manages consent",
                "If you leave Medicaid or the Children's Health Insurance Program and don't want to share, you have to sign a new form saying so"
            ],
            "emergencyAccess": "If you don't consent, your records can't be looked up through the exchange, even in an emergency. There is no emergency-only choice.",
            "exceptions": "Providers can still share your information in other ways, such as phone, fax or mail."
        }
    },
    "mentalHealth": {
        "note": "Nevada law says mental health treatment records generally can't be released without written permission, but it lets providers share them with other health care providers to help with your treatment. It covers public and private mental health facilities. Releasing them for insurance claims generally needs written permission, except for some electronic sharing.",
        "exchange": "HealtHIE Nevada's consent form covers all your information, including mental health conditions.",
        "citation": "NRS 433A.360; NRS 439.591; NRS 439.597",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.leg.state.nv.us/NRS/NRS-433A.html",
            "https://www.leg.state.nv.us/NRS/NRS-439.html",
            "https://static1.squarespace.com/static/654a7025f3705843f04cb5e2/t/67b90e1f3a22ac314e78a6ea/1740181030504/HealtHIE+Nevada+Policy+Packet+2025.02.pdf"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "HealtHIE Nevada HIE",
            "type_of_consent_policy": "Opt-In",
            "details_of_consent_policy": "Patients can opt-in and participate by signing up at their provider or clinic. Patients have the right to participate and they have three choices on the consent form including: (1) I consent; (2) I consent only in case of emergency; (3) I do not consent. Patients must give their permission for health care provider to view their health information in the HIE. Consent can be changed at any time.",
            "patient_notification_methods": null,
            "additional_information": "Private, not-for-profit statewide health Information exchange The only HIE open throughout Nevada.",
            "websites_and_publicly_available_resources": [
                "http://healthienevada.org/how-do-i-sign-up/",
                "http://healthienevada.org",
                "http://healthienevada.org/patients/patient-faqs/"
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
            "type_of_consent_policy": "Opt-In",
            "details_of_consent_policy": "Nev. Rev. Stat. &sect; 439.589 - Nevada law requires that the director of the Department of Health and Human Services put forward regulations establishing standards for obtaining consent from a patient before retrieving the patient&apos;s health records from an HIE.  The law further requires that these standards include requirements for how a patient may revoke his/her consent for a health care provider to retrieve his/her health records from the HIE.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "In Nevada, HIEs can&apos;t operate without state certification.  To receive certification, HIEs have to demonstrate their adherence to patient consent standards described in the language of consent policy.  Therefore, this statute requiring consent applies to all HIEs operating in Nevada.",
            "source_of_consent_policy": "Statute",
            "source_of_consent_policy_url": "https://www.leg.state.nv.us/urs/NRS-439.html#NRS439Sec589",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
            "statewide_applicability_y_n": "Y",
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
            "applies_minimum_necessary_standard_to_treatment_disclosures": "No",
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": null,
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": null,
            "definition_or_scope_of_information_material_covered_by_policy": null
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
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": "Yes",
            "citation_of_statute_or_regulation": "N.R.S. 433A.360",
            "citation_of_statute_or_regulation_url": "https://www.leg.state.nv.us/NRS/NRS-433A.html#NRS433ASec360",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for payment disclosures and some health care operations disclosures. Authorization required by facility representative for some treatment disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Clinical records regarding persons receiving mental health services from a state facility, private institution, or a facility that provides community-based or outpatient services (N.R.S. 433A.360)."
        }
    }
};
