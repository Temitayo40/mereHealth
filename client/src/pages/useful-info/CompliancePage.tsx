import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function CompliancePage() {
  return (
    <main className="pt-28">
      <section className="bg-[hsl(215,35%,14%)] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Standards
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">Compliance</h1>
            <p className="text-gray-400 text-lg max-w-xl">
              Our regulatory and compliance framework.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-10">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Our Compliance Framework
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Hertsmere Valley Care Services operates within a robust compliance
              framework that ensures all activities adhere to current
              legislation, regulatory requirements, and professional standards.
              We are fully registered with and regulated by the Care Quality
              Commission (CQC).
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Key Compliance Areas
            </h2>
            <div className="space-y-3">
              {[
                "Care Quality Commission (CQC) registration and inspection compliance",
                "Health and Safety at Work Act 1974",
                "Data Protection Act 2018 and UK GDPR",
                "Equality Act 2010 — promoting fair and equal treatment",
                "Working Time Regulations 1998",
                "Employment Rights Act — fair employment practices",
                "Disclosure and Barring Service (DBS) checks for all staff",
                "CQC Fundamental Standards compliance",
                "National Minimum Care Standards alignment",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-[hsl(182,65%,35%)] shrink-0 mt-0.5"
                  />
                  <p className="text-gray-700">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="bg-[hsl(210,20%,98%)] border border-gray-100 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Our Commitment
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We are committed to maintaining the highest standards of
              compliance and regularly review our policies and procedures to
              ensure they remain current and effective. All staff are trained on
              our compliance requirements as part of their induction and through
              ongoing professional development.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
