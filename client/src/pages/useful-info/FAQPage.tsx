import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What areas does Hertsmere Valley Care Services cover?",
    a: "We currently cover most inner and outer London areas, including Hertsmere, Watford, Borehamwood, Bushey, Elstree, Potters Bar, St Albans, and Barnet. Please contact us to confirm availability in your specific area.",
  },
  {
    q: "Is Hertsmere Valley Care Services regulated?",
    a: "Yes. We are fully accredited and regulated by the Care Quality Commission (CQC), the independent regulator of health and social care in England. We comply fully with all registration, inspection, and auditing processes.",
  },
  {
    q: "What types of staff do you supply?",
    a: "We supply Registered General Nurses (RGN), Registered Mental Health Nurses (RMN), Healthcare Assistants, Support Workers, and Care Workers. We can provide staff for hourly visits through to 24-hour and live-in care.",
  },
  {
    q: "How quickly can you arrange care?",
    a: "We pride ourselves on rapid response. In many cases, we can arrange staffing at very short notice — sometimes within hours. Call us today for urgent requirements.",
  },
  {
    q: "Are all your carers directly employed?",
    a: "Yes. All healthcare staff are directly employed by Hertsmere Valley Care Services. We do not outsource or use sub-agencies. This allows us full control over quality, training, and staff welfare.",
  },
  {
    q: "What are your opening hours?",
    a: "Our office is open Monday to Friday, 9am to 5pm. However, we operate a 24/7 on-call service for urgent care and staffing needs outside of office hours.",
  },
  {
    q: "How do you ensure quality of care?",
    a: "We have robust quality assurance systems in place including comprehensive staff vetting, DBS checks, reference verification, induction training, ongoing supervision, and regular refresher training. All staff are monitored in real-time using smart mobile technology.",
  },
  {
    q: "Can I get care at home?",
    a: "Yes. We provide personal care, live-in care, companionship, and complex care in clients' homes across London. Our services are designed to support independence while ensuring safety.",
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(null);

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
              Help
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              Answers to common questions about our services and how we work.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="border border-gray-100 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-[hsl(210,20%,98%)] transition-colors"
                data-testid={`faq-toggle-${i}`}
              >
                <span className="font-semibold text-[hsl(215,35%,14%)] pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`text-[hsl(182,65%,35%)] shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-6 bg-white">
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
