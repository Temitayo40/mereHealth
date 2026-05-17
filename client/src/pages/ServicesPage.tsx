import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    name: "Staffing Solutions",
    href: "/services/staffing-solution",
    desc: "Rapid placement of qualified nurses and healthcare assistants to hospitals, care homes, and community settings across London.",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop",
  },
  {
    name: "Dementia Care",
    href: "/services/dementia-care",
    desc: "Specialist dementia care provided by trained professionals who understand the unique needs of those living with memory conditions.",
    img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&auto=format&fit=crop",
  },
  {
    name: "Palliative Care",
    href: "/services/palliative-care",
    desc: "Compassionate end-of-life care that prioritises dignity, comfort, and emotional support for patients and their families.",
    img: "https://plus.unsplash.com/premium_photo-1681995500987-33387f15a544?w=600&auto=format&fit=crop",
  },
  {
    name: "Personal & Complex Care",
    href: "/services/personal-and-complex-care",
    desc: "Tailored personal care for individuals with complex health needs, delivered at home with the utmost dignity and respect.",
    img: "https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=600&auto=format&fit=crop",
  },
  {
    name: "Live-in Care",
    href: "/services/live-in-care",
    desc: "Round-the-clock in-home support and companionship, enabling individuals to remain in the comfort of their own home.",
    img: "https://plus.unsplash.com/premium_photo-1663091436968-c2c8b24780dd?w=600&auto=format&fit=crop",
  },
  {
    name: "Overnight & Respite Care",
    href: "/services/overnight-respite-emergency",
    desc: "Night-time support, emergency cover, and respite care — available when you need it most, 24 hours a day.",
    img: "https://plus.unsplash.com/premium_photo-1681995466835-df504dba5269?w=600&auto=format&fit=crop",
  },
];

export default function ServicesPage() {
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
              What We Offer
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Our Care Services
            </h1>
            <p className="text-gray-400 max-w-xl text-lg">
              Comprehensive healthcare staffing from hourly visits to 24-hour
              live-in care.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link
                  href={service.href}
                  data-testid={`card-service-page-${i}`}
                >
                  <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img
                        src={service.img}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-[hsl(215,35%,14%)] mb-2 group-hover:text-[hsl(182,65%,35%)] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed mb-4 flex-1">
                        {service.desc}
                      </p>
                      <div className="flex items-center gap-1 text-[hsl(182,65%,35%)] text-sm font-medium">
                        Learn more <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
