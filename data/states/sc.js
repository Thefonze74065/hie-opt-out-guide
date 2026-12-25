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
window.stateData['sc'] = {
    "name": "South Carolina",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://sceha.org/",
            "https://sceha.org/original/patients.php",
            "https://www.carolinaehealthnetwork.com/",
            "https://www.scdhhs.gov/sites/dhhs/files/pdf/links/Medicaid%20Handbook%203.24.26%20Final.pdf"
        ]
    },
    "hie": {
        "name": "South Carolina eHealth Alliance (SCeHA)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": null,
            "email": null,
            "website": "https://sceha.org/",
            "optOutFormUrl": "https://connect.sceha.org/OptoutForm"
        },
        "optOut": {
            "available": true,
            "process": "SCeHA is the statewide exchange. It replaced SCHIEx. Some providers use a separate network called Carolina eHealth Network, which has its own opt-out.",
            "steps": [
                "Ask each provider which health information exchange they use",
                "<strong>SCeHA:</strong> use its <a href=\"https://connect.sceha.org/OptoutForm\" target=\"_blank\" rel=\"noopener\">online opt-out form</a>",
                "<strong>Carolina eHealth Network:</strong> use the <a href=\"https://www.konza.org/patient-form/\" target=\"_blank\" rel=\"noopener\">online form from KONZA Health</a>, which runs it, or call 800-435-2104"
            ],
            "emergencyAccess": null,
            "exceptions": "If you opted out of SCHIEx in the past, opt out again with SCeHA, because we couldn't confirm that old choices carried over. South Carolina's 2026 Medicaid handbook still uses the name SCHIEx, and tells members to call 888-549-0820 about it."
        }
    },
    "mentalHealth": {
        "note": "South Carolina has extra privacy rules for mental health records. Records from the state mental health system generally need your permission to be shared, but there is a broad exception when sharing helps your welfare. Licensed therapists can share what is needed for your care without written permission.",
        "exchange": null,
        "citation": "S.C. Code 44-22-100 and 19-11-95",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.scstatehouse.gov/code/t44c022.php",
            "https://www.scstatehouse.gov/code/t19c011.php"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "South Carolina Health Information Exchange (SCHIEx) (2008)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Participation is voluntary. Physicians are to provide patients the option to opt-out of the exchange.",
            "patient_notification_methods": null,
            "additional_information": "Forms are available to complete if patients wish to file a complaint.",
            "websites_and_publicly_available_resources": [
                "http://schiex.org",
                "http://schiex.org/privacy.php"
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
            "citation_of_statute_or_regulation": "S.C. Ann. Code &sect; 44-22-100",
            "citation_of_statute_or_regulation_url": "http://www.scstatehouse.gov/code/t44c022.php",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records, applications, certificates, and reports that directly or indirectly identify a patient receiving mental health or substance abuse treatment and are generated in accordance with South Carolina&apos;s mental health law (S.C. Ann. Code &sect; 44-22-100)."
        }
    }
};
