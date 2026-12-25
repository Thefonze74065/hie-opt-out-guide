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
window.stateData['or'] = {
    "name": "Oregon",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://reliancehie.org/patients/",
            "https://reliancehie.org/assets/forms/Reliance-Opt-Out-Request-Form-and-Cover.pdf",
            "https://www.rogueriverfpc.com/media/3o1pwso4/rrfpc-new-patient-packet.pdf"
        ]
    },
    "hie": {
        "name": "Reliance eHealth Collaborative",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "1-855-290-5443",
            "email": "info@reliancehie.org",
            "website": "https://reliancehie.org/patients/",
            "optOutFormUrl": "https://reliancehie.org/assets/forms/Reliance-Opt-Out-Request-Form-and-Cover.pdf"
        },
        "optOut": {
            "available": true,
            "process": "Participating providers can see your records through Reliance unless you opt out. You opt out with a signed form, and your identity must be verified.",
            "steps": [
                "Download the opt-out form. A Spanish version is on Reliance's patient page",
                "Fill it in and initial each statement",
                "Verify your identity: have the form signed by a notary, or by a licensed healthcare provider or their designee, or show government photo ID at Reliance's office",
                "Send the original with ink signatures to Reliance, 122 E Main Street, Suite 201, Medford, OR 97501"
            ],
            "emergencyAccess": "Emergency department providers can still see your records in a medical emergency.",
            "exceptions": "Reliance may not cover every provider in Oregon. Ask yours which exchanges they use."
        }
    },
    "mentalHealth": {
        "note": "In Oregon, providers can share mental health records with each other for treatment without your permission. A stricter privacy law covers public and state-licensed mental health programs, but it also allows sharing for treatment and in emergencies. In those programs, separate psychotherapy notes generally need your written permission.",
        "exchange": null,
        "citation": "ORS 179.505 and 192.558",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.oregonlegislature.gov/bills_laws/ors/ors192.html",
            "https://www.oregonlegislature.gov/bills_laws/ors/ors179.html"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Care Accord (Oregon&apos;s State Information Exchange)",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": "Patient consent must be obtained before transmitting information in all situations as is required by state/federal law.",
            "patient_notification_methods": null,
            "additional_information": "No further information can be found on the website regarding the consent model or policy for Care Accord Oregon",
            "websites_and_publicly_available_resources": [
                "https://www.careaccord.org/hie-in-oregon/overview.shtml"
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
            "additional_information": "Oregon state government seems to be working on developing a consent policy, according to the materials  here.",
            "websites_and_publicly_available_resources": [
                "http://www.oregon.gov/oha/OHPR/HITOC/Pages/Meeting_Materials.aspx"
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
