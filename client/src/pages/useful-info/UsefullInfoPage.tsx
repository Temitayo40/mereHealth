import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

const topics = [
  {
    title: "Compliance",
    href: "/useful-info/compliance",
    desc: "Our regulatory compliance framework, policies, and commitment to lawful, ethical operation.",
  },
  {
    title: "FAQ",
    href: "/useful-info/faq",
    desc: "Answers to the most common questions from clients, family members, and healthcare partners.",
  },
  {
    title: "Training",
    href: "/useful-info/training",
    desc: "Information about our staff training programmes and professional development standards.",
  },
  {
    title: "Human Trafficking Statement",
    href: "/useful-info/human-trafficking-statement",
    desc: "Our Modern Slavery Act transparency statement and commitment to ethical employment.",
  },
];

export default function UsefulInfoPage() {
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
              Resources
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Useful Information
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              Resources, policies, and information for clients, families, and
              healthcare partners.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {topics.map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <Link href={topic.href}>
                  <div className="group bg-[hsl(210,20%,98%)] hover:bg-[hsl(182,65%,35%)] border border-gray-100 hover:border-[hsl(182,65%,35%)] rounded-2xl p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer flex gap-5">
                    <div className="bg-[hsl(182,65%,35%)]/10 group-hover:bg-white/20 rounded-xl p-3 shrink-0 transition-colors">
                      <FileText
                        size={22}
                        className="text-[hsl(182,65%,35%)] group-hover:text-white transition-colors"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[hsl(215,35%,14%)] group-hover:text-white mb-2 transition-colors flex items-center gap-2">
                        {topic.title} <ArrowRight size={15} />
                      </h3>
                      <p className="text-sm text-gray-500 group-hover:text-white/80 leading-relaxed transition-colors">
                        {topic.desc}
                      </p>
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
