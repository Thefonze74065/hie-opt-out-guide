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
window.stateData['ak'] = {
    "name": "Alaska",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://healtheconnectak.org/resources/patient-opt-out/",
            "https://healtheconnectak.org/download/patient-opt-out/?wpdmdl=81"
        ]
    },
    "hie": {
        "name": "healthEconnect Alaska",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "1-866-948-0882",
            "email": "support@ak-ehealth.org",
            "website": "https://healtheconnectak.org/",
            "optOutFormUrl": "https://healtheconnectak.org/resources/patient-opt-out/"
        },
        "optOut": {
            "available": true,
            "process": "You can opt out online, by phone or by mail. You only need to do it once, not with each provider.",
            "steps": [
                "Go to the opt-out page and fill in the online form, or call 1-866-948-0882 and ask to opt out",
                "To opt out by mail instead, print the form and send it to 3201 C Street, Suite 302, Anchorage, AK 99503-3963"
            ],
            "emergencyAccess": "Your information will not be available through the exchange, even in an emergency.",
            "exceptions": "Public health reporting continues. Licensed providers can still see the state prescription drug monitoring program. Providers keep anything they already received. You can opt back in later by phone."
        }
    },
    "mentalHealth": {
        "note": "Alaska has extra rules for psychologists, counselors, social workers and family therapists. They generally need your written permission to share what you tell them. Psychologists and social workers may still talk about your case with certain other health professionals, and safety threats are another exception. Records from state-law psychiatric evaluation or commitment can go to providers treating you.",
        "exchange": "The state exchange says you can choose to opt in to sharing behavioral health data. Opting out cancels any earlier consent.",
        "citation": "AS 47.30.845; 08.86.200; 08.95.900; 08.29.200; 08.63.200",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=08.86.200&secEnd=08.86.200",
            "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=08.95.900&secEnd=08.95.900",
            "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=08.29.200&secEnd=08.29.200",
            "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=08.63.200&secEnd=08.63.200",
            "https://www.akleg.gov/basis/statutes.asp?media=print&secStart=47.30.845&secEnd=47.30.850",
            "https://healtheconnectak.org/resources/provider-faqs/",
            "https://healtheconnectak.org/resources/patient-opt-out/"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Alaska eHealth Network (AeHN)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients/consumers have the option to completely or partially opt-out. If a patient partially opts-out, their health information can be accessed in an emergency situation. If patient completely opts-out, their information cannot be accessed at any time. At either opt-out level, it is legally required that the HIE contribute to public health reporting. Limited information available for both patients and providers. Consent and disclosure forms are available for patients to access with education on HIE.",
            "patient_notification_methods": null,
            "additional_information": "Selected by the state of Alaska as the state&apos;s official HIE management entity.",
            "websites_and_publicly_available_resources": [
                "http://www.ak-ehealth.org",
                "http://www.ak-ehealth.org/wp-content/uploads/2.100-Consumer-Opt-Out-Election-Policy.pdf",
                "http://www.himss.org/news/alaska-selects-alaska-ehealth-network-aehn-its-hie-network"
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
            "details_of_consent_policy": "Alaska Stat. &sect; 18.23.310 - The statute requires that the Department of Health establish procedures to allow those individuals with health records in the HIE system to opt out of it.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies to the HIE established by the Alaska Department of Health and Social Services.",
            "source_of_consent_policy": "Statute",
            "source_of_consent_policy_url": "http://www.legis.state.ak.us/basis/statutes.asp#18.23.310",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": null,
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
            "citation_of_statute_or_regulation": "AS &sect; 47.30.845",
            "citation_of_statute_or_regulation_url": "http://www.legis.state.ak.us/basis/statutes.asp#47.30.845",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for health care operations disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records and information obtained while screening, evaluating, examining, or treating a person in accordance with Alaska&apos;s procedures for voluntary or involuntary commitment (AS &sect; 47.30.845)."
        }
    }
};
