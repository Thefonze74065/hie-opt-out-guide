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
window.stateData['il'] = {
    "name": "Illinois",
    "status": "active",
    "verified": {
        "date": "2026-12-24",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://ilga.gov/legislation/ilcs/fulltext?DocName=041000500K3",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K9.6"
        ]
    },
    "hie": {
        "name": "Exchanges used by your provider (no statewide exchange found)",
        "type": "opt-out",
        "isActive": true,
        "contact": {
            "phone": null,
            "email": null,
            "website": null,
            "optOutFormUrl": null
        },
        "optOut": {
            "available": true,
            "process": "State law says patients must be given the opportunity to opt out of having their information sent through a health information exchange. We found no statewide form, so you opt out through your provider or the exchange they use.",
            "steps": [
                "Ask your provider's Privacy Officer which health information exchanges they use",
                "Ask for the opt-out instructions. State law says you should get written notice pointing to a website that explains how",
                "Follow the instructions for each exchange",
                "Repeat this with each provider you see",
                "Ask for written confirmation"
            ],
            "emergencyAccess": null,
            "exceptions": "Some sharing allowed by law, such as public health reporting, continues. You can change your decision later."
        }
    },
    "mentalHealth": {
        "note": "Illinois has its own mental health privacy law. It covers therapists, doctors and others who provide mental health care. They generally need your written permission to share your records. But many providers can share them without it to treat you or coordinate your care, and they can also share them through a health information exchange.",
        "exchange": "State law lets mental health records go through an exchange without your permission, but you must be given a reasonable chance to opt out.",
        "citation": "740 ILCS 110/5, 110/9, 110/9.2, 110/9.5, 110/9.6",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K5",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K2",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K9",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K9.2",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K9.5",
            "https://www.ilga.gov/legislation/ilcs/fulltext?DocName=074001100K9.6"
        ]
    },
    "lastUpdated": "2026-12-24",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Illinois Health Information Exchange (ILHIE) (2014)",
            "type_of_consent_policy": "Opt-Out",
            "details_of_consent_policy": "Patients/consumers can choose to opt-out of the ILHIE Connect, including the sharing of mental health information. Health records will not include HIV/AIDS information, genetic testing information, and/or sexual assault information through ILHIE unless consented. To be included in the HIE, patients do not need to do anything, unless the provider removes them from participation.",
            "patient_notification_methods": "An ILHIE Connect Signage must be displayed by the doctor if he/she is an ILHIE Connect User  ILHIE Connect website contains a Patient Participation Video/PowerPoint",
            "additional_information": "Resources including the Data Sharing Agreement; ILHIE Connect Flyer; ILHIE Connect Demonstration are all included on the website.",
            "websites_and_publicly_available_resources": [
                "http://www.illinois.gov/sites/ilhie/Pages/default.aspx",
                "http://www.illinois.gov/sites/ilhie/Pages/patientconsumer.aspx",
                "https://www.illinois.gov/sites/ilhie/archive/Pages/ILHIEPatientParticipation.aspx"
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
            "type_of_consent_policy": "(2) Opt-Out for all PHI; Opt-In for special PHI",
            "details_of_consent_policy": "Illinois Health Information Exchange Authority, Patient Choice and Meaningful Disclosure 1 (2015). ILHIE&apos;s patient choice policy allows automatic access to PHI maintained by participating healthcare providers unless a patient opts out and prohibits access to his/her PHI through the exchange.  Patients have the option of revoking their decision to opt- out. However, access to &quot;specially protected health information&quot; is not automatic and disclosure of such PHI requires specific consent from the individual. Specially protected health information is defined as: &quot;certain alcohol and substance abuse treatment information; child abuse and neglect reports and records; sexual assault evidence and information; veteran&apos;s homes resident records; and any other health information that requires [individual] consent in order to be disclosed under Federal or State law.&quot;",
            "patient_notification_methods": null,
            "additional_information": "ILHIE&apos;s opt-in policy for specially protected health information can be found here.  The definition of specially protected health information can be found here.",
            "websites_and_publicly_available_resources": [
                "https://www.illinois.gov/sites/ilhie/Documents/%20Info%20Subject%20to%20Special%20Protection%20rev%2011.2014%20-%20final%20effective%201.1.2015.pdf",
                "https://www.illinois.gov/sites/ilhie/Documents/ILHIE%20Connect%20Opt-In%20Form.pdf"
            ],
            "scope_of_consent_policy": "Applies to all patients whose providers participate in ILHIE.",
            "source_of_consent_policy": "State Policy",
            "source_of_consent_policy_url": "https://www.illinois.gov/sites/ilhie/Documents/6%20Patient%20Choice%20%20Meaningful%20Disclosure%20rev%2011.2014%20-%20final%20effective%201.1.2015.pdf",
            "state_involvement_in_creating_consent_policy_if_source_is_not_a_statute_regulation": "Policy adopted by the ILHIE Authority - Instrumentality and an administrative agency of the State of Illinois.",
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
            "citation_of_statute_or_regulation": "740 ILCS 110/9",
            "citation_of_statute_or_regulation_url": "http://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=074001100K9",
            "narrative_description_of_state_law": "Illinois permits therapists, integrated health systems, or members of an interdisciplinary team (&quot;providers&quot;) to disclose mental health information without an individual&apos;s consent in limited circumstances (e.g., to consulting therapists or staff members while providing services to an individual). Providers must notify individuals before making the disclosure and limit disclosure to only the information that is essential to the purpose of disclosure.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records and communications made while providing mental health or developmental disability services (740 ILCS 110/2)."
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
            "requires_authorization_for_one_or_more_tpo_disclosures_that_would_be_permitted_under_hipaa_without_authorization": "No",
            "citation_of_statute_or_regulation": null,
            "citation_of_statute_or_regulation_url": null,
            "narrative_description_of_state_law": "State does not require additional authorization for TPO disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": null
        }
    }
};
