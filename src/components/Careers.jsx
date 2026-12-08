// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const LINKEDIN_URL = "https://www.linkedin.com/company/opal-gos/jobs/";

export default function Careers() {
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
            Careers
          </h1>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="space-y-8 md:space-y-10 text-base md:text-lg leading-relaxed">
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Current Openings
              </h2>
              <p className="text-gray-700 mb-4">
                We don&apos;t have any open positions at the moment. Thank you for
                your interest in joining OPAL.
              </p>
              <p className="text-gray-700">
                When new roles open up, we&apos;ll share them on LinkedIn. Follow
                us to stay in touch and be the first to hear about future
                opportunities.
              </p>
            </section>

            <section>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-white text-base font-medium hover:bg-gray-700 transition-colors"
              >
                Follow OPAL on LinkedIn
              </a>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
