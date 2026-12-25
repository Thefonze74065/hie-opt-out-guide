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
window.stateData['ga'] = {
    "name": "Georgia",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.gahin.org/who-we-serve/patients",
            "https://velatura.org/grachie/",
            "https://velatura.org/wp-content/uploads/2026/07/GRAChIE-Opt-Out-Request-Form.pdf"
        ]
    },
    "hie": {
        "name": "GaHIN and GRAChIE",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "1-866-233-8203",
            "email": null,
            "website": "https://www.gahin.org/",
            "optOutFormUrl": "https://www.gahin.org/who-we-serve/patients"
        },
        "optOut": {
            "available": true,
            "process": "Georgia has a statewide network called GaHIN, and a separate regional exchange called GRAChIE. You can opt out of both, but each has its own process.",
            "steps": [
                "<strong>GaHIN:</strong> contact your physician and say you want to opt out of the GaHIN network",
                "<strong>GRAChIE:</strong> fill in its <a href=\"https://velatura.org/wp-content/uploads/2026/07/GRAChIE-Opt-Out-Request-Form.pdf\" target=\"_blank\" rel=\"noopener\">opt-out form</a> and give it to a participating provider. Or have it notarized and mail it to GRAChIE, Attn: Opt-Out, 1760 Abbey Road, Suite 200, East Lansing, MI 48823",
                "Allow up to 10 business days for GRAChIE",
                "Ask your provider which of the two they use, and for written confirmation"
            ],
            "emergencyAccess": "GaHIN says providers will not have access to your records in an emergency if you opt out.",
            "exceptions": "Opting out of one may not cover the other. You can opt back in to GRAChIE later."
        }
    },
    "mentalHealth": {
        "note": "Georgia has a special law for records from mental health hospitals, community mental health centers and similar facilities. They generally need your written permission to share them. But they can share without it when needed to keep treating you, when you move to another provider, or in an emergency. We could not settle the rule for private therapists' offices.",
        "exchange": "GRAChIE says mental health treatment information isn't shared through it. GaHIN tells providers to get any consent the law requires first.",
        "citation": "O.C.G.A. 37-3-166, 37-3-1",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://web.archive.org/web/20250324012914/https://law.justia.com/codes/georgia/title-37/chapter-3/article-6/part-2/section-37-3-166/",
            "https://www.legis.ga.gov/api/legislation/document/20252026/234785",
            "https://ia801504.us.archive.org/1/items/gov.ga.ocga.2018/release78.2020.12.01/gov.ga.ocga.title.37.html",
            "https://velatura.org/grachie/",
            "https://www.gahin.org/sites/default/files/assets/inline-files/GaHIN%20GeorgiaConnX%20Network%20Operating%20Policies_2021_0.pdf"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Georgia Health Information Network (GaHIN) (2015)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Providers are required to notify patients of their participation at the time of registration or at their appointment. Patients have the right to opt-out at any time and can do so by filling out a form with their provider. If a patient opts-out, no healthcare provider can share their health records with other providers through the GaHIN network. Patients can also opt back in at any time.",
            "patient_notification_methods": null,
            "additional_information": "The Georgia Health Information Network (GaHIN) serves with the Georgia Department of Community Health (DCH) and the Georgia Health Information Technology Regional Extension Center (GA-HITEC) in a public-private collaborative to establish Georgia&apos;s statewide health information exchange, to connect Service Area HIEs, large integrated health systems, payers, wellness partners and other health care stakeholders. Approved by CMS in September of 2015 to be the designated entity for the State of Georgia Health Information Exchange.",
            "websites_and_publicly_available_resources": [
                "http://www.gahin.org/patient-participate.html",
                "http://www.gahin.org/patient-privacy-security.html",
                "http://healthitinteroperability.com/news/gahin-named-georgia-entity-for-health-information-exchange"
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
            "citation_of_statute_or_regulation": "Ga. Code. Ann., &sect; 37-3-1661/Ga Comp. R. & Regs. 290-4-6-.05",
            "citation_of_statute_or_regulation_url": "https://www.lexisnexis.com/hottopics/gacode",
            "narrative_description_of_state_law": "Georgia permits facilities to disclose a patient&apos;s record when and as necessary for treatment as determined by the chief medical officer of a facility (Ga Comp. R. &amp; Regs. 290-4-6-.05).",
            "definition_or_scope_of_information_material_covered_by_policy": "Clinical records. Georgia defines clinical records as written records maintained by facilities and other entities that provide treatment in accordance with Georgia&apos;s mental health law that include information about an individual&apos;s hospitalization and treatment (e.g., medical records, charts, admission data, etc.) (Ga. Code Ann., &sect; 37-3-1)."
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
            "citation_of_statute_or_regulation": "Ga. Code. Ann., &sect; 37-3-1661  GaComp. R. & Regs. 290-4-6-.05",
            "citation_of_statute_or_regulation_url": "http://wwwlexisnexis.com/hottopics/gacode/;http://rules.sos.state.ga.us/GAC/290-4-6-.05",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for payment disclosures and some health care operations disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Clinical records. Georgia defines clinical records as written records maintained by facilities and other entities that provide treatment in accordance with Georgia&apos;s mental health law that include information about an individual&apos;s hospitalization and treatment (e.g., medical records, charts, admission data, etc.) (Ga. Code Ann., &sect; 37-3-1)."
        }
    }
};
