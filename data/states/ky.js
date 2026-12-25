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
window.stateData['ky'] = {
    "name": "Kentucky",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://khie.ky.gov/consent-management/Pages/Opt-Out.aspx"
        ]
    },
    "hie": {
        "name": "Kentucky Health Information Exchange (KHIE)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "866-554-7255",
            "email": "KHIESupport@ky.gov",
            "website": "https://khie.ky.gov/",
            "optOutFormUrl": "https://khie.ky.gov/consent-management/Pages/Opt-Out.aspx"
        },
        "optOut": {
            "available": true,
            "process": "Your records can be shared through KHIE unless you opt out. You can opt out online, by phone or by mail.",
            "steps": [
                "Use the <a href=\"https://khieoptout.crisphealth.org/OptoutForm\" target=\"_blank\" rel=\"noopener\">online opt-out form</a>, or call 866-554-7255",
                "To opt out by mail instead, get the form from KHIE's opt-out page and send it to KHIE, c/o CRISP Shared Services, PO Box 1152, Columbia, MD 21044. The Maryland address is correct",
                "You only need to do this once"
            ],
            "emergencyAccess": null,
            "exceptions": "You can opt back in at any time by emailing KHIE."
        }
    },
    "mentalHealth": {
        "note": "Kentucky law generally treats mental health records like other medical records. Your providers can share them to treat you without asking for separate permission. A state law protects records held by the state health cabinet, but it also allows sharing for treatment.",
        "exchange": "The state exchange says mental health records can be shared through it without your consent. It doesn't accept psychotherapy notes.",
        "citation": "KRS 210.235",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=42998",
            "https://khie.ky.gov/Services/Pages/Behavioral-Health-Integrating-Mental-and-Physical-Health.aspx"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Kentucky Health Information Exchange (KHIE)",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": "No information could be found on the KHIE website regarding the consent model in place for patients/consumers.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://khie.ky.gov/Pages/index.aspx"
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
            "type_of_consent_policy": "No further consent",
            "details_of_consent_policy": "Governor&apos;s Office of Electronic Health Information, First Update: Kentucky Strategic and Operational Plan for Health Information Exchange 24 (2014) - GOEHI states that because health care providers are allowed to share PHI without patient consent for the purpose of treatment under HIPAA, no further consent is required for exchange of PHI through KHIE. GOEHI further states that it requires no prior consent is required for disclosures for the purposes of payment and health care operations.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies to all participants in KHIE.",
            "source_of_consent_policy": "State HIE Plan",
            "source_of_consent_policy_url": "http://khie.ky.gov/inc/Documents/SOP%20Plan%20Update%20Draft%20June%2014%20FINAL%20Edition.pdf#page=26",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": "KY Strategic and Operational Plan for KHIE by the Governor&apos;s Office of Electronic Health Information (GOEHI). KHIE is administered by the Division of Kentucky Electronic Health Information in the Cabinet for Health and Family Services.",
            "statewide_applicability_y_n": "N",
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
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": "No",
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": "State does not require additional authorization for TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": null
        }
    }
};
