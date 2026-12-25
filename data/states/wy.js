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
window.stateData['wy'] = {
    "name": "Wyoming",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://wyfi.solutions/patients/",
            "https://health.wyo.gov/healthcarefin/wyoming_frontier_information_wyfi/opt-out-opt-in/"
        ]
    },
    "hie": {
        "name": "Wyoming Frontier Information (WYFI)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "(307) 777-7594",
            "email": "wdh-wyfi-hie@wyo.gov",
            "website": "https://health.wyo.gov/healthcarefin/wyoming_frontier_information_wyfi/",
            "optOutFormUrl": "https://wyfi.solutions/patients/"
        },
        "optOut": {
            "available": true,
            "process": "Your information can be shared through WYFI unless you opt out. You can opt out online or with a paper form.",
            "steps": [
                "Go to WYFI's patient page and fill in the online form, or download the paper form",
                "Send the paper form to Wyoming Department of Health, Office of Healthcare Financing, 122 W. 25th Street, 4th Floor, Cheyenne, WY 82002, or email it to wdh-wyfi-hie@wyo.gov",
                "Allow 2 to 5 business days after they receive it"
            ],
            "emergencyAccess": "None of your information will be shared through WYFI, including in an emergency.",
            "exceptions": "Ambulance trip reports are still sent to the hospital receiving you, as required by law. You can opt back in later."
        }
    },
    "mentalHealth": {
        "note": "In Wyoming, state-funded mental health programs, licensed counselors, clinical social workers and psychologists generally need your permission to share what you tell them or your treatment records. State-funded programs can share without it in a medical emergency, or when you move to another state-funded program. We found no similar rule for other doctors.",
        "exchange": "A 2022 state document says you can't choose which kinds of information the exchange shares. You take part fully or opt out.",
        "citation": "Wyo. Stat. §§ 9-2-125, 33-38-109, 33-27-123",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://wyoleg.gov/statutes/compress/title09.pdf",
            "https://wyoleg.gov/statutes/compress/title33.pdf",
            "https://health.wyo.gov/wp-content/uploads/2023/05/2021.08.09_WDH-Privacy-Impact-Assessment-for-WYFI-8.17.2022.pdf"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Wyoming e- Health Partnership (2011)",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": null,
            "patient_notification_methods": null,
            "additional_information": "Non-profit entity designated by the Governor of Wyoming to carry out the strategic and operational plans of the Wyoming HIE. Could not get to the website via Google search or via the link provided by the Wyoming Department of Enterprise Technology Services site listed below:",
            "websites_and_publicly_available_resources": [
                "http://ets.wyo.gov/office-of-enterprise-architecture/health-it-enterprise-architecture"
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
            "citation_of_statute_or_regulation": "W.S.1977 &sect; 9-2-125",
            "citation_of_statute_or_regulation_url": "http://legisweb.state.wy.us/statutes/compress/title09.docx",
            "narrative_description_of_state_law": "Wyoming permits a treatment facility to disclose an individual&apos;s mental health treatment records in connection with the individual&apos;s transfer to another facility. The transferring facility must limit disclosure to only the records necessary to enable the receiving facility to provide mental health services and any records required by law.",
            "definition_or_scope_of_information_material_covered_by_policy": "Registration and treatment records regarding patients receiving mental health treatment at a treatment facility that is under contract with the Department of Health (W.S.1977 &sect; 9-2-125)."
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
            "citation_of_statute_or_regulation": "W.S.1977 &sect; 9-2-125",
            "citation_of_statute_or_regulation_url": "http://legisweb.state.wy.us/statutes/compress/title09.docx",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Registration and treatment records regarding patients receiving mental health treatment at a treatment facility that is under contract with the department (W.S.1977 &sect; 9-2-125)."
        }
    }
};
