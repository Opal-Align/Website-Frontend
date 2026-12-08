// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const SECURITY_CONTACT = "admin@opalalign.com";
const LAST_UPDATED = "December 8, 2026";

/* Each section is a heading plus one or more commitment statements.
   Keep these statements in sync with the controls in Secureframe:
   only list what OPAL actually does. */
const SECTIONS = [
  {
    title: "Our Commitment",
    body: [
      "OPAL Align, Inc. (\"OPAL,\" \"we,\" or \"us\") is committed to protecting the confidentiality, integrity, and availability of the information our customers entrust to us. This page describes the security commitments we make to our customers and the safeguards we maintain to meet them.",
    ],
  },
  {
    title: "Compliance",
    body: [
      "We operate an information security program aligned with the AICPA SOC 2 Trust Services Criteria and are currently undergoing an independent SOC 2 audit. We manage our security controls, policies, and evidence through a continuous compliance monitoring platform.",
    ],
  },
  {
    title: "Infrastructure and Hosting",
    list: [
      "Our platform is hosted on Microsoft Azure in the United States.",
      "Production, pre-production, and development environments are logically separated, and changes are promoted through them in a controlled sequence before reaching production.",
      "We rely on Microsoft Azure for the physical and environmental security of the data centers that host our services.",
    ],
  },
  {
    title: "Data Protection",
    list: [
      "Data in transit is encrypted using TLS.",
      "Data at rest is encrypted using the encryption provided by our cloud infrastructure.",
      "We back up critical systems and configurations to support recovery in the event of an incident.",
    ],
  },
  {
    title: "Access Control",
    list: [
      "Access to systems and customer data is granted on a least-privilege, need-to-know basis.",
      "Multi-factor authentication is required for workforce access to our cloud environment.",
      "Access is reviewed periodically and promptly removed when no longer required.",
    ],
  },
  {
    title: "Our People",
    list: [
      "Personnel acknowledge our information security policies and complete security awareness training.",
      "Personnel with access to sensitive information are bound by confidentiality obligations.",
    ],
  },
  {
    title: "Secure Development and Change Management",
    list: [
      "Source code is maintained in version control, and changes are deployed through automated pipelines.",
      "Changes are tested in non-production environments before being released to production.",
    ],
  },
  {
    title: "Monitoring and Vulnerability Management",
    list: [
      "We monitor our systems for security events and identify and remediate vulnerabilities based on risk.",
    ],
  },
  {
    title: "Vendor Management",
    list: [
      "We assess the security practices of third-party vendors that process customer data and review them periodically.",
    ],
  },
  {
    title: "Incident Response",
    list: [
      "We maintain an incident response process to identify, contain, and remediate security incidents.",
      "If a security incident affects customer data, we will notify affected customers in accordance with our contractual commitments and applicable law.",
    ],
  },
];

export default function SecurityCommitments() {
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
            Security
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
                {section.body?.map((p) => (
                  <p key={p} className="text-gray-700 mb-4">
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

            {/* Reporting / Contact */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-8 mb-4">
                Reporting a Security Concern
              </h2>
              <p className="text-gray-700 mb-4">
                If you believe you have found a security vulnerability or have a
                security concern about OPAL, please contact us at{" "}
                <a
                  href={`mailto:${SECURITY_CONTACT}`}
                  className="text-blue-600 hover:underline"
                >
                  {SECURITY_CONTACT}
                </a>
                . Please include enough detail for us to reproduce the issue. We
                review every report and will respond as promptly as possible.
              </p>
              <p className="text-gray-700">
                For information about how we collect and use personal information,
                see our{" "}
                <a href="/privacy-policy" className="text-blue-600 hover:underline">
                  Privacy Policy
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
