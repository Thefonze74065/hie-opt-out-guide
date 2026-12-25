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
window.stateData['nc'] = {
    "name": "North Carolina",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://hiea.nc.gov/patients/your-choices",
            "https://hiea.nc.gov/opt-out-form-english/download?attachment"
        ]
    },
    "hie": {
        "name": "NC HealthConnex (run by the NC Health Information Exchange Authority)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "919-754-6912",
            "email": "hiea@nc.gov",
            "website": "https://hiea.nc.gov/patients",
            "optOutFormUrl": "https://hiea.nc.gov/patients/your-choices"
        },
        "optOut": {
            "available": true,
            "process": "Providers can look up your records through NC HealthConnex unless you opt out. You opt out by mailing a form.",
            "steps": [
                "Download the opt-out form in English or Spanish, or ask your provider for one",
                "Fill in every required field and sign it. Incomplete forms are not processed",
                "Mail it to NC HIEA, Attn: Opt-Out Processing, 4101 Mail Service Center, Raleigh, NC 27699-4101. Put your return address on the envelope",
                "Allow at least 10 business days for it to arrive. Faster shipping does not help"
            ],
            "emergencyAccess": null,
            "exceptions": "Opting out blocks providers from looking up your information. It does not stop providers from sending it in. If your name or address changes, send a new form. You can opt back in later."
        }
    },
    "mentalHealth": {
        "note": "North Carolina law covers mental health facilities, meaning providers whose main work is mental health, disability or substance use care. They can share your records with each other to coordinate care without your permission. Before sharing with other health care providers for care, they generally must tell you, and you can object in writing. Emergencies are an exception.",
        "exchange": "NC HealthConnex says most behavioral health information can be shared through it, but not psychotherapy notes.",
        "citation": "N.C.G.S. 122C-52, 122C-53, 122C-55",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_122C/GS_122C-3.html",
            "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_122C/Article_3.html",
            "https://hiea.nc.gov/behavioral-health-fact-sheet-0/download?attachment"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "North Carolina HIE Network (2016)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients have the right to opt-out of the NC HIE any time. Patients who have opted out have the right to opt back in any time. A downloadable form is available for patients to complete and mail to the NCHIA. The opt-out form is available in English and in Spanish.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://hiea.nc.gov/patients"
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
            "details_of_consent_policy": "N.C. Gen. Stat. &sect; 90-414.10 - North Carolina law gives each patient the right to opt out of having their PHI shared through the NC HIE and to revoke his/her decision to opt out.  However, PHI must be disclosed in order to provide emergency medical services even when a patient has opted out , as long as certain criteria are met.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Gives all individuals with PHI in the NC HIE the right to opt out.",
            "source_of_consent_policy": "Statute",
            "source_of_consent_policy_url": "http://www.ncga.state.nc.us/enactedlegislation/statutes/pdf/bysection/chapter_90/gs_90-414.10.pdf",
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
            "citation_of_statute_or_regulation": "N.C. Gen. Stat. &sect; 122C-51 et seq.",
            "citation_of_statute_or_regulation_url": "http://www.ncleg.net/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_122C.html",
            "narrative_description_of_state_law": "Authorizes physicians, facilities, or other person responsible for treating, evaluating, managing, or supervising person committed to a state facility for outpatient services to disclose confidential information to the extent necessary to perform their duties.",
            "definition_or_scope_of_information_material_covered_by_policy": "Confidential information. North Carolina defines confidential information as information about an individual that is obtained or generated by a facility in the course of performing a function of the facility. This definition does not include non-identifiable information regarding treatment that is used for training, treatment, and monitoring purposes or statistical information from reports (N.C. Gen. Stat. &sect; 122C-3)."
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
            "citation_of_statute_or_regulation": "N.C. Gen. Stat. &sect; 122C-51 et seq.",
            "citation_of_statute_or_regulation_url": "http://www.ncleg.net/EnactedLegislation/Statutes/HTML/ByChapter/Chapter_122C.html",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Confidential information. North Carolina defines confidential information as information about an individual that is obtained or generated by a facility in the course of performing a function of the facility. This definition does not include non- identifiable information regarding treatment that is used for training, treatment, and monitoring purposes or statistical information from reports (N.C. Gen. Stat. &sect; 122C-3)."
        }
    }
};
