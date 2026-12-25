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
window.stateData['sd'] = {
    "name": "South Dakota",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://sdhealthlink.org/healthlink-resources/for-patients/faqs/",
            "https://sdhealthlink.org/wp-content/uploads/2020/02/SDHL-NonParticipationForm.pdf",
            "https://sdhealthlink.org/wp-content/uploads/2026/03/SDHLPolicyAndSystemOperationManual.pdf"
        ]
    },
    "hie": {
        "name": "South Dakota Health Link",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "605-800-1678",
            "email": null,
            "website": "https://sdhealthlink.org/",
            "optOutFormUrl": "https://sdhealthlink.org/wp-content/uploads/2020/02/SDHL-NonParticipationForm.pdf"
        },
        "optOut": {
            "available": true,
            "process": "Your records can be shared through Health Link's Point of Care Exchange unless you opt out. You opt out with a form that a notary or your physician must verify.",
            "steps": [
                "Download the <a href=\"https://sdhealthlink.org/wp-content/uploads/2020/02/SDHL-NonParticipationForm.pdf\" target=\"_blank\" rel=\"noopener\">opt-out form</a>. Use a separate form for each person",
                "Fill in every field and sign in black or blue ink. Have a notary or your physician complete their section",
                "Call 605-800-1678 to confirm the mailing address. The form says 820 N Washington Ave, Madison, SD 57042, but the website lists 917 N. Washington Avenue",
                "Mail the original to SD Health Link, Attn: Opt-Out Processing, at the address they confirm"
            ],
            "emergencyAccess": "Emergency room physicians won't be able to see your records through the Point of Care Exchange.",
            "exceptions": "You can't opt out of the alerts sent to your providers about hospital visits. Taking part in the exchange isn't a condition of care, so providers can't refuse to treat you only because you opted out. You can opt back in later with a separate form."
        }
    },
    "mentalHealth": {
        "note": "In South Dakota, records held by the state psychiatric hospital, inpatient psychiatric units and mental health programs generally can't be shared outside without your permission. Exceptions include court orders, payment, and some follow-up care after you leave. Licensed counselors can share for treatment under the federal privacy rules.",
        "exchange": null,
        "citation": "SDCL 27A-12-25 to 27A-12-32; 36-32-78",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://sdlegislature.gov/Statutes/27A-12",
            "https://sdlegislature.gov/Statutes/36-32",
            "https://sdhealthlink.org/wp-content/uploads/2026/03/SDHLPolicyAndSystemOperationManual.pdf"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "South Dakota Health Link",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": "Information is limited and website is inaccessible.",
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
        "state HIE consent policies": {
            "organization_launch_date": null,
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "South Dakota Health Link, Policy and System Operation Manual 7 (2015) - South Dakota Health Link&apos;s policy states that all patients of a participating health care provider will be automatically enrolled in South Dakota Health Link, with no need for further consent from the patient. The policy states that a patient&apos;s consent will be assumed unless the patient affirmatively opts out of participating in South Dakota Health Link.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies to all patients whose providers participate in SD Health Link.",
            "source_of_consent_policy": "State Policy",
            "source_of_consent_policy_url": "http://www.sdhealthlink.org/files/HealthLinkPolicy.pdf#page=7",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": "South Dakota Health Link is the HIE provided by the South Dakota Department of Health and guided by an active advisory council.",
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
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": "Yes",
            "citation_of_statute_or_regulation": "SDCL &sect; 27A-12-25 et seq.",
            "citation_of_statute_or_regulation_url": "http://www.sdlegislature.gov/Statutes/Codified_Laws/DisplayStatute.aspx?Type=Statute&Statute=27A-12-25",
            "narrative_description_of_state_law": "Authorization by facility representative required for some TPO disclosures. Authorization by Government representative required for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Medical records of persons receiving mental health services in accordance with South Dakota&apos;s mental health law (SDCL &sect; 27A-12-25 et seq.)."
        }
    }
};
