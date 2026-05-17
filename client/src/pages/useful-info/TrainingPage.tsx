import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const trainingModules = [
  "Moving and Handling",
  "Safeguarding Adults",
  "Infection Control",
  "Fire Safety",
  "Basic Life Support & First Aid",
  "Medication Administration",
  "Mental Health Awareness",
  "Dementia Awareness",
  "Health & Safety",
  "Equality & Diversity",
  "Data Protection & Confidentiality",
  "Food Hygiene & Nutrition",
];

export default function TrainingPage() {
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
              Professional Development
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Training & Development
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              How we keep our staff skilled, safe, and up to date.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Our Training Philosophy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Continuous training and professional development are at the heart
              of what makes Hertsmere Valley Care Services exceptional. Our
              induction training programme is designed to meet — and where
              possible exceed — the National Minimum Care Standards published by
              the Department of Health and Social Care.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Induction Training
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Every new staff member undergoes a comprehensive induction
              programme before they are placed with any client. This covers
              essential care skills, company policies, and professional conduct
              standards. Only those who successfully complete induction are
              placed with clients.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Core Training Modules
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {trainingModules.map((module, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-[hsl(210,20%,98%)] border border-gray-100 rounded-xl p-4"
                >
                  <CheckCircle
                    size={15}
                    className="text-[hsl(182,65%,35%)] shrink-0"
                  />
                  <span className="text-sm text-gray-700 font-medium">
                    {module}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="bg-[hsl(215,35%,14%)] text-white rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-4">Ongoing Development</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Training does not end with induction. All staff receive regular
                refresher training, annual competency reviews, and access to
                additional specialist modules relevant to their role.
              </p>
              <p>
                Supervisors conduct regular observations and performance
                appraisals to identify any training gaps and ensure compliance
                with CQC standards.
              </p>
              <p>
                We actively support staff pursuing formal qualifications,
                including NVQ/QCF in Health & Social Care, and encourage
                continued professional development at all levels.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
