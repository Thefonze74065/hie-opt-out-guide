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
window.stateData['mt'] = {
    "name": "Montana",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.mtbscc.org/optout",
            "https://www.mtbscc.org/bscc-partners"
        ]
    },
    "hie": {
        "name": "Big Sky Care Connect (BSCC)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": null,
            "email": "help@mtbscc.org",
            "website": "https://www.mtbscc.org/",
            "optOutFormUrl": "https://www.mtbscc.org/optout"
        },
        "optOut": {
            "available": true,
            "process": "All patients are included by default. You can opt out online, through your provider or by mail.",
            "steps": [
                "Go to the opt-out page and fill in the online form, or print the paper form",
                "Give the paper form to your provider, or mail it to Big Sky Care Connect, PO Box 7962, Helena, MT 59604"
            ],
            "emergencyAccess": null,
            "exceptions": "Your information is still sent to the exchange, but it cannot be searched or viewed there. It may be used for public health reporting. You can opt back in later."
        }
    },
    "mentalHealth": {
        "note": "Montana does not require your written permission before professionals share mental health records with each other for your care. A state law keeps records of treatment for serious mental illness confidential, but it allows sharing between professionals who are treating or referring you, and for insurance claims.",
        "exchange": null,
        "citation": "Mont. Code Ann. 53-21-166",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://mca.legmt.gov/bills/mca/title_0530/chapter_0210/part_0010/section_0660/0530-0210-0010-0660.html",
            "https://mca.legmt.gov/bills/mca/title_0500/chapter_0160/part_0050/section_0290/0500-0160-0050-0290.html"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "HealthShare Montana",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": null,
            "patient_notification_methods": null,
            "additional_information": "Montana&apos;s Designated Health Information Exchange Organization",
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
            "citation_of_statute_or_regulation": "Mont. Code. Ann. &sect; 53-21-166",
            "citation_of_statute_or_regulation_url": "http://leg.mt.gov/bills/mca/53/21/53-21-166.htm",
            "narrative_description_of_state_law": "Montana authorizes health care providers to disclose a patient&apos;s health care information, without authorization, to any health care provider has previously provided services to the patient. Such disclosures must be limited to the extent the necessary to provide treatment and are prohibited if a patient requests that their provider not make such disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records and information obtained and maintained while providing services to persons with serious mental illness in accordance with Montana&apos;s mental health law (Mont. Code. Ann. &sect; 53-21-166). Health care information. Defined as information related to a patient&apos;s health care that either identifies the patient or can identify the patient (Mont. Code Ann.&sect; 50-16-50 et seq.)."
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
