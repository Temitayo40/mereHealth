import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function HumanTraffickingPage() {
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
              Legal Statement
            </p>
            <h1 className="text-5xl font-bold text-white mb-4">
              Modern Slavery & Human Trafficking Statement
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl">
              Our commitment to preventing modern slavery and human trafficking
              in our operations and supply chains.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-10">
          <motion.div {...fadeUp}>
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-[hsl(182,65%,35%)]/10 rounded-xl p-3 shrink-0">
                <Shield size={24} className="text-[hsl(182,65%,35%)]" />
              </div>
              <h2 className="text-3xl font-bold text-[hsl(215,35%,14%)]">
                Our Commitment
              </h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Hertsmere Valley Care Services Limited is committed to preventing
              acts of modern slavery and human trafficking from occurring within
              its business and supply chains. We expect the same high standards
              from all of our contractors, suppliers, and other business
              partners.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Our Organisation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Hertsmere Valley Care Services is a healthcare staffing agency
              regulated by the Care Quality Commission (CQC). We supply nurses
              and healthcare workers to hospitals, care homes, and communities
              across London. All of our staff are directly employed by us — we
              do not use agencies or sub-contractors for care delivery services.
            </p>
          </motion.div>

          <motion.div {...fadeUp}>
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Due Diligence
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We take the following steps to ensure modern slavery and human
              trafficking does not take place in our operations:
            </p>
            <ul className="space-y-3 text-gray-600">
              {[
                "All candidates are verified for the right to work in the UK",
                "Thorough identity and document verification for all staff",
                "Disclosure and Barring Service (DBS) checks for all roles",
                "References verified by telephone and confirmed in writing",
                "Staff are informed of their rights and how to raise concerns",
                "An open-door policy for reporting concerns without fear of reprisal",
                "Training provided to managers on identifying signs of modern slavery",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 bg-[hsl(182,65%,35%)] rounded-full shrink-0 mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="bg-[hsl(210,20%,98%)] border border-gray-100 rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold text-[hsl(215,35%,14%)] mb-4">
              Reporting
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We encourage anyone who suspects modern slavery may be taking
              place within our business or supply chains to report it
              immediately. Reports can be made to management directly, or via
              the Modern Slavery Helpline on 08000 121 700.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              This statement is made pursuant to Section 54(1) of the Modern
              Slavery Act 2015 and constitutes Hertsmere Valley Care Services'
              slavery and human trafficking statement for the current financial
              year.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
