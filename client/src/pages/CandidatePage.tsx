import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const roles = [
  {
    title: "Registered General / Mental Nurses (RGN / RMN)",
    href: "/candidates/qualified-nurse",
    category: "Nursing",
    type: "Temporary / Permanent",
    highlights: [
      "Pre-booked work and shifts",
      "Weekly payment",
      "24/7 on-call support",
      "Referral bonus",
    ],
  },
  {
    title: "Healthcare Assistant",
    href: "/candidates/healthcare-asst",
    category: "Healthcare Assistant",
    type: "Full-time / Part-time",
    highlights: [
      "Flexible shift patterns",
      "Training provided",
      "Hospitals and care homes",
      "Career development",
    ],
  },
  {
    title: "Care Worker – Flexible Hours",
    href: "/candidates/care-worker",
    category: "Care",
    type: "Temporary / Permanent",
    highlights: [
      "Flexible work patterns",
      "Paid holidays",
      "Supportive team",
      "Community-based work",
    ],
  },
];

export default function CandidatesPage() {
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
              Join Our Team
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Careers at Hertsmere Valley
            </h1>
            <p className="text-gray-400 max-w-xl text-lg">
              Join a team of caring professionals dedicated to making a
              difference in people's lives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Why Work With Us?
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              <p>
                At Hertsmere Valley Care Services, we believe that great care
                starts with great people. We invest heavily in our staff —
                offering competitive pay, ongoing training, flexible shifts, and
                a supportive team environment.
              </p>
              <p>
                As a directly employed member of our team, you will have access
                to a supervisor, line manager, and mentor to support your
                professional development. We offer 24/7 staff support through
                our dedicated helpline.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Competitive rates of pay",
                "PAYE and umbrella payroll options",
                "Flexible shift patterns",
                "Paid holiday entitlement",
                "Pension contributions",
                "Referral bonus scheme",
                "Ongoing training and development",
                "24/7 staff support helpline",
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle
                    size={16}
                    className="text-[hsl(182,65%,35%)] shrink-0"
                  />
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Current Openings */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Opportunities
            </p>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)]">
              Current Openings
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="mb-4">
                  <span className="text-xs font-semibold text-[hsl(182,65%,35%)] bg-[hsl(182,65%,35%)]/10 px-2.5 py-1 rounded-full">
                    {role.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[hsl(215,35%,14%)] mb-1">
                  {role.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">{role.type}</p>
                <div className="space-y-1.5 mb-6 flex-1">
                  {role.highlights.map((h, j) => (
                    <div
                      key={j}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle
                        size={13}
                        className="text-[hsl(182,65%,35%)] shrink-0"
                      />
                      {h}
                    </div>
                  ))}
                </div>
                <Link
                  href={role.href}
                  className="flex items-center justify-center gap-2 bg-[hsl(215,35%,14%)] hover:bg-[hsl(215,35%,18%)] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
                  data-testid={`link-role-${i}`}
                >
                  View Role <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
