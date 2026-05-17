import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Shield,
  Clock,
  Users,
  Star,
  CheckCircle,
  ArrowRight,
  Phone,
} from "lucide-react";

const services = [
  {
    name: "Staffing Solutions",
    desc: "Rapid placement of qualified nurses and healthcare assistants.",
    href: "/services/staffing-solution",
  },
  {
    name: "Dementia Care",
    desc: "Specialist care for individuals living with dementia.",
    href: "/services/dementia-care",
  },
  {
    name: "Palliative Care",
    desc: "Compassionate end-of-life care and support.",
    href: "/services/palliative-care",
  },
  {
    name: "Personal & Complex Care",
    desc: "Tailored personal care for complex needs.",
    href: "/services/personal-and-complex-care",
  },
  {
    name: "Live-in Care",
    desc: "Round-the-clock in-home support and companionship.",
    href: "/services/live-in-care",
  },
  {
    name: "Overnight & Respite",
    desc: "Night-time and emergency cover when you need it.",
    href: "/services/overnight-respite-emergency",
  },
];

const trustStats = [
  { value: "24/7", label: "On-call support" },
  { value: "CQC", label: "Regulated & accredited" },
  { value: "100%", label: "Directly employed staff" },
  { value: "London-wide", label: "Coverage across all boroughs" },
];

const testimonials = [
  {
    quote:
      "Hertsmere Valley provided exceptional nurses at very short notice. Their staff are professional, caring and reliable.",
    author: "Care Home Manager, North London",
    role: "NHS Trust Partner",
  },
  {
    quote:
      "The quality of carers has been outstanding. Every carer they sent was compassionate and well-trained.",
    author: "Family Client",
    role: "Community Care",
  },
  {
    quote:
      "We've been partnering with Hertsmere Valley for years. They consistently exceed our staffing requirements.",
    author: "Director of Nursing",
    role: "Private Hospital",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[hsl(215,35%,10%)]/90 via-[hsl(215,35%,12%)]/75 to-[hsl(215,35%,14%)]/40" />

        <div className="relative max-w-7xl mx-auto px-4 pt-32 pb-20">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 bg-[hsl(182,65%,35%)]/20 border border-[hsl(182,65%,55%)]/30 text-[hsl(182,65%,65%)] text-sm px-4 py-1.5 rounded-full mb-6 font-medium">
              <Shield size={14} />
              CQC Regulated Healthcare Agency
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Call Today,
              <br />
              <span className="text-[hsl(182,65%,55%)]">Care Tomorrow.</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Hertsmere Valley Care Services provides trusted nurses and care
              workers to hospitals, care homes, and communities across London —
              24 hours a day, 7 days a week.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white font-semibold px-6 py-3.5 rounded-xl transition-all hover:shadow-lg hover:-translate-y-0.5"
                data-testid="link-get-in-touch"
              >
                Get In Touch <ArrowRight size={16} />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3.5 rounded-xl transition-all backdrop-blur-sm"
                data-testid="link-our-services"
              >
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-t-2xl shadow-xl grid grid-cols-2 md:grid-cols-4">
              {trustStats.map((stat, i) => (
                <div
                  key={i}
                  className={`px-6 py-5 text-center ${i < 3 ? "border-r border-gray-100" : ""}`}
                >
                  <div className="text-2xl font-bold text-[hsl(182,65%,35%)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              What We Offer
            </p>
            <h2 className="text-4xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Our Care Services
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Comprehensive healthcare staffing from hourly visits to 24-hour
              care, delivered by directly employed professionals.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link href={service.href} data-testid={`card-service-${i}`}>
                  <div className="group bg-[hsl(210,20%,98%)] hover:bg-[hsl(182,65%,35%)] border border-gray-100 hover:border-[hsl(182,65%,35%)] rounded-2xl p-7 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer h-full">
                    <h3 className="text-lg font-semibold text-[hsl(215,35%,14%)] group-hover:text-white mb-2 transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors mb-4 leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-1 text-[hsl(182,65%,35%)] group-hover:text-white/90 text-sm font-medium transition-colors">
                      Learn more <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-24 bg-[hsl(210,20%,98%)]">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              About Us
            </p>
            <h2 className="text-4xl font-bold text-[hsl(215,35%,14%)] mb-6">
              Hertsmere Valley Care Services
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              We are a CQC-accredited healthcare agency incorporated to provide
              a range of health and social care staff to numerous healthcare
              organisations across the United Kingdom. We supply nurses and
              healthcare assistants from hourly to 24-hour services to
              hospitals, care homes, and the community.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              We strive to create a care environment where clients feel valued,
              respected, and supported — at home and within their community.
            </p>
            <div className="space-y-3 mb-8">
              {[
                "Accredited by the Care Quality Commission (CQC)",
                "All staff directly employed — no agency outsourcing",
                "24/7 on-call support and real-time staff tracking",
                "Covering all inner and outer London boroughs",
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle
                    size={18}
                    className="text-[hsl(182,65%,35%)] shrink-0"
                  />
                  <span className="text-gray-700 text-sm">{point}</span>
                </div>
              ))}
            </div>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 text-[hsl(182,65%,35%)] font-semibold hover:underline"
            >
              Learn more about us <ArrowRight size={15} />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <img
              src="https://plus.unsplash.com/premium_photo-1663091436968-c2c8b24780dd?w=600&auto=format&fit=crop"
              alt="Caregiver assisting elderly client"
              className="rounded-3xl shadow-xl w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[hsl(215,35%,14%)] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <p className="text-[hsl(182,65%,55%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Why Us
            </p>
            <h2 className="text-4xl font-bold mb-4">
              Trusted. Professional. Available.
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Built on a reputation for quality and reliability across London's
              healthcare sector.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Clock,
                title: "24/7 Availability",
                desc: "Round-the-clock staffing support for planned and emergency needs.",
              },
              {
                icon: Shield,
                title: "CQC Regulated",
                desc: "Fully accredited and regulated by the Care Quality Commission.",
              },
              {
                icon: Users,
                title: "Direct Employment",
                desc: "Every carer is directly employed by us — no outsourcing.",
              },
              {
                icon: Star,
                title: "Quality Training",
                desc: "Continuous development and refresher training for all staff.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[hsl(182,65%,35%)]/20 rounded-xl mb-4">
                  <item.icon size={22} className="text-[hsl(182,65%,55%)]" />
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

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-14" {...fadeUp}>
            <p className="text-[hsl(182,65%,35%)] text-sm font-semibold uppercase tracking-widest mb-3">
              Testimonials
            </p>
            <h2 className="text-4xl font-bold text-[hsl(215,35%,14%)] mb-4">
              What Our Partners Say
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-[hsl(210,20%,98%)] border border-gray-100 rounded-2xl p-8"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      fill="hsl(38,90%,55%)"
                      className="text-[hsl(38,90%,55%)]"
                    />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-semibold text-[hsl(215,35%,14%)] text-sm">
                    {t.author}
                  </div>
                  <div className="text-[hsl(182,65%,35%)] text-xs mt-0.5">
                    {t.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-[hsl(182,65%,35%)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-white/80 mb-8 text-lg">
              Call us today for professional healthcare staffing — available 24
              hours a day, 7 days a week.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+442034173536"
                className="inline-flex items-center gap-2 bg-white text-[hsl(182,65%,35%)] font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition-all hover:shadow-lg"
                data-testid="link-call-cta"
              >
                <Phone size={18} />
                +44 203 417 3536
              </a>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all"
              >
                Send a Message
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
