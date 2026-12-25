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
window.stateData['ut'] = {
    "name": "Utah",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://support.uhin.org/s/article/Patient-Participation-Form",
            "https://uhin.org/resources/for-patients/"
        ]
    },
    "hie": {
        "name": "Clinical Health Information Exchange (CHIE), run by UHIN",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": "877-693-3071",
            "email": null,
            "website": "https://uhin.org/resources/for-patients/",
            "optOutFormUrl": "https://support.uhin.org/s/article/Patient-Participation-Form"
        },
        "optOut": {
            "available": true,
            "process": "Your records can be shared through the CHIE unless you opt out. You opt out with a form that must be notarized.",
            "steps": [
                "Go to <a href=\"https://support.uhin.org/s/article/Patient-Participation-Form\" target=\"_blank\" rel=\"noopener\">UHIN's form page</a> and download the Patient Participation Form from the Files section",
                "Choose Not-Participate, and sign the form in front of a notary",
                "Tick the box for an email confirmation if you want one",
                "Mail it to the CHIE office, 1226 E 6600 S, Suite 200, Salt Lake City, UT 84121"
            ],
            "emergencyAccess": "Your records will not be available through the CHIE, even in an emergency.",
            "exceptions": "Your information isn't deleted, only made inaccessible. UHIN may call to verify your identity, and may not process the form if they can't reach you. You can change your choice at any time with a new form."
        }
    },
    "mentalHealth": {
        "note": "Utah therapists and psychologists generally need your written permission to share what you tell them. But they can share without it when another state or federal law allows it, which can include sharing for your care. Records from the state hospital or a court-ordered commitment have a stricter rule.",
        "exchange": null,
        "citation": "Utah Code §§ 58-60-114, 58-61-602, 26B-5-312",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://le.utah.gov/xcode/Title58/Chapter60/58-60-S114.html",
            "https://le.utah.gov/xcode/Title58/Chapter61/58-61-S602.html",
            "https://le.utah.gov/xcode/Title26B/Chapter5/26B-5-S312.html",
            "https://uhin.org/resources/for-patients/"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Utah Health Information Network (UHIN) Clinical Health Information Exchange (cHIE)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients can choose to opt-out of participation in the cHIE. If patients do not participate, the cHIE will not have their current or past medical information. If they have opted out and later decide to have their information included again, they will need to complete a new participation form, and the medical information in the cHIE will only contain health information created after the date of participation.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": [
                "https://uhin.org/",
                "http://www.deseretnews.com/article/705374661/Utah-rolls-out-first-statewide-health-information-exchange-seeking-patient-consent.html?pg=all"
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
            "type_of_consent_policy": "Opt-Out for Medicaid, CHIP and State public office health benefits enrollees",
            "details_of_consent_policy": "H.B. 46, 2012 Gen. Sess. (Utah 2012) - Utah passed a law that automatically enrolls Medicaid, CHIP, and public employees in the HIE unless they opt out. The bill amends a number of sections of Utah&apos;s code to include this automatic enrollment provision.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Gives all recipients of Medicaid, CHIP, and state public employee benefits automatically enrolled in the state HIE the right to opt out.",
            "source_of_consent_policy": "Bill amending a number of statutes in Utah Code",
            "source_of_consent_policy_url": "http://le.utah.gov/~2012/bills/hbillenr/hb0046.pdf",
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
            "citation_of_statute_or_regulation": "U.C.A &sect; 62A-15- 643/U.C.A. &sect; 62A- 15-707/U.A.C. R432-101",
            "citation_of_statute_or_regulation_url": "https://le.utah.gov/xcode/Title62A/Chapter15/62A-15-S643.html?v=C62A-15-S643_1800010118000101;https://le.utah.gov/xcode/Title62A/Chapter15/62A-15-S707.html?v=C62A-15-S707_1800010118000101;http://utrules.elaws.us/uac/r432-101-22",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records, reports, applications, and legal documents that directly or indirectly identify a current or form patient and are made in accordance with Utah&apos;s mental health laws (U.C.A &sect; 62A-15-643/U.C.A. &sect; 62A-15-707/U.A.C. R432-101)."
        }
    }
};
