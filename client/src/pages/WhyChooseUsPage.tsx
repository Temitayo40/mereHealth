import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  CheckCircle,
  Phone,
  Shield,
  Users,
  Smartphone,
  Clock,
} from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function WhyChooseUsPage() {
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
              Trust & Quality
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Why Choose Hertsmere Valley?
            </h1>
            <p className="text-gray-400 max-w-xl text-lg">
              Call today, care tomorrow. Reliable, professional care 24 hours a
              day, 7 days a week.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              A Trusted Nursing & Care Agency
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                We are well equipped to meet the needs of care providers and
                individuals at very short notice. Our service is built on
                reliability, responsiveness, and an unwavering commitment to
                quality care.
              </p>
              <p>
                Hertsmere Valley Care Services has grown on the strength of our
                local reputation. We understand that the quality of care depends
                on the quality of the people delivering it — and that is where
                we focus most.
              </p>
              <p>
                Training and staff development are at the heart of our
                organisation. Exceptional teamwork is a core competency for us,
                ensuring consistent, safe, and compassionate care.
              </p>
              <p className="font-medium text-[hsl(215,35%,14%)]">
                Call us today for an informal chat — we're always happy to help.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1681995466835-df504dba5269?w=600&auto=format&fit=crop"
              alt="Professional caregiver"
              className="rounded-3xl shadow-lg w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Directly Employed */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-[hsl(182,65%,35%)]/10 rounded-xl p-3">
                <Users size={24} className="text-[hsl(182,65%,35%)]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-1">
                  Every Carer Is Directly Employed by Us
                </h2>
              </div>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                All our healthcare staff are directly employed by Hertsmere
                Valley Care Services. We operate under a strict company policy
                that does not allow outsourcing of care services.
              </p>
              <p>
                This policy is important to us because it allows full control
                over quality standards, training, and staff welfare. It ensures
                that every carer receives the support required to perform their
                role professionally and confidently.
              </p>
              <p>
                As direct employees, we manage our staff's pay and benefits,
                including holiday pay, pension contributions, overtime, and
                travel expenses.
              </p>
              <p>
                Each staff member is assigned a supervisor, line manager, and
                mentor, ensuring guidance, accountability, and continuous
                development. By supporting our staff properly, we enable them to
                deliver the high standard of care our clients expect.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-[hsl(182,65%,35%)]/10 rounded-xl p-3">
                <Smartphone size={24} className="text-[hsl(182,65%,35%)]" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-1">
                  Robust Systems & Smart Mobile Technology
                </h2>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              Smart procedures and checks are essential for delivering a
              high-quality care service while ensuring the safety and welfare of
              both our clients and staff.
            </p>
            <div className="space-y-4">
              {[
                "Secure mobile technology allows carers to clock in and out of visits using a barcode-based system, ensuring accurate visit monitoring.",
                "Real-time tracking enables us to know where carers are at any moment, allowing swift action if delays or issues arise.",
                "Automated notifications ensure staff arrival at hospitals, private homes, and care facilities, maintaining punctuality and trust.",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-[hsl(182,65%,35%)] shrink-0 mt-0.5"
                  />
                  <p className="text-gray-600">{point}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="py-20 bg-[hsl(215,35%,14%)] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeUp}>
            <h2 className="text-3xl font-bold">What Sets Us Apart</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "24/7 Availability",
                desc: "We are always available, including out-of-hours and on weekends.",
              },
              {
                icon: Shield,
                title: "CQC Regulated",
                desc: "Fully registered and inspected by the Care Quality Commission.",
              },
              {
                icon: Users,
                title: "Direct Employment",
                desc: "All carers directly employed — no agency-within-agency arrangements.",
              },
              {
                icon: Smartphone,
                title: "Smart Technology",
                desc: "Real-time mobile tracking and barcode visit verification.",
              },
              {
                icon: CheckCircle,
                title: "Rigorous Vetting",
                desc: "DBS checks, reference verification, and mandatory training for all staff.",
              },
              {
                icon: Phone,
                title: "Dedicated Support",
                desc: "A 24/7 staff helpline ensures our team has the support they need.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 bg-[hsl(182,65%,35%)]/20 rounded-lg mb-4">
                  <item.icon size={18} className="text-[hsl(182,65%,55%)]" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[hsl(182,65%,35%)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Call Today, Care Tomorrow
          </h3>
          <p className="text-white/80 mb-8">
            Get in touch with Hertsmere Valley Care Services for reliable,
            professional care support — available 24/7.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+442034173536"
              className="inline-flex items-center gap-2 bg-white text-[hsl(182,65%,35%)] font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition-all"
              data-testid="link-call-why-choose"
            >
              <Phone size={18} />
              +44 203 417 3536
            </a>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
