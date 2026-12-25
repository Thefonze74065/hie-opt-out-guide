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
window.stateData['ny'] = {
    "name": "New York",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://healthix.org/for-patients/consent-choices/",
            "https://bronxrhio.org/for-patients/",
            "https://rochesterrhio.org/ForPatients",
            "https://www.healtheconnections.org/rrhio-patient-consent-notice/",
            "https://hixny.org/for-patients/",
            "https://wnyhealthelink.com/for-patients/patient-consent/",
            "https://www.healtheconnections.org/wp-content/uploads/2026/02/SCR_FAQ.pdf"
        ]
    },
    "hie": {
        "name": "SHIN-NY (a network of regional exchanges)",
        "type": "opt-in",
        "isActive": true,
        "contact": {
            "phone": null,
            "email": null,
            "website": "https://nyehealth.org/",
            "optOutFormUrl": null
        },
        "optOut": {
            "available": true,
            "process": "Providers generally need your consent to look up your records. But if you never answer, providers treating you in an emergency can still look. To block that, you have to deny consent. There is no single statewide form, so you do this by region.",
            "steps": [
                "<strong>With one provider:</strong> choose I DENY CONSENT on the form they give you",
                "<strong>New York City and Long Island (Healthix):</strong> call 1-877-695-4749 or send the <a href=\"https://www.healthix.org/wp-content/uploads/2023/02/DenyAll-Form-5.2023.pdf\" target=\"_blank\" rel=\"noopener\">Deny All form</a> to deny everyone at once",
                "<strong>Bronx RHIO:</strong> call 1-718-708-6630",
                "<strong>HealtheConnections, including the former Rochester RHIO:</strong> call 1-315-671-2241, extension 5, or email support@healtheconnections.org, and ask for the Community-Wide Deny form",
                "<strong>Hixny:</strong> call 1-518-640-0021",
                "<strong>HEALTHeLINK (Western New York):</strong> call 1-716-206-0993, extension 103, or email consent-staff@wnyhealthelink.com",
                "If you don't know which exchange your provider uses, ask them"
            ],
            "emergencyAccess": "At Healthix, Bronx RHIO and Hixny, denying consent blocks access even in an emergency. Ask the others.",
            "exceptions": "Denying consent in one region may not cover the others, so check each one where you've had care."
        }
    },
    "mentalHealth": {
        "note": "In New York, mental health programs licensed, run or funded through the state generally need your consent to share your records outside the mental health system. They can share without it with other programs in that system, with health plans and care coordinators that manage your care, and to prevent serious harm. Private therapists follow separate professional rules.",
        "exchange": "Healthix says that if you give a provider access, they see everything, including mental health information.",
        "citation": "N.Y. Mental Hygiene Law 33.13",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://web.archive.org/web/20260517213854/https://www.nysenate.gov/legislation/laws/MHY/33.13",
            "https://newyork.public.law/laws/n.y._mental_hygiene_law_section_33.13",
            "https://www.law.cornell.edu/regulations/new-york/8-NYCRR-29.1",
            "https://healthix.org/for-patients/consent-choices/"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "New York eHealth Collaborative (NYeC) (2006)",
            "type_of_consent_policy": "Opt-In",
            "details_of_consent_policy": "NY refers to this as an &apos;affirmative consent model&apos;. Consent is considered all or nothing - all data contributed to the exchange can be made available. State level policies are broad and allow for variation by region / HIO. Two approaches for obtaining/gaining consent - provider organizations can obtain consent at the point of service. Also, the RHIO can obtain consent through a RHIO multi-provider consent form, which can be accessed either at the point of service or online via the RHIO website. Patients have the ability to revoke their participation in the exchange at any time. In this case, existing data in the exchange will remain, but will be requested from further circulation unless required by law.",
            "patient_notification_methods": "Patient Consent Policies and Procedures are defined within the NY Policies and Procedures document available online.",
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "http://www.nyehealth.org/"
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
            "type_of_consent_policy": "Opt-In",
            "details_of_consent_policy": "N.Y. Comp. Codes R. &amp; Regs. tit.10, &sect; 300.5(a) (2016) - New York requires that qualified entities only allow access to patient information by participating healthcare providers with a written authorization from the patient or someone qualified to consent on behalf of the patient if the patient lacks capacity.  The written authorization must specify who is authorized to access the information. The regulation states that qualified entities may allow access to patient information without written authorization when: (1)Prior consent has already been obtained for the disclosure and no provision of law requires any additional written authorization; (2)Disclosure is required or authorized by law; or (3) The patient is in need of emergency medical care as long as the health care provider documents the situation and states that attempting to secure consent would result in delay of treatment resulting in increased medical risk to the patient.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies only to qualified entities certified by the state of New York to participate in the Statewide Health Information Network for New York (SHIN- NY).",
            "source_of_consent_policy": "Regulation",
            "source_of_consent_policy_url": "http://w3.health.state.ny.us/dbspace/NYCRR10.nsf/11fb5c7998a73bcc852565a1004e9f87/0e7e8eade1f0fbdb85257f7000615371?OpenDocument",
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
            "citation_of_statute_or_regulation": "McKinney&apos;s Mental Hygiene Law &sect; 33.13",
            "citation_of_statute_or_regulation_url": "http://public.leginfo.state.ny.us/lawssrch.cgi?NVLWO:",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures. Authorization by Government representative for payment disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Clinical records. New York defines clinical records as including information regarding a patient or client&apos;s care, treatment, admission, or legal status (McKinney&apos;s Mental Hygiene Law &sect; 33.13)."
        }
    }
};
