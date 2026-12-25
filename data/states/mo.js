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
window.stateData['mo'] = {
    "name": "Missouri",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://velatura.org/patientconsent/",
            "https://velatura.org/wp-content/uploads/2026/07/Velatura-HIE-Co-Opt-Out-Form-Updated-2026.pdf",
            "https://velatura.org/wp-content/uploads/2026/07/Velatura-HIE-Co-Consent-FAQ.pdf",
            "https://www.konza.org/patient-resources/"
        ]
    },
    "hie": {
        "name": "Velatura, SHINE of Missouri and other exchanges",
        "type": "varies",
        "isActive": true,
        "contact": {
            "phone": "1-844-933-5062",
            "email": null,
            "website": "https://velatura.org/patientconsent/",
            "optOutFormUrl": null
        },
        "optOut": {
            "available": true,
            "process": "Missouri has more than one exchange, and each has its own opt-out. Velatura shares your records unless you opt out.",
            "steps": [
                "Ask each provider which health information exchanges they use",
                "<strong>Velatura:</strong> fill in its <a href=\"https://velatura.org/patientconsent/\" target=\"_blank\" rel=\"noopener\">opt-out form</a> and take it to a participating provider, who checks your identity and submits it. Allow up to 10 business days",
                "<strong>SHINE of Missouri:</strong> use the <a href=\"https://www.konza.org/patient-form/\" target=\"_blank\" rel=\"noopener\">online form from KONZA Health</a>, which runs it, or call 1-800-435-2104",
                "If your provider uses another exchange, ask how to opt out of that one"
            ],
            "emergencyAccess": "Velatura says emergency physicians will have less information available if you opt out.",
            "exceptions": "Opting out of one exchange may not cover the others. Your information may still be shared in other ways, such as fax or mail."
        }
    },
    "mentalHealth": {
        "note": "In Missouri, state-run, funded or licensed mental health programs can share your records with your other health care providers without your permission, as federal privacy law allows. Licensed social workers and marriage and family therapists generally need your written consent, but can consult with professional colleagues on your behalf.",
        "exchange": null,
        "citation": "Mo. Rev. Stat. §§ 630.140, 337.636, 337.736",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://revisor.mo.gov/main/OneSection.aspx?section=630.140",
            "https://revisor.mo.gov/main/OneSection.aspx?section=337.636",
            "https://revisor.mo.gov/main/OneSection.aspx?section=337.736"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Missouri Health Connection (2009)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients can opt out by completing and notarizing a form, and then sending it to MHC. Patients can opt-in at any time.",
            "patient_notification_methods": null,
            "additional_information": "Non-profit organization that serves as Missouri&apos;s statewide health information network.",
            "websites_and_publicly_available_resources": [
                "http://www.missourihealthconnection.org/downloads/MHC%20FACT%20PATIENT%20SHEET%2001282015.pdf",
                "http://www.missourihealthconnection.org/opt-out",
                "http://www.missourihealthconnection.org/about-us"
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
            "citation_of_statute_or_regulation": "Mo. Rev. Stat. &sect; 630.140",
            "citation_of_statute_or_regulation_url": "http://www.moga.mo.gov/mostatutes/stathtml/63000001401.HTML",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some health care operations disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records and information obtained or maintained by residential facilities, department of mental health programs, or mental health facilities or programs that civilly detain persons (V.A.M.S. 630.140)."
        }
    }
};
