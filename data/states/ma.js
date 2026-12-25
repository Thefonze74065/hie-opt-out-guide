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
window.stateData['ma'] = {
    "name": "Massachusetts",
    "status": "active",
    "verified": {
        "date": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.masshiway.net/Regulations/Regulations",
            "https://www.masshiway.net/Regulations/Regulations_FAQs",
            "https://www.masshiway.net/index.php/About/Information_For_Patients",
            "https://www.mass.gov/doc/health-information-exchange-effective-january-1-2027/download"
        ]
    },
    "hie": {
        "name": "Mass HIway",
        "type": "no-statewide-opt-out",
        "isActive": true,
        "contact": {
            "phone": "1-855-624-4929",
            "email": "masshiway@state.ma.us",
            "website": "https://www.masshiway.net/index.php/About/Information_For_Patients",
            "optOutFormUrl": null
        },
        "optOut": {
            "available": false,
            "process": "Massachusetts has no statewide opt-out in use. Providers can send records through Mass HIway as privacy laws allow. Some may offer their own opt-out, but they don't have to.",
            "steps": [
                "Ask your provider how they use Mass HIway, and which other exchanges they use",
                "Ask whether they have their own opt-out",
                "Repeat this with each provider you see",
                "Ask for written confirmation"
            ],
            "emergencyAccess": null,
            "exceptions": "State rules set up a central opt-out only for services that Mass HIway runs itself, and Mass HIway says there are none right now. If that changes, providers who use those services must give you written notice explaining how to opt out. Some sensitive information, such as HIV and genetic test results, needs your special permission before providers can request and receive it."
        }
    },
    "mentalHealth": {
        "note": "In Massachusetts, state-run and state-licensed psychiatric hospitals and units can share your records without your permission for treatment and payment, as federal privacy law allows. Licensed psychologists and social workers generally need your written consent. Psychologists can still consult other professionals, and social workers can share with colleagues involved in your care if you're told first and don't object.",
        "exchange": null,
        "citation": "104 CMR 27.16(9); M.G.L. c. 112, §§ 129A, 135A; 251 CMR 1.11; 258 CMR 22.03-22.04",
        "checked": "2026-12-25",
        "method": "AI-researched, approved by a person",
        "sources": [
            "https://www.law.cornell.edu/regulations/massachusetts/104-CMR-27-16",
            "https://www.law.cornell.edu/regulations/massachusetts/104-CMR-27-17",
            "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXVI/Chapter112/Section129A",
            "https://www.law.cornell.edu/regulations/massachusetts/251-CMR-1-11",
            "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXVI/Chapter112/Section135A",
            "https://www.law.cornell.edu/regulations/massachusetts/258-CMR-22-04"
        ]
    },
    "lastUpdated": "2026-12-25",
    "rawPolicies": {
        "state sponsored HIE organization consent policies": {
            "organization_launch_date": "Massachusetts Health Information HIway (Mass HIway) (2012)",
            "type_of_consent_policy": "Opt-In",
            "details_of_consent_policy": "Patient must opt-in before HIE participant can use the Mass HIway. Consent requirements apply only to Mass HIway and do not apply for mandatory reporting, including public health. Consent forms and language can be determined by participants of the HIE (providers) in accordance with local processes and patient needs. A Consent Policy Statement (available online) provides information to providers. Participants are required to allow patients to change their consent preferences and the participants are responsible for updating consent preferences with the Mass HIway. Participants are also required to provide an accounting of disclosures to patients as required under HIPAA. Patient is given option to participate when they visit a clinical entity for care - here they may opt-in all clinical data from each entity. Patient chooses which entity&apos;s records to make available to the network - and pre-defined data are then sent to the central server. A signed patient consent form is required for a patient&apos;s clinical data to be uploaded from their physician&apos;s office EHR to the exchange community&apos;s database.",
            "patient_notification_methods": "A Consent Policy Statement is available online for HIE participant review - participant is responsible for obtaining patient permission to share information over the HIE. Patient permission is requested for direct messaging functionality as well as consent for query and retrieve.  Participants are accountable for educating their patients about consent. Education is also available including YouTube videos, slideshare and PDF.",
            "additional_information": "No specific consent forms or language is prescribed by Mass HIway and HIE participants have flexibility in designing the consent processes in accordance with their local processes and patient needs. Templates are available to assist the HIE Participants (providers) with the development of their policies, processes, and materials. First state to receive approval for federal funding from CMS through the Medicaid agency to create a statewide HIE (Mass HIway).",
            "websites_and_publicly_available_resources": [
                "http://www.mass.gov/eohhs/gov/commissions-and-initiatives/masshiway/",
                "http://www.masshiway.net/HPP/Resources/ConsentforMassHIway/index.htm",
                "http://www.masshiway.net/HPP/PatientsandFamilies/AboutYourConsent/index.htm",
                "http://www.masshiway.net/HPP/cs/groups/hpp/documents/document/c3rh/dgvt/~edisp/consent_policy_statement.pdf",
                "http://www.masshiway.net/HPP/cs/groups/hpp/documents/document/zxzj/mdaw/~edisp/orion-mao-devc000439.pdf"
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
            "details_of_consent_policy": "Mass. Gen. Laws ch. 118I &sect;&sect; 11, 13 - Massachusetts law requires that any plan that has received funds from the eHealth Institute Fund or the Massachusetts Health Information Exchange Fund is required to establish a mechanism allowing patients to opt-in to the HIE and to subsequently opt- out at any time.",
            "patient_notification_methods": null,
            "additional_information": null,
            "websites_and_publicly_available_resources": null,
            "scope_of_consent_policy": "Applies to any plan that receives funding from the Massachusetts eHealth Institute or the MA HIE Fund.",
            "source_of_consent_policy": "Statute",
            "source_of_consent_policy_url": "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXVII/Chapter118I/Section11",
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
            "citation_of_statute_or_regulation": "104 CMR 27.17/ M.G.L.A. 123 &sect; 36",
            "citation_of_statute_or_regulation_url": "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXVII/Chapter123/Section36",
            "narrative_description_of_state_law": "Authorization required by individual or personal representative for some health care operations disclosures.",
            "definition_or_scope_of_information_material_covered_by_policy": "Records maintained by the Department of Mental Health regarding the admission and treatment of persons admitted to facilities supervised by the Department (M.G.L.A. 123 &sect;&sect; 36, 36B Ch. 123); &quot;Individual records&quot; maintained by mental health facilities (104 CMR 27.17)."
        }
    }
};
