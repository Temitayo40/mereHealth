import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function QualityAssurancePage() {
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
            <h1 className="text-5xl font-bold text-white mb-4">
              Quality Assurance
            </h1>
            <p className="text-gray-400 max-w-2xl text-lg">
              Our commitment to excellence, safety, and continuous improvement
              in every aspect of care delivery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quality Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <motion.img
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              src="https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=600&auto=format&fit=crop"
              alt="Quality assurance in care"
              className="rounded-3xl shadow-lg w-full object-cover"
            />
          </div>
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp}
              className="space-y-6 text-gray-600 leading-relaxed"
            >
              <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)]">
                Our Commitment to Quality
              </h2>
              <p>
                At Hertsmere Valley Care Services, quality assurance is the
                cornerstone of our service to you, our client. We continually
                review and monitor our comprehensive internal quality assurance
                systems to ensure consistent, safe, and high-quality care.
              </p>
              <p>
                Our care workers are employed for their professional attributes,
                reliability, dedication, honesty, and sensitivity. Each
                candidate undergoes a comprehensive interview process designed
                to screen for these essential qualities.
              </p>
              <p>
                References are thoroughly checked by phone and confirmed in
                writing. All care workers receive full induction training and
                detailed instruction covering every aspect of care delivery and
                related procedures.
              </p>
              <p>
                Our staff are continuously monitored and supervised, with
                regular refresher courses and ongoing training to maintain
                excellence. Equal Opportunities are practiced in all aspects of
                our business, ensuring fairness, inclusivity, and respect.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Staff */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Our Staff
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Exceptional teamwork is paramount to us and is a core competency
                of Hertsmere Valley Care Services. Our robust recruitment and
                selection policy promotes a standard of excellence and embraces
                the fundamental principles of good care practice.
              </p>
              <p>
                These standards are consistently witnessed and evaluated through
                our daily practice, professional conduct, and staff
                competencies. This ensures that all workers remain compliant
                with the requirements of the Department of Health and Social
                Care and the Care Quality Commission (CQC).
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {[
                "Comprehensive DBS checks",
                "Verified references (phone & written)",
                "Full induction training",
                "Mandatory refresher courses",
                "Regular performance supervision",
                "Equal Opportunities policy",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle
                    size={16}
                    className="text-[hsl(182,65%,35%)] shrink-0"
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Training */}
      <section className="py-20 bg-[hsl(215,35%,14%)] text-white">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Professional Development
            </p>
            <h2 className="text-3xl font-bold mb-6">Training & Development</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Continuous training and professional development form the
                foundation of our service excellence. Our induction training
                programme for domiciliary care services is designed to meet —
                and where possible exceed — the National Minimum Care Standards.
              </p>
              <p>
                These standards are published by the Department of Health and
                Social Care and monitored by the Care Quality Commission (CQC),
                with an outcome-focused and people-oriented approach.
              </p>
              <p>
                Ongoing training, appraisals, supervision, and support are
                provided as required, ensuring our staff remain confident,
                competent, and aligned with best practices in care delivery.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
