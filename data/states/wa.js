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
window.stateData['wa'] = {
    "name": "Washington",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "http://www.onehealthport.com/hie-overview",
            "https://www.hca.wa.gov/assets/program/hca-clinical-data-repository-faq.pdf",
            "https://www.seattlechildrens.org/clinics/health-info-management/hie/"
        ]
    },
    "hie": {
        "name": "OneHealthPort",
        "type": "no-statewide-opt-out",
        "isActive": true,
        "contact": {
            "phone": null,
            "email": null,
            "website": "http://www.onehealthport.com/hie-overview",
            "optOutFormUrl": null
        },
        "optOut": {
            "available": false,
            "process": "We found no current, published statewide opt-out in Washington. Some providers have their own. For example, Seattle Children's has an opt-out form for its own exchange.",
            "steps": [
                "Ask your provider's Privacy Officer which health information exchanges they use",
                "Ask whether they have an opt-out form, and which exchanges it covers",
                "Repeat this with each provider you see",
                "Ask for written confirmation"
            ],
            "emergencyAccess": null,
            "exceptions": "If you have Apple Health (Medicaid), your records may also be in the state's Clinical Data Repository. We found no published way to opt out of it."
        }
    },
    "mentalHealth": {
        "note": "Washington has its own privacy law for mental health records. It still lets them be shared without your permission with providers who are caring for you, and with people coordinating that care. A therapist's separate private session notes need your permission.",
        "exchange": null,
        "citation": "RCW 70.02.230(1), (2)(v); RCW 70.02.050; RCW 70.02.240 (minors)",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://app.leg.wa.gov/RCW/default.aspx?cite=70.02.230"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Washington State Health Information Exchange (OneHealthPo rt) (2012)",
            "type_of_consent_policy": "No Information Available",
            "details_of_consent_policy": "Secondary research required",
            "patient_notification_methods": null,
            "additional_information": "OneHealthPort HIE is designated by the State of Washington as the statewide health information exchange. Consortium of founders include: The Everett Clinic, First Choice Health Network, Group Health Cooperative, Premera Blue Cross, Regence BlueShield, The Sisters of Providence and Swedish Hospital OneHealthPort is also responsible for attracting public and private sector stakeholders to invest and participate in the HIE. Oversight and governance is handled by a public- private sector organization. OneHealthPort is a secure portal that opens the door to valuable business and clinical solutions with a single way to sign on to local healthcare sites and online services for healthcare professionals. Created by a coalition of health plans, physicians, and hospitals that joined together to build a community where information could be shared securely and simply.",
            "websites_and_publicly_available_resources": [
                "http://www.onehealthport.com/hie",
                "http://www.onehealthport.com/participants"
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
            "citation_of_statute_or_regulation": "West&apos;s RCWA 70.02.230",
            "citation_of_statute_or_regulation_url": "http://app.leg.wa.gov/rcw/default.aspx?Cite=70.02.230",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Information and records created or obtained while providing mental health services, including fact of admission (West&apos;s RCWA 70.02.030)."
        }
    }
};
