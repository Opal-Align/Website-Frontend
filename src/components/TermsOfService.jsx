// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const CONTACT_EMAIL = "admin@opalalign.com";
const CONTACT_PHONE = "877-996-6725";
const LAST_UPDATED = "December 15, 2026";
const GOVERNING_STATE = "New York";

const linkClass = "text-blue-600 hover:underline";
const Email = () => (
  <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
    {CONTACT_EMAIL}
  </a>
);

/* Each section: a title, then paragraphs (`body`) and/or bullet points (`list`).
   Entries may be plain strings or JSX. */
const SECTIONS = [
  {
    title: "1. Acceptance of These Terms",
    body: [
      <>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use of
        opalalign.com and any related websites, forms, assessments, and
        communications that link to these Terms (collectively, the
        &quot;Site&quot;), operated by OPAL Align, Inc. (&quot;OPAL,&quot;
        &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). By accessing or
        using the Site, you agree to be bound by these Terms and by our{" "}
        <a href="/privacy-policy" className={linkClass}>
          Privacy Policy
        </a>
        . If you do not agree, do not use the Site.
      </>,
      "If you use the Site on behalf of a practice, company, or other organization, you represent that you have authority to accept these Terms on its behalf, and \"you\" includes that organization.",
    ],
  },
  {
    title: "2. Our Services and These Terms",
    body: [
      "OPAL provides a guided operating system that helps healthcare provider practices improve operations and recover revenue. The Site provides information about OPAL and lets you contact us, request a consultation, complete our revenue assessment, and opt in to communications.",
      "Access to the OPAL platform itself is provided only to customers under a separate written agreement (such as a master services agreement, order form, and, where applicable, a business associate agreement). If you are a customer, that agreement governs your use of the platform, and it controls over these Terms if the two conflict.",
    ],
  },
  {
    title: "3. Eligibility",
    body: [
      "The Site is intended for business use by healthcare practice owners, executives, staff, and other professionals. You must be at least 18 years old and able to form a binding contract to use the Site. The Site is not directed to children, and it is intended for use within the United States.",
    ],
  },
  {
    title: "4. Acceptable Use",
    body: ["You agree not to:"],
    list: [
      "Use the Site in violation of any applicable law or regulation, or for any fraudulent or unlawful purpose.",
      "Submit information that is false or misleading, or that you do not have the right to share.",
      "Submit protected health information (PHI) or other patient information through the Site's forms (see Section 6).",
      "Attempt to gain unauthorized access to the Site, our systems, or any data, or probe, scan, or test the vulnerability of any system except as permitted in Section 11.",
      "Interfere with or disrupt the Site, including by introducing malware or sending automated, high-volume, or spam submissions.",
      "Scrape, crawl, copy, or harvest content or data from the Site by automated means without our prior written permission.",
      "Reverse engineer, decompile, or attempt to derive the source code of any part of the Site, except as permitted by law.",
      "Impersonate any person or organization, or misrepresent your affiliation with any person or organization.",
      "Use the Site to build a competing product or service.",
    ],
  },
  {
    title: "5. Information You Submit",
    body: [
      "When you submit information through the Site, such as your name, email address, phone number, organization, or assessment responses, you agree that the information is accurate and that you are authorized to provide it. We use the information you submit to respond to you, provide requested information and consultations, improve our services, and communicate with you as described in our Privacy Policy.",
      "You grant OPAL a non-exclusive, royalty-free license to use, store, and process the information you submit for those purposes. Our collection and use of personal information is described in our Privacy Policy.",
    ],
  },
  {
    title: "6. No Patient Information Through the Site",
    body: [
      "The Site's contact forms, assessments, and SMS opt-in are not designed to receive protected health information as defined under HIPAA, or other patient information. Please do not include patient names, dates of birth, medical record numbers, diagnoses, treatment details, or any other information about patients in anything you submit through the Site. Patient information should be shared with OPAL only through the platform or other channels set out in a written agreement with us.",
    ],
  },
  {
    title: "7. SMS Communications",
    body: [
      "If you opt in to receive text messages from OPAL, you agree to receive recurring SMS messages, which may include appointment reminders and other messages related to OPAL, at the mobile number you provide.",
    ],
    list: [
      "Message frequency may vary.",
      "Message and data rates may apply.",
      "Text HELP for help. Text STOP at any time to opt out.",
      "Consent to receive text messages is not a condition of any purchase.",
      "Mobile carriers are not liable for delayed or undelivered messages.",
    ],
  },
  {
    title: "8. Assessments and Informational Content",
    body: [
      "Content on the Site, including our revenue assessment and its results, is provided for general informational purposes only. Assessment results are based solely on your answers, are estimates, and are not an audit, guarantee, or prediction of the results your practice will achieve.",
      "Nothing on the Site is legal, financial, accounting, tax, billing, coding, or medical advice. You should consult qualified professionals before making decisions based on information from the Site.",
    ],
  },
  {
    title: "9. Intellectual Property",
    body: [
      "The Site and all of its content, including text, graphics, logos, images, videos, software, and the OPAL name and marks, are owned by OPAL or its licensors and are protected by intellectual property laws. Subject to these Terms, we grant you a limited, revocable, non-exclusive, non-transferable license to view and use the Site for your internal business purposes. You may not copy, modify, distribute, sell, or create derivative works from the Site or its content without our prior written permission. All rights not expressly granted are reserved.",
    ],
  },
  {
    title: "10. Feedback",
    body: [
      "If you send us ideas, suggestions, or other feedback, you agree that we may use it without restriction or obligation to you.",
    ],
  },
  {
    title: "11. Security and Vulnerability Reporting",
    body: [
      <>
        We take the security of the Site and our services seriously. Our security
        commitments are described on our{" "}
        <a href="/security" className={linkClass}>
          Security
        </a>{" "}
        page. If you believe you have found a security vulnerability, please
        report it to <Email /> and give us a reasonable opportunity to address it
        before disclosing it to anyone else. Do not access, modify, or delete data
        that does not belong to you, degrade or disrupt our services, or use social
        engineering or denial-of-service techniques while investigating.
      </>,
    ],
  },
  {
    title: "12. Third-Party Links and Services",
    body: [
      "The Site may link to or integrate with websites and services operated by third parties, such as LinkedIn, Instagram, and the providers we use to operate the Site. We do not control and are not responsible for third-party websites or services, and your use of them is governed by their own terms and privacy policies.",
    ],
  },
  {
    title: "13. Disclaimers",
    body: [
      "THE SITE AND ALL CONTENT ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE,\" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE, OR SECURE, OR THAT ANY CONTENT IS ACCURATE, COMPLETE, OR CURRENT.",
    ],
  },
  {
    title: "14. Limitation of Liability",
    body: [
      "TO THE FULLEST EXTENT PERMITTED BY LAW, OPAL AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, DATA, OR GOODWILL, ARISING OUT OF OR RELATING TO THE SITE OR THESE TERMS, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY FOR ALL CLAIMS ARISING OUT OF OR RELATING TO THE SITE OR THESE TERMS WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS (US $100).",
      "Some jurisdictions do not allow certain warranty disclaimers or limitations of liability, so some of the above may not apply to you. This section does not limit liability that cannot be limited under applicable law, and it does not change any limitation of liability in a separate written agreement between you and OPAL.",
    ],
  },
  {
    title: "15. Indemnification",
    body: [
      "You agree to defend, indemnify, and hold harmless OPAL and its officers, directors, employees, and agents from any claims, damages, losses, and expenses (including reasonable attorneys' fees) arising out of your violation of these Terms, your misuse of the Site, or information you submit through the Site.",
    ],
  },
  {
    title: "16. Suspension and Termination",
    body: [
      "We may suspend or end your access to the Site at any time, without notice, if we believe you have violated these Terms or to protect the Site, our users, or OPAL. Sections that by their nature should survive (including Sections 5, 6, 9, 10, and 13 through 19) will survive any termination.",
    ],
  },
  {
    title: "17. Governing Law and Disputes",
    body: [
      `These Terms are governed by the laws of the State of ${GOVERNING_STATE} and applicable U.S. federal law, without regard to conflict-of-law rules. Any dispute arising out of or relating to these Terms or the Site will be brought exclusively in the state or federal courts located in the State of ${GOVERNING_STATE}, and you and OPAL consent to the personal jurisdiction of those courts. Before filing a claim, you agree to contact us first and try to resolve the dispute informally.`,
    ],
  },
  {
    title: "18. Changes to These Terms and the Site",
    body: [
      "We may update these Terms from time to time. When we do, we will post the updated Terms on this page and change the \"Last updated\" date above. Changes take effect when posted, and your continued use of the Site after that means you accept the updated Terms. We may also change, suspend, or discontinue any part of the Site at any time.",
    ],
  },
  {
    title: "19. General",
    body: [
      "These Terms, together with our Privacy Policy and any other policies referenced here, are the entire agreement between you and OPAL regarding the Site. If any provision is found unenforceable, the remaining provisions will remain in effect. Our failure to enforce any provision is not a waiver. You may not assign these Terms without our prior written consent; we may assign them in connection with a merger, acquisition, or sale of assets. Headings are for convenience only.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 md:mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Last updated: {LAST_UPDATED}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="space-y-8 md:space-y-10 text-base md:text-lg leading-relaxed">
            {SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
                  {section.title}
                </h2>
                {section.body?.map((p, i) => (
                  <p key={i} className="text-gray-700 mb-4">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Contact */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
                20. Contact Us
              </h2>
              <p className="text-gray-700">
                Questions about these Terms can be sent to OPAL Align, Inc. at{" "}
                <Email /> or by phone at{" "}
                <a href={`tel:${CONTACT_PHONE.replace(/-/g, "")}`} className={linkClass}>
                  {CONTACT_PHONE}
                </a>
                .
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
