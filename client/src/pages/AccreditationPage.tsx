import { motion } from "framer-motion";
import { Shield, CheckCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const cqcQuestions = [
  {
    q: "Are they safe?",
    a: "You are protected from abuse and avoidable harm.",
  },
  {
    q: "Are they effective?",
    a: "Your care, treatment, and support achieve good outcomes, help you maintain quality of life, and are based on the best available evidence.",
  },
  {
    q: "Are they caring?",
    a: "Staff involve and treat you with compassion, kindness, dignity, and respect.",
  },
  {
    q: "Are they responsive to people's needs?",
    a: "Services are organised so that they meet your individual needs.",
  },
  {
    q: "Are they well-led?",
    a: "Leadership, management, and governance ensure high-quality care, encourage learning and innovation, and promote an open and fair culture.",
  },
];

export default function AccreditationPage() {
  return (
    <main className="pt-28">
      {/* Header */}
      <section className="bg-[hsl(215,35%,14%)] py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Regulation
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Accreditation & Regulation
            </h1>
            <p className="text-gray-400 max-w-xl text-lg">
              How Hertsmere Valley Care Services is regulated, inspected, and
              rated.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CQC Regulation */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <div className="flex items-start gap-4 mb-8">
              <div className="bg-[hsl(182,65%,35%)]/10 rounded-xl p-3 shrink-0">
                <Shield size={28} className="text-[hsl(182,65%,35%)]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-2">
                  How Is Hertsmere Valley Regulated?
                </h2>
              </div>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                All our services are fully regulated, inspected, and rated.
                Hertsmere Valley Care Services is regulated by the Care Quality
                Commission (CQC), the independent regulator of health and social
                care in England.
              </p>
              <p>
                We comply fully with the registration, inspection, and auditing
                processes of the Department of Health and Social Care and the
                Care Quality Commission.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What is CQC */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              What Is the Care Quality Commission?
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                The Care Quality Commission (CQC) is an independent regulator of
                health and social care in England. Its role is to ensure that
                people have access to care services that are safe, caring,
                effective, responsive, and well-led.
              </p>
              <p>
                The CQC monitors, inspects, and rates care services to ensure
                they meet fundamental standards of quality and safety. Where
                standards are not met, the CQC has the authority to take action
                to protect people who use services.
              </p>
              <p>
                Inspection findings and performance ratings are published,
                providing transparency and accountability for service providers.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CQC Rating */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              How Is Hertsmere Valley Rated?
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Our services are assessed through regular inspections conducted
                by the Care Quality Commission. These inspections evaluate how
                well we meet essential standards of care, safety, leadership,
                and service delivery.
              </p>
              <p>
                The outcome of each inspection is a published rating that
                reflects our commitment to maintaining high-quality care and
                continuous improvement.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CQC Key Questions */}
      <section className="py-20 bg-[hsl(215,35%,14%)] text-white">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div className="mb-12" {...fadeUp}>
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              The Framework
            </p>
            <h2 className="text-3xl font-bold">
              Key Questions Asked by the CQC
            </h2>
          </motion.div>
          <div className="space-y-4">
            {cqcQuestions.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 flex gap-4"
              >
                <CheckCircle
                  size={20}
                  className="text-[hsl(182,65%,55%)] shrink-0 mt-0.5"
                />
                <div>
                  <h3 className="font-semibold mb-1">{item.q}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
