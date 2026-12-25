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
window.stateData['hi'] = {
    "name": "Hawaii",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.hawaiihie.org/policies",
            "https://www.hawaiihie.org/wp-content/uploads/2017/06/New-Opt-Out-II_0.pdf"
        ]
    },
    "hie": {
        "name": "Hawaii Health Information Exchange (Health eNet)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "(808) 441-1374",
            "email": null,
            "website": "https://www.hawaiihie.org/",
            "optOutFormUrl": "https://www.hawaiihie.org/wp-content/uploads/2017/06/New-Opt-Out-II_0.pdf"
        },
        "optOut": {
            "available": true,
            "process": "Records are included by default. You opt out with a form that your healthcare provider must complete and send in. The exchange does not accept forms directly from patients.",
            "steps": [
                "Download the form called Request to Stop Individual Participation, or ask your provider for it",
                "Fill in your part and sign it",
                "Give the form to a healthcare provider who treats you. They complete their section and mail it to the exchange",
                "Allow 10 business days after the exchange receives it",
                "Watch for the confirmation letter"
            ],
            "emergencyAccess": "Emergency room doctors cannot see your record through this system if you opt out.",
            "exceptions": "Your information may still be sent to the exchange, but providers cannot view it there. The form lists a fax number, but the exchange says its fax machine is down."
        }
    },
    "mentalHealth": {
        "note": "Hawaii law treats mental health records like other medical records. A 2014 change made state law follow the federal privacy rule, so your providers can share them to treat you without separate written permission. A therapist's own private notes, called psychotherapy notes, get extra privacy.",
        "exchange": "The state exchange can include mental health records, but not psychotherapy notes.",
        "citation": "HRS 334-5",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0334/HRS_0334-0005.htm",
            "https://data.capitol.hawaii.gov/sessions/sessionlaws/Years/SLH2014/SLH2014_Act214.pdf",
            "https://www.hawaiihie.org/wp-content/uploads/2017/06/HEN-007-POLICY-Restricted-and-Sensitive-Information-2016-01-11-BOD-Approved.pdf"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Hawaii Health Information Exchange (HHIE) (2006)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Forms for opting-out and opting back in are available on the website for patients/consumers.",
            "patient_notification_methods": null,
            "additional_information": "2009 Designated by HI as the statewide HIE. The Hawaii Health Information Exchange launched its 2015 General Workforce Security Awareness Training available to physicians and their staff members throughout Hawaii.",
            "websites_and_publicly_available_resources": [
                "https://hawaiihie.org",
                "https://hawaiihie.org/sites/default/files/sites/default/files/New%20Opt%20Out%20II.pdf",
                "https://www.hawaiihie.org/sites/default/files/sites/default/files/PDFs/HIE%20FILES/Request%20to%20Resume%20Individual%20Participation%20(Opt-Back%20In)%20Form.pdf"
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
            "citation_of_statute_or_regulation": "HRS &sect; 334-5/Haw. Admin. Rules (HAR) &sect; 11-175-31",
            "citation_of_statute_or_regulation_url": "http://health.hawaii.gov/opppd/files/2015/06/11-1751.pdf",
            "narrative_description_of_state_law": "Hawaii prohibits the mental health division, a contract program, or providers from disclosing information from the clinical record of a person receiving mental health treatment unless the disclosure falls into one of the exempted disclosure categories. These categories include disclosures that the director or administer deems necessary to carry out the provisions of Hawaii&apos;s mental health law, including the provisions that address mental health treatment. All permissible disclosures must be limited to the information relevant to the purpose for disclosure. Therefore, the minimum necessary standard applies to disclosures for treatment purposes.",
            "definition_or_scope_of_information_material_covered_by_policy": "Certificates, applications, records, and reports that directly or indirectly identify an individual and are generated, maintained, or disclosed by providers, health plans, or health care clearinghouses in accordance with Hawaii&apos;s mental health statute (HRS &sect; 334-4)."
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
            "citation_of_statute_or_regulation": "HRS &sect; 334-5/Haw. Admin. Rules (HAR) &sect; 11-175-31",
            "citation_of_statute_or_regulation_url": "http://health.hawaii.gov/opppd/files/2015/06/11-1751.pdf",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for payment disclosures and some health care operations disclosures. Authorization by facility representative required for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Certificates, applications, records, and reports that directly or indirectly identify an individual and are generated, maintained, or disclosed by providers, health plans, or health care clearinghouses in accordance with Hawaii&apos;s mental health statute (HRS &sect; 334-4)."
        }
    }
};
