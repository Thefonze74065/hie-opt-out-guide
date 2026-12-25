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
window.stateData['ia'] = {
    "name": "Iowa",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.convergehlthiowa.org/",
            "https://hhs.iowa.gov/media/18170/download?inline=",
            "https://www.legis.iowa.gov/docs/code/2026/135D.html"
        ]
    },
    "hie": {
        "name": "Converge Health Iowa",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "515-852-0785",
            "email": "info@ConvergeHLTHiowa.org",
            "website": "https://www.convergehlthiowa.org/",
            "optOutFormUrl": "https://www.convergehlthiowa.org/"
        },
        "optOut": {
            "available": true,
            "process": "Converge Health Iowa took over Iowa's exchange from CyncHealth Iowa in 2026. State law lets you decline to have your records shared through the network's record search.",
            "steps": [
                "Go to Converge Health Iowa's website and open the Opt-Out Form",
                "Enter your name and verify your email address",
                "Watch for an email from notifications@zohosign.com and use it to finish the form"
            ],
            "emergencyAccess": null,
            "exceptions": "If you opted out with CyncHealth Iowa, ask Converge whether your choice carried over, or opt out again. Some hospitals may still give out the old form. Providers can still send your information to each other by secure message. You can opt back in later."
        }
    },
    "mentalHealth": {
        "note": "Iowa has its own mental health privacy law. It covers mental health professionals and the clinics and hospitals where they work. They generally need your written permission to share this information. But they can share it without permission with others who provide your mental health care, to coordinate your care, or in a medical emergency.",
        "exchange": null,
        "citation": "Iowa Code 228.2, 228.3, 228.5(4); 135D.2",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.legis.iowa.gov/docs/code/2026/228.pdf",
            "https://www.legis.iowa.gov/docs/code/2026/135D.html"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Iowa Health Information Network (IHIN)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Health information will be available to providers without having to take action. Patients can opt-out of having their information available and if this option is elected, providers will not be able to search the IHIN for health records - even in the case of an emergency. Patients can opt back-in with an opt-in form.",
            "patient_notification_methods": null,
            "additional_information": "Iowa e-Health will first connect Iowa providers and then will continue to be made to other states and Regional Health Information Networks (RHINs). Connected to networks in Missouri, Illinois and Kansas. Connections are being developed for Minnesota, South Dakota, and Wisconsin. Will eventually interconnect into the Nationwide Health Information Network (NHIN).",
            "websites_and_publicly_available_resources": [
                "http://www.iowaehealth.org/provider/",
                "http://www.iowaehealth.org/provider/privacy-security/opt-out/",
                "http://www.iowaehealth.org/provider/what-is-ihin/"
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
            "details_of_consent_policy": "Iowa Code &sect; 135.156E (2016) - Iowa law gives patients the ability to opt out of the exchange of PHI through IHIN&apos;s record locator service.  This opt-out decision is global and none of the patient&apos;s PHI will be accessible through the record locator service unless otherwise authorized by the law.  A patient who has opted out has the ability to opt back into IHIN.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "The Iowa Department of Health is responsible for making sure that all patients participating in IHIN have the opportunity to opt out, and these requirements are not intended for other regional, population-specific or local health information networks.",
            "source_of_consent_policy": "Statute",
            "source_of_consent_policy_url": "http://www.legis.iowa.gov/docs/code/135.156E.pdf",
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
            "applies_minimum_necessary_standard_to_treatment_disclosures": "Yes",
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": null,
            "citation_of_statute_or_regulation": "I.C.A. &sect; 228.5",
            "citation_of_statute_or_regulation_url": "https://www.legis.iowa.gov/docs/code/2016/228.5.pdf",
            "narrative_description_of_state_law": "Iowa allows the disclosure of an individual&apos;s mental health information to other providers so long as the disclosure is limited to the &quot;extent necessary&quot; to provide the individual with professional or administrative services.",
            "definition_or_scope_of_information_material_covered_by_policy": "Mental health information. Iowa defines mental health information as identifiable information in written, oral, or recorded form that pertains to an individual&apos;s receipt of mental health services (I.C.A. &sect; 228.1)."
        }
    }
};
