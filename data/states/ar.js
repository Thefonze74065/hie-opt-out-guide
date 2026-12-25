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
window.stateData['ar'] = {
    "name": "Arkansas",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://sharearkansas.com/resources/faqs/",
            "https://www.law.cornell.edu/regulations/arkansas/220-00-13-Ark-Code-R-SS-001"
        ]
    },
    "hie": {
        "name": "SHARE (State Health Alliance for Records Exchange)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "501-410-1999",
            "email": null,
            "website": "https://sharearkansas.com/",
            "optOutFormUrl": "https://sharearkansas.com/resources/faqs/"
        },
        "optOut": {
            "available": true,
            "process": "You opt out through your doctor's office. They update your record to show that you don't want it shared with other providers.",
            "steps": [
                "Tell your doctor's office that you want to opt out of SHARE",
                "Ask them to confirm that your record has been updated",
                "Ask which other exchanges they use, and how to opt out of those"
            ],
            "emergencyAccess": "State rules say your information may still be made available through SHARE in an emergency or disaster.",
            "exceptions": "Opting out only affects sharing through SHARE. Providers can still share records in other ways, such as fax or mail. You can change your mind later."
        }
    },
    "mentalHealth": {
        "note": "We couldn't settle the rules for mental health records in this state. Ask your mental health provider whether they need your permission before sharing.",
        "exchange": null,
        "settled": false
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Arkansas State Health Alliance for Records Exchange (SHARE) (2011)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients have the opportunity to opt-out, if they wish, at their first appointment after the facility activates SHARE, and periodically thereafter. Patients do not need to do anything, no boxes to check, or papers to sign.",
            "patient_notification_methods": "Participating providers must provide patients with the opportunity to opt-out. A form is to be completed and returned to the healthcare provider. Patients can also opt-out their minor children using the same process.",
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://www.sharearkansas.com/resources/faq",
                "http://www.ohit.arkansas.gov/share"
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
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Arkansas Office of Health Information Technology, OHIT Privacy Policies 10 (2013) - Arkansas OHIT policy gives all individuals the right to opt out of the SHARE system (the Arkansas state-run HIE). The policy states that the decision to opt out only affects the availability of PHI through SHARE, and that participating providers&apos; policies on sharing govern all other kinds of uses/disclosures. An individual also has the right to revoke his/her decision to opt out of SHARE. The policy allows participating entities to choose how to allow the patient to exercise his/her choice. If an individual&apos;s information is available through the SHARE system, the policy allows participating providers to assume that the individual has not opted out.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies to all individuals participating in SHARE. Participating entities (healthcare providers) are required to find a way to give individuals the right to opt out.",
            "source_of_consent_policy": "State Policy",
            "source_of_consent_policy_url": "http://www.ohit.arkansas.gov/Websites/ohit/images/OHIT-Privacy-Policies-November-2013.pdf#page=10",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": "Policy was created by the Arkansas Office of Health Information Technology (OHIT), which developed and maintains the state-run HIE, SHARE.",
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
