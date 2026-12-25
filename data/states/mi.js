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
window.stateData['mi'] = {
    "name": "Michigan",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://mihin.org/forpatients/",
            "https://mihin.org/wp-content/uploads/2026/10/MiHIN-Participation-Change-Request-Form-Opt-Out-v6-10-13-26.pdf"
        ]
    },
    "hie": {
        "name": "Michigan Health Information Network (MiHIN)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "844-454-2443",
            "email": null,
            "website": "https://mihin.org/forpatients/",
            "optOutFormUrl": "https://mihin.org/wp-content/uploads/2026/10/MiHIN-Participation-Change-Request-Form-Opt-Out-v6-10-13-26.pdf"
        },
        "optOut": {
            "available": true,
            "process": "Your records can be shared through MiHIN unless you opt out. You opt out with a form that must be notarized.",
            "steps": [
                "Download the <a href=\"https://mihin.org/wp-content/uploads/2026/10/MiHIN-Participation-Change-Request-Form-Opt-Out-v6-10-13-26.pdf\" target=\"_blank\" rel=\"noopener\">opt-out form</a> and fill in every field",
                "Sign it in front of a notary, in black or blue ink",
                "Mail the original to Michigan Health Information Network Shared Services, Attn: Participation Change Request, 120 N. Washington Square, Suite 376, Lansing, MI 48933",
                "Ask each of your providers to stop sharing your records too. MiHIN says this is more complete, because only they can stop sending the data"
            ],
            "emergencyAccess": null,
            "exceptions": "The form only covers MiHIN's Longitudinal Health Record, and records can still be shared there if the law requires it."
        }
    },
    "mentalHealth": {
        "note": "Michigan lets community mental health agencies, licensed mental health facilities and their contractors share your records without your consent for treatment, care coordination or payment, following federal privacy law. Most other sharing needs consent or a specific legal reason. Separate, stricter wording covers what you tell psychologists, counselors and social workers.",
        "exchange": null,
        "citation": "MCL 330.1748; MCL 333.18117, 333.18237, 333.18513",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-330-1748",
            "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-333-18117",
            "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-333-18237",
            "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-333-18513",
            "https://www.michigan.gov/mdhhs/-/media/Project/Websites/mdhhs/Folder3/Folder77/Folder2/Folder177/Folder1/Folder277/FAQ_Document_for_Providers_-_Final.pdf"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Michigan Health Information Network (MiHIN)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Michigan established and implemented an &apos;Informed Opt-out&apos; policy as the method of consumer control for protected health information in an HIE.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://mihin.org/exchanges/",
                "http://mihin.org/about-mihin/faqs/",
                "http://mihin.org/exchanges/other-state-exchanges/",
                "http://www.michigan.gov/documents/mdhhs/HIT_Commission_2015_Annual_Report_Final_Version_513877_7.pdf"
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
            "citation_of_statute_or_regulation": "M.C.L.A. &sect; 330.1748",
            "citation_of_statute_or_regulation_url": "http://www.legislature.mi.gov/(S(kb1t1tggl3kyt30iolbnnecg))/mileg.aspx?page=GetObject&objectname=mcl-330-1748",
            "narrative_description_of_state_law": "Michigan permits the disclosure of information from a state program recipient&apos;s mental health record without authorization when disclosure is necessary to comply with another provision of law. [This could be read to include disclosure for treatment purposes]. When disclosing a recipient&apos;s mental health record without authorization, the disclosing party may only disclose the recipient&apos;s identity if it is germane to the purpose of the disclosure and, if practicable, limit disclosure to only the information germane to the purpose of disclosure.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records maintained by the Department of Health and Human Services, community mental health services, facilities, and contract providers regarding the provision of mental services to individual recipients (M.C.L.A. 330.1700)."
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
            "citation_of_statute_or_regulation": "M.C.L.A. &sect; 330.1748",
            "citation_of_statute_or_regulation_url": "http://www.legislature.mi.gov/(S(kb1t1tggl3kyt30iolbnnecg)/mileg.aspx?page=GetObject&objectname=mcl-330-1748",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some health care operations disclosures and some payment disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records maintained by the Department of Health and Human Services, community mental health services, facilities, and contract providers regarding the provision of mental services to individual recipients (M.C.L.A. 330.1700)."
        }
    }
};
