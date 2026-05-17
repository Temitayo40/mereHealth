import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle, ArrowRight } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const services = [
  "Personal Care",
  "Staffing Solutions",
  "Dementia Care",
  "Palliative Care Service",
  "Complex Care",
  "Live-in Care",
  "Overnight & Respite",
];

const supplyTo = [
  "Local Authorities",
  "NHS Hospitals and Trusts",
  "Private Hospitals",
  "Nursing Homes",
];

const locations = [
  "Hertsmere",
  "Watford",
  "Borehamwood",
  "Bushey",
  "Elstree",
  "Potters Bar",
  "St Albans",
  "Barnet",
];

export default function AboutPage() {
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
              About Us
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Hertsmere Valley Care Services
            </h1>
            <p className="text-gray-400 max-w-2xl text-lg">
              A CQC-regulated healthcare staffing agency dedicated to improving
              lives across London and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Hertsmere Valley (HV) Care Services Limited is a Healthcare Agency
              incorporated to provide a range of health and social care staff
              supply to numerous healthcare organisations all over the United
              Kingdom. We are Accredited and Regulated by the Care Quality
              Commission (CQC).
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We focus on delivering a comprehensive range of services,
              improving quality of life and building closer relationships with
              agencies working with vulnerable people. We supply Nurses and
              Healthcare Assistants from hourly to 24-hour services to
              Hospitals, Care Homes, and the Community at a cost-effective rate
              with high emphasis on quality.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We strive to create a care environment where clients feel valued,
              respected, and supported — at home and within their community.
            </p>
            <div className="space-y-2">
              {[
                "CQC Accredited & Regulated",
                "All staff directly employed",
                "24/7 availability",
                "Cost-effective with high quality",
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle
                    size={16}
                    className="text-[hsl(182,65%,35%)] shrink-0"
                  />
                  <span className="text-sm text-gray-700">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1663091436968-c2c8b24780dd?w=600&auto=format&fit=crop"
              alt="Caregiver with client"
              className="rounded-3xl shadow-lg w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-[hsl(210,20%,98%)]">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeUp}>
            <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-10">
              <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
                Our Mission
              </p>
              <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-6">
                Enhancing Lives Through Quality Care
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We will diligently work towards enhancing the lives of the
                citizens of our community by providing services that are unique,
                enhance independence and improve the quality of lives. We are
                committed to deliver high quality care and support services to
                meet the unique needs of vulnerable individuals in general and
                those with disabilities in particular.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Hertsmere Valley Care Services is committed to providing
                individually tailored care and support capable of evolving as
                the needs of the service user change. We promote independent
                living, respond to all customer inquiries in a timely manner,
                and deliver care in a manner that is non-discriminatory,
                respectful, flexible, and non-intrusive.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeUp}>
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Do
            </p>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)]">
              Our Services
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-[hsl(210,20%,98%)] border border-gray-100 rounded-2xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-200"
              >
                <p className="font-medium text-[hsl(215,35%,14%)]">{s}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[hsl(182,65%,35%)] font-semibold hover:underline"
            >
              View all services <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Supply To */}
      <section className="py-20 bg-[hsl(215,35%,14%)] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeUp}>
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              We Supply To
            </p>
            <h2 className="text-3xl font-bold">Who We Work With</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {supplyTo.map((org, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
              >
                <p className="font-semibold">{org}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Coverage
            </p>
            <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Locations We Cover
            </h2>
            <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
              We have easy access to all boroughs in outer and inner London.
              Proximity of our staff to their various place of work is the key
              to our consistent punctuality record.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {locations.map((loc, i) => (
                <span
                  key={i}
                  className="bg-[hsl(182,65%,35%)]/10 text-[hsl(182,65%,30%)] border border-[hsl(182,65%,35%)]/20 px-5 py-2 rounded-full text-sm font-medium"
                >
                  {loc}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
